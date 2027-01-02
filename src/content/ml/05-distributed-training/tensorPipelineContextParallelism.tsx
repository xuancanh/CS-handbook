import { useState } from 'react';
import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ParallelismMemoryLab } from './labs/ParallelismMemoryLab';

function MegatronTpSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Megatron-LM Tensor Parallelism splitting SwiGLU MLP weights column-wise then row-wise across 2 GPUs so SiLU and elementwise multiply need zero communication"
    >
      <rect x="6" y="4" width="808" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="24" y="25" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Megatron-LM SwiGLU MLP Across TP = 2 GPUs: Y = (SiLU(X·W_gate) ⊙ (X·W_up)) · W_down
      </text>
      <text x="796" y="25" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 AllReduce / MLP (+ 1 / Attn = 2/layer)
      </text>

      {/* Input X */}
      <rect x="24" y="84" width="76" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="62" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input X
      </text>
      <text x="62" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [b, s, h]
      </text>

      {/* Fork arrows to GPU 0 and GPU 1 */}
      <path d="M 100 100 L 142 74" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <path d="M 100 126 L 142 152" fill="none" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="122" y="117" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        same X
      </text>

      {/* GPU 0 Row */}
      <rect x="144" y="42" width="466" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="156" y="57" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GPU 0 (NVLink Peer 0)
      </text>
      <rect x="156" y="64" width="136" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="224" y="78" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Col W_gate1, W_up1
      </text>
      <text x="224" y="90" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [h, d_ff/2] → Z_g1, Z_u1
      </text>
      <line x1="292" y1="80" x2="312" y2="80" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="314" y="64" width="104" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="366" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SiLU(Z_g1)⊙Z_u1
      </text>
      <text x="366" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        0 comm!
      </text>
      <line x1="418" y1="80" x2="438" y2="80" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="440" y="64" width="156" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="518" y="78" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Row W_down1 → Y₁
      </text>
      <text x="518" y="90" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [d_ff/2, h] · partial sum
      </text>

      {/* GPU 1 Row */}
      <rect x="144" y="122" width="466" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="156" y="137" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        GPU 1 (NVLink Peer 1)
      </text>
      <rect x="156" y="144" width="136" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="224" y="158" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Col W_gate2, W_up2
      </text>
      <text x="224" y="170" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [h, d_ff/2] → Z_g2, Z_u2
      </text>
      <line x1="292" y1="160" x2="312" y2="160" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="314" y="144" width="104" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="366" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SiLU(Z_g2)⊙Z_u2
      </text>
      <text x="366" y="170" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        0 comm!
      </text>
      <line x1="418" y1="160" x2="438" y2="160" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="440" y="144" width="156" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="518" y="158" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Row W_down2 → Y₂
      </text>
      <text x="518" y="170" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [d_ff/2, h] · partial sum
      </text>

      {/* AllReduce Merge */}
      <path d="M 610 80 L 642 104" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <path d="M 610 160 L 642 126" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <rect x="644" y="80" width="152" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="720" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        AllReduce (NVLink)
      </text>
      <text x="720" y="118" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Y = Y₁ + Y₂
      </text>
      <text x="720" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Exact [b, s, h] match
      </text>

      {/* Bottom Note for Attention & 2x4 numerical check */}
      <text x="24" y="202" fontSize="8.8" fill="var(--text-secondary)">
        GQA Attention: split W_Q, W_K, W_V by columns (requires TP ≤ n_kv_heads!) → local FlashAttention → Row W_O → 1 AllReduce.
      </text>
      <text x="24" y="216" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        2×4 Toy Check: X=[1,2], A=[1 0|0 1; 0 1|1 0] → Z₁=[1,2], Z₂=[2,1]; B=[1 1; 1 1 | 2 0; 0 2] → Y₁=[3,3], Y₂=[4,2] → Y₁+Y₂=[7,5] = X·A·B!
      </text>
    </svg>
  );
}

function SequenceParallelismSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vanilla Tensor Parallelism with replicated LayerNorm and Dropout activations versus Sequence Parallelism replacing AllReduce with ReduceScatter and AllGather"
    >
      <rect x="6" y="4" width="808" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Row 1: Vanilla TP */}
      <text x="24" y="28" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        1. Vanilla Megatron TP — RMSNorm / Dropout Activations Replicated t× Across All GPUs
      </text>
      {[
        { x: 24, w: 126, label: 'RMSNorm', sub: '[b, S, h] FULL', tone: 'danger' },
        { x: 168, w: 140, label: 'Col + Row GEMM', sub: 'Sharded ÷t', tone: 'accent' },
        { x: 326, w: 122, label: 'AllReduce', sub: 'Vol: 2Ψ_act', tone: 'warn' },
        { x: 466, w: 144, label: 'Dropout + ResAdd', sub: '[b, S, h] FULL!', tone: 'danger' },
        { x: 628, w: 166, label: 'Next RMSNorm', sub: '[b, S, h] FULL!', tone: 'danger' },
      ].map((b, i) => (
        <g key={`vtp-${i}`}>
          <rect
            x={b.x}
            y="40"
            width={b.w}
            height="44"
            rx="6"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.4"
          />
          <text x={b.x + b.w / 2} y="59" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y="74" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.sub}
          </text>
          {i < 4 && (
            <line x1={b.x + b.w + 2} y1="62" x2={b.x + b.w + 16} y2="62" stroke="var(--text-muted)" strokeWidth="1.5" />
          )}
        </g>
      ))}

      {/* Row 2: TP + Sequence Parallelism */}
      <text x="24" y="114" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        2. TP + Sequence Parallelism (Korthikanti et al., MLSys 2023) — Exact Same Comm Volume, t× Less Act RAM!
      </text>
      {[
        { x: 24, w: 112, label: 'RMSNorm', sub: '[b, S/t, h]', tone: 'ok' },
        { x: 152, w: 108, label: 'AllGather (S)', sub: '+1Ψ_act', tone: 'teal' },
        { x: 276, w: 132, label: 'Col + Row GEMM', sub: 'Sharded ÷t', tone: 'accent' },
        { x: 424, w: 122, label: 'ReduceScatter (S)', sub: '+1Ψ_act', tone: 'teal' },
        { x: 562, w: 118, label: 'Dropout + Add', sub: '[b, S/t, h]', tone: 'ok' },
        { x: 696, w: 100, label: 'Next Norm', sub: '[b, S/t, h]', tone: 'ok' },
      ].map((b, i) => (
        <g key={`sp-${i}`}>
          <rect
            x={b.x}
            y="126"
            width={b.w}
            height="44"
            rx="6"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.5"
          />
          <text x={b.x + b.w / 2} y="145" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y="160" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.sub}
          </text>
          {i < 5 && (
            <line x1={b.x + b.w + 2} y1="148" x2={b.x + b.w + 14} y2="148" stroke="var(--text-muted)" strokeWidth="1.5" />
          )}
        </g>
      ))}

      <text x="24" y="194" fontSize="9.4" fontWeight="650" fill="var(--teal)">
        Identity: AllGather (1Ψ_act) + ReduceScatter (1Ψ_act) = AllReduce (2Ψ_act) — ZERO extra bytes, ZERO extra FLOPs!
      </text>
    </svg>
  );
}

type PipeScheduleId = 'gpipe' | '1f1b' | 'interleaved' | 'zerobubble';

interface PipeBlock {
  stage: number;
  start: number;
  width: number;
  kind: 'F' | 'B' | 'W';
  label: string;
}

const PIPE_SCHEDULES: Record<
  PipeScheduleId,
  {
    name: string;
    paper: string;
    bubble: string;
    actMem: string;
    summary: string;
    totalSlots: number;
    blocks: PipeBlock[];
  }
