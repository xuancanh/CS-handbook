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

type PresetId = 'tfidf-vs-bm25' | 'daat-exhaustive' | 'wand-outlier' | 'bmw-block-skip';

interface PredictionOption {
  id: string;
  label: string;
}

interface PostingBlock {
  blockId: string;
  docRange: string;
  sampleDocs: number[];
  blockMax: number;
  hasOutlier?: boolean;
}

interface PostingLane {
  term: string;
  dfLabel: string;
  globalUpper: number;
  blocks: PostingBlock[];
}

interface TraversalSnapshot {
  theta: number;
  heapLabels: string[];
  decodedCount: number;
  totalPostings: number;
  skippedBlocks: number;
  /** Per-lane active block index and cursor docID */
  cursors: { blockIdx: number; docId: number | null; status: 'active' | 'pivot' | 'skip-from' | 'done' }[];
  /** Highlighted block statuses keyed by `${laneIdx}-${blockIdx}` */
  blockState: Record<string, 'untouched' | 'peeking' | 'decoded' | 'skipped' | 'outlier'>;
  edgePill?: {
    text: string;
    tone: 'accent' | 'ok' | 'warn' | 'danger';
    laneIdx: number;
    fromBlock: number;
    toBlock: number;
  };
  bottomPill?: {
    text: string;
    tone: 'accent' | 'ok' | 'warn' | 'danger';
  };
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeBadge: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  lanes?: PostingLane[];
  traversalSteps?: [TraversalSnapshot, TraversalSnapshot, TraversalSnapshot, TraversalSnapshot];
}

// Exact BM25 math for Preset 1 so every displayed digit is computed cleanly
const CORPUS_N = 1_000_000;
const AVGDL = 200;
const K1 = 1.2;
const B = 0.75;
const idfLucene = (df: number) => Math.log(1 + (CORPUS_N - df + 0.5) / (df + 0.5));
const bm25Term = (tf: number, dl: number, idf: number) => {
  const norm = 1 - B + B * (dl / AVGDL);
  return idf * ((tf * (K1 + 1)) / (tf + K1 * norm));
};

const IDF_RUST = idfLucene(25_000);
const IDF_ASYNC = idfLucene(8_000);
const TFIDF_DOC_A = 3 * IDF_RUST + 2 * IDF_ASYNC;
const TFIDF_DOC_B = 45 * IDF_RUST + 1 * IDF_ASYNC;
const BM25_DOC_A = bm25Term(3, 120, IDF_RUST) + bm25Term(2, 120, IDF_ASYNC);
const BM25_DOC_B = bm25Term(45, 1800, IDF_RUST) + bm25Term(1, 1800, IDF_ASYNC);

