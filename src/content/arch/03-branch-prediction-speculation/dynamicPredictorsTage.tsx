import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { BranchPredictorLab } from './labs/BranchPredictorLab';

function TwoBitFsmSvg() {
  const states = [
    { code: '00', name: 'Strongly NT', cx: 124, fill: 'var(--danger-soft)', stroke: 'var(--danger)', fg: 'var(--danger)' },
    { code: '01', name: 'Weakly NT', cx: 322, fill: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' },
    { code: '10', name: 'Weakly T', cx: 518, fill: 'var(--teal-soft)', stroke: 'var(--teal)', fg: 'var(--teal)' },
    { code: '11', name: 'Strongly T', cx: 716, fill: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
  ];
  const nodeW = 132;
  const nodeH = 56;
  const nodeY = 66;

  const steps = ['Iter 1: T', 'Iter 2: T', 'Iter 3: T', 'Iter 4: T', 'Exit: N', 'Re-entry: T'];
  const oneBit = [
    { txt: '✓ (1)', miss: false },
    { txt: '✓ (1)', miss: false },
    { txt: '✓ (1)', miss: false },
    { txt: '✓ (1)', miss: false },
    { txt: '✕ 1→0', miss: true },
    { txt: '✕ 0→1', miss: true },
  ];
  const twoBit = [
    { txt: '✓ (11)', miss: false },
    { txt: '✓ (11)', miss: false },
    { txt: '✓ (11)', miss: false },
    { txt: '✓ (11)', miss: false },
    { txt: '✕ 11→10', miss: true },
    { txt: '✓ 10→11', miss: false },
  ];

  return (
    <svg
      viewBox="0 0 840 344"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="4-state 2-bit saturating counter finite state machine (00 Strongly Not-Taken, 01 Weakly Not-Taken, 10 Weakly Taken, 11 Strongly Taken) and nested loop trace comparing 1-bit vs 2-bit mispredictions"
    >
      <defs>
        <marker
          id="fsmArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="fsmArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Title */}
      <text x="16" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2-Bit Saturating Counter FSM (Smith, 1981): Requires Two Disagreements to Flip From Saturation
      </text>

      {/* Decision boundary line */}
      <line x1="420" y1="26" x2="420" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Top Taken (T) arrows: 00->01, 01->10, 10->11 */}
      <path d="M 158 66 Q 223 26 288 66" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fsmArrowOk)" />
      <text x="223" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Taken (T)
      </text>

      <path d="M 356 66 Q 420 26 484 66" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fsmArrowOk)" />
      <text x="420" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Taken (T)
      </text>

      <path d="M 552 66 Q 617 26 682 66" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fsmArrowOk)" />
      <text x="617" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Taken (T)
      </text>

      {/* Bottom Not-Taken (N) arrows: 11->10, 10->01, 01->00 */}
      <path d="M 682 122 Q 617 162 552 122" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fsmArrowDanger)" />
      <text x="617" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Not-Taken (N)
      </text>

      <path d="M 484 122 Q 420 162 356 122" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fsmArrowDanger)" />
      <text x="420" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Not-Taken (N)
      </text>

      <path d="M 288 122 Q 223 162 158 122" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fsmArrowDanger)" />
      <text x="223" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Not-Taken (N)
      </text>

      {/* Saturation Self-loops */}
      <path d="M 58 82 C 14 54, 14 134, 56 106" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fsmArrowDanger)" />
      <text x="16" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        N
      </text>

      <path d="M 782 82 C 826 54, 826 134, 784 106" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fsmArrowOk)" />
      <text x="824" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T
      </text>

      {/* State Nodes */}
      {states.map((s) => (
        <g key={s.code}>
          <rect
            x={s.cx - nodeW / 2}
            y={nodeY}
            width={nodeW}
            height={nodeH}
            rx="10"
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth="1.8"
          />
          <text
            x={s.cx}
            y={nodeY + 24}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-mono)"
            fill={s.fg}
          >
            {s.code}
          </text>
          <text
            x={s.cx}
            y={nodeY + 43}
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="600"
            fill="var(--text)"
          >
            {s.name}
          </text>
        </g>
      ))}

      {/* Prediction polarity brackets */}
      <rect x="58" y="170" width="330" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="223" y="185" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Left bit (MSB) = 0 → Predict NOT-TAKEN
      </text>
      <rect x="452" y="170" width="330" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="617" y="185" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Left bit (MSB) = 1 → Predict TAKEN
      </text>

      {/* Bottom Proof Table: Nested Loop Exit & Re-Entry */}
      <rect x="16" y="206" width="808" height="128" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="226" fontSize="11" fontWeight="700" fill="var(--text)">
        Step-by-Step Proof — Inner Loop Executed Repeatedly (4 Taken + 1 Exit N, then Re-Entry T):
      </text>

      {/* Step headers */}
      {steps.map((st, idx) => (
        <text
          key={st}
          x={154 + idx * 88 + 42}
          y="247"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={idx === 4 ? 'var(--warn)' : idx === 5 ? 'var(--accent)' : 'var(--text-muted)'}
        >
          {st}
        </text>
      ))}
      <text x="752" y="247" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Per Loop Cost
      </text>

      {/* Row 1: 1-Bit */}
      <text x="30" y="276" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1-Bit History
      </text>
      {oneBit.map((cell, idx) => (
        <g key={`1b-${idx}`}>
          <rect
            x={154 + idx * 88}
            y="256"
            width="82"
            height="28"
            rx="5"
            fill={cell.miss ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={cell.miss ? 'var(--danger)' : 'var(--border)'}
            strokeWidth={cell.miss ? 1.5 : 1}
          />
          <text
            x={154 + idx * 88 + 41}
            y="274"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight={cell.miss ? '700' : '500'}
            fontFamily="var(--font-mono)"
            fill={cell.miss ? 'var(--danger)' : 'var(--text-secondary)'}
          >
            {cell.txt}
          </text>
        </g>
      ))}
      <rect x="688" y="256" width="126" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="751" y="274" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2 mispredicts!
      </text>

      {/* Row 2: 2-Bit */}
      <text x="30" y="314" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2-Bit Counter
      </text>
      {twoBit.map((cell, idx) => (
        <g key={`2b-${idx}`}>
          <rect
            x={154 + idx * 88}
            y="294"
            width="82"
            height="28"
            rx="5"
            fill={cell.miss ? 'var(--warn-soft)' : idx === 5 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={cell.miss ? 'var(--warn)' : idx === 5 ? 'var(--ok)' : 'var(--border)'}
            strokeWidth={cell.miss || idx === 5 ? 1.5 : 1}
          />
          <text
            x={154 + idx * 88 + 41}
            y="312"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight={cell.miss || idx === 5 ? '700' : '500'}
            fontFamily="var(--font-mono)"
            fill={cell.miss ? 'var(--warn)' : idx === 5 ? 'var(--ok)' : 'var(--text-secondary)'}
          >
            {cell.txt}
          </text>
        </g>
      ))}
      <rect x="688" y="294" width="126" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="751" y="312" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 mispredict! (2×)
      </text>
    </svg>
  );
}

function GshareDatapathSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Correlating branches example and Gshare hardware datapath showing 4-bit Global History Register XORed with PC[5:2] to index a 16-entry Pattern History Table, contrasted with Gselect concatenation and destructive PHT aliasing"
    >
      <defs>
        <marker
          id="gsArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="gsArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Column: Correlating Branches + GHR Shift Register */}
      <rect x="16" y="12" width="336" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Why Per-PC Counters Miss Correlated Branches
      </text>
      <text x="30" y="54" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        if (a == 0)  a = 2;    <tspan fill="var(--text-muted)">// B1: sets a=2 if T</tspan>
      </text>
      <text x="30" y="72" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        if (b == 0)  b = 2;    <tspan fill="var(--text-muted)">// B2: sets b=2 if T</tspan>
      </text>
      <text x="30" y="90" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        if (a != b)  {'{'} ... {'}'}   <tspan fill="var(--ok)">// B3: if B1=T &amp; B2=T → B3=N!</tspan>
      </text>
      <text x="30" y="114" fontSize="9.4" fill="var(--text-secondary)">
        B3’s own 2-bit counter sees mixed T/N outcomes.
      </text>
      <text x="30" y="130" fontSize="9.4" fill="var(--text-secondary)">
        Tracking recent outcomes of <tspan fontWeight="700" fill="var(--text)">ALL</tspan> branches makes
      </text>
      <text x="30" y="146" fontSize="9.4" fill="var(--text-secondary)">
        B3 100% predictable whenever GHR ends in <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">11</tspan>!
      </text>

      {/* GHR Shift Register Box */}
      <rect x="16" y="172" width="336" height="90" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="30" y="192" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Global History Register (k-bit Shift Register)
      </text>
      <text x="30" y="210" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Shifts in each branch outcome (1=Taken, 0=NT):
      </text>
      {['0', '1', '0', '1'].map((bit, i) => (
        <g key={`ghr-${i}`}>
          <rect x={30 + i * 44} y="220" width="38" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x={30 + i * 44 + 19} y="239" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            {bit}
          </text>
        </g>
      ))}
      <text x="214" y="233" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ← new bit (B_latest)
      </text>
      <text x="214" y="248" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GHR = (GHR &lt;&lt; 1) | bit
      </text>

      {/* Right Column: Gshare Hardware Datapath */}
      <rect x="368" y="12" width="456" height="250" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="382" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        3. Gshare Datapath: Index = GHR ⊕ PC[5:2] (McFarling, 1993)
      </text>

      {/* PC Box */}
      <rect x="384" y="48" width="176" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="472" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Branch PC = 0x4010a4
      </text>
      <text x="472" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PC[5:2] = 1001 (9)
      </text>
      <text x="472" y="99" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Drops [1:0]: 4B-aligned insns end in 00
      </text>

      {/* GHR Input Box */}
      <rect x="578" y="48" width="140" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="648" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        4-bit GHR
      </text>
      <text x="648" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0101 (5)
      </text>
      <text x="648" y="100" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Last 4 branch outcomes
      </text>

      {/* XOR Gate */}
      <line x1="472" y1="106" x2="472" y2="140" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="472" y1="140" x2="538" y2="140" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#gsArrowAccent)" />
      <line x1="648" y1="106" x2="648" y2="140" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="648" y1="140" x2="584" y2="140" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#gsArrowAccent)" />

      <circle cx="561" cy="140" r="19" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="561" y="146" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--accent)">
        ⊕
      </text>

      {/* Output arrow to PHT */}
      <line x1="561" y1="159" x2="561" y2="188" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#gsArrowOk)" />
      <text x="656" y="177" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1001 ⊕ 0101 = 1100 → Slot [12]
      </text>

      {/* 16-entry PHT */}
      <rect x="384" y="192" width="424" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="396" y="210" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        16-Entry Pattern History Table (PHT) — 2-Bit Saturating Counters [0..15]
      </text>
      {[0, 1, 2, 11, 12, 13, 14, 15].map((slot, i) => {
        const isHit = slot === 12;
        return (
          <g key={slot}>
            <rect
              x={396 + i * 50}
              y="218"
              width="44"
              height="24"
              rx="4"
              fill={isHit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isHit ? 'var(--ok)' : 'var(--border)'}
              strokeWidth={isHit ? 1.8 : 1}
            />
            <text
              x={396 + i * 50 + 22}
              y="234"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight={isHit ? '700' : '500'}
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--ok)' : 'var(--text-secondary)'}
            >
              [{slot}]{isHit ? '★' : ''}
            </text>
          </g>
        );
      })}

      {/* Bottom Comparison: Gselect vs Gshare & Aliasing */}
      <rect x="16" y="274" width="808" height="56" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="30" y="294" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Why Gshare (XOR) Beats Gselect (Concatenation) &amp; Reduces Destructive PHT Aliasing:
      </text>
      <text x="30" y="311" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        • Gselect (PC[3:2] || GHR[1:0]) cuts both fields in half → hot loops cluster in a few slots (wasting table capacity).
      </text>
      <text x="30" y="325" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Gshare XORs full k-bit PC with full k-bit GHR → spreads active branches uniformly, reducing aliasing (unrelated branches overwriting the same PHT slot).
      </text>
    </svg>
  );
}

function BtbRasFrontendSvg() {
  return (
    <svg
      viewBox="0 0 840 364"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Fetch-stage branch prediction unit combining Direction Predictor, BTB, Return Address Stack (RAS / RSB), Indirect Target Predictor, Next-PC Multiplexer, and BTB Hit vs Miss timeline comparison"
    >
      <defs>
        <marker
          id="bpArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="bpArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="bpArrowPurple"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker
          id="bpArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Fetch PC Source */}
      <rect
        x="16"
        y="112"
        width="108"
        height="76"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <text x="70" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Fetch PC
      </text>
      <text
        x="70"
        y="156"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        0x4010a4
      </text>
      <text x="70" y="174" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Cycle 0 (IF stage)
      </text>

      {/* Fanout vertical bus */}
      <line x1="124" y1="150" x2="152" y2="150" stroke="var(--accent)" strokeWidth="2" />
      <line x1="152" y1="48" x2="152" y2="255" stroke="var(--accent)" strokeWidth="2" />
      <line x1="152" y1="48" x2="196" y2="48" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bpArrowAccent)" />
      <line x1="152" y1="124" x2="196" y2="124" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bpArrowAccent)" />
      <line x1="152" y1="202" x2="196" y2="202" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bpArrowAccent)" />
      <line x1="152" y1="255" x2="196" y2="255" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bpArrowAccent)" />

      {/* 1. Direction Predictor */}
      <rect x="200" y="16" width="290" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="214" y="37" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        1. Direction Predictor (Gshare / TAGE / Perceptron)
      </text>
      <text x="214" y="54" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Input: PC + Global History (GHR) → Taken / Not-Taken
      </text>
      <text x="214" y="69" fontSize="9.3" fill="var(--text-muted)">
        Answers &ldquo;SHOULD we branch?&rdquo; for conditional jumps
      </text>

      {/* 2. BTB */}
      <rect x="200" y="92" width="290" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="214" y="112" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        2. Branch Target Buffer (BTB) — PC-Tagged Table
      </text>
      <rect x="212" y="121" width="266" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="345" y="136" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        PC Tag (match key) | Type | Target PC
      </text>
      <text x="214" y="156" fontSize="9.3" fill="var(--text-muted)">
        Answers &ldquo;IS this a branch &amp; WHERE does it jump?&rdquo;
      </text>

      {/* 3. RAS */}
      <rect x="200" y="176" width="290" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="214" y="196" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Return Address Stack (RAS / Return Stack Buffer)
      </text>
      <text x="214" y="212" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        16–64 LIFO: call → push(PC+len) · ret → pop()
      </text>
      <text x="214" y="226" fontSize="9.3" fill="var(--text-muted)">
        Solves multi-caller returns (e.g., malloc / memcpy)
      </text>

      {/* 4. Indirect Target Predictor */}
      <rect x="200" y="244" width="290" height="48" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="214" y="263" fontSize="11.1" fontWeight="700" fill="var(--warn)">
        4. Indirect Branch Predictor (IBP · History-Indexed)
      </text>
      <text x="214" y="280" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        (PC, GHR) → Target (C++ vtables, switch, fn ptrs)
      </text>

      {/* Routing lines into Next-PC Selector */}
      <path d="M 490 48 L 575 48 L 575 112" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bpArrowOk)" />
      <text x="536" y="42" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        T / NT
      </text>

      <path d="M 490 128 L 550 128" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bpArrowAccent)" />
      <text x="522" y="121" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Direct
      </text>

      <path d="M 490 202 L 526 202 L 526 164 L 550 164" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#bpArrowPurple)" />
      <text x="515" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        ret
      </text>

      <path d="M 490 268 L 538 268 L 538 186 L 550 186" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#bpArrowWarn)" />
      <text x="516" y="262" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        ind
      </text>

      {/* Next-PC Mux */}
      <rect
        x="554"
        y="114"
        width="124"
        height="88"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.8"
      />
      <text x="616" y="136" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Next-PC Mux
      </text>
      <text x="616" y="149" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (Hardware Selector)
      </text>
      <text x="616" y="164" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        NT → PC + len
      </text>
      <text x="616" y="178" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Direct → BTB
      </text>
      <text x="616" y="192" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        ret → RAS top
      </text>

      {/* Output to I-Cache Fetch */}
      <line x1="678" y1="158" x2="716" y2="158" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bpArrowOk)" />
      <rect
        x="720"
        y="120"
        width="106"
        height="76"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.8"
      />
      <text x="773" y="146" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Speculative
      </text>
      <text x="773" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Next Fetch
      </text>
      <text x="773" y="181" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        0-cycle bubble!
      </text>

      {/* Bottom Inset: BTB Hit vs BTB Miss Timeline */}
      <rect x="16" y="304" width="400" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="30" y="323" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        BTB HIT (Cycle 0): Target Known During Fetch!
      </text>
      <text x="30" y="341" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        C0: Fetch Branch → C1: Fetch Target immediately (0-cyc bubble!)
      </text>

      <rect x="424" y="304" width="402" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="438" y="323" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        BTB MISS: Frontend Doesn’t Even Know It’s a Branch!
      </text>
      <text x="438" y="341" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        C0..C2: Fetches wrong PC+len → Decode/EX resteer (2–15+ cyc lost!)
      </text>
    </svg>
  );
}

