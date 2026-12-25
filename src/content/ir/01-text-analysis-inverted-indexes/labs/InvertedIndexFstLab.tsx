import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'fst-prefix' | 'pfor-outlier' | 'roaring-dispatch' | 'skip-intersection';

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  question: string;
  options: PredictOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'fst-prefix': {
    id: 'fst-prefix',
    shortLabel: '1. Lucene FST Lookup',
    title: 'Apache Lucene Finite-State Transducer (FST) Prefix & Suffix Sharing',
    subtitle: 'Dictionary terms: "bats" → 8, "cats" → 20, "cars" → 52 · Query = "cats"',
    question:
      'Trace query "cats" from start state S0 to final state F. What accumulated .tim disk byte offset does the FST return, and how many block seeks occur?',
    options: [
      { id: 'offset-20', label: 'Offset = 20 bytes (12 + 0 + 8 + 0), 1 block seek' },
      { id: 'offset-8', label: 'Offset = 8 bytes (final arc weight +8 only), 1 seek' },
      { id: 'offset-52', label: 'Offset = 52 bytes (follows r-branch), 3 disk seeks' },
      { id: 'offset-32', label: 'Offset = 32 bytes (sums every outgoing arc weight)' },
    ],
    correctOptionId: 'offset-20',
    stepSummaries: [
      'Inspect the minimal FST DAG for {"bats"→8, "cats"→20, "cars"→52}. Notice "ca" shares a prefix path and "-s" shares a suffix path. Predict the output for "cats".',
      'Step along the "cats" arcs: S0 --(c / +12)--> S2 --(a / +0)--> S3 --(t / +8)--> Ss --(s / +0)--> F. Unmatched "b" and "r" arcs are pruned immediately.',
      'Accumulate arc outputs along the single deterministic path: 12 + 0 + 8 + 0 = 20 bytes. Zero hash collisions and zero string allocations in RAM.',
      'Verdict: FST returns offset = 20 bytes in O(|term|) CPU steps, enabling a single direct seek into the disk .tim postings block.',
    ],
    verdictSummary:
      'Path S0 → S2 → S3 → Ss → F accumulates 12 + 0 + 8 + 0 = 20 bytes; prefix ("ca") and suffix ("-s") sharing keeps the entire index dictionary resident in RAM.',
  },
  'pfor-outlier': {
    id: 'pfor-outlier',
    shortLabel: '2. FOR vs. PFOR-DELTA',
    title: 'Frame-of-Reference (FOR) vs. Patched Frame-of-Reference (PFOR-DELTA)',
    subtitle: '128-gap block: 127 gaps ∈ [1, 7] (3 bits) + 1 outlier gap[74] = 9,500 (14 bits)',
    question:
      'With 127 tiny gaps (≤ 7, needing 3 bits) and 1 outlier gap = 9,500 (14 bits), what total block size (4 B header + payload) does PFOR-DELTA achieve vs. plain FOR?',
    options: [
      { id: 'pfor-56', label: 'FOR = 228 B vs. PFOR-DELTA = 56 B (4.1× smaller)' },
      { id: 'pfor-228', label: 'Both FOR and PFOR-DELTA require 228 B (14-bit width)' },
      { id: 'pfor-48', label: 'FOR = 52 B vs. PFOR-DELTA = 48 B (3-bit fixed width)' },
      { id: 'pfor-512', label: 'FOR = 512 B (32-bit ints) vs. PFOR-DELTA = 228 B' },
    ],
    correctOptionId: 'pfor-56',
    stepSummaries: [
      'Inspect the 128-gap posting block. One extreme gap (9,500) sits at index 74 while 127 gaps are ≤ 7. Predict the byte footprint under FOR vs. PFOR-DELTA.',
      'Plain FOR must choose b = ⌈log2(9500 + 1)⌉ = 14 bits for EVERY slot: 128 × 14 / 8 = 224 B payload + 4 B header = 228 B (1,408 wasted high bits).',
      'PFOR-DELTA locks b = 3 bits for all 128 slots (48 B) and writes a single 4 B exception patch (idx=74, val=9500) at the block tail: 4 + 48 + 4 = 56 B.',
      'Verdict: Isolating the single outlier into a 4 B tail patch cuts block size from 228 B to 56 B (4.07× compression) while keeping branchless SIMD unpack.',
    ],
    verdictSummary:
      'FOR = 4 B + (128 × 14)/8 = 228 B; PFOR-DELTA = 4 B + (128 × 3)/8 + 4 B exception = 56 B — saving 172 bytes per block.',
  },
  'roaring-dispatch': {
    id: 'roaring-dispatch',
    shortLabel: '3. Roaring Containers',
    title: 'Roaring Bitmap 16-Bit Chunk Container Dispatch (|C| = 4,096 Crossover)',
    subtitle: '32-bit docID split: [31:16] Chunk Key | [15:0] 16-bit Offset (65,536 universe)',
    question:
      'At the |C| = 4,096 crossover, which containers and byte sizes does Roaring choose for Chunk 0x0003 (420 sparse docs) and Chunk 0x0004 (18,000 scattered docs)?',
    options: [
      { id: 'arr-bmp', label: 'Array (840 B) for 420 docs; Bitmap (8,192 B) for 18,000' },
      { id: 'bmp-arr', label: 'Bitmap (8,192 B) for 420 docs; Array (36,000 B) for 18,000' },
      { id: 'both-bmp', label: 'Bitmap (8,192 B) for both chunks unconditionally' },
      { id: 'both-run', label: 'Run container (6 B) for both sparse and scattered sets' },
    ],
    correctOptionId: 'arr-bmp',
    stepSummaries: [
      'Inspect three 65,536-ID chunks: Chunk 0x0003 (420 sparse docs), Chunk 0x0004 (18,000 scattered docs), and Chunk 0x0005 (contiguous [1000..5999]). Predict container dispatch.',
      'Compare sizes at the 4,096 crossover: sorted uint16[] takes 2 × |C| bytes; a 65,536-bit bitmap always takes 8,192 bytes (1,024 × uint64). They cross at |C| = 4,096.',
      'Chunk 0x0003 (420 < 4,096) picks Array = 840 B. Chunk 0x0004 (18,000 ≥ 4,096) picks Bitmap = 8,192 B. Chunk 0x0005 picks Run = 6 B for 1 contiguous span.',
      'Verdict: Hybrid dispatch caps per-chunk memory at 8 KB while using sorted-gallop for Array∩Bitmap and bitwise AND for Bitmap∩Bitmap.',
    ],
    verdictSummary:
      'Chunk 0x0003 uses Array (420 × 2 B = 840 B); Chunk 0x0004 uses Bitmap (8,192 B vs. 36 KB Array); Chunk 0x0005 uses Run (6 B).',
  },
  'skip-intersection': {
    id: 'skip-intersection',
    shortLabel: '4. Skip-List advance()',
    title: 'Posting Skip-List Block Skipping During Conjunction (AND) Intersection',
    subtitle: 'Rare "roaring" = [12, 410, 892] driving advance(target) over dense "lucene" (8 blocks)',
    question:
      'Rare term "roaring" ([12, 410, 892]) calls advance(target) on dense term "lucene" (8 blocks of 128 docs). How many blocks are decompressed vs. skipped?',
    options: [
      { id: 'decomp-3-skip-5', label: '3 blocks decompressed (0, 3, 6); 5 blocks skipped' },
      { id: 'decomp-8-skip-0', label: 'All 8 blocks decompressed linearly (0 skipped)' },
      { id: 'decomp-5-skip-3', label: '5 blocks decompressed (0..4); 3 tail blocks skipped' },
      { id: 'decomp-1-skip-7', label: 'Only 1 block decompressed; skip list stores all docIDs' },
    ],
    correctOptionId: 'decomp-3-skip-5',
    stepSummaries: [
      'Inspect the 8 compressed SIMD-BP128 blocks of "lucene" with skip-table maxDocIDs [127, 255, 383, 511, 639, 767, 895, 1023] and rare driver "roaring" [12, 410, 892].',
      'First posting 12 probes Block 0 (max=127 ≥ 12) → unpack Block 0, match 12. Next rare posting 410 triggers advance(410) in the skip metadata table.',
      'Skip table rejects Block 1 (255 < 410) and Block 2 (383 < 410) without unpacking, jumping directly to Block 3 (511 ≥ 410). Next 892 skips Blocks 4 & 5 to land on Block 6 (895).',
      'Verdict: Rare-first leapfrogging unpacks only Blocks 0, 3, and 6 (3 blocks) and skips Blocks 1, 2, 4, 5, and trailing Block 7 (5 blocks skipped).',
    ],
    verdictSummary:
      '3 blocks unpacked (0, 3, 6) and 5 blocks skipped (1, 2, 4, 5, 7) — saving 62.5% of SIMD decompression bandwidth.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trace Structure',
  '3. Compute Cost / State',
  '4. Verdict',
] as const;

