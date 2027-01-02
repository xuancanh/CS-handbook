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
import { PagedAttentionSchedulerLab } from './labs/PagedAttentionSchedulerLab';

function ClassicalVsLlmServingSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of classical single-pass fixed-shape batching versus autoregressive LLM decoding with variable output lengths and growing KV-cache state"
    >
      {/* Left: Classical ML */}
      <rect x="12" y="8" width="388" height="160" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="206" y="27" textAnchor="middle" fontSize="10.0" fontWeight="750" fill="var(--text)">
        Classical ML (ResNet / BERT · NVIDIA Triton)
      </text>
      <text x="206" y="40" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 Forward Pass · Fixed [32, 3, 224, 224] · Stateless
      </text>

      {[0, 1, 2, 3].map((i) => (
        <g key={`cls-${i}`}>
          <text x="58" y={67 + i * 21} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Item {i}
          </text>
          <rect x="66" y={55 + i * 21} width="260" height="15" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
          <text x="196" y={66 + i * 21} textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Deterministic 1-Pass Forward → Done @ t=8 ms
          </text>
        </g>
      ))}
      <text x="206" y="154" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        All items finish together · Zero cross-step HBM state pinned
      </text>

      {/* Right: Autoregressive LLM */}
      <rect x="420" y="8" width="388" height="160" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="614" y="27" textAnchor="middle" fontSize="10.0" fontWeight="750" fill="var(--danger)">
        Autoregressive LLM Loop (Unknown &lt;EOS&gt; + Growing KV)
      </text>
      <text x="614" y="40" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sequential Decode Steps · 10 tok vs. 4,000 tok · Pinned HBM
      </text>

      {[
        { lbl: 'Req A', w: 58, desc: '10 tok (<EOS>)', bubble: true },
        { lbl: 'Req B', w: 120, desc: '180 tok (<EOS>)', bubble: true },
        { lbl: 'Req C', w: 300, desc: '4,000 tok straggler (pins KV for seconds!)', bubble: false },
      ].map((r, i) => (
        <g key={r.lbl}>
          <text x="470" y={68 + i * 24} textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.lbl}
          </text>
          <rect x="478" y={55 + i * 24} width={r.w} height="17" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          {r.bubble && (
            <rect
              x={478 + r.w + 2}
              y={55 + i * 24}
              width={300 - r.w - 2}
              height="17"
              rx="3"
              fill="var(--bg-elevated)"
              stroke="var(--danger)"
              strokeDasharray="4 2"
              strokeWidth="1.1"
            />
          )}
          <text x={478 + 150} y={67 + i * 24} textAnchor="middle" fontSize="7.1" fontWeight="700" fontFamily="var(--font-mono)" fill={r.bubble ? 'var(--danger)' : 'var(--accent)'}>
            {r.bubble ? `${r.desc} → Padding Bubble!` : r.desc}
          </text>
        </g>
      ))}
      <rect x="434" y="132" width="360" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="614" y="148" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)">
        New Requests Blocked in Queue (Head-of-Line Starvation) until &lt;EOS&gt;
      </text>
    </svg>
  );
}

function StaticBatchingBubblesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Static batching Gantt chart showing three short LLM requests idling GPU slots while waiting for a 2,000-token straggler"
    >
      <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="410" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        Static Batching (Request-Level): 3 Finished Slots Sit Idle Waiting for 1 Straggler
      </text>

      {/* Decode step axis */}
      <line x1="120" y1="45" x2="770" y2="45" stroke="var(--border-strong)" strokeWidth="1.2" />
      {[
        { x: 120, lbl: 't=0' },
        { x: 250, lbl: 't=400' },
        { x: 380, lbl: 't=800' },
        { x: 510, lbl: 't=1,200' },
        { x: 640, lbl: 't=1,600' },
        { x: 770, lbl: 't=2,000 tok' },
      ].map((tk) => (
        <g key={tk.lbl}>
          <line x1={tk.x} y1="42" x2={tk.x} y2="176" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={tk.x} y="40" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {tk.lbl}
          </text>
        </g>
      ))}

      {/* Rows */}
      {[
        { id: 'Req 1 (120 tok)', y: 54, activeW: 52, eosLabel: 'EOS @ 120' },
        { id: 'Req 2 (380 tok)', y: 86, activeW: 130, eosLabel: 'EOS @ 380' },
        { id: 'Req 3 (210 tok)', y: 118, activeW: 78, eosLabel: 'EOS @ 210' },
        { id: 'Req 4 (2,000 tok)', y: 150, activeW: 650, eosLabel: 'Straggler!' },
      ].map((row, idx) => (
        <g key={row.id}>
          <text x="112" y={row.y + 16} textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.id}
          </text>
          {/* Active decode bar */}
          <rect
            x="120"
            y={row.y}
            width={row.activeW}
            height="24"
            rx="4"
            fill={idx === 3 ? 'var(--accent-soft)' : 'var(--ok-soft)'}
            stroke={idx === 3 ? 'var(--accent)' : 'var(--ok)'}
            strokeWidth="1.5"
          />
          <text
            x={120 + row.activeW / 2}
            y={row.y + 15}
            textAnchor="middle"
            fontSize="7.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={idx === 3 ? 'var(--accent)' : 'var(--ok)'}
          >
            {idx === 3 ? 'Generating 2,000 tokens (holds entire batch hostage)' : 'Active'}
          </text>

          {/* GPU Bubble */}
          {idx < 3 && (
            <>
              <rect
                x={120 + row.activeW + 3}
                y={row.y}
                width={650 - row.activeW - 3}
                height="24"
                rx="4"
                fill="var(--danger-soft)"
                stroke="var(--danger-border)"
                strokeDasharray="5 3"
                strokeWidth="1.3"
              />
              <text
                x={120 + row.activeW + (650 - row.activeW) / 2}
                y={row.y + 15}
                textAnchor="middle"
                fontSize="8.0"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--danger)"
              >
                {row.eosLabel} → IDLE GPU BUBBLE (padding + pinned KV-cache wasted!)
              </text>
            </>
          )}
        </g>
      ))}

      {/* Bottom warning bar */}
      <rect x="120" y="180" width="650" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="445" y="194" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        Req 5 &amp; Req 6 sit blocked in the HTTP queue until t=2,000 · Useful GPU slot utilization: only (120+380+210+2000)/8000 = 33.9%!
      </text>
    </svg>
  );
}

function ContinuousBatchingOrcaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Iteration-level continuous batching scheduling new requests immediately into freed slots on every decode iteration"
    >
      <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="410" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        Iteration-Level Continuous Batching (Orca, OSDI 2022): Zero Idle Slots!
      </text>
      <text x="410" y="44" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Scheduler runs every single forward pass: evict &lt;EOS&gt; sequences immediately → inject queued requests on the very next step
      </text>

      {/* Slot 1: R1 -> R5 -> R8 -> R10 */}
      <text x="86" y="75" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 0
      </text>
      {[
        { x: 96, w: 92, lbl: 'R1 (120)', c: 'ok' },
        { x: 192, w: 180, lbl: 'R5 (260)', c: 'teal' },
        { x: 376, w: 204, lbl: 'R8 (310)', c: 'purple' },
        { x: 584, w: 204, lbl: 'R10 (300)', c: 'accent' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y="56" width={b.w} height="26" rx="4" fill={`var(--${b.c}-soft)`} stroke={`var(--${b.c})`} strokeWidth="1.4" />
          <text x={b.x + b.w / 2} y="73" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.c})`}>
            {b.lbl}
          </text>
        </g>
      ))}

      {/* Slot 2: R2 -> R6 -> R9 */}
      <text x="86" y="108" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 1
      </text>
      {[
        { x: 96, w: 230, lbl: 'R2 (380)', c: 'ok' },
        { x: 330, w: 215, lbl: 'R6 (340)', c: 'teal' },
        { x: 549, w: 239, lbl: 'R9 (370)', c: 'purple' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y="89" width={b.w} height="26" rx="4" fill={`var(--${b.c}-soft)`} stroke={`var(--${b.c})`} strokeWidth="1.4" />
          <text x={b.x + b.w / 2} y="106" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.c})`}>
            {b.lbl}
          </text>
        </g>
      ))}

      {/* Slot 3: R3 -> R7 -> R11 */}
      <text x="86" y="141" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 2
      </text>
      {[
        { x: 96, w: 140, lbl: 'R3 (210)', c: 'ok' },
        { x: 240, w: 280, lbl: 'R7 (450)', c: 'teal' },
        { x: 524, w: 264, lbl: 'R11 (410)', c: 'accent' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y="122" width={b.w} height="26" rx="4" fill={`var(--${b.c}-soft)`} stroke={`var(--${b.c})`} strokeWidth="1.4" />
          <text x={b.x + b.w / 2} y="139" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.c})`}>
            {b.lbl}
          </text>
        </g>
      ))}

      {/* Slot 4: R4 Straggler */}
      <text x="86" y="174" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 3
      </text>
      <rect x="96" y="155" width="692" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="442" y="172" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R4 (2,000 tok straggler runs uninterrupted while Slots 0–2 cycle through 10 completed requests!)
      </text>

      <text x="442" y="198" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Selective Batching: Linear layers (QKV, O, MLP) fuse all tokens into ONE dense GEMM · Attention runs per-request on ragged lengths
      </text>
    </svg>
  );
}

function KvFragmentationSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Contiguous GPU HBM KV-cache memory layout illustrating reservation waste, internal fragmentation, and external fragmentation"
    >
      <rect x="10" y="10" width="800" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="410" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        Why Contiguous KV Allocation Wastes 60–80% of GPU HBM (Kwon et al., SOSP 2023)
      </text>

      {/* Contiguous HBM strip */}
      <rect x="26" y="48" width="768" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Req A: 2048 reserved (width 280), 420 used (width 64) */}
      <rect x="28" y="50" width="66" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="61" y="72" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">Req A</text>
      <text x="61" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">420 tok</text>

      <rect x="94" y="50" width="90" height="50" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="3 2" />
      <text x="139" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)">Reserved</text>
      <text x="139" y="85" textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">Future slots</text>

      <rect x="184" y="50" width="124" height="50" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="246" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">Internal Frag</text>
      <text x="246" y="85" textAnchor="middle" fontSize="7.0" fill="var(--text-muted)">Never used (&lt;EOS&gt;)</text>

      {/* External Hole 1 */}
      <rect x="312" y="50" width="98" height="50" fill="var(--bg-muted)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="361" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">Free Hole</text>
      <text x="361" y="85" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">700 tok</text>

      {/* Req B */}
      <rect x="414" y="50" width="84" height="50" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="456" y="72" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">Req B</text>
      <text x="456" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">540 tok</text>

      <rect x="498" y="50" width="180" height="50" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="588" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">Reserved + Internal Waste</text>
      <text x="588" y="85" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">1,508 empty slots</text>

      {/* External Hole 2 */}
      <rect x="682" y="50" width="110" height="50" fill="var(--bg-muted)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="737" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">Free Hole</text>
      <text x="737" y="85" textAnchor="middle" fontSize="7.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">800 tok</text>

      {/* Three Waste Taxonomy Callout Boxes */}
      <rect x="26" y="116" width="244" height="74" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="148" y="135" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--warn)">1. Reservation Waste</text>
      <text x="148" y="151" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">Slots locked today for tokens that</text>
      <text x="148" y="164" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">won&apos;t exist for seconds — unusable by</text>
      <text x="148" y="177" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">any other concurrent request.</text>

      <rect x="288" y="116" width="244" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="135" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--danger)">2. Internal Fragmentation</text>
      <text x="410" y="151" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">Output length is unknown upfront.</text>
      <text x="410" y="164" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">Reserving max_seq=2,048 for a 300-tok</text>
      <text x="410" y="177" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">reply wastes 85% of that slab.</text>

      <rect x="550" y="116" width="244" height="74" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="672" y="135" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">3. External Fragmentation</text>
      <text x="672" y="151" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">Two free holes (700 + 800 = 1,500 tok)</text>
      <text x="672" y="164" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">cannot satisfy a contiguous 1,200-tok</text>
      <text x="672" y="177" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">request without expensive HBM compaction.</text>
    </svg>
  );
}

function PagedAttentionMappingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="vLLM PagedAttention mapping logical KV blocks through a per-request Block Table to non-contiguous physical HBM blocks"
    >
      {/* Left: Logical KV Blocks */}
      <rect x="14" y="12" width="218" height="196" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="123" y="32" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        Logical KV Blocks (38 tokens)
      </text>
      <text x="123" y="46" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Block size B = 16 tokens/block
      </text>

      {[
        { y: 58, lbl: 'Logical Block 0', sub: 'tok [0..15] · 16/16 FULL', fill: 'var(--bg-elevated)', bd: 'var(--accent)' },
        { y: 106, lbl: 'Logical Block 1', sub: 'tok [16..31] · 16/16 FULL', fill: 'var(--bg-elevated)', bd: 'var(--accent)' },
        { y: 154, lbl: 'Logical Block 2', sub: 'tok [32..37] · 6/16 (10 free)', fill: 'var(--warn-soft)', bd: 'var(--warn)' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x="28" y={b.y} width="190" height="38" rx="6" fill={b.fill} stroke={b.bd} strokeWidth="1.5" />
          <text x="123" y={b.y + 16} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.lbl}
          </text>
          <text x="123" y={b.y + 30} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.sub}
          </text>
        </g>
      ))}

      {/* Center: Block Table */}
      <rect x="278" y="34" width="214" height="152" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="385" y="54" textAnchor="middle" fontSize="10.0" fontWeight="750" fill="var(--purple)">
        Per-Request Block Table
      </text>
      <text x="385" y="68" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (OS Page Table Equivalent)
      </text>

      {[
        { y: 80, l: 'L0', p: 'Phys #7', filled: '16/16' },
        { y: 112, l: 'L1', p: 'Phys #1', filled: '16/16' },
        { y: 144, l: 'L2', p: 'Phys #11', filled: '6/16' },
      ].map((row) => (
        <g key={row.l}>
          <rect x="292" y={row.y} width="186" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.2" />
          <text x="315" y={row.y + 15} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {row.l}
          </text>
          <text x="366" y={row.y + 15} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            → {row.p}
          </text>
          <text x="444" y={row.y + 15} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            ({row.filled})
          </text>
        </g>
      ))}

      {/* Arrows Logical -> Block Table */}
      <line x1="218" y1="77" x2="278" y2="92" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="218" y1="125" x2="278" y2="124" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="218" y1="173" x2="278" y2="156" stroke="var(--warn)" strokeWidth="1.5" />

      {/* Right: Physical GPU HBM Pool */}
      <rect x="538" y="12" width="268" height="196" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="672" y="32" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Physical GPU HBM Block Pool
      </text>
      <text x="672" y="46" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Non-contiguous frames · Zero external frag!
      </text>

      {[
        { id: 0, owner: 'Other', active: false },
        { id: 1, owner: 'L1 (16/16)', active: true },
        { id: 2, owner: 'Free', active: false },
        { id: 3, owner: 'Other', active: false },
        { id: 4, owner: 'Other', active: false },
        { id: 5, owner: 'Free', active: false },
        { id: 6, owner: 'Other', active: false },
        { id: 7, owner: 'L0 (16/16)', active: true },
        { id: 8, owner: 'Free', active: false },
        { id: 9, owner: 'Other', active: false },
        { id: 10, owner: 'Other', active: false },
        { id: 11, owner: 'L2 (6/16)', active: true },
      ].map((slot, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 552 + col * 82;
        const y = 56 + row * 36;
        return (
          <g key={slot.id}>
            <rect
              x={x}
              y={y}
              width="76"
              height="30"
              rx="4"
              fill={slot.active ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={slot.active ? 'var(--ok)' : 'var(--border)'}
              strokeWidth={slot.active ? '1.8' : '1'}
            />
            <text
              x={x + 38}
              y={y + 12}
              textAnchor="middle"
              fontSize="7.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={slot.active ? 'var(--ok)' : 'var(--text-faint)'}
            >
              Phys #{slot.id}
            </text>
            <text
              x={x + 38}
              y={y + 24}
              textAnchor="middle"
              fontSize="7.0"
              fontFamily="var(--font-mono)"
              fill={slot.active ? 'var(--text)' : 'var(--text-muted)'}
            >
              {slot.owner}
            </text>
          </g>
        );
      })}

      {/* Arrows Block Table -> Physical HBM */}
      <line x1="478" y1="92" x2="546" y2="142" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 2" />
      <line x1="478" y1="124" x2="546" y2="71" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 2" />
      <line x1="478" y1="156" x2="546" y2="178" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
    </svg>
  );
}

function CopyOnWriteSharingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Copy-on-Write KV-block sharing across parallel sampling candidates with reference counting and write-triggered block duplication"
    >
      <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--purple)">
        Zero-Copy Sharing &amp; Copy-on-Write (CoW) for Shared Prompts &amp; Parallel Sampling
      </text>

      {/* Candidate A Logical Table */}
      <rect x="24" y="48" width="210" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="129" y="66" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--accent)">Sample A (&quot;...Paris is&quot;)</text>
      <text x="129" y="83" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">L0 → P0 (shared)</text>
      <text x="129" y="99" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">L1 → P1 (ref=1 after CoW)</text>

      {/* Candidate B Logical Table */}
      <rect x="24" y="128" width="210" height="68" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="129" y="146" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--teal)">Sample B (&quot;...Lyon has&quot;)</text>
      <text x="129" y="163" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">L0 → P0 (shared)</text>
      <text x="129" y="179" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--warn)">L1 → P9 (CoW copy!)</text>

      {/* Physical Shared Block P0 */}
      <rect x="306" y="48" width="216" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="414" y="67" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        Phys Block P0 · refcount = 2
      </text>
      <text x="414" y="83" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Prompt Tokens [0..15]
      </text>
      <text x="414" y="97" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Read-only · Zero duplicate HBM!
      </text>

      {/* Divergent Boundary Block P1 -> CoW -> P9 */}
      <rect x="306" y="122" width="216" height="74" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="414" y="140" textAnchor="middle" fontSize="8.9" fontWeight="750" fill="var(--accent)">
        Phys Block P1 · ref: 2 → 1
      </text>
      <text x="414" y="156" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        [prompt tail] + &quot;Paris&quot; + &quot;is&quot;
      </text>
      <text x="414" y="171" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Sample A keeps P1 after B forks
      </text>
      <text x="414" y="185" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        No copy needed for full prefix P0!
      </text>

      {/* CoW Copy Arrow & New Block P9 */}
      <line x1="522" y1="158" x2="574" y2="158" stroke="var(--warn)" strokeWidth="2.0" />
      <polygon points="570,153 579,158 570,163" fill="var(--warn)" />
      <text x="548" y="149" textAnchor="middle" fontSize="7.5" fontWeight="750" fill="var(--warn)">CoW</text>

      <rect x="582" y="122" width="212" height="74" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="688" y="140" textAnchor="middle" fontSize="8.9" fontWeight="750" fill="var(--warn)">
        New Phys P9 · ref = 1
      </text>
      <text x="688" y="156" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        [copied tail] + &quot;Lyon&quot; + &quot;has&quot;
      </text>
      <text x="688" y="172" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Only 1 single 16-tok block copied
      </text>
      <text x="688" y="186" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        when Sample B writes to ref&gt;1!
      </text>

      {/* Right top savings summary */}
      <rect x="582" y="48" width="212" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="688" y="68" textAnchor="middle" fontSize="9.0" fontWeight="750" fill="var(--ok)">
        OS fork() Semantics in HBM
      </text>
      <text x="688" y="84" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Parallel sampling (n=4) &amp; beam search
      </text>
      <text x="688" y="97" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--ok)">
        cut KV-cache memory up to 55%!
      </text>

      {/* Pointer lines */}
      <line x1="234" y1="80" x2="306" y2="72" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="234" y1="160" x2="306" y2="85" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="234" y1="96" x2="306" y2="146" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 234 176 Q 400 206 582 174" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
    </svg>
  );
}

const PAGED_ATTN_KERNEL_CODE = `__global__ void paged_attention_v1_kernel(
  __nv_bfloat16* __restrict__ out,       // [num_seqs, num_heads, head_size]
  const __nv_bfloat16* __restrict__ q,   // [num_seqs, num_heads, head_size]
  const __nv_bfloat16* __restrict__ k_cache, // [num_blocks, num_kv_heads, head/x, B, x]
  const __nv_bfloat16* __restrict__ v_cache, // [num_blocks, num_kv_heads, head_size, B]
  const int* __restrict__ block_tables,  // [num_seqs, max_blocks_per_seq]
  const int* __restrict__ seq_lens,      // [num_seqs]
  const int max_blocks_per_seq, const int block_size)
{
  const int seq_idx = blockIdx.y, head_idx = blockIdx.x;
  const int seq_len = seq_lens[seq_idx];
  const int num_blks = (seq_len + block_size - 1) / block_size;
  const int* block_table = block_tables + seq_idx * max_blocks_per_seq;

  for (int blk_idx = warp_idx; blk_idx < num_blks; blk_idx += NUM_WARPS) {
    // 1. Indirection: Logical Block ID -> Physical HBM Block ID
    const int phys_blk = block_table[blk_idx];
    const __nv_bfloat16* k_blk = k_cache + phys_blk * KV_BLK_STRIDE + kv_head * HEAD_STRIDE;

    // 2. Score all B=16 tokens in this block via 128-bit CUDA int4 loads (x=8 BF16 = 16 B)
    float qk[BLOCK_SIZE];
    for (int t = 0; t < block_size; ++t) {
      const int tok_idx = blk_idx * block_size + t;
      load_k_vec128_int4(k_blk, t, k_vec); // CUDA 4x32b int4 load (NOT 4-bit INT4!)
      qk[t] = (tok_idx < seq_len) ? warp_dot_product(q_reg, k_vec) * inv_sqrt_d : -INFINITY;
    }
    // 3. Tail-masked Online Softmax rescale + V accumulation in registers/SRAM
    update_online_softmax_and_v_acc(qk, v_cache, phys_blk, seq_len, blk_idx, acc, m_max, l_sum);
  }
  // 4. Cross-warp reduction in Shared Memory -> write final output vector once
  reduce_warps_in_smem_and_store(out, seq_idx, head_idx, acc, m_max, l_sum);
}`;

export const continuousBatchingAndPagedAttentionTopic: Topic = {
  id: '7-1-continuous-batching-paged-attention',
  number: '10.1',
  title: 'Continuous Batching & vLLM PagedAttention',
  summary:
    'Why classical fixed-shape ML serving collapses on autoregressive LLMs, how Orca iteration-level continuous batching eliminates GPU bubbles, how vLLM PagedAttention applies OS virtual memory to cut KV waste from 70% to <4%, and how custom gather-on-the-fly CUDA kernels execute paged attention with zero HBM copies.',
  status: 'ready',
  sections: [
    /* =========================================================================
       SECTION 7.1.1 — CONCEPT (5 SLIDES)
       ========================================================================= */
    {
      id: '7-1-1-continuous-batching-and-fragmentation',
      number: '10.1.1',
      title: 'Static Batching Bubbles, Continuous Batching & KV Fragmentation',
      depth: 'concept',
      summary:
        'Derives from first principles why autoregressive LLMs break classical ML inference servers, how iteration-level continuous batching eliminates straggler bubbles, and why naive contiguous KV-cache allocation immediately hits a 60–80% HBM fragmentation wall.',
      prerequisites: [
        'Prefill GEMM vs. Decode GEMV (ML Ch 4)',
        'KV-cache memory growth formula (ML Ch 4)',
        'Roofline arithmetic intensity during decode (ML Ch 4–5)',
      ],
      terms: [
        'Static Batching',
        'GPU Bubble',
        'End-of-Sequence (EOS)',
        'Continuous Batching',
        'Iteration-Level Scheduling',
        'Selective Batching',
        'Reservation Waste',
        'Internal Fragmentation',
        'External Fragmentation',
      ],
      slides: [
        {
          id: 'ml-7-1-1-classical-serving-breaks',
          title: 'Why LLM Serving Breaks Classical ML Inference Engines',
          subtitle:
            'Classical servers (NVIDIA Triton Inference Server, TF-Serving) assume stateless, fixed-shape single-pass execution — autoregressive LLMs violate every assumption',
          tag: 'Motivation',
          fragments: 3,
          takeaway:
            'An LLM request is a stateful, variable-duration process whose output length (10 vs. 4,000 tokens) and HBM footprint are unknown until it emits <EOS>.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="panel-box" style={{ padding: '0.46rem 0.68rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.28rem', fontSize: '0.7rem' }}>
                  4-Term Serving Vocabulary Primer (Self-Contained From Slide 1)
                </div>
                <div className="lab-grid-4" style={{ gap: '0.42rem', fontSize: '0.72rem', lineHeight: 1.35 }}>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.34rem 0.48rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Prefill</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Parallel read of the whole input prompt in 1 compute-heavy pass to build the initial KV-cache.</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.34rem 0.48rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Decode</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Serial output loop emitting 1 token per step until <code className="mono">&lt;EOS&gt;</code>; memory-BW bound.</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.34rem 0.48rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>TTFT</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Time To First Token: queue wait + Prefill latency before the user sees any reply.</div>
                  </div>
                  <div style={{ background: 'var(--bg-subtle)', padding: '0.34rem 0.48rem', borderRadius: '5px' }}>
                    <div className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>TPOT / ITL</div>
                    <div style={{ color: 'var(--text-secondary)' }}>Time Per Output Token / Inter-Token Latency: gap between consecutive streamed tokens.</div>
                  </div>
                </div>
              </div>
              <ClassicalVsLlmServingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--text-muted)' }}>
                      Classical ML Serving (ResNet / BERT · NVIDIA Triton Server)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>Single forward pass:</strong> 1 request = 1 deterministic kernel launch.</li>
                      <li><strong>Fixed tensor shapes:</strong> Batch 32 images into <code className="mono">[32, 3, 224, 224]</code>; every item finishes at the same microsecond.</li>
                      <li><strong>Stateless memory:</strong> Intermediate activations are freed immediately — zero cross-step KV state.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.62rem 0.8rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Autoregressive LLM Serving (Ch 4 Recap → New Crisis)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text)' }}>
                      <li><strong>Iterative decode loop:</strong> Hundreds/thousands of sequential passes until an unpredictable <code className="mono">&lt;EOS&gt;</code> token.</li>
                      <li><strong>Extreme length variance:</strong> User A asks &quot;Yes or no?&quot; (<code className="mono">10</code> tok); User B requests a refactor (<code className="mono">4,000</code> tok).</li>
                      <li><strong>Stateful growing HBM:</strong> Every active request pins a growing KV-cache across seconds of wall-clock time.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Remember Ch 4 Roofline Physics:</strong> Batch-1 decode is brutally HBM-bandwidth bound (arithmetic intensity ≈ 1). To amortize loading 140 GB of 70B weights per token, an LLM engine <em>must</em> batch dozens to hundreds of requests together — yet classical fixed-batch queues collapse on variable output lengths!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the four-term vocabulary strip at the top so every metric in Chapter 10 is self-contained: a request first runs <strong>Prefill</strong> (reading the prompt in parallel to fill its KV-cache, governing <strong>TTFT</strong> — Time To First Token), then enters <strong>Decode</strong> (generating one token per sequential forward pass, governing <strong>TPOT / ITL</strong> — Time Per Output Token / Inter-Token Latency). Because batch-1 decode streams the entire 140 GB of 70B BF16 weights from HBM for just one vector-matrix multiply (arithmetic intensity ≈ 1), leaving ~99% of Tensor Core FLOPs idle, an LLM engine <em>must</em> batch dozens to hundreds of requests together.
              </p>
              <p>
                <strong>Walking the diagram (<code>ClassicalVsLlmServingSvg</code>):</strong> On the left, classical ML serving frameworks (TensorFlow Serving, TorchServe, and early <strong>NVIDIA Triton Inference Server</strong> — the orchestrator, not <em>OpenAI Triton</em>, the GPU kernel DSL!) execute a single stateless forward pass over a fixed tensor like <code>[32, 3, 224, 224]</code>. All four items finish together at <code>t = 8 ms</code> with zero pinned HBM state. On the right, an autoregressive LLM batch pairs <code>Req A</code> (10 tokens), <code>Req B</code> (180 tokens), and <code>Req C</code> (4,000-token straggler). The dashed boxes show wasted padding bubbles after <code>Req A</code> and <code>Req B</code> emit <code>&lt;EOS&gt;</code>, while the bottom bar flags Head-of-Line starvation for newly queued requests waiting behind <code>Req C</code>.
              </p>
              <p>
                <strong>Previewing Slide 2 (<code>StaticBatchingBubblesSvg</code>):</strong> Next, we quantify that exact failure mode on a concrete Gantt chart (<code>t = 0</code> to <code>2,000</code> tokens): three short requests finishing at tokens 120, 380, and 210 leave their slots idle behind a 2,000-token straggler, collapsing useful GPU slot utilization to just <code>(120 + 380 + 210 + 2,000) / 8,000 = 33.9%</code> while blocking <code>Req 5</code> and <code>Req 6</code> in the HTTP queue.
              </p>
              <Callout kind="invariant" title="Two Structural Properties Unique to LLM Serving">
                <p>
                  (1) <strong>Unpredictable iteration count:</strong> You do not know whether a request will terminate after 8 tokens or 4,096 tokens until the model actually samples the End-of-Sequence (<code>&lt;EOS&gt;</code>) token. (2) <strong>Monotonically growing state:</strong> Every generated token appends new Key and Value vectors to HBM that must remain resident for every subsequent decode step.
                </p>
              </Callout>
            </>
          ),
          terms: ['Static Batching', 'End-of-Sequence (EOS)'],
        },
        {
          id: 'ml-7-1-1-static-batching-bubbles',
          title: 'Static Batching & GPU Bubbles: The Straggler Problem',
          subtitle:
            'When a batch must finish together, one 2,000-token response holds every finished slot hostage',
          tag: 'Failure Mode',
          fragments: 2,
          takeaway:
            'Under static request-level batching, GPU throughput is governed by the longest output in every batch (max length), turning 60%+ of decode slots into idle bubbles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StaticBatchingBubblesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Double Waste of a GPU Bubble
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Once <code className="mono">Req 1</code> emits <code className="mono">&lt;EOS&gt;</code> at token 120, its slot executes dummy padding for 1,880 more iterations <strong>AND</strong> its KV-cache stays pinned in HBM until <code className="mono">Req 4</code> finishes at token 2,000.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Head-of-Line Queue Starvation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      New arrivals (<code className="mono">Req 5, Req 6</code>) cannot enter the running batch. Even a 1-word query arriving at <code className="mono">t=150</code> must wait 1,850 decode steps (~40+ seconds!) just to start Prefill!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Static Batching</strong> (also called <em>request-level scheduling</em>) binds the lifetime of all requests in a batch together: no request leaves early, and no new request enters until the slowest straggler emits <code>&lt;EOS&gt;</code> or hits <code>max_tokens</code>. In <code>StaticBatchingBubblesSvg</code>, <code>Req 1</code> (120 tok), <code>Req 2</code> (380 tok), and <code>Req 3</code> (210 tok) finish early and sit inside dashed red GPU bubbles until <code>Req 4</code> (2,000 tok) exits — yielding just <code>(120 + 380 + 210 + 2,000) / 8,000 = 33.9%</code> useful slot utilization while <code>Req 5</code> and <code>Req 6</code> starve at the bottom of the queue.
              </p>
              <p>
                In real production chat and coding distributions, output lengths follow a heavy-tailed distribution (e.g., median ~150 tokens, p99 &gt; 2,000 tokens). With batch size <code>B = 32</code>, the probability that at least one request in the batch is a long tail straggler approaches <code>1 - (0.9)^32 ≈ 96.6%</code>! As a result, almost <em>every</em> static batch is dragged out to near-maximum length while the other 31 slots sit empty as <strong>GPU bubbles</strong>.
              </p>
              <Callout kind="pitfall" title="Why Increasing Static Batch Size Backfires">
                <p>
                  Naively raising static batch size <code>B</code> from 8 to 64 increases the expected maximum length inside each batch, worsening both GPU bubble fraction and queueing delay (TTFT) for newly arriving users!
                </p>
              </Callout>
            </>
          ),
          terms: ['Static Batching', 'GPU Bubble'],
        },
        {
          id: 'ml-7-1-1-continuous-batching',
          title: 'Iteration-Level Continuous Batching (Orca, OSDI 2022)',
          subtitle:
            'Move scheduling granularity from the entire request down to a single Transformer forward pass (1 token)',
          tag: 'Breakthrough',
          fragments: 2,
          takeaway:
            'Iteration-level scheduling evicts finished requests and admits new ones at every single decode step, lifting real-world LLM serving throughput by 5–20×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ContinuousBatchingOrcaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How Iteration-Level Scheduling Works
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of running <code className="mono">while(!all_done)</code> on a fixed batch, the engine scheduler invokes <code className="mono">step()</code> once per token: immediately return any sequence that emitted <code className="mono">&lt;EOS&gt;</code>, free its KV-cache, and slot in a queued request on the <em>next</em> iteration.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Selective Batching (Handling Ragged Lengths)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Requests in the batch are at wildly different token positions (e.g., <code className="mono">t=14</code> vs. <code className="mono">t=1,840</code>). <strong>Selective Batching</strong> flattens all active tokens into one packed 2D matrix <code className="mono">[Σ tokens, d]</code> for shared GEMMs (QKV, Output, MLP), and splits only the <strong>Attention</strong> op per sequence!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Yu et al. introduced <strong>Orca</strong> at USENIX OSDI 2022, establishing the foundational scheduling loop used by every modern LLM serving engine today (vLLM, TensorRT-LLM, SGLang, Hugging Face TGI — Text Generation Inference). The key insight is remarkably clean: a Transformer forward pass only consumes 1 token per decoding sequence (or <code>S</code> prompt tokens for a newly admitted prefill), so the scheduler does not need to lock requests together across iterations.
              </p>
              <p>
                Why couldn&apos;t naive PyTorch tensors batch a 14-token sequence with a 1,840-token sequence? Because standard 3D batched tensors <code>[B, S, d]</code> require identical sequence lengths along dimension <code>S</code>. Orca&apos;s <strong>Selective Batching</strong> observes that <em>non-attention</em> layers (RMSNorm, QKV projections, SwiGLU MLP, LM Head) are strictly token-wise — they do not care which sequence a token belongs to! Only Self-Attention interacts across tokens within the same sequence. By packing all tokens across the batch into a ragged 2D tensor <code>[total_tokens, d]</code> for all linear GEMMs and running variable-length attention kernels (today: FlashAttention <code>varlen</code> / PagedAttention) per sequence, zero padding FLOPs are wasted.
              </p>
              <Callout kind="research" title="Orca (OSDI 2022) Throughput Leap">
                <p>
                  On GPT-3 scale workloads with realistic variable output lengths, iteration-level continuous batching achieved up to <strong>36.9× higher throughput</strong> at the same latency budget compared to FasterTransformer static batching (and routinely delivers <strong>5–20×</strong> gains in production deployments).
                </p>
              </Callout>
            </>
          ),
          terms: ['Continuous Batching', 'Iteration-Level Scheduling', 'Selective Batching'],
          references: [
            {
              label: 'Orca: A Distributed Serving System for Transformer-Based Generative Models',
              authors: 'Gyeong-In Yu, Joo Seong Jeong, Geon-Woo Kim, Soojeong Kim, Byung-Gon Chun',
              venue: 'USENIX OSDI',
              year: 2022,
              note: 'Introduced iteration-level scheduling (continuous batching) and selective batching.',
            },
          ],
        },
        {
          id: 'ml-7-1-1-queueing-tail-latency',
          title: 'Queueing Theory & Tail Latency: Why 100% Utilization Fails',
          subtitle:
            'Formalizing concurrency, heavy-tailed decode variance, and Head-of-Line blocking via Little’s Law, M/G/1 Pollaczek–Khinchine, and Kingman’s G/G/1 bound',
          tag: 'Queueing Math',
          takeaway:
            'Because LLM output lengths are heavy-tailed (c_s² ≫ 1), queueing delay scales as ρ/(1−ρ)·c_s² — forcing production clusters to cap utilization near 70–85% and abandon strict FCFS admission.',
          visual: (
            <Derivation
              title="First-Principles Queueing Laws for Variable-Length LLM Serving"
              steps={[
                {
                  label: '1. Little’s Law (Connecting Throughput to KV Concurrency)',
                  tex: 'B_{\\text{avg}} = \\lambda \\cdot W_{\\text{service}} = \\lambda \\cdot \\left(\\text{TTFT} + \\overline{S}_{\\text{out}} \\cdot \\text{TPOT}\\right)',
                  note: 'At arrival rate λ = 20 req/s and mean residence W = 4 s (e.g., 200 tok @ 20 ms TPOT), the GPU MUST hold B_avg = 80 concurrent KV-caches in HBM just to stay stable.',
                },
                {
                  label: '2. M/G/1 Pollaczek–Khinchine & Kingman’s G/G/1 Mean Wait',
                  tex: 'W_q^{\\text{G/G/1}} \\approx \\left(\\frac{\\rho}{1 - \\rho}\\right) \\cdot \\left(\\frac{c_a^2 + c_s^2}{2}\\right) \\cdot \\mathbb{E}[S], \\qquad c_s^2 = \\frac{\\text{Var}(S)}{\\mathbb{E}[S]^2}',
                  note: 'M/G/1 sets arrival squared CV c_a² = 1 (Pollaczek–Khinchine). Notice the double penalty: wait explodes both as ρ → 1 AND linearly in service-time variance c_s²!',
                },
                {
                  label: '3. Heavy-Tailed CoT Variance Forbids ρ → 1 & Preemption Thrashing',
                  tex: '\\text{CoT } \\overline{S}_{\\text{out}} \\approx 200\\text{--}8{,}000 \\implies c_s^2 \\in [3, 25], \\qquad \\rho_{\\text{eff}} = \\lambda(\\mathbb{E}[S] + p_{\\text{preempt}}\\Delta_{\\text{recomp}}) < 1',
                  note: 'At c_s²=8, pushing ρ from 0.75 → 0.95 jumps ρ/(1−ρ) from 3× to 19× (6.3× TTFT!). Worse: saturating KV blocks forces PagedAttention recompute/swap preemptions (+Δ_recomp), driving ρ_eff ≥ 1 into a death-spiral thrashing collapse unless KV admission caps at ≤ 85–90%!',
                },
                {
                  label: '4. FCFS Head-of-Line (HoL) Blocking vs. SRPT Intuition',
                  tex: '\\mathbb{E}[W_q^{\\text{SRPT}}] \\le \\mathbb{E}[W_q^{\\text{FCFS}}] \\quad (\\text{provably optimal mean wait for heavy tails})',
                  note: 'Strict First-Come, First-Served (FCFS) traps 10-token queries behind 4,000-token stragglers. Shortest Remaining Processing Time (SRPT) intuition drives output-length predictors & multi-level feedback queues (with aging to prevent starvation).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A common mistake when sizing LLM clusters is dividing GPU peak throughput by average request tokens and expecting 95–100% utilization. <strong>Kingman&apos;s formula</strong> (for general <code>G/G/1</code> queues) and the exact <strong>Pollaczek–Khinchine</strong> formula (for Poisson arrivals <code>M/G/1</code>) prove why that fails mathematically whenever service times vary wildly.
              </p>
              <p>
                Two factors amplify tail queueing latency in LLMs: (1) <strong>bursty traffic</strong> (agent loops and IDE completions arrive in correlated spikes, raising <code>c_a² &gt; 1</code>), and (2) <strong>heavy-tailed output lengths</strong> (a 4,000-token reasoning trace takes 400× longer than a 10-token classification, driving <code>c_s² ≫ 1</code>).
              </p>
              <Callout kind="production" title="From Queueing Theory to Production Schedulers">
                <p>
                  Because true output length is unknown until <code>&lt;EOS&gt;</code>, engines cannot run exact SRPT blindly — instead, modern routers combine <strong>prompt-length / prefix-aware routing</strong>, <strong>predicted-length priority queues</strong>, and <strong>utilization headroom (ρ ≤ 0.80)</strong> before triggering admission control or autoscaling.
                </p>
              </Callout>
            </>
          ),
          terms: ['Little’s Law', 'Pollaczek–Khinchine / Kingman Formula', 'Head-of-Line (HoL) Blocking'],
        },
        {
          id: 'ml-7-1-1-kv-fragmentation-crisis',
          title: 'The Next Wall: The KV-Cache Fragmentation Crisis',
          subtitle:
            'Continuous batching unlocks high concurrency — until contiguous HBM pre-allocation wastes 60–80% of VRAM and caps batch size',
          tag: 'Memory Wall',
          fragments: 2,
          takeaway:
            'Because output lengths are unknown upfront, pre-allocating contiguous HBM slabs of size max_seq_len wastes 60–80% of GPU memory across reservation, internal, and external fragmentation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KvFragmentationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Concrete Math (Llama-3 70B on 4× H100)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      With GQA (<code className="mono">320 KiB/tok</code> in BF16), reserving contiguous <code className="mono">max_seq = 8,192</code> locks <strong>2.50 GiB per request</strong> upfront. If typical requests average 600 tokens (<code className="mono">187.5 MiB = 0.18 GiB</code>), <strong>92.7% of that slab sits empty</strong> — cutting maximum batch size by 10×!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Not Just Reallocate &amp; Copy on Growth?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Like C++ <code className="mono">std::vector::push_back</code>, doubling and <code className="mono">cudaMemcpy</code>-ing gigabytes of KV tensors stalls HBM bandwidth and triggers catastrophic <strong>external fragmentation</strong> across thousands of asynchronous request completions.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once Orca-style continuous batching removed compute bubbles, serving engineers immediately hit a hard second wall: <strong>HBM capacity for KV-caches</strong>. Even on an 80 GiB H100 GPU, after model weights consume ~40–60% of VRAM, the remaining 20–40 GiB of KV-cache space dictates the maximum concurrent batch size <code>B</code>.
              </p>
              <p>
                Existing frameworks (FasterTransformer, Orca) required each request&apos;s KV-cache tensor to live in a <strong>contiguous region of GPU HBM</strong> because standard PyTorch/CUDA attention kernels indexed keys via simple pointer arithmetic (<code>base_ptr + token_idx * stride</code>). Because the engine cannot predict how many tokens a request will generate, it had to pre-allocate a contiguous chunk sized to <code>max_seq_len</code> (e.g., 2,048 or 8,192 tokens) upon request admission.
              </p>
              <Callout kind="production" title="Kwon et al. (SOSP 2023) Empirical Measurement">
                <p>
                  Profiling production LLM engines (FasterTransformer and Orca) revealed that only <strong>20.4% to 38.2%</strong> of allocated KV-cache HBM actually held real token states — meaning <strong>62% to 80% of GPU KV memory was completely wasted</strong> on reservation, internal fragmentation, and external fragmentation!
                </p>
              </Callout>
            </>
          ),
          terms: ['Reservation Waste', 'Internal Fragmentation', 'External Fragmentation'],
          references: [
            {
              label: 'Efficient Memory Management for Large Language Model Serving with PagedAttention',
              authors: 'Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, Ion Stoica',
              venue: 'ACM SOSP',
              year: 2023,
              note: 'Measured 60–80% KV-cache HBM waste in existing contiguous-allocation LLM engines.',
            },
          ],
        },
        {
          id: 'ml-7-1-1-check',
          title: 'Diagnostic Check: Static Batching & Contiguous KV Bottlenecks',
          subtitle: 'Apply continuous batching and KV fragmentation physics to a real production incident',
          tag: 'Retrieval Check',
          takeaway:
            'High HBM utilization with low GPU compute utilization is the classic signature of contiguous KV-cache fragmentation starving continuous batching concurrency.',
          visual: (
            <CheckQuestion
              scenario="Cluster: 4× H100 (TP=4) serving Llama-3 70B · max_seq_len = 8,192 · Static batching B=16 · Median output = 180 tok, p99 output = 3,200 tok · Telemetry: GPU HBM = 94% allocated, Tensor Core util = 12%, Queue wait = 18 s."
              prompt="You migrate this server from Static Batching to Iteration-Level Continuous Batching, keeping contiguous max_seq_len KV pre-allocation. What happens next?"
              options={[
                {
                  id: 'a',
                  label: 'HBM usage immediately drops from 94% to 15% because continuous batching auto-compresses KV tensors',
                  detail: 'Scheduling frequency does not change memory allocation granularity or tensor precision.',
                },
                {
                  id: 'b',
                  label: 'GPU bubbles vanish, yet max concurrency stays near B≈16 because contiguous slabs still waste ~80% of HBM',
                  detail: 'Continuous batching fixes idle-slot bubbles, yet HBM fragmentation still blocks admitting more concurrent requests.',
                },
                {
                  id: 'c',
                  label: 'Tensor Core utilization hits 95% because B=16 saturates the H100 BF16 Roofline ridge point (~295 FLOPs/byte)',
                  detail: 'Assumes B=16 is compute-bound during autoregressive decode.',
                },
                {
                  id: 'd',
                  label: 'Throughput drops because Selective Batching cannot combine ragged sequence lengths in MLP layers',
                  detail: 'Assumes MLP layers require padded rectangular tensors.',
                },
              ]}
              correctId="b"
              explanation="Iteration-level continuous batching immediately eliminates straggler GPU bubbles (freeing finished slots on the very next token step), which boosts throughput significantly. However, because each admitted request STILL pre-allocates a contiguous 8,192-token KV slab (2.5 GiB) despite averaging ~180 tokens, HBM remains 94% locked by reservation/internal waste — capping batch size far below the H100 Roofline ridge point (~295). Solving the memory wall requires non-contiguous paging (vLLM PagedAttention)!"
            />
          ),
          notes: (
            <>
              <p>
                Read the telemetry pair as a classic systems diagnostic: <strong>94% HBM allocated</strong> paired with just <strong>12% Tensor Core utilization</strong> proves the GPU is <em>capacity-bound</em>, not compute-bound. Switching to Orca-style iteration-level continuous batching eliminates idle straggler slots immediately, yet it does not change how KV-cache memory is allocated. Each admitted request still reserves a contiguous 8,192-token slab (2.5 GiB) despite generating a median of only 180 tokens, so HBM fills up around <code>B ≈ 16</code> and stalls admission.
              </p>
              <p>
                Option A confuses scheduling granularity with memory compression; Option C mistakes decode at <code>B = 16</code> for compute-bound GEMM (still far below the H100 BF16 ridge point of ~295 FLOPs/byte); Option D forgets that Orca&apos;s Selective Batching handles ragged lengths natively in linear/MLP layers. This exact progression mirrors history: Orca (2022) solved <em>compute-slot bubbles</em>, which immediately exposed <em>contiguous KV-cache HBM fragmentation</em> as the primary bottleneck solved by vLLM PagedAttention (2023) in Section 10.1.2.
              </p>
            </>
          ),
        },
      ],
    },

    /* =========================================================================
       SECTION 7.1.2 — MECHANISM (5 SLIDES)
       ========================================================================= */
    {
      id: '7-1-2-vllm-paged-attention-mechanism',
      number: '10.1.2',
      title: 'vLLM & PagedAttention: Virtual Memory for GPU HBM',
      depth: 'mechanism',
      summary:
        'Explains how vLLM PagedAttention adapts OS virtual memory paging to GPU HBM KV-caches via fixed-size 16-token KV blocks, per-request Block Tables, zero-copy Copy-on-Write (CoW) sharing, and Swap-vs-Recompute preemption under 100% HBM saturation.',
      prerequisites: [
        'Contiguous KV reservation/internal/external fragmentation (Section 10.1.1)',
        'Prefill GEMM vs. PCIe bandwidth intuition (ML Ch 4–5)',
      ],
      terms: [
        'PagedAttention',
        'KV Block',
        'Logical Block',
        'Physical Block',
        'Block Table',
        'Copy-on-Write (CoW)',
        'Reference Count (refcount)',
        'Preemption',
        'Swapping vs. Recomputation',
      ],
      slides: [
        {
          id: 'ml-7-1-2-paged-attention-os-analogy',
          title: 'vLLM & PagedAttention: OS Virtual Memory for GPU HBM',
          subtitle:
            'Kwon et al. (ACM SOSP 2023) decouple logical token continuity from physical HBM contiguity using fixed-size KV blocks',
          tag: 'Core Mechanism',
          fragments: 2,
          takeaway:
            'PagedAttention partitions every sequence KV-cache into fixed B=16-token physical blocks mapped through a per-request Block Table — eliminating external fragmentation and cutting internal waste to <4%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PagedAttentionMappingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Exact OS Virtual Memory Analogy
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="kv-row"><span>OS Process</span><span className="mono" style={{ color: 'var(--accent)' }}>LLM Request (Sequence)</span></div>
                      <div className="kv-row"><span>Virtual Page (4 KiB)</span><span className="mono" style={{ color: 'var(--accent)' }}>Logical KV Block (B = 16 tok)</span></div>
                      <div className="kv-row"><span>Physical RAM Frame</span><span className="mono" style={{ color: 'var(--ok)' }}>Physical HBM KV Block</span></div>
                      <div className="kv-row"><span>Page Table (PT)</span><span className="mono" style={{ color: 'var(--purple)' }}>Per-Request Block Table</span></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Waste Drops from ~70% to &lt;4%
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>Zero reservation waste:</strong> Blocks are allocated <em>on demand</em> only when a new 16-token boundary is crossed.</li>
                      <li><strong>Zero external fragmentation:</strong> All physical blocks are identical fixed size — any free block satisfies any request!</li>
                      <li><strong>Tiny internal waste:</strong> At most <code className="mono">B − 1 = 15</code> unused token slots in the very last block (avg 7.5 tok/req → &lt;4%!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Operating systems solved physical memory fragmentation in the 1960s with <strong>demand paging</strong>: a program sees a clean, contiguous virtual address space divided into fixed-size pages, while the OS maps those virtual pages to arbitrary, non-contiguous physical DRAM frames via a per-process <strong>Page Table</strong>.
              </p>
              <p>
                <strong>vLLM</strong> (Kwon et al., SOSP 2023) applies this exact abstraction to GPU HBM KV-caches. At startup, vLLM profiles model weight memory and carves all remaining free HBM into a flat pool of fixed-size <strong>Physical KV Blocks</strong>, each holding the Key and Value vectors for exactly <code>B</code> tokens (typically <code>B = 16</code> or <code>32</code>). Each request sees a contiguous sequence of <strong>Logical KV Blocks</strong> (<code>L0, L1, L2, ...</code>), and vLLM&apos;s CPU-side Block Manager maintains a tiny integer array — the <strong>Block Table</strong> — mapping each logical block index to its physical block ID in GPU HBM.
              </p>
              <Callout kind="invariant" title="No Hardware MMU Needed on the GPU">
                <p>
                  Unlike a CPU that relies on a hardware <strong>MMU (Memory Management Unit)</strong> and <strong>TLB (Translation Lookaside Buffer)</strong> to translate every memory load/store, the LLM engine controls the attention kernel itself! The CPU scheduler updates the tiny integer Block Table in host memory (~kilobytes per batch), copies it to GPU HBM once per decode step, and the custom <strong>PagedAttention CUDA kernel</strong> performs the <code>logical → physical</code> lookup directly in software.
                </p>
              </Callout>
            </>
          ),
          terms: ['PagedAttention', 'KV Block', 'Logical Block', 'Physical Block', 'Block Table'],
          references: [
            {
              label: 'Efficient Memory Management for Large Language Model Serving with PagedAttention',
              authors: 'Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, Ion Stoica',
              venue: 'ACM SOSP',
              year: 2023,
            },
          ],
        },
        {
          id: 'ml-7-1-2-block-table-lifecycle',
          title: 'Step-by-Step Lifecycle: On-Demand Block Table Allocation',
          subtitle:
            'Trace how a 30-token prompt grows through decode steps with zero pre-allocation and O(1) teardown',
          tag: 'State Trace',
          takeaway:
            'vLLM allocates physical KV blocks lazily only when the active block fills up (every B=16 tokens) and reclaims them in O(1) into a free-block stack upon <EOS>.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <StateTrace
                title="vLLM Block Manager Trace (Block Size B = 16 tokens)"
                columns={['Engine State', 'Current Value', 'Change']}
                steps={[
                  {
                    label: 'Prefill (30 prompt tokens)',
                    summary:
                      'Request arrives with 30 prompt tokens. Needs ceil(30 / 16) = 2 physical blocks. Pops P7 and P1 from the Free Block Stack.',
                    state: {
                      'Sequence Length': '30 tokens',
                      'Block Table [L0, L1, L2]': '[P7 (16/16), P1 (14/16), —]',
                      'Free Block Stack (top)': '[P11, P4, P9, P2, ...]',
                      'Wasted Token Slots': '2 slots (last block P1)',
                      'Action': 'Allocate 2 blocks; write K/V[0..29]',
                    },
                  },
                  {
                    label: 'Decode Step 1 (tok #31)',
                    summary:
                      'Token #31 fits into Logical Block L1 (slot 14 of P1). Zero new allocation required!',
                    state: {
                      'Sequence Length': '31 tokens',
                      'Block Table [L0, L1, L2]': '[P7 (16/16), P1 (15/16), —]',
                      'Free Block Stack (top)': '[P11, P4, P9, P2, ...]',
                      'Wasted Token Slots': '1 slot (P1)',
                      'Action': 'Append K30, V30 into P1[14]',
                    },
                  },
                  {
                    label: 'Decode Step 2 (tok #32)',
                    summary:
                      'Token #32 fills slot 15 of P1. Logical Block L1 is now 100% full (16/16).',
                    state: {
                      'Sequence Length': '32 tokens',
                      'Block Table [L0, L1, L2]': '[P7 (16/16), P1 (16/16), —]',
                      'Free Block Stack (top)': '[P11, P4, P9, P2, ...]',
                      'Wasted Token Slots': '0 slots (100% utilization!)',
                      'Action': 'Append K31, V31 into P1[15]',
                    },
                  },
                  {
                    label: 'Decode Step 3 (tok #33 — Block Boundary!)',
                    summary:
                      'P1 is full! Block Manager lazily pops physical block P11 from Free Stack and maps L2 → P11 (completely non-contiguous with P7 & P1).',
                    status: 'ok',
                    state: {
                      'Sequence Length': '33 tokens',
                      'Block Table [L0, L1, L2]': '[P7 (16/16), P1 (16/16), P11 (1/16)]',
                      'Free Block Stack (top)': '[P4, P9, P2, ...]',
                      'Wasted Token Slots': '15 slots (only tail block P11)',
                      'Action': 'Pop P11; append K32, V32 into P11[0]',
                    },
                  },
                  {
                    label: 'Emit <EOS> (Completion)',
                    summary:
                      'Sequence finishes! Decrement refcounts on [P7, P1, P11] → push all 3 back onto Free Stack in O(1) with zero HBM zeroing or compaction.',
                    status: 'ok',
                    state: {
                      'Sequence Length': 'DONE (33 tokens)',
                      'Block Table [L0, L1, L2]': 'Freed',
                      'Free Block Stack (top)': '[P11, P1, P7, P4, P9, P2, ...]',
                      'Wasted Token Slots': '0 (100% reclaimed instantly)',
                      'Action': 'O(1) stack push; ready for next request',
                    },
                  },
                ]}
              />
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.8rem' }}>
                  <strong>HBM-to-Concurrency Capacity Formula:</strong>{' '}
                  <code className="mono">N_kv_blocks = floor((M_gpu · u − M_weights − M_act) / (B · KV_tok_per_GPU))</code>, where{' '}
                  <code className="mono">u = gpu_memory_utilization</code> (e.g., 0.90) and{' '}
                  <code className="mono">M_act</code> is activation + CUDA Graph scratchpad. Max concurrent batch:{' '}
                  <code className="mono">B_max ≈ (N_kv_blocks · B) / S_avg</code>.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how lightweight block management is: the GPU never runs <code>cudaMalloc</code> or <code>cudaFree</code> during request serving! All KV-cache HBM is pre-allocated once at engine boot as a single giant tensor of shape <code>[num_physical_blocks, ...]</code>, and managing blocks at runtime is just pushing and popping integer IDs on a CPU-side Python/C++ free stack.
              </p>
              <Callout kind="production" title="Why Zero Compaction Is Needed">
                <p>
                  Because every physical block is strictly uniform in size (<code>B = 16</code> tokens), returning <code>P7</code>, <code>P1</code>, and <code>P11</code> in arbitrary scattered positions never fragments the free pool. Any future request can grab <code>P11</code> as its Logical Block 0 without ever moving a single byte of HBM.
                </p>
              </Callout>
            </>
          ),
        },
        {
          id: 'ml-7-1-2-cow-sharing',
          title: 'Zero-Copy Sharing & Copy-on-Write (CoW) Reference Counting',
          subtitle:
            'Just like OS fork(), multiple sequences share identical prompt or beam KV blocks until a write diverges',
          tag: 'Memory Deduplication',
          fragments: 2,
          takeaway:
            'Block-level reference counting and Copy-on-Write let parallel sampling (n=4), beam search, and shared system prompts deduplicate physical KV blocks with zero upfront copying.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CopyOnWriteSharingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Where Block Sharing Pays Off Massively
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>Parallel Sampling (<code className="mono">n=4</code> / Best-of-N):</strong> Samples <code className="mono">n</code> independent candidate outputs from one prompt so a verifier can pick the best; all <code className="mono">n</code> share the prompt blocks (<code className="mono">ref = n</code>).</li>
                      <li><strong>Beam Search:</strong> Keeps the top-<code className="mono">k</code> highest-probability partial sequences at each step, pruning losing beams (<code className="mono">ref--</code>, freed at <code className="mono">0</code>) and forking winning prefixes.</li>
                      <li><strong>Shared System Prompts:</strong> 100 concurrent agents sharing a 2,048-token system prompt store it <em>once</em> (foundation for Ch 11 Prefix Caching!).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      The Copy-on-Write (CoW) Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Before appending a newly generated token to physical block <code className="mono">P</code>, the scheduler checks <code className="mono">refcount[P]</code>. If <code className="mono">refcount == 1</code>, write in-place. If <code className="mono">refcount &gt; 1</code>, pop a fresh block <code className="mono">P_new</code>, execute a tiny GPU block-copy kernel (<code className="mono">P → P_new</code>, just 16 tokens!), decrement <code className="mono">refcount[P]</code>, and write into <code className="mono">P_new</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In contiguous KV engines, generating <code>n = 4</code> parallel completions for the same 2,048-token prompt meant duplicating the 2,048-token prompt KV-cache 4 times in HBM. In <strong>vLLM PagedAttention</strong>, duplicating a sequence is literally an <code>O(#blocks)</code> metadata copy of its integer Block Table plus incrementing each physical block&apos;s <code>refcount</code> — identical to how Linux <code>fork()</code> shares read-only page table entries between parent and child processes!
              </p>
              <p>
                Notice that a Copy-on-Write copy is <em>only</em> ever triggered on a single partially filled boundary block where two diverging sequences want to write different tokens into the same 16-token block. Every preceding full prefix block remains untouched and shared at zero memory cost for the entire lifetime of all branches.
              </p>
              <Callout kind="research" title="Measured Beam Search & Parallel Sampling Savings">
                <p>
                  Kwon et al. (SOSP 2023) measured up to <strong>55% KV-cache memory reduction</strong> on beam search (beam width 4–6) and parallel sampling workloads, translating directly into up to <strong>2.2× higher throughput</strong> on complex decoding strategies.
                </p>
              </Callout>
            </>
          ),
          terms: ['Copy-on-Write (CoW)', 'Reference Count (refcount)'],
        },
        {
          id: 'ml-7-1-2-preemption-swap-vs-recompute',
          title: 'Memory Pressure & Preemption: Swap to CPU DRAM vs. Recompute',
          subtitle:
            'Because output lengths are unknown, active requests can still fill 100% of physical blocks — how does the engine recover without crashing (OOM)?',
          tag: 'Cost Model',
          takeaway:
            'Under 100% KV-pool saturation, vLLM preempts the newest request (FCFS: First-Come, First-Served) — and for fragmented B=16 blocks, discarding KV and recomputing via a single Prefill GEMM beats fragmented PCIe DMA swapping.',
          visual: (
            <Derivation
              title="Preemption Recovery Crossover: PCIe Swap vs. Compute-Bound Recomputation"
              steps={[
                {
                  label: 'Trigger: 100% HBM Physical KV Pool Full',
                  tex: '\\text{free\\_blocks} = 0 \\implies \\text{Preempt newest request (LIFO eviction to preserve FCFS)}',
                  note: 'LIFO (Last-In, First-Out) victim selection preserves FCFS (First-Come, First-Served) fairness for older requests. All-or-nothing eviction frees ALL blocks of the victim sequence so survivors can finish.',
                },
                {
                  label: 'Policy A — Swapping (GPU HBM ↔ Host CPU DRAM over PCIe DMA)',
                  tex: 'T_{\\text{swap}}(S) \\approx \\frac{2 \\cdot S \\cdot \\text{KV}_{\\text{tok}}}{\\text{BW}_{\\text{DMA,eff}}} \\quad (\\text{swap out} + \\text{swap back in})',
                  note: 'Direct Memory Access (DMA) over PCIe Gen5 x16 peaks near ~50 GB/s on large contiguous buffers, yet scattering thousands of non-contiguous 16-token blocks across layers without pinned staging drops effective DMA throughput to ~5–8 GB/s (64–100 ms for 256 MiB!).',
                },
                {
                  label: 'Policy B — Recomputation (Discard KV → Re-Prefill [prompt + generated])',
                  tex: 'T_{\\text{recomp}}(S) \\approx \\frac{2 \\cdot P_{\\text{model}} \\cdot S + 4 \\cdot L \\cdot n_q \\cdot d_h \\cdot S^2}{\\text{FLOPs}_{\\text{TensorCore}}}',
                  note: 'Because generated token IDs are already known, vLLM runs ONE compute-bound Prefill pass (not slow decode!). Note the quadratic O(S²) attention term: negligible at S=2K, significant at S≥32K.',
                },
                {
                  label: 'Crossover Rule (Kwon et al., SOSP 2023)',
                  tex: 'T_{\\text{recomp}} < T_{\\text{swap}} \\iff \\text{small } B \\text{ (16–32) and moderate } S \\text{ on fast Tensor Cores}',
                  note: 'For Llama-3 8B (S=2,048, 256 MiB KV) on H100: single-GEMM recomputation takes ~33–55 ms with zero CPU RAM needed, beating ~64–100 ms fragmented block DMA swap — making Recomputation the vLLM default!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Eliminating fragmentation does not eliminate the fundamental uncertainty of LLM outputs: if 64 requests are admitted and all 64 decide to generate 3,000 tokens simultaneously, the physical KV block pool can still reach 100% utilization. Without a recovery mechanism, the server would crash with CUDA Out-Of-Memory (OOM).
              </p>
              <p>
                vLLM adopts <strong>FCFS (First-Come, First-Served)</strong> fairness via <strong>LIFO (Last-In, First-Out)</strong> preemption: it evicts the <em>most recently arrived</em> request all-at-once and places it back at the front of the waiting queue once space opens up. (Production engines also enforce preemption rate caps and admission control so repeated preemptions cannot cause livelock/thrashing.)
              </p>
              <Callout kind="production" title="Why vLLM Defaults to Recomputation Over Swapping">
                <p>
                  For Llama-3 8B (<code>128 KiB/tok</code> KV in BF16 → <code>256 MiB</code> at <code>S = 2,048</code>; <code>16 GFLOPs/tok</code> linear prefill) on an H100 (<code>989 TFLOPS</code> peak BF16): recomputing 2,048 tokens takes <code>~33 ms</code> at peak (<code>~55 ms</code> at 60% MFU) and uses zero host CPU RAM. While contiguous PCIe Gen5 x16 peaks near 50 GB/s (~10 ms ideal), swapping 128 scattered 16-token blocks per layer across unpinned host buffers suffers per-DMA scatter overhead and PCIe root-complex contention (dropping effective throughput to <strong>~5–8 GB/s</strong>, or <strong>64–100 ms</strong> round-trip). Swapping only wins at huge block sizes, ultra-long contexts where the <code>O(S²)</code> attention term dominates recompute, or when Tensor Cores are saturated.
                </p>
              </Callout>
            </>
          ),
          terms: ['Preemption', 'Swapping vs. Recomputation'],
        },
        {
          id: 'ml-7-1-2-check',
          title: 'Diagnostic Check: PagedAttention Block Accounting & CoW',
          subtitle: 'Calculate exact physical block allocation and Copy-on-Write triggers',
          tag: 'Retrieval Check',
          takeaway:
            'Parallel sampling shares every full prompt block at refcount = n and triggers at most a single-block CoW copy only if the prompt does not end on an exact block boundary.',
          visual: (
            <CheckQuestion
              scenario="Engine: vLLM PagedAttention (B = 16 tokens/block) · Request arrives with a 1,024-token prompt and asks for n = 4 parallel completions (each generates 64 unique tokens)."
              prompt="How many total physical KV blocks are consumed when all 4 completions finish, and how many Copy-on-Write block copies were triggered at token #1,025?"
              options={[
                {
                  id: 'a',
                  label: '80 physical blocks total · 64 CoW copies (all prompt blocks copied on the first generated token)',
                  detail: 'Assumes writing token #1,025 mutates every preceding prompt block.',
                },
                {
                  id: 'b',
                  label: '272 physical blocks total (4×64 prompt + 4×4 unique) · 4 CoW copies on divergence',
                  detail: 'Assumes prompt blocks are duplicated upfront for each parallel candidate.',
                },
                {
                  id: 'c',
                  label: '80 physical blocks total (64 shared + 4×4 unique) · 0 CoW copies (1,024 divides cleanly by 16)',
                  detail: 'Prompt fills 64 full blocks (ref=4); each branch immediately allocates a fresh block for token #1,025.',
                },
                {
                  id: 'd',
                  label: '83 physical blocks total (64 shared + 3 CoW + 16 unique) · 3 CoW copies on the last block',
                  detail: 'Would only happen if prompt length were NOT divisible by 16 (e.g., 1,020 tokens).',
                },
              ]}
              correctId="c"
              explanation="1,024 / 16 = 64 exact full blocks! All 4 candidates share those 64 physical prompt blocks (refcount = 4), saving 3 × 64 = 192 physical blocks (70.6% savings!). Because block #63 is already 16/16 full, when the 4 candidates diverge at token #1,025, each branch simply allocates a fresh physical block (4 blocks per candidate for 64 unique tokens = 16 blocks) → 64 + 16 = 80 blocks total and ZERO CoW copies! (Had the prompt been 1,020 tokens, block #63 would be 12/16 full with ref=4, triggering 3 CoW copies of that single boundary block.)"
            />
          ),
          notes: (
            <>
              <p>
                Walk the block-table math in three quick steps: (1) divide the prompt by the block size — <code>1,024 ÷ 16 = 64</code> exact full physical blocks, shared by all <code>n = 4</code> completions at <code>refcount = 4</code>; (2) check whether token #1,025 mutates any existing block — because block #63 is already 16/16 full, every branch allocates a fresh block immediately, triggering <strong>0 Copy-on-Write copies</strong>; and (3) add the unique output blocks — <code>64 ÷ 16 = 4</code> blocks per completion × 4 completions = 16 blocks, for <code>64 + 16 = 80</code> total physical blocks (saving 192 blocks, or 70.6%, vs. Option B&apos;s 272).
              </p>
              <p>
                Option A mistakenly assumes writing a new token copies earlier read-only prompt blocks. Notice the subtle boundary case in Option D: had the prompt been 1,020 tokens (4 slots remaining in block #63), writing token #1,021 would trigger <code>n − 1 = 3</code> CoW copies of that single tail block. That is why production deployments often pad shared system prompts to exact multiples of <code>block_size</code> (16 or 32 tokens)!
              </p>
            </>
          ),
        },
      ],
    },

    /* =========================================================================
       SECTION 7.1.3 — INTERNALS (4 SLIDES)
       ========================================================================= */
    {
      id: '7-1-3-paged-attention-internals-and-lab',
      number: '10.1.3',
      title: 'PagedAttention CUDA Kernel Internals & Interactive Lab',
      depth: 'internals',
      summary:
        'Dissects the GPU warp-level PagedAttention kernel gathering non-contiguous KV blocks on the fly with coalesced 128-bit HBM loads, evaluates block-size trade-offs and FlashInfer, and provides the interactive PagedAttention & Scheduler Simulator lab.',
      prerequisites: [
        'Online Softmax & FlashAttention SRAM tiling (ML Ch 5)',
        'Block Tables & CoW sharing (Section 10.1.2)',
      ],
      terms: [
        'Gather-on-the-Fly',
        'Coalesced 128-bit Vector Load (CUDA int4)',
        'KV Memory Layout',
        'FlashInfer',
      ],
      slides: [
        {
          id: 'ml-7-1-3-paged-kernel-internals',
          title: 'Inside the PagedAttention CUDA Kernel (Gather-on-the-Fly)',
          subtitle:
            'How the GPU reads non-contiguous physical KV blocks directly inside fused attention — zero extra HBM copy pass!',
          tag: 'CUDA Kernel',
          takeaway:
            'PagedAttention scores all B=16 tokens per physical block inside the attention warp loop via 128-bit CUDA int4 vector loads and tail-block masking, with zero HBM defragmentation copies.',
          visual: (
            <CodeWalkthrough
              title="vLLM PagedAttention v1 Decode Kernel (Simplified CUDA C++)"
              filename="csrc/attention/attention_kernels.cu"
              language="c"
              code={PAGED_ATTN_KERNEL_CODE}
              steps={[
                {
                  title: 'Vectorized Physical KV Cache Layout (BF16)',
                  lines: [2, 3, 4, 5],
                  tag: 'HBM Layout',
                  explanation:
                    'k_cache uses __nv_bfloat16 with shape [num_blocks, num_kv_heads, head_size/x, B, x] where x = 16 / sizeof(__nv_bfloat16) = 8 BF16 elements (16 bytes). Each 16-byte chunk loads via CUDA’s 4×32-bit int4 vector struct — NOT 4-bit INT4 quantization from Ch 6 — issuing coalesced 128-byte warp cache-line transactions!',
                },
                {
                  title: 'Per-Sequence Block Table Slice',
                  lines: [10, 11, 12, 13],
                  tag: 'Thread Mapping',
                  explanation:
                    'Each CUDA Thread Block computes one (sequence, query_head) pair. It reads seq_lens[seq_idx] to compute num_blks and grabs a pointer to this sequence’s row in block_tables.',
                },
                {
                  title: 'Logical → Physical Indirection (No HBM Copy!)',
                  lines: [15, 16, 17, 18],
                  tag: 'Zero-Copy Gather',
                  explanation:
                    'Each warp strides across logical blocks (blk_idx += NUM_WARPS) and performs a single L1-cached integer lookup: phys_blk = block_table[blk_idx]. We NEVER copy scattered KV blocks into a contiguous temp buffer in HBM!',
                },
                {
                  title: 'Per-Token Block Scoring, Tail Masking & Online Softmax',
                  lines: [21, 22, 23, 24, 25, 28],
                  tag: 'FlashAttention Fusion',
                  explanation:
                    'Unlike a scalar dot product, the warp scores all B=16 tokens in phys_blk into qk[t] — masking unallocated slots in the final partial block (tok_idx >= seq_len → -INFINITY) so garbage HBM never corrupts Online Softmax or V accumulation!',
                },
                {
                  title: 'Cross-Warp SRAM Reduction',
                  lines: [30, 31],
                  tag: 'Shared Memory',
                  explanation:
                    'Because different warps processed different physical KV blocks of the same sequence, they merge their partial (max, sum_exp, acc) states once in on-chip Shared Memory (SRAM) and write the final output vector to HBM.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A natural first question from systems engineers is: <em>&quot;Doesn&apos;t scattering KV blocks randomly across HBM destroy GPU memory coalescing?&quot;</em> The answer is <strong>no</strong>, because of granularity!
              </p>
              <p>
                A single 16-token physical KV block for one head (<code>d_h = 128</code>, BF16) is <code>16 × 128 × 2 B = 4,096 bytes</code> (4 KiB) of strictly contiguous HBM! A GPU warp only needs <strong>128 consecutive bytes</strong> for a 100% coalesced HBM transaction. Within each physical block, reads are completely contiguous and vectorized via CUDA&apos;s <code>LDG.128</code> (128-bit Global Load SASS instruction) using CUDA&apos;s 4×32-bit <code>int4</code> vector struct (16 bytes = 8 BF16 values — unrelated to Ch 6&apos;s 4-bit INT4 weight quantization!); pointer indirection happens only once per 4 KiB block!
              </p>
              <Callout kind="production" title="PagedAttention v2 (Split-KV / FlashDecoding) for Long Contexts">
                <p>
                  When a single sequence reaches 32K–128K tokens (2,048–8,192 physical blocks) at small batch size, one Thread Block per <code>(seq, head)</code> leaves most GPU SMs idle. <strong>PagedAttention v2</strong> (and <strong>FlashDecoding / FlashInfer</strong>) splits the logical block list into parallel <em>KV partitions</em> across multiple Thread Blocks, then runs a tiny second reduction kernel to merge partial Online Softmax statistics across SMs!
                </p>
              </Callout>
            </>
          ),
          terms: ['Gather-on-the-Fly', 'Coalesced 128-bit Vector Load (CUDA int4)', 'KV Memory Layout'],
        },
        {
          id: 'ml-7-1-3-block-size-flashinfer',
          title: 'Block-Size Trade-Off & FlashInfer Unified Attention Kernels',
          subtitle:
            'Choosing B=16 or B=32 balances HBM coalescing efficiency against tail-block waste and CoW copy cost',
          tag: 'Systems Tuning',
          fragments: 2,
          takeaway:
            'PagedAttention’s ~20% per-kernel lookup overhead is tiny next to the 2–4× larger batch sizes it unlocks — and modern engines standardize on FlashInfer / FlashAttention-3 paged kernels with B=16 or B=32.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Effective Decode Throughput vs. KV Block Size B (Relative to Contiguous Baseline = 1.0×)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Contiguous Pre-Alloc (No Paging)',
                    sublabel: 'Fast kernel, but HBM waste caps batch size B',
                    value: 1.0,
                    displayValue: '1.0×',
                    tone: 'danger',
                  },
                  {
                    label: 'PagedAttention (B = 4 tokens)',
                    sublabel: 'Too fine: high block-table lookup & short bursts',
                    value: 1.8,
                    displayValue: '1.8×',
                    tone: 'warn',
                  },
                  {
                    label: 'PagedAttention (B = 16 tokens)',
                    sublabel: 'vLLM default: <4% waste + full 128B coalescing',
                    value: 3.4,
                    displayValue: '3.4×',
                    tone: 'ok',
                  },
                  {
                    label: 'PagedAttention (B = 32 tokens)',
                    sublabel: 'Sweet spot for FP8 KV & Hopper TMA kernels',
                    value: 3.5,
                    displayValue: '3.5×',
                    tone: 'accent',
                  },
                  {
                    label: 'PagedAttention (B = 128 tokens)',
                    sublabel: 'Higher last-block waste & slower CoW boundary copies',
                    value: 2.7,
                    displayValue: '2.7×',
                    tone: 'purple',
                  },
                ]}
                footnote="Illustrative relative system throughput on variable-length chat workloads (Kwon et al., SOSP 2023): ~20% kernel overhead is overwhelmed by 3–4× larger feasible batch sizes."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Block Size B = 16 or 32 Wins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Too small (<code className="mono">B ≤ 4</code>): GPU warps cannot saturate HBM burst reads and block tables bloat. Too large (<code className="mono">B ≥ 128</code>): internal waste in the last partial block grows and prefix/CoW sharing loses granularity.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 Kernel Stack: FlashInfer &amp; FA-3 Paged
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Modern engines (<strong>vLLM v1</strong>&apos;s 2025 zero-overhead rewrite, SGLang, TensorRT-LLM) unify ragged Prefill + Paged Decode + <strong>Cascade Prefix Attention</strong> (attending once to shared prefix blocks across requests, then merging unique suffixes via Online Softmax) inside <strong>FlashInfer</strong> and <strong>FlashAttention-3</strong> paged kernels!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the original vLLM paper (SOSP 2023), the PagedAttention CUDA kernel was roughly <strong>20–26% slower</strong> in raw microbenchmark latency than FasterTransformer&apos;s contiguous attention kernel because of the extra block-table lookup and loop branching. Yet end-to-end serving throughput jumped <strong>2–4×</strong> (and up to 24× vs. HuggingFace) because eliminating 60–80% HBM fragmentation allowed the engine to run <strong>3–5× larger concurrent batches</strong>!
              </p>
              <Callout kind="production" title="FlashInfer: Load-Balanced Paged & Cascade Attention">
                <p>
                  Modern <strong>FlashInfer</strong> (Ye et al., 2025) kernels eliminate almost all remaining paging overhead by pre-planning a load-balanced work schedule across GPU SMs on the CPU (balancing long-context and short-context requests across thread blocks) and compiling <strong>JIT (Just-In-Time) specialized kernels</strong> for GQA, FP8 KV-cache, DeepSeek MLA (Ch 9), and Cascade Prefix Attention. We dissect vLLM v1&apos;s full 2025 runtime architecture in Topic 10.2!
                </p>
              </Callout>
            </>
          ),
          terms: ['FlashInfer'],
        },
        {
          id: 'ml-7-1-3-interactive-lab',
          title: 'Interactive Lab: PagedAttention HBM Block Allocator',
          subtitle:
            'Compare Contiguous Pre-Allocation, External Fragmentation, and vLLM 16-token Paging + Copy-on-Write live',
          tag: 'Interactive Lab',
          takeaway:
            'Non-contiguous KV paging + CoW unlocks ~98% 16-token block efficiency and prevents pool exhaustion by deduplicating shared system prompt prefixes.',
          visual: <PagedAttentionSchedulerLab allowedTabs={['memory']} />,
          notes: (
            <>
              <p>
                <strong>Guided Experiment:</strong> Start in <em>Contiguous Pre-Alloc (max 2,048)</em> and notice how Req A and Req B lock all 16 macro-slots despite using less than half of them, blocking Req C completely. Next click <em>Contiguous External Frag</em> to see how split free holes (3 + 5 = 8 slots) still fail to admit an 8-slot request.
              </p>
              <p>
                Finally switch to <em>vLLM PagedAttention (16-tok)</em>, toggle <em>Shared Prompt CoW</em> OFF, and advance to <em>Decode Step 3</em> to watch duplicate 500-token system prompts exhaust all 16 slots and preempt Req C! Re-enable CoW to admit all 3 requests, then click <em>Trigger CoW Write-Fork</em> to watch Req C copy only the partial boundary block (<code>P1 → P8</code>) while keeping full prefix <code>P0</code> shared at <code>ref=3</code>.
              </p>
            </>
          ),
        },
        {
          id: 'ml-7-1-3-check',
          title: 'Diagnostic Check: Tuning KV Block Size in Production',
          subtitle: 'Diagnose why hyper-fine block sizes hurt GPU decode kernels',
          tag: 'Retrieval Check',
          takeaway:
            'Shrinking KV block size below B=16 sacrifices 128-byte coalesced HBM burst efficiency and inflates block-table indirection far more than the tiny internal waste it saves.',
          visual: (
            <CheckQuestion
              scenario="An engineer notices that with vLLM block_size = 16, average last-block internal waste is 7.5 tokens/request (~1.5% on 500-token sequences). Hoping to reclaim that 1.5% HBM, they recompile the PagedAttention kernel with block_size = 2."
              prompt="What is the primary reason end-to-end decode throughput drops significantly at block_size = 2?"
              options={[
                {
                  id: 'a',
                  label: 'External fragmentation returns whenever physical blocks shrink below 16 tokens',
                  detail: 'Any fixed uniform block size has zero external fragmentation.',
                },
                {
                  id: 'b',
                  label: 'block_size = 2 breaks Copy-on-Write reference counting for parallel sampling',
                  detail: 'CoW works identically at any positive integer block size.',
                },
                {
                  id: 'c',
                  label: 'vLLM must execute cudaMalloc 8× more frequently during every decode iteration',
                  detail: 'vLLM pre-allocates the HBM pool once at boot; runtime allocation is a CPU stack pop.',
                },
                {
                  id: 'd',
                  label: 'Tiny 2-token blocks break coalesced HBM bursts and multiply block-table lookups 8×',
                  detail: 'Kernel memory bandwidth efficiency collapses even though theoretical HBM waste fell by ~1.3%.',
                },
              ]}
              correctId="d"
              explanation="Because all blocks are uniform size, external fragmentation remains zero and CoW remains exact. However, shrinking B from 16 to 2 makes every physical block 8× smaller: warps can no longer issue long coalesced 128-byte HBM burst reads or fill SRAM tile dimensions cleanly, and the kernel performs 8× more block-table pointer lookups per sequence — tanking decode bandwidth efficiency to chase a negligible ~1.3% memory saving!"
            />
          ),
          notes: (
            <>
              <p>
                Eliminate each distractor from first principles: Option A fails because any <em>uniform</em> fixed block size — whether <code>B = 2</code>, <code>16</code>, or <code>64</code> — guarantees zero external fragmentation. Option B fails because Copy-on-Write reference counting works identically at any positive integer block size. Option C misunderstands vLLM&apos;s runtime allocator: the HBM pool is pre-allocated once at server boot via a single tensor, so grabbing or returning a block during decode is an <code>O(1)</code> CPU stack pop/push, never a <code>cudaMalloc</code> call.
              </p>
              <p>
                Option D captures the real hardware penalty: shrinking <code>B</code> from 16 to 2 shrinks each contiguous physical block 8×, starving warps of long coalesced 128-byte HBM burst reads and multiplying block-table indirection lookups 8× per sequence — trading massive decode bandwidth loss to reclaim only ~1.3% internal waste. In fact, on modern Hopper/Blackwell GPUs with <strong>FP8 KV-caches</strong> (1 byte/element instead of 2), production engines frequently move <em>up</em> to <code>B = 32</code> or <code>64</code> so each block stays large enough for optimal TMA (Tensor Memory Accelerator) async bulk copies!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
