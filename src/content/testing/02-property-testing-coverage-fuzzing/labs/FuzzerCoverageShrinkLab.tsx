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
  Shrink,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'magic-byte-stall' | 'uaf-hitcount' | 'pbt-choice-shrink' | 'edge-collision';

interface BitmapCell {
  slot: string;
  edge: string;
  hits: number;
  bucket: string;
  state: 'empty' | 'seen' | 'novel' | 'collision';
}

interface CfgNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
}

interface PredictOption {
  id: string;
  label: string;
}

interface FuzzPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeTag: string;
  questionStem: string;
  options: PredictOption[];
  truth: string;
  metrics: {
    execPerSec: string;
    corpusSize: string;
    edgeCov: string;
    sanitizer: string;
  };
  seedInput: string;
  mutatedInput: string;
  shrunkInput: string;
  nodes: CfgNode[];
  edges: { from: string; to: string; stepMin: number; fault?: boolean }[];
  stepBitmaps: [BitmapCell[], BitmapCell[], BitmapCell[], BitmapCell[]];
  stepSummaries: [string, string, string, string];
  verdictTitle: string;
  verdictDetail: string;
}

const PRESETS: Record<PresetId, FuzzPreset> = {
  'magic-byte-stall': {
    id: 'magic-byte-stall',
    shortLabel: '1. Magic Header Wall',
    title: '32-Bit Magic Constant Stall: Random Byte-Flips vs. CmpLog',
    modeTag: 'Coverage-Guided + CmpLog',
    questionStem:
      'Starting from seed "AAAA", naive bit-flip mutations run 10,000 times/sec yet fail to reach B2. Predict why edge-bitmap guidance stalls here:',
    options: [
      { id: 'flat-feedback', label: '32-bit equality gives flat bitmap feedback (2^-32 odds)' },
      { id: 'bitmap-overflow', label: '64 KB bitmap overflows after 256 runs' },
      { id: 'asan-blocks', label: 'AddressSanitizer suppresses edge callbacks' },
      { id: 'tmin-deletes', label: 'Queue minimization deletes the initial seed' },
    ],
    truth: 'flat-feedback',
    metrics: {
      execPerSec: '11,400 exec/s',
      corpusSize: '1 → 3 inputs',
      edgeCov: '2 / 5 edges → 5 / 5',
      sanitizer: 'UBSan: signed int overflow',
    },
    seedInput: '"AAAA\\x00\\x00\\x00\\x04..." (24 B)',
    mutatedInput: '"PNG!\\x7f\\xff\\xff\\xffdeadbeef..." (24 B)',
    shrunkInput: '"PNG!\\x7f\\xff\\xff\\xff" (8 B)',
    nodes: [
      { id: 'B0', label: 'B0: parse_hdr()', sub: 'len >= 8', x: 24, y: 38, w: 112, tone: 'ok' },
      { id: 'B1', label: 'B1: hdr == PNG!', sub: '0x504E4721', x: 162, y: 38, w: 116, tone: 'warn' },
      { id: 'B2', label: 'B2: read_len()', sub: 'n = i32(buf+4)', x: 162, y: 128, w: 116, tone: 'accent' },
      { id: 'B3', label: 'B3: n * 4 + 16', sub: 'UBSan CRASH!', x: 24, y: 128, w: 112, tone: 'danger' },
    ],
    edges: [
      { from: 'B0', to: 'B1', stepMin: 0 },
      { from: 'B1', to: 'B2', stepMin: 2 },
      { from: 'B2', to: 'B3', stepMin: 2, fault: true },
    ],
    stepBitmaps: [
      [
        { slot: '0x104A', edge: 'B0→B1', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x2B90', edge: 'B1→err', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x4E12', edge: 'B1→B2', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0x7C08', edge: 'B2→B3', hits: 0, bucket: '0x00', state: 'empty' },
      ],
      [
        { slot: '0x104A', edge: 'B0→B1', hits: 255, bucket: '0x80', state: 'seen' },
        { slot: '0x2B90', edge: 'B1→err', hits: 255, bucket: '0x80', state: 'seen' },
        { slot: '0x4E12', edge: 'B1→B2', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0x7C08', edge: 'B2→B3', hits: 0, bucket: '0x00', state: 'empty' },
      ],
      [
        { slot: '0x104A', edge: 'B0→B1', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x2B90', edge: 'B1→err', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0x4E12', edge: 'B1→B2', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: '0x7C08', edge: 'B2→B3', hits: 1, bucket: '0x01', state: 'novel' },
      ],
      [
        { slot: '0x104A', edge: 'B0→B1', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x4E12', edge: 'B1→B2', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x7C08', edge: 'B2→B3', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: '0xFFFF', edge: 'UBSan', hits: 1, bucket: 'TRAP', state: 'novel' },
      ],
    ],
    stepSummaries: [
      'Inspect the Control-Flow Graph (CFG) and initial 24-byte seed "AAAA...". B1 checks all 4 magic bytes in a single cmp instruction. Predict why naive edge feedback stalls.',
      'After 10,000 byte-flip mutations, every mutant hits B1→err (slot 0x2B90, saturated bucket 128+). Zero new virgin_bits are flipped, so the queue never learns partial progress!',
      'Enabling Comparison Logging (CmpLog) / dictionary token "PNG!" solves B1→B2 (slot 0x4E12 = novel!), saves the mutant to queue, then mutates bytes 4..7 to 0x7fffffff -> B3 UBSan trap!',
      'Delta-Debugging minimization (afl-tmin) strips 16 trailing padding bytes while preserving the UBSan integer-overflow crash, shrinking 24 B down to 8-byte minimal witness "PNG!\\x7f\\xff\\xff\\xff".',
    ],
    verdictTitle: 'Flat Gradient Solved by CmpLog + Sanitizer Trap',
    verdictDetail:
      'All-or-nothing 32-bit comparisons give coverage bitmaps zero partial credit (2^-32). CmpLog/LAF-Intel splits comparisons so coverage guides byte-by-byte, then UBSan catches silent UB and DDMin shrinks the witness.',
  },
  'uaf-hitcount': {
    id: 'uaf-hitcount',
    shortLabel: '2. Hit-Count Buckets & UAF',
    title: 'Power-of-2 Hit-Count Buckets + AddressSanitizer Heap Use-After-Free',
    modeTag: 'Hit Buckets + ASan',
    questionStem:
      'Seed "AAAA" executes loop edge B1→B1 4 times (bucket [4..7]). Mutant M1 runs 5 iterations and M2 runs 8 iterations. Predict which mutant AFL++ saves to the queue:',
    options: [
      { id: 'bucket-8', label: 'Only M2 (8 hits) — crosses into the [8..15] bucket' },
      { id: 'both-saved', label: 'Both M1 and M2 — every exact hit count is unique' },
      { id: 'neither-saved', label: 'Neither M1 nor M2 — B1→B1 was already visited once' },
      { id: 'only-m1', label: 'Only M1 (5 hits) — AFL++ caps loops at 5 iterations' },
    ],
    truth: 'bucket-8',
    metrics: {
      execPerSec: '6,200 exec/s (ASan)',
      corpusSize: '1 → 2 → CRASH',
      edgeCov: 'Bucket 0x08 → 0x10',
      sanitizer: 'ASan: heap-use-after-free',
    },
    seedInput: '"AAAA" (4 loop iters)',
    mutatedInput: '"AAAAAFUU" (8 iters, F+U)',
    shrunkInput: '"AFU" (3 B: Alloc, Free, Use)',
    nodes: [
      { id: 'B0', label: 'B0: cmd_loop()', sub: 'for c in buf', x: 24, y: 38, w: 112, tone: 'ok' },
      { id: 'B1', label: 'B1: op == "A"', sub: 'ptr = malloc(16)', x: 162, y: 38, w: 116, tone: 'accent' },
      { id: 'B2', label: 'B2: op == "F"', sub: 'free(ptr) [keep!]', x: 162, y: 128, w: 116, tone: 'warn' },
      { id: 'B3', label: 'B3: op == "U"', sub: '*ptr = 1 (ASan!)', x: 24, y: 128, w: 112, tone: 'danger' },
    ],
    edges: [
      { from: 'B0', to: 'B1', stepMin: 0 },
      { from: 'B1', to: 'B2', stepMin: 2 },
      { from: 'B2', to: 'B3', stepMin: 2, fault: true },
    ],
    stepBitmaps: [
      [
        { slot: '0x091C', edge: 'B0→B1 (loop)', hits: 4, bucket: '0x08 [4..7]', state: 'seen' },
        { slot: '0x33D1', edge: 'B1→B2 (Free)', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0x5A04', edge: 'B2→B3 (Use)', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0xFF00', edge: 'ASan Shadow', hits: 0, bucket: '0x00 (valid)', state: 'empty' },
      ],
      [
        { slot: '0x091C', edge: 'M1 (5 hits)', hits: 5, bucket: '0x08 [4..7]', state: 'seen' },
        { slot: '0x091C', edge: 'M2 (8 hits)', hits: 8, bucket: '0x10 [8..15]', state: 'novel' },
        { slot: '0x33D1', edge: 'B1→B2 (Free)', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: '0x5A04', edge: 'B2→B3 (Use)', hits: 0, bucket: '0x00', state: 'empty' },
      ],
      [
        { slot: '0x091C', edge: 'B0→B1', hits: 6, bucket: '0x08 [4..7]', state: 'seen' },
        { slot: '0x33D1', edge: 'B1→B2 (Free)', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: '0x5A04', edge: 'B2→B3 (Use)', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: '0xFF00', edge: 'ASan Shadow', hits: 1, bucket: '0xfd (FREED)', state: 'novel' },
      ],
      [
        { slot: '0x091C', edge: 'B0→B1', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x33D1', edge: 'B1→B2 (Free)', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: '0x5A04', edge: 'B2→B3 (Use)', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: '0xFF00', edge: 'ASan Shadow', hits: 1, bucket: '0xfd TRAP', state: 'novel' },
      ],
    ],
    stepSummaries: [
      'Seed "AAAA" executes loop edge B0→B1 4 times, setting bucket 0x08 ([4..7] hits) in trace_bits. Predict whether M1 (5 hits) or M2 (8 hits) flips a new bit in virgin_bits.',
      'M1 (5 hits) maps to the exact same bucket 0x08 ([4..7]) and is discarded to avoid loop-length queue explosion. M2 (8 hits) crosses into bucket 0x10 ([8..15]) and IS saved!',
      'Mutating M2 yields "AAAAAFUU": B2 frees ptr without nulling it, ASan paints ptr’s 8-byte shadow byte with 0xfd (freed heap), and B3’s store traps immediately with heap-use-after-free!',
      'Test-case minimization (afl-tmin) deletes the 5 redundant "A" allocations and duplicate "U", yielding minimal 3-byte reproducer "AFU" (Alloc → Free → Use).',
    ],
    verdictTitle: '8-Bucket Loop Compression + ASan Shadow Trap',
    verdictDetail:
      'Power-of-2 hit buckets (1, 2, 3, 4–7, 8–15, 16–31, 32–127, 128+) track coarse loop regimes without saving 1,000 variants. ASan’s 1:8 shadow memory (0xfd) turns silent dangling-pointer corruption into an instant crash.',
  },
  'pbt-choice-shrink': {
    id: 'pbt-choice-shrink',
    shortLabel: '3. Hypothesis Choice Shrink',
    title: 'Integrated Shrinking via Choice Sequences (Hypothesis Conjecture)',
    modeTag: 'PBT · Choice Shrinking',
    questionStem:
      'st.lists(st.integers(-50, 50)).filter(len >= 2) finds failing xs = [42, -17, 99, 99, 13] (adjacent equal bug). How does Hypothesis shrink xs without breaking filter(len >= 2)?',
    options: [
      { id: 'choice-seq', label: 'Shrinks the PRNG byte choice stream & replays generator' },
      { id: 'ast-delete', label: 'Deletes items from xs directly, bypassing .filter()' },
      { id: 'afl-bitmap', label: 'Hashes xs through AFL++ 64 KB XOR trace_bits' },
      { id: 'ubsan-trap', label: 'Injects UBSan redzones around Python list elements' },
    ],
    truth: 'choice-seq',
    metrics: {
      execPerSec: '3,800 examples/s',
      corpusSize: '5 elems → 2 elems',
      edgeCov: '1-minimal witness',
      sanitizer: 'AssertionError: adj dup',
    },
    seedInput: 'choices: [5, 42, -17, 99, 99, 13]',
    mutatedInput: 'pass1: [3, 99, 99, 13] → [2, 99, 99]',
    shrunkInput: 'choices: [2, 0, 0] ⇒ xs = [0, 0]',
    nodes: [
      { id: 'B0', label: 'B0: Choice Stream', sub: 'bytes -> PRNG', x: 24, y: 38, w: 114, tone: 'accent' },
      { id: 'B1', label: 'B1: Build List', sub: 'draw len & ints', x: 162, y: 38, w: 116, tone: 'ok' },
      { id: 'B2', label: 'B2: .filter()', sub: 'len(xs) >= 2', x: 162, y: 128, w: 116, tone: 'warn' },
      { id: 'B3', label: 'B3: Property!', sub: 'no_adj_eq(xs)', x: 24, y: 128, w: 114, tone: 'danger' },
    ],
    edges: [
      { from: 'B0', to: 'B1', stepMin: 0 },
      { from: 'B1', to: 'B2', stepMin: 1 },
      { from: 'B2', to: 'B3', stepMin: 2, fault: true },
    ],
    stepBitmaps: [
      [
        { slot: 'c[0]', edge: 'list_len draw', hits: 5, bucket: 'len=5', state: 'seen' },
        { slot: 'c[1..2]', edge: '42, -17', hits: 2, bucket: 'prefix', state: 'seen' },
        { slot: 'c[3..4]', edge: '99, 99', hits: 2, bucket: 'adj-eq!', state: 'novel' },
        { slot: 'c[5]', edge: '13', hits: 1, bucket: 'suffix', state: 'seen' },
      ],
      [
        { slot: 'c[0]', edge: 'slice delete', hits: 3, bucket: 'len=3', state: 'novel' },
        { slot: 'c[1..2]', edge: '99, 99', hits: 2, bucket: 'still fails', state: 'novel' },
        { slot: 'c[3]', edge: '13', hits: 1, bucket: 'suffix', state: 'seen' },
        { slot: 'filter', edge: 'len >= 2', hits: 1, bucket: 'VALID', state: 'seen' },
      ],
      [
        { slot: 'c[0]', edge: 'delete tail', hits: 2, bucket: 'len=2', state: 'novel' },
        { slot: 'c[1..2]', edge: '99, 99', hits: 2, bucket: 'still fails', state: 'novel' },
        { slot: 'filter', edge: 'len >= 2', hits: 1, bucket: 'VALID', state: 'seen' },
        { slot: 'c[len=1]', edge: '[99] rejected', hits: 0, bucket: 'SKIP', state: 'empty' },
      ],
      [
        { slot: 'c[0]', edge: 'minimal len', hits: 2, bucket: 'len=2', state: 'seen' },
        { slot: 'c[1..2]', edge: 'zeroed bytes', hits: 2, bucket: '0, 0', state: 'novel' },
        { slot: 'filter', edge: 'len >= 2', hits: 1, bucket: 'VALID', state: 'seen' },
        { slot: 'verdict', edge: '1-minimal', hits: 1, bucket: 'xs=[0,0]', state: 'novel' },
      ],
    ],
    stepSummaries: [
      'Hypothesis captures the failing test’s underlying PRNG choice stream [5, 42, -17, 99, 99, 13] rather than only the Python list object. Predict how Conjecture shrinks without violating .filter().',
      'Pass 1 (Interval Deletion): Conjecture deletes choice slices c[1..2] and re-executes the generator from the shorter choice stream; len=3 passes .filter(len >= 2) and still fails on [99, 99, 13].',
      'Pass 2 (Tail Trim + Guard): Deleting tail c[3] leaves [99, 99] (valid!). Trying len=1 is automatically rejected by .filter() during generator replay, never producing an invalid counterexample.',
      'Pass 3 (Value Zeroing): Binary-searching choice values toward zero collapses [99, 99] into the 1-minimal failing witness xs = [0, 0].',
    ],
    verdictTitle: 'Choice-Sequence Shrinking Guarantees Generator Invariants',
    verdictDetail:
      'Because every shrunk candidate is a shorter/smaller byte stream replayed through the generator itself, dependent constraints (.flatmap, .filter, state-machine preconditions) hold by construction.',
  },
  'edge-collision': {
    id: 'edge-collision',
    shortLabel: '4. Bitmap Collision Hazard',
    title: '64 KB XOR Hash Collisions vs. LLVM PCGUARD Unique IDs',
    modeTag: 'Bitmap Internals',
    questionStem:
      'Mutant M reaches brand-new edge B5→B6, whose XOR hash maps to slot 0x3A1F — already marked in virgin_bits by earlier seed B2→B4. What happens in classic 64 KB AFL vs. LLVM PCGUARD?',
    options: [
      { id: 'xor-drops', label: 'Classic AFL discards M; PCGUARD assigns distinct guard IDs' },
      { id: 'xor-saves', label: 'Classic AFL always detects the collision and expands to 1 MB' },
      { id: 'pcguard-xor', label: 'PCGUARD uses a smaller 4 KB XOR map for cache locality' },
      { id: 'asan-fixes', label: 'ASan resolves bitmap hash collisions automatically' },
    ],
    truth: 'xor-drops',
    metrics: {
      execPerSec: '9,500 exec/s',
      corpusSize: 'Shadowed vs. Saved',
      edgeCov: 'Collision rate ~15–40%',
      sanitizer: 'PCGUARD: 0% collisions',
    },
    seedInput: 'Seed S1 (hits B2→B4 @ 0x3A1F)',
    mutatedInput: 'Mutant M (hits B5→B6 @ 0x3A1F!)',
    shrunkInput: 'PCGUARD ID #412 ≠ ID #108 ⇒ SAVED!',
    nodes: [
      { id: 'B0', label: 'B2 → B4', sub: 'hash = 0x3A1F', x: 24, y: 38, w: 112, tone: 'ok' },
      { id: 'B1', label: 'B5 → B6', sub: 'hash = 0x3A1F!', x: 162, y: 38, w: 116, tone: 'danger' },
      { id: 'B2', label: 'AFL 64KB SHM', sub: 'virgin[0x3A1F]==1', x: 162, y: 128, w: 116, tone: 'warn' },
      { id: 'B3', label: 'LLVM PCGUARD', sub: 'guard_id = 412', x: 24, y: 128, w: 112, tone: 'ok' },
    ],
    edges: [
      { from: 'B0', to: 'B2', stepMin: 1 },
      { from: 'B1', to: 'B2', stepMin: 1, fault: true },
      { from: 'B1', to: 'B3', stepMin: 2 },
    ],
    stepBitmaps: [
      [
        { slot: '0x3A1F', edge: 'B2→B4 (S1)', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: 'guard#108', edge: 'B2→B4 (ID)', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: 'guard#412', edge: 'B5→B6 (ID)', hits: 0, bucket: '0x00', state: 'empty' },
        { slot: 'queue', edge: 'Mutant M', hits: 0, bucket: 'pending', state: 'empty' },
      ],
      [
        { slot: '0x3A1F', edge: 'B5→B6 (XOR)', hits: 1, bucket: 'COLLISION', state: 'collision' },
        { slot: 'virgin', edge: '0x3A1F & 0x01', hits: 0, bucket: 'NO NEW BIT', state: 'collision' },
        { slot: 'guard#412', edge: 'unseen in AFL', hits: 0, bucket: 'DROPPED!', state: 'empty' },
        { slot: 'queue', edge: 'Mutant M', hits: 0, bucket: 'DISCARDED', state: 'collision' },
      ],
      [
        { slot: '0x3A1F', edge: 'AFL (blind)', hits: 1, bucket: 'COLLISION', state: 'collision' },
        { slot: 'guard#108', edge: 'PCGUARD B2→B4', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: 'guard#412', edge: 'PCGUARD B5→B6', hits: 1, bucket: '0x01 NEW!', state: 'novel' },
        { slot: 'queue', edge: 'Mutant M', hits: 1, bucket: 'SAVED ✓', state: 'novel' },
      ],
      [
        { slot: 'guard#108', edge: 'B2→B4', hits: 1, bucket: '0x01', state: 'seen' },
        { slot: 'guard#412', edge: 'B5→B6', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: 'guard#413', edge: 'B6→BUG!', hits: 1, bucket: '0x01', state: 'novel' },
        { slot: 'queue', edge: 'Bug Found', hits: 1, bucket: 'VERIFIED', state: 'novel' },
      ],
    ],
    stepSummaries: [
      'Earlier seed S1 already visited edge B2→B4, which hashed to slot 0x3A1F. Now Mutant M reaches brand-new edge B5→B6, which happens to XOR-hash to the same slot 0x3A1F. Predict the outcome.',
      'In classic 64 KB AFL, trace_bits[0x3A1F] = 1 matches virgin_bits already cleared by S1! The fuzzer concludes Mutant M discovered zero new coverage and discards it.',
      'With LLVM SanitizerCoverage (-fsanitize-coverage=trace-pc-guard) or AFL++ LTO mode, every edge receives a unique compile-time integer ID (#108 vs #412): zero hash collisions!',
      'Mutant M is preserved in the corpus queue, enabling follow-up mutations to explore B6→BUG! Notice why large targets (>100k edges) hit >40% birthday collisions in 64 KB bitmaps.',
    ],
    verdictTitle: 'Birthday-Bound Bitmap Collisions vs. Collision-Free Guards',
    verdictDetail:
      'In a 64 KB (65,536-byte) bitmap, large binaries (~60k+ edges) suffer heavy Birthday-Paradox hash collisions, blinding the fuzzer. AFL++ LTO / LLVM PCGUARD assigns unique dense counter IDs per edge.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Feedback / Trace',
  '3. Guided Mutation / Shrink',
  '4. Minimal Witness & Verdict',
] as const;

export function FuzzerCoverageShrinkLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('magic-byte-stall');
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
        '.fuz-anim-target',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const activeCells = preset.stepBitmaps[step];
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptionLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const truthOptionLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? '';

  const nodeColors = (tone: CfgNode['tone']) => {
    switch (tone) {
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
    }
  };

  return (
    <CustomLab
      title="Interactive Lab: Coverage-Guided Fuzzing, Bitmap Collisions & Shrinking"
      badge="Fuzzer + Shrinker · POE"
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
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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

        {/* Telemetry Strip (Visible at Step 0+) */}
        <div
          className="panel-box"
          style={{
            padding: '0.48rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.75rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Throughput: </span>
            <strong className="mono">{preset.metrics.execPerSec}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Corpus: </span>
            <strong className="mono">{preset.metrics.corpusSize}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Coverage: </span>
            <strong className="mono" style={{ color: 'var(--accent)' }}>
              {preset.metrics.edgeCov}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Oracle: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.metrics.sanitizer}
            </strong>
          </div>
        </div>

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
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

        {/* Main SVG: Left CFG / Execution Flow + Right Edge Bitmap & Shrinking */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Zap size={14} style={{ color: 'var(--accent)' }} />
              <strong className="mono">{preset.title}</strong>
            </div>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.modeTag}
            </span>
          </div>

          <svg
            viewBox="0 0 820 220"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Fuzzer control-flow graph and edge-hit bitmap state for ${preset.title}`}
          >
            <defs>
              <marker id="fuz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="fuz-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Box: Control-Flow / Execution Path */}
            <rect
              x="8"
              y="8"
              width="292"
              height="204"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="20" y="26" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" fontFamily="var(--font-mono)">
              CFG / GENERATOR TRACE
            </text>

            {/* Edges */}
            {preset.edges.map((e, idx) => {
              const src = preset.nodes.find((n) => n.id === e.from);
              const dst = preset.nodes.find((n) => n.id === e.to);
              if (!src || !dst) return null;
              const active = step >= e.stepMin;
              const x1 = src.x + src.w / 2;
              const y1 = src.y + 24;
              const x2 = dst.x + dst.w / 2;
              const y2 = dst.y + 24;
              const sameRow = Math.abs(src.y - dst.y) < 10;
              const sx = sameRow ? src.x + src.w : x1;
              const sy = sameRow ? y1 : src.y + 48;
              const ex = sameRow ? dst.x - 4 : x2;
              const ey = sameRow ? y2 : dst.y - 4;
              const color = !active ? 'var(--border)' : e.fault ? 'var(--danger)' : 'var(--accent)';
              return (
                <line
                  key={`e-${idx}`}
                  x1={sx}
                  y1={sy}
                  x2={sameRow ? ex : x2}
                  y2={sameRow ? ey : dst.y > src.y ? dst.y - 4 : dst.y + 52}
                  stroke={color}
                  strokeWidth={active ? 2 : 1.3}
                  strokeDasharray={active ? undefined : '4 3'}
                  markerEnd={active ? (e.fault ? 'url(#fuz-arr-err)' : 'url(#fuz-arr)') : undefined}
                />
              );
            })}

            {/* Nodes */}
            {preset.nodes.map((node) => {
              const { fill, stroke } = nodeColors(node.tone);
              return (
                <g key={node.id} className="fuz-anim-target">
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={48}
                    rx="7"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 20}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 36}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}

            {/* Right Box: Edge-Hit Bitmap / Choice Slots + Input Evolution */}
            <rect
              x="312"
              y="8"
              width="500"
              height="204"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="326" y="26" fontSize="10.5" fontWeight="700" fill="var(--text-muted)" fontFamily="var(--font-mono)">
              SHARED BITMAP (trace_bits / virgin_bits) &amp; INPUT SHRINKING
            </text>

            {activeCells.map((cell, idx) => {
              const cx = 326 + idx * 119;
              const cy = 36;
              const fill =
                cell.state === 'novel'
                  ? 'var(--ok-soft)'
                  : cell.state === 'collision'
                  ? 'var(--danger-soft)'
                  : cell.state === 'seen'
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)';
              const stroke =
                cell.state === 'novel'
                  ? 'var(--ok)'
                  : cell.state === 'collision'
                  ? 'var(--danger)'
                  : cell.state === 'seen'
                  ? 'var(--accent)'
                  : 'var(--border)';
              return (
                <g key={`${cell.slot}-${idx}`} className="fuz-anim-target">
                  <rect x={cx} y={cy} width="111" height="72" rx="7" fill={fill} stroke={stroke} strokeWidth="1.5" />
                  <text x={cx + 55.5} y={cy + 17} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                    {cell.slot}
                  </text>
                  <text x={cx + 55.5} y={cy + 34} textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
                    {cell.edge}
                  </text>
                  <text x={cx + 55.5} y={cy + 50} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    hits={cell.hits}
                  </text>
                  <text x={cx + 55.5} y={cy + 64} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                    {cell.bucket}
                  </text>
                </g>
              );
            })}

            {/* Input Progression Strip inside Right Box */}
            <rect x="326" y="120" width="472" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="336" y="136" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Seed: {preset.seedInput}
            </text>

            <rect
              x="326"
              y="149"
              width="472"
              height="24"
              rx="5"
              fill={step >= 2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={step >= 2 ? 'var(--warn-border)' : 'var(--border)'}
            />
            <text x="336" y="165" fontSize="9.5" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--text)' : 'var(--text-faint)'}>
              {step >= 2 ? `Mutant: ${preset.mutatedInput}` : 'Mutant: (advance to Step 3 to observe guided mutant)'}
            </text>

            <rect
              x="326"
              y="178"
              width="472"
              height="24"
              rx="5"
              fill={step >= 3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={step >= 3 ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text x="336" y="194" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 3 ? 'var(--ok)' : 'var(--text-faint)'}>
              {step >= 3 ? `Minimized: ${preset.shrunkInput}` : 'Minimized: (advance to Step 4 to shrink witness)'}
            </text>
          </svg>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div
          className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Shrink size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                }}
              >
                <div>
                  <strong>{preset.verdictTitle}:</strong> {preset.verdictDetail}
                </div>
                {prediction !== null && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {!predictionMatched && <AlertTriangle size={14} />}
                    {predictionMatched
                      ? `Prediction matched (${truthOptionLabel}) ✓`
                      : `Your prediction ("${chosenOptionLabel}") differed — Answer: "${truthOptionLabel}"`}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
