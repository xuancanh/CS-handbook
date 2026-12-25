import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, ShieldAlert, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';

type ConsistencyMode = 'none' | 'writeback' | 'ordered' | 'cow';
type NaiveOrder = 'inode-first' | 'bitmap-first' | 'data-first';

interface DiskSnapshot {
  inode: string;
  inodeTone: 'ok' | 'warn' | 'danger' | 'neutral';
  bitmap: string;
  bitmapTone: 'ok' | 'warn' | 'danger' | 'neutral';
  data42: string;
  data42Tone: 'ok' | 'warn' | 'danger' | 'neutral';
  logOrRoot: string;
  logOrRootTone: 'ok' | 'warn' | 'danger' | 'neutral';
}

interface CrashOutcome {
  severity: 'ok' | 'warn' | 'danger';
  verdict: string;
  recoveryAction: string;
  postCrashFile: string;
  explanation: string;
}

interface IoStepSpec {
  shortLabel: string;
  op: string;
  detail: string;
  disk: DiskSnapshot;
  crash: CrashOutcome;
}

const MODE_META: Record<ConsistencyMode, { label: string; tag: string }> = {
  none: { label: 'No Journaling (ext2)', tag: 'In-Place Unordered' },
  writeback: { label: 'JBD2 data=writeback', tag: 'Metadata WAL Only' },
  ordered: { label: 'JBD2 data=ordered', tag: 'ext4 Default' },
  cow: { label: 'CoW Shadow Paging', tag: 'ZFS / Btrfs' },
};

