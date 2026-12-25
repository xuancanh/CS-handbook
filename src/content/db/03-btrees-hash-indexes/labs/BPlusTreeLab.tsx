import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Layers,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

export type TreeMode = 'standard' | 'blink';

export interface BPlusTreeLabProps {
  initialMode?: TreeMode;
  enableBLink?: boolean;
}

interface BPlusNode {
  id: string;
  isLeaf: boolean;
  keys: number[];
  tombstones: number[];
  children: string[];
  nextLeaf: string | null;
  rightSibling: string | null;
  highKey: number | null;
}

interface IncompleteSplit {
  parentId: string;
  leftId: string;
  rightId: string;
  sepKey: number;
}

interface TreeState {
  rootId: string;
  nodes: Record<string, BPlusNode>;
  nextPageNum: number;
  incompleteSplit: IncompleteSplit | null;
}

interface ActionFeedback {
  kind:
    | 'idle'
    | 'search-hit'
    | 'search-miss'
    | 'insert-simple'
    | 'leaf-split'
    | 'root-split'
    | 'blink-chase'
    | 'lazy-delete'
    | 'warn';
  title: string;
  detail: string;
  visitedIds: string[];
  highlightedEdges: Array<{ from: string; to: string; isRightLink?: boolean }>;
  splitNodeIds: string[];
  promotedKey: number | null;
  targetKey: number | null;
  pageReads: number;
}

const MAX_KEYS = 3; // Order-4 B+Tree (max 4 children, max 3 keys per node)
const MAX_LEAVES = 8; // Keeps single-slide SVG crisp and legible

function createInitialTree(): TreeState {
  return {
    rootId: 'P1',
    nextPageNum: 5,
    incompleteSplit: null,
    nodes: {
      P1: {
        id: 'P1',
        isLeaf: false,
        keys: [20, 40],
        tombstones: [],
        children: ['P2', 'P3', 'P4'],
        nextLeaf: null,
        rightSibling: null,
        highKey: null,
      },
      P2: {
        id: 'P2',
        isLeaf: true,
        keys: [10, 15],
        tombstones: [],
        children: [],
        nextLeaf: 'P3',
        rightSibling: 'P3',
        highKey: 20,
      },
      P3: {
        id: 'P3',
        isLeaf: true,
        keys: [20, 25, 30],
        tombstones: [],
        children: [],
        nextLeaf: 'P4',
        rightSibling: 'P4',
        highKey: 40,
      },
      P4: {
        id: 'P4',
        isLeaf: true,
        keys: [40, 50, 60],
        tombstones: [],
        children: [],
        nextLeaf: null,
        rightSibling: null,
        highKey: null,
      },
    },
  };
}

function createHalfSplitDemoTree(): TreeState {
  // Authentic Lehman-Yao Step 1 (Half-Split):
  // P3 [20, 25, 30] split on insert 28 into P3 [20, 25] (HK=28, right->P5) + P5 [28, 30] (HK=40, right->P4),
  // BEFORE writer inserts separator (28 -> P5) into parent Root P1 [20 | 40].
  return {
    rootId: 'P1',
    nextPageNum: 6,
    incompleteSplit: {
      parentId: 'P1',
      leftId: 'P3',
      rightId: 'P5',
      sepKey: 28,
    },
    nodes: {
      P1: {
        id: 'P1',
        isLeaf: false,
        keys: [20, 40],
        tombstones: [],
        children: ['P2', 'P3', 'P4'],
        nextLeaf: null,
        rightSibling: null,
        highKey: null,
      },
      P2: {
        id: 'P2',
        isLeaf: true,
        keys: [10, 15],
        tombstones: [],
        children: [],
        nextLeaf: 'P3',
        rightSibling: 'P3',
        highKey: 20,
      },
      P3: {
        id: 'P3',
        isLeaf: true,
        keys: [20, 25],
        tombstones: [],
        children: [],
        nextLeaf: 'P5',
        rightSibling: 'P5',
        highKey: 28,
      },
      P5: {
        id: 'P5',
        isLeaf: true,
        keys: [28, 30],
        tombstones: [],
        children: [],
        nextLeaf: 'P4',
        rightSibling: 'P4',
        highKey: 40,
      },
      P4: {
        id: 'P4',
        isLeaf: true,
        keys: [40, 50, 60],
        tombstones: [],
        children: [],
        nextLeaf: null,
        rightSibling: null,
        highKey: null,
      },
    },
  };
}

function cloneTree(tree: TreeState): TreeState {
  const nodes: Record<string, BPlusNode> = {};
  for (const [id, node] of Object.entries(tree.nodes)) {
    nodes[id] = {
      ...node,
      keys: [...node.keys],
      tombstones: [...node.tombstones],
      children: [...node.children],
    };
  }
  return {
    rootId: tree.rootId,
    nextPageNum: tree.nextPageNum,
    incompleteSplit: tree.incompleteSplit ? { ...tree.incompleteSplit } : null,
    nodes,
  };
}

function completePendingHalfSplit(tree: TreeState): TreeState {
  if (!tree.incompleteSplit) return tree;
  const next = cloneTree(tree);
  const { parentId, leftId, rightId, sepKey } = next.incompleteSplit!;
  const parent = next.nodes[parentId];
  if (parent) {
    const pos = parent.children.indexOf(leftId);
    if (pos !== -1 && !parent.children.includes(rightId)) {
      parent.keys = [...parent.keys.slice(0, pos), sepKey, ...parent.keys.slice(pos)];
      parent.children = [
        ...parent.children.slice(0, pos + 1),
        rightId,
        ...parent.children.slice(pos + 1),
      ];
    }
  }
  next.incompleteSplit = null;
  return next;
}