> = {
  gpipe: {
    name: 'GPipe (All-Fwd, All-Bwd)',
    paper: 'Huang et al., NeurIPS 2019',
    bubble: '(p−1)/(m+p−1) = 3/11 = 27.3%',
    actMem: 'O(m) — stores all m=8 micro-batches!',
    summary:
      'Runs all m micro-batches forward before starting any backward pass. Simple, but forces Stage 0 to hold activations for all m micro-batches simultaneously.',
    totalSlots: 22,
    blocks: [
      // F0..F7 (width 1 each)
      ...[0, 1, 2, 3].flatMap((s) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((m) => ({
          stage: s,
          start: s + m,
          width: 1,
          kind: 'F' as const,
          label: `F${m + 1}`,
        }))
      ),
      // B7..B0 (width 1.25 scaled to 1 for compact visual grid)
      ...[0, 1, 2, 3].flatMap((s) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => ({
          stage: s,
          start: 11 + (3 - s) + idx,
          width: 1,
          kind: 'B' as const,
          label: `B${8 - idx}`,
        }))
      ),
    ],
  },
  '1f1b': {
    name: '1F1B (One-Forward-One-Backward)',
    paper: 'Narayanan et al., SC 2021',
    bubble: '(p−1)/(m+p−1) = 3/11 = 27.3%',
    actMem: 'O(p) — at most p=4 micro-batches in flight!',
    summary:
      'As soon as a micro-batch finishes Stage 3, start its backward immediately and propagate B_k sequentially (S3→S2→S1→S0) while alternating 1F + 1B. Same bubble as GPipe, but slashes activation VRAM from O(m) to O(p)!',
    totalSlots: 22,
    blocks: [
      // Stage 0: F1..F4 (warmup), B1@7, F5@8, B2@9, F6@10, B3@11, F7@12, B4@13, F8@14, B5@15, B6@17, B7@19, B8@21
      { stage: 0, start: 0, width: 1, kind: 'F', label: 'F1' },
      { stage: 0, start: 1, width: 1, kind: 'F', label: 'F2' },
      { stage: 0, start: 2, width: 1, kind: 'F', label: 'F3' },
      { stage: 0, start: 3, width: 1, kind: 'F', label: 'F4' },
      { stage: 0, start: 7, width: 1, kind: 'B', label: 'B1' },
      { stage: 0, start: 8, width: 1, kind: 'F', label: 'F5' },
      { stage: 0, start: 9, width: 1, kind: 'B', label: 'B2' },
      { stage: 0, start: 10, width: 1, kind: 'F', label: 'F6' },
      { stage: 0, start: 11, width: 1, kind: 'B', label: 'B3' },
      { stage: 0, start: 12, width: 1, kind: 'F', label: 'F7' },
      { stage: 0, start: 13, width: 1, kind: 'B', label: 'B4' },
      { stage: 0, start: 14, width: 1, kind: 'F', label: 'F8' },
      { stage: 0, start: 15, width: 1, kind: 'B', label: 'B5' },
      { stage: 0, start: 17, width: 1, kind: 'B', label: 'B6' },
      { stage: 0, start: 19, width: 1, kind: 'B', label: 'B7' },
      { stage: 0, start: 21, width: 1, kind: 'B', label: 'B8' },
      // Stage 1: F1@1..F4@4, B1@6, B2@8, F5@9, B3@10, F6@11, B4@12, F7@13, B5@14, F8@15, B6@16, B7@18, B8@20
      { stage: 1, start: 1, width: 1, kind: 'F', label: 'F1' },
      { stage: 1, start: 2, width: 1, kind: 'F', label: 'F2' },
      { stage: 1, start: 3, width: 1, kind: 'F', label: 'F3' },
      { stage: 1, start: 4, width: 1, kind: 'F', label: 'F4' },
      { stage: 1, start: 6, width: 1, kind: 'B', label: 'B1' },
      { stage: 1, start: 8, width: 1, kind: 'B', label: 'B2' },
      { stage: 1, start: 9, width: 1, kind: 'F', label: 'F5' },
      { stage: 1, start: 10, width: 1, kind: 'B', label: 'B3' },
      { stage: 1, start: 11, width: 1, kind: 'F', label: 'F6' },
      { stage: 1, start: 12, width: 1, kind: 'B', label: 'B4' },
      { stage: 1, start: 13, width: 1, kind: 'F', label: 'F7' },
      { stage: 1, start: 14, width: 1, kind: 'B', label: 'B5' },
      { stage: 1, start: 15, width: 1, kind: 'F', label: 'F8' },
      { stage: 1, start: 16, width: 1, kind: 'B', label: 'B6' },
      { stage: 1, start: 18, width: 1, kind: 'B', label: 'B7' },
      { stage: 1, start: 20, width: 1, kind: 'B', label: 'B8' },
      // Stage 2: F1@2, F2@3, B1@5, F3@6, B2@7, F4@8, B3@9, F5@10, B4@11, F6@12, B5@13, F7@14, B6@15, F8@16, B7@17, B8@19
      { stage: 2, start: 2, width: 1, kind: 'F', label: 'F1' },
      { stage: 2, start: 3, width: 1, kind: 'F', label: 'F2' },
      { stage: 2, start: 5, width: 1, kind: 'B', label: 'B1' },
      { stage: 2, start: 6, width: 1, kind: 'F', label: 'F3' },
      { stage: 2, start: 7, width: 1, kind: 'B', label: 'B2' },
      { stage: 2, start: 8, width: 1, kind: 'F', label: 'F4' },
      { stage: 2, start: 9, width: 1, kind: 'B', label: 'B3' },
      { stage: 2, start: 10, width: 1, kind: 'F', label: 'F5' },
      { stage: 2, start: 11, width: 1, kind: 'B', label: 'B4' },
      { stage: 2, start: 12, width: 1, kind: 'F', label: 'F6' },
      { stage: 2, start: 13, width: 1, kind: 'B', label: 'B5' },
      { stage: 2, start: 14, width: 1, kind: 'F', label: 'F7' },
      { stage: 2, start: 15, width: 1, kind: 'B', label: 'B6' },
      { stage: 2, start: 16, width: 1, kind: 'F', label: 'F8' },
      { stage: 2, start: 17, width: 1, kind: 'B', label: 'B7' },
      { stage: 2, start: 19, width: 1, kind: 'B', label: 'B8' },
      // Stage 3: F1@3, B1@4, ..., F8@17, B8@18
      { stage: 3, start: 3, width: 1, kind: 'F', label: 'F1' },
      { stage: 3, start: 4, width: 1, kind: 'B', label: 'B1' },
      { stage: 3, start: 5, width: 1, kind: 'F', label: 'F2' },
      { stage: 3, start: 6, width: 1, kind: 'B', label: 'B2' },
      { stage: 3, start: 7, width: 1, kind: 'F', label: 'F3' },
      { stage: 3, start: 8, width: 1, kind: 'B', label: 'B3' },
      { stage: 3, start: 9, width: 1, kind: 'F', label: 'F4' },
      { stage: 3, start: 10, width: 1, kind: 'B', label: 'B4' },
      { stage: 3, start: 11, width: 1, kind: 'F', label: 'F5' },
      { stage: 3, start: 12, width: 1, kind: 'B', label: 'B5' },
      { stage: 3, start: 13, width: 1, kind: 'F', label: 'F6' },
      { stage: 3, start: 14, width: 1, kind: 'B', label: 'B6' },
      { stage: 3, start: 15, width: 1, kind: 'F', label: 'F7' },
      { stage: 3, start: 16, width: 1, kind: 'B', label: 'B7' },
      { stage: 3, start: 17, width: 1, kind: 'F', label: 'F8' },
      { stage: 3, start: 18, width: 1, kind: 'B', label: 'B8' },
    ],
  },
  interleaved: {
    name: 'Interleaved 1F1B (v = 2 Virtual Stages)',
    paper: 'Narayanan et al., SC 2021',
    bubble: '4.0/20.0 = 20.0% at m=8 (→ (p−1)/(v·m+p−1) = 15.8% large m)',
    actMem: 'O(p) (+ small chunk overhead)',
    summary:
      'Each GPU hosts v=2 non-contiguous layer chunks (a, b). Micro-batches 1..4 traverse S0→S3 on chunk a, then return to S0 for chunk b, entering 1F1B alternation at t=4.0—slashing bubble at the cost of v× P2P messages.',
    totalSlots: 20,
    blocks: (
      [
        [0, 0.0, 0.48, 'F', '1a'], [0, 0.5, 0.48, 'F', '2a'], [1, 0.5, 0.48, 'F', '1a'], [0, 1.0, 0.48, 'F', '3a'],
        [1, 1.0, 0.48, 'F', '2a'], [2, 1.0, 0.48, 'F', '1a'], [0, 1.5, 0.48, 'F', '4a'], [1, 1.5, 0.48, 'F', '3a'],
        [2, 1.5, 0.48, 'F', '2a'], [3, 1.5, 0.48, 'F', '1a'], [0, 2.0, 0.48, 'F', '1b'], [1, 2.0, 0.48, 'F', '4a'],
        [2, 2.0, 0.48, 'F', '3a'], [3, 2.0, 0.48, 'F', '2a'], [0, 2.5, 0.48, 'F', '2b'], [1, 2.5, 0.48, 'F', '1b'],
        [2, 2.5, 0.48, 'F', '4a'], [3, 2.5, 0.48, 'F', '3a'], [0, 3.0, 0.48, 'F', '3b'], [1, 3.0, 0.48, 'F', '2b'],
        [2, 3.0, 0.48, 'F', '1b'], [3, 3.0, 0.48, 'F', '4a'], [0, 3.5, 0.48, 'F', '4b'], [1, 3.5, 0.48, 'F', '3b'],
        [2, 3.5, 0.48, 'F', '2b'], [3, 3.5, 0.48, 'F', '1b'], [0, 4.0, 0.48, 'F', '5a'], [1, 4.0, 0.48, 'F', '4b'],
        [2, 4.0, 0.48, 'F', '3b'], [3, 4.0, 0.48, 'B', '1b'], [0, 4.5, 0.48, 'F', '6a'], [1, 4.5, 0.48, 'F', '5a'],
        [2, 4.5, 0.48, 'B', '1b'], [3, 4.5, 0.48, 'F', '2b'], [0, 5.0, 0.48, 'F', '7a'], [1, 5.0, 0.48, 'B', '1b'],
        [2, 5.0, 0.48, 'F', '4b'], [3, 5.0, 0.48, 'B', '2b'], [0, 5.5, 0.48, 'B', '1b'], [1, 5.5, 0.48, 'F', '6a'],
        [2, 5.5, 0.48, 'B', '2b'], [3, 5.5, 0.48, 'F', '3b'], [0, 6.0, 0.48, 'F', '8a'], [1, 6.0, 0.48, 'B', '2b'],
        [2, 6.0, 0.48, 'F', '5a'], [3, 6.0, 0.48, 'B', '1a'], [0, 6.5, 0.48, 'B', '2b'], [1, 6.5, 0.48, 'F', '7a'],
        [2, 6.5, 0.48, 'B', '1a'], [3, 6.5, 0.48, 'F', '4b'], [1, 7.0, 0.48, 'B', '1a'], [2, 7.0, 0.48, 'F', '6a'],
        [3, 7.0, 0.48, 'B', '2a'], [0, 7.5, 0.48, 'B', '1a'], [1, 7.5, 0.48, 'F', '8a'], [2, 7.5, 0.48, 'B', '2a'],
        [3, 7.5, 0.48, 'F', '5a'], [0, 8.0, 0.48, 'F', '5b'], [1, 8.0, 0.48, 'B', '2a'], [2, 8.0, 0.48, 'F', '7a'],
        [3, 8.0, 0.48, 'B', '3b'], [0, 8.5, 0.48, 'B', '2a'], [1, 8.5, 0.48, 'F', '5b'], [2, 8.5, 0.48, 'B', '3b'],
        [3, 8.5, 0.48, 'F', '6a'], [0, 9.0, 0.48, 'F', '6b'], [1, 9.0, 0.48, 'B', '3b'], [2, 9.0, 0.48, 'F', '8a'],
        [3, 9.0, 0.48, 'B', '4b'], [0, 9.5, 0.48, 'B', '3b'], [1, 9.5, 0.48, 'F', '6b'], [2, 9.5, 0.48, 'B', '4b'],
        [3, 9.5, 0.48, 'F', '7a'], [0, 10.0, 0.48, 'F', '7b'], [1, 10.0, 0.48, 'B', '4b'], [2, 10.0, 0.48, 'F', '5b'],
        [3, 10.0, 0.48, 'B', '3a'], [0, 10.5, 0.48, 'B', '4b'], [1, 10.5, 0.48, 'F', '7b'], [2, 10.5, 0.48, 'B', '3a'],
        [3, 10.5, 0.48, 'F', '8a'], [0, 11.0, 0.48, 'F', '8b'], [1, 11.0, 0.48, 'B', '3a'], [2, 11.0, 0.48, 'F', '6b'],
        [3, 11.0, 0.48, 'B', '4a'], [0, 11.5, 0.48, 'B', '3a'], [1, 11.5, 0.48, 'F', '8b'], [2, 11.5, 0.48, 'B', '4a'],
        [3, 11.5, 0.48, 'F', '5b'], [1, 12.0, 0.48, 'B', '4a'], [2, 12.0, 0.48, 'F', '7b'], [3, 12.0, 0.48, 'B', '5b'],
        [0, 12.5, 0.48, 'B', '4a'], [2, 12.5, 0.48, 'B', '5b'], [3, 12.5, 0.48, 'F', '6b'], [1, 13.0, 0.48, 'B', '5b'],
        [2, 13.0, 0.48, 'F', '8b'], [3, 13.0, 0.48, 'B', '6b'], [0, 13.5, 0.48, 'B', '5b'], [2, 13.5, 0.48, 'B', '6b'],
        [3, 13.5, 0.48, 'F', '7b'], [1, 14.0, 0.48, 'B', '6b'], [3, 14.0, 0.48, 'B', '5a'], [0, 14.5, 0.48, 'B', '6b'],
        [2, 14.5, 0.48, 'B', '5a'], [3, 14.5, 0.48, 'F', '8b'], [1, 15.0, 0.48, 'B', '5a'], [3, 15.0, 0.48, 'B', '6a'],
        [0, 15.5, 0.48, 'B', '5a'], [2, 15.5, 0.48, 'B', '6a'], [3, 15.5, 0.48, 'B', '7b'], [1, 16.0, 0.48, 'B', '6a'],
        [2, 16.0, 0.48, 'B', '7b'], [3, 16.0, 0.48, 'B', '8b'], [0, 16.5, 0.48, 'B', '6a'], [1, 16.5, 0.48, 'B', '7b'],
        [2, 16.5, 0.48, 'B', '8b'], [0, 17.0, 0.48, 'B', '7b'], [1, 17.0, 0.48, 'B', '8b'], [0, 17.5, 0.48, 'B', '8b'],
        [3, 17.5, 0.48, 'B', '7a'], [2, 18.0, 0.48, 'B', '7a'], [3, 18.0, 0.48, 'B', '8a'], [1, 18.5, 0.48, 'B', '7a'],
        [2, 18.5, 0.48, 'B', '8a'], [0, 19.0, 0.48, 'B', '7a'], [1, 19.0, 0.48, 'B', '8a'], [0, 19.5, 0.48, 'B', '8a'],
      ] as [number, number, number, 'F' | 'B' | 'W', string][]
    ).map(([stage, start, width, kind, label]) => ({ stage, start, width, kind, label })),
  },
  zerobubble: {
    name: 'Zero-Bubble Pipeline (ZB-H1/H2: Split B & W)',
    paper: 'Qi et al., ICLR 2024',
    bubble: '3.0/27.0 = 11.1% at m=8 (<3% at m=32; ZB-V → ~0%)',
    actMem: 'O(p) (ZB-H1) to ~1.5× O(p) (ZB-H2)',
    summary:
      'Splits each backward pass into B (input gradient ∂L/∂X needed immediately by the previous stage) and W (weight gradient ∂L/∂W with NO upstream dependency). Every stage runs F, B, and W contiguously—filling all drain gaps with W!',
    totalSlots: 27,
    blocks: (
      [
        [0, 0, 1, 'F', 'F1'], [0, 1, 1, 'F', 'F2'], [1, 1, 1, 'F', 'F1'], [0, 2, 1, 'F', 'F3'],
        [1, 2, 1, 'F', 'F2'], [2, 2, 1, 'F', 'F1'], [0, 3, 1, 'F', 'F4'], [1, 3, 1, 'F', 'F3'],
        [2, 3, 1, 'F', 'F2'], [3, 3, 1, 'F', 'F1'], [0, 4, 1, 'F', 'F5'], [1, 4, 1, 'F', 'F4'],
        [2, 4, 1, 'F', 'F3'], [3, 4, 1, 'B', 'B1'], [0, 5, 1, 'F', 'F6'], [1, 5, 1, 'F', 'F5'],
        [2, 5, 1, 'B', 'B1'], [3, 5, 1, 'F', 'F2'], [0, 6, 1, 'F', 'F7'], [1, 6, 1, 'B', 'B1'],
        [2, 6, 1, 'F', 'F4'], [3, 6, 1, 'B', 'B2'], [0, 7, 1, 'B', 'B1'], [1, 7, 1, 'F', 'F6'],
        [2, 7, 1, 'B', 'B2'], [3, 7, 1, 'F', 'F3'], [0, 8, 1, 'F', 'F8'], [1, 8, 1, 'B', 'B2'],
        [2, 8, 1, 'F', 'F5'], [3, 8, 1, 'B', 'B3'], [0, 9, 1, 'B', 'B2'], [1, 9, 1, 'F', 'F7'],
        [2, 9, 1, 'B', 'B3'], [3, 9, 1, 'F', 'F4'], [0, 10, 1, 'W', 'W1'], [1, 10, 1, 'B', 'B3'],
        [2, 10, 1, 'F', 'F6'], [3, 10, 1, 'B', 'B4'], [0, 11, 1, 'B', 'B3'], [1, 11, 1, 'F', 'F8'],
        [2, 11, 1, 'B', 'B4'], [3, 11, 1, 'F', 'F5'], [0, 12, 1, 'W', 'W2'], [1, 12, 1, 'B', 'B4'],
        [2, 12, 1, 'F', 'F7'], [3, 12, 1, 'B', 'B5'], [0, 13, 1, 'B', 'B4'], [1, 13, 1, 'W', 'W1'],
        [2, 13, 1, 'B', 'B5'], [3, 13, 1, 'F', 'F6'], [0, 14, 1, 'W', 'W3'], [1, 14, 1, 'B', 'B5'],
        [2, 14, 1, 'F', 'F8'], [3, 14, 1, 'B', 'B6'], [0, 15, 1, 'B', 'B5'], [1, 15, 1, 'W', 'W2'],
        [2, 15, 1, 'B', 'B6'], [3, 15, 1, 'F', 'F7'], [0, 16, 1, 'W', 'W4'], [1, 16, 1, 'B', 'B6'],
        [2, 16, 1, 'W', 'W1'], [3, 16, 1, 'B', 'B7'], [0, 17, 1, 'B', 'B6'], [1, 17, 1, 'W', 'W3'],
        [2, 17, 1, 'B', 'B7'], [3, 17, 1, 'F', 'F8'], [0, 18, 1, 'W', 'W5'], [1, 18, 1, 'B', 'B7'],
        [2, 18, 1, 'W', 'W2'], [3, 18, 1, 'B', 'B8'], [0, 19, 1, 'B', 'B7'], [1, 19, 1, 'W', 'W4'],
        [2, 19, 1, 'B', 'B8'], [3, 19, 1, 'W', 'W1'], [0, 20, 1, 'W', 'W6'], [1, 20, 1, 'B', 'B8'],
        [2, 20, 1, 'W', 'W3'], [3, 20, 1, 'W', 'W2'], [0, 21, 1, 'B', 'B8'], [1, 21, 1, 'W', 'W5'],
        [2, 21, 1, 'W', 'W4'], [3, 21, 1, 'W', 'W3'], [0, 22, 1, 'W', 'W7'], [1, 22, 1, 'W', 'W6'],
        [2, 22, 1, 'W', 'W5'], [3, 22, 1, 'W', 'W4'], [0, 23, 1, 'W', 'W8'], [1, 23, 1, 'W', 'W7'],
        [2, 23, 1, 'W', 'W6'], [3, 23, 1, 'W', 'W5'], [1, 24, 1, 'W', 'W8'], [2, 24, 1, 'W', 'W7'],
        [3, 24, 1, 'W', 'W6'], [2, 25, 1, 'W', 'W8'], [3, 25, 1, 'W', 'W7'], [3, 26, 1, 'W', 'W8'],
      ] as [number, number, number, 'F' | 'B' | 'W', string][]
    ).map(([stage, start, width, kind, label]) => ({ stage, start, width, kind, label })),
  },
};