const NAIVE_ORDERS: Record<NaiveOrder, { label: string; steps: IoStepSpec[] }> = {
  'inode-first': {
    label: 'Inode → Bitmap → Data',
    steps: [
      {
        shortLabel: 'Initial',
        op: 'Steady State on Disk',
        detail: 'File /data/ledger.dat is 4 KiB (Block #17). Block #42 is free, still holding old deleted bytes.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 0 (FREE)',
          bitmapTone: 'neutral',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'warn',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CLEAN PRE-APPEND STATE',
          recoveryAction: 'Mount clean — no append I/O reached NAND yet.',
          postCrashFile: '4 KiB · Block #17 intact',
          explanation: 'Power failed before any write left volatile RAM. The filesystem remains cleanly at its pre-append state.',
        },
      },
      {
        shortLabel: '1. Write Inode',
        op: 'Update Inode #502 in-place (size=8192, ext=[#17, #42])',
        detail: 'Disk controller flushed Inode #502 first; Bitmap and Data Block #42 are still in volatile cache.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'danger',
          bitmap: 'bit[42] = 0 (FREE!)',
          bitmapTone: 'danger',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'danger',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'danger',
          verdict: 'METADATA CORRUPTION + GARBAGE DATA LEAK',
          recoveryAction: 'Full offline fsck required! Inode #502 references Block #42 while bit[42]=0.',
          postCrashFile: '8 KiB · Block #42 exposes stale deleted bytes + cross-link risk!',
          explanation:
            'Catastrophic dual failure: (1) Inode #502 disagrees with the free-block bitmap — the next file created will also be allocated Block #42 (cross-linked corruption!). (2) Even if fsck marks bit[42]=1, reading bytes 4096..8191 leaks another user’s old deleted data.',
        },
      },
      {
        shortLabel: '2. Write Bitmap',
        op: 'Set Block Bitmap bit[42] = 1 in-place',
        detail: 'Metadata now agrees (Inode #502 owns #42 and bit[42]=1), but Data Block #42 has NOT reached disk.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'warn',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'warn',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'danger',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'danger',
          verdict: 'SILENT GARBAGE DATA LEAK (SECURITY BUG)',
          recoveryAction: 'fsck reports "CLEAN"! Metadata is internally consistent, so corruption goes undetected.',
          postCrashFile: '8 KiB · Bytes 4096..8191 contain stale /etc/shadow bytes!',
          explanation:
            'Because the bitmap and inode both agree Block #42 is allocated to ledger.dat, fsck cannot detect any error. Applications silently read uninitialized stale sectors from previously deleted files.',
        },
      },
      {
        shortLabel: '3. Write Data',
        op: 'Write Data Block #42 ("TX_PAYLOAD") to home LBA',
        detail: 'All three structures (Inode, Bitmap, Data) are now persisted on NAND.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'ok',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'ok',
          data42: '"TX_PAYLOAD" (valid)',
          data42Tone: 'ok',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CONSISTENT COMMITTED STATE',
          recoveryAction: 'All three updates hit NAND before power loss.',
          postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
          explanation: 'The append finished completely before power loss. Without journaling, however, any power loss during steps 1–2 breaks consistency.',
        },
      },
    ],
  },
  'bitmap-first': {
    label: 'Bitmap → Inode → Data',
    steps: [
      {
        shortLabel: 'Initial',
        op: 'Steady State on Disk',
        detail: 'File /data/ledger.dat is 4 KiB (Block #17). Block #42 is free, holding old deleted bytes.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 0 (FREE)',
          bitmapTone: 'neutral',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'warn',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CLEAN PRE-APPEND STATE',
          recoveryAction: 'No writes reached disk yet.',
          postCrashFile: '4 KiB · Block #17 intact',
          explanation: 'Clean pre-append state.',
        },
      },
      {
        shortLabel: '1. Write Bitmap',
        op: 'Set Block Bitmap bit[42] = 1 in-place',
        detail: 'Block #42 is marked allocated in the bitmap, but no inode points to it yet.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'warn',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'warn',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'warn',
          verdict: 'ORPHAN SPACE LEAK (fsck REQUIRED)',
          recoveryAction: 'Full disk scan (fsck) required to discover bit[42]=1 has zero referencing inodes and reclaim it.',
          postCrashFile: '4 KiB · File safe, but Block #42 is permanently leaked',
          explanation:
            'No data corruption occurs, but Block #42 is now permanently unusable ("space leak") until an O(disk size) offline fsck scans every inode on the volume.',
        },
      },
      {
        shortLabel: '2. Write Inode',
        op: 'Update Inode #502 (size=8192, ext=[#17, #42])',
        detail: 'Inode points to Block #42 before Data Block #42 reaches NAND.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'warn',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'warn',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'danger',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'danger',
          verdict: 'SILENT GARBAGE DATA LEAK (SECURITY BUG)',
          recoveryAction: 'fsck reports "CLEAN" — metadata matches, stale block exposed!',
          postCrashFile: '8 KiB · Block #42 leaks stale deleted bytes!',
          explanation:
            'Writing Bitmap before Inode prevents cross-linking, but writing Inode before Data still leaks uninitialized stale disk blocks into the file.',
        },
      },
      {
        shortLabel: '3. Write Data',
        op: 'Write Data Block #42 ("TX_PAYLOAD") to home LBA',
        detail: 'All three updates persisted.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'ok',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'ok',
          data42: '"TX_PAYLOAD" (valid)',
          data42Tone: 'ok',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CONSISTENT COMMITTED STATE',
          recoveryAction: 'Append completed before power loss.',
          postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
          explanation: 'All structures reached non-volatile storage.',
        },
      },
    ],
  },
  'data-first': {
    label: 'Data → Bitmap → Inode',
    steps: [
      {
        shortLabel: 'Initial',
        op: 'Steady State on Disk',
        detail: 'File /data/ledger.dat is 4 KiB (Block #17). Block #42 is free.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 0 (FREE)',
          bitmapTone: 'neutral',
          data42: '<stale deleted /etc/shadow>',
          data42Tone: 'warn',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CLEAN PRE-APPEND STATE',
          recoveryAction: 'No writes reached disk yet.',
          postCrashFile: '4 KiB · Block #17 intact',
          explanation: 'Clean pre-append state.',
        },
      },
      {
        shortLabel: '1. Write Data',
        op: 'Write Data Block #42 ("TX_PAYLOAD") to free LBA #42',
        detail: 'Payload is written safely to unallocated space before touching metadata.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 0 (FREE)',
          bitmapTone: 'neutral',
          data42: '"TX_PAYLOAD" (unreferenced)',
          data42Tone: 'ok',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CLEAN ROLLBACK (UNREFERENCED DATA)',
          recoveryAction: 'Mount clean — Block #42 is still free and unreferenced.',
          postCrashFile: '4 KiB · Block #17 intact (append cleanly absent)',
          explanation:
            'Writing data to free space first is completely crash-safe: neither the bitmap nor the inode references Block #42 yet.',
        },
      },
      {
        shortLabel: '2. Write Bitmap',
        op: 'Set Block Bitmap bit[42] = 1 in-place',
        detail: 'Bitmap updated, Inode #502 NOT yet updated.',
        disk: {
          inode: 'size=4096 · ext=[#17]',
          inodeTone: 'neutral',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'warn',
          data42: '"TX_PAYLOAD" (orphan)',
          data42Tone: 'ok',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'warn',
          verdict: 'ORPHAN BLOCK LEAK (fsck REQUIRED)',
          recoveryAction: 'Even with strict Data → Bitmap → Inode ordering, a crash between two metadata writes leaks Block #42!',
          postCrashFile: '4 KiB · File safe, Block #42 leaked until full fsck',
          explanation:
            'This proves why pure write-ordering without journaling or CoW CANNOT update two separate metadata structures (Bitmap + Inode) atomically — hardware only writes one sector atomically.',
        },
      },
      {
        shortLabel: '3. Write Inode',
        op: 'Update Inode #502 (size=8192, ext=[#17, #42])',
        detail: 'Inode now points to valid Block #42.',
        disk: {
          inode: 'size=8192 · ext=[#17, #42]',
          inodeTone: 'ok',
          bitmap: 'bit[42] = 1 (ALLOC)',
          bitmapTone: 'ok',
          data42: '"TX_PAYLOAD" (valid)',
          data42Tone: 'ok',
          logOrRoot: 'None (no journal)',
          logOrRootTone: 'neutral',
        },
        crash: {
          severity: 'ok',
          verdict: 'CONSISTENT COMMITTED STATE',
          recoveryAction: 'All structures consistent on disk.',
          postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
          explanation: 'Append completed cleanly.',
        },
      },
    ],
  },
};