function getTreeHeight(tree: TreeState): number {
  let height = 0;
  let currId: string | null = tree.rootId;
  while (currId) {
    height += 1;
    const node: BPlusNode | undefined = tree.nodes[currId];
    if (!node || node.isLeaf) break;
    currId = node.children[0] ?? null;
  }
  return height;
}

function getLeafCount(tree: TreeState): number {
  return Object.values(tree.nodes).filter((n) => n.isLeaf).length;
}

function getAllLiveKeys(tree: TreeState): number[] {
  const keys: number[] = [];
  for (const node of Object.values(tree.nodes)) {
    if (node.isLeaf) {
      for (const k of node.keys) {
        if (!node.tombstones.includes(k)) keys.push(k);
      }
    }
  }
  return keys.sort((a, b) => a - b);
}

function getAllStoredKeys(tree: TreeState): number[] {
  const keys: number[] = [];
  for (const node of Object.values(tree.nodes)) {
    if (node.isLeaf) keys.push(...node.keys);
  }
  return keys.sort((a, b) => a - b);
}

function getTombstoneCount(tree: TreeState): number {
  let count = 0;
  for (const node of Object.values(tree.nodes)) {
    if (node.isLeaf) count += node.tombstones.length;
  }
  return count;
}

function findChildIndex(keys: number[], target: number): number {
  let idx = 0;
  while (idx < keys.length && target >= keys[idx]) {
    idx += 1;
  }
  return idx;
}

function searchTree(
  tree: TreeState,
  target: number
): {
  found: boolean;
  isTombstoned: boolean;
  didRightChase: boolean;
  chasedFromId: string | null;
  chasedHighKey: number | null;
  path: string[];
  edges: Array<{ from: string; to: string; isRightLink?: boolean }>;
  leafId: string;
} {
  const path: string[] = [];
  const edges: Array<{ from: string; to: string; isRightLink?: boolean }> = [];
  let currId = tree.rootId;
  let didRightChase = false;
  let chasedFromId: string | null = null;
  let chasedHighKey: number | null = null;

  while (true) {
    let node = tree.nodes[currId];
    path.push(node.id);

    // Lehman-Yao B-Link horizontal right-chase if target >= High Key (e.g., during an incomplete half-split)
    while (node.highKey !== null && target >= node.highKey && node.rightSibling) {
      const rightNode = tree.nodes[node.rightSibling];
      if (!rightNode) break;
      didRightChase = true;
      chasedFromId = node.id;
      chasedHighKey = node.highKey;
      edges.push({ from: node.id, to: rightNode.id, isRightLink: true });
      path.push(rightNode.id);
      node = rightNode;
      currId = rightNode.id;
    }

    if (node.isLeaf) {
      const present = node.keys.includes(target);
      const isTombstoned = node.tombstones.includes(target);
      return {
        found: present && !isTombstoned,
        isTombstoned: present && isTombstoned,
        didRightChase,
        chasedFromId,
        chasedHighKey,
        path,
        edges,
        leafId: node.id,
      };
    }
    const childIdx = findChildIndex(node.keys, target);
    const nextId = node.children[childIdx];
    edges.push({ from: node.id, to: nextId });
    currId = nextId;
  }
}

