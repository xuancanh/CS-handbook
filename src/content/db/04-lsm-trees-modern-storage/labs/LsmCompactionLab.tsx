import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownToLine,
  Database,
  Layers,
  ListFilter,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface KvEntry {
  key: string;
  value: string;
  tombstone: boolean;
  seq: number;
}

interface SsTable {
  id: string;
  level: 0 | 1 | 2;
  entries: KvEntry[];
  minKey: string;
  maxKey: string;
  bloom: boolean[];
  createdSeq: number;
}

type CompactionMode = 'leveled' | 'size-tiered';

type ProbeStatus =
  | 'mem-hit'
  | 'mem-miss'
  | 'range-skip'
  | 'bloom-skip'
  | 'bloom-fp'
  | 'disk-hit'
  | 'disk-tombstone'
  | 'scan-merge';

interface ProbeStep {
  targetId: string; // 'memtable' or sstable id
  status: ProbeStatus;
  detail: string;
  diskIo: boolean;
}

interface LookupTrace {
  key: string;
  isRangeScan?: boolean;
  steps: ProbeStep[];
  result: string;
  resultTone: 'ok' | 'warn' | 'danger';
  diskReads: number;
  bloomSkips: number;
  falsePositives: number;
}

const BLOOM_BITS = 12;
const MEMTABLE_LIMIT = 4;
const LEVELED_SST_MAX_ENTRIES = 3;

