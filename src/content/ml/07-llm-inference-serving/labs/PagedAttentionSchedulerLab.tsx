import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Cpu,
  Layers,
  Network,
  Play,
  RotateCcw,
  Split,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'memory' | 'scheduler';
type MemoryMode = 'contiguous' | 'contiguous-frag' | 'paged';
type SchedMode = 'colocated' | 'chunked' | 'disaggregated';

export interface PagedAttentionSchedulerLabProps {
  /** Restrict which tabs are shown (e.g., ['memory'] in Sec 10.1.3 before Chunked Prefill & Disaggregation are introduced). */
  allowedTabs?: LabTab[];
  /** Initial active tab (falls back to first allowed tab). */
  defaultTab?: LabTab;
}

interface PoolBlockView {
  id: number;
  owner: 'sys' | 'A' | 'B' | 'C' | 'reserved-A' | 'reserved-B' | 'free';
  label: string;
  sublabel: string;
  fillRatio: number; // 0..1 useful fill inside this 256-tok macro-slot
  refcount?: number;
  cowCopied?: boolean;
}

const POOL_BLOCKS = 16; // 16 physical HBM macro-slots (each = 256 tokens = 16 × 16-token vLLM blocks)
const TOKENS_PER_SLOT = 256;
const POOL_TOTAL_TOKENS = POOL_BLOCKS * TOKENS_PER_SLOT; // 4,096 tokens
const CONTIG_MAX_SEQ = 2048; // 8 slots per request
const SYS_PROMPT_TOKENS = 500; // 31 full 16-tok blocks (496 tok) + 1 partial boundary block (4/16 tok)
const VLLM_BLOCK_TOKENS = 16;

// Non-contiguous free-list scatter order for PagedAttention physical allocation
const PAGED_FREE_ORDER_A = [2, 5, 9, 12, 14];
const PAGED_FREE_ORDER_B = [3, 6, 10, 13];
const PAGED_FREE_ORDER_C = [4, 7, 11, 15];

function ownerPalette(owner: PoolBlockView['owner']): {
  bg: string;
  border: string;
  fg: string;
} {
  switch (owner) {
    case 'sys':
      return { bg: 'var(--purple-soft)', border: 'var(--purple)', fg: 'var(--purple)' };
    case 'A':
      return { bg: 'var(--accent-soft)', border: 'var(--accent)', fg: 'var(--accent)' };
    case 'B':
      return { bg: 'var(--ok-soft)', border: 'var(--ok)', fg: 'var(--ok)' };
    case 'C':
      return { bg: 'var(--teal-soft)', border: 'var(--teal)', fg: 'var(--teal)' };
    case 'reserved-A':
    case 'reserved-B':
      return { bg: 'var(--danger-soft)', border: 'var(--danger-border)', fg: 'var(--danger)' };
    default:
      return { bg: 'var(--bg-subtle)', border: 'var(--border)', fg: 'var(--text-faint)' };
  }
}