function insertIntoTree(
  prevRaw: TreeState,
  key: number
): { next: TreeState; feedback: ActionFeedback } {
  // If an incomplete B-Link half-split is active, finish Step 2 before mutating further
  const prev = prevRaw.incompleteSplit ? completePendingHalfSplit(prevRaw) : prevRaw;

  const storedKeys = getAllStoredKeys(prev);
  if (storedKeys.includes(key)) {
    const res = searchTree(prev, key);
    if (res.isTombstoned) {
      const tree = cloneTree(prev);
      const leaf = tree.nodes[res.leafId];
      leaf.tombstones = leaf.tombstones.filter((k) => k !== key);
      return {
        next: tree,
        feedback: {
          kind: 'insert-simple',
          title: `Re-Inserted Key ${key} into ${leaf.id} (Cleared Tombstone)`,
          detail: `Key ${key} had been lazily deleted (tombstoned) in ${leaf.id}. Re-inserting reused its existing slot in place with 0 splits.`,
          visitedIds: res.path,
          highlightedEdges: res.edges,
          splitNodeIds: [],
          promotedKey: null,
          targetKey: key,
          pageReads: res.path.length,
        },
      };
    }
    return {
      next: prev,
      feedback: {
        kind: 'warn',
        title: `Key ${key} already exists in ${res.leafId}`,
        detail: `Unique search keys avoid duplicates in this simulator — try a fresh key like ${key + 3}.`,
        visitedIds: res.path,
        highlightedEdges: res.edges,
        splitNodeIds: [],
        promotedKey: null,
        targetKey: key,
        pageReads: res.path.length,
      },
    };
  }

  const tree = cloneTree(prev);
  const path: string[] = [];
  const edges: Array<{ from: string; to: string; isRightLink?: boolean }> = [];
  let currId = tree.rootId;

  while (true) {
    const node = tree.nodes[currId];
    path.push(node.id);
    if (node.isLeaf) break;
    const childIdx = findChildIndex(node.keys, key);
    const nextId = node.children[childIdx];
    edges.push({ from: node.id, to: nextId });
    currId = nextId;
  }

  const leaf = tree.nodes[currId];
  const mergedKeys = [...leaf.keys, key].sort((a, b) => a - b);

  // Simple insert (no split)
  if (mergedKeys.length <= MAX_KEYS) {
    leaf.keys = mergedKeys;
    return {
      next: tree,
      feedback: {
        kind: 'insert-simple',
        title: `Inserted ${key} into ${leaf.id} (No Split)`,
        detail: `Traversed ${path.join(' → ')} (${path.length} page reads). Leaf ${leaf.id} had room (${leaf.keys.length}/${MAX_KEYS} keys), so ${key} was inserted in sorted order in place.`,
        visitedIds: path,
        highlightedEdges: edges,
        splitNodeIds: [],
        promotedKey: null,
        targetKey: key,
        pageReads: path.length,
      },
    };
  }

  // Check leaf visual capacity cap before splitting
  if (getLeafCount(tree) >= MAX_LEAVES) {
    return {
      next: prev,
      feedback: {
        kind: 'warn',
        title: `Visual Canvas Limit (${MAX_LEAVES} Leaves Reached)`,
        detail: `Reset the tree to run fresh Leaf Split and Root Split experiments without crowding the diagram.`,
        visitedIds: path,
        highlightedEdges: edges,
        splitNodeIds: [],
        promotedKey: null,
        targetKey: key,
        pageReads: path.length,
      },
    };
  }

  // Leaf split: 4 keys -> Left [0, 1], Right [2, 3], copy keys[2] up
  const splitIdx = 2;
  const leftKeys = mergedKeys.slice(0, splitIdx);
  const rightKeys = mergedKeys.slice(splitIdx);
  const copyUpKey = rightKeys[0];

  const leftTombstones = leaf.tombstones.filter((k) => leftKeys.includes(k));
  const rightTombstones = leaf.tombstones.filter((k) => rightKeys.includes(k));

  const newLeafId = `P${tree.nextPageNum++}`;
  const newLeaf: BPlusNode = {
    id: newLeafId,
    isLeaf: true,
    keys: rightKeys,
    tombstones: rightTombstones,
    children: [],
    nextLeaf: leaf.nextLeaf,
    rightSibling: leaf.rightSibling,
    highKey: leaf.highKey,
  };

  leaf.keys = leftKeys;
  leaf.tombstones = leftTombstones;
  leaf.nextLeaf = newLeafId;
  leaf.rightSibling = newLeafId;
  leaf.highKey = copyUpKey;
  tree.nodes[newLeafId] = newLeaf;

  const splitNodeIds = [leaf.id, newLeafId];
  let sepKey = copyUpKey;
  let rightChildId = newLeafId;
  let rootDidSplit = false;
  const oldHeight = getTreeHeight(prev);

  // Propagate separator upward through ancestors
  for (let depth = path.length - 2; depth >= 0; depth--) {
    const parentId = path[depth];
    const parent = tree.nodes[parentId];
    const leftChildId = path[depth + 1];
    const insertPos = parent.children.indexOf(leftChildId);

    const nextKeys = [
      ...parent.keys.slice(0, insertPos),
      sepKey,
      ...parent.keys.slice(insertPos),
    ];
    const nextChildren = [
      ...parent.children.slice(0, insertPos + 1),
      rightChildId,
      ...parent.children.slice(insertPos + 1),
    ];

    if (nextKeys.length <= MAX_KEYS) {
      parent.keys = nextKeys;
      parent.children = nextChildren;
      const postSearch = searchTree(tree, key);
      return {
        next: tree,
        feedback: {
          kind: 'leaf-split',
          title: `Leaf Split! ${leaf.id} → ${leaf.id} + ${newLeafId} (Copied ${copyUpKey} up)`,
          detail: `Leaf ${leaf.id} overflowed (4/${MAX_KEYS} keys). Split into [${leftKeys.join(', ')}] and [${rightKeys.join(', ')}], stitched ${leaf.id} → ${newLeafId}, and copied separator ${copyUpKey} up into ${parent.id}.`,
          visitedIds: Array.from(new Set([...postSearch.path, leaf.id, newLeafId])),
          highlightedEdges: [
            ...postSearch.edges,
            { from: leaf.id, to: newLeafId, isRightLink: true },
          ],
          splitNodeIds,
          promotedKey: copyUpKey,
          targetKey: key,
          pageReads: postSearch.path.length,
        },
      };
    }

    // Internal node overflow (4 keys, 5 children) -> push up mid key (index 2)
    const mid = 2;
    const pushUpKey = nextKeys[mid];
    const newInternalId = `P${tree.nextPageNum++}`;

    const newInternal: BPlusNode = {
      id: newInternalId,
      isLeaf: false,
      keys: nextKeys.slice(mid + 1),
      tombstones: [],
      children: nextChildren.slice(mid + 1),
      nextLeaf: null,
      rightSibling: parent.rightSibling,
      highKey: parent.highKey,
    };

    parent.keys = nextKeys.slice(0, mid);
    parent.children = nextChildren.slice(0, mid + 1);
    parent.rightSibling = newInternalId;
    parent.highKey = pushUpKey;
    tree.nodes[newInternalId] = newInternal;
    splitNodeIds.push(parent.id, newInternalId);

    sepKey = pushUpKey;
    rightChildId = newInternalId;

    if (depth === 0) {
      // Root split! Tree height grows by +1
      const newRootId = `P${tree.nextPageNum++}`;
      tree.nodes[newRootId] = {
        id: newRootId,
        isLeaf: false,
        keys: [pushUpKey],
        tombstones: [],
        children: [parent.id, newInternalId],
        nextLeaf: null,
        rightSibling: null,
        highKey: null,
      };
      tree.rootId = newRootId;
      rootDidSplit = true;
    }
  }

  // Recompute post-split root-to-target path so highlighted edges match the new topology (e.g., P8 -> P7 -> P6)
  const postSearch = searchTree(tree, key);
  const newHeight = getTreeHeight(tree);
  return {
    next: tree,
    feedback: {
      kind: rootDidSplit ? 'root-split' : 'leaf-split',
      title: rootDidSplit
        ? `Root Split! Height Grew ${oldHeight} → ${newHeight} (Pushed ${sepKey} to new root ${tree.rootId})`
        : `Leaf Split! ${leaf.id} → ${leaf.id} + ${newLeafId}`,
      detail: rootDidSplit
        ? `Leaf ${leaf.id} split (copied ${copyUpKey} up), overflowing old root ${path[0]}! Pushing separator ${sepKey} up created new root ${tree.rootId} (${postSearch.path.join(' → ')}), growing tree height ${oldHeight} → ${newHeight}.`
        : `Split propagated cleanly along ${postSearch.path.join(' → ')}.`,
      visitedIds: postSearch.path,
      highlightedEdges: [
        ...postSearch.edges,
        { from: leaf.id, to: newLeafId, isRightLink: true },
      ],
      splitNodeIds: [...splitNodeIds, tree.rootId],
      promotedKey: sepKey,
      targetKey: key,
      pageReads: newHeight,
    },
  };
}