/** Deterministic byte/ASCII comparator (avoids locale-dependent ordering bugs). */
function cmpKey(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function hash1(key: string): number {
  let h = 17;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return h % BLOOM_BITS;
}

function hash2(key: string): number {
  let h = 53;
  for (let i = 0; i < key.length; i++) {
    h = (h * 131 + key.charCodeAt(i) * 7) >>> 0;
  }
  const b = h % BLOOM_BITS;
  return b === hash1(key) ? (b + 5) % BLOOM_BITS : b;
}

function buildBloom(entries: KvEntry[]): boolean[] {
  const bits = Array<boolean>(BLOOM_BITS).fill(false);
  for (const e of entries) {
    bits[hash1(e.key)] = true;
    bits[hash2(e.key)] = true;
  }
  return bits;
}

function bloomMightContain(bloom: boolean[], key: string): boolean {
  return bloom[hash1(key)] && bloom[hash2(key)];
}

function makeSst(
  id: string,
  level: 0 | 1 | 2,
  rawEntries: KvEntry[],
  createdSeq: number
): SsTable {
  const entries = [...rawEntries].sort((a, b) => cmpKey(a.key, b.key));
  return {
    id,
    level,
    entries,
    minKey: entries[0]?.key ?? '',
    maxKey: entries[entries.length - 1]?.key ?? '',
    bloom: buildBloom(entries),
    createdSeq,
  };
}

function deduplicateSorted(lists: KvEntry[][], dropTombstones: boolean): KvEntry[] {
  const byKey = new Map<string, KvEntry>();
  for (const list of lists) {
    for (const entry of list) {
      const existing = byKey.get(entry.key);
      if (!existing || entry.seq > existing.seq) {
        byKey.set(entry.key, entry);
      }
    }
  }
  const out = [...byKey.values()].filter((e) => !(dropTombstones && e.tombstone));
  out.sort((a, b) => cmpKey(a.key, b.key));
  return out;
}

function rangesOverlap(aMin: string, aMax: string, bMin: string, bMax: string): boolean {
  return cmpKey(aMin, bMax) <= 0 && cmpKey(bMin, aMax) <= 0;
}

interface EngineState {
  memtable: KvEntry[];
  l0: SsTable[];
  l1: SsTable[];
  l2: SsTable[];
  seq: number;
  sstCounter: number;
  logicalWrites: number;
  diskEntriesWritten: number;
  lastTransientSpaceAmp: number | null;
}

function createInitialState(): EngineState {
  // Strictly unique, monotonically increasing sequence numbers from oldest (L2) to newest (MemTable)
  const l2: SsTable[] = [
    makeSst(
      'SST-1',
      2,
      [
        { key: 'k05', value: 'z0', tombstone: false, seq: 1 },
        { key: 'k42', value: 'old', tombstone: false, seq: 2 },
        { key: 'k48', value: 'z4', tombstone: false, seq: 3 },
      ],
      3
    ),
    makeSst(
      'SST-2',
      2,
      [
        { key: 'k52', value: 'z5', tombstone: false, seq: 4 },
        { key: 'k80', value: 'z8', tombstone: false, seq: 5 },
        { key: 'k95', value: 'z9', tombstone: false, seq: 6 },
      ],
      6
    ),
  ];

  const l1: SsTable[] = [
    makeSst(
      'SST-3',
      1,
      [
        { key: 'k12', value: 'a1', tombstone: false, seq: 7 },
        { key: 'k25', value: 'v1', tombstone: false, seq: 8 },
        { key: 'k38', value: 'b2', tombstone: false, seq: 9 },
      ],
      9
    ),
    makeSst(
      'SST-4',
      1,
      [
        { key: 'k50', value: 'c3', tombstone: false, seq: 10 },
        { key: 'k74', value: 'd4', tombstone: false, seq: 11 },
        { key: 'k88', value: 'e5', tombstone: false, seq: 12 },
      ],
      12
    ),
  ];

  const l0: SsTable[] = [
    makeSst(
      'SST-6',
      0,
      [
        { key: 'k15', value: 'v4', tombstone: false, seq: 16 },
        { key: 'k42', value: '', tombstone: true, seq: 17 },
        { key: 'k70', value: 'v8', tombstone: false, seq: 18 },
      ],
      18
    ),
    makeSst(
      'SST-5',
      0,
      [
        { key: 'k10', value: 'v1', tombstone: false, seq: 13 },
        { key: 'k30', value: 'v3', tombstone: false, seq: 14 },
        { key: 'k65', value: 'v5', tombstone: false, seq: 15 },
      ],
      15
    ),
  ];

  const memtable: KvEntry[] = [
    { key: 'k25', value: 'v2', tombstone: false, seq: 19 },
    { key: 'k60', value: 'v9', tombstone: false, seq: 20 },
  ];

  return {
    memtable,
    l0,
    l1,
    l2,
    seq: 21,
    sstCounter: 7,
    logicalWrites: 20,
    diskEntriesWritten: 30,
    lastTransientSpaceAmp: null,
  };
}

function normalizeKey(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'k35';
  if (/^\d{1,2}$/.test(trimmed)) {
    return `k${trimmed.padStart(2, '0')}`;
  }
  return trimmed.slice(0, 6);
}

export function LsmCompactionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [engine, setEngine] = useState<EngineState>(() => createInitialState());
  const [mode, setMode] = useState<CompactionMode>('leveled');
  const [keyInput, setKeyInput] = useState('k42');
  const [valInput, setValInput] = useState('v7');
  const [lookupTrace, setLookupTrace] = useState<LookupTrace | null>(null);
  const [visibleSteps, setVisibleSteps] = useState<number>(0);
  const [banner, setBanner] = useState<{ tone: 'ok' | 'warn' | 'danger'; text: string }>({
    tone: 'ok',
    text: 'Ready: Try Point Get(k42) to trace Tombstone shadowing, Range Scan [k10..k50] for min-heap merging, or Flush + Compact under Leveled vs. Size-Tiered.',
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Find a deterministic absent key that triggers a real Bloom false positive in at least one SSTable
  const sampleFpKey = useMemo(() => {
    const present = new Set<string>();
    engine.memtable.forEach((e) => present.add(e.key));
    [...engine.l0, ...engine.l1, ...engine.l2].forEach((sst) =>
      sst.entries.forEach((e) => present.add(e.key))
    );
    const allSsts = [...engine.l0, ...engine.l1, ...engine.l2];
    for (let n = 10; n <= 94; n++) {
      const candidate = `k${String(n).padStart(2, '0')}`;
      if (present.has(candidate)) continue;
      for (const sst of allSsts) {
        if (
          cmpKey(candidate, sst.minKey) >= 0 &&
          cmpKey(candidate, sst.maxKey) <= 0 &&
          bloomMightContain(sst.bloom, candidate)
        ) {
          return candidate;
        }
      }
    }
    return null;
  }, [engine]);

  // Compute live RUM amplification metrics (disk-only SA so SA >= 1.00x; incremental RA during trace)
  const metrics = useMemo(() => {
    const allDiskSsts = [...engine.l0, ...engine.l1, ...engine.l2];
    const totalDiskEntries = allDiskSsts.reduce((acc, s) => acc + s.entries.length, 0);

    // Compute unique live keys strictly ON DISK (excluding RAM MemTable) so disk SA can never drop < 1.0x
    const latestDiskByKey = new Map<string, KvEntry>();
    for (const sst of allDiskSsts) {
      for (const e of sst.entries) {
        const prev = latestDiskByKey.get(e.key);
        if (!prev || e.seq > prev.seq) latestDiskByKey.set(e.key, e);
      }
    }
    let diskLiveKeys = 0;
    for (const e of latestDiskByKey.values()) {
      if (!e.tombstone) diskLiveKeys++;
    }

    const writeAmp = engine.diskEntriesWritten / Math.max(engine.logicalWrites, 1);
    const spaceAmp =
      totalDiskEntries === 0
        ? 1
        : diskLiveKeys === 0
        ? totalDiskEntries
        : totalDiskEntries / diskLiveKeys;

    // Incremental RA / Bloom skips / FPs as animation progresses (never spoils at t=0)
    const activeSteps = lookupTrace ? lookupTrace.steps.slice(0, visibleSteps) : [];
    const readAmp = lookupTrace
      ? activeSteps.filter((s) => s.diskIo).length
      : null;
    const bloomSkips = activeSteps.filter((s) => s.status === 'bloom-skip').length;
    const falsePositives = activeSteps.filter((s) => s.status === 'bloom-fp').length;

    return {
      writeAmp,
      spaceAmp,
      readAmp,
      diskLiveKeys,
      totalDiskEntries,
      bloomSkips,
      falsePositives,
    };
  }, [engine, lookupTrace, visibleSteps]);

  const pulseNode = (targetId: string) => {
    if (reducedMotion || !stageRef.current) return;
    const el = stageRef.current.querySelector(`[data-lsm-id="${targetId}"]`);
    if (el) {
      gsap.fromTo(
        el,
        { scale: 0.97, boxShadow: '0 0 0 3px var(--accent)' },
        { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.3, ease: 'power2.out' }
      );
    }
  };

  const handlePutOrDelete = (tombstone: boolean) => {
    clearTimers();
    setLookupTrace(null);
    setVisibleSteps(0);
    const k = normalizeKey(keyInput);
    const v = tombstone ? '' : (valInput.trim() || 'v1').slice(0, 8);

    setEngine((prev) => {
      const nextSeq = prev.seq;
      const filtered = prev.memtable.filter((e) => e.key !== k);
      const nextMem = [...filtered, { key: k, value: v, tombstone, seq: nextSeq }].sort((a, b) =>
        cmpKey(a.key, b.key)
      );
      return {
        ...prev,
        memtable: nextMem,
        seq: nextSeq + 1,
        logicalWrites: prev.logicalWrites + 1,
        lastTransientSpaceAmp: null,
      };
    });

    pulseNode('memtable');
    setBanner({
      tone: tombstone ? 'warn' : 'ok',
      text: tombstone
        ? `Delete(${k}): Appended Tombstone (${k} → †) to MemTable in RAM. Immutable SSTables on disk are untouched!`
        : `Put(${k}, "${v}"): Appended to Crash Log + inserted sorted into RAM MemTable (O(log M), zero random disk I/O).`,
    });
  };

  const handleFlush = () => {
    clearTimers();
    setLookupTrace(null);
    setVisibleSteps(0);
    if (engine.memtable.length === 0) {
      setBanner({ tone: 'warn', text: 'MemTable is empty — insert or delete keys before flushing.' });
      return;
    }

    const newSstId = `SST-${engine.sstCounter}`;
    const flushedCount = engine.memtable.length;

    setEngine((prev) => {
      const newSst = makeSst(`SST-${prev.sstCounter}`, 0, prev.memtable, prev.seq);
      return {
        ...prev,
        memtable: [],
        l0: [newSst, ...prev.l0], // newest L0 first
        sstCounter: prev.sstCounter + 1,
        diskEntriesWritten: prev.diskEntriesWritten + prev.memtable.length,
        lastTransientSpaceAmp: null,
      };
    });

    const tid = window.setTimeout(() => pulseNode(newSstId), 20);
    timersRef.current.push(tid);
    setBanner({
      tone: 'ok',
      text: `Flushed ${flushedCount} MemTable entries sequentially → immutable ${newSstId} in L0 (with 12-bit Bloom filter). L0 files may overlap!`,
    });
  };

  const handleCompact = () => {
    clearTimers();
    setLookupTrace(null);
    setVisibleSteps(0);

    if (mode === 'leveled') {
      // Leveled Compaction: L0 -> L1 (non-overlapping), or if L0 empty, L1 -> L2 (purging tombstones safely at bottommost L2)
      if (engine.l0.length > 0) {
        const l0Min = engine.l0.reduce(
          (m, s) => (cmpKey(s.minKey, m) < 0 ? s.minKey : m),
          engine.l0[0].minKey
        );
        const l0Max = engine.l0.reduce(
          (m, s) => (cmpKey(s.maxKey, m) > 0 ? s.maxKey : m),
          engine.l0[0].maxKey
        );

        // Expand overlap to fixed point in case user switched from Size-Tiered with overlapping L1 runs
        let batchMin = l0Min;
        let batchMax = l0Max;
        let overlappingL1: SsTable[] = [];
        let untouchedL1: SsTable[] = engine.l1;
        let expanded = true;
        while (expanded) {
          expanded = false;
          const nextUntouched: SsTable[] = [];
          for (const s of untouchedL1) {
            if (rangesOverlap(batchMin, batchMax, s.minKey, s.maxKey)) {
              overlappingL1.push(s);
              if (cmpKey(s.minKey, batchMin) < 0) batchMin = s.minKey;
              if (cmpKey(s.maxKey, batchMax) > 0) batchMax = s.maxKey;
              expanded = true;
            } else {
              nextUntouched.push(s);
            }
          }
          untouchedL1 = nextUntouched;
        }

        // Preserve tombstones because L2 may still hold older shadowed values
        const merged = deduplicateSorted(
          [...engine.l0.map((s) => s.entries), ...overlappingL1.map((s) => s.entries)],
          false
        );

        setEngine((prev) => {
          let nextId = prev.sstCounter;
          const newL1Ssts: SsTable[] = [];
          for (let i = 0; i < merged.length; i += LEVELED_SST_MAX_ENTRIES) {
            newL1Ssts.push(
              makeSst(`SST-${nextId++}`, 1, merged.slice(i, i + LEVELED_SST_MAX_ENTRIES), prev.seq)
            );
          }
          const combinedL1 = [...untouchedL1, ...newL1Ssts].sort((a, b) =>
            cmpKey(a.minKey, b.minKey)
          );
          return {
            ...prev,
            l0: [],
            l1: combinedL1,
            sstCounter: nextId,
            diskEntriesWritten: prev.diskEntriesWritten + merged.length,
            lastTransientSpaceAmp: null,
          };
        });

        setBanner({
          tone: 'ok',
          text: `Leveled Compact (L0 → L1): Merge-sorted ${engine.l0.length} L0 + ${overlappingL1.length} overlapping L1 file(s) → ${merged.length} entries in disjoint L1 runs. Tombstones kept (L2 still below).`,
        });
        return;
      }

      if (engine.l1.length > 0) {
        // Pick L1[0] + any overlapping L1 peers (prevents Ghost-Key Resurrection after switching from Size-Tiered!)
        let batchMin = engine.l1[0].minKey;
        let batchMax = engine.l1[0].maxKey;
        const pickedL1: SsTable[] = [engine.l1[0]];
        let remainingL1: SsTable[] = engine.l1.slice(1);
        let expanded = true;
        while (expanded) {
          expanded = false;
          const nextRemaining: SsTable[] = [];
          for (const s of remainingL1) {
            if (rangesOverlap(batchMin, batchMax, s.minKey, s.maxKey)) {
              pickedL1.push(s);
              if (cmpKey(s.minKey, batchMin) < 0) batchMin = s.minKey;
              if (cmpKey(s.maxKey, batchMax) > 0) batchMax = s.maxKey;
              expanded = true;
            } else {
              nextRemaining.push(s);
            }
          }
          remainingL1 = nextRemaining;
        }

        // Also absorb any overlapping L2 files iteratively (in case L2 had overlapping STCS runs)
        const overlappingL2: SsTable[] = [];
        let untouchedL2: SsTable[] = engine.l2;
        let l2Expanded = true;
        while (l2Expanded) {
          l2Expanded = false;
          const nextUntouched: SsTable[] = [];
          for (const s of untouchedL2) {
            if (rangesOverlap(batchMin, batchMax, s.minKey, s.maxKey)) {
              overlappingL2.push(s);
              if (cmpKey(s.minKey, batchMin) < 0) batchMin = s.minKey;
              if (cmpKey(s.maxKey, batchMax) > 0) batchMax = s.maxKey;
              l2Expanded = true;
            } else {
              nextUntouched.push(s);
            }
          }
          untouchedL2 = nextUntouched;
        }

        // Only safe to drop tombstones if no untouched L1 or L2 file overlaps the expanded batch range
        const hasOverlapLeft =
          remainingL1.some((s) => rangesOverlap(batchMin, batchMax, s.minKey, s.maxKey)) ||
          untouchedL2.some((s) => rangesOverlap(batchMin, batchMax, s.minKey, s.maxKey));
        const dropTombstones = !hasOverlapLeft;

        const tombstonesBefore =
          pickedL1.reduce((a, s) => a + s.entries.filter((e) => e.tombstone).length, 0) +
          overlappingL2.reduce((a, s) => a + s.entries.filter((e) => e.tombstone).length, 0);

        const merged = deduplicateSorted(
          [...pickedL1.map((s) => s.entries), ...overlappingL2.map((s) => s.entries)],
          dropTombstones
        );

        setEngine((prev) => {
          let nextId = prev.sstCounter;
          const newL2Ssts: SsTable[] = [];
          for (let i = 0; i < merged.length; i += LEVELED_SST_MAX_ENTRIES) {
            newL2Ssts.push(
              makeSst(`SST-${nextId++}`, 2, merged.slice(i, i + LEVELED_SST_MAX_ENTRIES), prev.seq)
            );
          }
          const combinedL2 = [...untouchedL2, ...newL2Ssts].sort((a, b) =>
            cmpKey(a.minKey, b.minKey)
          );
          return {
            ...prev,
            l1: remainingL1,
            l2: combinedL2,
            sstCounter: nextId,
            diskEntriesWritten: prev.diskEntriesWritten + merged.length,
            lastTransientSpaceAmp: null,
          };
        });

        setBanner({
          tone: 'ok',
          text: `Leveled Compact (${pickedL1.map((s) => s.id).join('+')} → Bottommost L2): Merged with ${overlappingL2.length} L2 file(s), wrote ${merged.length} entries, and ${dropTombstones ? `reclaimed ${tombstonesBefore} tombstone(s)` : 'preserved tombstones (overlapping older runs remain)'}!`,
        });
        return;
      }

      setBanner({
        tone: 'warn',
        text: 'Nothing left in L0 or L1 to compact! Put & Flush new keys first.',
      });
      return;
    }

    // Size-Tiered Compaction: merge same-tier runs into ONE larger run without rewriting peers
    if (engine.l0.length >= 2) {
      const canDrop = engine.l1.length === 0 && engine.l2.length === 0;
      const merged = deduplicateSorted(
        engine.l0.map((s) => s.entries),
        canDrop
      );
      const transientSA =
        (metrics.totalDiskEntries + merged.length) / Math.max(metrics.diskLiveKeys, 1);

      setEngine((prev) => {
        const newRun = makeSst(`SST-${prev.sstCounter}`, 1, merged, prev.seq);
        return {
          ...prev,
          l0: [],
          l1: [newRun, ...prev.l1],
          sstCounter: prev.sstCounter + 1,
          diskEntriesWritten: prev.diskEntriesWritten + merged.length,
          lastTransientSpaceAmp: transientSA,
        };
      });

      setBanner({
        tone: 'warn',
        text: `Size-Tiered (L0 → L1): Merged ${engine.l0.length} L0 files into 1 L1 run (${merged.length} entries) WITHOUT rewriting L1 peers (lower WA, overlapping L1 runs, transient SA ≈ ${transientSA.toFixed(2)}×).`,
      });
      return;
    }

    if (engine.l1.length >= 2) {
      const canDrop = engine.l2.length === 0;
      const merged = deduplicateSorted(
        engine.l1.map((s) => s.entries),
        canDrop
      );
      const transientSA =
        (metrics.totalDiskEntries + merged.length) / Math.max(metrics.diskLiveKeys, 1);

      setEngine((prev) => {
        const newRun = makeSst(`SST-${prev.sstCounter}`, 2, merged, prev.seq);
        return {
          ...prev,
          l1: [],
          l2: [newRun, ...prev.l2],
          sstCounter: prev.sstCounter + 1,
          diskEntriesWritten: prev.diskEntriesWritten + merged.length,
          lastTransientSpaceAmp: transientSA,
        };
      });

      setBanner({
        tone: 'warn',
        text: `Size-Tiered (L1 → L2): Merged ${engine.l1.length} L1 runs into 1 large L2 run (${merged.length} entries). Low WA, transient SA peaked at ${transientSA.toFixed(2)}×!`,
      });
      return;
    }

    // Major Compaction at Bottommost L2 (merges all L2 runs, demonstrates ~2x transient spike + tombstone purge!)
    if (engine.l2.length >= 2) {
      const tombstonesBefore = engine.l2.reduce(
        (a, s) => a + s.entries.filter((e) => e.tombstone).length,
        0
      );
      const merged = deduplicateSorted(
        engine.l2.map((s) => s.entries),
        true
      );
      const transientSA =
        (metrics.totalDiskEntries + merged.length) / Math.max(metrics.diskLiveKeys, 1);

      setEngine((prev) => {
        const newRun = makeSst(`SST-${prev.sstCounter}`, 2, merged, prev.seq);
        return {
          ...prev,
          l2: [newRun],
          sstCounter: prev.sstCounter + 1,
          diskEntriesWritten: prev.diskEntriesWritten + merged.length,
          lastTransientSpaceAmp: transientSA,
        };
      });

      setBanner({
        tone: 'warn',
        text: `Size-Tiered Major Compact (L2): Merged ${engine.l2.length} L2 runs into 1 monolithic run (${merged.length} live entries, purged ${tombstonesBefore} tombstone(s)). Transient SA spiked to ${transientSA.toFixed(2)}× before old L2 runs unlinked!`,
      });
      return;
    }

    setBanner({
      tone: 'warn',
      text: 'Size-Tiered needs ≥ 2 SSTables in L0, L1, or L2 to merge a tier. Put & Flush another MemTable!',
    });
  };

  const playTrace = (trace: LookupTrace, introText: string) => {
    setLookupTrace(trace);

    if (reducedMotion || trace.steps.length === 0) {
      setVisibleSteps(trace.steps.length);
      setBanner({
        tone: trace.resultTone,
        text: `${trace.isRangeScan ? 'Range Scan' : `Get(${trace.key})`} → ${trace.result}`,
      });
      return;
    }

    setVisibleSteps(0);
    setBanner({ tone: 'ok', text: introText });

    trace.steps.forEach((step, idx) => {
      const tid = window.setTimeout(() => {
        setVisibleSteps(idx + 1);
        pulseNode(step.targetId);
        if (idx === trace.steps.length - 1) {
          setBanner({
            tone: trace.resultTone,
            text: `${trace.isRangeScan ? 'Range Scan' : `Get(${trace.key})`} → ${trace.result}`,
          });
        } else {
          setBanner({
            tone: step.status === 'bloom-fp' ? 'danger' : step.status === 'disk-tombstone' ? 'warn' : 'ok',
            text: `Step ${idx + 1}/${trace.steps.length}: ${step.detail}`,
          });
        }
      }, (idx + 1) * 210);
      timersRef.current.push(tid);
    });
  };

  const runPointGet = (overrideKey?: string) => {
    clearTimers();
    const k = normalizeKey(overrideKey ?? keyInput);
    if (overrideKey) setKeyInput(k);

    const steps: ProbeStep[] = [];
    let diskReads = 0;
    let bloomSkips = 0;
    let falsePositives = 0;
    let foundEntry: KvEntry | null = null;
    let foundWhere = '';

    // 1. Check MemTable (RAM)
    const memMatch = engine.memtable.find((e) => e.key === k);
    if (memMatch) {
      steps.push({
        targetId: 'memtable',
        status: 'mem-hit',
        detail: memMatch.tombstone
          ? `MemTable HIT: Tombstone † for ${k} (0 disk I/O)`
          : `MemTable HIT: ${k} = "${memMatch.value}" (0 disk I/O)`,
        diskIo: false,
      });
      foundEntry = memMatch;
      foundWhere = 'MemTable (RAM)';
    } else {
      steps.push({
        targetId: 'memtable',
        status: 'mem-miss',
        detail: `MemTable MISS for ${k} → probe L0 newest→oldest`,
        diskIo: false,
      });
    }

    // 2. Check L0 (newest -> oldest, overlapping), then L1, then L2
    const levels: Array<{ name: string; ssts: SsTable[] }> = [
      { name: 'L0', ssts: engine.l0 },
      { name: 'L1', ssts: engine.l1 },
      { name: 'L2', ssts: engine.l2 },
    ];

    for (const lvl of levels) {
      if (foundEntry) break;
      for (const sst of lvl.ssts) {
        if (foundEntry) break;
        const inRange =
          cmpKey(k, sst.minKey) >= 0 && cmpKey(k, sst.maxKey) <= 0;
        if (!inRange) {
          steps.push({
            targetId: sst.id,
            status: 'range-skip',
            detail: `${sst.id} (${lvl.name}): ${k} outside [${sst.minKey}..${sst.maxKey}] → metadata skip`,
            diskIo: false,
          });
          continue;
        }

        // Check Bloom Filter
        if (!bloomMightContain(sst.bloom, k)) {
          bloomSkips++;
          steps.push({
            targetId: sst.id,
            status: 'bloom-skip',
            detail: `${sst.id} (${lvl.name}): Bloom bit=0 → DEFINITELY ABSENT (0 disk I/O!)`,
            diskIo: false,
          });
          continue;
        }

        // Bloom returned positive -> must perform 1 disk I/O
        diskReads++;
        const match = sst.entries.find((e) => e.key === k);
        if (!match) {
          falsePositives++;
          steps.push({
            targetId: sst.id,
            status: 'bloom-fp',
            detail: `${sst.id} (${lvl.name}): BLOOM FALSE POSITIVE (h₁=${hash1(k)}, h₂=${hash2(k)} both 1) → wasted +1 disk I/O!`,
            diskIo: true,
          });
        } else if (match.tombstone) {
          steps.push({
            targetId: sst.id,
            status: 'disk-tombstone',
            detail: `${sst.id} (${lvl.name}): Disk read HIT Tombstone (${k} → †) → STOP!`,
            diskIo: true,
          });
          foundEntry = match;
          foundWhere = `${sst.id} (${lvl.name})`;
        } else {
          steps.push({
            targetId: sst.id,
            status: 'disk-hit',
            detail: `${sst.id} (${lvl.name}): Disk read HIT ${k} = "${match.value}" → STOP!`,
            diskIo: true,
          });
          foundEntry = match;
          foundWhere = `${sst.id} (${lvl.name})`;
        }
      }
    }

    const trace: LookupTrace = {
      key: k,
      steps,
      diskReads,
      bloomSkips,
      falsePositives,
      result: !foundEntry
        ? `NOT FOUND (${diskReads} disk read${diskReads === 1 ? '' : 's'}, ${bloomSkips} Bloom skip${bloomSkips === 1 ? '' : 's'}, ${falsePositives} FP)`
        : foundEntry.tombstone
        ? `DELETED (Tombstone † in ${foundWhere} shadowed older levels; ${diskReads} disk read${diskReads === 1 ? '' : 's'})`
        : `FOUND "${foundEntry.value}" in ${foundWhere} (${diskReads} disk read${diskReads === 1 ? '' : 's'}, ${bloomSkips} Bloom skip${bloomSkips === 1 ? '' : 's'})`,
      resultTone: !foundEntry ? 'warn' : foundEntry.tombstone ? 'danger' : 'ok',
    };

    playTrace(trace, `Probing Get(${k})… checking MemTable → L0 → L1 → L2`);
  };

  const runRangeScan = () => {
    clearTimers();
    const lo = 'k10';
    const hi = 'k50';
    const steps: ProbeStep[] = [];
    let diskReads = 0;

    const candidateEntries: KvEntry[] = [];
    const memInRange = engine.memtable.filter(
      (e) => cmpKey(e.key, lo) >= 0 && cmpKey(e.key, hi) <= 0
    );
    candidateEntries.push(...memInRange);
    steps.push({
      targetId: 'memtable',
      status: 'scan-merge',
      detail: `MemTable iterator opened: ${memInRange.length} key(s) in [${lo}..${hi}]`,
      diskIo: false,
    });

    const levels: Array<{ name: string; ssts: SsTable[] }> = [
      { name: 'L0', ssts: engine.l0 },
      { name: 'L1', ssts: engine.l1 },
      { name: 'L2', ssts: engine.l2 },
    ];

    for (const lvl of levels) {
      for (const sst of lvl.ssts) {
        if (!rangesOverlap(lo, hi, sst.minKey, sst.maxKey)) {
          steps.push({
            targetId: sst.id,
            status: 'range-skip',
            detail: `${sst.id} (${lvl.name}): outside [${lo}..${hi}] → skipped`,
            diskIo: false,
          });
          continue;
        }
        diskReads++;
        const matching = sst.entries.filter(
          (e) => cmpKey(e.key, lo) >= 0 && cmpKey(e.key, hi) <= 0
        );
        candidateEntries.push(...matching);
        steps.push({
          targetId: sst.id,
          status: 'scan-merge',
          detail: `${sst.id} (${lvl.name}): Bloom unusable for range! Opened iterator (+1 I/O, ${matching.length} entries)`,
          diskIo: true,
        });
      }
    }

    // Min-heap merge by (key ASC, seq DESC)
    const latest = new Map<string, KvEntry>();
    let shadowedCount = 0;
    for (const e of candidateEntries) {
      const prev = latest.get(e.key);
      if (!prev) {
        latest.set(e.key, e);
      } else if (e.seq > prev.seq) {
        shadowedCount++;
        latest.set(e.key, e);
      } else {
        shadowedCount++;
      }
    }
    const sortedAll = [...latest.values()].sort((a, b) => cmpKey(a.key, b.key));
    const tombSkipped = sortedAll.filter((e) => e.tombstone).length;
    const live = sortedAll.filter((e) => !e.tombstone);
    const preview = live.slice(0, 5).map((e) => `${e.key}:${e.value}`).join(', ');

    const trace: LookupTrace = {
      key: `${lo}..${hi}`,
      isRangeScan: true,
      steps,
      diskReads,
      bloomSkips: 0,
      falsePositives: 0,
      result: `[${lo}..${hi}] merged ${diskReads} SST iterators (0 Bloom skips!) → ${live.length} live (${preview}${live.length > 5 ? ', …' : ''}); skipped ${shadowedCount} shadowed & ${tombSkipped} tombstone(s).`,
      resultTone: 'ok',
    };

    playTrace(trace, `Opening Merging Iterator over [${lo}..${hi}] (min-heap by key ASC, seq DESC)…`);
  };

  const handleReset = () => {
    clearTimers();
    setEngine(createInitialState());
    setLookupTrace(null);
    setVisibleSteps(0);
    setKeyInput('k42');
    setValInput('v7');
    setBanner({
      tone: 'ok',
      text: 'Engine reset to initial LSM state (MemTable + 2 overlapping L0 files + disjoint L1 & L2).',
    });
  };

  const stepByTarget = useMemo(() => {
    const map = new Map<string, ProbeStep>();
    if (!lookupTrace) return map;
    const activeSlice = lookupTrace.steps.slice(0, visibleSteps);
    for (const s of activeSlice) {
      map.set(s.targetId, s);
    }
    return map;
  }, [lookupTrace, visibleSteps]);

  const activeQueryKey = lookupTrace && !lookupTrace.isRangeScan ? lookupTrace.key : null;
  const queryH1 = activeQueryKey ? hash1(activeQueryKey) : -1;
  const queryH2 = activeQueryKey ? hash2(activeQueryKey) : -1;

  const badgeForStatus = (status?: ProbeStatus) => {
    if (!status) return null;
    const cfg: Record<ProbeStatus, { label: string; bg: string; color: string; border: string }> = {
      'mem-hit': { label: 'RAM HIT', bg: 'var(--ok-soft)', color: 'var(--ok)', border: 'var(--ok-border)' },
      'mem-miss': { label: 'RAM MISS', bg: 'var(--bg-subtle)', color: 'var(--text-muted)', border: 'var(--border)' },
      'range-skip': { label: 'RANGE SKIP', bg: 'var(--bg-subtle)', color: 'var(--text-faint)', border: 'var(--border)' },
      'bloom-skip': { label: 'BLOOM SKIP (0 I/O)', bg: 'var(--teal-soft)', color: 'var(--teal)', border: 'var(--teal-border)' },
      'bloom-fp': { label: 'FALSE POS (+1 I/O)', bg: 'var(--danger-soft)', color: 'var(--danger)', border: 'var(--danger-border)' },
      'disk-hit': { label: 'DISK HIT (+1 I/O)', bg: 'var(--ok-soft)', color: 'var(--ok)', border: 'var(--ok-border)' },
      'disk-tombstone': { label: 'TOMBSTONE † (+1 I/O)', bg: 'var(--warn-soft)', color: 'var(--warn)', border: 'var(--warn-border)' },
      'scan-merge': { label: 'HEAP ITER', bg: 'var(--purple-soft)', color: 'var(--purple)', border: 'var(--purple-border)' },
    };
    const c = cfg[status];
    return (
      <span
        className="mono"
        style={{
          fontSize: '0.62rem',
          fontWeight: 700,
          padding: '0.06rem 0.3rem',
          borderRadius: 4,
          background: c.bg,
          color: c.color,
          border: `1px solid ${c.border}`,
          whiteSpace: 'nowrap',
        }}
      >
        {c.label}
      </span>
    );
  };

  const renderSstCard = (sst: SsTable) => {
    const step = stepByTarget.get(sst.id);
    const borderColor =
      step?.status === 'disk-hit'
        ? 'var(--ok)'
        : step?.status === 'bloom-fp'
        ? 'var(--danger)'
        : step?.status === 'disk-tombstone'
        ? 'var(--warn)'
        : step?.status === 'bloom-skip'
        ? 'var(--teal)'
        : step?.status === 'scan-merge'
        ? 'var(--purple)'
        : 'var(--border-strong)';

    return (
      <div
        key={sst.id}
        data-lsm-id={sst.id}
        style={{
          border: `1.5px solid ${borderColor}`,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-elevated)',
          padding: '0.32rem 0.45rem',
          minWidth: 152,
          flex: '1 0 156px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.24rem',
          opacity: step?.status === 'range-skip' ? 0.52 : 1,
          transition: 'border-color 0.16s, opacity 0.16s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem' }}>
          <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text)' }}>
            {sst.id}{' '}
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
              [{sst.minKey}..{sst.maxKey}]
            </span>
          </span>
          {badgeForStatus(step?.status)}
        </div>

        {/* Entries */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem' }}>
          {sst.entries.map((e) => (
            <span
              key={`${e.key}-${e.seq}`}
              className="mono"
              style={{
                fontSize: '0.67rem',
                padding: '0.05rem 0.28rem',
                borderRadius: 4,
                background: e.tombstone
                  ? 'var(--danger-soft)'
                  : activeQueryKey === e.key
                  ? 'var(--ok-soft)'
                  : 'var(--bg-subtle)',
                border: `1px solid ${
                  e.tombstone
                    ? 'var(--danger-border)'
                    : activeQueryKey === e.key
                    ? 'var(--ok)'
                    : 'var(--border)'
                }`,
                color: e.tombstone ? 'var(--danger)' : 'var(--text)',
                fontWeight: activeQueryKey === e.key ? 700 : 500,
              }}
            >
              {e.key}:{e.tombstone ? '†' : e.value}
            </span>
          ))}
        </div>

        {/* Per-SSTable 12-bit Bloom Filter strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-faint)' }}>
            BF:
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${BLOOM_BITS}, minmax(0, 1fr))`, gap: 1.5, flex: 1, minWidth: 0 }}>
            {sst.bloom.map((bit, idx) => {
              const isProbed =
                step &&
                step.status !== 'range-skip' &&
                step.status !== 'scan-merge' &&
                (idx === queryH1 || idx === queryH2);
              const bg = isProbed
                ? bit
                  ? step.status === 'bloom-fp'
                    ? 'var(--danger)'
                    : 'var(--ok)'
                  : 'var(--teal)'
                : bit
                ? 'var(--accent)'
                : 'var(--bg-subtle)';
              return (
                <div
                  key={idx}
                  title={`Bit ${idx}: ${bit ? '1' : '0'}`}
                  className="mono"
                  style={{
                    minWidth: 0,
                    height: 12,
                    borderRadius: 2,
                    fontSize: '0.56rem',
                    lineHeight: '12px',
                    textAlign: 'center',
                    fontWeight: 700,
                    background: bg,
                    color: bit || isProbed ? '#ffffff' : 'var(--text-faint)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {bit ? '1' : '0'}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <CustomLab
      title="LSM-Tree, Bloom Filter & Compaction Simulator"
      badge="Interactive Engine"
      actions={
        <>
          <div style={{ display: 'inline-flex', gap: '0.25rem' }}>
            <button
              type="button"
              className={`step-btn ${mode === 'leveled' ? 'active' : ''}`}
              onClick={() => setMode('leveled')}
            >
              Leveled
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'size-tiered' ? 'active' : ''}`}
              onClick={() => setMode('size-tiered')}
            >
              Size-Tiered
            </button>
          </div>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.38rem',
          padding: '0.42rem 0.6rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
          background: 'var(--bg-subtle)',
        }}
      >
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.74rem' }}>
          <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Key</span>
          <input
            type="text"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            className="mono"
            style={{
              width: 54,
              padding: '0.2rem 0.35rem',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              fontSize: '0.75rem',
            }}
          />
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.74rem' }}>
          <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Val</span>
          <input
            type="text"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            className="mono"
            style={{
              width: 50,
              padding: '0.2rem 0.35rem',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              fontSize: '0.75rem',
            }}
          />
        </label>

        <button type="button" className="step-btn primary" onClick={() => handlePutOrDelete(false)}>
          <Plus size={12} /> Put
        </button>
        <button type="button" className="step-btn danger-active" onClick={() => handlePutOrDelete(true)}>
          <Trash2 size={12} /> Del (†)
        </button>
        <button type="button" className="step-btn active" onClick={() => runPointGet()}>
          <Search size={12} /> Point Get
        </button>
        {sampleFpKey && (
          <button
            type="button"
            className="step-btn"
            onClick={() => runPointGet(sampleFpKey)}
            title="Probe an absent key whose hash bits collide in an SSTable Bloom filter"
          >
            <Sparkles size={12} /> Bloom FP ({sampleFpKey})
          </button>
        )}
        <button
          type="button"
          className="step-btn"
          onClick={runRangeScan}
          title="Execute a min-heap Merging Iterator range scan across [k10..k50]"
        >
          <ListFilter size={12} /> Scan [k10..k50]
        </button>
        <button
          type="button"
          className="step-btn"
          onClick={handleFlush}
          disabled={engine.memtable.length === 0}
        >
          <ArrowDownToLine size={12} /> Flush
        </button>
        <button type="button" className="step-btn" onClick={handleCompact}>
          <Layers size={12} /> Compact ({mode === 'leveled' ? 'Leveled' : 'STCS'})
        </button>
      </div>

      {/* Live RUM Metrics Strip */}
      <div className="lab-grid-3" style={{ gap: '0.45rem' }}>
        <div
          className="panel-box"
          style={{ padding: '0.38rem 0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', minWidth: 0 }}
        >
          <div>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Write Amp (WA · entry-level)
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
              {engine.diskEntriesWritten} disk / {engine.logicalWrites} logical
            </div>
          </div>
          <div className="mono" style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--warn)' }}>
            {metrics.writeAmp.toFixed(2)}×
          </div>
        </div>

        <div
          className="panel-box"
          style={{ padding: '0.38rem 0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', minWidth: 0 }}
        >
          <div>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Read Amp (RA)
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
              {lookupTrace
                ? lookupTrace.isRangeScan
                  ? 'Range scan: 0 Bloom skips'
                  : `${metrics.bloomSkips} Bloom skip, ${metrics.falsePositives} FP`
                : 'Run Point Get or Scan'}
            </div>
          </div>
          <div className="mono" style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--accent)' }}>
            {metrics.readAmp !== null ? `${metrics.readAmp} I/O` : '—'}
          </div>
        </div>

        <div
          className="panel-box"
          style={{ padding: '0.38rem 0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', minWidth: 0 }}
        >
          <div>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Disk Space Amp (SA)
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
              {engine.lastTransientSpaceAmp
                ? `Peak ${engine.lastTransientSpaceAmp.toFixed(2)}× during merge`
                : `${metrics.totalDiskEntries} on-disk / ${metrics.diskLiveKeys} disk-live`}
            </div>
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.98rem',
              fontWeight: 700,
              color: metrics.spaceAmp > 1.5 ? 'var(--danger)' : 'var(--ok)',
            }}
          >
            {metrics.spaceAmp.toFixed(2)}×
          </div>
        </div>
      </div>

      {/* Engine Storage Tiers (Viewport-Locked Density) */}
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {/* RAM MemTable */}
        <div
          data-lsm-id="memtable"
          style={{
            border: `1.5px solid ${
              stepByTarget.get('memtable')?.status === 'mem-hit'
                ? 'var(--ok)'
                : stepByTarget.get('memtable')?.status === 'scan-merge'
                ? 'var(--purple)'
                : 'var(--accent-border)'
            }`,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--accent-soft)',
            padding: '0.38rem 0.6rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.4rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Database size={13} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--accent)' }}>
              RAM MemTable (SkipList)
            </span>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              {engine.memtable.length}/{MEMTABLE_LIMIT}
            </span>
            {engine.memtable.length >= MEMTABLE_LIMIT && (
              <span
                className="mono"
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 700,
                  padding: '0.06rem 0.3rem',
                  borderRadius: 4,
                  background: 'var(--warn-soft)',
                  color: 'var(--warn)',
                  border: '1px solid var(--warn-border)',
                }}
              >
                FLUSH READY
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.25rem' }}>
            {engine.memtable.length === 0 ? (
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                (empty)
              </span>
            ) : (
              engine.memtable.map((e) => (
                <span
                  key={`${e.key}-${e.seq}`}
                  className="mono"
                  style={{
                    fontSize: '0.69rem',
                    padding: '0.07rem 0.34rem',
                    borderRadius: 4,
                    background: e.tombstone ? 'var(--danger-soft)' : 'var(--bg-elevated)',
                    border: `1px solid ${e.tombstone ? 'var(--danger-border)' : 'var(--accent-border)'}`,
                    color: e.tombstone ? 'var(--danger)' : 'var(--text)',
                    fontWeight: 600,
                  }}
                >
                  {e.key}:{e.tombstone ? '†' : e.value}
                </span>
              ))
            )}
            {badgeForStatus(stepByTarget.get('memtable')?.status)}
          </div>
        </div>

        {/* L0 Full-Width Tier */}
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            padding: '0.36rem 0.55rem',
          }}
        >
          <div
            style={{
              fontSize: '0.67rem',
              fontWeight: 700,
              color: 'var(--warn)',
              marginBottom: '0.28rem',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
            }}
          >
            L0 (Disk · Overlapping Runs, Newest → Oldest)
          </div>
          {engine.l0.length === 0 ? (
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
              (no SSTables in L0)
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.38rem', overflowX: 'auto', paddingBottom: 2 }}>
              {engine.l0.map(renderSstCard)}
            </div>
          )}
        </div>

        {/* L1 & L2 Compact Side-by-Side Row (guarantees 1440x900 fit even after many flushes/compactions) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.42rem' }}>
          {[
            {
              label:
                mode === 'leveled'
                  ? 'L1 (Disjoint Sorted Runs)'
                  : 'L1 (Size-Tiered — May Overlap)',
              ssts: engine.l1,
              accent: 'var(--purple)',
            },
            {
              label: 'L2 (Bottommost — Tombstones Purged)',
              ssts: engine.l2,
              accent: 'var(--teal)',
            },
          ].map((tier) => (
            <div
              key={tier.label}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                padding: '0.36rem 0.52rem',
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontSize: '0.67rem',
                  fontWeight: 700,
                  color: tier.accent,
                  marginBottom: '0.28rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                {tier.label}
              </div>
              {tier.ssts.length === 0 ? (
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                  (empty)
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: 2 }}>
                  {tier.ssts.map(renderSstCard)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Status & Probe Trace Banner */}
      <div className={`lab-banner lab-banner--${banner.tone}`} style={{ fontSize: '0.76rem', padding: '0.42rem 0.65rem' }}>
        <div>
          <strong>Status:</strong> {banner.text}
        </div>
        {lookupTrace && !lookupTrace.isRangeScan && (
          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            h₁({lookupTrace.key})={queryH1}, h₂({lookupTrace.key})={queryH2}
          </div>
        )}
      </div>
    </CustomLab>
  );
}
