import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function UnifiedPageCacheSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Unified Linux Page Cache shared coherently by read/write syscalls, mmap PTEs, and sendfile zero-copy DMA"
    >
      <defs>
        <marker id="pcArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pcArrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pcArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Process A: Buffered read/write */}
      <rect x="16" y="16" width="225" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="128" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Process A · read() / write()
      </text>
      <rect x="30" y="48" width="197" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="128" y="68" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        User Buffer (Heap)
      </text>
      <text x="128" y="84" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        CPU memcpy() ↔ Page Cache
      </text>

      {/* Process B: mmap(MAP_SHARED) */}
      <rect x="16" y="138" width="225" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="128" y="159" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Process B · mmap(MAP_SHARED)
      </text>
      <rect x="30" y="170" width="197" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="128" y="190" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf PTE → PFN 0x28A0
      </text>
      <text x="128" y="206" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Zero-copy load/store (MMU!)
      </text>

      {/* Unified Page Cache (Kernel RAM) */}
      <rect x="312" y="16" width="256" height="214" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="440" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Unified Page Cache (DRAM)
      </text>
      <text x="440" y="54" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        inode-&gt;i_mapping (XArray radix tree)
      </text>

      <rect x="328" y="68" width="224" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="440" y="88" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Folio #0 (4–64K) · PFN 0x28A0
      </text>
      <text x="440" y="104" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        ONE physical frame shared coherently!
      </text>
      <text x="440" y="119" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        UPTODATE (loaded) | DIRTY (unflushed)
      </text>

      <rect x="328" y="138" width="224" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="440" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Folio #1 · Read-ahead prefetched
      </text>

      <text x="440" y="200" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        sendfile() DMAs Folio #0 straight to NIC
      </text>
      <text x="440" y="215" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        (0 user copies — how Kafka hits line rate!)
      </text>

      {/* NVMe / Block Storage */}
      <rect x="646" y="48" width="178" height="150" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="735" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Block Layer &amp; NVMe
      </text>
      <text x="735" y="96" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Async writeback
      </text>
      <text x="735" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        (flush threads / fsync)
      </text>
      <rect x="662" y="130" width="146" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="735" y="151" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        O_DIRECT DMA Path
      </text>
      <text x="735" y="167" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Bypasses Page Cache!
      </text>

      {/* Arrows */}
      <path d="M 241 68 C 280 68, 285 90, 325 90" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pcArrowBlue)" />
      <path d="M 241 186 C 282 186, 285 104, 325 104" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pcArrowGreen)" />
      <line x1="568" y1="100" x2="643" y2="100" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#pcArrowWarn)" />
      <line x1="643" y1="116" x2="571" y2="116" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#pcArrowBlue)" />
    </svg>
  );
}

function PageCacheLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Page-cache folio state transitions from Not Present to Clean, Dirty, and Writeback across buffered read/write and mmap faults, alongside why mmap I/O failures deliver SIGBUS instead of returning errno"
    >
      <defs>
        <marker id="pclArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pclArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="pclArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pclArrowMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Top Panel: Folio State Machine */}
      <rect x="14" y="10" width="812" height="156" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Folio Lifecycle in Page Cache: Buffered read()/write() &amp; mmap() Page Faults
      </text>

      {/* State 0: Not Present */}
      <rect x="28" y="64" width="144" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.5" />
      <text x="100" y="88" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        Not in RAM
      </text>
      <text x="100" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        On NVMe / Disk only
      </text>

      {/* State 1: CLEAN */}
      <rect x="242" y="64" width="152" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="318" y="88" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        CLEAN (UPTODATE)
      </text>
      <text x="318" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Matches disk · Reclaimable
      </text>

      {/* State 2: DIRTY */}
      <rect x="464" y="64" width="148" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="538" y="88" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        DIRTY (DRAM Only)
      </text>
      <text x="538" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Modified · NOT on disk!
      </text>

      {/* State 3: WRITEBACK */}
      <rect x="668" y="64" width="144" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="740" y="88" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        WRITEBACK
      </text>
      <text x="740" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        DMA in-flight → NVMe
      </text>

      {/* Forward arrows */}
      <line x1="172" y1="84" x2="239" y2="84" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#pclArrowOk)" />
      <text x="205" y="55" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        read() miss /
      </text>
      <text x="205" y="66" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        mmap major fault
      </text>

      <line x1="394" y1="84" x2="461" y2="84" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#pclArrowWarn)" />
      <text x="427" y="55" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        write() /
      </text>
      <text x="427" y="66" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        mmap store
      </text>

      <line x1="612" y1="84" x2="665" y2="84" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#pclArrowAccent)" />
      <text x="638" y="55" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        flush / fsync /
      </text>
      <text x="638" y="66" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        msync(MS_SYNC)
      </text>

      {/* Return arrows */}
      <path d="M 740 122 C 740 152, 340 154, 340 125" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#pclArrowOk)" />
      <text x="540" y="148" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        NVMe DMA completion IRQ → clear WRITEBACK &amp; DIRTY → CLEAN ✓
      </text>

      <path d="M 285 122 C 285 148, 100 148, 100 125" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#pclArrowMuted)" />
      <text x="192" y="147" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MGLRU evict (clean only!)
      </text>

      {/* Bottom Panel: Why mmap() raises SIGBUS instead of errno */}
      <rect x="14" y="178" width="396" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="28" y="198" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Buffered Syscall Error Path: read() / write()
      </text>
      <text x="28" y="216" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        ssize_t n = read(fd, buf, 4096);
      </text>
      <text x="28" y="234" fontSize="8.8" fill="var(--text-secondary)">
        Explicit kernel call has a return register → disk failure returns
      </text>
      <text x="28" y="250" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        n == -1  and  errno = EIO  (app catches cleanly!)
      </text>

      <rect x="430" y="178" width="396" height="90" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="444" y="198" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Memory-Mapped Error Trap: Why mmap() Raises SIGBUS!
      </text>
      <text x="444" y="216" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        uint64_t val = mapped_ptr[idx];  /* plain CPU MOV */
      </text>
      <text x="444" y="234" fontSize="8.8" fill="var(--text-secondary)">
        No syscall return value exists! If NVMe returns EIO (or file was truncated),
      </text>
      <text x="444" y="250" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        page-fault handler delivers SIGBUS → instant process crash!
      </text>
    </svg>
  );
}

function XArrayFolioSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux address_space XArray radix tree mapping pgoff_t to large 64 KiB folios with upward-propagated PAGECACHE_TAG_DIRTY search marks enabling O(dirty) fsync traversal"
    >
      <defs>
        <marker id="xaArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="xaArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="xaArrowMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: XArray Radix Tree with Search Marks */}
      <rect x="14" y="10" width="528" height="244" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        inode-&gt;i_mapping-&gt;i_pages (64-Way RCU XArray Radix Tree)
      </text>
      <text x="28" y="45" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Key: pgoff_t = byte_offset / 4096   ·   Upward DIRTY marks let fsync() skip clean subtrees!
      </text>

      {/* Root Node */}
      <rect x="160" y="56" width="236" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="278" y="72" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        XArray Root Node (64 slots)
      </text>
      <text x="278" y="85" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        slot[0]: CLEAN  ·  slot[1]: TAG_DIRTY ★
      </text>

      {/* Left Subtree (Clean — Skipped!) */}
      <rect x="30" y="116" width="212" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="136" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Subtree [0 .. 63] · TAG_DIRTY = 0
      </text>
      <text x="136" y="152" textAnchor="middle" fontSize="8.4" fill="var(--ok)">
        fsync() SKIPS entire subtree in O(1) ✓
      </text>

      {/* Right Subtree (Dirty — Descend!) */}
      <rect x="278" y="116" width="248" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="402" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Subtree [64 .. 127] · TAG_DIRTY = 1 ★
      </text>
      <text x="402" y="152" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        slots [64..79] → 1 Large Folio (64 KiB)
      </text>

      {/* Large Folio Box */}
      <rect x="278" y="188" width="248" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="402" y="207" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        struct folio (Order-4 = 64 KiB)
      </text>
      <text x="402" y="222" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        16 contiguous 4 KiB frames · 1 LRU entry
      </text>
      <text x="402" y="235" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        16× less LRU &amp; writeback CPU overhead!
      </text>

      {/* Clean small folio */}
      <rect x="30" y="188" width="212" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="136" y="208" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Clean cached folios (0..63)
      </text>
      <text x="136" y="226" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Untouched by fsync() on a 100 GiB file
      </text>

      {/* Tree edges */}
      <line x1="215" y1="92" x2="155" y2="114" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#xaArrowMuted)" />
      <line x1="335" y1="92" x2="385" y2="114" stroke="var(--warn)" strokeWidth="2.1" markerEnd="url(#xaArrowWarn)" />
      <line x1="402" y1="166" x2="402" y2="185" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#xaArrowAccent)" />

      {/* Right Panel: Read-Ahead & fadvise */}
      <rect x="558" y="10" width="268" height="244" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="692" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Sequential Read-Ahead Window
      </text>
      <text x="692" y="46" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ondemand_readahead()
      </text>

      {/* Prefetch blocks */}
      <rect x="572" y="58" width="60" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="602" y="78" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Read 0</text>
      <rect x="638" y="58" width="76" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="676" y="78" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">Async 2× RA</text>
      <rect x="720" y="58" width="92" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="766" y="78" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">Max read_ahead</text>

      <text x="692" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Doubles async prefetch up to <tspan fontFamily="var(--font-mono)">read_ahead_kb</tspan>
      </text>

      <rect x="572" y="122" width="240" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="582" y="139" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Seq Scan (Kafka / Analytics):
      </text>
      <text x="582" y="154" fontSize="8.3" fill="var(--text-secondary)">
        Overlaps NVMe DMA with CPU compute —
      </text>
      <text x="582" y="167" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        POSIX_FADV_SEQUENTIAL / WILLNEED
      </text>

      <rect x="572" y="186" width="240" height="56" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="582" y="203" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Random B-Tree Trap (Read Amp!):
      </text>
      <text x="582" y="218" fontSize="8.3" fill="var(--text-secondary)">
        Fetching 128 KiB for a 4 KiB lookup wastes
      </text>
      <text x="582" y="232" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Fix: posix_fadvise(POSIX_FADV_RANDOM)
      </text>
    </svg>
  );
}