function lazyDeleteFromTree(
  prev: TreeState,
  key: number
): { next: TreeState; feedback: ActionFeedback } {
  const res = searchTree(prev, key);
  if (!res.found) {
    return {
      next: prev,
      feedback: {
        kind: 'warn',
        title: res.isTombstoned
          ? `Key ${key} is already lazily deleted (tombstoned) in ${res.leafId}`
          : `Key ${key} not found — cannot delete`,
        detail: res.isTombstoned
          ? `Real engines keep dead entries marked in-place until background VACUUM / purge reclaims completely empty pages.`
          : `Traversed ${res.path.join(' → ')} and confirmed ${key} is absent from ${res.leafId}.`,
        visitedIds: res.path,
        highlightedEdges: res.edges,
        splitNodeIds: [],
        promotedKey: null,
        targetKey: key,
        pageReads: res.path.length,
      },
    };
  }

  const tree = cloneTree(prev);
  const leaf = tree.nodes[res.leafId];
  leaf.tombstones.push(key);

  const liveLeft = leaf.keys.length - leaf.tombstones.length;
  return {
    next: tree,
    feedback: {
      kind: 'lazy-delete',
      title: `Lazy Delete: Marked ${key} Dead (Tombstone) in ${leaf.id} (0 Merges!)`,
      detail: `Instead of acquiring parent/sibling latches to borrow or merge, ${leaf.id} simply flagged ${key} as dead (${liveLeft} live, ${leaf.tombstones.length} dead). Leaves stay in place until VACUUM / purge reclaims empty pages!`,
      visitedIds: res.path,
      highlightedEdges: res.edges,
      splitNodeIds: [],
      promotedKey: null,
      targetKey: key,
      pageReads: res.path.length,
    },
  };
}

interface PositionedNode {
  node: BPlusNode;
  level: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

function layoutTree(tree: TreeState): {
  positions: Record<string, PositionedNode>;
  levels: BPlusNode[][];
  svgHeight: number;
} {
  // Collect levels via BFS, also weaving in any uncommitted rightSibling (half-split) nodes at each level
  const levels: BPlusNode[][] = [];
  let currentLevel: BPlusNode[] = [tree.nodes[tree.rootId]];
  while (currentLevel.length > 0) {
    // Expand any unvisited rightSibling chains at this level (e.g., half-split leaf P5 not yet in parent)
    const expanded: BPlusNode[] = [];
    const seen = new Set<string>();
    for (const n of currentLevel) {
      if (seen.has(n.id)) continue;
      expanded.push(n);
      seen.add(n.id);
      let sibId = n.isLeaf ? n.nextLeaf : n.rightSibling;
      while (sibId && !seen.has(sibId)) {
        // Stop if sibId is already scheduled later in currentLevel so we keep exact left-to-right order
        if (currentLevel.some((cn) => cn.id === sibId)) break;
        const sibNode = tree.nodes[sibId];
        if (!sibNode) break;
        expanded.push(sibNode);
        seen.add(sibNode.id);
        sibId = sibNode.isLeaf ? sibNode.nextLeaf : sibNode.rightSibling;
      }
    }
    levels.push(expanded);

    const nextLevel: BPlusNode[] = [];
    for (const n of expanded) {
      if (!n.isLeaf) {
        for (const cid of n.children) {
          if (tree.nodes[cid]) nextLevel.push(tree.nodes[cid]);
        }
      }
    }
    currentLevel = nextLevel;
  }

  const viewW = 820;
  const padX = 18;
  const levelCount = levels.length;
  const nodeH = 48;
  const levelGap = levelCount === 2 ? 92 : 76;
  const topPad = 18;
  const svgHeight = topPad + levelCount * nodeH + (levelCount - 1) * (levelGap - nodeH) + 34;

  const positions: Record<string, PositionedNode> = {};

  // Layout leaves evenly first
  const leafLevelIdx = levelCount - 1;
  const leaves = levels[leafLevelIdx];
  const leafCount = leaves.length;
  const availW = viewW - padX * 2;
  const leafGap = leafCount >= 7 ? 12 : 18;
  const leafW = Math.min(126, Math.floor((availW - leafGap * (leafCount - 1)) / leafCount));
  const totalLeavesW = leafCount * leafW + (leafCount - 1) * leafGap;
  const startX = (viewW - totalLeavesW) / 2;

  leaves.forEach((leaf, i) => {
    positions[leaf.id] = {
      node: leaf,
      level: leafLevelIdx,
      x: startX + i * (leafW + leafGap),
      y: topPad + leafLevelIdx * levelGap,
      w: leafW,
      h: nodeH,
    };
  });

  // Layout internal nodes centered above their children
  for (let lvl = leafLevelIdx - 1; lvl >= 0; lvl--) {
    const nodesAtLevel = levels[lvl];
    const internalW = Math.min(144, Math.max(110, leafW + 10));
    nodesAtLevel.forEach((node) => {
      const firstChild = positions[node.children[0]];
      const lastChild = positions[node.children[node.children.length - 1]];
      const centerX =
        firstChild && lastChild
          ? (firstChild.x + firstChild.w / 2 + lastChild.x + lastChild.w / 2) / 2
          : viewW / 2;
      positions[node.id] = {
        node,
        level: lvl,
        x: Math.max(padX, Math.min(viewW - padX - internalW, centerX - internalW / 2)),
        y: topPad + lvl * levelGap,
        w: internalW,
        h: nodeH,
      };
    });

    // De-overlap sibling internal nodes if needed
    for (let i = 1; i < nodesAtLevel.length; i++) {
      const prevPos = positions[nodesAtLevel[i - 1].id];
      const currPos = positions[nodesAtLevel[i].id];
      const minX = prevPos.x + prevPos.w + 22;
      if (currPos.x < minX) {
        currPos.x = minX;
      }
    }
  }

  return { positions, levels, svgHeight };
}

export function BPlusTreeLab({
  initialMode = 'standard',
  enableBLink = false,
}: BPlusTreeLabProps) {
  const { reducedMotion } = useSlidePlayback();
  const effectiveInitialMode: TreeMode = enableBLink ? initialMode : 'standard';
  const [tree, setTree] = useState<TreeState>(() => createInitialTree());
  const [mode, setMode] = useState<TreeMode>(effectiveInitialMode);
  const [inputKey, setInputKey] = useState(enableBLink ? '30' : '28');
  const [animSeq, setAnimSeq] = useState(0);
  const [feedback, setFeedback] = useState<ActionFeedback>(() =>
    enableBLink
      ? {
          kind: 'idle',
          title: 'Order-4 Lehman–Yao B-Link Simulator Ready',
          detail:
            'Click "Half-Split + Right-Chase" to split P3 → P3 + P5 WITHOUT updating Root P1, then watch a reader searching for 30 detect 30 ≥ HK(28) and chase P3 → P5!',
          visitedIds: [],
          highlightedEdges: [],
          splitNodeIds: [],
          promotedKey: null,
          targetKey: null,
          pageReads: 0,
        }
      : {
          kind: 'idle',
          title: 'Order-4 B+Tree Ready (Max 3 Keys / Node)',
          detail:
            'Click "+28 (Leaf Split)" to copy separator 28 up, "+55 (Root Split 2→3)" to push 40 into a new root, or "Lazy Delete" to tombstone a key without merging.',
          visitedIds: [],
          highlightedEdges: [],
          splitNodeIds: [],
          promotedKey: null,
          targetKey: null,
          pageReads: 0,
        }
  );

  const svgRef = useRef<SVGSVGElement>(null);

  const { positions, levels, svgHeight } = useMemo(() => layoutTree(tree), [tree]);
  const height = levels.length;
  const leafCount = getLeafCount(tree);
  const totalLiveKeys = getAllLiveKeys(tree).length;
  const tombstoneCount = getTombstoneCount(tree);

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current || animSeq === 0) return;
      const visited = svgRef.current.querySelectorAll('[data-visited="true"]');
      const splitNodes = svgRef.current.querySelectorAll('[data-split="true"]');