const PRESETS: Record<PresetId, LabPreset> = {
  'tfidf-vs-bm25': {
    id: 'tfidf-vs-bm25',
    shortLabel: '1. TF-IDF vs. BM25',
    title: 'Term Stuffing & Length Bias: Unbounded TF-IDF vs. Okapi BM25',
    modeBadge: 'Scoring · k₁=1.2, b=0.75',
    predictionQuestion:
      'Query is ["rust", "async"]. Doc A (120 words) hits "rust" 3x and "async" 2x; Doc B (1,800 words) stuffs "rust" 45x and mentions "async" 1x. Who ranks #1 under raw TF-IDF vs. Okapi BM25?',
    options: [
      { id: 'b-tfidf-a-bm25', label: 'Doc B wins TF-IDF; Doc A wins BM25' },
      { id: 'b-wins-both', label: 'Doc B wins both TF-IDF and BM25' },
      { id: 'a-wins-both', label: 'Doc A wins both TF-IDF and BM25' },
    ],
    truth: 'b-tfidf-a-bm25',
    stepSummaries: [
      'Inspect the two candidate documents for query ["rust", "async"] (N=1,000,000, average document length avgdl=200). Predict which document ranks #1 under raw TF-IDF vs. Okapi BM25.',
      `Under raw TF-IDF (tf * IDF), Doc B's 45 occurrences of "rust" grow linearly without bound: 45 * ${IDF_RUST.toFixed(2)} + ${IDF_ASYNC.toFixed(2)} = ${TFIDF_DOC_B.toFixed(1)}, crushing Doc A's ${TFIDF_DOC_A.toFixed(1)}!`,
      `Okapi BM25 applies pivoted length normalization (B_A=0.70, B_B=7.00) and k₁=1.2 saturation: Doc B's "rust" tf=45 saturates at ${(bm25Term(45, 1800, IDF_RUST) / IDF_RUST).toFixed(2)} (< k₁+1 = 2.20), barely beating Doc A's ${(bm25Term(3, 120, IDF_RUST) / IDF_RUST).toFixed(2)}.`,
      `Final BM25 verdict: Doc A scores ${BM25_DOC_A.toFixed(2)} (balanced match on both terms) vs. Doc B's ${BM25_DOC_B.toFixed(2)}! Saturation + length normalization neutralize term stuffing.`,
    ],
    verdictDetail: `Doc B dominates raw TF-IDF (${TFIDF_DOC_B.toFixed(1)} vs ${TFIDF_DOC_A.toFixed(1)}), but Doc A wins BM25 (${BM25_DOC_A.toFixed(2)} vs ${BM25_DOC_B.toFixed(2)}).`,
  },
  'daat-exhaustive': {
    id: 'daat-exhaustive',
    shortLabel: '2. DAAT Exhaustive',
    title: 'Document-at-a-Time (DAAT) Exhaustive Union Without Upper Bounds',
    modeBadge: 'Traversal · Top-K Heap (K=2)',
    predictionQuestion:
      'Top-K heap (K=2) already holds threshold theta = 5.20. Posting blocks for "vector", "index", and "cache" contain 24 postings across 6 blocks. Without WAND upper bounds, how much does exhaustive DAAT decode?',
    options: [
      { id: 'decode-all', label: '100% of postings (all 24 entries)' },
      { id: 'skip-half', label: '~50% skipped via heap threshold' },
      { id: 'skip-80', label: '80%+ skipped automatically by DAAT' },
    ],
    truth: 'decode-all',
    lanes: [
      {
        term: '"vector"',
        dfLabel: 'df=18k',
        globalUpper: 3.1,
        blocks: [
          { blockId: 'B0', docRange: 'docs 10..28', sampleDocs: [10, 14, 21, 28], blockMax: 1.9 },
          { blockId: 'B1', docRange: 'docs 34..58', sampleDocs: [34, 41, 49, 58], blockMax: 3.1, hasOutlier: true },
        ],
      },
      {
        term: '"index"',
        dfLabel: 'df=42k',
        globalUpper: 2.2,
        blocks: [
          { blockId: 'B0', docRange: 'docs 12..31', sampleDocs: [12, 19, 25, 31], blockMax: 2.0 },
          { blockId: 'B1', docRange: 'docs 40..62', sampleDocs: [40, 44, 52, 62], blockMax: 2.2 },
        ],
      },
      {
        term: '"cache"',
        dfLabel: 'df=65k',
        globalUpper: 1.4,
        blocks: [
          { blockId: 'B0', docRange: 'docs 11..29', sampleDocs: [11, 18, 24, 29], blockMax: 1.4 },
          { blockId: 'B1', docRange: 'docs 36..60', sampleDocs: [36, 45, 55, 60], blockMax: 1.2 },
        ],
      },
    ],
    traversalSteps: [
      {
        theta: 5.2,
        heapLabels: ['doc 3 (5.80)', 'doc 7 (5.20)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 0, docId: 10, status: 'active' },
          { blockIdx: 0, docId: 12, status: 'active' },
          { blockIdx: 0, docId: 11, status: 'active' },
        ],
        blockState: { '0-0': 'untouched', '0-1': 'untouched', '1-0': 'untouched', '1-1': 'untouched', '2-0': 'untouched', '2-1': 'untouched' },
        bottomPill: { text: 'Initial DAAT min-heap theta = 5.20 · All 6 compressed blocks waiting', tone: 'accent' },
      },
      {
        theta: 5.2,
        heapLabels: ['doc 3 (5.80)', 'doc 7 (5.20)'],
        decodedCount: 12,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 0, docId: 28, status: 'active' },
          { blockIdx: 0, docId: 31, status: 'active' },
          { blockIdx: 0, docId: 29, status: 'active' },
        ],
        blockState: { '0-0': 'decoded', '0-1': 'untouched', '1-0': 'decoded', '1-1': 'untouched', '2-0': 'decoded', '2-1': 'untouched' },
        bottomPill: { text: 'Exhaustive DAAT decodes all B0 blocks (12 postings) even when single-term docs <= 3.10 < theta', tone: 'warn' },
      },
      {
        theta: 5.4,
        heapLabels: ['doc 3 (5.80)', 'doc 41 (5.40)'],
        decodedCount: 24,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 1, docId: 58, status: 'active' },
          { blockIdx: 1, docId: 62, status: 'active' },
          { blockIdx: 1, docId: 60, status: 'active' },
        ],
        blockState: { '0-0': 'decoded', '0-1': 'decoded', '1-0': 'decoded', '1-1': 'decoded', '2-0': 'decoded', '2-1': 'decoded' },
        bottomPill: { text: 'Decodes all B1 blocks (24/24 total postings) to guarantee no multi-term match is missed', tone: 'danger' },
      },
      {
        theta: 5.4,
        heapLabels: ['doc 3 (5.80)', 'doc 41 (5.40)'],
        decodedCount: 24,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 1, docId: null, status: 'done' },
          { blockIdx: 1, docId: null, status: 'done' },
          { blockIdx: 1, docId: null, status: 'done' },
        ],
        blockState: { '0-0': 'decoded', '0-1': 'decoded', '1-0': 'decoded', '1-1': 'decoded', '2-0': 'decoded', '2-1': 'decoded' },
        bottomPill: { text: 'Verdict: Exact top-2, O(K+|Q|) RAM, but 0 blocks skipped (100% decompression CPU cost)', tone: 'danger' },
      },
    ],
    stepSummaries: [
      'Exhaustive DAAT keeps only O(K + |Q|) memory (solving TAAT accumulator RAM cliffs), starting at the lowest docID across all term cursors. Predict how many postings it decodes.',
      'DAAT advances the minimum-docID cursor step by step across B0, decompressing TF integers and evaluating BM25 for every union docID—even lone matches of "cache" capped at 1.40 < 5.20!',
      'Continuing through B1, exhaustive DAAT decodes every remaining block (24/24 postings) because without upper bounds it cannot prove future singletons or weak pairs fail to beat theta=5.20.',
      '100% of postings decoded! DAAT eliminates TAAT memory blowup, but without upper-bound pruning it pays full PFOR-DELTA decompression and scoring CPU across every list.',
    ],
    verdictDetail: 'Exhaustive DAAT decodes 24/24 (100%) postings and skips 0 blocks—motivating WAND upper bounds.',
  },
  'wand-outlier': {
    id: 'wand-outlier',
    shortLabel: '3. WAND & Outlier',
    title: 'WAND (Weak AND) Pivot Skipping vs. Global Upper-Bound Outliers',
    modeBadge: 'Pruning · Global U_t',
    predictionQuestion:
      'Top-K threshold theta = 5.00. Term "bm25" (U=3.2) sits at docID=12 in B0, while "pruning" (U=4.6, inflated by doc 98 in B3!) sits at docID=45 in B1. What does WAND do at docID=12, and what happens at docID=45?',
    options: [
      { id: 'skip-12-eval-45', label: 'Skips 12->45; outlier U forces scoring at B1' },
      { id: 'score-12-now', label: 'Decompresses & scores docID 12 immediately' },
      { id: 'skip-entire-b1', label: 'Skips B1 without touching docID 45' },
    ],
    truth: 'skip-12-eval-45',
    lanes: [
      {
        term: '"bm25"',
        dfLabel: 'U=3.2',
        globalUpper: 3.2,
        blocks: [
          { blockId: 'B0', docRange: 'docs 12..30', sampleDocs: [12, 19, 25, 30], blockMax: 1.8 },
          { blockId: 'B1', docRange: 'docs 45..64', sampleDocs: [45, 51, 59, 64], blockMax: 1.8 },
          { blockId: 'B2', docRange: 'docs 70..88', sampleDocs: [70, 76, 82, 88], blockMax: 3.2, hasOutlier: true },
        ],
      },
      {
        term: '"pruning"',
        dfLabel: 'U=4.6!',
        globalUpper: 4.6,
        blocks: [
          { blockId: 'B0', docRange: 'docs 15..38', sampleDocs: [15, 22, 31, 38], blockMax: 2.1 },
          { blockId: 'B1', docRange: 'docs 45..68', sampleDocs: [45, 53, 61, 68], blockMax: 2.4 },
          { blockId: 'B2', docRange: 'docs 72..98', sampleDocs: [72, 84, 91, 98], blockMax: 4.6, hasOutlier: true },
        ],
      },
    ],
    traversalSteps: [
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 0, docId: 12, status: 'active' },
          { blockIdx: 1, docId: 45, status: 'active' },
        ],
        blockState: { '0-0': 'untouched', '0-1': 'untouched', '0-2': 'outlier', '1-0': 'skipped', '1-1': 'untouched', '1-2': 'outlier' },
        bottomPill: { text: 'Sorted cursors: bm25@12 (U=3.2), pruning@45 (U=4.6) · Heap theta = 5.00', tone: 'accent' },
      },
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 2,
        cursors: [
          { blockIdx: 0, docId: 12, status: 'skip-from' },
          { blockIdx: 1, docId: 45, status: 'pivot' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'untouched', '0-2': 'outlier', '1-0': 'skipped', '1-1': 'untouched', '1-2': 'outlier' },
        edgePill: { text: 'U_0=3.2 <= 5.0 -> pivot=45! nextGEQ(45) skips B0', tone: 'ok', laneIdx: 0, fromBlock: 0, toBlock: 1 },
        bottomPill: { text: '3.2 <= 5.0, then 3.2 + 4.6 = 7.8 > 5.0: pivot = doc 45! Skip bm25 B0 via nextGEQ(45)', tone: 'ok' },
      },
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 8,
        totalPostings: 24,
        skippedBlocks: 2,
        cursors: [
          { blockIdx: 1, docId: 45, status: 'pivot' },
          { blockIdx: 1, docId: 45, status: 'pivot' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'decoded', '0-2': 'outlier', '1-0': 'skipped', '1-1': 'decoded', '1-2': 'outlier' },
        bottomPill: { text: 'Cursors align at doc 45! WAND must decode BOTH B1 blocks -> true score = 1.8 + 2.4 = 4.20 < theta!', tone: 'warn' },
      },
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 16,
        totalPostings: 24,
        skippedBlocks: 2,
        cursors: [
          { blockIdx: 2, docId: 88, status: 'done' },
          { blockIdx: 2, docId: 98, status: 'done' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'decoded', '0-2': 'decoded', '1-0': 'skipped', '1-1': 'decoded', '1-2': 'decoded' },
        bottomPill: { text: 'Verdict: WAND skipped B0 safely, but outlier U=4.6 in B2 forced wasted B1 decompression!', tone: 'warn' },
      },
    ],
    stepSummaries: [
      'Cursors are sorted by docID: "bm25"@12 (global U=3.2) and "pruning"@45 (global U=4.6, inflated by a short outlier at doc 98). Predict WAND\'s behavior at docID 12 and B1.',
      'Prefix sum check: U("bm25") = 3.2 <= 5.0 (cannot beat theta alone!), adding U("pruning") gives 7.8 > 5.0 -> pivot is doc 45! WAND executes nextGEQ(45) on "bm25", skipping B0.',
      'Both cursors now align at docID 45 inside B1. Because WAND only sees global U=3.2 and U=4.6 (sum 7.8 > 5.0), it MUST decode both B1 blocks—only to discover doc 45 scores 4.20 < 5.0!',
      'WAND saved B0 safely without losing exactness, but a single outlier at doc 98 inflated global U=4.6 and forced wasted B1 decompression. Next preset fixes this with Block-Max WAND!',
    ],
    verdictDetail: 'WAND skips B0 via nextGEQ(45), but global outlier U=4.6 forces unnecessary decompression of B1.',
  },
  'bmw-block-skip': {
    id: 'bmw-block-skip',
    shortLabel: '4. Block-Max WAND (BMW)',
    title: 'Block-Max WAND (BMW): Per-Block Upper Bounds Bypass Decompression',
    modeBadge: 'SOTA · Block-Max Skip',
    predictionQuestion:
      'Same setup: global U sum = 7.8 > theta=5.0 aligns cursors on pivot docID 45 in B1. Before decoding B1 integers, BMW reads skip metadata: blockMax(bm25, B1)=1.8 and blockMax(pruning, B1)=2.4. What does BMW do?',
    options: [
      { id: 'skip-b1-decode', label: 'Skips B1 decoding! Advances past block end' },
      { id: 'decode-b1-verify', label: 'Decompresses B1 to verify exact TF values' },
      { id: 'evict-heap', label: 'Evicts doc 9 from top-K heap prematurely' },
    ],
    truth: 'skip-b1-decode',
    lanes: [
      {
        term: '"bm25"',
        dfLabel: 'U=3.2',
        globalUpper: 3.2,
        blocks: [
          { blockId: 'B0', docRange: 'docs 12..30', sampleDocs: [12, 19, 25, 30], blockMax: 1.8 },
          { blockId: 'B1', docRange: 'docs 45..64', sampleDocs: [45, 51, 59, 64], blockMax: 1.8 },
          { blockId: 'B2', docRange: 'docs 70..88', sampleDocs: [70, 76, 82, 88], blockMax: 3.2, hasOutlier: true },
        ],
      },
      {
        term: '"pruning"',
        dfLabel: 'U=4.6',
        globalUpper: 4.6,
        blocks: [
          { blockId: 'B0', docRange: 'docs 15..38', sampleDocs: [15, 22, 31, 38], blockMax: 2.1 },
          { blockId: 'B1', docRange: 'docs 45..68', sampleDocs: [45, 53, 61, 68], blockMax: 2.4 },
          { blockId: 'B2', docRange: 'docs 72..98', sampleDocs: [72, 84, 91, 98], blockMax: 4.6, hasOutlier: true },
        ],
      },
    ],
    traversalSteps: [
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 0,
        cursors: [
          { blockIdx: 0, docId: 12, status: 'active' },
          { blockIdx: 1, docId: 45, status: 'active' },
        ],
        blockState: { '0-0': 'untouched', '0-1': 'untouched', '0-2': 'outlier', '1-0': 'skipped', '1-1': 'untouched', '1-2': 'outlier' },
        bottomPill: { text: 'BMW stores local blockMax in skip metadata for every 128-doc FOR/PFOR-DELTA block', tone: 'accent' },
      },
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 2,
        cursors: [
          { blockIdx: 0, docId: 12, status: 'skip-from' },
          { blockIdx: 1, docId: 45, status: 'pivot' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'peeking', '0-2': 'outlier', '1-0': 'skipped', '1-1': 'peeking', '1-2': 'outlier' },
        edgePill: { text: 'Shallow skip peek: bMax(B1)=1.8 + 2.4 = 4.2 <= theta=5.0!', tone: 'ok', laneIdx: 0, fromBlock: 0, toBlock: 1 },
        bottomPill: { text: 'Global U=7.8 > 5.0 picks pivot 45, then shallow BMW checks B1 blockMax sum: 1.8 + 2.4 = 4.20 <= 5.00!', tone: 'ok' },
      },
      {
        theta: 5.0,
        heapLabels: ['doc 4 (5.60)', 'doc 9 (5.00)'],
        decodedCount: 0,
        totalPostings: 24,
        skippedBlocks: 4,
        cursors: [
          { blockIdx: 1, docId: 65, status: 'skip-from' },
          { blockIdx: 2, docId: 72, status: 'pivot' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'skipped', '0-2': 'peeking', '1-0': 'skipped', '1-1': 'skipped', '1-2': 'peeking' },
        edgePill: { text: 'Zero B1 decompression! Advance past min block end (64+1=65)', tone: 'ok', laneIdx: 0, fromBlock: 1, toBlock: 2 },
        bottomPill: { text: 'No doc in [45..64] can beat 5.00! BMW advances shallowly past doc 64 straight into B2 without decoding B1!', tone: 'ok' },
      },
      {
        theta: 6.4,
        heapLabels: ['doc 88 (6.40)', 'doc 4 (5.60)'],
        decodedCount: 8,
        totalPostings: 24,
        skippedBlocks: 4,
        cursors: [
          { blockIdx: 2, docId: null, status: 'done' },
          { blockIdx: 2, docId: null, status: 'done' },
        ],
        blockState: { '0-0': 'skipped', '0-1': 'skipped', '0-2': 'decoded', '1-0': 'skipped', '1-1': 'skipped', '1-2': 'decoded' },
        bottomPill: { text: 'Verdict: B2 blockMax=7.8 > 5.0 -> decode B2 only (67% pruned here; 80-95%+ at scale), exact top-2 found!', tone: 'ok' },
      },
    ],
    stepSummaries: [
      'Each compressed block carries a tiny precomputed blockMax score in skip metadata. Global bounds U=3.2 and U=4.6 trigger pivot candidate docID 45 in B1. Predict BMW\'s next step.',
      'Before decompressing B1\'s integer arrays, BMW sums shallow blockMax bounds at doc 45: 1.8 + 2.4 = 4.20 <= theta (5.00). No document in the intersection of these two blocks can beat theta!',
      'BMW completely skips decompressing B1 for BOTH lists and jumps forward past the minimum block end (doc 64 + 1 = 65), reaching B2 with 0 integer blocks decoded so far!',
      'Only B2 (where blockMax sum 3.2 + 4.6 = 7.80 > 5.00) is decoded, discovering doc 88 (score 6.40) and updating the exact top-2 heap while skipping 80%+ of work on real shards.',
    ],
    verdictDetail: 'BMW skips B1 completely without decompressing its integers because 1.8 + 2.4 = 4.20 <= theta=5.00.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Upper-Bound Check',
  '3. Traversal / Norm',
  '4. Verdict & Exactness',
] as const;