const WRITEBACK_STEPS: IoStepSpec[] = [
  {
    shortLabel: 'Initial',
    op: 'Steady State on Disk',
    detail: 'JBD2 journal is clean. Inode #502 is 4 KiB; Block #42 is free and holds stale deleted data.',
    disk: {
      inode: 'size=4096 · ext=[#17]',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (FREE)',
      bitmapTone: 'neutral',
      data42: '<stale deleted /etc/shadow>',
      data42Tone: 'warn',
      logOrRoot: 'JBD2 Journal: clean (empty)',
      logOrRootTone: 'neutral',
    },
    crash: {
      severity: 'ok',
      verdict: 'CLEAN PRE-APPEND STATE',
      recoveryAction: 'Journal is empty; mount completes in milliseconds.',
      postCrashFile: '4 KiB · Block #17 intact',
      explanation: 'No transaction entered the journal yet.',
    },
  },
  {
    shortLabel: '1. Log TxB + Meta',
    op: 'Write Journal TxB #7 (Begin) + Metadata (Inode #502, Bitmap[42]=1)',
    detail: 'In data=writeback, JBD2 does NOT wait for Data Block #42 before logging metadata to the journal!',
    disk: {
      inode: 'size=4096 · ext=[#17] (home)',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (home)',
      bitmapTone: 'neutral',
      data42: '<stale deleted /etc/shadow>',
      data42Tone: 'warn',
      logOrRoot: 'Journal: [TxB #7 | Inode | Bmap] (UNCOMMITTED)',
      logOrRootTone: 'warn',
    },
    crash: {
      severity: 'ok',
      verdict: 'ATOMIC ROLLBACK (UNCOMMITTED TX IGNORED)',
      recoveryAction: 'JBD2 sees TxB #7 has no matching TxE commit record → discards transaction.',
      postCrashFile: '4 KiB · Block #17 intact (zero metadata corruption)',
      explanation:
        'Without the TxE commit block, JBD2 ignores the partial journal entry on mount. Home metadata was never touched.',
    },
  },
  {
    shortLabel: '2. Commit TxE',
    op: 'Write Journal TxE #7 (Commit) + NVMe FLUSH (disk cache barrier)',
    detail: 'DANGER WINDOW: Metadata transaction #7 is now COMMITTED in the journal, while Data Block #42 is STILL only in RAM!',
    disk: {
      inode: 'size=4096 · ext=[#17] (home)',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (home)',
      bitmapTone: 'neutral',
      data42: '<stale deleted /etc/shadow>',
      data42Tone: 'danger',
      logOrRoot: 'Journal: [TxB #7 | Inode | Bmap | TxE ✓]',
      logOrRootTone: 'danger',
    },
    crash: {
      severity: 'danger',
      verdict: 'GARBAGE DATA LEAK AFTER JOURNAL REPLAY!',
      recoveryAction: 'JBD2 replays committed Tx #7 → sets bit[42]=1 and Inode #502 ext=[#17, #42]. Metadata is consistent, DATA IS STALE!',
      postCrashFile: '8 KiB · Bytes 4096..8191 expose stale /etc/shadow!',
      explanation:
        'Because data=writeback imposes NO ordering between data writes and journal commits, JBD2 faithfully replays the committed inode & bitmap — pointing ledger.dat directly at uninitialized stale bytes in Block #42!',
    },
  },
  {
    shortLabel: '3. Flush Data #42',
    op: 'Write Data Block #42 ("TX_PAYLOAD") to home LBA',
    detail: 'Page-cache writeback finally flushes Block #42 to NAND.',
    disk: {
      inode: 'size=4096 · ext=[#17] (home)',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (home)',
      bitmapTone: 'neutral',
      data42: '"TX_PAYLOAD" (valid)',
      data42Tone: 'ok',
      logOrRoot: 'Journal: [TxB #7 | Inode | Bmap | TxE ✓]',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'ATOMIC FORWARD REPLAY (SAFE)',
      recoveryAction: 'JBD2 replays committed Tx #7 onto home locations; Block #42 already contains "TX_PAYLOAD".',
      postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
      explanation: 'Once Block #42 reaches NAND, replaying Tx #7 yields a fully valid 8 KiB file.',
    },
  },
  {
    shortLabel: '4. Checkpoint',
    op: 'Checkpoint Metadata to Home LBAs & Free Journal Tx #7',
    detail: 'Inode #502 and Bitmap[42]=1 are copied to their home locations; journal superblock advances past Tx #7.',
    disk: {
      inode: 'size=8192 · ext=[#17, #42]',
      inodeTone: 'ok',
      bitmap: 'bit[42] = 1 (ALLOC)',
      bitmapTone: 'ok',
      data42: '"TX_PAYLOAD" (valid)',
      data42Tone: 'ok',
      logOrRoot: 'JBD2 Journal: clean (Tx #7 checkpointed)',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'CONSISTENT CHECKPOINTED STATE',
      recoveryAction: 'Journal clean; instant mount.',
      postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
      explanation: 'Checkpoint complete. Even if power failed mid-checkpoint before journal tail advanced, JBD2 replay is idempotent.',
    },
  },
];