export function PagedAttentionSchedulerLab({
  allowedTabs = ['memory', 'scheduler'],
  defaultTab,
}: PagedAttentionSchedulerLabProps = {}) {
  const { reducedMotion } = useSlidePlayback();
  const safeTabs: LabTab[] = allowedTabs.length > 0 ? allowedTabs : ['memory'];
  const initialTab: LabTab =
    defaultTab && safeTabs.includes(defaultTab) ? defaultTab : safeTabs[0];
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // --- Tab 1 State: Contiguous vs. PagedAttention ---
  const [memMode, setMemMode] = useState<MemoryMode>('contiguous');
  const [cowEnabled, setCowEnabled] = useState<boolean>(true);
  const [decodeStep, setDecodeStep] = useState<number>(1); // 0..3
  const [cowForked, setCowForked] = useState<boolean>(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // --- Tab 2 State: Colocated vs. Chunked vs. Disaggregated ---
  const [schedMode, setSchedMode] = useState<SchedMode>('colocated');
  const [promptLen, setPromptLen] = useState<2048 | 4096 | 8192>(4096);
  const [playNonce, setPlayNonce] = useState<number>(0);
  const timelineRef = useRef<SVGSVGElement>(null);

  // Compute Tab 1 memory layout
  const memState = useMemo(() => {
    // Non-multiple-of-16 unique token counts per request so internal fragmentation is genuinely computed:
    // Step 0..3 -> A: [275, 540, 805, 1070], B: [279, 524, 769, 1014], C: [269, 516, 763, 1010]
    const uniqueA = 275 + decodeStep * 265;
    const uniqueB = 279 + decodeStep * 245;
    const uniqueC = 269 + decodeStep * 247;

    const totalA = SYS_PROMPT_TOKENS + uniqueA;
    const totalB = SYS_PROMPT_TOKENS + uniqueB;
    const totalC = SYS_PROMPT_TOKENS + uniqueC;

    const blocks: PoolBlockView[] = Array.from({ length: POOL_BLOCKS }, (_, id) => ({
      id,
      owner: 'free',
      label: `P${id}`,
      sublabel: 'Free',
      fillRatio: 0,
    }));

    const tableA: string[] = [];
    const tableB: string[] = [];
    const tableC: string[] = [];

    if (memMode === 'contiguous') {
      // Req A pre-allocates P0..P7 (2,048 tok), Req B pre-allocates P8..P15 (2,048 tok), Req C BLOCKED!
      const usedSlotsA = Math.ceil(totalA / TOKENS_PER_SLOT);
      const usedSlotsB = Math.ceil(totalB / TOKENS_PER_SLOT);

      for (let i = 0; i < 8; i++) {
        if (i < usedSlotsA) {
          const toksInSlot = Math.min(TOKENS_PER_SLOT, totalA - i * TOKENS_PER_SLOT);
          blocks[i] = {
            id: i,
            owner: 'A',
            label: `A[${i}]`,
            sublabel: `${toksInSlot}t`,
            fillRatio: toksInSlot / TOKENS_PER_SLOT,
          };
        } else {
          blocks[i] = {
            id: i,
            owner: 'reserved-A',
            label: `Res A`,
            sublabel: 'Empty',
            fillRatio: 0,
          };
        }
        tableA.push(`P${i}`);
      }

      for (let i = 0; i < 8; i++) {
        const pIdx = 8 + i;
        if (i < usedSlotsB) {
          const toksInSlot = Math.min(TOKENS_PER_SLOT, totalB - i * TOKENS_PER_SLOT);
          blocks[pIdx] = {
            id: pIdx,
            owner: 'B',
            label: `B[${i}]`,
            sublabel: `${toksInSlot}t`,
            fillRatio: toksInSlot / TOKENS_PER_SLOT,
          };
        } else {
          blocks[pIdx] = {
            id: pIdx,
            owner: 'reserved-B',
            label: `Res B`,
            sublabel: 'Empty',
            fillRatio: 0,
          };
        }
        tableB.push(`P${pIdx}`);
      }

      const activeTokens = totalA + totalB;
      const utilPct = (activeTokens / POOL_TOTAL_TOKENS) * 100;
      const wastePct = 100 - utilPct;

      return {
        blocks,
        reqCAdmitted: false,
        utilPct,
        wastePct,
        activeRequests: 2,
        sharedSavedSlots: 0,
        tableA: ['P0..P7 (8 contiguous)'],
        tableB: ['P8..P15 (8 contiguous)'],
        tableC: ['BLOCKED (needs 8 contiguous)'],
        bannerTone: 'danger' as const,
        bannerText: `Contiguous pre-allocation reserves 2,048 tokens (8 slots) per request upfront: ${wastePct.toFixed(1)}% of HBM is wasted on empty reserved slots, blocking Req C completely.`,
        totalA,
        totalB,
        totalC,
      };
    }

    if (memMode === 'contiguous-frag') {
      // External fragmentation: earlier short request freed P0..P2 (3 slots) and P11..P15 (5 slots) = 8 free total,
      // while Req A sits in the middle (P3..P10, 8 contiguous slots). Req B needs 8 contiguous -> BLOCKED despite 8 free slots!
      const usedSlotsA = Math.ceil(totalA / TOKENS_PER_SLOT);
      for (let i = 0; i < 8; i++) {
        const pIdx = 3 + i;
        if (i < usedSlotsA) {
          const toksInSlot = Math.min(TOKENS_PER_SLOT, totalA - i * TOKENS_PER_SLOT);
          blocks[pIdx] = {
            id: pIdx,
            owner: 'A',
            label: `A[${i}]`,
            sublabel: `${toksInSlot}t`,
            fillRatio: toksInSlot / TOKENS_PER_SLOT,
          };
        } else {
          blocks[pIdx] = {
            id: pIdx,
            owner: 'reserved-A',
            label: `Res A`,
            sublabel: 'Empty',
            fillRatio: 0,
          };
        }
      }
      const utilPct = (totalA / POOL_TOTAL_TOKENS) * 100;
      const wastePct = 100 - utilPct;
      return {
        blocks,
        reqCAdmitted: false,
        utilPct,
        wastePct,
        activeRequests: 1,
        sharedSavedSlots: 0,
        tableA: ['P3..P10 (8 contiguous)'],
        tableB: ['BLOCKED (3 + 5 split holes < 8)'],
        tableC: ['BLOCKED (queued)'],
        bannerTone: 'danger' as const,
        bannerText: `External Fragmentation: 8 HBM slots are FREE (P0..P2 + P11..P15), yet neither hole is 8 contiguous slots wide — Req B & Req C are BOTH blocked! (${wastePct.toFixed(1)}% VRAM wasted).`,
        totalA,
        totalB,
        totalC,
      };
    }

    // --- vLLM PagedAttention Mode ---
    // Shared System Prompt = 500 tokens (P0: 256/256 full, P1: 244/256 partial ending on 4/16 vLLM block #31)
    const usedUniqueSlotsA = Math.ceil(uniqueA / TOKENS_PER_SLOT);
    const usedUniqueSlotsB = Math.ceil(uniqueB / TOKENS_PER_SLOT);
    const usedUniqueSlotsC = Math.ceil(uniqueC / TOKENS_PER_SLOT);
    const sysTailTokens = SYS_PROMPT_TOKENS - TOKENS_PER_SLOT; // 244 tokens in macro-slot 1

    if (cowEnabled) {
      // P0 and P1 shared across A, B, C (refcount = 3).
      // Because P1 ends on a partial 16-tok boundary block (4/16 tokens), writing token #501 triggers CoW on P1 -> P8!
      blocks[0] = {
        id: 0,
        owner: 'sys',
        label: 'SYS[0]',
        sublabel: '256t·ref=3',
        fillRatio: 1,
        refcount: 3,
      };
      blocks[1] = {
        id: 1,
        owner: 'sys',
        label: 'SYS[1]',
        sublabel: cowForked ? '244t·ref=2' : '244t·ref=3',
        fillRatio: sysTailTokens / TOKENS_PER_SLOT,
        refcount: cowForked ? 2 : 3,
      };
      tableA.push('L0→P0*', 'L1→P1*');
      tableB.push('L0→P0*', 'L1→P1*');
      if (cowForked) {
        blocks[8] = {
          id: 8,
          owner: 'C',
          label: 'C[1] CoW',
          sublabel: '256t·ref=1',
          fillRatio: 1,
          refcount: 1,
          cowCopied: true,
        };
        tableC.push('L0→P0*', 'L1→P8(CoW)');
      } else {
        tableC.push('L0→P0*', 'L1→P1*');
      }

      // Allocate scattered physical blocks on demand for A, B, C
      for (let i = 0; i < Math.min(usedUniqueSlotsA, PAGED_FREE_ORDER_A.length); i++) {
        const pIdx = PAGED_FREE_ORDER_A[i];
        const rem = Math.min(TOKENS_PER_SLOT, uniqueA - i * TOKENS_PER_SLOT);
        blocks[pIdx] = {
          id: pIdx,
          owner: 'A',
          label: `A[${i + 2}]`,
          sublabel: `${rem}t`,
          fillRatio: rem / TOKENS_PER_SLOT,
        };
        tableA.push(`L${i + 2}→P${pIdx}`);
      }
      for (let i = 0; i < Math.min(usedUniqueSlotsB, PAGED_FREE_ORDER_B.length); i++) {
        const pIdx = PAGED_FREE_ORDER_B[i];
        const rem = Math.min(TOKENS_PER_SLOT, uniqueB - i * TOKENS_PER_SLOT);
        blocks[pIdx] = {
          id: pIdx,
          owner: 'B',
          label: `B[${i + 2}]`,
          sublabel: `${rem}t`,
          fillRatio: rem / TOKENS_PER_SLOT,
        };
        tableB.push(`L${i + 2}→P${pIdx}`);
      }
      for (let i = 0; i < Math.min(usedUniqueSlotsC, PAGED_FREE_ORDER_C.length); i++) {
        const pIdx = PAGED_FREE_ORDER_C[i];
        const rem = Math.min(TOKENS_PER_SLOT, uniqueC - i * TOKENS_PER_SLOT);
        blocks[pIdx] = {
          id: pIdx,
          owner: 'C',
          label: `C[${i + 2}]`,
          sublabel: `${rem}t`,
          fillRatio: rem / TOKENS_PER_SLOT,
        };
        tableC.push(`L${i + 2}→P${pIdx}`);
      }

      // Genuine 16-token vLLM physical block accounting (zero synthetic padding or clamping):
      // Shared system prompt occupies ceil(500 / 16) = 32 physical 16-token blocks (512 token slots).
      // On CoW Write-Fork of the partial boundary block (#31, 4/16 full), Req C duplicates 1 physical 16-token block.
      const sysAllocTok = Math.ceil(SYS_PROMPT_TOKENS / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS;
      const cowExtraAllocTok = cowForked ? VLLM_BLOCK_TOKENS : 0;
      const uniqueAllocA = Math.ceil(uniqueA / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS;
      const uniqueAllocB = Math.ceil(uniqueB / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS;
      const uniqueAllocC = Math.ceil(uniqueC / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS;
      const physicalAllocatedTok = sysAllocTok + cowExtraAllocTok + uniqueAllocA + uniqueAllocB + uniqueAllocC;
      const physicalUsefulTok = SYS_PROMPT_TOKENS + uniqueA + uniqueB + uniqueC;
      const effectiveUtilPct = (physicalUsefulTok / physicalAllocatedTok) * 100;
      const wastePct = 100 - effectiveUtilPct;

      return {
        blocks,
        reqCAdmitted: true,
        utilPct: effectiveUtilPct,
        wastePct,
        activeRequests: 3,
        sharedSavedSlots: cowForked ? 3 : 4,
        tableA,
        tableB,
        tableC,
        bannerTone: 'ok' as const,
        bannerText: cowForked
          ? `CoW Write-Fork triggered: the 500-tok system prompt ends on a partial boundary block (4/16 tok in P1), so Req C copies that boundary block to P8 (ref=1) while full prefix P0 stays shared (ref=3). 16-tok block efficiency: ${effectiveUtilPct.toFixed(1)}%.`
          : `vLLM PagedAttention + CoW: All 3 requests fit non-contiguously! Shared 500-tok system prompt deduplicates from 6 slots → 2 slots (ref=3), lifting 16-tok block efficiency to ${effectiveUtilPct.toFixed(1)}% (<3% tail-block waste).`,
        totalA,
        totalB,
        totalC,
      };
    }

    // PagedAttention WITHOUT CoW deduplication (each request gets its own prompt blocks)
    const freeIds = Array.from({ length: POOL_BLOCKS }, (_, i) => i);
    let cursor = 0;
    const allocSeq = (
      owner: 'A' | 'B' | 'C',
      totalTok: number,
      targetTable: string[]
    ): boolean => {
      const needed = Math.ceil(totalTok / TOKENS_PER_SLOT);
      if (cursor + needed > freeIds.length) return false;
      for (let i = 0; i < needed; i++) {
        const pIdx = freeIds[cursor++];
        const rem = Math.min(TOKENS_PER_SLOT, totalTok - i * TOKENS_PER_SLOT);
        blocks[pIdx] = {
          id: pIdx,
          owner,
          label: `${owner}[${i}]`,
          sublabel: `${rem}t`,
          fillRatio: rem / TOKENS_PER_SLOT,
        };
        targetTable.push(`L${i}→P${pIdx}`);
      }
      return true;
    };

    const okA = allocSeq('A', totalA, tableA);
    const okB = allocSeq('B', totalB, tableB);
    const okC = allocSeq('C', totalC, tableC);
    if (!okC) tableC.push('PREEMPTED (turn CoW ON to fit!)');

    const admittedTok = (okA ? totalA : 0) + (okB ? totalB : 0) + (okC ? totalC : 0);
    const admittedVllmAllocTok =
      (okA ? Math.ceil(totalA / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS : 0) +
      (okB ? Math.ceil(totalB / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS : 0) +
      (okC ? Math.ceil(totalC / VLLM_BLOCK_TOKENS) * VLLM_BLOCK_TOKENS : 0);
    const utilPct = (admittedTok / (admittedVllmAllocTok || 1)) * 100;
    const wastePct = 100 - utilPct;

    return {
      blocks,
      reqCAdmitted: okC,
      utilPct,
      wastePct,
      activeRequests: (okA ? 1 : 0) + (okB ? 1 : 0) + (okC ? 1 : 0),
      sharedSavedSlots: 0,
      tableA,
      tableB,
      tableC,
      bannerTone: okC ? ('ok' as const) : ('warn' as const),
      bannerText: okC
        ? `PagedAttention (CoW OFF): Non-contiguous 16-tok blocks still hold ${utilPct.toFixed(1)}% internal efficiency, but duplicating the 500-tok system prompt consumes 4 extra macro-slots (${cursor}/16 used). Step to Decode 3 to trigger pool exhaustion!`
        : `PagedAttention (CoW OFF) hit 16/16 macro-slots at Decode Step ${decodeStep}: duplicating the 500-tok system prompt 3× filled the pool and preempted Req C! Enable CoW Sharing to reclaim 4 slots and admit all 3.`,
      totalA,
      totalB,
      totalC,
    };
  }, [memMode, cowEnabled, decodeStep, cowForked]);

  // Compute Tab 2 scheduling timeline & metrics
  const schedState = useMemo(() => {
    const sloTpot = 30; // ms
    const scale = promptLen / 4096; // 0.5, 1.0, 2.0

    if (schedMode === 'colocated') {
      const prefillMs = Math.round(400 * scale);
      const ttftMs = prefillMs;
      const peakTpotMs = prefillMs;
      return {
        ttftMs,
        peakTpotMs,
        avgTpotMs: Math.round(22 + prefillMs * 0.35),
        rdmaMs: 0,
        sloPass: false,
        goodputPct: Math.round(Math.max(18, 52 - 14 * scale)),
        summary: `Naive Colocated halts active Decode users U1..U4 for ${prefillMs} ms while running U5's monolithic ${promptLen.toLocaleString()}-token Prefill GEMM — spiking p99 TPOT ${(peakTpotMs / sloTpot).toFixed(1)}× above the 30 ms SLO!`,
        tone: 'danger' as const,
        tpotPoints: [21, 22, 21, 22, peakTpotMs, 23, 22, 22, 23],
      };
    }

    if (schedMode === 'chunked') {
      const chunks = promptLen / 512; // 4, 8, 16
      const stepMs = 32; // 4 decode tokens + 512 prefill tokens piggybacked
      const ttftMs = chunks * stepMs;
      return {
        ttftMs,
        peakTpotMs: 32,
        avgTpotMs: 28,
        rdmaMs: 0,
        sloPass: true,
        goodputPct: promptLen === 8192 ? 84 : 93,
        summary: `Sarathi-Serve Chunked Prefill slices ${promptLen.toLocaleString()} tokens into ${chunks} × 512-token chunks piggybacked onto Decode batches — keeping TPOT smooth at ~32 ms while saturating idle Tensor Cores.`,
        tone: 'warn' as const,
        tpotPoints: [21, 22, 32, 32, 32, 32, 32, 23, 23],
      };
    }

    // Disaggregated Prefill -> RDMA KV Transfer -> Decode
    const prefillPoolMs = Math.round(185 * scale);
    const rdmaMs = Number((2.6 * scale).toFixed(1));
    const kvMb = Math.round(128 * scale); // 64 MB @ 2K, 128 MB @ 4K, 256 MB @ 8K (TP=4 FP8 KV shard)
    const ttftMs = Math.round(prefillPoolMs + rdmaMs);
    return {
      ttftMs,
      peakTpotMs: 18,
      avgTpotMs: 18,
      rdmaMs,
      sloPass: true,
      goodputPct: 99,
      summary: `Disaggregated Serving isolates U5's ${promptLen.toLocaleString()}-token Prefill on dedicated Compute GPUs (${prefillPoolMs} ms) and streams ${kvMb} MB of KV-cache layer-by-layer over 400 Gbps RDMA (${rdmaMs} ms) — Decode GPUs hold a flat 18 ms TPOT with ZERO stalls!`,
      tone: 'ok' as const,
      tpotPoints: [18, 18, 18, 18, 18, 18, 18, 18, 18],
    };
  }, [schedMode, promptLen]);

  // Subtle GSAP transition on Tab 1 blocks
  useGSAP(
    () => {
      if (reducedMotion || activeTab !== 'memory' || !gridRef.current) return;
      const cells = gridRef.current.querySelectorAll('.kv-block-cell');
      gsap.fromTo(
        cells,
        { scale: 0.94, opacity: 0.72 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.24,
          stagger: 0.012,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { dependencies: [activeTab, memMode, cowEnabled, decodeStep, cowForked, reducedMotion] }
  );

  // Subtle GSAP playhead sweep on Tab 2 timeline
  useGSAP(
    () => {
      if (reducedMotion || activeTab !== 'scheduler' || !timelineRef.current) return;
      const playhead = timelineRef.current.querySelector('.sched-playhead');
      if (!playhead) return;
      gsap.fromTo(
        playhead,
        { attr: { x1: 112, x2: 112 }, opacity: 0.95 },
        {
          attr: { x1: 785, x2: 785 },
          opacity: 0.25,
          duration: 1.15,
          ease: 'power1.inOut',
          overwrite: 'auto',
        }
      );
    },
    { dependencies: [activeTab, schedMode, promptLen, playNonce, reducedMotion] }
  );

  return (
    <CustomLab
      title={
        safeTabs.length === 1 && safeTabs[0] === 'memory'
          ? 'vLLM PagedAttention HBM Block Allocator Simulator'
          : safeTabs.length === 1 && safeTabs[0] === 'scheduler'
          ? 'Colocated vs. Chunked Prefill vs. Disaggregated Scheduler Simulator'
          : 'vLLM PagedAttention & Disaggregated Scheduler Simulator'
      }
      badge="Interactive Lab"
      actions={
        safeTabs.length > 1 ? (
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {safeTabs.includes('memory') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'memory' ? 'primary' : ''}`}
                onClick={() => setActiveTab('memory')}
              >
                <Layers size={13} /> 1. Contiguous vs. PagedAttention
              </button>
            )}
            {safeTabs.includes('scheduler') && (
              <button
                type="button"
                className={`step-btn ${activeTab === 'scheduler' ? 'primary' : ''}`}
                onClick={() => setActiveTab('scheduler')}
              >
                <Split size={13} /> 2. Colocated vs. Chunked vs. Disaggregated
              </button>
            )}
          </div>
        ) : undefined
      }
    >
      {activeTab === 'memory' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {/* Controls bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-btn ${memMode === 'contiguous' ? 'danger-active' : ''}`}
                onClick={() => {
                  setMemMode('contiguous');
                  setCowForked(false);
                }}
              >
                Contiguous Pre-Alloc (max 2,048)
              </button>
              <button
                type="button"
                className={`step-btn ${memMode === 'contiguous-frag' ? 'danger-active' : ''}`}
                onClick={() => {
                  setMemMode('contiguous-frag');
                  setCowForked(false);
                }}
              >
                Contiguous External Frag
              </button>
              <button
                type="button"
                className={`step-btn ${memMode === 'paged' ? 'active' : ''}`}
                onClick={() => setMemMode('paged')}
              >
                vLLM PagedAttention (16-tok)
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {memMode === 'paged' && (
                <>
                  <button
                    type="button"
                    className={`step-btn ${cowEnabled ? 'active' : ''}`}
                    onClick={() => {
                      setCowEnabled((v) => !v);
                      setCowForked(false);
                    }}
                  >
                    <Copy size={12} /> Shared Prompt CoW: {cowEnabled ? 'ON' : 'OFF'}
                  </button>
                  {cowEnabled && (
                    <button
                      type="button"
                      className={`step-btn ${cowForked ? 'primary' : ''}`}
                      onClick={() => setCowForked((v) => !v)}
                    >
                      {cowForked ? 'Undo CoW Fork' : 'Trigger CoW Write-Fork'}
                    </button>
                  )}
                </>
              )}
              <button
                type="button"
                className="step-btn"
                onClick={() => setDecodeStep((s) => (s + 1) % 4)}
              >
                <Play size={12} /> Decode Step ({decodeStep}/3)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setDecodeStep(1);
                  setCowForked(false);
                }}
                aria-label="Reset memory lab"
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          {/* Main 2-column grid: 16-block HBM pool + Block Tables & KPIs */}
          <div className="lab-grid-2" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.45rem',
                }}
              >
                <span className="panel-box-title" style={{ margin: 0 }}>
                  GPU HBM Pool (16 Macro-Slots · 256 tok/slot = 16×16-tok vLLM blocks)
                </span>
                <span className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                  max_seq = {CONTIG_MAX_SEQ}
                </span>
              </div>

              <div
                ref={gridRef}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '0.4rem',
                }}
              >
                {memState.blocks.map((blk) => {
                  const pal = ownerPalette(blk.owner);
                  const isReserved = blk.owner === 'reserved-A' || blk.owner === 'reserved-B';
                  return (
                    <div
                      key={blk.id}
                      className="kv-block-cell"
                      style={{
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px ${isReserved ? 'dashed' : 'solid'} ${pal.border}`,
                        background: pal.bg,
                        padding: '0.35rem 0.42rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.18rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '0.7rem',
                        }}
                      >
                        <span className="mono" style={{ fontWeight: 700, color: pal.fg }}>
                          P{blk.id}
                        </span>
                        <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                          {blk.sublabel}
                        </span>
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 650,
                          color: 'var(--text)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {blk.label}
                      </div>
                      {/* Fill bar */}
                      <div
                        style={{
                          height: 4,
                          borderRadius: 2,
                          background: 'var(--bg-elevated)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.round(blk.fillRatio * 100)}%`,
                            height: '100%',
                            background: pal.border,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right panel: Logical -> Physical Block Tables + Utilization KPIs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.45rem' }}>
                <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    Effective KV Util
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 750,
                      color: memState.utilPct >= 90 ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {memState.utilPct.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {memState.wastePct.toFixed(1)}% wasted
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    Admitted Reqs
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 750,
                      color: memState.reqCAdmitted ? 'var(--ok)' : 'var(--warn)',
                    }}
                  >
                    {memState.activeRequests} / 3
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {memState.reqCAdmitted ? 'Req C running' : 'Req C blocked'}
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    CoW Saved
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 750,
                      color: memState.sharedSavedSlots > 0 ? 'var(--purple)' : 'var(--text-muted)',
                    }}
                  >
                    {memState.sharedSavedSlots} blks
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {memState.sharedSavedSlots > 0 ? 'Zero-copy prompt' : 'No dedup'}
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.65rem 0.78rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
                  Per-Request Logical → Physical Block Tables
                </div>
                <div className="kv-list" style={{ gap: '0.42rem', fontSize: '0.76rem' }}>
                  <div>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      Req A ({memState.totalA} tok):{' '}
                    </span>
                    <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                      {memState.tableA.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                      Req B ({memState.totalB} tok):{' '}
                    </span>
                    <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                      {memState.tableB.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: memState.reqCAdmitted ? 'var(--teal)' : 'var(--danger)',
                      }}
                    >
                      Req C ({memState.totalC} tok):{' '}
                    </span>
                    <span
                      className="mono"
                      style={{
                        color: memState.reqCAdmitted ? 'var(--text-secondary)' : 'var(--danger)',
                      }}
                    >
                      {memState.tableC.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`lab-banner lab-banner--${memState.bannerTone}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
              {memState.bannerTone === 'ok' ? (
                <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              ) : (
                <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              )}
              <span>{memState.bannerText}</span>
            </div>
          </div>
        </div>
      ) : (
        /* --- Tab 2: Colocated vs. Chunked Prefill vs. Disaggregated --- */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-btn ${schedMode === 'colocated' ? 'danger-active' : ''}`}
                onClick={() => setSchedMode('colocated')}
              >
                Naive Colocated
              </button>
              <button
                type="button"
                className={`step-btn ${schedMode === 'chunked' ? 'active' : ''}`}
                onClick={() => setSchedMode('chunked')}
              >
                Chunked Prefill (512 tok)
              </button>
              <button
                type="button"
                className={`step-btn ${schedMode === 'disaggregated' ? 'active' : ''}`}
                onClick={() => setSchedMode('disaggregated')}
              >
                <Network size={12} /> Disaggregated (P→RDMA→D)
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                U5 Prompt:
              </span>
              {([2048, 4096, 8192] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`step-btn ${promptLen === len ? 'primary' : ''}`}
                  onClick={() => setPromptLen(len)}
                >
                  {len.toLocaleString()}
                </button>
              ))}
              <button
                type="button"
                className="step-btn"
                onClick={() => setPlayNonce((n) => n + 1)}
              >
                <Play size={12} /> Replay
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="lab-grid-4" style={{ gap: '0.5rem' }}>
            <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                U5 TTFT
              </div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 750, color: 'var(--accent)' }}>
                {schedState.ttftMs} ms
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                Peak TPOT (SLO 30ms)
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.08rem',
                  fontWeight: 750,
                  color:
                    schedState.peakTpotMs <= 35
                      ? schedState.peakTpotMs <= 30
                        ? 'var(--ok)'
                        : 'var(--warn)'
                      : 'var(--danger)',
                }}
              >
                {schedState.peakTpotMs} ms
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                RDMA KV Transfer
              </div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 750, color: 'var(--purple)' }}>
                {schedState.rdmaMs > 0 ? `${schedState.rdmaMs} ms` : '0 ms (local)'}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                SLO Goodput
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.08rem',
                  fontWeight: 750,
                  color:
                    schedState.goodputPct >= 95
                      ? 'var(--ok)'
                      : schedState.goodputPct >= 80
                      ? 'var(--warn)'
                      : 'var(--danger)',
                }}
              >
                {schedState.goodputPct}%
              </div>
            </div>
          </div>

          {/* Timeline SVG + TPOT Sparkline */}
          {(() => {
            const maxAxisMs = promptLen === 8192 ? 1000 : 600;
            const axisTicks =
              promptLen === 8192
                ? [0, 200, 400, 600, 800, 1000]
                : [0, 120, 240, 360, 480, 600];
            const pxPerMs = 665 / maxAxisMs;
            const arrivalMs = 115;
            const arrivalX = 112 + arrivalMs * pxPerMs;
            const colocatedW = Math.min(785 - arrivalX, schedState.ttftMs * pxPerMs);
            const numChunks = promptLen / 512; // 4, 8, or 16
            const chunkStepPx = 32 * pxPerMs;
            const chunkW = Math.max(14, chunkStepPx - 2.5);
            const chunkTotalW = numChunks * chunkStepPx;
            const disaggPrefillMs = Math.round(185 * (promptLen / 4096));
            const disaggPrefillW = disaggPrefillMs * pxPerMs;
            const preTicks = [0, 1, 2, 3, 4];

            return (
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                <svg
                  ref={timelineRef}
                  viewBox="0 0 820 198"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="GPU execution timeline comparing Naive Colocated, Chunked Prefill, and Disaggregated Prefill-Decode serving"
                >
                  {/* Time axis */}
                  <line x1="112" y1="22" x2="790" y2="22" stroke="var(--border-strong)" strokeWidth="1" />
                  {axisTicks.map((ms) => {
                    const x = 112 + ms * pxPerMs;
                    return (
                      <g key={ms}>
                        <line x1={x} y1="18" x2={x} y2="146" stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
                        <text x={x} y="14" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {ms}ms
                        </text>
                      </g>
                    );
                  })}

                  {/* U5 Arrival Marker */}
                  <line x1={arrivalX} y1="20" x2={arrivalX} y2="148" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x={arrivalX + 4} y="34" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    U5 arrives ({promptLen.toLocaleString()} tok)
                  </text>

                  {schedMode === 'colocated' && (
                    <>
                      <text x="104" y="66" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text)">
                        GPU 0 (Shared)
                      </text>
                      <text x="104" y="79" textAnchor="end" fontSize="7.8" fill="var(--text-muted)">
                        Prefill + Decode
                      </text>

                      {/* Normal Decode ticks before arrival */}
                      {preTicks.map((i) => {
                        const w = Math.max(10, (arrivalX - 116) / 5 - 3);
                        return (
                          <rect
                            key={i}
                            x={114 + i * (w + 3)}
                            y="50"
                            width={w}
                            height="32"
                            rx="3"
                            fill="var(--ok-soft)"
                            stroke="var(--ok)"
                            strokeWidth="1.3"
                          />
                        );
                      })}
                      {/* Huge Prefill Stall Block */}
                      <rect
                        x={arrivalX + 2}
                        y="46"
                        width={colocatedW}
                        height="40"
                        rx="5"
                        fill="var(--danger-soft)"
                        stroke="var(--danger)"
                        strokeWidth="1.8"
                      />
                      <text
                        x={arrivalX + 2 + colocatedW / 2}
                        y="64"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="750"
                        fill="var(--danger)"
                      >
                        U5 MONOLITHIC PREFILL ({schedState.ttftMs} ms)
                      </text>
                      <text
                        x={arrivalX + 2 + colocatedW / 2}
                        y="78"
                        textAnchor="middle"
                        fontSize="8.0"
                        fontFamily="var(--font-mono)"
                        fill="var(--danger)"
                      >
                        U1..U4 DECODE FROZEN — GENERATION STALL!
                      </text>

                      {/* Decode resumes late */}
                      {arrivalX + 8 + colocatedW < 755 &&
                        [0, 1, 2].map((i) => {
                          const rx = arrivalX + 8 + colocatedW + i * 24;
                          if (rx + 20 > 790) return null;
                          return (
                            <rect
                              key={i}
                              x={rx}
                              y="50"
                              width="20"
                              height="32"
                              rx="3"
                              fill="var(--ok-soft)"
                              stroke="var(--ok)"
                              strokeWidth="1.3"
                            />
                          );
                        })}

                      {/* User U1..U4 Stall Bar */}
                      <text x="104" y="122" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text)">
                        U1..U4 Users
                      </text>
                      <rect x="114" y="106" width={arrivalX - 117} height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x={114 + (arrivalX - 117) / 2} y="122" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                        22 ms
                      </text>
                      <rect
                        x={arrivalX + 2}
                        y="106"
                        width={colocatedW}
                        height="24"
                        rx="4"
                        fill="var(--danger-soft)"
                        stroke="var(--danger)"
                        strokeDasharray="4 2"
                      />
                      <text
                        x={arrivalX + 2 + colocatedW / 2}
                        y="122"
                        textAnchor="middle"
                        fontSize="8.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--danger)"
                      >
                        STALLED ({schedState.peakTpotMs} ms &gt; 30 ms SLO)
                      </text>
                    </>
                  )}

                  {schedMode === 'chunked' && (
                    <>
                      <text x="104" y="66" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text)">
                        GPU 0 (Shared)
                      </text>
                      <text x="104" y="79" textAnchor="end" fontSize="7.8" fill="var(--text-muted)">
                        Hybrid Batches
                      </text>

                      {preTicks.map((i) => {
                        const w = Math.max(10, (arrivalX - 116) / 5 - 3);
                        return (
                          <rect
                            key={i}
                            x={114 + i * (w + 3)}
                            y="50"
                            width={w}
                            height="32"
                            rx="3"
                            fill="var(--ok-soft)"
                            stroke="var(--ok)"
                            strokeWidth="1.3"
                          />
                        );
                      })}

                      {/* Piggybacked Chunks (all 4, 8, or 16 chunks of 512 tok + 4 decode tok per step) */}
                      {Array.from({ length: numChunks }, (_, idx) => {
                        const bx = arrivalX + 2 + idx * chunkStepPx;
                        return (
                          <g key={idx}>
                            <rect
                              x={bx}
                              y="46"
                              width={chunkW}
                              height="20"
                              rx="3"
                              fill="var(--warn-soft)"
                              stroke="var(--warn)"
                              strokeWidth="1.2"
                            />
                            <text
                              x={bx + chunkW / 2}
                              y="59"
                              textAnchor="middle"
                              fontSize={numChunks === 16 ? '6.4' : '7.3'}
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill="var(--warn)"
                            >
                              P{idx + 1}
                            </text>
                            <rect
                              x={bx}
                              y="68"
                              width={chunkW}
                              height="16"
                              rx="3"
                              fill="var(--ok-soft)"
                              stroke="var(--ok)"
                              strokeWidth="1.1"
                            />
                            <text
                              x={bx + chunkW / 2}
                              y="79"
                              textAnchor="middle"
                              fontSize={numChunks === 16 ? '5.8' : '6.8'}
                              fontFamily="var(--font-mono)"
                              fill="var(--ok)"
                            >
                              {numChunks === 16 ? 'Dec' : 'D1-4'}
                            </text>
                          </g>
                        );
                      })}

                      <text x="104" y="122" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--text)">
                        U1..U4 Users
                      </text>
                      <rect x="114" y="106" width={arrivalX - 117} height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x={114 + (arrivalX - 117) / 2} y="122" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                        22 ms
                      </text>
                      <rect
                        x={arrivalX + 2}
                        y="106"
                        width={chunkTotalW}
                        height="24"
                        rx="4"
                        fill="var(--warn-soft)"
                        stroke="var(--warn)"
                      />
                      <text
                        x={arrivalX + 2 + chunkTotalW / 2}
                        y="122"
                        textAnchor="middle"
                        fontSize="7.8"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--warn)"
                      >
                        {numChunks} Chunks · Stall-Free (~32 ms TPOT)
                      </text>
                    </>
                  )}

                  {schedMode === 'disaggregated' && (
                    <>
                      {/* Prefill Pool Row */}
                      <text x="104" y="60" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--accent)">
                        Prefill GPU
                      </text>
                      <text x="104" y="72" textAnchor="end" fontSize="7.6" fill="var(--text-muted)">
                        Compute Pool
                      </text>
                      <rect
                        x={arrivalX + 2}
                        y="45"
                        width={disaggPrefillW}
                        height="30"
                        rx="5"
                        fill="var(--accent-soft)"
                        stroke="var(--accent)"
                        strokeWidth="1.6"
                      />
                      <text
                        x={arrivalX + 2 + disaggPrefillW / 2}
                        y="64"
                        textAnchor="middle"
                        fontSize="8.3"
                        fontWeight="750"
                        fill="var(--accent)"
                      >
                        U5 Prefill ({disaggPrefillMs} ms)
                      </text>

                      {/* Async RDMA Transfer Band */}
                      <text x="104" y="96" textAnchor="end" fontSize="8.2" fontWeight="700" fill="var(--purple)">
                        RDMA Fabric
                      </text>
                      <rect
                        x={arrivalX + 2 + disaggPrefillW * 0.72}
                        y="83"
                        width="64"
                        height="18"
                        rx="4"
                        fill="var(--purple-soft)"
                        stroke="var(--purple)"
                        strokeWidth="1.4"
                      />
                      <text
                        x={arrivalX + 2 + disaggPrefillW * 0.72 + 32}
                        y="95"
                        textAnchor="middle"
                        fontSize="7.4"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--purple)"
                      >
                        KV {schedState.rdmaMs}ms
                      </text>

                      {/* Decode Pool Row (Uninterrupted!) */}
                      <text x="104" y="124" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--ok)">
                        Decode GPU
                      </text>
                      <text x="104" y="136" textAnchor="end" fontSize="7.6" fill="var(--text-muted)">
                        HBM BW Pool
                      </text>
                      {Array.from({ length: 24 }, (_, i) => {
                        const x = 114 + i * 28;
                        const u5Joined = x >= arrivalX + 6 + disaggPrefillW;
                        return (
                          <rect
                            key={i}
                            x={x}
                            y="110"
                            width="23"
                            height="26"
                            rx="3"
                            fill={u5Joined ? 'var(--teal-soft)' : 'var(--ok-soft)'}
                            stroke={u5Joined ? 'var(--teal)' : 'var(--ok)'}
                            strokeWidth="1.3"
                          />
                        );
                      })}
                      <text x="440" y="127" textAnchor="middle" fontSize="8.4" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
                        U1..U4 (+ U5 after RDMA): FLAT 18 ms TPOT · ZERO INTERFERENCE!
                      </text>
                    </>
                  )}

                  {/* Bottom TPOT SLO Comparison Strip */}
                  <rect x="112" y="156" width="678" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="124" y="177" fontSize="8.4" fontWeight="700" fill="var(--text-secondary)">
                    Active Decode TPOT trace (30ms SLO):
                  </text>
                  {schedState.tpotPoints.map((pt, idx) => {
                    const bx = 330 + idx * 49;
                    const bad = pt > 35;
                    const warn = pt > 30 && pt <= 35;
                    const color = bad ? 'var(--danger)' : warn ? 'var(--warn)' : 'var(--ok)';
                    return (
                      <g key={idx}>
                        <rect
                          x={bx}
                          y="163"
                          width="42"
                          height="20"
                          rx="4"
                          fill={bad ? 'var(--danger-soft)' : warn ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                          stroke={color}
                          strokeWidth="1.1"
                        />
                        <text x={bx + 21} y="176" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
                          {pt}ms
                        </text>
                      </g>
                    );
                  })}

                  {/* Animated Playhead */}
                  <line
                    className="sched-playhead"
                    x1="112"
                    y1="22"
                    x2="112"
                    y2="148"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    opacity="0"
                  />
                </svg>
              </div>
            );
          })()}

          <div className={`lab-banner lab-banner--${schedState.tone}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
              <Cpu size={15} style={{ flexShrink: 0 }} />
              <span>{schedState.summary}</span>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