export function InvertedIndexFstLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('fst-prefix');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ir-lab-anim',
        { opacity: 0.52, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showCost = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;

  const renderSvg = () => {
    if (presetId === 'fst-prefix') {
      return (
        <svg
          viewBox="0 0 840 278"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Apache Lucene Finite-State Transducer graph for bats, cats, and cars showing edge labels above and below connectors and summed arc weights"
        >
          <defs>
            <marker id="ir-lab-fst-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
            <marker id="ir-lab-fst-arr-hi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          <rect x="10" y="10" width="820" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
            Minimal FST Term Dictionary · Query Path Highlighted for &quot;cats&quot;
          </text>
          <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Prefix sharing: &quot;ca-&quot; (S0→S2→S3) · Suffix sharing: &quot;-s&quot; (Ss→F)
          </text>

          {/* Edges (drawn before nodes, with label pills clear above/below connectors) */}
          {/* S0 (95,120) -> S1 (245,86): b / +0 */}
          <line x1="121" y1="114" x2="215" y2="92" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#ir-lab-fst-arr)" />
          <rect x="142" y="72" width="54" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="169" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            b / +0
          </text>

          {/* S0 (95,120) -> S2 (245,182): c / +12 */}
          <line
            x1="121"
            y1="130"
            x2="215"
            y2="174"
            stroke={showTrace ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={showTrace ? '2.6' : '1.9'}
            markerEnd={showTrace ? 'url(#ir-lab-fst-arr-hi)' : 'url(#ir-lab-fst-arr)'}
          />
          <rect x="132" y="168" width="60" height="20" rx="5" fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--ok)' : 'var(--border)'} />
          <text x="162" y="181" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--ok)' : 'var(--text)'}>
            c / +12
          </text>

          {/* S1 (245,86) -> Sts (405,86): a / +0 */}
          <line x1="275" y1="86" x2="371" y2="86" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#ir-lab-fst-arr)" />
          <rect x="296" y="57" width="54" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="323" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            a / +0
          </text>

          {/* S2 (245,182) -> S3 (405,182): a / +0 */}
          <line
            x1="275"
            y1="182"
            x2="371"
            y2="182"
            stroke={showTrace ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={showTrace ? '2.6' : '1.9'}
            markerEnd={showTrace ? 'url(#ir-lab-fst-arr-hi)' : 'url(#ir-lab-fst-arr)'}
          />
          <rect x="296" y="198" width="54" height="20" rx="5" fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--ok)' : 'var(--border)'} />
          <text x="323" y="211" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--ok)' : 'var(--text)'}>
            a / +0
          </text>

          {/* Sts (405,86) -> Ss (575,134): t / +8 */}
          <line x1="435" y1="94" x2="543" y2="124" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#ir-lab-fst-arr)" />
          <rect x="466" y="75" width="54" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="493" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            t / +8
          </text>

          {/* S3 (405,182) -> Ss (575,134): t / +8 (upper curved/angled path) */}
          <path
            d="M 435 170 Q 492 128 543 134"
            fill="none"
            stroke={showTrace ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={showTrace ? '2.6' : '1.9'}
            markerEnd={showTrace ? 'url(#ir-lab-fst-arr-hi)' : 'url(#ir-lab-fst-arr)'}
          />
          <rect x="456" y="122" width="54" height="20" rx="5" fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--ok)' : 'var(--border)'} />
          <text x="483" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--ok)' : 'var(--text)'}>
            t / +8
          </text>

          {/* S3 (405,182) -> Ss (575,134): r / +40 (lower arc) */}
          <path d="M 433 196 Q 505 228 557 158" fill="none" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#ir-lab-fst-arr)" />
          <rect x="466" y="210" width="62" height="20" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="497" y="223" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            r / +40
          </text>

          {/* Ss (575,134) -> F (740,134): s / +0 */}
          <line
            x1="605"
            y1="134"
            x2="704"
            y2="134"
            stroke={showTrace ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth={showTrace ? '2.6' : '1.9'}
            markerEnd={showTrace ? 'url(#ir-lab-fst-arr-hi)' : 'url(#ir-lab-fst-arr)'}
          />
          <rect x="628" y="102" width="54" height="20" rx="5" fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--ok)' : 'var(--border)'} />
          <text x="655" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--ok)' : 'var(--text)'}>
            s / +0
          </text>

          {/* State Nodes */}
          {[
            { id: 'S0', x: 95, y: 120, active: true, sub: 'start' },
            { id: 'S1', x: 245, y: 86, active: false, sub: 'b-' },
            { id: 'S2', x: 245, y: 182, active: showTrace, sub: 'c-' },
            { id: 'Sts', x: 405, y: 86, active: false, sub: 'ba-' },
            { id: 'S3', x: 405, y: 182, active: showTrace, sub: 'ca-' },
            { id: 'Ss', x: 575, y: 134, active: showTrace, sub: '*-s' },
            { id: 'F', x: 740, y: 134, active: showTrace, sub: 'accept' },
          ].map((n) => (
            <g key={n.id} className="ir-lab-anim">
              <rect
                x={n.x - 28}
                y={n.y - 20}
                width="56"
                height="40"
                rx="10"
                fill={n.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={n.active ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth={n.active ? '2.2' : '1.5'}
              />
              {n.id === 'F' && (
                <rect x={n.x - 23} y={n.y - 15} width="46" height="30" rx="7" fill="none" stroke={n.active ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.2" />
              )}
              <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {n.id}
              </text>
            </g>
          ))}

          {/* Cost / Offset Pill at Bottom */}
          <rect x="26" y="234" width="788" height="24" rx="6" fill={showCost ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showCost ? 'var(--ok-border)' : 'var(--border)'} />
          <text x="420" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? 'var(--ok)' : 'var(--text-muted)'}>
            {showCost
              ? 'Accumulated .tim offset for "cats" = 12 + 0 + 8 + 0 = 20 B  (vs. "bats" = 8 B, "cars" = 52 B)'
              : 'Trace "cats" along S0 → S2 → S3 → Ss → F and sum the arc weights (+w) along the path'}
          </text>
        </svg>
      );
    }

    if (presetId === 'pfor-outlier') {
      return (
        <svg
          viewBox="0 0 840 270"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Comparison of Frame-of-Reference versus Patched Frame-of-Reference Delta compression on a 128-gap block with one 9,500 outlier"
        >
          <rect x="10" y="10" width="820" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
            128-Integer Posting Gap Block: [2, 1, 3, 5, 2, ..., gap[74] = 9,500, ..., 4, 2]
          </text>
          <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            127 regular gaps fit in 3 bits (0..7) · 1 outlier gap requires 14 bits (2¹³ &lt; 9,500 &lt; 2¹⁴)
          </text>

          {/* Row A: Plain FOR */}
          <text x="26" y="84" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--danger)' : 'var(--text)'}>
            A. Plain FOR (b = 14 bits)
          </text>
          <rect x="26" y="94" width="66" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="59" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Header
          </text>
          <text x="59" y="129" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            4 B (b=14)
          </text>

          <rect
            x="100"
            y="94"
            width="570"
            height="44"
            rx="6"
            fill={showTrace ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={showTrace ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.7"
            className="ir-lab-anim"
          />
          <text x="385" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            128 slots × 14 bits/slot = 224 Bytes (11 wasted high bits on 127 slots!)
          </text>
          <text x="385" y="130" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={showTrace ? 'var(--danger)' : 'var(--text-muted)'}>
            1 single outlier at index 74 forces bit-width b = 14 across the entire block
          </text>

          <rect x="680" y="94" width="132" height="44" rx="6" fill={showCost ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={showCost ? 'var(--danger)' : 'var(--border)'} />
          <text x="746" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? 'var(--danger)' : 'var(--text-muted)'}>
            {showCost ? 'Total = 228 B' : 'Total = ? B'}
          </text>

          {/* Row B: PFOR-DELTA */}
          <text x="26" y="172" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? 'var(--ok)' : 'var(--text)'}>
            B. PFOR-DELTA (b = 3 bits + 1 Exception Patch)
          </text>
          <rect x="26" y="182" width="66" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="59" y="202" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Header
          </text>
          <text x="59" y="217" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            4 B (b=3)
          </text>

          <rect
            x="100"
            y="182"
            width="210"
            height="44"
            rx="6"
            fill={showCost ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={showCost ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.7"
            className="ir-lab-anim"
          />
          <text x="205" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            128 × 3 bits = 48 B
          </text>
          <text x="205" y="217" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            branchless SIMD unpack
          </text>

          <rect
            x="318"
            y="182"
            width="214"
            height="44"
            rx="6"
            fill={showCost ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
            stroke={showCost ? 'var(--warn)' : 'var(--border-strong)'}
            strokeWidth="1.7"
            className="ir-lab-anim"
          />
          <text x="425" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Patch: (idx=74, val=9500)
          </text>
          <text x="425" y="217" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            1 × 4 Bytes tail exception
          </text>

          <rect x="680" y="182" width="132" height="44" rx="6" fill={showCost ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showCost ? 'var(--ok)' : 'var(--border)'} />
          <text x="746" y="208" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? 'var(--ok)' : 'var(--text-muted)'}>
            {showCost ? 'Total = 56 B' : 'Total = ? B'}
          </text>
        </svg>
      );
    }

    if (presetId === 'roaring-dispatch') {
      const chunks = [
        {
          key: 'Chunk 0x0003',
          card: '|C| = 420 sparse',
          kind: 'Array Container',
          detail: 'sorted uint16[420]',
          bytes: '840 B',
          tone: 'accent',
        },
        {
          key: 'Chunk 0x0004',
          card: '|C| = 18,000 scattered',
          kind: 'Bitmap Container',
          detail: 'uint64[1024] (65,536 bits)',
          bytes: '8,192 B',
          tone: 'purple',
        },
        {
          key: 'Chunk 0x0005',
          card: '|C| = 5,000 [1000..5999]',
          kind: 'Run Container',
          detail: '1 run (start=1000, len=4999)',
          bytes: '6 B',
          tone: 'ok',
        },
      ] as const;

      return (
        <svg
          viewBox="0 0 840 270"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Roaring Bitmap hybrid container dispatch across three 65,536-ID chunks selecting Array, Bitmap, and Run containers"
        >
          <rect x="10" y="10" width="820" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
            Roaring Bitmap Hybrid Container Dispatch (Threshold |C| = 4,096 per 16-bit Chunk)
          </text>
          <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Break-even math: 2 × |C| = 8,192 B  ⇒  |C| = 4,096 (Array below 4,096, Bitmap at/above 4,096, Run for RLE spans)
          </text>

          {chunks.map((c, idx) => {
            const x = 26 + idx * 268;
            const fill =
              c.tone === 'ok' ? 'var(--ok-soft)' : c.tone === 'purple' ? 'var(--purple-soft)' : 'var(--accent-soft)';
            const stroke =
              c.tone === 'ok' ? 'var(--ok)' : c.tone === 'purple' ? 'var(--purple)' : 'var(--accent)';
            return (
              <g key={c.key} className="ir-lab-anim">
                <rect x={x} y="68" width="252" height="174" rx="8" fill={showTrace ? fill : 'var(--bg-subtle)'} stroke={showTrace ? stroke : 'var(--border-strong)'} strokeWidth="1.7" />
                <text x={x + 14} y="92" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {c.key}
                </text>
                <text x={x + 14} y="110" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {c.card}
                </text>
                <line x1={x + 14} y1="122" x2={x + 238} y2="122" stroke="var(--border)" />
                <text x={x + 14} y="144" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showTrace ? stroke : 'var(--text-muted)'}>
                  {showTrace ? c.kind : 'Container: ?'}
                </text>
                <text x={x + 14} y="164" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showTrace ? c.detail : 'Waiting for step 2...'}
                </text>
                <rect x={x + 14} y="186" width="224" height="36" rx="6" fill="var(--bg-elevated)" stroke={showCost ? stroke : 'var(--border)'} />
                <text x={x + 126} y="209" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? stroke : 'var(--text-muted)'}>
                  {showCost ? `Size = ${c.bytes}` : 'Size = ? B'}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // Preset 4: skip-intersection
    const blocks = [
      { id: 0, max: 127, state: 'unpack', hit: 'match 12' },
      { id: 1, max: 255, state: 'skip', hit: 'skip' },
      { id: 2, max: 383, state: 'skip', hit: 'skip' },
      { id: 3, max: 511, state: 'unpack', hit: 'match 410' },
      { id: 4, max: 639, state: 'skip', hit: 'skip' },
      { id: 5, max: 767, state: 'skip', hit: 'skip' },
      { id: 6, max: 895, state: 'unpack', hit: 'match 892' },
      { id: 7, max: 1023, state: 'skip', hit: 'tail skip' },
    ];

    return (
      <svg
        viewBox="0 0 840 274"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Posting skip-list advance leaps from rare term roaring over 8 compressed blocks of dense term lucene"
      >
        <defs>
          <marker id="ir-lab-skip-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        <rect x="10" y="10" width="820" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Conjunction Intersection: &quot;roaring&quot; [12, 410, 892] AND &quot;lucene&quot; [8 × 128-doc SIMD-BP128 Blocks]
        </text>
        <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Skip metadata array maxDocID[] enables advance(target) without decompressing skipped blocks
        </text>

        {/* Rare driver pills */}
        <text x="26" y="84" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Driver (&quot;roaring&quot;):
        </text>
        {[
          { val: 12, targetBlockX: 74 },
          { val: 410, targetBlockX: 368 },
          { val: 892, targetBlockX: 662 },
        ].map((d) => (
          <g key={d.val}>
            <rect x={d.targetBlockX - 28} y="64" width="56" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x={d.targetBlockX} y="81" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {d.val}
            </text>
            {showTrace && (
              <line
                x1={d.targetBlockX}
                y1="90"
                x2={d.targetBlockX}
                y2="132"
                stroke="var(--ok)"
                strokeWidth="2"
                markerEnd="url(#ir-lab-skip-arr)"
                className="ir-lab-anim"
              />
            )}
          </g>
        ))}

        {/* Jump pills above skip arcs */}
        {showCost && (
          <g className="ir-lab-anim">
            <path d="M 96 138 Q 220 96 346 138" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#ir-lab-skip-arr)" />
            <rect x="172" y="96" width="98" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="221" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              advance(410)
            </text>

            <path d="M 390 138 Q 515 96 640 138" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#ir-lab-skip-arr)" />
            <rect x="466" y="96" width="98" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="515" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              advance(892)
            </text>
          </g>
        )}

        {/* 8 Blocks */}
        {blocks.map((b, idx) => {
          const x = 30 + idx * 98;
          const isUnpack = showTrace && b.state === 'unpack';
          const isSkip = showCost && b.state === 'skip';
          return (
            <g key={b.id} className="ir-lab-anim">
              <rect
                x={x}
                y="140"
                width="88"
                height="72"
                rx="7"
                fill={isUnpack ? 'var(--ok-soft)' : isSkip ? 'var(--bg-subtle)' : 'var(--bg-elevated)'}
                stroke={isUnpack ? 'var(--ok)' : isSkip ? 'var(--border)' : 'var(--border-strong)'}
                strokeWidth={isUnpack ? '2' : '1.4'}
                opacity={isSkip ? 0.55 : 1}
              />
              <text x={x + 44} y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Blk {b.id}
              </text>
              <text x={x + 44} y="177" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                max={b.max}
              </text>
              <text
                x={x + 44}
                y="198"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isUnpack ? 'var(--ok)' : isSkip ? 'var(--text-faint)' : 'var(--text-muted)'}
              >
                {showTrace ? (isUnpack ? b.hit : showCost ? 'SKIPPED' : '…') : 'packed'}
              </text>
            </g>
          );
        })}

        <rect x="26" y="226" width="788" height="24" rx="6" fill={showCost ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showCost ? 'var(--ok-border)' : 'var(--border)'} />
        <text x="420" y="242" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showCost ? 'var(--ok)' : 'var(--text-muted)'}>
          {showCost
            ? 'Decompressed = 3 blocks (Blk 0, Blk 3, Blk 6) · Skipped = 5 blocks (62.5% SIMD unpack savings)'
            : 'Predict how many of the 8 SIMD-BP128 blocks must be unpacked vs. skipped'}
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Search Index Lab: Lucene FST, PFOR-DELTA & Roaring Bitmaps"
      badge="Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Navigation Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Predict before stepping:</strong> {preset.question}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.78rem', flexWrap: 'wrap', gap: '0.35rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitle}
            </span>
          </div>
          {renderSvg()}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {!showVerdict && prediction !== null && (
                <AlertTriangle size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div className="mono" style={{ fontSize: '0.78rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong> {preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — compare with trace'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