const ORDERED_STEPS: IoStepSpec[] = [
  {
    shortLabel: 'Initial',
    op: 'Steady State on Disk',
    detail: 'JBD2 data=ordered (Linux ext4 default). Inode #502 is 4 KiB; Block #42 is free.',
    disk: {
      inode: 'size=4096 · ext=[#17]',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (FREE)',
      bitmapTone: 'neutral',
      data42: '<stale deleted /etc/shadow>',
      data42Tone: 'warn',
      logOrRoot: 'JBD2 Journal: clean (empty)',
      logOrRootTone: 'neutral',
    },
    crash: {
      severity: 'ok',
      verdict: 'CLEAN PRE-APPEND STATE',
      recoveryAction: 'No writes issued yet.',
      postCrashFile: '4 KiB · Block #17 intact',
      explanation: 'Clean pre-append state.',
    },
  },
  {
    shortLabel: '1. Write Data First',
    op: 'Flush Data Block #42 ("TX_PAYLOAD") to home LBA BEFORE journaling',
    detail: 'Core data=ordered invariant: new data blocks MUST reach NAND before the metadata transaction is allowed to commit.',
    disk: {
      inode: 'size=4096 · ext=[#17]',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (FREE)',
      bitmapTone: 'neutral',
      data42: '"TX_PAYLOAD" (unreferenced)',
      data42Tone: 'ok',
      logOrRoot: 'JBD2 Journal: clean (waiting for data)',
      logOrRootTone: 'neutral',
    },
    crash: {
      severity: 'ok',
      verdict: 'ATOMIC ROLLBACK (SAFE — ZERO LEAK)',
      recoveryAction: 'Journal empty. Block #42 holds new payload, but bit[42]=0 and Inode #502 is 4 KiB.',
      postCrashFile: '4 KiB · Block #17 intact (append cleanly absent)',
      explanation:
        'Writing payload to free space first never corrupts existing files or leaks blocks. On reboot the filesystem mounts cleanly at 4 KiB.',
    },
  },
  {
    shortLabel: '2. Log TxB + Meta',
    op: 'Barrier + Write Journal TxB #7 (Begin) + Metadata (Inode #502, Bitmap[42]=1)',
    detail: 'Only AFTER Data Block #42 completes does JBD2 write metadata blocks into the sequential journal ring.',
    disk: {
      inode: 'size=4096 · ext=[#17] (home)',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (home)',
      bitmapTone: 'neutral',
      data42: '"TX_PAYLOAD" (durable!)',
      data42Tone: 'ok',
      logOrRoot: 'Journal: [TxB #7 | Inode | Bmap] (NO TxE)',
      logOrRootTone: 'warn',
    },
    crash: {
      severity: 'ok',
      verdict: 'ATOMIC ROLLBACK (UNCOMMITTED TX IGNORED)',
      recoveryAction: 'JBD2 finds no TxE commit block (or checksum mismatch) → discards incomplete Tx #7.',
      postCrashFile: '4 KiB · Block #17 intact (atomic rollback)',
      explanation:
        'Because TxE has not been written, replay ignores Tx #7. Metadata remains untouched at 4 KiB and no orphan block exists.',
    },
  },
  {
    shortLabel: '3. Commit TxE',
    op: 'Write Journal TxE #7 (Commit + CRC32C) + NVMe FLUSH (disk barrier)',
    detail: 'Commit point! Single atomic commit record seals Tx #7; Data Block #42 is ALREADY durable on NAND.',
    disk: {
      inode: 'size=4096 · ext=[#17] (home)',
      inodeTone: 'neutral',
      bitmap: 'bit[42] = 0 (home)',
      bitmapTone: 'neutral',
      data42: '"TX_PAYLOAD" (durable!)',
      data42Tone: 'ok',
      logOrRoot: 'Journal: [TxB #7 | Inode | Bmap | TxE ✓]',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'ATOMIC REPLAY (SAFE — PAYLOAD GUARANTEED!)',
      recoveryAction: 'JBD2 replays committed Tx #7 → updates Bitmap[42]=1 and Inode #502 ext=[#17, #42].',
      postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
      explanation:
        'This is why data=ordered is ext4’s default: it achieves atomic metadata + zero stale-data exposure while writing data blocks only ONCE (unlike data=journal’s 2× data write amplification).',
    },
  },
  {
    shortLabel: '4. Checkpoint',
    op: 'Checkpoint Metadata to Home LBAs & Advance Journal Tail',
    detail: 'Home inode and bitmap updated; journal space reclaimed.',
    disk: {
      inode: 'size=8192 · ext=[#17, #42]',
      inodeTone: 'ok',
      bitmap: 'bit[42] = 1 (ALLOC)',
      bitmapTone: 'ok',
      data42: '"TX_PAYLOAD" (durable!)',
      data42Tone: 'ok',
      logOrRoot: 'JBD2 Journal: clean (Tx #7 checkpointed)',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'CONSISTENT CHECKPOINTED STATE',
      recoveryAction: 'Journal clean; O(1) mount.',
      postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"]',
      explanation: 'Every crash point (steps 0–4) in data=ordered produces either a clean 4 KiB rollback or a clean 8 KiB forward recovery.',
    },
  },
];