function TageArchitectureSvg() {
  const tables = [
    { name: 'T0 (Base)', hist: 'PC only (tagless)', x: 24, tone: 'var(--bg-subtle)', stroke: 'var(--border-strong)', hit: false, textTone: 'var(--text)' },
    { name: 'T1', hist: 'L(1) = 4 bits', x: 184, tone: 'var(--accent-soft)', stroke: 'var(--accent-border)', hit: true, textTone: 'var(--accent)' },
    { name: 'T2', hist: 'L(2) = 16 bits', x: 326, tone: 'var(--bg-subtle)', stroke: 'var(--border)', hit: false, textTone: 'var(--text-muted)' },
    { name: 'T3', hist: 'L(3) = 64 bits', x: 468, tone: 'var(--ok-soft)', stroke: 'var(--ok)', hit: true, textTone: 'var(--ok)' },
    { name: 'Tn (Long)', hist: 'L(n) = 640 bits', x: 618, tone: 'var(--bg-subtle)', stroke: 'var(--border)', hit: false, textTone: 'var(--text-muted)' },
  ];

  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TAGE Tagged Geometric History Length branch predictor showing base bimodal table T0 and geometric history tables T1 through Tn with longest tag match priority selection"
    >
      <defs>
        <marker
          id="tageArrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="tageArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top GHR + PC bar */}
      <rect x="24" y="12" width="760" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="40" y="34" fontSize="11" fontWeight="700" fill="var(--text)">
        Inputs:
      </text>
      <text x="95" y="34" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        PC
      </text>
      <text x="122" y="34" fontSize="10.5" fill="var(--text-muted)">
        + Folded Global History Register
      </text>
      <text x="328" y="34" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        GHR[0 .. 639]
      </text>
      <text x="424" y="34" fontSize="9.6" fill="var(--text-muted)">
        (Geometric lengths: L(i) = ⌊α^(i−1) · L(1) + 0.5⌋, ratio α ≈ 2)
      </text>

      {/* Tables */}
      {tables.map((t, i) => {
        const w = i === 0 ? 140 : i === 4 ? 166 : 126;
        const cx = t.x + w / 2;
        const isProvider = i === 3;
        const isAlt = i === 1;
        return (
          <g key={t.name}>
            <line x1={cx} y1="48" x2={cx} y2="74" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#tageArrow)" />
            <rect
              x={t.x}
              y="78"
              width={w}
              height="102"
              rx="8"
              fill={t.tone}
              stroke={t.stroke}
              strokeWidth={isProvider ? 2.2 : 1.4}
            />
            <text x={cx} y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.textTone}>
              {t.name}
            </text>
            <text x={cx} y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {t.hist}
            </text>
            <rect
              x={t.x + 8}
              y="124"
              width={w - 16}
              height="24"
              rx="4"
              fill="var(--bg-elevated)"
              stroke={isProvider ? 'var(--ok)' : 'var(--border)'}
            />
            <text x={cx} y="140" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
              {i === 0 ? 'pred (2b)' : 'pred(3b) | tag | u(2b)'}
            </text>
            <text
              x={cx}
              y="168"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isProvider ? 'var(--ok)' : isAlt ? 'var(--accent)' : 'var(--text-faint)'}
            >
              {i === 0
                ? 'Always hits'
                : isProvider
                ? 'TAG HIT → PROVIDER'
                : isAlt
                ? 'TAG HIT → altpred'
                : 'tag miss'}
            </text>
            <line
              x1={cx}
              y1="180"
              x2={cx}
              y2="210"
              stroke={isProvider ? 'var(--ok)' : isAlt ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={isProvider ? 2.2 : 1.2}
              strokeDasharray={t.hit || i === 0 ? undefined : '3 3'}
            />
          </g>
        );
      })}

      {/* Priority Encoder */}
      <rect x="24" y="212" width="540" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="294" y="233" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Longest-Matching-Tag Priority Selector
      </text>
      <text x="294" y="251" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Provider = T3 (L=64) wins! · altpred = T1 (L=4) tracked for u-counter update
      </text>

      {/* Final Prediction Box */}
      <line x1="564" y1="238" x2="612" y2="238" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#tageArrowOk)" />
      <rect x="616" y="212" width="168" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="700" y="233" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Final Prediction
      </text>
      <text x="700" y="251" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        &gt;99% (~2–4 MPKI)
      </text>
    </svg>
  );
}