function DirtyWritebackGaugeSvg() {
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dirtyable memory gauge showing normal async buffering up to dirty_background_ratio 10 percent, background kworker flusher wakeup between 10 and 20 percent, and synchronous balance_dirty_pages writer stalls at dirty_ratio 20 percent"
    >
      {/* Top Header */}
      <rect x="14" y="10" width="812" height="148" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Dirty-Page Writeback Thresholds (% of Dirtyable RAM = Free + Reclaimable Cache, NOT Raw Physical RAM)
      </text>

      {/* Gauge Track */}
      <rect x="28" y="48" width="232" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="144" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        0% → 10% · Fast Buffering
      </text>
      <text x="144" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        write() returns ~1 µs · age flush 30s
      </text>

      <rect x="266" y="48" width="248" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="390" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        10% → 20% · Async Flush Active
      </text>
      <text x="390" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        kworker/flush drains NVMe · app runs
      </text>

      <rect x="520" y="48" width="292" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="666" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ≥ 20% · SYNC WRITER STALL CLIFF!
      </text>
      <text x="666" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        balance_dirty_pages() sleeps writers!
      </text>

      {/* Threshold ticks */}
      <line x1="263" y1="94" x2="263" y2="112" stroke="var(--accent)" strokeWidth="2" />
      <text x="263" y="125" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        dirty_background_ratio (10%)
      </text>
      <text x="263" y="139" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        or dirty_background_bytes
      </text>

      <line x1="517" y1="94" x2="517" y2="112" stroke="var(--danger)" strokeWidth="2" />
      <text x="517" y="125" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        dirty_ratio (20%)
      </text>
      <text x="517" y="139" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        or dirty_bytes (hard cap)
      </text>

      <text x="115" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        expire: 30s · sweep: 5s
      </text>

      {/* Bottom Comparison: Default Ratio Cliff vs Production Fixed-Byte Tuning */}
      <rect x="14" y="170" width="396" height="76" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="190" fontSize="10" fontWeight="700" fill="var(--danger)">
        Production Cliff on a 512 GiB Server (Default Ratios)
      </text>
      <text x="28" y="208" fontSize="8.8" fill="var(--text)">
        20% of ~500 GiB dirtyable RAM = <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">~100 GiB dirty buffer</tspan>
      </text>
      <text x="28" y="226" fontSize="8.6" fill="var(--text-secondary)">
        When hit (or on fsync), draining 100 GiB freezes tail latency for seconds!
      </text>

      <rect x="430" y="170" width="396" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="444" y="190" fontSize="10" fontWeight="700" fill="var(--ok)">
        Staff SRE Fix: Fixed-Byte Sysctl Overrides
      </text>
      <text x="444" y="208" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        vm.dirty_background_bytes = 67108864 (64–256 MiB)
      </text>
      <text x="444" y="226" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        vm.dirty_bytes            = 536870912 (512 MiB–1 GiB)
      </text>
    </svg>
  );
}

