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

type PresetId = 'kmp-border' | 'aho-corasick' | 'lz77-fse' | 'redos-vs-re2';

interface PredictionOption {
  id: string;
  label: string;
}

interface GraphNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w?: number;
  tone?: 'source' | 'active' | 'ok' | 'danger' | 'warn' | 'normal';
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  tone?: 'normal' | 'active' | 'ok' | 'fail' | 'danger';
  dashed?: boolean;
  pillDx?: number;
  pillDy?: number;
}

interface StepSnapshot {
  stepTitle: string;
  opLabel: string;
  metricA: string;
  metricB: string;
  metricC: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  formulaNote: string;
  questionStem: string;
  options: PredictionOption[];
  truthId: string;
  truthLabel: string;
  bannerTone: 'ok' | 'warn' | 'danger';
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
}

const STEP_LABELS = ['Step 0: Predict', 'Step 1: Trace A', 'Step 2: Trace B', 'Step 3: Verdict'] as const;

const PRESETS: Record<PresetId, LabPreset> = {
  'kmp-border': {
    id: 'kmp-border',
    shortLabel: '1. KMP Prefix Jump',
    title: 'Knuth–Morris–Pratt (KMP) Border Jump on P = "ababa" (pi = [0,0,1,2,3])',
    formulaNote: 'Amortized Potential Phi = j: i never decrements, j <= n',
    questionStem:
      'Predict: Scanning text T = "ababcababa" against pattern P = "ababa" (prefix function pi = [0, 0, 1, 2, 3]), text index i = 4 (\'c\') mismatches pattern index j = 4 (\'a\'). Where does KMP jump j next, and does text index i ever move backward?',
    options: [
      { id: 'j0-back', label: 'j -> 0, i rewinds to 1' },
      { id: 'j2-stay', label: 'j -> 2 (pi[3]), i stays at 4' },
      { id: 'j3-adv', label: 'j -> 3 (pi[4]), i jumps to 5' },
    ],
    truthId: 'j2-stay',
    truthLabel: 'j -> pi[3] = 2 while i stays at 4 (zero text rewinds)',
    bannerTone: 'ok',
    stepSummaries: [
      'Prefix P[0..3] = "abab" matched T[0..3]. Now T[4] = \'c\' mismatches P[4] = \'a\'. Predict how KMP updates j and i.',
      'Mismatch at j = 4: KMP reads pi[j - 1] = pi[3] = 2. Pattern prefix "ab" aligns to T[2..3] without rewinding text index i = 4.',
      'Still at i = 4 (\'c\'): P[2] = \'a\' != \'c\', so j falls to pi[1] = 0; P[0] = \'a\' != \'c\', so i advances to 5. Total work at i = 4 is bounded by Phi drops.',
      'Verdict: Text pointer i monotonically advances from 0 to 9, finding the full match at T[5..9] in <= 2n comparisons.',
    ],
    verdictDetail: 'Each failure step drops Phi = j by >= 1, bounding total fallback steps by total increments <= n.',
    steps: [
      {
        stepTitle: 'Step 0: T[0..3] = "abab" Matched; Mismatch at i = 4 (\'c\') vs P[4] = \'a\'',
        opLabel: 'i = 4, j = 4',
        metricA: 'T = "ababcababa"',
        metricB: 'P[0..4] = "ababa"',
        metricC: 'Phi = j = 4',
        nodes: [
          { id: 't03', label: 'T[0..3]: abab', sublabel: 'matched', x: 135, y: 80, w: 128, tone: 'ok' },
          { id: 't4', label: 'T[4]: \'c\'', sublabel: 'i = 4 (frozen)', x: 350, y: 80, w: 112, tone: 'danger' },
          { id: 'p4', label: 'P[4]: \'a\'', sublabel: 'j = 4 mismatch', x: 350, y: 200, w: 124, tone: 'danger' },
          { id: 'pi3', label: 'pi[3] = 2', sublabel: 'border "ab"', x: 615, y: 200, w: 120, tone: 'normal' },
        ],
        edges: [
          { from: 't03', to: 't4', label: 'scan i++', tone: 'ok', pillDx: 0, pillDy: -26 },
          { from: 't4', to: 'p4', label: "'c' != 'a'", tone: 'danger', pillDx: 58, pillDy: 0 },
          { from: 'p4', to: 'pi3', label: 'next j = ?', tone: 'active', dashed: true, pillDx: 0, pillDy: 24 },
        ],
      },
      {
        stepTitle: 'Step 1: Jump j = pi[3] = 2 (Keep T[2..3] = "ab" Matched)',
        opLabel: 'j: 4 -> 2, i = 4',
        metricA: 'Border reused: "ab"',
        metricB: 'Text rewind: 0 bytes',
        metricC: 'Phi: 4 -> 2 (-2)',
        nodes: [
          { id: 't23', label: 'T[2..3]: ab', sublabel: 'reused prefix', x: 135, y: 80, w: 128, tone: 'ok' },
          { id: 't4', label: 'T[4]: \'c\'', sublabel: 'i = 4 (no rewind)', x: 365, y: 80, w: 134, tone: 'warn' },
          { id: 'p2', label: 'P[2]: \'a\'', sublabel: 'j = pi[3] = 2', x: 365, y: 200, w: 126, tone: 'active' },
          { id: 'p0', label: 'P[0]: \'a\'', sublabel: 'pi[1] = 0', x: 625, y: 200, w: 118, tone: 'normal' },
        ],
        edges: [
          { from: 't23', to: 't4', label: 'already seen', tone: 'ok', pillDx: 0, pillDy: -26 },
          { from: 't4', to: 'p2', label: "check 'c' vs 'a'", tone: 'active', pillDx: 70, pillDy: 0 },
          { from: 'p2', to: 'p0', label: 'pi[1] = 0', tone: 'fail', dashed: true, pillDx: 0, pillDy: 24 },
        ],
      },
      {
        stepTitle: 'Step 2: j -> pi[1] = 0 Fails at \'c\'; i Advances to 5 & Matches "ababa"',
        opLabel: 'j: 2 -> 0, i: 4 -> 5',
        metricA: 'Mismatch ends at j = 0',
        metricB: 'Resumes P[0] at i = 5',
        metricC: 'Phi drops paid work',
        nodes: [
          { id: 't4', label: 'T[4]: \'c\'', sublabel: 'skip after j=0', x: 125, y: 80, w: 118, tone: 'normal' },
          { id: 't59', label: 'T[5..9]: ababa', sublabel: 'i = 5..9', x: 380, y: 80, w: 140, tone: 'ok' },
          { id: 'p0', label: 'P[0..4]: ababa', sublabel: 'j = 0 -> 5', x: 380, y: 200, w: 140, tone: 'ok' },
          { id: 'hit', label: 'MATCH @ idx 5', sublabel: 'j == m (5)', x: 655, y: 140, w: 132, tone: 'ok' },
        ],
        edges: [
          { from: 't4', to: 't59', label: 'i = 5', tone: 'active', pillDx: 0, pillDy: -26 },
          { from: 't59', to: 'p0', label: '5 char hits', tone: 'ok', pillDx: 58, pillDy: 0 },
          { from: 'p0', to: 'hit', label: 'emit pos 5', tone: 'ok', pillDx: 0, pillDy: 26 },
        ],
      },
      {
        stepTitle: 'Verdict: KMP Processes T[0..9] in O(n + m) with Zero Text Backtracking',
        opLabel: 'Total Ops <= 2n',
        metricA: 'Comparisons: 12 (n=10)',
        metricB: 'Rewinds: 0',
        metricC: 'Space: O(m) pi[] array',
        nodes: [
          { id: 't03', label: 'T[0..3]: abab', sublabel: '+4 potential', x: 125, y: 80, w: 124, tone: 'source' },
          { id: 't4', label: 'T[4]: \'c\'', sublabel: 'j: 4 -> 2 -> 0', x: 365, y: 80, w: 128, tone: 'warn' },
          { id: 't59', label: 'T[5..9]: ababa', sublabel: '+5 potential', x: 610, y: 80, w: 138, tone: 'ok' },
          { id: 'res', label: '1 Match @ 5', sublabel: 'j -> pi[4] = 3', x: 610, y: 200, w: 138, tone: 'ok' },
        ],
        edges: [
          { from: 't03', to: 't4', label: 'j = 4', tone: 'active', pillDx: 0, pillDy: -26 },
          { from: 't4', to: 't59', label: 'j = 0, i = 5', tone: 'active', pillDx: 0, pillDy: -26 },
          { from: 't59', to: 'res', label: 'O(n+m) bound', tone: 'ok', pillDx: 64, pillDy: 0 },
        ],
      },
    ],
  },

  'aho-corasick': {
    id: 'aho-corasick',
    shortLabel: '2. Aho–Corasick Links',
    title: 'Aho–Corasick Multi-Pattern Automaton for {"he", "she", "hers", "his"}',
    formulaNote: 'O(n + Sum|P_i| + z) scan via BFS fail(u) + dictionary out(u) links',
    questionStem:
      'Predict: Scanning "shers", the Aho–Corasick trie reaches state "she" (emitting {"she", "he"}) and reads next byte \'r\'. State "she" has no \'r\' goto edge, while fail("she") points to "he" (which has goto \'r\' -> "her"). How many input bytes does the scanner rewind?',
    options: [
      { id: 'rewind-2', label: 'Rewinds 2 bytes to \'h\'' },
      { id: 'zero-fail', label: '0 rewinds (fail -> "her")' },
      { id: 'restart-root', label: 'Resets to root, skips \'r\'' },
    ],
    truthId: 'zero-fail',
    truthLabel: '0 rewinds — follows fail("she") -> "he" -> goto(\'r\') = "her"',
    bannerTone: 'ok',
    stepSummaries: [
      'Automaton holds trie goto edges (solid) and Breadth-First Search (BFS) failure links (dashed). Predict what happens at state "she" on input \'r\'.',
      'Input "she" walks root -> s -> sh -> she. Dictionary suffix link out("she") -> "he" emits BOTH "she" and "he" in O(1) per output.',
      'Next char \'r\': "she" lacks goto(\'r\'), so scanner follows fail("she") -> "he", takes goto("he", \'r\') -> "her", then goto("her", \'s\') -> "hers"!',
      'Verdict: All 4 matches ("she", "he", "hers", "s"? -> "she", "he", "hers") are found in a single left-to-right pass with zero input rewinds.',
    ],
    verdictDetail: 'Compressed DFA transition table delta(u, c) precomputes fail chains so each input byte takes O(1) time.',
    steps: [
      {
        stepTitle: 'Step 0: Trie Built with BFS Fail Links (root -> s -> sh -> she)',
        opLabel: 'State: root (t=0)',
        metricA: 'Patterns: 4',
        metricB: 'Input: "shers"',
        metricC: 'Matches: {}',
        nodes: [
          { id: 'root', label: 'root', sublabel: 'depth 0', x: 105, y: 140, w: 92, tone: 'source' },
          { id: 'she', label: '"she"', sublabel: 'out: she, he', x: 350, y: 78, w: 118, tone: 'normal' },
          { id: 'he', label: '"he"', sublabel: 'out: he', x: 350, y: 202, w: 112, tone: 'normal' },
          { id: 'hers', label: '"hers"', sublabel: 'out: hers', x: 660, y: 202, w: 118, tone: 'normal' },
        ],
        edges: [
          { from: 'root', to: 'she', label: 's -> h -> e', tone: 'normal', pillDx: -10, pillDy: -26 },
          { from: 'root', to: 'he', label: 'h -> e', tone: 'normal', pillDx: -10, pillDy: 24 },
          { from: 'she', to: 'he', label: 'fail("she")', tone: 'fail', dashed: true, pillDx: 56, pillDy: 0 },
          { from: 'he', to: 'hers', label: 'r -> s', tone: 'normal', pillDx: 0, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Step 1: Read "she" -> Hit State "she" + Suffix Output "he"',
        opLabel: 'Input[0..2] = "she"',
        metricA: 'Current state: "she"',
        metricB: 'out("she"): she, he',
        metricC: 'Next char: \'r\'',
        nodes: [
          { id: 'root', label: 'root', sublabel: 'done', x: 105, y: 140, w: 92, tone: 'source' },
          { id: 'she', label: '"she"', sublabel: 'HIT she + he', x: 350, y: 78, w: 126, tone: 'ok' },
          { id: 'he', label: '"he"', sublabel: 'dict suffix', x: 350, y: 202, w: 114, tone: 'warn' },
          { id: 'hers', label: '"hers"', sublabel: 'waiting', x: 660, y: 202, w: 118, tone: 'normal' },
        ],
        edges: [
          { from: 'root', to: 'she', label: 's -> h -> e', tone: 'ok', pillDx: -10, pillDy: -26 },
          { from: 'root', to: 'he', label: 'h -> e', tone: 'normal', pillDx: -10, pillDy: 24 },
          { from: 'she', to: 'he', label: 'out + fail', tone: 'fail', dashed: true, pillDx: 56, pillDy: 0 },
          { from: 'he', to: 'hers', label: 'r -> s', tone: 'normal', pillDx: 0, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Step 2: On \'r\', Follow fail("she") -> "he", Then Goto \'r\' -> "her"',
        opLabel: 'Input[3] = \'r\'',
        metricA: '0 bytes rewound',
        metricB: 'fail("she") = "he"',
        metricC: 'goto("he",\'r\') = "her"',
        nodes: [
          { id: 'root', label: 'root', sublabel: 'depth 0', x: 105, y: 140, w: 92, tone: 'source' },
          { id: 'she', label: '"she"', sublabel: 'no goto(\'r\')', x: 350, y: 78, w: 122, tone: 'normal' },
          { id: 'he', label: '"he"', sublabel: 'has goto(\'r\')!', x: 350, y: 202, w: 122, tone: 'active' },
          { id: 'hers', label: '"her" -> "hers"', sublabel: 'on \'r\', \'s\'', x: 660, y: 202, w: 136, tone: 'ok' },
        ],
        edges: [
          { from: 'root', to: 'she', label: 's -> h -> e', tone: 'normal', pillDx: -10, pillDy: -26 },
          { from: 'root', to: 'he', label: 'h -> e', tone: 'normal', pillDx: -10, pillDy: 24 },
          { from: 'she', to: 'he', label: 'fail on \'r\'', tone: 'active', dashed: true, pillDx: 58, pillDy: 0 },
          { from: 'he', to: 'hers', label: 'goto \'r\',\'s\'', tone: 'ok', pillDx: 0, pillDy: 22 },
        ],
      },
      {
        stepTitle: 'Verdict: Single Streaming Pass Finds {"she", "he", "hers"}',
        opLabel: '1 Pass | 0 Rewinds',
        metricA: 'Matches emitted: 3',
        metricB: 'Input bytes read: 5',
        metricC: 'O(n + Sum|P| + z)',
        nodes: [
          { id: 'root', label: 'root', sublabel: 'start', x: 105, y: 140, w: 92, tone: 'source' },
          { id: 'she', label: '"she"', sublabel: 'emit @ idx 2', x: 350, y: 78, w: 124, tone: 'ok' },
          { id: 'he', label: '"he"', sublabel: 'via out("she")', x: 350, y: 202, w: 124, tone: 'ok' },
          { id: 'hers', label: '"hers"', sublabel: 'emit @ idx 4', x: 660, y: 202, w: 124, tone: 'ok' },
        ],
        edges: [
          { from: 'root', to: 'she', label: 's -> h -> e', tone: 'ok', pillDx: -10, pillDy: -26 },
          { from: 'root', to: 'he', label: 'h -> e', tone: 'normal', pillDx: -10, pillDy: 24 },
          { from: 'she', to: 'he', label: '0-rewind fail', tone: 'fail', dashed: true, pillDx: 60, pillDy: 0 },
          { from: 'he', to: 'hers', label: 'r -> s', tone: 'ok', pillDx: 0, pillDy: 22 },
        ],
      },
    ],
  },

  'lz77-fse': {
    id: 'lz77-fse',
    shortLabel: '3. LZ77 + FSE (zstd)',
    title: 'Zstandard (zstd) Pipeline: LZ77 Self-Overlapping Match + FSE/ANS Coding',
    formulaNote: 'tANS state x\' = (x >> k) + base[s] + readBits(k) packs fractional bits',
    questionStem:
      'Predict: Lempel–Ziv 77 (LZ77) scans "abcdabcdabcd" (12 bytes) with a 4-byte minimum match window. How does it encode bytes 4..11, and why does zstd pass those sequence tokens to Finite-State Entropy (FSE) instead of raw Huffman?',
    options: [
      { id: 'huff-per-char', label: '8 literals; Huffman 1 bit/sym floor' },
      { id: 'lz-match-fse', label: '1 match (off=4, len=8); FSE fractional bits' },
      { id: 'two-matches', label: '2 matches (off=8, len=4); FSE resets' },
    ],
    truthId: 'lz-match-fse',
    truthLabel: '1 self-overlapping match (off=4, len=8) + FSE fractional bits',
    bannerTone: 'ok',
    stepSummaries: [
      'Input "abcdabcdabcd" (12 bytes) enters the LZ77 hash-chain match finder. Predict the sequence tokens and why zstd chooses FSE.',
      'Bytes 0..3 ("abcd") have no prior 4-byte match, so LZ77 buffers them as 4 raw literals (LL = 4).',
      'At index 4, hash["abcd"] points to index 0 (offset = 4)! Copying byte-by-byte from pos - 4 extends matchLen all the way to 8 bytes (ML = 8).',
      'Verdict: Entire 12-byte input collapses to 1 Sequence (LL=4, OF=4, ML=8); FSE encodes skewed token distributions below Huffman\'s 1-bit/symbol floor.',
    ],
    verdictDetail: 'Overlap (matchLen > offset) acts as a Run-Length Repeater, and FSE approaches Shannon entropy via single-int states.',
    steps: [
      {
        stepTitle: 'Step 0: Raw 12-Byte Input Enters zstd LZ77 Hash-Chain Match Finder',
        opLabel: 'Input: 12 bytes',
        metricA: 'Bytes 0..3: "abcd"',
        metricB: 'Bytes 4..11: "abcdabcd"',
        metricC: 'Window: 4-byte hash',
        nodes: [
          { id: 'in', label: '"abcdabcdabcd"', sublabel: '12 bytes raw', x: 145, y: 140, w: 146, tone: 'source' },
          { id: 'lz', label: 'LZ77 Hash', sublabel: '4-byte window', x: 405, y: 140, w: 126, tone: 'normal' },
          { id: 'fse', label: 'FSE / tANS', sublabel: 'entropy coder', x: 675, y: 140, w: 132, tone: 'normal' },
        ],
        edges: [
          { from: 'in', to: 'lz', label: 'scan idx 0..11', tone: 'normal', pillDx: 0, pillDy: -26 },
          { from: 'lz', to: 'fse', label: 'sequences?', tone: 'normal', dashed: true, pillDx: 0, pillDy: -26 },
        ],
      },
      {
        stepTitle: 'Step 1: Bytes 0..3 Emit Literal Run "abcd" (LL = 4) & Seed Hash',
        opLabel: 'LL = 4 ("abcd")',
        metricA: 'hash["abcd"] = 0',
        metricB: 'Literals: 4 bytes',
        metricC: 'Cursor at idx 4',
        nodes: [
          { id: 'b03', label: 'idx 0..3: abcd', sublabel: 'literal run LL=4', x: 145, y: 90, w: 144, tone: 'warn' },
          { id: 'ht', label: 'Hash["abcd"]', sublabel: 'stores pos = 0', x: 405, y: 90, w: 132, tone: 'active' },
          { id: 'b411', label: 'idx 4..11', sublabel: 'next: "abcdabcd"', x: 405, y: 202, w: 144, tone: 'normal' },
          { id: 'fse', label: 'Huffman Lits', sublabel: 'codes "abcd"', x: 675, y: 90, w: 132, tone: 'normal' },
        ],
        edges: [
          { from: 'b03', to: 'ht', label: 'insert(0)', tone: 'active', pillDx: 0, pillDy: -26 },
          { from: 'ht', to: 'fse', label: '4 lits', tone: 'normal', pillDx: 0, pillDy: -26 },
          { from: 'ht', to: 'b411', label: 'probe @ idx 4', tone: 'active', pillDx: 66, pillDy: 0 },
        ],
      },
      {
        stepTitle: 'Step 2: Self-Overlapping Match (OF = 4, ML = 8) Copies Period "abcd"',
        opLabel: '1 Seq: (4, 4, 8)',
        metricA: 'Offset = 4 - 0 = 4',
        metricB: 'MatchLen = 8 (> off!)',
        metricC: 'repcode[0] = 4',
        nodes: [
          { id: 'b03', label: 'buf[0..3]: abcd', sublabel: 'reference period', x: 145, y: 90, w: 144, tone: 'ok' },
          { id: 'lz', label: 'Match (4, 8)', sublabel: 'copy buf[i - 4]', x: 405, y: 90, w: 136, tone: 'ok' },
          { id: 'out', label: 'Seq (LL=4,OF=4,ML=8)', sublabel: '3 tokens total', x: 405, y: 202, w: 168, tone: 'active' },
          { id: 'fse', label: '3 FSE Tables', sublabel: 'LL / OF / ML states', x: 675, y: 202, w: 148, tone: 'active' },
        ],
        edges: [
          { from: 'b03', to: 'lz', label: 'repeat x2', tone: 'ok', pillDx: 0, pillDy: -26 },
          { from: 'lz', to: 'out', label: 'emit 1 seq', tone: 'ok', pillDx: 56, pillDy: 0 },
          { from: 'out', to: 'fse', label: 'table lookup', tone: 'active', pillDx: 0, pillDy: -26 },
        ],
      },
      {
        stepTitle: 'Verdict: 1 LZ77 Sequence + FSE Fractional-Bit Encoding Beats Huffman Floor',
        opLabel: 'H(p) < 1 bit/sym',
        metricA: '1 Match covers 8 bytes',
        metricB: 'FSE: table shift + add',
        metricC: 'Zero mul/div per sym',
        nodes: [
          { id: 'seq', label: 'Seq (4, 4, 8)', sublabel: 'Huffman lits + FSE', x: 145, y: 140, w: 146, tone: 'ok' },
          { id: 'fse', label: 'FSE State x', sublabel: 'fractional bits < 1', x: 415, y: 140, w: 146, tone: 'ok' },
          { id: 'dec', label: 'Decoded 12B', sublabel: 'GB/s throughput', x: 680, y: 140, w: 138, tone: 'ok' },
        ],
        edges: [
          { from: 'seq', to: 'fse', label: 'interleaved LL/OF/ML', tone: 'ok', pillDx: 0, pillDy: -26 },
          { from: 'fse', to: 'dec', label: 'copy off=4, len=8', tone: 'ok', pillDx: 0, pillDy: -26 },
        ],
      },
    ],
  },

  'redos-vs-re2': {
    id: 'redos-vs-re2',
    shortLabel: '4. ReDoS vs. Thompson',
    title: 'Ambiguous Regex ^(a+)+$ on "aaaa!" — Backtracking NFA vs. Thompson DFA',
    formulaNote: 'Backtracking: O(2^n) paths | Thompson State-Set: O(n * |P|) steps',
    questionStem:
      'Predict: Regex ^(a+)+$ runs on input "aaaa!" (4 \'a\' chars followed by mismatch \'!\'). Roughly how many match attempts/states does a backtracking Nondeterministic Finite Automaton (NFA) explore versus a Thompson NFA state-set simulation?',
    options: [
      { id: 'both-linear', label: 'Both take ~5 linear steps' },
      { id: 'backtrack-exp', label: 'Backtrack ~31 calls vs Thompson 5 steps' },
      { id: 'thompson-exp', label: 'Thompson ~16 sets vs Backtrack 5' },
    ],
    truthId: 'backtrack-exp',
    truthLabel: 'Backtracking explores 31 recursive calls (2^4 = 16 leaves) vs. 5 Thompson steps',
    bannerTone: 'danger',
    stepSummaries: [
      'Regex ^(a+)+$ creates two choices after every \'a\': extend inner a+ OR split into a new outer + group. Predict step counts on "aaaa!".',
      'Backtracking NFA greedily consumes "aaaa", hits \'!\', then recursively retries EVERY partition of the 4 \'a\'s (16 leaf splits = 31 calls).',
      'Thompson NFA / RE2 deduplicates active states into a set S (size <= 2) per character. Reading 4 \'a\'s + \'!\' executes just 5 lockstep transitions.',
      'Verdict: Backtracking explodes exponentially (ReDoS freeze at n=30 -> 10^9 steps); Thompson/RE2 finishes in guaranteed O(n * |P|) time.',
    ],
    verdictDetail: 'Set deduplication merges identical NFA states instead of re-exploring equivalent prefix partitions.',
    steps: [
      {
        stepTitle: 'Step 0: Pattern ^(a+)+$ Has Ambiguous Split Before Each \'a\'',
        opLabel: 'Input: "aaaa!" (n=4)',
        metricA: 'Backtrack calls: 0',
        metricB: 'Thompson steps: 0',
        metricC: 'Trap: \'!\' at idx 4',
        nodes: [
          { id: 'q0', label: 'Start q0', sublabel: 'read "aaaa!"', x: 115, y: 140, w: 110, tone: 'source' },
          { id: 'bt', label: 'Backtrack Tree', sublabel: '2 ways per \'a\'', x: 400, y: 80, w: 144, tone: 'warn' },
          { id: 'th', label: 'Thompson Set S', sublabel: 'dedup states', x: 400, y: 202, w: 144, tone: 'ok' },
          { id: 'end', label: 'Reject \'!\'', sublabel: 'at idx 4', x: 685, y: 140, w: 118, tone: 'normal' },
        ],
        edges: [
          { from: 'q0', to: 'bt', label: 'DFS stack', tone: 'danger', pillDx: -10, pillDy: -26 },
          { from: 'q0', to: 'th', label: 'lockstep BFS', tone: 'ok', pillDx: -10, pillDy: 24 },
          { from: 'bt', to: 'end', label: '2^n branches?', tone: 'danger', dashed: true, pillDx: 10, pillDy: -26 },
          { from: 'th', to: 'end', label: '5 steps?', tone: 'ok', dashed: true, pillDx: 10, pillDy: 24 },
        ],
      },
      {
        stepTitle: 'Step 1: Backtracking NFA Exhausts 2^4 = 16 Leaf Partitions of "aaaa"',
        opLabel: 'NFA Calls: 31',
        metricA: 'Splits: (aaaa), (aaa)(a)...',
        metricB: 'Leaf failures: 16',
        metricC: 'At n=30: >10^9 calls!',
        nodes: [
          { id: 'root', label: 'a_0 (1)', sublabel: 'greedy 4', x: 110, y: 140, w: 100, tone: 'danger' },
          { id: 'l1', label: '2 splits', sublabel: 'after a_1', x: 290, y: 90, w: 108, tone: 'danger' },
          { id: 'l2', label: '4 -> 8 splits', sublabel: 'after a_2, a_3', x: 485, y: 90, w: 126, tone: 'danger' },
          { id: 'fail', label: '16x \'!\' FAIL', sublabel: '31 total calls', x: 685, y: 140, w: 132, tone: 'danger' },
        ],
        edges: [
          { from: 'root', to: 'l1', label: 'x2', tone: 'danger', pillDx: 0, pillDy: -26 },
          { from: 'l1', to: 'l2', label: 'x4', tone: 'danger', pillDx: 0, pillDy: -26 },
          { from: 'l2', to: 'fail', label: 'x2 = 16 leaves', tone: 'danger', pillDx: 12, pillDy: -26 },
        ],
      },
      {
        stepTitle: 'Step 2: Thompson NFA Merges Duplicate States Into S = {q1, q2} per Char',
        opLabel: 'Thompson: 5 steps',
        metricA: 'Max |S| = 2 states',
        metricB: 'Visited gen stamp: O(1)',
        metricC: 'Zero exponential split',
        nodes: [
          { id: 's0', label: 't=0..3: \'a\'', sublabel: 'S = {q1, q2}', x: 135, y: 140, w: 126, tone: 'ok' },
          { id: 'dedup', label: 'Dedup Stamp', sublabel: 'merges 16 -> 1', x: 410, y: 140, w: 138, tone: 'ok' },
          { id: 'rej', label: 't=4: \'!\' -> {}', sublabel: 'halt in 5 steps', x: 680, y: 140, w: 138, tone: 'ok' },
        ],
        edges: [
          { from: 's0', to: 'dedup', label: '4 steps (|S|<=2)', tone: 'ok', pillDx: 0, pillDy: -26 },
          { from: 'dedup', to: 'rej', label: 'S becomes empty', tone: 'ok', pillDx: 0, pillDy: -26 },
        ],
      },
      {
        stepTitle: 'Verdict: Exponential ReDoS (O(2^n)) vs. Linear Thompson/RE2 (O(n * |P|))',
        opLabel: '31 Calls vs. 5 Steps',
        metricA: 'Backtrack: O(2^n) ReDoS',
        metricB: 'Thompson: O(n * |P|)',
        metricC: 'Lazy DFA: O(n) cached',
        nodes: [
          { id: 'bt', label: 'Backtrack NFA', sublabel: '31 calls (n=4)', x: 160, y: 86, w: 146, tone: 'danger' },
          { id: 'th', label: 'Thompson NFA', sublabel: '5 steps (n=4)', x: 160, y: 196, w: 146, tone: 'ok' },
          { id: 're2', label: 'RE2 / Rust regex', sublabel: 'immune to ReDoS', x: 645, y: 140, w: 158, tone: 'ok' },
        ],
        edges: [
          { from: 'bt', to: 're2', label: '10^9 @ n=30 (hangs)', tone: 'danger', pillDx: 0, pillDy: -26 },
          { from: 'th', to: 're2', label: 'linear O(n * |P|) guarantee', tone: 'ok', pillDx: 0, pillDy: 26 },
        ],
      },
    ],
  },
};

export function StringMatchAndRedosLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('kmp-border');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo07-lab-anim',
        { opacity: 0.58, y: 4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: 0.03,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truthId;
  const bannerClass = !showVerdict
    ? ''
    : preset.bannerTone === 'ok'
    ? 'lab-banner--ok'
    : preset.bannerTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive String Matching, zstd Compression & ReDoS Automata Lab"
      badge="Strings & ReDoS · POE"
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
            onClick={resetLab}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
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
        </div>

        {/* Step-0 POE Prediction Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.7rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.45rem',
              fontSize: '0.82rem',
              lineHeight: 1.4,
            }}
          >
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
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

        {/* Diagram Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.formulaNote}
            </span>
          </div>

          <svg
            viewBox="0 0 840 310"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`String matching and automata trace: ${snap.stepTitle}`}
          >
            <defs>
              <marker id="algo07-lab-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
              <marker id="algo07-lab-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="algo07-lab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="algo07-lab-fail" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="algo07-lab-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="10"
              y="8"
              width="820"
              height="294"
              rx="9"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="24" y="29" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.stepTitle}
            </text>
            <text x="814" y="29" textAnchor="end" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {snap.opLabel}
            </text>

            {/* Edges */}
            {snap.edges.map((edge, idx) => {
              const src = snap.nodes.find((n) => n.id === edge.from);
              const dst = snap.nodes.find((n) => n.id === edge.to);
              if (!src || !dst) return null;

              const srcHw = (src.w ?? 116) / 2;
              const dstHw = (dst.w ?? 116) / 2;
              const dx = dst.x - src.x;
              const dy = dst.y - src.y;
              const len = Math.max(Math.hypot(dx, dy), 1);
              const ux = dx / len;
              const uy = dy / len;

              const startX = src.x + ux * (Math.abs(ux) > 0.4 ? srcHw + 2 : 24);
              const startY = src.y + uy * (Math.abs(uy) > 0.4 ? 26 : 16);
              const endX = dst.x - ux * (Math.abs(ux) > 0.4 ? dstHw + 6 : 28);
              const endY = dst.y - uy * (Math.abs(uy) > 0.4 ? 28 : 18);
              const midX = (startX + endX) / 2;
              const midY = (startY + endY) / 2;
              const pillX = midX + (edge.pillDx ?? 0);
              const pillY = midY + (edge.pillDy ?? -22);

              const stroke =
                edge.tone === 'ok'
                  ? 'var(--ok)'
                  : edge.tone === 'active'
                  ? 'var(--accent)'
                  : edge.tone === 'fail'
                  ? 'var(--warn)'
                  : edge.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--border-strong)';
              const marker =
                edge.tone === 'ok'
                  ? 'url(#algo07-lab-ok)'
                  : edge.tone === 'active'
                  ? 'url(#algo07-lab-act)'
                  : edge.tone === 'fail'
                  ? 'url(#algo07-lab-fail)'
                  : edge.tone === 'danger'
                  ? 'url(#algo07-lab-danger)'
                  : 'url(#algo07-lab-norm)';

              const pillWidth = Math.max(66, edge.label.length * 6.8 + 18);

              return (
                <g key={`edge-${idx}`} className="algo07-lab-anim">
                  <line
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    stroke={stroke}
                    strokeWidth={edge.tone && edge.tone !== 'normal' ? 2.1 : 1.6}
                    strokeDasharray={edge.dashed ? '5 3' : undefined}
                    markerEnd={marker}
                  />
                  <rect
                    x={pillX - pillWidth / 2}
                    y={pillY - 10}
                    width={pillWidth}
                    height="19"
                    rx="5"
                    fill="var(--bg-subtle)"
                    stroke={stroke}
                    strokeWidth="1.1"
                  />
                  <text
                    x={pillX}
                    y={pillY + 3}
                    textAnchor="middle"
                    fontSize="9.3"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={
                      edge.tone === 'ok'
                        ? 'var(--ok)'
                        : edge.tone === 'active'
                        ? 'var(--accent)'
                        : edge.tone === 'fail'
                        ? 'var(--warn)'
                        : edge.tone === 'danger'
                        ? 'var(--danger)'
                        : 'var(--text-secondary)'
                    }
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {snap.nodes.map((node) => {
              const w = node.w ?? 116;
              const fill =
                node.tone === 'source' || node.tone === 'active'
                  ? 'var(--accent-soft)'
                  : node.tone === 'ok'
                  ? 'var(--ok-soft)'
                  : node.tone === 'warn'
                  ? 'var(--warn-soft)'
                  : node.tone === 'danger'
                  ? 'var(--danger-soft)'
                  : 'var(--bg-subtle)';
              const stroke =
                node.tone === 'source' || node.tone === 'active'
                  ? 'var(--accent)'
                  : node.tone === 'ok'
                  ? 'var(--ok)'
                  : node.tone === 'warn'
                  ? 'var(--warn)'
                  : node.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--border-strong)';
              return (
                <g key={`node-${node.id}`} className="algo07-lab-anim">
                  <rect
                    x={node.x - w / 2}
                    y={node.y - 23}
                    width={w}
                    height="46"
                    rx="8"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={node.x}
                    y={node.y - 2}
                    textAnchor="middle"
                    fontSize="11.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 14}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}

            {/* Bottom Metrics Bar */}
            <rect
              x="24"
              y="252"
              width="792"
              height="38"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="40" y="275" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {snap.metricA}   |   {snap.metricB}   |   {snap.metricC}
            </text>
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.bannerTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.bannerTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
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
                  <strong>Verdict:</strong> {preset.truthLabel} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${
                          preset.options.find((o) => o.id === prediction)?.label ?? prediction
                        }) differed`}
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