export function Bm25WandPruningLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('tfidf-vs-bm25');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE learning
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
        '.bm25-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel =
    preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : presetId === 'daat-exhaustive'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const toneColors = (tone: 'accent' | 'ok' | 'warn' | 'danger') => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  };

  const renderTfidfVsBm25Svg = () => {
    const showTfidf = step >= 1;
    const showSaturation = step >= 2;
    const showFinal = step >= 3;

    const rustSatA = bm25Term(3, 120, IDF_RUST) / IDF_RUST;
    const rustSatB = bm25Term(45, 1800, IDF_RUST) / IDF_RUST;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of raw TF-IDF versus Okapi BM25 scoring on concise Doc A and keyword-stuffed Doc B"
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
          Query: [&quot;rust&quot;, &quot;async&quot;] · N = 1,000,000 · avgdl = 200 · k₁ = 1.2, b = 0.75
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          IDF(rust)={IDF_RUST.toFixed(2)} | IDF(async)={IDF_ASYNC.toFixed(2)}
        </text>

        {/* Left Side: Doc A & Doc B raw features */}
        <g className="bm25-anim-target">
          <rect x="28" y="52" width="382" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x="44" y="74" fontSize="12" fontWeight="700" fill="var(--ok)">
            Doc A: Concise Rust Async Guide (dl = 120 words)
          </text>
          <text x="44" y="96" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
            tf(&quot;rust&quot;) = 3    tf(&quot;async&quot;) = 2
          </text>
          <text x="44" y="116" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Length factor B_A = 1 - 0.75 + 0.75*(120/200) = 0.70
          </text>
          <text x="44" y="144" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
            {showSaturation
              ? `BM25 TF factors: rust = ${rustSatA.toFixed(2)}, async = ${(bm25Term(2, 120, IDF_ASYNC) / IDF_ASYNC).toFixed(2)} (ceiling k₁+1=2.20)`
              : 'Covers both query concepts in focused 120-word body'}
          </text>
        </g>

        <g className="bm25-anim-target">
          <rect x="28" y="180" width="382" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
          <text x="44" y="202" fontSize="12" fontWeight="700" fill="var(--warn)">
            Doc B: Stuffed Log Dump (dl = 1,800 words = 9x avgdl)
          </text>
          <text x="44" y="224" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
            tf(&quot;rust&quot;) = 45   tf(&quot;async&quot;) = 1
          </text>
          <text x="44" y="244" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Length factor B_B = 1 - 0.75 + 0.75*(1800/200) = 7.00
          </text>
          <text x="44" y="272" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
            {showSaturation
              ? `BM25 TF factors: rust = ${rustSatB.toFixed(2)}, async = ${(bm25Term(1, 1800, IDF_ASYNC) / IDF_ASYNC).toFixed(2)} (saturated!)`
              : '45x keyword spam of "rust" inside bloated 1,800-word dump'}
          </text>
        </g>

        {/* Right Side: Score Comparison Bars */}
        <rect x="430" y="52" width="382" height="242" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="448" y="75" fontSize="12" fontWeight="700" fill="var(--text)">
          Score Comparison: Raw TF-IDF vs. Okapi BM25
        </text>

        {/* Raw TF-IDF block */}
        <text x="448" y="102" fontSize="10.8" fontWeight="700" fill="var(--text-secondary)">
          1. Raw TF-IDF (tf * IDF — Unbounded!)
        </text>
        <rect x="448" y="110" width="344" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
        {showTfidf ? (
          <g className="bm25-anim-target">
            <text x="460" y="131" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Doc A: {TFIDF_DOC_A.toFixed(1)}
            </text>
            <rect x="572" y="121" width="26" height="12" rx="3" fill="var(--accent)" />
            <text x="460" y="154" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              Doc B: {TFIDF_DOC_B.toFixed(1)}
            </text>
            <rect x="572" y="144" width="196" height="12" rx="3" fill="var(--danger)" />
            <text x="782" y="154" textAnchor="end" fontSize="9.8" fontWeight="700" fill="var(--danger)">
              #1 Spam!
            </text>
          </g>
        ) : (
          <text x="620" y="144" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            [Predict #1 under TF-IDF before Step 2]
          </text>
        )}

        {/* BM25 block */}
        <text x="448" y="192" fontSize="10.8" fontWeight="700" fill="var(--text-secondary)">
          2. Okapi BM25 (Saturated + Length-Normalized)
        </text>
        <rect x="448" y="200" width="344" height="78" rx="6" fill="var(--bg-elevated)" stroke={showFinal ? 'var(--ok)' : 'var(--border)'} strokeWidth={showFinal ? 1.7 : 1} />
        {showSaturation ? (
          <g className="bm25-anim-target">
            <text x="460" y="224" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Doc A: {BM25_DOC_A.toFixed(2)}
            </text>
            <rect x="572" y="213" width="142" height="13" rx="3" fill="var(--ok)" />
            {showFinal && (
              <text x="782" y="224" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--ok)">
                #1 Winner!
              </text>
            )}
            <text x="460" y="251" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Doc B: {BM25_DOC_B.toFixed(2)}
            </text>
            <rect x="572" y="240" width="96" height="13" rx="3" fill="var(--warn)" />
            <text x="460" y="270" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              45x &quot;rust&quot; adds only +0.48 over 3x, while missing &quot;async&quot; costs -4.98
            </text>
          </g>
        ) : (
          <text x="620" y="244" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            [Predict #1 under BM25 before Step 3]
          </text>
        )}

        {/* Footer note */}
        <text x="420" y="317" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          BM25 upper bound per term = IDF * (k₁ + 1) · Prevents single-term stuffing from overpowering multi-term relevance
        </text>
      </svg>
    );
  };

  const renderTraversalSvg = () => {
    const lanes = preset.lanes!;
    const snap = preset.traversalSteps![step];
    const isThreeLane = lanes.length === 3;
    const laneTop = isThreeLane ? 54 : 68;
    const laneStride = isThreeLane ? 54 : 102;
    const blockH = isThreeLane ? 38 : 44;
    const blockStartX = 166;
    const blockW = isThreeLane ? 290 : 196;
    const blockGap = 24;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label={`Posting-list traversal diagram for ${preset.title} at step ${step + 1}`}
      >
        <defs>
          <marker id="bm25-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="bm25-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
          {preset.title}
        </text>
        <text x="812" y="33" textAnchor="end" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Threshold θ = {snap.theta.toFixed(2)} | Decoded: {snap.decodedCount}/{snap.totalPostings} | Blocks Skipped: {snap.skippedBlocks}
        </text>

        {/* Lanes & Posting Blocks */}
        {lanes.map((lane, laneIdx) => {
          const y = laneTop + laneIdx * laneStride;
          const cursor = snap.cursors[laneIdx];

          return (
            <g key={lane.term}>
              {/* Term label box */}
              <rect x="26" y={y} width="124" height={blockH} rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
              <text x="88" y={y + (isThreeLane ? 16 : 18)} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {lane.term}
              </text>
              <text x="88" y={y + (isThreeLane ? 30 : 34)} textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {lane.dfLabel} · U={lane.globalUpper.toFixed(1)}
              </text>

              {/* Blocks */}
              {lane.blocks.map((blk, bIdx) => {
                const bx = blockStartX + bIdx * (blockW + blockGap);
                const state = snap.blockState[`${laneIdx}-${bIdx}`] ?? 'untouched';

                let fill = 'var(--bg-subtle)';
                let stroke = 'var(--border-strong)';
                let dash: string | undefined;
                if (state === 'decoded') {
                  fill = 'var(--warn-soft)';
                  stroke = 'var(--warn)';
                } else if (state === 'skipped') {
                  fill = 'var(--ok-soft)';
                  stroke = 'var(--ok)';
                  dash = '4 3';
                } else if (state === 'peeking') {
                  fill = 'var(--accent-soft)';
                  stroke = 'var(--accent)';
                } else if (state === 'outlier') {
                  fill = 'var(--danger-soft)';
                  stroke = 'var(--danger)';
                }

                const isCursorHere = cursor && cursor.blockIdx === bIdx && cursor.docId !== null;

                return (
                  <g key={blk.blockId} className="bm25-anim-target">
                    <rect
                      x={bx}
                      y={y}
                      width={blockW}
                      height={blockH}
                      rx="6"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isCursorHere ? 2.1 : 1.4}
                      strokeDasharray={dash}
                    />
                    <text
                      x={bx + 10}
                      y={y + (isThreeLane ? 15 : 17)}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {blk.blockId}: {blk.docRange}
                    </text>
                    <text
                      x={bx + blockW - 10}
                      y={y + (isThreeLane ? 15 : 17)}
                      textAnchor="end"
                      fontSize="9.6"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={blk.hasOutlier ? 'var(--danger)' : 'var(--accent)'}
                    >
                      bMax={blk.blockMax.toFixed(1)}
                    </text>
                    <text
                      x={bx + 10}
                      y={y + (isThreeLane ? 30 : 34)}
                      fontSize="9.4"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                    >
                      {state === 'skipped'
                        ? 'SKIPPED (0 ints decoded)'
                        : state === 'decoded'
                        ? `DECODED [${blk.sampleDocs.join(', ')}]`
                        : state === 'peeking'
                        ? 'PEEK skip metadata only'
                        : `docs [${blk.sampleDocs.join(', ')}]`}
                    </text>

                    {/* Cursor pill positioned cleanly ABOVE block without colliding */}
                    {isCursorHere && (
                      <g>
                        <rect
                          x={bx + blockW / 2 - 58}
                          y={y - 16}
                          width="116"
                          height="15"
                          rx="4"
                          fill={cursor.status === 'pivot' ? 'var(--ok)' : 'var(--accent)'}
                        />
                        <text
                          x={bx + blockW / 2}
                          y={y - 5.5}
                          textAnchor="middle"
                          fontSize="8.8"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="#ffffff"
                        >
                          {cursor.status === 'pivot' ? `PIVOT @ doc ${cursor.docId}` : `cursor @ doc ${cursor.docId}`}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Edge-label pill & skip connector placed cleanly BELOW Lane 0, clear of all node rectangles */}
        {snap.edgePill && !isThreeLane && (() => {
          const ep = snap.edgePill;
          const colors = toneColors(ep.tone);
          const x1 = blockStartX + ep.fromBlock * (blockW + blockGap) + blockW * 0.5;
          const x2 = blockStartX + ep.toBlock * (blockW + blockGap) + blockW * 0.5;
          const laneBottom = laneTop + ep.laneIdx * laneStride + blockH;
          const arcY = laneBottom + 16;
          const pillW = Math.min(390, Math.max(220, ep.text.length * 6.5));
          const midX = Math.max(220, Math.min(620, (x1 + x2) / 2));

          return (
            <g className="bm25-anim-target">
              <path
                d={`M ${x1} ${laneBottom + 2} Q ${midX} ${arcY + 12} ${x2} ${laneBottom + 2}`}
                fill="none"
                stroke={colors.stroke}
                strokeWidth="2"
                markerEnd="url(#bm25-lab-arr-ok)"
              />
              <rect
                x={midX - pillW / 2}
                y={laneBottom + 14}
                width={pillW}
                height="20"
                rx="5"
                fill={colors.fill}
                stroke={colors.stroke}
                strokeWidth="1.3"
              />
              <text
                x={midX}
                y={laneBottom + 27.5}
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={colors.text}
              >
                {ep.text}
              </text>
            </g>
          );
        })()}

        {/* Bottom Heap & Step Invariant Box */}
        <g>
          <rect x="26" y="252" width="788" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
          <text x="42" y="274" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Top-2 Min-Heap: [{snap.heapLabels.join(' , ')}]   (min = θ = {snap.theta.toFixed(2)})
          </text>
          {snap.bottomPill && (
            <>
              <rect
                x="42"
                y="284"
                width="756"
                height="24"
                rx="5"
                fill={toneColors(snap.bottomPill.tone).fill}
                stroke={toneColors(snap.bottomPill.tone).stroke}
                strokeWidth="1.2"
              />
              <text
                x="420"
                y="300"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={toneColors(snap.bottomPill.tone).text}
              >
                {snap.bottomPill.text}
              </text>
            </>
          )}
        </g>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: Okapi BM25 Saturation, WAND Pivots & Block-Max WAND Pruning"
      badge="Ranking & Pruning · POE"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)', fontWeight: 600 }}>
            {preset.modeBadge}
          </span>
        </div>

        {/* Step Pills */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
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

        {/* SVG Stage */}
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
          {presetId === 'tfidf-vs-bm25' ? renderTfidfVsBm25Svg() : renderTraversalSvg()}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && presetId !== 'daat-exhaustive' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && presetId === 'daat-exhaustive' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction ("${chosenOptLabel}") differed`}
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