export const pageCacheAndWritebackTopic: Topic = {
  id: 'page-cache-and-writeback',
  number: '6.2',
  title: 'Page Cache, mmap() & Writeback',
  summary:
    'The unified page cache, buffered I/O vs. mmap() vs. O_DIRECT for databases and logs (PostgreSQL, RocksDB, Kafka), struct address_space XArray of folios, read-ahead & page-cache warming, dirty throttling, and PostgreSQL 2018 fsyncgate (errseq_t).',
  status: 'ready',
  sections: [
    {
      id: 'unified-page-cache-and-io-modes',
      number: '6.2.1',
      title: 'Unified Page Cache: Buffered I/O vs. mmap() vs. O_DIRECT',
      depth: 'concept',
      summary:
        'Why Linux unifies file caching and virtual memory page frames, and how production engines (PostgreSQL, Kafka, RocksDB, InnoDB) choose between buffered I/O, mmap(), and O_DIRECT.',
      prerequisites: ['Chapter 4 (Virtual Memory, PTEs & Page Reclaim)', 'Section 6.1.1 (VFS inode & i_mapping)'],
      terms: ['unified page cache', 'mmap', 'O_DIRECT', 'double buffering', 'sendfile', 'page-cache warming', 'posix_fadvise'],
      slides: [
        {
          id: 'unified-page-cache-architecture',
          title: 'The Unified Page Cache: One Physical Frame for read(), write() & mmap()',
          subtitle: 'Every idle GiB of physical DRAM in Linux is automatically recruited to cache file blocks — and mapped directly by mmap() with zero duplication.',
          tag: 'Core Architecture',
          takeaway: 'Because write() and mmap(MAP_SHARED) reference the exact same physical folio in inode->i_mapping, file I/O and virtual memory are strictly coherent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <UnifiedPageCacheSvg />
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>Quick Kernel Glossary:</strong>{' '}
                <strong><code>struct folio</code></strong> = a power-of-two group of 1+ contiguous 4 KiB physical page frames managed as one cache/LRU unit (replacing raw per-4K <code>struct page</code> in Linux 5.16+) ·{' '}
                <strong><code>XArray</code></strong> = lockless-read radix tree indexing <code>file page# → folio</code> (unpacked in 6.2.2) ·{' '}
                <strong><code>O_DIRECT</code></strong> = <code>open()</code> flag bypassing the page cache for direct user-buffer ↔ NVMe DMA (compared in two slides).
              </div>
            </div>
          ),
          terms: ['unified page cache', 'struct folio', 'XArray', 'i_mapping', 'MAP_SHARED', 'sendfile', 'zero-copy'],
          notes: (
            <>
              <p>
                Early Unix systems maintained two separate caches: a fixed-size <em>buffer cache</em> for{' '}
                <code>read()</code>/<code>write()</code> and a separate virtual-memory cache for{' '}
                <code>mmap()</code>. That design wasted RAM on duplicate copies and caused notorious incoherency
                bugs whenever one process used <code>write()</code> while another read via <code>mmap()</code>.
              </p>
              <p>
                Modern Linux (since 2.4) uses a <strong>Unified Page Cache</strong>: every cached file block is
                stored as a physical frame (tracked since Linux 5.16 as a <strong><code>struct folio</code></strong> —
                1 or more contiguous 4 KiB pages managed as a single unit) indexed inside <code>inode-&gt;i_mapping</code>{' '}
                (an RCU radix tree called an <strong>XArray</strong>). Each folio tracks state flags such as{' '}
                <code>UPTODATE</code> (valid bytes loaded from disk) and <code>DIRTY</code> (modified in DRAM, not yet
                flushed to disk). When Process B calls <code>mmap(MAP_SHARED)</code>, the kernel installs a leaf PTE in
                Process B’s page table pointing directly to that exact physical frame (<code>PFN 0x28A0</code>). A{' '}
                <code>write()</code> from Process A mutates <code>PFN 0x28A0</code> and becomes <em>immediately</em>{' '}
                visible to Process B’s CPU loads — zero copies, zero stale views.
              </p>
              <Callout kind="production" title="Apache Kafka & Page-Cache Warming in Production">
                <ul>
                  <li>
                    <strong>Why Kafka runs in the OS page cache, not JVM heap:</strong> Kafka appends messages to
                    sequential log segments via ordinary buffered <code>write()</code> and serves consumers via{' '}
                    <code>sendfile()</code>, which DMAs bytes straight from the page cache folio to the NIC without
                    ever touching user space or triggering multi-second JVM GC pauses!
                  </li>
                  <li>
                    <strong>Page-cache warming on failover:</strong> When a database or Kafka replica restarts or
                    fails over to a cold node, its working set is not yet in RAM — causing a severe p99 latency spike
                    from synchronous disk reads. SREs pre-warm hot files using{' '}
                    <code>posix_fadvise(fd, 0, len, POSIX_FADV_WILLNEED)</code> (or tools like <code>vmtouch</code>{' '}
                    and PostgreSQL’s <code>pg_prewarm</code>) before routing live traffic to the node.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'page-cache-mmap-lifecycle',
          title: 'Page-Cache Lifecycle: Buffered read()/write(), mmap() Faults & SIGBUS',
          subtitle: 'Trace how a file folio transitions across Not-in-RAM → CLEAN → DIRTY → WRITEBACK — and why mmap() I/O failures crash your process with SIGBUS.',
          tag: 'Lifecycle Mechanics',
          takeaway: 'Buffered write() dirties a DRAM folio and returns in microseconds; mmap() turns file I/O into plain CPU loads/stores, so disk errors have no errno channel and raise SIGBUS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PageCacheLifecycleSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.8rem',
                  borderLeft: '3px solid var(--accent)',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Reclaim Reminder:</strong>{' '}
                <strong>MGLRU</strong> (Multi-Generational Least Recently Used page reclaim, Ch. 4) can evict{' '}
                <code>CLEAN</code> folios immediately under RAM pressure, whereas <code>DIRTY</code> folios must be
                written back to storage first.
              </div>
            </div>
          ),
          terms: ['clean folio', 'dirty folio', 'writeback', 'major page fault', 'msync', 'SIGBUS', 'EIO'],
          notes: (
            <>
              <p>
                Before comparing database I/O engines, trace the exact lifecycle of a 4 KiB file block through DRAM:
              </p>
              <ol>
                <li>
                  <strong>Buffered <code>read()</code> miss or <code>mmap()</code> major page fault:</strong> The folio is
                  not yet in <code>inode-&gt;i_mapping</code>. The kernel allocates a free physical frame, submits a block
                  read to NVMe, puts the thread to sleep until DMA completes, marks the folio <strong><code>CLEAN (UPTODATE)</code></strong>,
                  and either <code>memcpy</code>s bytes to the caller’s buffer (<code>read()</code>) or wires a PTE to
                  that frame (<code>mmap()</code>).
                </li>
                <li>
                  <strong>Buffered <code>write()</code> or <code>mmap()</code> store:</strong> Copies new bytes into the
                  folio and marks it <strong><code>DIRTY</code></strong> (for <code>mmap</code>, a write-protection fault
                  triggers <code>page_mkwrite()</code>). The write returns in ~1 µs — <strong>nothing has hit disk yet!</strong>
                </li>
                <li>
                  <strong>Flush (<code>fsync()</code>, <code>msync(MS_SYNC)</code>, or background flusher):</strong>{' '}
                  Transitions the folio to <strong><code>WRITEBACK</code></strong> and DMAs it to NVMe. Once the drive
                  completes the write, the folio returns to <strong><code>CLEAN</code></strong> and becomes eligible for
                  MGLRU eviction under memory pressure.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why mmap() I/O Errors Deliver Fatal SIGBUS Instead of errno">
                A <code>read()</code> syscall has a return register to hand back <code>-1</code> with{' '}
                <code>errno = EIO</code>. An <code>mmap()</code> read is just an ordinary CPU <code>MOV</code> load
                instruction: if the backing SSD fails with <code>EIO</code> (or another process shrinks the file with{' '}
                <code>ftruncate()</code> beneath your mapping), the kernel page-fault handler has no return value to
                deliver an error code — so it sends a synchronous <strong><code>SIGBUS</code></strong> signal! Catching{' '}
                <code>SIGBUS</code> safely in multi-threaded C/C++/Rust/Java programs requires fragile{' '}
                <code>sigsetjmp</code>/<code>siglongjmp</code> tricks, which is a major reason database engines avoid
                writable <code>mmap()</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'buffered-vs-mmap-vs-odirect',
          title: 'Buffered I/O vs. mmap() vs. O_DIRECT: The Database Trade-Off',
          subtitle: 'Why PostgreSQL embraces the OS page cache while InnoDB and RocksDB bypass it with O_DIRECT — and why writable mmap() is a trap.',
          tag: 'Systems Trade-Off',
          fragments: 2,
          takeaway: 'Use buffered I/O for sequential/shared workloads (Kafka, PostgreSQL), O_DIRECT for custom DB buffer pools (RocksDB, InnoDB), and avoid mmap() for writable DBs.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Buffered I/O (read / write)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text)' }}>
                    <strong>Used by:</strong> PostgreSQL, Apache Kafka, general POSIX apps.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Free kernel read-ahead, write coalescing &amp; <strong>MGLRU</strong> (Multi-Generational Least Recently Used reclaim, Ch. 4) eviction.</li>
                    <li><strong>Double-buffering cost:</strong> PostgreSQL keeps ~25% RAM in <code>shared_buffers</code> + ~75% in OS page cache (same page can sit in both + extra <code>memcpy</code>).</li>
                    <li>Unpredictable writeback bursts unless tuned.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Memory-Mapped I/O (mmap)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text)' }}>
                    <strong>Used by:</strong> LMDB, Lucene (read-mostly), shared binaries.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Zero-copy CPU load/store access; great for read-only / tiny random reads.</li>
                    <li><strong>Writable DB trap (CIDR 2022):</strong> Kernel can flush dirty pages <em>before</em> the DB’s Write-Ahead Log (WAL, Sec. 6.3.2) hits disk, I/O errors deliver fatal <code>SIGBUS</code>, and evictions trigger multi-core TLB shootdowns!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Direct I/O (O_DIRECT)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text)' }}>
                    <strong>Used by:</strong> RocksDB, MySQL InnoDB, ScyllaDB, DuckDB.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>DMA transfers straight between user-aligned buffers and NVMe — <strong>zero double buffering</strong>.</li>
                    <li>DB owns eviction (scan-resistant policies like TinyLFU / 2Q) and strict WAL-before-data write ordering.</li>
                    <li>Requires 512 B / 4 KiB alignment and disables kernel read-ahead (DB must prefetch itself).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['O_DIRECT', 'double buffering', 'PostgreSQL shared_buffers', 'RocksDB', 'SIGBUS', 'WAL ordering', 'TLB shootdown'],
          notes: (
            <>
              <p>
                Storage-engine architects face a classic ownership question: <em>who should manage DRAM caching — the
                kernel or the database?</em>
              </p>
              <ul>
                <li>
                  <strong>PostgreSQL’s hybrid model:</strong> PostgreSQL historically relies on buffered I/O plus a
                  modest <code>shared_buffers</code> pool (~25% of RAM). This simplifies the engine and exploits
                  Linux’s mature sequential read-ahead, at the cost of double-buffering (a hot 8 KiB page exists in
                  both <code>shared_buffers</code> and the OS page cache) and kernel-user copies. (PostgreSQL 18+
                  is incrementally adding async/direct I/O infrastructure to close this gap.)
                </li>
                <li>
                  <strong>RocksDB &amp; InnoDB with <code>O_DIRECT</code>:</strong> Log-Structured Merge-trees
                  (<strong>LSM-trees</strong> like RocksDB) run large background compactions that sequentially read and
                  write gigabytes of immutable sorted files (<strong>SSTables</strong> — Sorted String Tables). Without{' '}
                  <code>O_DIRECT</code>, compaction floods the OS page cache and evicts hot point-lookup blocks! Using{' '}
                  <code>O_DIRECT</code> isolates compaction I/O and lets RocksDB’s user-space block cache enforce exact
                  memory budgets with scan-resistant eviction algorithms (such as <strong>TinyLFU</strong> or{' '}
                  <strong>2Q</strong>).
                </li>
                <li>
                  <strong>Why writable <code>mmap()</code> fails for ACID databases:</strong> As Crotty, Leis &amp;
                  Pavlo demonstrated in CIDR 2022, the OS kernel is completely unaware of database transaction
                  boundaries. Under standard database recovery (the <strong>ARIES Write-Ahead Logging</strong> protocol,
                  whose WAL mechanics we build in Section 6.3.2), redo/undo log records MUST reach disk before any
                  modified data page. If the kernel asynchronously flushes a dirty <code>mmap()</code> page before the
                  WAL hits disk, a crash leaves uncommitted partial transactions permanently baked into the data file!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Are You Sure You Want to Use MMAP in Your Database Management System?',
              authors: 'Andrew Crotty, Viktor Leis & Andrew Pavlo',
              venue: 'CIDR',
              year: 2022,
              note: 'Demonstrates transactional safety bugs, SIGBUS handling flaws, and TLB shootdown cliffs in mmap-backed DBMSs.',
            },
          ],
        },
      ],
    },
    {
      id: 'address-space-writeback-errseq',
      number: '6.2.2',
      title: 'address_space XArray of Folios, Dirty Writeback & errseq_t ("fsyncgate")',
      depth: 'internals',
      summary:
        'Inside inode->i_mapping: XArray lookup of large folios, ondemand sequential read-ahead, dirty-ratio throttling stalls, and how a silent Linux writeback error bug caused PostgreSQL 2018 fsyncgate.',
      prerequisites: ['Section 6.2.1 (Unified Page Cache)', 'Chapter 4 (MGLRU & Page Reclaim)'],
      terms: ['struct address_space', 'XArray', 'struct folio', 'read-ahead', 'dirty_background_ratio', 'dirty_ratio', 'balance_dirty_pages', 'errseq_t', 'fsyncgate'],
      slides: [
        {
          id: 'xarray-folios-readahead-writeback',
          title: 'Inside address_space: XArray Radix Search Marks, Large Folios & Read-Ahead',
          subtitle: 'How Linux maps file page indices (pgoff_t) to multi-page folios, finds dirty blocks in O(dirty) via upward radix tags, and prefetches sequential scans.',
          tag: 'Kernel Internals',
          takeaway: 'Upward-propagated XArray dirty marks let fsync() skip clean subtrees in O(1), while large folios slash LRU/writeback CPU overhead by up to 16×.',
          visual: <XArrayFolioSvg />,
          terms: ['XArray', 'pgoff_t', 'struct folio', 'PAGECACHE_TAG_DIRTY', 'ondemand_readahead', 'POSIX_FADV_RANDOM'],
          notes: (
            <>
              <p>
                Every cached file’s <code>inode-&gt;i_mapping</code> (<code>struct address_space</code>) indexes cached
                DRAM frames inside an <strong>XArray</strong> — a 64-way lockless-read RCU radix tree keyed by{' '}
                <strong><code>pgoff_t</code></strong> (the file’s 4 KiB page index, i.e., <code>byte_offset / 4096</code>).
              </p>
              <ul>
                <li>
                  <strong>Upward-propagated search marks (<code>PAGECACHE_TAG_DIRTY</code> / <code>WRITEBACK</code>):</strong>{' '}
                  Whenever a leaf folio becomes dirty, the XArray sets a 1-bit mark in that slot and propagates the mark
                  upward to every ancestor node to the root. When <code>fsync()</code> runs on a 100 GiB file with only
                  3 dirty pages, the kernel skips every unmarked clean subtree completely — finding all dirty folios in{' '}
                  <strong>O(dirty)</strong> instead of scanning 26 million entries!
                </li>
                <li>
                  <strong>Large Folios (Linux 5.16+, Matthew Wilcox):</strong> Replacing raw 4 KiB{' '}
                  <code>struct page</code> arrays with multi-page <strong><code>struct folio</code></strong> objects
                  (e.g., 64 KiB or 2 MiB of contiguous frames) means 16× fewer LRU list nodes, fewer XArray walks, and
                  bigger contiguous writeback I/Os on fast NVMe drives.
                </li>
              </ul>
              <Callout kind="production" title="Read-Ahead Tuning: Sequential Scans vs. Random Point Lookups">
                Linux’s <code>ondemand_readahead()</code> detects sequential reads and exponentially ramps an async
                prefetch window up to <code>/sys/block/&lt;dev&gt;/queue/read_ahead_kb</code> (often 128 KiB–4 MiB),
                overlapping NVMe DMA with CPU work. For random 4 KiB database index lookups, however, aggressive
                read-ahead causes <strong>read amplification</strong> (fetching 128 KiB to use 4 KiB and evicting hot
                pages). Lowering <code>read_ahead_kb</code> or calling{' '}
                <code>posix_fadvise(fd, 0, 0, POSIX_FADV_RANDOM)</code> eliminates this waste.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Clarifying Memory Management with Page Folios',
              authors: 'Jonathan Corbet (covering Matthew Wilcox)',
              venue: 'LWN.net',
              year: 2021,
            },
          ],
        },
        {
          id: 'dirty-writeback-throttling-cliffs',
          title: 'Dirty Page Writeback & Throttling Cliffs (dirty_background_bytes vs. dirty_bytes)',
          subtitle: 'How Linux wakes async flush threads before dirty RAM grows unbounded — and why default ratios trigger multi-second freezes on 512 GiB servers.',
          tag: 'Writeback Tuning',
          takeaway: 'vm.dirty_ratio is a fraction of dirtyable memory (free + reclaimable cache); on large-RAM hosts, override percentage ratios with fixed dirty_background_bytes and dirty_bytes.',
          visual: <DirtyWritebackGaugeSvg />,
          terms: ['dirty_background_ratio', 'dirty_ratio', 'dirty_background_bytes', 'dirty_bytes', 'balance_dirty_pages', 'dirty_expire_centisecs'],
          notes: (
            <>
              <p>
                Because buffered <code>write()</code> returns as soon as bytes land in DRAM, a fast writer can dirty memory
                far faster than NVMe or cloud EBS can drain it. Linux governs dirty page accumulation using four sysctl
                knobs (all ratios are percentages of <strong>dirtyable memory</strong> — roughly free RAM plus
                reclaimable clean page cache, <em>excluding</em> pinned memory, kernel slab, and unswappable anonymous
                heap):
              </p>
              <ul>
                <li>
                  <strong><code>dirty_writeback_centisecs</code> (default <code>500</code> = 5 s) &amp; <code>dirty_expire_centisecs</code> (default <code>3000</code> = 30 s):</strong>{' '}
                  Periodic background flusher sweeps write out any folio that has stayed dirty for &gt;30 seconds.
                </li>
                <li>
                  <strong><code>dirty_background_ratio</code> (default <code>10%</code>) / <code>dirty_background_bytes</code>:</strong>{' '}
                  When dirty pages cross this low watermark, kernel <code>kworker/flush</code> threads wake up
                  asynchronously to start streaming dirty folios to storage while application writers keep running.
                </li>
                <li>
                  <strong><code>dirty_ratio</code> (default <code>20%</code>) / <code>dirty_bytes</code>:</strong>{' '}
                  Hard upper ceiling. Any thread calling <code>write()</code> above this limit is forcibly put to sleep
                  inside <strong><code>balance_dirty_pages()</code></strong> (synchronous writer throttling) until
                  storage catches up!
                </li>
              </ul>
              <Callout kind="production" title="Why Production Servers Replace Ratios with Fixed Bytes">
                On a 512 GiB database host, <code>dirty_ratio=20%</code> permits ~100 GiB of dirty pages to pile up
                before throttling — causing catastrophic multi-second latency freezes when a checkpoint or{' '}
                <code>fsync()</code> suddenly dumps 100 GiB onto NVMe. Setting{' '}
                <code>vm.dirty_background_bytes=67108864</code> (64–256 MiB) and{' '}
                <code>vm.dirty_bytes=536870912</code> (512 MiB–1 GiB) keeps writeback smooth and predictable.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Documentation/admin-guide/sysctl/vm.rst (Dirty Writeback Parameters)',
              authors: 'Linux Kernel Developers',
              note: 'Exact semantics of dirty_background_ratio, dirty_ratio, dirty_background_bytes, and dirty_bytes.',
            },
          ],
        },
        {
          id: 'errseq-fsyncgate',
          title: 'PostgreSQL 2018 "fsyncgate" & Linux errseq_t Writeback Error Reporting',
          subtitle: 'Step through how an OS page-cache error-handling mismatch caused silent, undetectable database corruption on transient disk failures.',
          tag: 'Production Postmortem',
          takeaway: 'After a writeback EIO, Linux discards the dirty bit on failed pages — retrying fsync() returns 0 (SUCCESS) over permanently lost data!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.78rem',
                  borderLeft: '3px solid var(--accent)',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Durability Bridge (§6.4.1 previews disk barriers):</strong> Buffered{' '}
                <code>write()</code> stops in DRAM; <code>fsync(fd)</code> flushes dirty folios to disk (full NVMe
                FUA/volatile-cache contracts follow in §6.4.1) and returns <code>0</code> or <code>-1 (EIO)</code>.{' '}
                <strong style={{ color: 'var(--text)' }}>WAL Reminder:</strong> A <strong>WAL</strong> (Write-Ahead Log,
                §6.3.2) is an append-only transaction log flushed before data pages so crashes replay cleanly.
              </div>
              <StateTrace
                title="PostgreSQL 2018 fsyncgate & Linux errseq_t Semantics"
                columns={['Kernel / DB State', 'Value', 'Transition']}
                steps={[
                  {
                    label: '1. Buffered write()',
                    summary: 'Worker writes to page cache; syscall returns 0 immediately while data sits dirty in RAM.',
                    state: {
                      'Folio #10': 'DIRTY (in DRAM)',
                      'mapping->wb_err': 'err=0, seq=0, SEEN=0',
                      'f_sb_err (FD)': 'err=0, seq=0',
                      'On-Disk Data': 'Stale',
                    },
                  },
                  {
                    label: '2. Writeback EIO',
                    status: 'fault',
                    summary: 'Transient SAN/NVMe fault fails writeback. Linux logs EIO in wb_err and CLEARS PG_dirty.',
                    state: {
                      'Folio #10': 'CLEAN (!) — dirty bit cleared',
                      'mapping->wb_err': 'err=EIO, seq=1, SEEN=0',
                      'f_sb_err (FD)': 'err=0, seq=0 (behind)',
                      'On-Disk Data': 'Stale (TX LOST)',
                    },
                  },
                  {
                    label: '3. 1st fsync() → EIO',
                    status: 'fault',
                    summary: 'fsync() sees seq mismatch, returns -EIO, sets SEEN=1, and advances f_sb_err to seq=1.',
                    state: {
                      'Folio #10': 'CLEAN (unwritten on disk)',
                      'mapping->wb_err': 'err=EIO, seq=1, SEEN=1',
                      'f_sb_err (FD)': 'err=EIO, seq=1 (caught up)',
                      'On-Disk Data': 'Stale (TX LOST)',
                    },
                  },
                  {
                    label: '4. Retry fsync() → 0 (!)',
                    status: 'fault',
                    summary: 'THE TRAP: Retrying fsync() sees 0 dirty pages and f_sb_err == wb_err, returning 0 (SUCCESS)!',
                    state: {
                      'Folio #10': 'CLEAN (will be evicted)',
                      'mapping->wb_err': 'err=EIO, seq=1, SEEN=1',
                      'f_sb_err (FD)': 'seq=1 → returns 0!',
                      'On-Disk Data': 'SILENT CORRUPTION',
                    },
                  },
                  {
                    label: '5. Post-2018 Fix: PANIC',
                    status: 'ok',
                    summary: 'PostgreSQL 11+ (data_sync_retry=off) panics on any fsync EIO to replay intact WAL.',
                    state: {
                      'Folio #10': 'Process halted',
                      'mapping->wb_err': 'Never retried on same FD',
                      'f_sb_err (FD)': 'PANIC → Crash Recovery',
                      'On-Disk Data': 'Recovered from WAL ✓',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['errseq_t', 'fsyncgate', 'AS_EIO', 'wb_err', 'f_sb_err', 'PG_dirty', 'PostgreSQL', 'data_sync_retry'],
          notes: (
            <>
              <p>
                In 2018, PostgreSQL developers Craig Ringer and Thomas Munro uncovered a shocking contract mismatch
                between Linux’s page cache and POSIX databases — dubbed <strong>"fsyncgate"</strong>:
              </p>
              <ol>
                <li>
                  <strong>Pre-Linux 4.13 (legacy single <code>AS_EIO</code> error bit):</strong> The kernel stored only a
                  single error flag per <code>address_space</code>. Whichever process called <code>fsync()</code> first
                  cleared the bit for <em>every</em> other open FD — meaning a background utility calling{' '}
                  <code>fsync()</code> could silently steal PostgreSQL’s <code>EIO</code>!
                </li>
                <li>
                  <strong>Linux 4.13+ (<code>errseq_t</code> by Jeff Layton):</strong> Replaced <code>AS_EIO</code>{' '}
                  with a 32-bit <code>errseq_t</code> (12-bit errno + 19-bit monotonic sequence counter + 1{' '}
                  <code>SEEN</code> bit) in <code>mapping-&gt;wb_err</code>, paired with a per-FD cursor{' '}
                  <code>file-&gt;f_sb_err</code>. Now <em>every</em> open FD that was open when the error happened
                  receives <code>EIO</code> once.
                </li>
                <li>
                  <strong>Why PostgreSQL STILL lost data even WITH <code>errseq_t</code>:</strong> Two fatal reasons:
                  (a) If PostgreSQL’s checkpointer closed and reopened a segment FD <em>after</em> background writeback
                  failed (common with FD pool limits!), the new FD sampled <code>f_sb_err = wb_err</code> at{' '}
                  <code>open()</code> time and <strong>never saw the prior error</strong>! (b) On writeback failure,
                  Linux clears the page’s dirty flag (<code>PG_dirty</code>) — otherwise an unplugged USB or disconnected
                  Storage Area Network (SAN) drive would pin dirty RAM forever until OOM. Therefore, retrying{' '}
                  <code>fsync()</code> finds zero dirty pages and returns <code>0</code> — fooling PostgreSQL into
                  believing the checkpoint succeeded and deleting the WAL!
                </li>
              </ol>
              <Callout kind="invariant" title="Universal Distributed-Systems Durability Rule">
                On Linux, <strong><code>fsync()</code> failure is NOT idempotently retryable</strong> for buffered I/O.
                Production storage engines (PostgreSQL, RocksDB, etcd/Raft) halt/PANIC on <code>fsync()</code>{' '}
                <code>EIO</code> and recover from a durable Write-Ahead Log or peer replica rather than retrying.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL’s fsync() Surprise',
              authors: 'Jonathan Corbet (covering Craig Ringer & Thomas Munro)',
              venue: 'LWN.net',
              year: 2018,
              note: 'Detailed account of how Linux page-cache error clearing interacted with PostgreSQL checkpoints.',
            },
            {
              label: 'Improved Writeback Error Handling (errseq_t, Linux 4.13)',
              authors: 'Jeff Layton',
              venue: 'LWN.net / Linux Documentation/core-api/errseq.rst',
              year: 2017,
            },
          ],
        },
        {
          id: 'page-cache-internals-check',
          title: 'Retrieval Check: The Buffered fsync() Retry Trap',
          subtitle: 'Apply your understanding of Linux writeback semantics and errseq_t.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A storage engine uses buffered write() followed by periodic fsync(). A transient storage-fabric glitch causes background writeback of a dirty folio to fail with EIO. The engine catches EIO from fsync(), waits 5 seconds for the SAN to reconnect, and retries fsync() on the same FD — which returns 0 (success)."
              prompt="Why is the data file STILL silently corrupted on disk even though the retried fsync() returned 0?"
              options={[
                {
                  id: 'a',
                  label: 'Linux cleared the folio’s dirty flag on the failed writeback AND marked errseq_t as already reported to that FD, so the second fsync() saw nothing dirty and no new error',
                  detail: 'The unwritten page was silently dropped from the dirty set to avoid pinning RAM indefinitely',
                },
                {
                  id: 'b',
                  label: 'fsync() only flushes metadata and never flushes file data blocks on Linux',
                  detail: 'Only fdatasync() writes data blocks to storage',
                },
                {
                  id: 'c',
                  label: 'Linux automatically redirected the failed write into swap space and returned 0',
                  detail: 'File-backed pages are moved to the swap partition on EIO',
                },
                {
                  id: 'd',
                  label: 'errseq_t only tracks ENOSPC errors and ignores hardware EIO failures',
                  detail: 'Hardware errors bypass the page-cache error cursor',
                },
              ]}
              correctId="a"
              explanation="When writeback fails with EIO, Linux clears PG_dirty on the failed folio (preventing broken storage from permanently pinning unreclaimable dirty RAM) and advances mapping->wb_err. The first fsync() consumes that error into file->f_sb_err and returns EIO. Retrying fsync() sees zero dirty folios and no newer errseq_t sequence number, returning 0 while the disk still holds stale pre-write bytes!"
            />
          ),
          terms: ['fsyncgate', 'errseq_t', 'PG_dirty', 'EIO', 'silent data corruption'],
          notes: (
            <p>
              This exact failure mode motivated PostgreSQL’s <code>data_sync_retry = off</code> default (introduced in
              PostgreSQL 11/12) and reinforces why mission-critical databases either PANIC on buffered{' '}
              <code>fsync()</code> failure or use <code>O_DIRECT</code> with explicit user-space retry buffers.
            </p>
          ),
        },
      ],
    },
  ],
};
