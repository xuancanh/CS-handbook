import type { Subject } from '@/types/content';
import { dsModule01MemoryLayout } from './01-memory-layout-arrays-bitmaps';
import { dsModule02HashingFilters } from './02-hashing-swisstable-filters';
import { dsModule03TreesArt } from './03-trees-btrees-art-in-ram';
import { dsModule04HeapsRanges } from './04-heaps-ranges-fenwick-segment';
import { dsModule05PersistentProlly } from './05-persistent-prolly-rope-structures';
import { dsModule06SuccinctGraphs } from './06-succinct-graphs-sketches';

export const dataStructuresSubject: Subject = {
  id: 'data-structures',
  title: 'Data Structures',
  shortTitle: 'Data Structures',
  description:
    'Hardware-sympathetic memory layout (AoS/SoA, Roaring Bitmaps), SIMD SwissTable & XOR/Ribbon filters, cache-conscious B-Trees & ART, Fenwick/Lazy Segment Trees & Timing Wheels, HAMTs/Prolly Trees, and succinct Rank/Select, Wavelet Trees & streaming sketches.',
  status: 'active',
  modules: [
    dsModule01MemoryLayout,
    dsModule02HashingFilters,
    dsModule03TreesArt,
    dsModule04HeapsRanges,
    dsModule05PersistentProlly,
    dsModule06SuccinctGraphs,
  ],
};