function TageWithAllocationVisual() {
  const steps = [
    {
      step: '1. Parallel Lookup',
      color: 'var(--accent)',
      text: 'T3 (L=64) hits → provider (pred=+2, T). T1 (L=4) hits → altpred (pred=-1, N). T0 always hits.',
    },
    {
      step: '2. Useful Hit (Actual = T)',
      color: 'var(--ok)',
      text: 'Provider beat altpred ⇒ T3.pred++ (+3) and T3.u++ (u=1). T3 earns eviction protection!',
    },
    {
      step: '3. Mispredict → Allocate',
      color: 'var(--warn)',
      text: 'Later T3 predicts T, Actual = N ⇒ T3.pred--, T3.u--, allocate new entry in longer table (T4..Tn) with u == 0.',
    },
    {
      step: '4. Aging Protection',
      color: 'var(--purple)',
      text: 'If candidate slots in T4..Tn have u > 0, refuse to overwrite — decrement u instead to age out stale entries safely.',
    },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <TageArchitectureSvg />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.45rem',
        }}
      >
        {steps.map((s, idx) => (
          <Fragment key={s.step} index={idx < 2 ? 0 : 1} focusMode="highlight">
            <div
              className="panel-box"
              style={{ padding: '0.45rem 0.6rem', borderTop: `3px solid ${s.color}`, fontSize: '0.74rem', height: '100%' }}
            >
              <div className="mono" style={{ fontWeight: 700, color: s.color, marginBottom: '0.2rem' }}>
                {s.step}
              </div>
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.35 }}>{s.text}</div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function PerceptronPredictorSvg() {
  return (
    <svg
      viewBox="0 0 840 354"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Perceptron branch predictor diagram with concrete 3-weight numeric dot-product walkthrough, online weight update rule defining t and theta, XOR linear separability limit, and hashed perceptron / TAGE-SC-L SOTA comparison"
    >
      <defs>
        <marker
          id="percArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Inputs & Dot Product Architecture */}
      <rect x="16" y="10" width="808" height="122" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Hardware Neural Branch Predictor (Jiménez &amp; Lin, HPCA 2001): Linear O(h) Storage!
      </text>

      {/* Bipolar history vector */}
      <rect x="30" y="42" width="236" height="76" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="42" y="59" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Bipolar Global History x (T=+1, NT=-1)
      </text>
      <text x="42" y="78" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        x₀=+1 (bias)   x₁=+1 (T)
      </text>
      <text x="42" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        x₂=-1 (NT)     x₃=+1 (T)
      </text>
      <text x="42" y="111" fontSize="8.8" fill="var(--text-muted)">
        One signed weight per history bit!
      </text>

      {/* PC-Indexed Weights */}
      <rect x="282" y="42" width="234" height="76" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="294" y="59" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        PC-Indexed Signed Weights w
      </text>
      <text x="294" y="78" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        w₀=+1 (bias)   w₁=+3
      </text>
      <text x="294" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        w₂=-2          w₃=+2
      </text>
      <text x="294" y="111" fontSize="8.8" fill="var(--text-muted)">
        Positive = agrees with xᵢ; Negative = opposite
      </text>

      {/* Dot product arrow & output */}
      <line x1="516" y1="80" x2="546" y2="80" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#percArrowOk)" />
      <rect x="550" y="42" width="260" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="562" y="60" fontSize="10" fontWeight="700" fill="var(--ok)">
        Single-Cycle Adder Tree: y = w₀ + Σ xᵢ·wᵢ
      </text>
      <text x="562" y="79" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        y = 1 + (+1)(+3) + (-1)(-2) + (+1)(+2)
      </text>
      <text x="562" y="97" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        y = 1 + 3 + 2 + 2 = +8 ≥ 0 → TAKEN!
      </text>
      <text x="562" y="112" fontSize="8.8" fill="var(--text-muted)">
        Sign(y) = prediction · |y| = 8 = confidence
      </text>

      {/* Middle Row: Online Weight Training (Defines t and theta) */}
      <rect x="16" y="144" width="400" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="30" y="164" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Training Rule — Defining Actual Outcome t &amp; Threshold θ
      </text>
      <text x="30" y="182" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        • t ∈ {'{-1 (NT), +1 (T)}'} = actual resolved outcome
      </text>
      <text x="30" y="198" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        • θ = training margin threshold (e.g. ⌊1.93·h + 14⌋)
      </text>
      <text x="30" y="216" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        If sign(y) ≠ t OR |y| ≤ θ:   wᵢ ← wᵢ + t · xᵢ
      </text>
      <text x="30" y="234" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Worked update if actual was NT (t = -1):
      </text>
      <text x="30" y="249" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        w₀: 1→0 · w₁: 3+(-1)(+1)→+2 · w₂: -2+(-1)(-1)→-1 · w₃: 2→+1
      </text>

      {/* Middle Right: Linear Separability Limit -> Hashed Perceptron */}
      <rect x="424" y="144" width="400" height="114" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="438" y="164" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. Classic Limit (XOR) → Hashed Perceptron Fix
      </text>
      <text x="438" y="183" fontSize="9.4" fill="var(--text)">
        • A single linear dot product cannot learn <tspan fontWeight="700" fontFamily="var(--font-mono)">XOR(x₁, x₂)</tspan>
      </text>
      <text x="438" y="199" fontSize="9.4" fill="var(--text-secondary)">
        {'  '}(non-linearly separable: T when x₁≠x₂, NT when x₁=x₂).
      </text>
      <text x="438" y="219" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        • Fix — Hashed Perceptron (Tarjan &amp; Skadron, 2005):
      </text>
      <text x="438" y="235" fontSize="9.3" fill="var(--text)">
        {'  '}Hashes multi-bit GHR chunks + PC into weight tables,
      </text>
      <text x="438" y="249" fontSize="9.3" fill="var(--text)">
        {'  '}capturing non-linear XOR interactions cleanly!
      </text>

      {/* Bottom Strip: SOTA Production Silicon */}
      <rect x="16" y="270" width="808" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="290" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        4. Modern Production Silicon (&gt;99% Accuracy · ~2–4 MPKI on Server &amp; SPEC Workloads)
      </text>
      <text x="30" y="310" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Intel Golden Cove / Apple M-series / ARM Neoverse → <tspan fontWeight="700" fill="var(--accent)">TAGE-SC-L</tspan> (TAGE + Statistical Corrector + Loop Predictor)
      </text>
      <text x="30" y="330" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • AMD Zen 1–5 Lineage → <tspan fontWeight="700" fill="var(--purple)">Hashed Perceptron + TAGE Hybrid</tspan> (fast neural warmup + ultra-long TAGE history)
      </text>
    </svg>
  );
}

export const dynamicPredictorsTageTopic: Topic = {
  id: 'dynamic-predictors-tage',
  number: '3.2',
  title: 'Dynamic Predictors — 2-Bit, BTB, RAS, Gshare & TAGE',
  summary:
    'From 2-bit saturating counters and Gshare global history correlation to BTB/RAS fetch-stage frontends, and the SOTA TAGE (Seznec & Michaud 2006) and Perceptron predictors that achieve >99% accuracy.',
  status: 'ready',
  sections: [
    {
      id: 'fsm-btb-ras-gshare',
      number: '3.2.1',
      title: '1-Bit vs. 2-Bit FSM, Gshare Correlation, BTB & Return Address Stack',
      depth: 'mechanism',
      summary:
        'Hands-on simulation comparing 1-bit, 2-bit saturating counters, and Gshare across real branch workloads, followed by the full Fetch-stage BTB + RAS + IBP architecture.',
      prerequisites: ['Section 3.1.1 (Branch Penalty & Effective CPI)'],
      terms: [
        '1-bit predictor',
        '2-bit saturating counter',
        'hysteresis',
        'GHR',
        'PHT',
        'Gshare',
        'aliasing',
        'BTB',
        'RAS',
        'RSB',
        'indirect branch predictor',
      ],
      slides: [
        {
          id: 'two-bit-saturating-counter-fsm',
          title: 'From 1-Bit History to the 2-Bit Saturating Counter FSM',
          subtitle:
            'A single history bit overreacts to every rare loop exit, causing two mispredictions per loop. Adding one hysteresis bit cuts steady-state loop mispredictions in half.',
          tag: 'Core Mechanism',
          takeaway:
            'A 2-bit saturating counter uses the Most-Significant Bit (left bit) as the prediction and the Least-Significant Bit (right bit) as hysteresis — requiring two consecutive disagreements to flip.',
          visual: <TwoBitFsmSvg />,
          terms: ['1-bit predictor', '2-bit saturating counter', 'hysteresis', 'PHT', 'BHT', 'bimodal predictor'],
          notes: (
            <>
              <p>
                The simplest dynamic hardware predictor is a <strong>1-Bit Branch History Table (BHT)</strong>{' '}
                indexed by the low bits of the branch PC: each slot remembers only the single last outcome (
                <code>1 = Taken</code>, <code>0 = Not-Taken</code>). That works until a branch lives inside a
                nested loop (e.g., an inner loop that iterates 5 times: <code>T, T, T, T, N</code>):
              </p>
              <ol>
                <li>
                  <strong>Why 1-bit suffers 2 mispredicts per loop execution:</strong> After four{' '}
                  <code>T</code> iterations, the exit (<code>N</code>) causes <strong>Mispredict #1</strong> and
                  immediately flips the 1-bit slot to <code>0 (Not-Taken)</code>. When the outer loop re-enters
                  the inner loop, the 1-bit predictor predicts <code>N</code> — causing{' '}
                  <strong>Mispredict #2</strong> on the very first iteration! On a 5-iteration loop, that is{' '}
                  <MathFormula tex="2/5 = 40\%" /> misprediction!
                </li>
                <li>
                  <strong>How the 2-bit saturating counter halves loop misses:</strong> Proposed by James E. Smith
                  (ISCA 1981), we replace each 1-bit slot with a 2-bit saturating counter inside a{' '}
                  <strong>Pattern History Table (PHT)</strong> — an array of 2-bit counters (<code>00 → 01 → 10 → 11</code>;
                  for a basic PC-indexed <strong>bimodal predictor</strong>, the BHT <em>is</em> a single PC-indexed
                  PHT). It increments on <code>T</code> (clamping at <code>11</code>) and decrements on{' '}
                  <code>N</code> (clamping at <code>00</code>). The <strong>Most-Significant Bit (MSB, left bit)</strong>{' '}
                  supplies the prediction (<code>0x → NT</code>, <code>1x → T</code>), while the{' '}
                  <strong>Least-Significant Bit (LSB, right bit)</strong> provides <strong>hysteresis</strong>{' '}
                  (resistance to flipping on a single outlier). On loop exit, <code>11 (ST)</code> drops only to{' '}
                  <code>10 (WT)</code> — which <em>still predicts Taken</em> on re-entry, snapping right back to{' '}
                  <code>11 (ST)</code> with <strong>only 1 mispredict per loop</strong> (<MathFormula tex="1/5 = 20\%" />)!
                </li>
              </ol>
              <Callout kind="invariant" title="Bimodal PHT Accuracy — And What 2-Bit Counters Still Cannot Learn">
                A simple PC-indexed PHT of 2-bit counters already jumps from ~65% static accuracy to{' '}
                <strong>~85%–93%</strong> on real benchmarks. Yet a per-PC counter has zero awareness of{' '}
                <em>other</em> branches or repeating patterns (like <code>T, N, T, N</code> or correlated{' '}
                <code>if</code> statements) — which is why we next introduce the{' '}
                <strong>Global History Register (GHR) and Gshare</strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Study of Branch Prediction Strategies',
              authors: 'James E. Smith',
              venue: 'ISCA',
              year: 1981,
              note: 'Introduced the 2-bit saturating counter FSM that became the building block of virtually every modern branch predictor.',
            },
          ],
        },
        {
          id: 'yeh-patt-two-level-taxonomy',
          title: 'Two-Level Adaptive Prediction (Yeh & Patt, 1991) & Speculative GHR Repair',
          subtitle:
            'Bridging Smith (1981) to McFarling (1993): decoupling Level-1 Branch History Registers (BHR) from Level-2 Pattern History Tables (PHT) yields the GAg / GAp / PAg / PAp taxonomy.',
          tag: 'Graduate Taxonomy',
          fragments: 2,
          takeaway:
            'Two-level adaptive predictors separate history collection (Global vs. Per-address BHR) from counter storage (Global vs. Per-address PHT) — and demand speculative GHR checkpoints on misprediction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.8rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Yeh &amp; Patt (MICRO 1991) Two-Level Adaptive Taxonomy: Level 1 (BHR) × Level 2 (PHT)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Scheme</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Level 1: History Register (BHR)</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Level 2: Counter Table (PHT)</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Key Strength / Trade-off</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--accent)' }}>GAg</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>G</strong>lobal BHR (1 shared GHR)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>g</strong>lobal PHT (1 shared table)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Captures cross-branch correlation; suffers inter-branch PHT aliasing</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }}>GAp</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>G</strong>lobal BHR (1 shared GHR)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>p</strong>er-address PHTs (indexed by PC)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Zero aliasing across PCs (Gselect/Gshare approximate this with 1 PHT!)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--purple)' }}>PAg</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>P</strong>er-address BHRs (BHT per PC)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>g</strong>lobal PHT (1 shared table)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Learns per-branch periodic loops (T,T,N) without cross-branch noise</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--warn)' }}>PAp</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>P</strong>er-address BHRs (BHT per PC)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}><strong>p</strong>er-address PHTs (highest SRAM)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Highest per-branch accuracy (~97%+), no global cross-branch correlation</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Decouple BHR (L1) From PHT (L2)?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Smith’s 1981 bimodal predictor jumps straight from <code>PC → 2-bit counter</code>. Yeh &amp; Patt
                      (1991) added an intermediate <strong>Branch History Register (BHR)</strong> storing the last{' '}
                      <MathFormula tex="k" /> outcomes (<MathFormula tex="2^k" /> patterns), letting hardware learn{' '}
                      <em>arbitrary repeating patterns</em> (like <code>T,T,N</code>) per context!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Speculative GHR Update &amp; Checkpoint Repair
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Wait 18 cycles for commit before updating the GHR? Subsequent in-flight branches would read stale
                      history! Modern CPUs shift the <strong>predicted</strong> bit into the speculative GHR at Fetch
                      and <strong>checkpoint</strong> GHR (+ RAS TOS) per branch so mispredicts roll back cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Two-Level Adaptive Prediction', 'Yeh & Patt', 'BHR', 'GAg', 'GAp', 'PAg', 'PAp', 'GHR checkpoint'],
          notes: (
            <>
              <p>
                Notice the clean historical bridge: <strong>Smith (1981)</strong> gave us the 2-bit saturating counter,
                but indexed it solely by <code>PC</code>. <strong>Yeh &amp; Patt (MICRO 1991)</strong> introduced{' '}
                <strong>Two-Level Adaptive Branch Prediction</strong>, separating <em>history tracking</em> (Level 1
                shift register) from <em>pattern-to-counter mapping</em> (Level 2 Pattern History Table):
              </p>
              <ul>
                <li>
                  <strong>Naming convention (<code>[G|S|P]A[g|s|p]</code>):</strong> First uppercase letter = Level-1
                  history scope (<strong>G</strong>lobal GHR, <strong>S</strong>et-associative, or{' '}
                  <strong>P</strong>er-address BHT); <strong>A</strong> = Adaptive; final lowercase letter = Level-2
                  PHT sharing (<strong>g</strong>lobal shared PHT, <strong>s</strong>et-shared, or{' '}
                  <strong>p</strong>er-address PHTs).
                </li>
                <li>
                  <strong>Bridge to McFarling (1993):</strong> Storing full per-address PHTs (<code>GAp</code> /{' '}
                  <code>PAp</code>) explodes SRAM area. Two years later, McFarling’s <strong>Gshare</strong>{' '}
                  showed you can emulate <code>GAp</code>’s low aliasing inside <code>GAg</code>’s single compact PHT
                  simply by hashing <code>PC ⊕ GHR</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Pipeline Correctness Hazard: Speculative GHR Corruption">
                In a deep out-of-order core, 4–8 branches can be simultaneously in flight between Fetch and Execute. If
                the frontend waited until retirement to shift the GHR, every young branch in a loop would hash the exact
                same stale GHR! Instead, hardware shifts the <em>predicted</em> outcome into a{' '}
                <strong>speculative GHR</strong> immediately in Fetch and saves a GHR snapshot (checkpoint) alongside
                each branch in the ROB / Branch Order Buffer. On misprediction, the CPU restores the checkpointed GHR,
                shifts in the <em>true</em> resolved outcome, and restarts Fetch — preventing wrong-path branches from
                poisoning global history.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Two-Level Adaptive Training Branch Prediction',
              authors: 'Tse-Yu Yeh & Yale N. Patt',
              venue: 'MICRO-24',
              year: 1991,
              note: 'Defined the GAg/GAp/PAg/PAp two-level adaptive predictor taxonomy connecting Smith (1981) to Gshare and TAGE.',
            },
          ],
        },
        {
          id: 'correlating-branches-and-gshare',
          title: 'Correlating Branches, Global History (GHR) & the Gshare Datapath',
          subtitle:
            'Many branches depend on the outcomes of earlier branches. Tracking recent global history in a shift register and XORing it with the PC unlocks multi-branch correlation.',
          tag: 'Core Mechanism',
          takeaway:
            'Gshare indexes the Pattern History Table via GHR ⊕ PC[5:2], separating distinct runtime control-flow contexts while spreading utilization uniformly to minimize PHT aliasing.',
          visual: <GshareDatapathSvg />,
          terms: ['correlating predictor', 'GHR', 'Gshare', 'Gselect', 'PHT aliasing', 'PC[5:2]'],
          notes: (
            <>
              <p>
                A per-PC 2-bit counter only looks at a branch’s <em>own</em> past. Consider the classic correlating
                snippet on the left: if <code>B1 (a == 0)</code> is Taken (<code>a ← 2</code>) and{' '}
                <code>B2 (b == 0)</code> is Taken (<code>b ← 2</code>), then <code>B3 (a != b)</code> is guaranteed{' '}
                <strong>Not-Taken</strong>! To capture this correlation in hardware:
              </p>
              <ol>
                <li>
                  <strong>Global History Register (GHR):</strong> A single <MathFormula tex="k" />-bit shift
                  register shared across the core. Every time a branch resolves, its outcome (<code>1 = Taken</code>,{' '}
                  <code>0 = Not-Taken</code>) shifts into the least-significant bit:{' '}
                  <code>GHR = (GHR &lt;&lt; 1) | outcome</code>.
                </li>
                <li>
                  <strong>Why we slice <code>PC[5:2]</code> (not <code>PC[3:0]</code>):</strong> On 4-byte aligned
                  RISC ISAs (and aligned loop headers on x86-64), the lowest two address bits <code>PC[1:0]</code>{' '}
                  are always <code>00</code> — carrying zero entropy. Dropping them and starting at bit 2 uses real
                  distinguishing address bits!
                </li>
                <li>
                  <strong>Why Gshare (<code>GHR ⊕ PC</code>) beats Gselect (<code>PC || GHR</code>):</strong>{' '}
                  Concatenating bits (<em>Gselect</em>) forces a <MathFormula tex="2^k" />-entry PHT to split its
                  index width in half (e.g., 2 bits of PC + 2 bits of GHR), causing hot loops to cluster in a tiny
                  subset of slots. Scott McFarling (1993) showed that <strong>XORing</strong> the full{' '}
                  <MathFormula tex="k" />-bit PC slice with the full <MathFormula tex="k" />-bit GHR (
                  <strong>Gshare</strong>) utilizes all <MathFormula tex="2^k" /> PHT entries far more uniformly,
                  sharply reducing <strong>destructive PHT aliasing</strong> (where two unrelated branches collide
                  on the same PHT slot and corrupt each other’s 2-bit counter).
                </li>
              </ol>
              <Callout kind="invariant" title="Ready for the Simulator">
                Now step into the interactive simulator on the next slide and watch live how a 4-bit{' '}
                <code>GHR ⊕ PC[5:2]</code> routes every distinct phase of a loop, ping-pong branch, or stride-3
                stream to its own dedicated PHT counter!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Combining Branch Predictors',
              authors: 'Scott McFarling',
              venue: 'DEC Western Research Laboratory Technical Note TN-36',
              year: 1993,
              note: 'Introduced Gshare (GHR XOR PC) and demonstrated its superior PHT utilization over Gselect.',
            },
          ],
        },
        {
          id: 'interactive-branch-predictor-lab',
          title: 'Interactive Simulator: 1-Bit vs. 2-Bit Saturating Counter vs. Gshare',
          subtitle:
            'Step through Tight Loops, Alternating Ping-Pong, Stride-3 / Correlated streams, and 50/50 Random streams to watch FSM transitions, GHR ⊕ PC indexing, and 16-cycle flush costs live.',
          tag: 'Flagship Interactive Lab',
          takeaway:
            '2-bit counters add hysteresis to tolerate loop exits; Gshare adds Global History (GHR ⊕ PC) to learn repeating phases and multi-branch correlations.',
          visual: <BranchPredictorLab />,
          terms: ['2-bit saturating counter', 'GHR', 'PHT', 'Gshare', 'branch hysteresis'],
          notes: (
            <>
              <p>Try all four workloads in the simulator above and verify each microarchitectural failure mode:</p>
              <ol>
                <li>
                  <strong>Tight Loop (<code>T,T,T,T,N</code>):</strong> Click <em>Run All</em>. A 1-bit predictor
                  forgets the loop bias the instant it exits (<code>N</code>), so it mispredicts <em>both</em> the
                  exit AND the next re-entry (<strong>40%</strong> steady-state miss). A 2-bit saturating counter
                  moves from <code>11 ST</code> → <code>10 WT</code> on exit, still predicts <code>T</code> on
                  re-entry (halving misses to <strong>20%</strong>). Gshare maps all 5 distinct 4-bit GHR phases
                  (<code>1110, 1101, 1011, 0111, 1111</code>) to 5 separate PHT slots and achieves{' '}
                  <strong>0% steady-state misprediction</strong> (even predicting the loop exit!).
                </li>
                <li>
                  <strong>Alternating (<code>T,N,T,N,T,N</code>):</strong> Both 1-bit and cold-start 2-bit
                  (oscillating <code>01 WN ↔ 10 WT</code>) suffer <strong>100% misprediction</strong>! Gshare
                  instantly separates <code>GHR=0101</code> (predicts <code>T</code>) from <code>GHR=1010</code>{' '}
                  (predicts <code>N</code>) and drops to 0% steady-state error.
                </li>
                <li>
                  <strong>Stride-3 / Correlated (<code>T,T,N,T,T,N</code>):</strong> Simulates a single-PC stride-3
                  repeating stream (using the exact same GHR-phase separation that resolves multi-PC correlated{' '}
                  <code>if</code> statements). 1-bit misses 67%, 2-bit misses 33%, and Gshare locks onto 0%
                  steady-state error once its three distinct GHR states warm up.
                </li>
                <li>
                  <strong>Unpredictable 50/50 Random:</strong> All three predictors hover around ~50% misses
                  (~190+ cycles wasted in 24 branches!), confirming why high-entropy branches require Section 3.1.2’s{' '}
                  <code>CMOV</code> / branchless rewrite.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Combining Branch Predictors',
              authors: 'Scott McFarling',
              venue: 'DEC Western Research Laboratory Technical Note TN-36',
              year: 1993,
              note: 'Introduced Gshare (GHR XOR PC) and tournament/hybrid branch predictors.',
            },
          ],
        },
        {
          id: 'btb-ras-frontend-architecture',
          title: 'Cycle-0 Fetch Frontend: BTB, Return Address Stack (RAS) & Indirect Targets',
          subtitle:
            'Knowing a branch is Taken is useless unless the CPU also knows its target address during Instruction Fetch — before decode even starts.',
          tag: 'Frontend Architecture',
          takeaway:
            'BTB caches direct branch targets by PC for 0-cycle taken fetches; the hardware LIFO RAS solves multi-caller function returns that defeat any PC-indexed BTB.',
          visual: <BtbRasFrontendSvg />,
          terms: ['BTB', 'RAS', 'RSB', 'branch target', 'indirect branch', 'Mux', 'BOLT', 'Propeller'],
          notes: (
            <>
              <p>
                A direction predictor only outputs 1 bit (<code>Taken</code> vs. <code>Not Taken</code>) — Question
                1 from Section 3.1.1. To answer Question 2 (<em>Where to jump?</em>) with{' '}
                <strong>zero bubble cycles</strong> in Cycle 0 — before instruction bytes even finish decoding — the
                frontend queries three target structures in parallel and picks the winner with a{' '}
                <strong>Next-PC Multiplexer (Mux)</strong> (hardware selector switch):
              </p>
              <ul>
                <li>
                  <strong>Branch Target Buffer (BTB):</strong> A small PC-tagged hardware lookup table (a{' '}
                  <em>set-associative cache</em> — like a fixed-size hardware hash map indexed by low PC bits that
                  compares an upper <strong>PC Tag</strong> to confirm an exact match; full cache internals are
                  covered in Chapter 5). Each entry stores <code>(branch_type, target_PC)</code>. Modern CPUs pair a
                  tiny 0-cycle L1 BTB (64–1,500 entries) with a large L2 BTB (~7K entries on AMD Zen 4, ~12K on
                  Intel Golden Cove) that resteers fetch in 2–3 cycles.
                </li>
                <li>
                  <strong>Return Address Stack (RAS / Return Stack Buffer, RSB):</strong> A dedicated hardware LIFO
                  stack (16–64 entries deep). Whenever the frontend predicts a <code>call</code>, it pushes{' '}
                  <code>PC + insn_len</code>; whenever it sees a <code>ret</code>, it pops the top address as the
                  predicted target. Why not use the BTB for <code>ret</code>? Because a hot utility like{' '}
                  <code>memcpy()</code> or <code>malloc()</code> is <strong>polymorphic</strong> (called from
                  hundreds of distinct call sites) — a PC-indexed BTB only remembers the <em>last</em> caller and
                  would mispredict almost every return!
                </li>
                <li>
                  <strong>Indirect Branch Predictor (IBP):</strong> Handles polymorphic indirect jumps (C++{' '}
                  <code>vtable</code> virtual-method dispatch tables, Rust trait objects, <code>switch</code> jump
                  tables, interpreter loops) by indexing with both <code>(PC, GHR)</code> — typically using the
                  multi-length tagged table design (<code>ITTAGE</code>) we build in Section 3.2.2!
                </li>
              </ul>
              <Callout kind="pitfall" title="RAS Overflow, Underflow & Speculative Corruption">
                Because the RAS is a finite circular buffer (16–64 entries), deep recursion overflows it and causes
                cascading return mispredictions as the stack unwinds. Moreover, if a speculative path pushes or pops
                the RAS and later squashes, the CPU must restore a checkpointed Top-of-Stack (TOS) pointer —
                otherwise every subsequent return mispredicts! Worse, as we will see in Topic 3.3.2,{' '}
                <strong>RSB underflow</strong> falling back to the BTB is the exact mechanism exploited by{' '}
                <strong>Retbleed</strong>.
              </Callout>
              <Callout kind="production" title="Staff+ Production Lens: BTB & TAGE Capacity Thrashing (PGO, BOLT & Propeller)">
                Large production binaries (100 MB+ C++/Go monoliths, Envoy proxies, JVM/V8 JIT caches) execute tens
                of thousands of hot branches across scattered code pages — overflowing finite 7K–12K L2 BTBs and
                causing destructive TAGE aliasing! Beyond measuring branch misses via{' '}
                <code>perf stat -e instructions,branches,branch-misses</code>, hyperscalers run{' '}
                <strong>Profile-Guided Optimization (PGO)</strong> plus post-link binary layout optimizers —{' '}
                <strong>Meta BOLT</strong> and <strong>Google Propeller</strong> — to pack hot basic blocks tightly
                together, routinely reclaiming <strong>5%–15% CPU throughput</strong> purely from fewer BTB,
                I-Cache, and predictor misses.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'BOLT: A Practical Binary Optimizer for Data Centers and Beyond',
              authors: 'Maksim Panchenko, Rafael Auler, Bill Nell, Guilherme Ottoni',
              venue: 'IEEE/ACM CGO',
              year: 2019,
              note: 'Demonstrated how post-link code layout shrinks hot instruction footprints to dramatically cut BTB and I-Cache misses in datacenter binaries.',
            },
          ],
        },
        {
          id: 'btb-ras-check',
          title: 'Retrieval Check: Why Function Returns Need a LIFO RAS Instead of a BTB',
          subtitle: 'Verify the structural difference between PC-indexed target lookup (BTB) and call-stack target prediction (RAS).',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-throughput C++ server calls `memcpy()` from 400 different call sites across its HTTP parser, serializer, and storage engine. Every call executes the exact same `ret` instruction at address `0x7f12_4080` inside libc."
              prompt="Why would predicting `0x7f12_4080` (`ret`) with the Branch Target Buffer (BTB) fail catastrophically, and how does the Return Address Stack (RAS) solve it?"
              options={[
                {
                  id: 'a',
                  label: 'The BTB cannot store 64-bit target addresses; only the RAS supports full virtual addresses',
                  detail: 'Both BTB and RAS store full instruction target addresses',
                },
                {
                  id: 'b',
                  label: 'The BTB only caches conditional jumps (`jcc`) and ignores unconditional transfers',
                  detail: 'BTB predicts unconditional direct `jmp` and `call` targets accurately',
                },
                {
                  id: 'c',
                  label: 'The RAS hashes `(ret_PC ⊕ GHR)` into a 2-bit PHT to predict Taken vs. Not-Taken',
                  detail: '`ret` is always unconditionally Taken — the challenge is its polymorphic target address, not direction',
                },
                {
                  id: 'd',
                  label: 'A PC-indexed BTB holds only 1 target and thrashes; the LIFO RAS tracks each `call` return address',
                  detail: 'Call/return pairs follow strict LIFO nesting regardless of how many call sites share one function',
                },
              ]}
              correctId="d"
              explanation="Every `ret` inside `memcpy()` lives at one single PC (`0x7f12_4080`), yet must return to 400 different caller addresses! A PC-indexed BTB can only hold the most recently executed caller, causing nearly 100% target misprediction. Because function calls nest in Last-In, First-Out (LIFO) order, pushing `PC + len` onto the hardware RAS on every `call` and popping it on `ret` predicts return targets with >99.9% accuracy (until recursion overflows the 16–64 entry buffer)."
            />
          ),
          terms: ['BTB', 'RAS', 'polymorphic return', 'LIFO'],
          notes: (
            <p>
              Keep this distinction sharp: <strong>BTB</strong> maps <em>one static branch PC → one target PC</em>{' '}
              (ideal for direct jumps/calls), <strong>RAS</strong> tracks <em>dynamic LIFO call nesting</em>{' '}
              (ideal for <code>ret</code>), and <strong>IBP</strong> hashes <em>(PC, GHR) → target</em> (ideal for
              polymorphic indirect jumps like C++ <code>vtable</code> calls).
            </p>
          ),
        },
      ],
    },
    {
      id: 'tage-and-perceptron-sota',
      number: '3.2.2',
      title: 'State of the Art: TAGE & Perceptron Predictors (>99% Accuracy)',
      depth: 'sota',
      summary:
        'How TAGE combines geometric history lengths (4 to 640+ bits), partial tags, 3-bit counters, and usefulness counters to dominate Intel/ARM cores, alongside Perceptron / Hashed Perceptron predictors in AMD Zen.',
      prerequisites: ['Section 3.2.1 (2-Bit FSM, Gshare, BTB & RAS)'],
      terms: [
        'TAGE',
        'geometric history length',
        'provider',
        'altpred',
        'usefulness counter',
        'partial tag',
        'XOR folding',
        'TAGE-SC-L',
        'Perceptron predictor',
        'hashed perceptron',
        'MPKI',
      ],
      slides: [
        {
          id: 'tage-architecture-and-allocation',
          title: 'TAGE (TAgged GEometric History Length): Architecture & Allocation',
          subtitle:
            'Real programs need BOTH short histories (fast warmup, low aliasing) and ultra-long histories (hundreds of branches back). TAGE probes both simultaneously and picks the longest tag match.',
          tag: 'SOTA Microarchitecture',
          fragments: 1,
          takeaway:
            'TAGE uses geometric history tables (4..640 bits) with partial tags and 2-bit usefulness counters so long-history correlations earn protection without letting cold branches pollute SRAM.',
          visual: <TageWithAllocationVisual />,
          terms: ['TAGE', 'Seznec & Michaud', 'geometric history', 'partial tag', '3-bit counter', 'usefulness counter', 'XOR folding'],
          notes: (
            <>
              <p>
                Fixed-history predictors like Gshare face a fundamental dilemma: a <em>short</em> GHR (e.g., 12
                bits) misses long-range correlations across function calls or large loops, whereas a <em>long</em>{' '}
                GHR (e.g., 200 bits) explodes training time and causes catastrophic aliasing in a single flat PHT.{' '}
                <strong>TAGE (Seznec &amp; Michaud, JILP 2006)</strong> resolves this cleanly:
              </p>
              <ul>
                <li>
                  <strong>Geometric history lengths:</strong> A tagless bimodal base table <MathFormula tex="T_0" />{' '}
                  plus <MathFormula tex="n" /> tagged tables <MathFormula tex="T_1 \dots T_n" /> whose global
                  history lengths grow geometrically:{' '}
                  <MathFormula tex="L(i) = \lfloor \alpha^{i-1} L(1) + 0.5 \rfloor" />, where{' '}
                  <MathFormula tex="\alpha" /> is the <strong>geometric spacing ratio</strong> (typically{' '}
                  <MathFormula tex="\alpha \approx 1.5\text{–}2.0" />, e.g., 4, 8, 16, 32, 64, 130, 260, 640 bits).
                </li>
                <li>
                  <strong>How 640-bit history folds in 1 cycle (Circular Shift-Register XOR Folding):</strong>{' '}
                  Hardware does <em>not</em> hash 640 bits from scratch every cycle! Each table maintains a tiny{' '}
                  <MathFormula tex="w" />-bit running folded register (e.g., 10 bits). Whenever 1 new branch bit
                  enters the GHR, the folded register rotates by 1 bit and XORs just two bits — the newest bit
                  entering position 0 and the old bit expiring past position <MathFormula tex="L(i)" /> — updating
                  the index/tag hash in <strong>O(1) single-cycle hardware</strong>!
                </li>
                <li>
                  <strong>Why partial tags (8–15 bits) are completely safe:</strong> In a data cache (Ch. 5), a
                  false tag match returns wrong memory data (catastrophic correctness bug!). In a branch predictor,
                  a rare false partial-tag match merely yields a <em>performance misprediction</em> — never wrong
                  program output — allowing TAGE to pack far more entries into tight SRAM budgets!
                </li>
                <li>
                  <strong>3-bit signed counters (<code>pred(3b)</code>) &amp; 2-bit usefulness (<code>u</code>):</strong>{' '}
                  Tagged tables upgrade from 2-bit to <strong>3-bit signed counters</strong> (<code>-4..+3</code>;
                  sign bit predicts Taken/NT) for stronger hysteresis before flipping. Whenever the longest-matching
                  table (<code>provider</code>) disagrees with the next-longest match (<code>altpred</code>),{' '}
                  <code>u</code> increments if <code>provider</code> was right (protecting it from eviction) and
                  decrements if wrong. On misprediction, allocation targets a longer table slot with{' '}
                  <code>u == 0</code> (otherwise decrementing <code>u</code> to age entries gracefully, with
                  periodic global reset of <code>u</code> bits).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A case for (partially) TAgged GEometric history length branch prediction',
              authors: 'André Seznec & Pierre Michaud',
              venue: 'Journal of Instruction-Level Parallelism (JILP)',
              year: 2006,
              note: 'Introduced TAGE, dominating Championship Branch Prediction (CBP) and modern Intel/ARM CPUs.',
            },
          ],
        },
        {
          id: 'perceptron-and-hybrid-sota',
          title: 'Perceptron Predictors, Hashed Perceptrons & Modern Hybrid Silicon',
          subtitle:
            'Neural branch predictors replace exponential 2^h tables with linear O(h) signed weight vectors — powering AMD’s Zen lineage alongside Intel/ARM TAGE-SC-L.',
          tag: 'SOTA Microarchitecture',
          takeaway:
            'Perceptron storage grows linearly O(h) with history length; hashing history chunks overcomes linear-separability (XOR) limits, and modern CPUs combine TAGE + Statistical/Perceptron hybrids to hit ~2–4 MPKI.',
          visual: <PerceptronPredictorSvg />,
          terms: ['Perceptron predictor', 'Jiménez & Lin', 'linear separability', 'hashed perceptron', 'TAGE-SC-L', 'AMD Zen'],
          notes: (
            <>
              <p>
                In a table-based predictor like Gshare, doubling history length <MathFormula tex="h" /> squares
                table size (<MathFormula tex="O(2^h)" />). Daniel Jiménez and Calvin Lin (HPCA 2001) showed that a
                single-layer <strong>hardware perceptron</strong> achieves <strong>linear</strong>{' '}
                <MathFormula tex="O(h)" /> storage growth:
              </p>
              <ul>
                <li>
                  <strong>Variables &amp; prediction:</strong> Encode the global history as bipolar bits{' '}
                  <MathFormula tex="x_i \in \{-1\text{ (NT)},\; +1\text{ (T)}\}" /> (with bias{' '}
                  <MathFormula tex="x_0 = +1" />), and fetch a PC-indexed vector of signed 8-bit integer weights{' '}
                  <MathFormula tex="\mathbf{w} = [w_0, w_1, \dots, w_h]" />. Compute{' '}
                  <MathFormula tex="y = w_0 + \sum_{i=1}^{h} x_i w_i" /> using a fast hardware adder tree (since{' '}
                  <MathFormula tex="x_i = \pm 1" />, no multipliers are needed — just add or subtract{' '}
                  <MathFormula tex="w_i" />!). Predict <strong>Taken</strong> if <MathFormula tex="y \ge 0" />,{' '}
                  <strong>Not-Taken</strong> if <MathFormula tex="y < 0" />; magnitude <MathFormula tex="|y|" />{' '}
                  measures <em>prediction confidence</em>.
                </li>
                <li>
                  <strong>Online training (<MathFormula tex="t" /> and <MathFormula tex="\theta" />):</strong> Let{' '}
                  <MathFormula tex="t \in \{-1\text{ (NT)},\; +1\text{ (T)}\}" /> be the{' '}
                  <strong>actual resolved branch outcome</strong> and <MathFormula tex="\theta" /> be the{' '}
                  <strong>training confidence threshold</strong> (empirically{' '}
                  <MathFormula tex="\theta = \lfloor 1.93 h + 14 \rfloor" />). Whenever the prediction was wrong (
                  <MathFormula tex="\text{sign}(y) \ne t" />) OR low-confidence (<MathFormula tex="|y| \le \theta" />),
                  each weight updates in parallel via <MathFormula tex="w_i \leftarrow w_i + t \cdot x_i" /> —
                  strengthening positive correlation when <MathFormula tex="t" /> and <MathFormula tex="x_i" />{' '}
                  agree, and negative correlation when they disagree.
                </li>
                <li>
                  <strong>Why Hashed Perceptrons &amp; Hybrid Predictors dominate real CPUs:</strong> Classic
                  perceptrons can only learn <em>linearly separable</em> boolean functions — they fundamentally fail
                  on non-linear patterns like <code>XOR(x₁, x₂)</code>. <strong>Hashed Perceptrons</strong> (Tarjan
                  &amp; Skadron, 2005) hash multi-bit history chunks + PC into weight tables, capturing non-linear
                  interactions cleanly! Today, Intel (Golden Cove+), Apple Silicon, and ARM Neoverse deploy{' '}
                  <strong>TAGE-SC-L</strong> (adding a <em>Statistical Corrector</em> — itself perceptron-like —
                  plus a dedicated <em>Loop Predictor</em>), while <strong>AMD’s Zen 2–5</strong> lineage combines
                  hashed-perceptron neural roots with TAGE structures, both reaching <strong>&gt;99% accuracy (~2–4 MPKI)</strong>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Dynamic Branch Prediction with Perceptrons',
              authors: 'Daniel A. Jiménez & Calvin Lin',
              venue: 'IEEE HPCA',
              year: 2001,
              note: 'Introduced neural perceptron branch prediction; linear storage growth enables long histories.',
            },
            {
              label: 'Merging Path and Gshare Indexing in Perceptron Branch Prediction',
              authors: 'David Tarjan & Kevin Skadron',
              venue: 'ACM TACO',
              year: 2005,
              note: 'Introduced the Hashed Perceptron, solving non-linear separability (XOR) limits while keeping low latency.',
            },
          ],
        },
        {
          id: 'tage-perceptron-check',
          title: 'Retrieval Check: TAGE Usefulness Counter & Longest-Match Allocation',
          subtitle: 'Verify why TAGE tracks both provider and altpred with a 2-bit usefulness counter.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="In a TAGE predictor, Branch B matches in T1 (L=8) and T4 (L=64), while T0 (base bimodal) always hits. Suppose T4 is the provider and predicts Taken (correct), while T1 (altpred) predicted Not Taken (wrong). Later, a cold unrelated branch mispredicts and hashes to the exact same slot in T4."
              prompt="What happens to T4's usefulness counter (u) after Branch B's correct prediction, and why does that protect accuracy when the cold branch mispredicts?"
              options={[
                {
                  id: 'a',
                  label: 'T4.u resets to 0 because the prediction was correct and needs no more protection',
                  detail: 'Clears u on every correct hit',
                },
                {
                  id: 'b',
                  label: 'T4.u increments (> 0), stopping the cold branch from immediately stealing T4’s slot',
                  detail: 'Allocation only steals slots with u == 0; non-zero u forces aging (decrement) first',
                },
                {
                  id: 'c',
                  label: 'T4 is immediately promoted down into T0 (base bimodal) for faster 1-cycle access',
                  detail: 'Moves long-history entries into the tagless base table',
                },
                {
                  id: 'd',
                  label: 'T1.u increments instead because shorter history tables take priority in TAGE',
                  detail: 'Shortest-match priority rule',
                },
              ]}
              correctId="b"
              explanation="Because T4 (provider) gave the right prediction where T1 (altpred) would have mispredicted, T4 proved its long 64-bit history is uniquely valuable — so TAGE increments T4.u. When a cold branch later mispredicts and hashes to T4, TAGE refuses to steal a slot with u > 0 (it decrements u instead), preventing transient cold branches from thrashing high-value long-history entries."
            />
          ),
          terms: ['TAGE', 'usefulness counter', 'provider', 'altpred', 'capacity thrashing'],
          notes: (
            <p>
              Notice how the <code>u</code> counter solves the classic cache-pollution problem inside finite SRAM
              tables: an entry in a long-history table only earns protection (<code>u &gt; 0</code>) when it
              actually <em>beats</em> <code>altpred</code>. If <code>T0</code> or <code>T1</code> already predicts
              the branch accurately, the long-history entry never accumulates usefulness and can be cheaply
              reclaimed!
            </p>
          ),
        },
      ],
    },
  ],
};