const COW_STEPS: IoStepSpec[] = [
  {
    shortLabel: 'Initial',
    op: 'Steady State on Disk (Uberblock gen=100)',
    detail: 'Active Uberblock points to Root Tree #10 (v100) → Inode Leaf #12 (ext=[#17]). Never modified in-place!',
    disk: {
      inode: 'Leaf #12 (v100): size=4096 · [#17]',
      inodeTone: 'neutral',
      bitmap: 'Free Tree (v100): #42, #88, #89 FREE',
      bitmapTone: 'neutral',
      data42: '<stale deleted bytes (free)>',
      data42Tone: 'warn',
      logOrRoot: 'Uberblock gen=100 → Root #10 (csum OK)',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'O(1) CLEAN MOUNT (gen=100)',
      recoveryAction: 'Uberblock ring selects highest valid checksummed gen=100. Zero replay!',
      postCrashFile: '4 KiB · Block #17 (Merkle-verified)',
      explanation: 'The entire gen=100 tree is immutable and checksum-verified.',
    },
  },
  {
    shortLabel: '1. Write New Data',
    op: 'Write Data Block #42 ("TX_PAYLOAD") to unallocated LBA #42',
    detail: 'CoW NEVER overwrites Block #17 or any active tree block; payload lands in free space.',
    disk: {
      inode: 'Leaf #12 (v100): untouched!',
      inodeTone: 'neutral',
      bitmap: 'Free Tree (v100): untouched!',
      bitmapTone: 'neutral',
      data42: '"TX_PAYLOAD" (unreferenced)',
      data42Tone: 'ok',
      logOrRoot: 'Uberblock gen=100 → Root #10',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'O(1) ATOMIC ROLLBACK (ZERO REPLAY!)',
      recoveryAction: 'Uberblock still points to Root #10 (gen=100). Block #42 is unreachable free space.',
      postCrashFile: '4 KiB · Block #17 intact',
      explanation: 'Because gen=100 was never mutated, recovery requires zero journal replay and zero fsck.',
    },
  },
  {
    shortLabel: '2. Write CoW Spine',
    op: 'Allocate CoW Leaf #88 (Inode + csum) & CoW Root #89 (Free Tree + Merkle csum)',
    detail: 'Shadow paging writes a brand-new path from leaf to root in free space; parent pointers embed child checksums.',
    disk: {
      inode: 'Old #12 intact | Shadow #88: ext=[#17,#42]',
      inodeTone: 'ok',
      bitmap: 'Old v100 intact | Shadow #89 marks #42,#88,#89',
      bitmapTone: 'ok',
      data42: '"TX_PAYLOAD" (csum=0x9A4F)',
      data42Tone: 'ok',
      logOrRoot: 'Uberblock gen=100 (Shadow Root #89 unlinked)',
      logOrRootTone: 'warn',
    },
    crash: {
      severity: 'ok',
      verdict: 'O(1) ATOMIC ROLLBACK (SHADOW TREE DISCARDED)',
      recoveryAction: 'Uberblock still selects gen=100. Shadow blocks #42, #88, #89 remain free in v100’s free tree!',
      postCrashFile: '4 KiB · Block #17 intact (zero leaks, zero replay)',
      explanation:
        'Notice the magic of shadow paging: even with new data, new inode leaf, AND new root on disk, power loss before the Uberblock swap leaves the entire v100 tree 100% intact with zero leaked blocks!',
    },
  },
  {
    shortLabel: '3. Swap Uberblock',
    op: 'NVMe FLUSH (disk barrier) + Write Self-Checksummed Uberblock gen=101 → Root #89 + FLUSH',
    detail: 'Single atomic pointer flip! If torn mid-write, gen=101 checksum fails and ZFS falls back cleanly to intact gen=100.',
    disk: {
      inode: 'Active Leaf #88 (v101): size=8192 · [#17,#42]',
      inodeTone: 'ok',
      bitmap: 'Active Root #89: #42,#88,#89 ALLOC',
      bitmapTone: 'ok',
      data42: '"TX_PAYLOAD" (Merkle-verified!)',
      data42Tone: 'ok',
      logOrRoot: 'Uberblock gen=101 → Root #89 (csum OK ✓)',
      logOrRootTone: 'ok',
    },
    crash: {
      severity: 'ok',
      verdict: 'O(1) ATOMIC COMMIT (MERKLE-VERIFIED gen=101)',
      recoveryAction: 'Highest valid Uberblock is gen=101 → instant atomic switch to 8 KiB file (or clean gen=100 fallback if Uberblock write tore).',
      postCrashFile: '8 KiB · [#17, #42 = "TX_PAYLOAD"] (checksummed)',
      explanation:
        'Shadow paging eliminates journal double-writes and replay latency entirely. Trade-off: modifying 1 leaf rewrites all ancestor tree nodes ("wandering-tree" write amplification) and fragments random writes.',
    },
  },
];