      if (visited.length > 0) {
        gsap.fromTo(
          visited,
          { scale: 0.94, transformOrigin: 'center center' },
          {
            scale: 1,
            duration: 0.28,
            stagger: 0.08,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
          }
        );
      }
      if (splitNodes.length > 0) {
        gsap.fromTo(
          splitNodes,
          { y: -8, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    },
    { dependencies: [animSeq, reducedMotion], scope: svgRef }
  );

  const parseKey = (): number | null => {
    const n = Number.parseInt(inputKey.trim(), 10);
    if (Number.isNaN(n) || n < 1 || n > 999) return null;
    return n;
  };

  const runInsert = (keyVal: number) => {
    const { next, feedback: fb } = insertIntoTree(tree, keyVal);
    setTree(next);
    setFeedback(fb);
    setAnimSeq((s) => s + 1);
  };

  const runSearch = (keyVal: number) => {
    const res = searchTree(tree, keyVal);
    if (res.didRightChase) {
      setFeedback({
        kind: 'blink-chase',
        title: res.found
          ? `B-Link Right-Chase: ${keyVal} ≥ HK(${res.chasedHighKey}) on ${res.chasedFromId} → Found in ${res.leafId}!`
          : `B-Link Right-Chase: ${keyVal} ≥ HK(${res.chasedHighKey}) → Not Found in ${res.leafId}`,
        detail: `Root P1 still lacked the new downlink, so Reader descended to ${res.chasedFromId}, saw ${keyVal} ≥ High Key (${res.chasedHighKey}), released ${res.chasedFromId}, and chased ${res.chasedFromId}.right → ${res.leafId} (${res.path.length} page reads, at most 1 latch held at a time)!`,
        visitedIds: res.path,
        highlightedEdges: res.edges,
        splitNodeIds: [res.leafId],
        promotedKey: res.chasedHighKey,
        targetKey: keyVal,
        pageReads: res.path.length,
      });
    } else {
      setFeedback({
        kind: res.found ? 'search-hit' : 'search-miss',
        title: res.found
          ? `Found Key ${keyVal} in Leaf ${res.leafId} (${res.path.length} Page Reads)`
          : res.isTombstoned
          ? `Key ${keyVal} Tombstoned (Lazily Deleted) in ${res.leafId} (${res.path.length} Page Reads)`
          : `Key ${keyVal} Not Found — Stopped at Leaf ${res.leafId} (${res.path.length} Page Reads)`,
        detail: res.found
          ? `Followed root-to-leaf path ${res.path.join(' → ')} (${res.path.length} reads vs. scanning all ${leafCount} leaves).`
          : res.isTombstoned
          ? `Key ${keyVal} is physically still inside ${res.leafId} but flagged dead (tombstone) — skipped cleanly by readers!`
          : `Traversed ${res.path.join(' → ')} and confirmed ${keyVal} does not exist in ${res.leafId} without scanning other leaves.`,
        visitedIds: res.path,
        highlightedEdges: res.edges,
        splitNodeIds: [],
        promotedKey: null,
        targetKey: keyVal,
        pageReads: res.path.length,
      });
    }
    setAnimSeq((s) => s + 1);
  };

  const runLazyDelete = (keyVal: number) => {
    const { next, feedback: fb } = lazyDeleteFromTree(tree, keyVal);
    setTree(next);
    setFeedback(fb);
    setAnimSeq((s) => s + 1);
  };

  const runBLinkChaseDemo = () => {
    const halfSplitTree = createHalfSplitDemoTree();
    const targetKey = 30;
    const res = searchTree(halfSplitTree, targetKey);

    setMode('blink');
    setTree(halfSplitTree);
    setInputKey('30');
    setFeedback({
      kind: 'blink-chase',
      title: `Half-Split Active! Root P1 [20|40] lacks P5 → Reader Chases P3 (HK:28) → P5 to Find 30`,
      detail: `Writer T1 completed Step 1 (split P3 → P3 [20,25] HK=28 + P5 [28,30] HK=40) BEFORE updating Root P1! Reader T2 descended P1 → P3 (since 20 ≤ 30 < 40), saw 30 ≥ HK(28), released P3, and followed P3.right → P5 to find 30!`,
      visitedIds: res.path,
      highlightedEdges: res.edges,
      splitNodeIds: ['P3', 'P5'],
      promotedKey: 28,
      targetKey,
      pageReads: res.path.length,
    });
    setAnimSeq((s) => s + 1);
  };

  const runCompleteStep2 = () => {
    if (!tree.incompleteSplit) return;
    const { parentId, rightId, sepKey } = tree.incompleteSplit;
    const completed = completePendingHalfSplit(tree);
    setTree(completed);
    setFeedback({
      kind: 'leaf-split',
      title: `Step 2 Complete: Inserted Downlink (${sepKey} → ${rightId}) into ${parentId}`,
      detail: `Writer T1 finished updating ${parentId} asynchronously! Future searches for 28–30 now route directly from ${parentId} → ${rightId} in 2 hops without right-chasing.`,
      visitedIds: [parentId, rightId],
      highlightedEdges: [{ from: parentId, to: rightId }],
      splitNodeIds: [parentId, rightId],
      promotedKey: sepKey,
      targetKey: 30,
      pageReads: 2,
    });
    setAnimSeq((s) => s + 1);
  };

  const handleReset = () => {
    setTree(createInitialTree());
    setInputKey(enableBLink ? '30' : '28');
    setFeedback({
      kind: 'idle',
      title: 'Tree Reset to Height-2 Baseline (8 Keys, 3 Leaves)',
      detail: enableBLink
        ? 'Click "Half-Split + Right-Chase" to test an uncommitted Lehman–Yao split, or insert 28 & 55 to grow the tree.'
        : 'Try "+28 (Leaf Split)" (Copy Up), "+55 (Root Split 2→3)" (Push Up), or "Lazy Delete" (Tombstone).',
      visitedIds: [],
      highlightedEdges: [],
      splitNodeIds: [],
      promotedKey: null,
      targetKey: null,
      pageReads: 0,
    });
    setAnimSeq((s) => s + 1);
  };

  const visitedSet = new Set(feedback.visitedIds);
  const splitSet = new Set(feedback.splitNodeIds);
  const edgeSet = new Set(feedback.highlightedEdges.map((e) => `${e.from}->${e.to}`));

  const bannerTone =
    feedback.kind === 'root-split' ||
    feedback.kind === 'leaf-split' ||
    feedback.kind === 'blink-chase' ||
    feedback.kind === 'lazy-delete'
      ? 'lab-banner--warn'
      : feedback.kind === 'search-hit' || feedback.kind === 'insert-simple'
      ? 'lab-banner--ok'
      : feedback.kind === 'search-miss' || feedback.kind === 'warn'
      ? 'lab-banner--danger'
      : '';

  const storedKeys = getAllStoredKeys(tree);
  const canDemoLeafSplit = !storedKeys.includes(28) && !tree.incompleteSplit;
  const canDemoRootSplit = storedKeys.includes(28) && !storedKeys.includes(55) && !tree.incompleteSplit;

  return (
    <CustomLab
      title={enableBLink ? 'Order-4 B+Tree & B-Link Simulator' : 'Order-4 B+Tree Simulator'}
      badge={
        enableBLink
          ? mode === 'standard'
            ? 'Standard B+Tree'
            : 'Lehman–Yao B-Link'
          : 'Standard B+Tree (Order M=4)'
      }
      actions={
        <>
          {enableBLink && (
            <div style={{ display: 'inline-flex', gap: '0.25rem' }}>
              <button
                type="button"
                className={`step-btn ${mode === 'standard' ? 'active' : ''}`}
                onClick={() => setMode('standard')}
              >
                <GitBranch size={13} /> Standard B+Tree
              </button>
              <button
                type="button"
                className={`step-btn ${mode === 'blink' ? 'active' : ''}`}
                onClick={() => setMode('blink')}
              >
                <Zap size={13} /> B-Link High Key
              </button>
            </div>
          )}
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Controls Row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem' }}>
          <input
            type="number"
            min={1}
            max={999}
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            aria-label="Key value"
            className="mono"
            style={{
              width: 68,
              padding: '0.26rem 0.45rem',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)',
              fontSize: '0.8rem',
            }}
          />
          <button
            type="button"
            className="step-btn primary"
            onClick={() => {
              const k = parseKey();
              if (k !== null) runInsert(k);
            }}
          >
            <Plus size={13} /> Insert
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              const k = parseKey();
              if (k !== null) runSearch(k);
            }}
          >
            <Search size={13} /> Search
          </button>
          {!enableBLink && (
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                const k = parseKey();
                if (k !== null) runLazyDelete(k);
              }}
            >
              <Trash2 size={13} /> Lazy Delete
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.32rem' }}>
          <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Presets:
          </span>
          {enableBLink ? (
            <>
              <button
                type="button"
                className={`step-pill ${!tree.incompleteSplit ? 'active' : ''}`}
                onClick={runBLinkChaseDemo}
              >
                <Sparkles size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
                Half-Split + Right-Chase
              </button>
              {tree.incompleteSplit && (
                <button
                  type="button"
                  className="step-pill active"
                  onClick={runCompleteStep2}
                >
                  <CheckCircle2 size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
                  Step 2: Link P1 → P5
                </button>
              )}
              <button
                type="button"
                className="step-pill"
                onClick={() => {
                  setInputKey('30');
                  runSearch(30);
                }}
              >
                Search 30
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`step-pill ${canDemoLeafSplit ? 'active' : ''}`}
                onClick={() => {
                  setInputKey('28');
                  runInsert(28);
                }}
              >
                +28 (Leaf Split)
              </button>
              <button
                type="button"
                className={`step-pill ${canDemoRootSplit ? 'active' : ''}`}
                onClick={() => {
                  setInputKey('55');
                  runInsert(55);
                }}
              >
                +55 (Root Split 2→3)
              </button>
              <button
                type="button"
                className="step-pill"
                onClick={() => {
                  setInputKey('25');
                  runLazyDelete(25);
                }}
              >
                Del 25 (Tombstone)
              </button>
              <button
                type="button"
                className="step-pill"
                onClick={() => {
                  setInputKey('30');
                  runSearch(30);
                }}
              >
                Search 30
              </button>
            </>
          )}
        </div>
      </div>

      {/* Interactive SVG Tree Stage */}
      <div
        style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          padding: '0.45rem 0.5rem',
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 820 ${svgHeight}`}
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
          role="img"
          aria-label={
            enableBLink
              ? 'Interactive order-4 Lehman–Yao B-Link tree visualization showing High Keys, uncommitted half-splits, and right-sibling pointer chasing'
              : 'Interactive order-4 B+Tree visualization showing internal routing pages, leaf pages, sibling pointers, and lazy deletion tombstones'
          }
        >
          <defs>
            <marker
              id="bpt-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
            <marker
              id="bpt-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker
              id="bpt-arrow-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
            </marker>
            <marker
              id="bpt-arrow-warn"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
          </defs>

          {/* Level labels on left margin */}
          {levels.map((lvlNodes, lvlIdx) => {
            const sample = positions[lvlNodes[0].id];
            if (!sample) return null;
            const label =
              lvlIdx === 0 ? 'ROOT' : lvlIdx === levels.length - 1 ? 'LEAF' : `L${lvlIdx + 1}`;
            return (
              <text
                key={`lvl-${lvlIdx}`}
                x={8}
                y={sample.y + 28}
                fontSize="8.5"
                fontWeight="700"
                fill="var(--text-faint)"
                className="mono"
              >
                {label}
              </text>
            );
          })}

          {/* Parent -> Child edges */}
          {Object.values(positions).map((pPos) => {
            if (pPos.node.isLeaf) return null;
            const childCount = pPos.node.children.length;
            return pPos.node.children.map((cid, cIdx) => {
              const cPos = positions[cid];
              if (!cPos) return null;
              const startX = pPos.x + ((cIdx + 0.5) / childCount) * pPos.w;
              const startY = pPos.y + pPos.h;
              const endX = cPos.x + cPos.w / 2;
              const endY = cPos.y - 2;
              const isHighlighted = edgeSet.has(`${pPos.node.id}->${cid}`);
              return (
                <line
                  key={`edge-${pPos.node.id}-${cid}`}
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isHighlighted ? 2.4 : 1.4}
                  markerEnd={isHighlighted ? 'url(#bpt-arrow-active)' : 'url(#bpt-arrow)'}
                />
              );
            });
          })}

          {/* Horizontal Sibling Pointers (always on leaves; also on internal nodes in B-Link mode) */}
          {Object.values(positions).map((pos) => {
            const targetId = pos.node.isLeaf
              ? pos.node.nextLeaf
              : mode === 'blink'
              ? pos.node.rightSibling
              : null;
            if (!targetId) return null;
            const rightPos = positions[targetId];
            if (!rightPos) return null;
            const isChased = edgeSet.has(`${pos.node.id}->${targetId}`);
            const yMid = pos.y + pos.h / 2 + 6;
            return (
              <line
                key={`sib-${pos.node.id}-${targetId}`}
                x1={pos.x + pos.w + 1}
                y1={yMid}
                x2={rightPos.x - 3}
                y2={yMid}
                stroke={isChased ? 'var(--warn)' : 'var(--teal)'}
                strokeWidth={isChased ? 2.6 : 1.6}
                strokeDasharray={pos.node.isLeaf ? undefined : '4 3'}
                markerEnd={isChased ? 'url(#bpt-arrow-warn)' : 'url(#bpt-arrow-teal)'}
              />
            );
          })}

          {/* Uncommitted half-split annotation */}
          {tree.incompleteSplit && positions[tree.incompleteSplit.rightId] && (
            <text
              x={
                positions[tree.incompleteSplit.rightId].x +
                positions[tree.incompleteSplit.rightId].w / 2
              }
              y={positions[tree.incompleteSplit.rightId].y - 6}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="var(--warn)"
              className="mono"
            >
              no parent ptr yet!
            </text>
          )}

          {/* Tree Nodes */}
          {Object.values(positions).map((pos) => {
            const { node, x, y, w, h } = pos;
            const isVisited = visitedSet.has(node.id);
            const isSplit = splitSet.has(node.id);
            const borderColor = isSplit
              ? 'var(--warn)'
              : isVisited
              ? 'var(--accent)'
              : node.isLeaf
              ? 'var(--teal-border)'
              : 'var(--border-strong)';
            const headerFill = isSplit
              ? 'var(--warn-soft)'
              : isVisited
              ? 'var(--accent-soft)'
              : node.isLeaf
              ? 'var(--teal-soft)'
              : 'var(--bg-muted)';
            const slotW = (w - 8) / MAX_KEYS;

            return (
              <g
                key={node.id}
                data-visited={isVisited ? 'true' : 'false'}
                data-split={isSplit ? 'true' : 'false'}
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={7}
                  fill="var(--bg-elevated)"
                  stroke={borderColor}
                  strokeWidth={isSplit || isVisited ? 2 : 1.2}
                />
                {/* Node header strip */}
                <path
                  d={`M ${x + 7} ${y} H ${x + w - 7} Q ${x + w} ${y} ${x + w} ${y + 7} V ${y + 17} H ${x} V ${y + 7} Q ${x} ${y} ${x + 7} ${y} Z`}
                  fill={headerFill}
                />
                <text
                  x={x + 6}
                  y={y + 12}
                  fontSize="9"
                  fontWeight="700"
                  fill={isSplit ? 'var(--warn)' : isVisited ? 'var(--accent)' : 'var(--text-secondary)'}
                  className="mono"
                >
                  {node.id}
                </text>
                {enableBLink && mode === 'blink' ? (
                  <text
                    x={x + w - 5}
                    y={y + 12}
                    textAnchor="end"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="var(--purple)"
                    className="mono"
                  >
                    HK:{node.highKey === null ? '∞' : node.highKey}
                  </text>
                ) : (
                  <text
                    x={x + w - 5}
                    y={y + 12}
                    textAnchor="end"
                    fontSize="8.2"
                    fill="var(--text-faint)"
                    className="mono"
                  >
                    {node.isLeaf ? 'leaf' : 'int'}
                  </text>
                )}

                {/* Key slots */}
                {[0, 1, 2].map((slotIdx) => {
                  const keyVal = node.keys[slotIdx];
                  const sx = x + 4 + slotIdx * slotW;
                  const sy = y + 21;
                  const isTombstone = keyVal !== undefined && node.tombstones.includes(keyVal);
                  const isTarget =
                    keyVal !== undefined &&
                    keyVal === feedback.targetKey &&
                    node.isLeaf &&
                    !isTombstone;
                  const isPromoted =
                    keyVal !== undefined &&
                    keyVal === feedback.promotedKey &&
                    !node.isLeaf &&
                    isVisited;
                  return (
                    <g key={`${node.id}-slot-${slotIdx}`}>
                      <rect
                        x={sx + 1}
                        y={sy}
                        width={slotW - 2}
                        height={22}
                        rx={3}
                        fill={
                          isTombstone
                            ? 'var(--danger-soft)'
                            : isTarget
                            ? 'var(--ok-soft)'
                            : isPromoted
                            ? 'var(--warn-soft)'
                            : keyVal !== undefined
                            ? 'var(--bg-subtle)'
                            : 'transparent'
                        }
                        stroke={
                          isTombstone
                            ? 'var(--danger)'
                            : isTarget
                            ? 'var(--ok)'
                            : isPromoted
                            ? 'var(--warn)'
                            : 'var(--border)'
                        }
                        strokeDasharray={keyVal === undefined || isTombstone ? '2 2' : undefined}
                      />
                      <text
                        x={sx + slotW / 2}
                        y={sy + 14.5}
                        textAnchor="middle"
                        fontSize="10.2"
                        fontWeight={isTarget || isPromoted ? '700' : '600'}
                        textDecoration={isTombstone ? 'line-through' : undefined}
                        fill={
                          isTombstone
                            ? 'var(--danger)'
                            : isTarget
                            ? 'var(--ok)'
                            : isPromoted
                            ? 'var(--warn)'
                            : keyVal !== undefined
                            ? 'var(--text)'
                            : 'var(--text-faint)'
                        }
                        className="mono"
                      >
                        {keyVal !== undefined ? (isTombstone ? `${keyVal}×` : keyVal) : '·'}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Bottom legend inside SVG */}
          <text x={18} y={svgHeight - 8} fontSize="9.5" fill="var(--text-muted)">
            <tspan fill="var(--teal)" fontWeight="700">
              →
            </tspan>{' '}
            {enableBLink && mode === 'blink'
              ? 'B-Link right-sibling links at every level + High Key (HK) upper bound per page (chase → when target ≥ HK)'
              : 'Leaf sibling linked list (sequential range scans) · struck-through keys (×) = lazy deletion tombstones'}
          </text>
        </svg>
      </div>

      {/* Live Telemetry & Feedback Banner */}
      <div className={`lab-banner ${bannerTone}`} style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 380px', fontSize: '0.81rem', lineHeight: 1.45 }}>
          <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.15rem' }}>
            {feedback.title}
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>{feedback.detail}</div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.45rem',
            fontSize: '0.74rem',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              padding: '0.24rem 0.48rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <Layers size={12} style={{ color: 'var(--accent)' }} />
            Height: <strong>{height}</strong>
          </span>
          <span
            style={{
              padding: '0.24rem 0.48rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
            }}
          >
            Live: <strong>{totalLiveKeys}</strong>
            {tombstoneCount > 0 ? ` (${tombstoneCount} dead)` : ''} · Leaves: <strong>{leafCount}</strong>
          </span>
          <span
            style={{
              padding: '0.24rem 0.48rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--ok-soft)',
              border: '1px solid var(--ok-border)',
              color: 'var(--ok)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            Tree lookup: <strong>{feedback.pageReads || height} pages</strong>
            <ArrowRight size={11} />
            Leaf scan: <strong>{leafCount} pages</strong>
          </span>
        </div>
      </div>
    </CustomLab>
  );
}