function PipelineScheduleExplorer() {
  const [schedId, setSchedId] = useState<PipeScheduleId>('1f1b');
  const sched = PIPE_SCHEDULES[schedId];
  const chartX = 82;
  const chartW = 716;
  const slotW = chartW / sched.totalSlots;

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <span>Pipeline Parallelism Schedules (p = 4 Stages, m = 8 Micro-Batches)</span>
        </div>
        <div className="prim-controls">
          {(Object.keys(PIPE_SCHEDULES) as PipeScheduleId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${schedId === id ? 'active' : ''}`}
              onClick={() => setSchedId(id)}
            >
              {id === 'gpipe'
                ? 'GPipe'
                : id === '1f1b'
                ? '1F1B'
                : id === 'interleaved'
                ? 'Interleaved 1F1B'
                : 'Zero-Bubble (B+W)'}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 820 182"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
        role="img"
        aria-label={`Pipeline parallelism Gantt chart for ${sched.name}`}
      >
        <rect x="6" y="4" width="808" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="20" y="23" fontSize="10.2" fontWeight="700" fill="var(--text)">
          {sched.name}
        </text>
        <text x="800" y="23" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {sched.paper} · Time →
        </text>

        {[0, 1, 2, 3].map((s) => {
          const y = 34 + s * 31;
          return (
            <g key={s}>
              <text x="20" y={y + 17} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Stage {s}
              </text>
              {/* Idle bubble track */}
              <rect
                x={chartX}
                y={y}
                width={chartW}
                height="24"
                rx="4"
                fill="var(--bg-subtle)"
                stroke="var(--border)"
                strokeDasharray="3 2"
              />
            </g>
          );
        })}

        {sched.blocks.map((b, idx) => {
          const y = 34 + b.stage * 31;
          const x = chartX + b.start * slotW + 1;
          const w = Math.max(10, b.width * slotW - 2);
          const fill =
            b.kind === 'F'
              ? 'var(--accent-soft)'
              : b.kind === 'B'
              ? 'var(--purple-soft)'
              : 'var(--ok-soft)';
          const stroke =
            b.kind === 'F'
              ? 'var(--accent)'
              : b.kind === 'B'
              ? 'var(--purple)'
              : 'var(--ok)';
          return (
            <g key={`${schedId}-${idx}`}>
              <rect x={x} y={y + 1} width={w} height="22" rx="3" fill={fill} stroke={stroke} strokeWidth="1.2" />
              {w >= 13 && (
                <text
                  x={x + w / 2}
                  y={y + 15}
                  textAnchor="middle"
                  fontSize={w < 19 ? '6.8' : '7.8'}
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={stroke}
                >
                  {b.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(20, 168)">
          <rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="14" y="1" fontSize="8.8" fill="var(--text-secondary)">
            F = Forward
          </text>
          <rect x="92" y="-8" width="10" height="10" rx="2" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x="106" y="1" fontSize="8.8" fill="var(--text-secondary)">
            B = Backward (or ∂L/∂X in ZB)
          </text>
          <rect x="278" y="-8" width="10" height="10" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="292" y="1" fontSize="8.8" fill="var(--text-secondary)">
            W = Deferred Weight Grad (∂L/∂W)
          </text>
          <rect x="488" y="-8" width="10" height="10" rx="2" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="2 1" />
          <text x="502" y="1" fontSize="8.8" fill="var(--text-muted)">
            Empty = Idle Pipeline Bubble
          </text>
        </g>
      </svg>

      <div className="state-step-summary" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.82rem' }}>
          <span>
            <strong>Bubble:</strong> <span className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>{sched.bubble}</span>
          </span>
          <span>
            <strong>Peak Activation RAM:</strong> <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>{sched.actMem}</span>
          </span>
        </div>
        <div style={{ fontSize: '0.84rem' }}>{sched.summary}</div>
      </div>
    </div>
  );
}

function RingAttentionSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ring Attention passing KV blocks around a 4-GPU ring overlapped with FlashAttention compute, plus zig-zag causal load balancing"
    >
      {/* Left: Ring Attention Overlap */}
      <rect x="8" y="6" width="490" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="24" y="27" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Ring Attention (CP = 4 GPUs · 1M Tokens → 250K / GPU)
      </text>
      <text x="24" y="42" fontSize="9" fill="var(--text-muted)">
        Each GPU holds Q_i locally; passes (K, V) blocks clockwise while computing FlashAttention!
      </text>

      {[0, 1, 2, 3].map((i) => {
        const x = 24 + i * 116;
        return (
          <g key={`cp-${i}`}>
            <rect x={x} y="56" width="96" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={x + 48} y="73" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              GPU {i}
            </text>
            <rect x={x + 8} y="80" width="80" height="18" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
            <text x={x + 48} y="92" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              Fixed Q_{i}
            </text>
            <rect x={x + 8} y="103" width="80" height="18" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
            <text x={x + 48} y="115" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              Stream KV_{(i + 3) % 4}
            </text>
            {i < 3 && (
              <g>
                <line x1={x + 96} y1="112" x2={x + 114} y2="112" stroke="var(--teal)" strokeWidth="2" />
                <polygon points={`${x + 111},108 ${x + 117},112 ${x + 111},116`} fill="var(--teal)" />
              </g>
            )}
          </g>
        );
      })}
      <path d="M 468 112 L 484 112 L 484 146 L 16 146 L 16 112 L 22 112" fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Overlap bars */}
      <rect x="24" y="156" width="456" height="16" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="252" y="167" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Compute: FlashAttention(Q_i, K_curr, V_curr) + Online Softmax Rescale (Ch 5)
      </text>
      <rect x="24" y="177" width="456" height="16" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="252" y="188" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Async P2P Send/Recv: Ship (K_next, V_next) to GPU (i+1) mod c — 100% Hidden!
      </text>

      {/* Right: Zig-Zag Causal Load Balance */}
      <rect x="510" y="6" width="302" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="524" y="27" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Zig-Zag Causal Load Balancing
      </text>
      <text x="524" y="42" fontSize="8.1" fill="var(--text-muted)">
        Naive split starves GPU 0 (masked); Zig-Zag equalizes!
      </text>

      {[
        { gpu: 'GPU 0', chunks: '[0, 7]', work: '1 + 8 = 9 units', w: 120 },
        { gpu: 'GPU 1', chunks: '[1, 6]', work: '2 + 7 = 9 units', w: 120 },
        { gpu: 'GPU 2', chunks: '[2, 5]', work: '3 + 6 = 9 units', w: 120 },
        { gpu: 'GPU 3', chunks: '[3, 4]', work: '4 + 5 = 9 units', w: 120 },
      ].map((row, idx) => {
        const y = 58 + idx * 32;
        return (
          <g key={row.gpu} transform={`translate(524, ${y})`}>
            <text x="0" y="15" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.gpu}
            </text>
            <text x="48" y="15" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
              {row.chunks}
            </text>
            <rect x="98" y="3" width={row.w} height="17" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="158" y="15" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {row.work}
            </text>
          </g>
        );
      })}
      <text x="524" y="191" fontSize="8.6" fill="var(--text-secondary)">
        Every GPU executes exact same causal attention FLOPs!
      </text>
    </svg>
  );
}

function Llama3FourDBlueprintSvg() {
  const tiers = [
    {
      dim: '1. TP = 8 (Innermost)',
      fabric: 'Intra-Node NVLink + NVSwitch',
      bw: '900 GB/s bidir',
      freq: '4× per Transformer layer',
      tone: 'ok',
      w: 220,
    },
    {
      dim: '2. CP = 16 (128K ctx)',
      fabric: 'Local Pod / ToR (Leaf) Switch',
      bw: '400G RoCEv2 / IB',
      freq: 'AllGather K,V (GQA + packed masks)',
      tone: 'teal',
      w: 390,
    },
    {
      dim: '3. PP = 16 (Depth)',
      fabric: 'Interleaved 1F1B Across Pods',
      bw: 'Tiny [b,s,h] P2P',
      freq: 'Stage boundaries only',
      tone: 'accent',
      w: 560,
    },
    {
      dim: '4. DP = 8 (FSDP/ZeRO)',
      fabric: 'Top-Level Spine Switch Fabric',
      bw: 'Lowest frequency',
      freq: 'Once per global batch (128 at 8K ctx!)',
      tone: 'purple',
      w: 740,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Meta Llama 3 405B 4D parallelism mapping TP=8, CP=16, PP=16, DP=8 onto 16,384 H100 GPUs from NVLink to ToR to Spine switches"
    >
      <rect x="6" y="4" width="808" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="24" y="25" fontSize="11" fontWeight="700" fill="var(--text)">
        Meta Llama 3 405B (16,384 H100s = 2,048 Nodes): TP=8 × CP=16 × PP=16 × DP=8
      </text>
      <text x="796" y="25" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        8 × 16 × 16 × 8 = 16,384 GPUs (38–43% MFU)
      </text>

      {tiers.map((t, idx) => {
        const y = 38 + idx * 42;
        return (
          <g key={t.dim}>
            <rect
              x="24"
              y={y}
              width={t.w}
              height="34"
              rx="7"
              fill={`var(--${t.tone}-soft)`}
              stroke={`var(--${t.tone})`}
              strokeWidth="1.6"
            />
            <text x="36" y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${t.tone})`}>
              {t.dim}
            </text>
            <text x="36" y={y + 28} fontSize="8.6" fill="var(--text-secondary)">
              {t.fabric}
            </text>
            <text x={24 + t.w - 10} y={y + 15} textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.bw}
            </text>
            <text x={24 + t.w - 10} y={y + 28} textAnchor="end" fontSize="8.2" fill="var(--text-muted)">
              {t.freq}
            </text>
          </g>
        );
      })}

      <text x="24" y="210" fontSize="8.9" fill="var(--text-muted)">
        Topology Terms: Top-of-Rack (ToR / Leaf) switch connects servers inside one rack; Spine switches interconnect all racks across the data center.
      </text>
    </svg>
  );
}