function toneStyle(tone: 'ok' | 'warn' | 'danger' | 'neutral') {
  if (tone === 'ok') return { borderTop: '3px solid var(--ok)', color: 'var(--ok)' };
  if (tone === 'warn') return { borderTop: '3px solid var(--warn)', color: 'var(--warn)' };
  if (tone === 'danger') return { borderTop: '3px solid var(--danger)', color: 'var(--danger)' };
  return { borderTop: '3px solid var(--border-strong)', color: 'var(--text-muted)' };
}

export function CrashConsistencyLab() {
  const [mode, setMode] = useState<ConsistencyMode>('ordered');
  const [naiveOrder, setNaiveOrder] = useState<NaiveOrder>('inode-first');
  const [stepIdx, setStepIdx] = useState(0);
  const [powerCut, setPowerCut] = useState(false);

  const steps = useMemo<IoStepSpec[]>(() => {
    if (mode === 'none') return NAIVE_ORDERS[naiveOrder].steps;
    if (mode === 'writeback') return WRITEBACK_STEPS;
    if (mode === 'ordered') return ORDERED_STEPS;
    return COW_STEPS;
  }, [mode, naiveOrder]);

  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[safeIdx];

  const handleModeChange = (next: ConsistencyMode) => {
    setMode(next);
    setStepIdx(0);
    setPowerCut(false);
  };

  const handleNaiveOrderChange = (next: NaiveOrder) => {
    setNaiveOrder(next);
    setStepIdx(0);
    setPowerCut(false);
  };

  return (
    <CustomLab
      title="Crash-Consistency Power-Loss Simulator — Append Block #42 to /data/ledger.dat"
      badge={MODE_META[mode].tag}
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx === 0}
            onClick={() => {
              setStepIdx((i) => Math.max(0, i - 1));
              setPowerCut(false);
            }}
          >
            <ChevronLeft size={14} /> Prev I/O
          </button>
          <span className="slide-counter">
            Step {safeIdx} / {steps.length - 1}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={safeIdx === steps.length - 1}
            onClick={() => {
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
              setPowerCut(false);
            }}
          >
            Next I/O <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className={`step-btn ${powerCut ? 'danger-active' : ''}`}
            style={
              !powerCut
                ? {
                    borderColor: 'var(--danger-border)',
                    color: 'var(--danger)',
                    background: 'var(--danger-soft)',
                    fontWeight: 650,
                  }
                : { fontWeight: 700 }
            }
            onClick={() => setPowerCut((p) => !p)}
          >
            <Zap size={14} /> {powerCut ? 'Power Restored' : 'Cut Power Now!'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStepIdx(0);
              setPowerCut(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Mode selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="step-pills">
          {(Object.keys(MODE_META) as ConsistencyMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`step-pill ${mode === m ? 'active' : ''}`}
              onClick={() => handleModeChange(m)}
            >
              {MODE_META[m].label}
            </button>
          ))}
        </div>

        {mode === 'none' && (
          <div className="step-pills" aria-label="Disk flush ordering without journaling">
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
              Disk flush order:
            </span>
            {(Object.keys(NAIVE_ORDERS) as NaiveOrder[]).map((ord) => (
              <button
                key={ord}
                type="button"
                className={`step-pill ${naiveOrder === ord ? 'active' : ''}`}
                onClick={() => handleNaiveOrderChange(ord)}
              >
                {NAIVE_ORDERS[ord].label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* I/O Pipeline Timeline */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
          gap: '0.4rem',
        }}
      >
        {steps.map((s, idx) => {
          const isDone = idx <= safeIdx;
          const isActive = idx === safeIdx;
          return (
            <button
              key={`${mode}-${naiveOrder}-${idx}`}
              type="button"
              onClick={() => {
                setStepIdx(idx);
                setPowerCut(false);
              }}
              style={{
                textAlign: 'left',
                padding: '0.42rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                border: `1px solid ${
                  isActive
                    ? powerCut
                      ? 'var(--danger)'
                      : 'var(--accent)'
                    : isDone
                    ? 'var(--ok-border)'
                    : 'var(--border)'
                }`,
                background: isActive
                  ? powerCut
                    ? 'var(--danger-soft)'
                    : 'var(--accent-soft)'
                  : isDone
                  ? 'var(--ok-soft)'
                  : 'var(--bg-subtle)',
                opacity: isDone ? 1 : 0.55,
                cursor: 'pointer',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: isActive
                    ? powerCut
                      ? 'var(--danger)'
                      : 'var(--accent)'
                    : isDone
                    ? 'var(--ok)'
                    : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{s.shortLabel}</span>
                {isActive && powerCut && <Zap size={12} />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Current I/O description */}
      <div className="state-step-summary" style={{ fontSize: '0.83rem' }}>
        <strong>{current.op}:</strong> {current.detail}
      </div>

      {/* On-Disk Persistent State Grid */}
      <div className="lab-grid-4">
        <div className="panel-box" style={{ ...toneStyle(current.disk.inodeTone), padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
            On-Disk Inode #502
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', wordBreak: 'break-word' }}>
            {current.disk.inode}
          </div>
        </div>

        <div className="panel-box" style={{ ...toneStyle(current.disk.bitmapTone), padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
            {mode === 'cow' ? 'Free-Space Tree' : 'Block Bitmap'}
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', wordBreak: 'break-word' }}>
            {current.disk.bitmap}
          </div>
        </div>

        <div className="panel-box" style={{ ...toneStyle(current.disk.data42Tone), padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
            Data Block #42 (NAND)
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', wordBreak: 'break-word' }}>
            {current.disk.data42}
          </div>
        </div>

        <div className="panel-box" style={{ ...toneStyle(current.disk.logOrRootTone), padding: '0.65rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
            {mode === 'cow' ? 'Uberblock Ring' : 'JBD2 Journal Log'}
          </div>
          <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', wordBreak: 'break-word' }}>
            {current.disk.logOrRoot}
          </div>
        </div>
      </div>

      {/* Post-Crash Recovery Verdict Banner */}
      {powerCut ? (
        <div
          className={`lab-banner ${
            current.crash.severity === 'ok'
              ? 'lab-banner--ok'
              : current.crash.severity === 'warn'
              ? 'lab-banner--warn'
              : 'lab-banner--danger'
          }`}
          style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.4rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.88rem' }}>
              {current.crash.severity === 'ok' ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)' }} />
              ) : current.crash.severity === 'warn' ? (
                <AlertTriangle size={17} style={{ color: 'var(--warn)' }} />
              ) : (
                <ShieldAlert size={17} style={{ color: 'var(--danger)' }} />
              )}
              <span>POWER LOST AT STEP {safeIdx} → {current.crash.verdict}</span>
            </div>
            <span className="mono" style={{ fontSize: '0.75rem', opacity: 0.9 }}>
              Post-reboot file: {current.crash.postCrashFile}
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)' }}>
            <strong>Mount / Recovery:</strong> {current.crash.recoveryAction}
          </div>
          <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
            {current.crash.explanation}
          </div>
        </div>
      ) : (
        <div className="lab-banner" style={{ fontSize: '0.81rem', color: 'var(--text-muted)' }}>
          <span>
            Step through the disk writes above, then click <strong style={{ color: 'var(--danger)' }}>⚡ Cut Power Now!</strong> at any intermediate step to simulate sudden power loss and inspect mount recovery.
          </span>
        </div>
      )}
    </CustomLab>
  );
}
