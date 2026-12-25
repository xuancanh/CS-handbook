import type { Subject } from '@/types/content';
import { dsModule07LinearBasics } from './07-arrays-linked-lists-stacks-queues';
import { dsModule01MemoryLayout } from './01-memory-layout-arrays-bitmaps';
import { dsModule08HashBasics } from './08-core-hash-tables-collisions';
import { dsModule02HashingFilters } from './02-hashing-swisstable-filters';
import { dsModule09TreesBasics } from './09-binary-trees-bst-avl-redblack';
import { dsModule03TreesArt } from './03-trees-btrees-art-in-ram';
import { dsModule10HeapsTriesGraphs } from './10-binary-heaps-tries-graphs-dsu';
import { dsModule04HeapsRanges } from './04-heaps-ranges-fenwick-segment';
import { dsModule05PersistentProlly } from './05-persistent-prolly-rope-structures';
import { dsModule06SuccinctGraphs } from './06-succinct-graphs-sketches';

export const dataStructuresSubject: Subject = {
  id: 'data-structures',
  title: 'Data Structures',
  shortTitle: 'Data Structures',
  description:
    'Complete 10-chapter course from Linear Arrays, Linked Lists, Stacks, Queues & O(1) LRU through Hardware Cache Layout (AoS/SoA, Roaring Bitmaps), Core Hash Tables (Chaining & Probing), SIMD SwissTable & XOR/Ribbon Filters, BST/AVL/Red-Black Trees, RAM B-Trees & ART, Binary Heaps/Tries/Graphs/DSU, Fenwick/Lazy Segment Trees & Timing Wheels, HAMTs/Prolly Trees, and Succinct Rank/Select, Wavelet Trees & Sketches.',
  status: 'active',
  modules: [
    { ...dsModule07LinearBasics, number: 1 },
    { ...dsModule01MemoryLayout, number: 2 },
    { ...dsModule08HashBasics, number: 3 },
    { ...dsModule02HashingFilters, number: 4 },
    { ...dsModule09TreesBasics, number: 5 },
    { ...dsModule03TreesArt, number: 6 },
    { ...dsModule10HeapsTriesGraphs, number: 7 },
    { ...dsModule04HeapsRanges, number: 8 },
    { ...dsModule05PersistentProlly, number: 9 },
    { ...dsModule06SuccinctGraphs, number: 10 },
  ],
};