function FleetFailuresSvg() {
  const causes = [
    { label: 'GPU / HBM3 / NVLink Hardware', pct: 58.7, note: 'Faulty GPUs, HBM3 ECC errors, hangs', tone: 'danger' },
    { label: 'Host, NIC, Cables & Other HW', pct: 19.3, note: 'CPUs, SSDs, optical transceivers', tone: 'warn' },
    { label: 'Software, NCCL & Stragglers', pct: 22.0, note: 'NCCL timeouts, host OS, job bugs', tone: 'accent' },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Published Meta Llama 3 405B 54-day reliability breakdown showing 419 unexpected interruptions with 78 percent hardware faults and exponential synchronous cluster failure probability"
    >
      {/* Left: Exponential Survival Cliff */}
      <rect x="8" y="6" width="380" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="24" y="27" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Synchronous Failure Math: P(Fail/Day) = 1 − (1−p)ᴺ
      </text>
      <text x="24" y="42" fontSize="8.6" fill="var(--text-muted)">
        Illustrative p = 2×10⁻⁴/GPU/d (99.98% uptime): 1 bad GPU stalls ALL N!
      </text>

      {[
        { n: '8 GPUs (1 node)', p: '0.16% / day', w: 6, tone: 'ok' },
        { n: '512 GPUs (64 nodes)', p: '9.7% / day', w: 32, tone: 'teal' },
        { n: '4,096 GPUs', p: '55.9% / day', w: 155, tone: 'warn' },
        { n: '16,384 GPUs', p: '96.2% / day!', w: 268, tone: 'danger' },
      ].map((r, i) => {
        const y = 60 + i * 33;
        return (
          <g key={r.n}>
            <text x="24" y={y + 11} fontSize="9.4" fontWeight="650" fill="var(--text)">
              {r.n}
            </text>
            <text x="372" y={y + 11} textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${r.tone})`}>
              {r.p}
            </text>
            <rect x="24" y={y + 15} width="348" height="10" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="24" y={y + 15} width={r.w} height="10" rx="3" fill={`var(--${r.tone})`} />
          </g>
        );
      })}
      <text x="24" y="201" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Toy p=2×10⁻⁴ → MTBF ≈ 7.3h (Llama 3 actual: ~4.7×10⁻⁴ → 3.1h)
      </text>

      {/* Right: Llama 3 405B 54-Day Real Telemetry */}
      <rect x="402" y="6" width="410" height="208" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="418" y="27" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Llama 3 405B Production Telemetry (Dubey et al., 2024)
      </text>
      <text x="418" y="42" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        419 unexpected interruptions in 54 days → ~1 every 3.1 hrs!
      </text>

      {causes.map((c, idx) => {
        const y = 62 + idx * 42;
        return (
          <g key={c.label}>
            <text x="418" y={y + 11} fontSize="9.6" fontWeight="700" fill="var(--text)">
              {c.label}
            </text>
            <text x="796" y={y + 11} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
              {c.pct.toFixed(1)}%
            </text>
            <rect x="418" y={y + 16} width="378" height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect x="418" y={y + 16} width={(c.pct / 100) * 378} height="12" rx="3" fill={`var(--${c.tone})`} />
            <text x="418" y={y + 37} fontSize="8.3" fill="var(--text-muted)">
              {c.note}
            </text>
          </g>
        );
      })}

      <text x="418" y="201" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        78% HW-attributed · &gt;90% effective train time via auto-recovery
      </text>
    </svg>
  );
}

function AsyncCheckpointSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of synchronous disk checkpointing stalling all GPUs for minutes versus two-stage asynchronous HBM to host RAM checkpointing with 2 second GPU pause"
    >
      <rect x="6" y="4" width="808" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* Sync Checkpointing */}
      <text x="24" y="26" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Synchronous Disk Checkpointing — 16,384 GPUs Sit Idle While Writing 6.5 TB to Storage
      </text>
      <rect x="24" y="36" width="170" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="109" y="53" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Train Steps 1…100
      </text>
      <rect x="198" y="36" width="380" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="388" y="53" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        ALL 16,384 GPUs STALLED (5–15 min Remote Storage Flush!)
      </text>
      <rect x="582" y="36" width="214" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="689" y="53" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Train Steps 101…200
      </text>

      {/* Async Two-Stage Checkpointing */}
      <text x="24" y="92" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Two-Stage Async Checkpointing (PyTorch DCP / CheckFreq, FAST 2021) — ~1–3s GPU Pause!
      </text>
      <text x="24" y="120" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GPU Stream
      </text>
      <rect x="96" y="103" width="146" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="169" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Train 1…100
      </text>
      <rect x="246" y="103" width="44" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="268" y="119" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1.5s
      </text>
      <rect x="294" y="103" width="502" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="545" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Immediately Resumes Training (Steps 101…250) — Zero Storage Wait!
      </text>

      <text x="24" y="156" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Host CPU
      </text>
      <rect x="246" y="139" width="44" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="268" y="154" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        PCIe
      </text>
      <rect x="294" y="139" width="320" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="454" y="154" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Background CPU Thread: Host RAM → Local NVMe / Object Storage
      </text>
      <text x="626" y="154" fontSize="8.6" fontWeight="650" fill="var(--text-secondary)">
        + Peer RDMA fast recovery!
      </text>

      <text x="24" y="184" fontSize="8.9" fill="var(--text-muted)">
        Stage 1 snapshots HBM3 → pinned CPU RAM at 64 GB/s PCIe Gen5 (~1.5s for 80 GB). Stage 2 streams asynchronously to durable storage in background.
      </text>
    </svg>
  );
}

export const tensorPipelineContextParallelismTopic: Topic = {
  id: 'tensor-pipeline-context-parallelism',
  number: '7.2',
  title: 'Tensor, Pipeline, Sequence & Context Parallelism + Elastic Fault Tolerance',
  summary:
    'Splitting individual Transformer matrices (Megatron-LM TP + Sequence Parallelism), depthwise pipeline schedules (GPipe → 1F1B → Interleaved → Zero-Bubble), interactive 3D/4D memory planner, million-token Ring Attention, the 16,384-GPU Llama 3 405B 4D blueprint, and fleet-scale fault tolerance.',
  status: 'ready',
  sections: [
    {
      id: 'tensor-sequence-pipeline-internals',
      number: '7.2.1',
      title: 'Tensor, Sequence & Pipeline Parallelism Internals',
      depth: 'internals',
      summary:
        'How Megatron-LM partitions GEMMs with only 2 AllReduces/layer, how Sequence Parallelism eliminates replicated activation memory for free, how 1F1B and Zero-Bubble schedules slash pipeline memory and idle time, plus an interactive H100 3D/4D planner.',
      prerequisites: [
        'Topic 7.1 (NVLink vs. IB cliff, AllReduce = ReduceScatter + AllGather, ZeRO-1/2/3 & FSDP)',
        'ML Ch 4–5 (Transformer MLP, Multi-Head/GQA Attention, RMSNorm, FlashAttention)',
      ],
      terms: [
        'Tensor Parallelism (TP)',
        'Column-Parallel / Row-Parallel GEMM',
        'Sequence Parallelism (SP)',
        'Pipeline Parallelism (PP)',
        'Micro-Batch',
        'Pipeline Bubble',
        'GPipe',
        '1F1B',
        'Interleaved 1F1B',
        'Zero-Bubble Pipeline (ZB-H1/H2)',
      ],
      slides: [
        {
          id: 'ml-dist-megatron-tp',
          title: 'Megatron-LM Tensor Parallelism (TP): Splitting Matrices Inside a Layer',
          subtitle: 'Column-Parallel SwiGLU & GQA paired with Row-Parallel outputs for just 2 activation AllReduces per layer',
          tag: 'Internals',
          fragments: 2,
          takeaway:
            'Megatron-LM splits SwiGLU (W_gate, W_up → SiLU⊙ → W_down) and GQA (TP ≤ n_kv_heads) so nonlinearities need 0 comm—confining TP ≤ 8 on HGX/DGX 8-GPU NVLink nodes (while GB200 NVL72 / TPU ICI still cap TP around ~8 due to GQA & arithmetic intensity).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MegatronTpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">SwiGLU Column-First, Row-Second + 18·b·S·h Act Budget</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Splitting <MathFormula tex="W_{\text{gate}}, W_{\text{up}}" /> by <strong>columns</strong> keeps{' '}
                      <MathFormula tex="\text{SiLU}(XW_g)\odot(XW_u)" /> local (<strong>0 comm</strong>), then row-split{' '}
                      <MathFormula tex="W_{\text{down}}" /> needs <strong>1 AllReduce</strong>. GQA requires{' '}
                      <code>TP ≤ n_kv_heads</code>. With FlashAttention, saved layer activations total{' '}
                      <span className="mono">≈ 18·b·S·h</span> B (QKV/Attn projections, SwiGLU gate+up intermediates, norms/residuals)—all sharded <code>÷t</code> by TP+SP!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Scope: HGX/DGX TP ≤ 8 vs. NVL72 / TPU ICI Domains
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      TP runs <strong>4 blocking AllReduces/layer</strong> (320+/step on 70B). On 8-GPU{' '}
                      <strong>HGX/DGX H100</strong> boxes, keep <code>TP ≤ 8</code> inside 900 GB/s NVLink. Even on{' '}
                      <strong>Blackwell GB200 NVL72</strong> (72-GPU 1,800 GB/s NVLink) or <strong>TPU ICI</strong>{' '}
                      meshes, TP still typically caps at <code>~8</code> due to GQA <code>n_kv_heads</code> and GEMM
                      arithmetic intensity—spending the extra fast links on CP, EP, or HSDP!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                ZeRO-3/FSDP shards static parameters across data-parallel GPUs, but it never shards the{' '}
                <em>intermediate GEMMs or activations</em> of a single layer. When training 70B–405B models with large
                hidden dimension (<code>h = 8192–16384</code>), a single GPU’s activation memory overflows and micro-batch
                compute becomes too small to hide FSDP AllGathers.
              </p>
              <p>
                <strong>Megatron-LM Tensor Parallelism (Shoeybi et al., 2019)</strong> slices every Transformer layer’s
                weight matrices across <code>t</code> GPUs:
              </p>
              <ul>
                <li>
                  <strong>MLP (or SwiGLU):</strong> Up-projection (and gate projection in SwiGLU) is{' '}
                  <strong>Column-Parallel</strong>; down-projection is <strong>Row-Parallel</strong> followed by 1
                  forward <code>AllReduce</code> (and 1 backward <code>AllReduce</code> in the conjugate path).
                </li>
                <li>
                  <strong>Multi-Head / Grouped-Query Attention:</strong> <code>W_Q, W_K, W_V</code> are split by{' '}
                  <strong>columns</strong> along the head dimension so each GPU computes <code>n_heads / t</code>{' '}
                  independent FlashAttention heads (note: with GQA, <code>TP</code> must divide <code>n_kv_heads</code>,
                  which is why Llama-3-70B and 405B chose <code>n_kv = 8</code> to match <code>TP = 8</code>!). Output
                  projection <code>W_O</code> is <strong>Row-Parallel</strong> followed by 1 <code>AllReduce</code>.
                </li>
              </ul>
              <Callout kind="production" title="Why TP Shards Both Weights AND GEMM Activations">
                Unlike ZeRO-3, TP divides weight memory, optimizer memory, <em>and</em> the massive{' '}
                <code>4h</code> MLP intermediate activations by <code>t</code>—without waiting to AllGather full layer
                weights!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism',
              authors: 'M. Shoeybi, M. Patwary, R. Puri, P. LeGresley, J. Casper, B. Catanzaro',
              venue: 'arXiv:1909.08053',
              year: 2019,
              note: 'Column-parallel + row-parallel Transformer TP requiring only 2 AllReduces per layer.',
            },
          ],
          terms: ['Tensor Parallelism (TP)', 'Column-Parallel GEMM', 'Row-Parallel GEMM'],
        },
        {
          id: 'ml-dist-sequence-parallelism',
          title: 'Sequence Parallelism (SP): Killing Replicated Activation Memory',
          subtitle: 'Split TP’s AllReduce into ReduceScatter + AllGather around RMSNorm & Dropout (Korthikanti et al., MLSys 2023)',
          tag: 'Internals',
          fragments: 2,
          takeaway:
            'Sequence Parallelism replaces TP’s AllReduce with ReduceScatter before RMSNorm/Dropout and AllGather before the next GEMM—slashing non-GEMM activation RAM by t× at zero extra comm cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceParallelismSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Vanilla TP Still Leaks Activation RAM</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      LayerNorm/RMSNorm, Dropout, and Residual Adds operate <strong>independently on every token</strong>,
                      not across matrix columns—so vanilla TP replicates full <code>[b, S, h]</code> tensors on all{' '}
                      <code>t</code> GPUs, wasting gigabytes of HBM at long contexts!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">The Zero-Overhead Collective Decomposition</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because <code>AllReduce = ReduceScatter + AllGather</code>, stopping halfway after Row-Parallel
                      GEMM leaves each GPU with only <code>S / t</code> tokens for Dropout + RMSNorm. Total network
                      bytes stay <strong>mathematically identical</strong>, while activation memory drops{' '}
                      <strong>t×</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Sequence Parallelism (SP)</strong> (Korthikanti et al., MLSys 2023) is always enabled alongside
                Megatron-LM Tensor Parallelism in modern production stacks (Megatron-Core, TorchTitan). Look at the
                elegance of the identity from Section 7.1.1:
              </p>
              <p>
                In vanilla TP, every GPU finishes the Row-Parallel GEMM with a partial activation tensor of shape{' '}
                <code>[b, S, h]</code> and runs <code>AllReduce</code> (= <code>ReduceScatter</code> +{' '}
                <code>AllGather</code>). By inserting the token-wise operations (Dropout, Residual Add, Pre-RMSNorm)
                <em>between</em> <code>ReduceScatter</code> and <code>AllGather</code>—sharding along the sequence axis{' '}
                <code>S</code> so rank <em>i</em> handles tokens <code>[i·S/t, (i+1)·S/t)</code>—we get:
              </p>
              <ul>
                <li>
                  <strong>Zero extra communication bytes</strong> (exact same <code>2((t−1)/t)·bsh</code> per sub-block).
                </li>
                <li>
                  <strong><code>t×</code> reduction</strong> in RMSNorm, Dropout, and residual activation memory AND{' '}
                  <code>t×</code> reduction in RMSNorm/Dropout compute per GPU.
                </li>
                <li>
                  <strong>Bonus overlap:</strong> Async GEMM-collective overlap splits the <code>AllGather</code> into
                  chunks overlapped with Column-Parallel GEMM execution on Hopper GPUs!
                </li>
              </ul>
              <Callout kind="invariant" title="SP vs. Context Parallelism (CP) — Don’t Confuse Them!">
                <strong>Sequence Parallelism (SP)</strong> shards only the <em>non-attention, non-GEMM</em> ops
                (RMSNorm/Dropout) inside the <code>TP ≤ 8</code> NVLink group—attention still gathers the full sequence
                on every TP rank. <strong>Context Parallelism (CP)</strong> (Section 7.2.2) shards <em>attention itself</em>{' '}
                across nodes for 128K–1M+ token sequences!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Reducing Activation Recomputation in Large Transformer Models',
              authors: 'V. Korthikanti, J. Casper, S. Lym, L. McAfee, M. Andersch, M. Shoeybi, B. Catanzaro',
              venue: 'MLSys',
              year: 2023,
              note: 'Introduced Sequence Parallelism + Selective Activation Checkpointing.',
            },
          ],
          terms: ['Sequence Parallelism (SP)', 'Selective Activation Checkpointing'],
        },
        {
          id: 'ml-dist-pipeline-parallelism',
          title: 'Pipeline Parallelism (PP): GPipe → 1F1B → Interleaved → Zero-Bubble',
          subtitle: 'Partitioning layers depthwise across nodes with tiny P2P sends—and eliminating the idle pipeline bubble',
          tag: 'Schedules',
          takeaway:
            '1F1B cuts pipeline activation RAM from O(m) to O(p), Interleaved 1F1B shrinks the bubble v×, and Zero-Bubble PP packs deferred weight gradients (W) into remaining idle slots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PipelineScheduleExplorer />
              <div className="lab-grid-3" style={{ fontSize: '0.81rem' }}>
                <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Core Terms</div>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Split <strong>global batch</strong> into <strong>m micro-batches</strong> streamed through{' '}
                    <strong>p stages</strong> (e.g., 20 layers/stage). Idle fill/drain slots = <strong>pipeline bubble</strong>.
                  </span>
                </div>
                <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Why PP Loves Inter-Node IB</div>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Only tiny activation tensors <span className="mono">[b, S, h]</span> cross stage boundaries via{' '}
                    <strong>Point-to-Point (Send/Recv)</strong>—no cluster-wide collectives!
                  </span>
                </div>
                <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Zero-Bubble &amp; DualPipe (Ch 9)</div>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Backward splits into <strong>B</strong> (<MathFormula tex="\partial L/\partial X" />) &amp;{' '}
                    <strong>W</strong> (<MathFormula tex="\partial L/\partial W" />) to fill bubbles. DeepSeek-V3{' '}
                    <strong>DualPipe</strong> (Ch 9) runs bidirectional pipelines to overlap MoE All-to-All!
                  </span>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Pipeline Parallelism (PP)</strong> slices an <em>L</em>-layer Transformer vertically across{' '}
                <em>p</em> stages (each stage holds <code>L / p</code> layers). Because only one activation tensor passes
                from Stage <em>s</em> to Stage <em>s+1</em> (and one gradient tensor back), PP sends far fewer bytes than
                DP or TP—making it ideal across slower inter-node InfiniBand links.
              </p>
              <p>
                <strong>The Evolution of Pipeline Schedules:</strong>
              </p>
              <ul>
                <li>
                  <strong>GPipe (Huang et al., NeurIPS 2019):</strong> Splits the global batch into <em>m</em>{' '}
                  micro-batches and pipelines all <em>m</em> forwards then all <em>m</em> backwards. Bubble fraction is{' '}
                  <code>(p − 1) / (m + p − 1)</code> (so choose <code>m ≥ 4p</code> to keep bubbles &lt;20%). Flaw:
                  Stage 0 must buffer activations for <strong>all <code>m</code> micro-batches</strong> in flight!
                </li>
                <li>
                  <strong>1F1B (Narayanan et al., SC 2021):</strong> Begins backward passes as soon as micro-batch 1
                  exits the final stage, strictly alternating 1 Forward and 1 Backward. Same bubble fraction, but Stage
                  0 holds at most <strong><code>p</code> micro-batches</strong> (independent of <code>m</code>!).
                </li>
                <li>
                  <strong>Interleaved 1F1B (Narayanan et al., SC 2021):</strong> Assigns <em>v</em> smaller virtual
                  layer chunks per GPU. Cuts bubble by <code>v×</code> to <code>(p−1)/(v·m + p − 1)</code>, at the cost
                  of <code>v×</code> more P2P transfers.
                </li>
                <li>
                  <strong>Zero-Bubble PP (Qi et al., ICLR 2024 — ZB-H1 / ZB-H2):</strong> Exploits the fact that each
                  linear layer’s backward pass consists of two separate GEMMs: <code>B</code> (activation gradient{' '}
                  <code>dX = dY · Wᵀ</code>, strictly needed by the previous pipeline stage) and <code>W</code> (weight
                  gradient <code>dW = Xᵀ · dY</code>, needed only before the final AdamW step!). Scheduling <code>W</code>{' '}
                  into idle pipeline gaps drives bubble fraction near <strong>0%</strong>!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism',
              authors: 'Y. Huang, Y. Cheng, A. Bapna, O. Firat, D. Chen, et al.',
              venue: 'NeurIPS',
              year: 2019,
            },
            {
              label: 'Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM',
              authors: 'D. Narayanan, M. Shoeybi, J. Casper, P. LeGresley, M. Patwary, et al.',
              venue: 'SC (Supercomputing)',
              year: 2021,
              note: '1F1B, Interleaved 1F1B, and 3D parallelism scaling to 3,072 GPUs.',
            },
            {
              label: 'Zero Bubble Pipeline Parallelism',
              authors: 'P. Qi, X. Wan, G. Huang, M. Lin',
              venue: 'ICLR',
              year: 2024,
              note: 'Decouples B (input grad) and W (weight grad) to fill pipeline bubbles.',
            },
          ],
          terms: ['Pipeline Parallelism (PP)', 'GPipe', '1F1B', 'Interleaved 1F1B', 'Zero-Bubble Pipeline'],
        },
        {
          id: 'ml-dist-parallelism-lab',
          title: 'Interactive Lab: 3D/4D Memory & Communication Planner',
          subtitle: 'Explore H100 80 GiB VRAM budgets, collective volumes, pipeline bubbles, and NVLink vs. IB fit',
          tag: 'Interactive Lab',
          takeaway:
            'Choosing a distributed strategy is a constrained optimization across 80 GiB HBM capacity, the 9–18× NVLink/IB cliff, activation checkpointing, and pipeline bubble overhead.',
          visual: <ParallelismMemoryLab />,
          notes: (
            <>
              <p>
                Run these four Staff-level experiments in the planner above to build permanent intuition:
              </p>
              <ol>
                <li>
                  <strong>Why 8 GPUs Cannot Train 70B (Even With 3D!):</strong> Select <code>70B</code> +{' '}
                  <code>8 GPUs</code>. Notice that <em>every</em> strategy OOMs—even <code>3D</code> (<code>130.4 GiB</code>{' '}
                  static/GPU)—because total cluster HBM is only <code>8 × 80 = 640 GiB</code> while 70B static state alone
                  is <code>1,043 GiB</code>!
                </li>
                <li>
                  <strong>Why ZeRO-3 Still Needs Activation Checkpointing:</strong> Select <code>70B</code> +{' '}
                  <code>64 GPUs</code> + <code>ZeRO-3 / FSDP</code>. With Checkpointing <strong>Off</strong>, static
                  state + unsharded layer/prefetch buffers is <code>21.2 GiB</code>—yet activations explode to{' '}
                  <code>180.0 GiB</code> (<code>201.2 GiB</code> OOM!). Toggle Checkpointing <strong>On</strong> and it
                  drops to <code>43.4 GiB</code> (FITS)—while the Fabric panel warns about flat ZeRO-3 AllGathers crossing
                  8 nodes of IB!
                </li>
                <li>
                  <strong>Watch 3D Parallelism Rescue 405B on 512 GPUs:</strong> Select <code>405B</code> +{' '}
                  <code>512 GPUs</code> + Checkpointing <strong>On</strong>. Compare <code>ZeRO-3 / FSDP</code> (still
                  OOM at <code>97.3 GiB</code> due to <code>~18 GiB</code> unsharded layer/prefetch buffers + unsharded
                  activations!) against <code>3D (DP×TP×PP)</code> (<code>TP=8, PP=16, DP=4</code>): TP+SP cuts
                  activations 8×, dropping VRAM to <code>29.1 GiB</code> with <code>1,764 GiB</code> TP traffic safely
                  inside NVLink and only <code>72.8 GiB</code> PP/DP over IB!
                </li>
                <li>
                  <strong>Check the Pipeline Bubble Trade-off:</strong> Under <code>405B + 512 GPUs + 3D</code>, note
                  how <code>PP=16</code> creates a <code>19.0%</code> 1F1B bubble at <code>m=64</code> micro-batches—which
                  is exactly why Llama 3 405B uses Interleaved 1F1B (<code>v=4</code> → ~4.8% bubble) and larger global
                  batches!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ml-dist-internals-check',
          title: 'Retrieval Check: Debugging a 3D Parallelism MFU Collapse',
          subtitle: 'Predict → Observe → Explain on a 70B run across 4× 8-GPU H100 nodes',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Training Llama-3-70B on 32× H100s (4 nodes × 8 GPUs; 900 GB/s intra-node NVLink, 50 GB/s inter-node IB). A cluster config uses TP=16, PP=2, DP=1 with activation checkpointing ON. Peak VRAM is a comfortable 44 GiB/GPU, yet Model FLOPs Utilization (MFU) collapses to 11%."
              prompt="What is the primary root cause of the 11% MFU, and how should you reconfigure the 32 GPUs?"
              options={[
                {
                  id: 'a',
                  label: 'PP=2 causes a 50% pipeline bubble; switch to TP=32, PP=1, DP=1 to remove all stage boundaries',
                  detail: 'Higher TP removes all inter-stage P2P transfers.',
                },
                {
                  id: 'b',
                  label: 'Activation checkpointing slows backward compute 8×; disable checkpointing while keeping TP=16',
                  detail: 'Recomputation accounts for 89% of step time.',
                },
                {
                  id: 'c',
                  label: 'DP=1 disables AdamW optimizer sharding; switch to pure DDP across all 32 GPUs for full speed',
                  detail: 'DDP eliminates both TP and PP communication overhead.',
                },
                {
                  id: 'd',
                  label: 'TP=16 crosses nodes, forcing 4×80=320 AllReduces over 50 GB/s IB; switch to TP=8, PP=4, DP=1',
                  detail: 'Keeping TP=8 confines all 320+ per-step layer AllReduces inside 900 GB/s NVLink; PP/DP cross IB cleanly.',
                },
              ]}
              correctId="d"
              explanation="Each 80-layer 70B step executes 4 × 80 = 320 blocking Tensor-Parallel AllReduces on the critical compute path. Setting TP=16 forces every one of those 320 collectives across the 9×–18× slower inter-node InfiniBand link, collapsing MFU to 11%! Reconfiguring to TP=8 keeps all TP collectives strictly inside 900 GB/s NVLink nodes while using PP=4 (tiny P2P sends) or PP=2 × DP=2 across nodes."
            />
          ),
          notes: (
            <>
              <p>
                Notice why every other choice fails:
              </p>
              <ul>
                <li>
                  <strong>A fails:</strong> Setting <code>TP=32</code> makes the inter-node TP disaster even worse (4
                  nodes inside every layer’s AllReduce!), and <code>PP=2</code> with <code>m=32</code> micro-batches
                  only has a <code>1/33 = 3%</code> bubble, not 50%.
                </li>
                <li>
                  <strong>B fails:</strong> Activation checkpointing adds only ~1 extra forward pass (~33% compute
                  overhead, not 8×), never dropping MFU from 40% to 11%.
                </li>
                <li>
                  <strong>C fails:</strong> 70B static state is <code>1,043 GiB</code>—pure DDP instantly OOMs on 80 GiB
                  GPUs!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'context-4d-llama3-fault-tolerance',
      number: '7.2.2',
      title: 'Context Parallelism, 4D 16K-GPU Topology & Fleet Fault Tolerance',
      depth: 'sota',
      summary:
        'Scaling to 1M-token contexts via Ring Attention & Zig-Zag load balancing, mapping 4D parallelism onto 16,384 GPUs (Meta Llama 3 405B), real fleet failure telemetry (419 interruptions in 54 days), and asynchronous checkpointing + elastic recovery.',
      prerequisites: [
        'Section 7.2.1 (TP, SP, PP, 1F1B, NVLink vs. IB cliff)',
        'ML Ch 5 (FlashAttention online softmax tiling)',
      ],
      terms: [
        'Context Parallelism (CP)',
        'Ring Attention',
        'Zig-Zag Causal Load Balancing',
        '4D Parallelism',
        'Top-of-Rack (ToR) / Spine Switch',
        'Mean Time Between Failures (MTBF)',
        'Asynchronous Checkpointing',
        'Elastic Recovery',
        'Silent Data Corruption (SDC)',
      ],
      slides: [
        {
          id: 'ml-dist-context-ring-attention',
          title: 'Context Parallelism (CP) & Ring Attention for 1M-Token Sequences',
          subtitle: 'Sharding attention itself across GPUs and overlapping KV ring-passes with FlashAttention compute',
          tag: 'State of the Art',
          fragments: 2,
          takeaway:
            'Ring Attention partitions million-token sequences across CP GPUs, hiding P2P KV transfers behind FlashAttention online-softmax compute and using zig-zag chunking to balance causal masks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RingAttentionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Overlap Succeeds + Zig-Zag Causal Balance</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Attention FLOPs grow quadratically (<MathFormula tex="O((S/c)^2 d)" />) while{' '}
                      <MathFormula tex="(K,V)" /> ring transfer grows linearly (<MathFormula tex="O((S/c) d)" />)—hiding
                      network time once <MathFormula tex="S/c \ge 4\text{K}" />. Pairing chunks{' '}
                      <code>[i, 2c−1−i]</code> (<strong>Zig-Zag</strong>) gives every rank identical causal FLOPs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">4 Context Parallelism Variants Compared</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Ring Attention:</strong> P2P KV ring; scales past <code>n_kv_heads</code>.{' '}
                      <strong>Ulysses:</strong> <code>All-to-All</code> seq→head switch (low latency, capped at{' '}
                      <code>c ≤ n_kv_heads</code>). <strong>AllGather-CP (Llama 3):</strong> Gathers small GQA K,V;
                      trivial packed document masks. <strong>Hybrid USP:</strong> Ulysses intra-node × Ring inter-node!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Remember from Section 7.2.1 that <strong>Sequence Parallelism (SP)</strong> still gathers the entire
                sequence before Attention. When extending context lengths to <strong>128K–1,000,000 tokens</strong>,
                even FlashAttention on one TP=8 node hits two walls: (1) KV activations across all layers exceed 80 GiB
                HBM, and (2) quadratic attention FLOPs stall the pipeline.
              </p>
              <p>
                <strong>Context Parallelism (CP)</strong> shards <em>every</em> tensor—including{' '}
                <code>Q, K, V</code> inside Attention—across <code>c</code> GPUs, with four production designs:
              </p>
              <ul>
                <li>
                  <strong>Ring Attention (Liu et al., ICLR 2024):</strong> Each GPU <em>i</em> keeps{' '}
                  <code>Q_i</code> local and circulates <code>(K, V)</code> blocks clockwise, updating FlashAttention
                  via online softmax rescaling while overlapping the next P2P send. Scales to arbitrary{' '}
                  <code>c</code> beyond head counts.
                </li>
                <li>
                  <strong>DeepSpeed Ulysses:</strong> Uses <code>All-to-All</code> to transpose sequence-sharded{' '}
                  <code>[S/c, h]</code> to head-sharded <code>[S, h/c]</code> before standard FlashAttention (lower
                  latency and single-step comm, but requires <code>c ≤ n_kv_heads</code>).
                </li>
                <li>
                  <strong>AllGather-based CP (Meta Llama 3 405B, Sec 3.3.1):</strong> When GQA has{' '}
                  <code>n_kv_heads = 8</code> vs. <code>n_q_heads = 128</code>, <code>(K, V)</code> is already
                  8×–16× smaller than <code>Q</code>—so running <code>AllGather(K, V)</code> in forward (and{' '}
                  <code>ReduceScatter(dK, dV)</code> in backward) handles packed multi-document causal masks cleanly!
                </li>
                <li>
                  <strong>Hybrid USP (Unified Sequence Parallelism):</strong> Combines Ulysses inside fast NVLink/NVL72
                  domains with Ring Attention across nodes!
                </li>
              </ul>
              <Callout kind="production" title="Llama 3 405B 128K Context Stage Used AllGather-CP (CP = 16)">
                Per Dubey et al. (2024, Sec 3.3.1), Meta Llama 3 405B used <strong>AllGather-based Context Parallelism</strong>{' '}
                (NOT Ring Attention) during its 128K long-context stage (<code>CP = 16</code>, 8K tokens/GPU) because
                GQA keeps K,V tiny and AllGather supports arbitrary packed document-level causal masks without complex
                ring-block mask scheduling!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Ring Attention with Blockwise Transformers for Near-Infinite Context',
              authors: 'H. Liu, M. Zaharia, P. Abbeel',
              venue: 'ICLR',
              year: 2024,
              note: 'Blockwise online-softmax Ring Attention overlapping KV ring transfers with FlashAttention.',
            },
          ],
          terms: ['Context Parallelism (CP)', 'Ring Attention', 'Zig-Zag Causal Load Balancing', 'DeepSpeed Ulysses'],
        },
        {
          id: 'ml-dist-4d-llama3-blueprint',
          title: '4D Parallelism on 16,384 GPUs: Meta Llama 3 405B Blueprint',
          subtitle: 'Mapping TP=8 × CP=16 × PP=16 × DP=8 onto NVLink, Top-of-Rack, and Spine switches (Dubey et al., 2024)',
          tag: 'Production Blueprint',
          fragments: 2,
          takeaway:
            '4D parallelism orders communication axes from innermost to outermost—TP inside NVLink, CP & PP within local pods, and DP across the top-level spine—achieving 38–43% MFU on 16,384 H100s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Llama3FourDBlueprintSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Why This Exact Ordering (TP → CP → PP → DP)?</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Order parallelism dimensions strictly by <strong>communication frequency &amp; latency sensitivity</strong>:
                      TP talks 4×/layer (must use 900 GB/s NVLink), CP runs AllGather on small GQA K,V within a pod, PP
                      sends tiny stage-boundary tensors, and DP (FSDP) syncs once per global batch across Spine switches!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Real Engineering Tweaks in Llama 3 405B</div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>1. Depth-Balanced PP:</strong> Stage 0 holds embeddings and Stage 15 holds the 128K-vocab
                      output head + loss—so Meta placed <em>fewer</em> Transformer layers on Stages 0 and 15 to eliminate
                      stage stragglers! <strong>2. 8K → 128K transition:</strong> Pretraining used{' '}
                      <code>CP=1, DP=128</code>; 128K stage flipped to <code>CP=16, DP=8</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Training <strong>Llama 3 405B</strong> on 15.6 trillion tokens required{' '}
                <strong>16,384 NVIDIA H100 80 GB GPUs</strong> (2,048 eight-GPU servers) running in lockstep. Let’s
                define the physical data-center network tiers plainly (no networking prerequisite needed):
              </p>
              <ul>
                <li>
                  <strong>Node (8 GPUs):</strong> One server box with 900 GB/s bidirectional NVLink via NVSwitch.
                </li>
                <li>
                  <strong>Top-of-Rack (ToR) / Leaf Switch:</strong> A high-radix 400G switch sitting at the top of a
                  server rack (connecting e.g. 24–32 servers directly with 1-hop latency and zero oversubscription).
                </li>
                <li>
                  <strong>Spine Switch Tier:</strong> Top-level switches interconnecting all Leaf/ToR racks across the
                  cluster (multi-hop optical fabric—where global traffic congestion hurts most).
                </li>
              </ul>
              <p>
                <strong>How Meta Mapped 4D Parallelism (<code>8 × 16 × 16 × 8 = 16,384</code>):</strong>
              </p>
              <ul>
                <li>
                  <code>TP = 8</code> stays 100% inside each 8-GPU NVSwitch box (matches <code>n_kv = 8</code> GQA heads!).
                </li>
                <li>
                  <code>CP = 16</code> (during 128K long-context training; <code>CP = 1</code> during 8K pretraining)
                  uses <strong>AllGather-based CP</strong> (gathering small GQA K,V tensors across local Leaf/Pod switches
                  to handle packed document-level causal masks cleanly) while avoiding spine congestion.
                </li>
                <li>
                  <code>PP = 16</code> uses depth-first Interleaved 1F1B across 126 layers (with fewer layers on first
                  and last stages to balance embedding/unembedding compute!).
                </li>
                <li>
                  <code>DP = 8</code> (or <code>DP = 128</code> at 8K context) runs FSDP-style sharding across the
                  outermost Spine fabric, overlapping gradient <code>ReduceScatter</code> and weight{' '}
                  <code>AllGather</code> with micro-batch pipeline steps.
                </li>
              </ul>
              <Callout kind="production" title="Sustained 38–43% MFU at 16,384-GPU Scale">
                Achieving <strong>~400 TFLOPS BF16 per GPU</strong> (~38–43% of H100’s 989 TFLOPS peak) across 16,384
                GPUs simultaneously requires every single one of these four dimensions to align with physical switch
                boundaries!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'A. Dubey et al. (Meta Llama Team)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Section 3.3 details 4D parallelism (TP=8, CP=16, PP=16, DP=8), 38–43% MFU, and 16,384-GPU cluster reliability.',
            },
          ],
          terms: ['4D Parallelism', 'Top-of-Rack (ToR) Switch', 'Spine Switch', 'Depth-Balanced Pipeline'],
        },
        {
          id: 'ml-dist-parallelism-matrix',
          title: '4D/5D Parallelism Reference Matrix: Choosing Every Axis',
          subtitle: 'One-glance lookup across sharded state, collectives, traffic frequency, fabric fit, and constraints',
          tag: 'Reference Matrix',
          takeaway:
            'Every parallelism axis trades off memory sharding, communication volume/frequency, and hardware fabric: keep high-frequency TP/SP inside NVLink, HSDP/CP inside pods or NVL72, and PP/DP across ToR/Spine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.7rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem', lineHeight: 1.38 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Axis</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>State Sharded</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Act. Scaled?</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Collectives</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Frequency</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Target Fabric</th>
                      <th style={{ padding: '0.32rem 0.4rem' }}>Key Constraint</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['DDP', 'None (16Ψ/GPU)', 'No (batch÷N)', 'AllReduce (2Ψ)', '1× / step', 'IB / RoCEv2', 'OOM above ~4–5B params'],
                      ['ZeRO-1', 'Optimizer (÷N)', 'No', 'RS + AG (2Ψ)', '1× / step', 'IB / RoCEv2', 'Same 2Ψ as DDP; 4× RAM cut'],
                      ['ZeRO-2', 'Opt + Grads (÷N)', 'No', 'RS + AG (2Ψ)', '1× / layer', 'IB / RoCEv2', 'Weights still replicated (2Ψ)'],
                      ['ZeRO-3 / FSDP2', 'All 16Ψ (÷N)', 'No', '2×AG + RS (3Ψ)', '2× / layer', 'NVLink / HSDP', 'Prefetch stalls at tiny batch'],
                      ['HSDP (2D)', 'All inside node', 'No', 'NVLink AG + IB AR', 'Layer NVL / Step IB', '8-GPU NVL + IB', 'Replica must fit 1–2 nodes'],
                      ['TP (Megatron)', 'Weights + GEMMs', 'GEMM acts ÷t', 'AllReduce (2Ψ_a)', '4× / layer!', 'NVLink only', 'TP ≤ n_kv_heads (~8 max)'],
                      ['SP (with TP)', 'Same as TP', 'Norm/Drop ÷t', 'RS + AG (2Ψ_a)', '4× / layer', 'NVLink only', 'Still gathers S before Attn'],
                      ['PP (1F1B / ZB)', 'Layers (÷p)', 'In-flight O(p)', 'P2P Send/Recv', 'Stage bounds', 'Inter-node IB', 'Bubble (p−1)/(v·m+p−1)'],
                      ['CP (Ring/Uly/AG)', 'Seq S (÷c) in Attn', 'Full seq ÷c', 'P2P / A2A / AG', 'Every Attn', 'Pod / NVL72', 'Ulysses c ≤ n_kv_heads'],
                    ].map((row) => (
                      <tr key={row[0]} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.32rem 0.4rem', fontWeight: 700, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                          {row[0]}
                        </td>
                        <td style={{ padding: '0.32rem 0.4rem', color: 'var(--text)' }}>{row[1]}</td>
                        <td style={{ padding: '0.32rem 0.4rem', color: 'var(--text-secondary)' }}>{row[2]}</td>
                        <td className="mono" style={{ padding: '0.32rem 0.4rem', color: 'var(--teal)' }}>{row[3]}</td>
                        <td style={{ padding: '0.32rem 0.4rem', color: 'var(--text-secondary)' }}>{row[4]}</td>
                        <td style={{ padding: '0.32rem 0.4rem', fontWeight: 650, color: 'var(--ok)' }}>{row[5]}</td>
                        <td style={{ padding: '0.32rem 0.4rem', color: 'var(--text-muted)' }}>{row[6]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Callout kind="invariant" title="Adding the 5th Axis: Expert Parallelism (EP)">
                In Mixture-of-Experts models (Chapter 9), <strong>Expert Parallelism (EP)</strong> shards FFN experts across GPUs using{' '}
                <code>All-to-All</code> token dispatch/combine—completing the 5D parallelism stack (DP × TP × PP × CP × EP).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep this table open during architecture reviews. <strong>Always order axes from fastest,
                highest-frequency fabric outward:</strong>
              </p>
              <ol>
                <li>
                  <strong>TP (+ SP) innermost inside 8-GPU NVLink first:</strong> Layer-level collectives fire{' '}
                  <code>4×/layer</code> and stall every GEMM if they cross InfiniBand. Cap <code>TP ≤ n_kv_heads</code>{' '}
                  (~8 max) so you avoid replicating KV projections.
                </li>
                <li>
                  <strong>CP next (when context ≥ 128K):</strong> Place Ring, Ulysses, or AllGather-CP inside the
                  fastest multi-node pod or NVL72 rack domain to shard attention and KV activations (cap Ulysses at{' '}
                  <code>c ≤ n_kv_heads</code>).
                </li>
                <li>
                  <strong>PP across pods / inter-node IB:</strong> Only when weights + optimizer states overflow one
                  fast replica domain, shard depthwise so only tiny <code>[b, s, h]</code> activations cross IB.
                  Keep <code>p</code> as small as memory permits to shrink the bubble <code>(p−1)/(v·m+p−1)</code>.
                </li>
                <li>
                  <strong>DP / HSDP outermost across the Spine:</strong> Lowest-frequency <code>1×/step</code> gradient
                  reduction tolerates spine latency. Prefer <strong>HSDP</strong> (FSDP within NVLink + DDP across IB)
                  when a full replica fits inside 1–2 nodes.
                </li>
                <li>
                  <strong>EP (MoE, Ch 9):</strong> Map sparse expert <code>All-to-All</code> dispatch inside the fast
                  NVL72 / IB pod domain rather than across top-level spine switches.
                </li>
              </ol>
              <Callout kind="production" title="Default Rule of Thumb">
                Start simple: if your model fits with <strong>TP (inside NVLink) + FSDP2/HSDP</strong>, skip Pipeline
                Parallelism to avoid bubble tuning and stage load-imbalance. Add CP only when long sequences blow up
                KV activations, and add PP only at frontier weight scales.
              </Callout>
            </>
          ),
          terms: ['4D/5D Parallelism Matrix', 'Expert Parallelism (EP)'],
        },
        {
          id: 'ml-dist-frontier-blackwell-sharp',
          title: '2025–2026 Frontier: Blackwell NVL72, SHARP, Async TP & FP8 FSDP2',
          subtitle: 'How rack-scale NVLink, in-network switch reduction, and FP8 collectives reshape distributed training',
          tag: '2025–2026 Frontier',
          fragments: 2,
          takeaway:
            'Blackwell NVL72 expands the NVSwitch domain from 8 to 72 GPUs (1,800 GB/s bidir), SHARP cuts AllReduce link volume toward 1Ψ, FP8 AllGather halves FSDP weight traffic, and Symmetric Memory eliminates NCCL SM-stealing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Blackwell GB200/GB300 NVL72 Rack-Scale Fabric
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <li>
                        <strong>72-GPU NVSwitch Domain:</strong> Expands Hopper’s 8-GPU box to <strong>72 GPUs</strong> at{' '}
                        <strong>1,800 GB/s bidirectional</strong> per GPU (130 TB/s rack bisection!), paired with{' '}
                        <strong>800G</strong> ConnectX-8 / Quantum-X800 IB / Spectrum-X NICs.
                      </li>
                      <li>
                        <strong>Why TP Still Stays ~8:</strong> GQA <code>n_kv_heads</code> and shrinking GEMM tile sizes
                        cap TP near <code>8</code>—so NVL72 spends its massive 72-GPU domain on <strong>CP</strong>,{' '}
                        <strong>EP</strong> (MoE All-to-All), and <strong>72-GPU HSDP</strong>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. In-Network Collectives: NVLink &amp; InfiniBand SHARP
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <li>
                        <strong>SHARP (Scalable Hierarchical Aggregation):</strong> Switch silicon inside NVSwitch or IB
                        switches sums incoming vectors in-flight and multicasts the reduced result back down.
                      </li>
                      <li>
                        <strong>Beats the 2Ψ Ring Bound:</strong> Because switches aggregate inside the fabric rather than
                        only at GPU ports, SHARP cuts per-GPU link traffic from <code>2Ψ</code> down toward{' '}
                        <strong><code>1Ψ</code></strong>—halving AllReduce latency and bandwidth!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="keep">
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Async TP, NCCL SM-Stealing &amp; Symmetric Memory</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Standard NCCL kernels hijack <strong>4–20 SMs</strong> away from Tensor Core GEMMs during overlapped
                      collectives. Modern stacks (<strong>PyTorch Symmetric Memory</strong> / <strong>NVSHMEM</strong> +{' '}
                      <strong>Async TP</strong>) use direct NVLink load/store + TMA copy engines inside fused GEMM-collective
                      kernels—achieving true overlap with zero SM theft!
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">4. TorchTitan FSDP2 FP8 AllGather &amp; DualPipe (Ch 9)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>FSDP2 FP8 AllGather</strong> casts sharded weights to 1-byte FP8 before{' '}
                      <code>AllGather</code>, cutting FSDP weight traffic in half (<code>2Ψ_BF16 → 1Ψ_FP8</code>).{' '}
                      <strong>DualPipe</strong> (DeepSeek-V3, Ch 9) pairs bidirectional forward/backward chunks to hide
                      MoE All-to-All completely!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapters 7’s core physics (matching communication frequency to fabric bandwidth) stays invariant from
                Hopper to Blackwell—the physical boundaries simply shift upward:
              </p>
              <ul>
                <li>
                  <strong>Hopper HGX (2023–2024):</strong> 8 GPUs at 900 GB/s NVLink + 400G IB/RoCEv2 (50 GB/s uni).
                </li>
                <li>
                  <strong>Blackwell GB200/GB300 NVL72 (2025–2026):</strong> 72 GPUs at 1,800 GB/s NVLink + 800G
                  Quantum-X800 / Spectrum-X (100 GB/s uni). Notice the <strong>18×</strong> intra-rack vs inter-rack
                  bandwidth cliff still exists—now at the 72-GPU rack boundary!
                </li>
                <li>
                  <strong>Why SHARP does not violate Patarasuk &amp; Yuan (2009):</strong> The <code>2((N−1)/N)Ψ</code>{' '}
                  lower bound assumes computation happens only at endpoints (GPUs). When NVSwitch / Quantum-X800 switches
                  act as active arithmetic units inside the tree, endpoint link traffic drops to <code>~1Ψ</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['Blackwell NVL72', 'NVLink / IB SHARP', 'Symmetric Memory / NVSHMEM', 'NCCL SM-Stealing', 'FSDP2 FP8 AllGather'],
        },
        {
          id: 'ml-dist-fleet-failures',
          title: 'Fleet-Scale Reality: Why 16,384 GPUs Fail Every 3 Hours',
          subtitle: 'In synchronous training, 1 bad GPU blocks 16,383 healthy peers—419 unexpected faults in 54 days',
          tag: 'Production Reality',
          fragments: 2,
          takeaway:
            'At 16,384-GPU scale, synchronous collectives amplify rare single-GPU faults into a cluster failure every ~3 hours (78% hardware-attributed in Llama 3 405B)—requiring automated NCCL flight-recorder & DCGM triage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <FleetFailuresSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">Zero Blast-Radius Isolation &amp; Gray Stragglers</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Every step invokes blocking barriers across 16,384 GPUs. One uncorrectable HBM3{' '}
                      <strong>ECC</strong> (Error-Correcting Code) bit flip, flaky transceiver, or thermal-throttled{' '}
                      <strong>straggler</strong> stalls all 16,383 peers. <strong>PyTorch Flight Recorder</strong> logs
                      in-flight NCCL collective ring buffers to pinpoint the hung rank automatically.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3 AM Cluster Triage Playbook (Part 1: Hardware &amp; Fabric)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>1. Kernel GPU Faults:</strong> <code>dmesg -T | grep &quot;NVRM: Xid&quot;</code> (Xid 48 =
                      double-bit ECC, Xid 79 = GPU fallen off bus, Xid 95 = uncontained ECC).<br />
                      <strong>2. HBM &amp; Health:</strong>{' '}
                      <code>nvidia-smi --query-gpu=ecc.errors.uncorrected.volatile.total,retired_pages.dbe --format=csv</code>{' '}
                      + <code>dcgmi diag -r 3</code> (Data Center GPU Manager).<br />
                      <strong>3. RDMA / IB Fabric:</strong> <code>ibv_devinfo</code> &amp; <code>ib_write_bw</code> +{' '}
                      <code>NCCL_DEBUG=INFO</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A shocking lesson from Meta’s <strong>Llama 3 405B</strong> engineering report (Dubey et al., 2024,
                Section 3.3.2) is that at 16,384-GPU scale, <em>hardware failure is not an edge case—it is the normal
                operating loop</em>:
              </p>
              <ul>
                <li>
                  Over a <strong>54-day pretraining snapshot</strong>, the 16,384-GPU job experienced{' '}
                  <strong>466 total interruptions</strong>: 47 planned maintenance events and{' '}
                  <strong>419 unexpected interruptions</strong>—an average <strong>Mean Time Between Failures (MTBF)
                  of ~3.1 hours</strong>!
                </li>
                <li>
                  <strong>Reconciling the two failure rates above:</strong> The left panel uses a conservative
                  illustrative rate of <code>p = 0.0002/GPU/day</code> (<code>99.98%</code> daily uptime →{' '}
                  <code>1 − 0.9998¹⁶³⁸⁴ = 96.2%/day</code>, <code>λ = 3.28/day</code>, <code>MTBF ≈ 7.3 hrs</code>).
                  Llama 3 405B’s real empirical rate was <code>419 / 54 days = 7.76/day</code> (<code>MTBF ≈ 3.1 hrs</code>),
                  corresponding to <code>p ≈ 4.7 × 10⁻⁴/GPU/day</code>—about <strong>2.4× worse</strong> than the
                  illustrative baseline!
                </li>
                <li>
                  <strong>~78% of all unexpected interruptions were hardware-attributed</strong>, dominated by{' '}
                  <strong>GPU / HBM3 memory / NVLink faults (~58.7%)</strong>—such as uncorrectable HBM3 ECC (Error-Correcting
                  Code) errors, GPU hangs, and SXM module faults—plus ~19.3% from host CPUs, SSDs, NICs, and optical
                  cables/transceivers.
                </li>
                <li>
                  <strong>Power-grid synchronization hazard:</strong> When all 16,384 GPUs hit a synchronous checkpoint
                  or AllReduce pause simultaneously, cluster power draw can swing by <strong>tens of megawatts in
                  milliseconds</strong>, stressing data-center transformers!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Manual On-Call Triage Cannot Scale">
                If a human SRE needed 45 minutes to diagnose and restart each of 419 failures, the cluster would spend
                over 25% of its life dead! Meta achieved <strong>&gt;90% effective training time</strong>—requiring
                manual intervention on only <strong>3 out of 419 interruptions</strong>—via automated DCGM health checks,
                flight recorders, and elastic replacement.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Llama 3 Herd of Models (Section 3.3.2: Reliability & Operational Challenges)',
              authors: 'A. Dubey et al. (Meta Llama Team)',
              venue: 'arXiv:2407.21783',
              year: 2024,
              note: 'Published 54-day 16,384-GPU interruption taxonomy: 419 unexpected faults, 78% hardware, >90% effective training time.',
            },
          ],
          terms: ['Mean Time Between Failures (MTBF)', 'Straggler', 'ECC Memory Error', 'DCGM', 'NCCL Flight Recorder'],
        },
        {
          id: 'ml-dist-async-checkpoint-elastic',
          title: 'Surviving Failures: Async Checkpointing, Elastic Recovery & 3 AM Ops',
          subtitle: 'Two-stage PyTorch DCP, Young–Daly cadence, hot spares, SDC checks, and production deadlock triage',
          tag: 'Resilience Engineering',
          fragments: 3,
          takeaway:
            'Two-stage async HBM→CPU RAM checkpointing shrinks pauses from minutes to ~1–3s (optimizing Young–Daly cadence T*≈√(2c/λ)), while Flight Recorder, NUMA/ACS hygiene, /dev/shm sizing, and gang scheduling keep goodput >90–95%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AsyncCheckpointSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Peer Recovery &amp; Elastic Swaps</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.43 }}>
                      Surviving <strong>DP replicas</strong> copy latest weights over RDMA in seconds.{' '}
                      <strong>100K-GPU Gang Scheduling:</strong> <strong>Slurm</strong> excels at static bare-metal topology-aware
                      allocation, whereas Kubernetes <strong>Kueue/Volcano</strong> + <strong>TorchElastic</strong> add
                      cloud-native autoscaling &amp; <strong>DCGM</strong> hot-spare swaps (all-or-nothing pods prevent
                      half-scheduled deadlocks).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Young–Daly &amp; SDC Quarantines</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.43 }}>
                      <strong>Young–Daly Formula:</strong> optimal checkpoint interval <MathFormula tex="T^* \approx \sqrt{2c/\lambda}" />{' '}
                      (stall cost <em>c</em>, failure rate λ). Cutting <em>c</em> from 10 min → 2s via{' '}
                      <strong>CheckFreq / PyTorch DCP</strong> lets fleets checkpoint every ~10–15 min. Periodic GEMM
                      checksums catch <strong>SDC</strong> (Silent Data Corruption).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. 3 AM Triage Playbook (Part 2: NCCL &amp; Host)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Flight Recorder:</strong> <code>TORCH_NCCL_TRACE_BUFFER_SIZE=2000</code>,{' '}
                      <code>TORCH_NCCL_DUMP_ON_TIMEOUT=1</code>, <code>TORCH_NCCL_ASYNC_ERROR_HANDLING=1</code> (catches
                      rank-divergence deadlocks!).<br />
                      <strong>Allocator &amp; Host:</strong> <code>PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True</code>,
                      disable PCIe ACS + NUMA pin (<code>numactl</code>), and mount K8s <code>/dev/shm</code> (
                      <code>emptyDir: medium: Memory</code>)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Effective Training Time (Goodput)</strong> measures the fraction of total cluster wall-clock
                time spent advancing valid training steps (excluding checkpoint stalls, crash recovery, rollback work
                lost since the last checkpoint, and straggler waits). Four systems pillars plus ruthless host hygiene
                push 16K-GPU goodput above 90–95%:
              </p>
              <ol>
                <li>
                  <strong>Asynchronous Two-Stage Checkpointing &amp; Storage I/O Storms (PyTorch DCP / CheckFreq):</strong>{' '}
                  Writing 6.5 TB of 405B state (or 50+ TB at 100K-GPU scale) synchronously to remote storage triggers a
                  storage I/O storm that stalls all GPUs for 5–15 minutes. Snapshotting each GPU’s shard over 64 GB/s
                  PCIe Gen5 into pinned host RAM pauses training for <strong>~1–3 seconds</strong> while background CPU
                  threads rate-limit and stagger flushes to local NVMe + object storage.
                </li>
                <li>
                  <strong>Megawatt Power-Swing Mitigation:</strong> When 16K–100K GPUs pause simultaneously for a
                  synchronous checkpoint or barrier, facility power draw plunges by <strong>20–100 MW in milliseconds</strong>,
                  tripping substation breakers! Production schedulers mitigate this via async non-blocking snapshots,
                  dummy-compute barrier padding, or controlled ramp-downs.
                </li>
                <li>
                  <strong>Rank-Divergence Deadlock Postmortem:</strong> If rank 7 takes a different <code>if</code> branch
                  (e.g., skipping an empty MoE batch or early-returning on an exception) and skips an{' '}
                  <code>AllReduce</code>, ranks 0–6 hang indefinitely at the collective barrier until{' '}
                  <code>TORCH_NCCL_ASYNC_ERROR_HANDLING=1</code> + Flight Recorder dumps reveal rank 7 never entered
                  the collective!
                </li>
                <li>
                  <strong>Kubernetes &amp; Host Hygiene at Scale:</strong> Always mount large <code>/dev/shm</code> (
                  <code>emptyDir: medium: Memory</code>, otherwise PyTorch DataLoader/NCCL SHM crashes with{' '}
                  <code>Bus error</code> on default 64 MB Docker shm); disable <strong>PCIe ACS</strong> (Access Control
                  Services) so peer-to-peer GPU/NIC RDMA bypasses root-complex hops; pin ranks to local{' '}
                  <strong>NUMA</strong> sockets with <code>numactl</code>; and use <strong>Kueue / Volcano gang
                  scheduling</strong> so partial pods never deadlock waiting for unscheduled peers.
                </li>
              </ol>
              <Callout kind="invariant" title="Optimal Checkpoint Frequency (Young–Daly Formula)">
                With failure rate λ (MTBF = 1/λ ≈ 180 min) and checkpoint stall cost <em>c</em>, optimal checkpoint
                interval is <code>T* ≈ √(2·c/λ)</code>. Cutting stall <em>c</em> from 10 minutes down to 2 seconds via
                async checkpointing lets you checkpoint every ~10–15 minutes—shrinking rollback loss from hours to
                minutes!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CheckFreq: Frequent, Fine-Grained DNN Checkpointing',
              authors: 'J. Mohan, A. Phanishayee, V. Chidambaram',
              venue: 'USENIX FAST',
              year: 2021,
              note: 'Two-phase pipelined snapshot + async persistence checkpointing.',
            },
          ],
          terms: ['Goodput', 'PyTorch DCP', 'CheckFreq', 'Young–Daly Formula', 'MAST / TorchElastic', 'Silent Data Corruption (SDC)'],
        },
        {
          id: 'ml-dist-sota-check',
          title: 'Retrieval Check: Reviewing a 16,384-GPU 4D Cluster Plan',
          subtitle: 'Predict → Observe → Explain on a Principal Architecture Design Review',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Your team is preparing a 405B 128K-context training run on 16,384× H100s (2,048 nodes × 8 GPUs). A proposed config sets TP=16, CP=8, PP=8, DP=16 and schedules synchronous 6.5 TB remote-disk checkpoints every 30 minutes."
              prompt="Which two critical architectural flaws in this proposal will severely degrade training goodput, and what is the right fix?"
              options={[
                {
                  id: 'a',
                  label: '1) TP=16 crosses the 8-GPU NVLink cliff onto IB; 2) Sync 6.5 TB checkpoints stall 16K GPUs. Fix: TP=8×CP=16×PP=16×DP=8 + async DCP',
                  detail: 'Confines TP inside 900 GB/s NVLink, uses AllGather-CP/PP across pods, and cuts checkpoint pauses to ~1–3s.',
                },
                {
                  id: 'b',
                  label: '1) DP=16 is too small for Ring AllReduce; 2) 30-min intervals are too rare. Fix: Flat ZeRO-3 on 16K GPUs + 5-min sync checkpoints',
                  detail: 'Removing TP/PP eliminates all pipeline bubbles and simplifies recovery across all 2,048 nodes.',
                },
                {
                  id: 'c',
                  label: '1) CP=8 breaks FlashAttention online softmax; 2) H100s fail only once per week. Fix: Disable CP and remove checkpointing completely',
                  detail: 'Eliminating checkpoints removes storage I/O overhead and guarantees 100% effective training time.',
                },
                {
                  id: 'd',
                  label: '1) PP=8 forces GPipe O(m) memory; 2) PCIe Gen5 beats NVLink. Fix: Move TP onto PCIe Gen5 and keep synchronous disk checkpoints',
                  detail: 'Host CPU DRAM provides larger aggregate capacity than GPU HBM3 for storing layer activations.',
                },
              ]}
              correctId="a"
              explanation="Two classic Principal-level catches: First, TP=16 forces 4 per-layer blocking AllReduces per Transformer layer across the 9×–18× NVLink→IB bandwidth cliff—always cap TP at 8 (1 HGX/DGX NVSwitch node) and match Meta's proven TP=8 × CP=16 × PP=16 × DP=8 layout (using AllGather-CP for GQA K,V + packed causal masks). Second, synchronous 6.5 TB remote-storage checkpoints every 30 minutes stall 16,384 GPUs for 5–15 minutes twice an hour; two-stage asynchronous HBM→CPU RAM checkpointing cuts pauses to ~1–3 seconds."
            />
          ),
          notes: (
            <>
              <p>
                Everything in Chapter 7 converges in this single design review:
              </p>
              <ul>
                <li>
                  <strong>Topology alignment:</strong> <code>TP = 8</code> stays inside NVLink (900 GB/s),{' '}
                  <code>CP = 16</code> handles 128K context via <strong>AllGather-based CP</strong> (gathering small
                  GQA K,V across 8K tokens/GPU for clean packed document-level causal masks), <code>PP = 16</code> uses
                  depth-balanced Interleaved 1F1B across pods, and <code>DP = 8</code> syncs across the top-level spine (
                  <code>8 × 16 × 16 × 8 = 16,384</code>).
                </li>
                <li>
                  <strong>Fleet resilience:</strong> At 16,384 GPUs (~1 failure every 3 hours), you MUST checkpoint
                  frequently—so checkpointing MUST be asynchronous (HBM → pinned Host RAM in ~1–3 seconds, background
                  flush to NVMe/storage) paired with hot-spare elastic recovery!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
