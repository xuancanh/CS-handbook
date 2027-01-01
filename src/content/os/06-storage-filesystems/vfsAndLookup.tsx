import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, SequenceDiagram, StateTrace } from '@/primitives';

function LinuxStorageStackSvg() {
  const layers = [
    {
      y: 12,
      h: 36,
      tone: 'text',
      fill: 'var(--bg-elevated)',
      stroke: 'var(--border-strong)',
      title: 'User Space · POSIX Syscalls',
      detail: 'open("/data/app.log") · read() · write() · fsync() (flush to disk)',
    },
    {
      y: 56,
      h: 38,
      tone: 'ok',
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
      title: '1. VFS — Virtual File System (6.1)',
      detail: 'Path lookup (dcache), file metadata (icache), mounts & OverlayFS',
    },
    {
      y: 102,
      h: 38,
      tone: 'accent',
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      title: '2. Unified Page Cache (6.2)',
      detail: 'DRAM cache of file blocks shared by read(), write(), mmap() & sendfile()',
    },
    {
      y: 148,
      h: 38,
      tone: 'purple',
      fill: 'var(--purple-soft)',
      stroke: 'var(--purple)',
      title: '3. Filesystem — ext4 / XFS / ZFS / F2FS (6.3)',
      detail: 'Maps file byte offsets → disk LBAs · WAL & CoW crash recovery',
    },
    {
      y: 194,
      h: 38,
      tone: 'warn',
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
      title: '4. Block Layer — blk-mq / Block Multi-Queue (6.5)',
      detail: 'Per-CPU queues, request merging, I/O schedulers & cgroup v2 QoS',
    },
    {
      y: 240,
      h: 38,
      tone: 'teal',
      fill: 'var(--teal-soft)',
      stroke: 'var(--teal)',
      title: '5. Storage Media (6.3.1 & 6.4)',
      detail: 'PCIe NVMe SSD / HDD · Flat array of 512 B / 4 KiB LBAs + volatile cache',
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 840 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Vertical Linux storage stack from User Space POSIX syscalls through VFS, Unified Page Cache, Filesystem, blk-mq Block Layer, down to NVMe and HDD hardware, alongside a cold-cache open and read I/O walkthrough"
    >
      <defs>
        <marker id="stackArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: 6-Layer Vertical Storage Stack */}
      {layers.map((layer, idx) => (
        <g key={layer.title}>
          <rect
            x="14"
            y={layer.y}
            width="512"
            height={layer.h}
            rx="7"
            fill={layer.fill}
            stroke={layer.stroke}
            strokeWidth="1.4"
          />
          <text
            x="28"
            y={layer.y + 15}
            fontSize="10.4"
            fontWeight="700"
            fill={layer.tone === 'text' ? 'var(--text)' : `var(--${layer.tone})`}
          >
            {layer.title}
          </text>
          <text x="28" y={layer.y + 29} fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {layer.detail}
          </text>
          {idx < layers.length - 1 && (
            <line
              x1="270"
              y1={layer.y + layer.h}
              x2="270"
              y2={layers[idx + 1].y - 1}
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              markerEnd="url(#stackArrow)"
            />
          )}
        </g>
      ))}

      {/* Right: Cold-Cache open("/data/app.log") + read() I/O Count */}
      <rect x="544" y="12" width="282" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="685" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Why Caches Exist: Cold open() + read()
      </text>
      <text x="558" y="51" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Read &quot;/&quot; inode + &quot;/&quot; dir block (2 I/Os)
      </text>
      <text x="558" y="69" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Read &quot;/data&quot; inode + dir block (2 I/Os)
      </text>
      <text x="558" y="87" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Read &quot;app.log&quot; inode + data blk (2 I/Os)
      </text>
      <line x1="558" y1="100" x2="812" y2="100" stroke="var(--border)" />
      <rect x="558" y="109" width="254" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="685" y="128" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Cold Cache: 6+ Disk I/Os (~30 ms HDD)
      </text>
      <rect x="558" y="146" width="254" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="685" y="165" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Hot dcache + Page Cache: 0 I/Os (~200 ns!)
      </text>

      {/* Bottom Right: Key Vocabulary Primer */}
      <rect x="544" y="196" width="282" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="558" y="214" fontSize="9.8" fontWeight="700" fill="var(--text)">
        3 Terms Used Across Chapter 6
      </text>
      <text x="558" y="232" fontSize="8.8" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">LBA:</tspan> Logical Block Address (flat 4 KiB sector #)
      </text>
      <text x="558" y="249" fontSize="8.8" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Extent:</tspan> Contiguous run of disk LBAs (Sec. 6.3.1)
      </text>
      <text x="558" y="266" fontSize="8.8" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">fsync():</tspan> Forces cached writes to non-volatile disk
      </text>
    </svg>
  );
}

function FileInodeDirectorySvg() {
  return (
    <svg
      viewBox="0 0 840 268"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Separation of Directory table mapping filename to inode number, Inode metadata with block pointers, and raw Data Blocks on disk, illustrating O(1) rename"
    >
      <defs>
        <marker id="fidArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fidArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* 1. Directory */}
      <rect x="14" y="16" width="234" height="192" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="131" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Directory (&quot;/data&quot;)
      </text>
      <text x="131" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Special file: (name → inode#) table
      </text>

      <rect x="26" y="62" width="210" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="36" y="78" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &quot;.&quot;           →  #12 (self)
      </text>

      <rect x="26" y="91" width="210" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="36" y="107" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &quot;..&quot;          →  #2  (parent)
      </text>

      <rect x="26" y="120" width="210" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="36" y="138" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        &quot;big.bin&quot;     →  inode #402
      </text>

      <rect x="26" y="154" width="210" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="36" y="170" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;notes.txt&quot;   →  inode #409
      </text>

      <text x="131" y="198" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Human names live ONLY in directories
      </text>

      {/* 2. Inode */}
      <rect x="296" y="16" width="236" height="192" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="414" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Inode #402 (On-Disk)
      </text>
      <text x="414" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Fixed-size metadata struct (256 B)
      </text>

      <text x="310" y="74" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        type/mode : REG rw-r--r-- (0644)
      </text>
      <text x="310" y="92" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text)">
        uid / gid : 1000 / 1000
      </text>
      <text x="310" y="110" fontSize="9.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        size      : 100 GiB
      </text>
      <text x="310" y="128" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text)">
        i_nlink   : 1  (dir refs)
      </text>
      <text x="310" y="146" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        mtime     : 2026-12-19 10:00
      </text>

      <rect x="308" y="156" width="212" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="414" y="173" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        block map → [LBA 8000..26M]
      </text>

      <text x="414" y="198" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        No filename field exists in the inode!
      </text>

      {/* 3. Data Blocks */}
      <rect x="580" y="16" width="246" height="192" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="703" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        3. Data Blocks (100 GiB)
      </text>
      <text x="703" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Untyped byte stream on disk (4 KiB blks)
      </text>

      <rect x="594" y="66" width="104" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="646" y="86" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LBA 8000
      </text>
      <text x="646" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bytes [0..4K)
      </text>

      <rect x="708" y="66" width="104" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="760" y="86" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LBA 8001
      </text>
      <text x="760" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bytes [4K..8K)
      </text>

      <rect x="594" y="122" width="104" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="646" y="142" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LBA 8002
      </text>
      <text x="646" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bytes [8K..12K)
      </text>

      <rect x="708" y="122" width="104" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="760" y="142" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ... LBA 26M
      </text>
      <text x="760" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        26.2M blocks
      </text>

      <text x="703" y="196" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Unaware of filenames or folder hierarchy
      </text>

      {/* Connecting Arrows */}
      <path d="M 236 134 C 264 134, 266 110, 293 110" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#fidArrowOk)" />
      <path d="M 520 169 C 552 169, 554 90, 591 90" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fidArrowPurple)" />
      <path d="M 520 169 C 552 169, 556 145, 591 145" fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#fidArrowPurple)" />

      {/* Bottom O(1) Rename Banner */}
      <rect x="14" y="222" width="812" height="34" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="243" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        rename(&quot;/data/big.bin&quot;, &quot;/archive/big.bin&quot;)  ⇒  edits directory entries ONLY  ·  O(1) time  ·  0 data bytes moved!
      </text>
    </svg>
  );
}

function HardVsSymlinkSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Hard Links where two directory entries point directly to the same inode #402 with i_nlink=2 versus Symbolic Links where a separate symlink inode stores a text pathname string"
    >
      <defs>
        <marker id="hvsArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="hvsArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="hvsArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* LEFT PANEL: HARD LINK */}
      <rect x="14" y="12" width="396" height="254" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="212" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Hard Link:  ln a.txt b.txt
      </text>

      {/* Hard link dir entries */}
      <rect x="30" y="52" width="144" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="102" y="71" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        &quot;a.txt&quot;
      </text>
      <text x="102" y="87" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        dir entry → #402
      </text>

      <rect x="30" y="114" width="144" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="102" y="133" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        &quot;b.txt&quot;
      </text>
      <text x="102" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        dir entry → #402
      </text>

      {/* Shared Inode #402 */}
      <rect x="220" y="52" width="174" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="307" y="72" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Inode #402 (REG)
      </text>
      <rect x="246" y="82" width="122" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="307" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        i_nlink = 2
      </text>
      <text x="307" y="124" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        size: 4 KiB
      </text>
      <text x="307" y="142" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        extents → [Data Blocks]
      </text>

      {/* Arrows to shared inode */}
      <line x1="174" y1="74" x2="217" y2="92" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#hvsArrowOk)" />
      <line x1="174" y1="136" x2="217" y2="118" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#hvsArrowOk)" />

      {/* Left summary */}
      <rect x="30" y="174" width="364" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="195" fontSize="9.6" fill="var(--text)">
        • <tspan fontWeight="700">rm a.txt</tspan> → i_nlink drops 2→1; <tspan fontFamily="var(--font-mono)">b.txt</tspan> still reads all data ✓
      </text>
      <text x="42" y="215" fontSize="9.6" fill="var(--text)">
        • Equal peers — neither filename is the &quot;original&quot;
      </text>
      <text x="42" y="235" fontSize="9.6" fill="var(--text-secondary)">
        • Same filesystem ONLY · Forbidden on directories (no cycles)
      </text>

      {/* RIGHT PANEL: SYMBOLIC LINK */}
      <rect x="430" y="12" width="396" height="254" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="628" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Symbolic Link:  ln -s /dir/a.txt sym.txt
      </text>

      {/* Symlink dir entry + Symlink inode */}
      <rect x="446" y="48" width="118" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="505" y="67" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        &quot;sym.txt&quot;
      </text>
      <text x="505" y="83" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        dir entry → #911
      </text>

      <rect x="602" y="48" width="208" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="706" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Inode #911 (S_IFLNK)
      </text>
      <text x="706" y="82" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        payload: &quot;/dir/a.txt&quot;
      </text>

      <line x1="564" y1="70" x2="599" y2="70" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#hvsArrowWarn)" />

      {/* Target dir entry + Target inode */}
      <rect x="446" y="120" width="118" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="505" y="139" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        &quot;a.txt&quot;
      </text>
      <text x="505" y="155" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dir entry → #402
      </text>

      <rect x="602" y="120" width="208" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="706" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Inode #402 (REG)
      </text>
      <text x="706" y="154" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        i_nlink = 1  (unchanged!)
      </text>

      <line x1="564" y1="142" x2="599" y2="142" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#hvsArrowPurple)" />

      {/* Dashed re-lookup arrow */}
      <path d="M 650 92 C 630 108, 560 102, 526 118" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#hvsArrowWarn)" />
      <text x="646" y="111" textAnchor="start" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        VFS resolves text path
      </text>

      {/* Right summary */}
      <rect x="446" y="174" width="364" height="76" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="458" y="195" fontSize="9.6" fill="var(--text)">
        • <tspan fontWeight="700">rm a.txt</tspan> → <tspan fontFamily="var(--font-mono)">sym.txt</tspan> becomes <tspan fontWeight="700" fill="var(--danger)">DANGLING (ENOENT!)</tspan>
      </text>
      <text x="458" y="215" fontSize="9.6" fill="var(--text)">
        • Extra path lookup on every <tspan fontFamily="var(--font-mono)">open()</tspan> (<tspan fontFamily="var(--font-mono)">ELOOP</tspan> if cyclic)
      </text>
      <text x="458" y="235" fontSize="9.6" fill="var(--text-secondary)">
        • CAN cross filesystems &amp; CAN point to directories ✓
      </text>
    </svg>
  );
}

function VfsFourObjectsSvg() {
  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux VFS 4-object model connecting Process FD table to struct file, struct dentry, struct inode, and struct super_block"
    >
      <defs>
        <marker id="vfsArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vfsArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vfsArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Process FD Table */}
      <rect x="14" y="24" width="136" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="82" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        task_struct
      </text>
      <text x="82" y="60" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        files_struct (FD table)
      </text>
      <rect x="26" y="74" width="112" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="82" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fd[0..2] stdio
      </text>
      <rect x="26" y="112" width="112" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="82" y="132" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        fd[3] → file*
      </text>
      <rect x="26" y="156" width="112" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="82" y="176" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        fd[4] → file*
      </text>

      {/* 1. struct file */}
      <rect x="184" y="24" width="150" height="196" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="259" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. struct file
      </text>
      <text x="259" y="61" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Open File Description
      </text>
      <text x="196" y="88" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        f_pos = 4096
      </text>
      <text x="196" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        f_flags = O_RDWR
      </text>
      <text x="196" y="124" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        f_path → (mnt, dentry)
      </text>
      <text x="196" y="142" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        f_op → ext4_file_ops
      </text>
      <text x="196" y="160" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        f_sb_err (err cursor)
      </text>
      <text x="259" y="198" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Shared across fork() / dup()
      </text>

      {/* 2. struct dentry */}
      <rect x="368" y="24" width="144" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="440" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. struct dentry
      </text>
      <text x="440" y="61" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Directory Entry (dcache)
      </text>
      <rect x="380" y="76" width="120" height="46" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="440" y="95" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;app.log&quot;
      </text>
      <text x="440" y="111" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ver seq · refcount
      </text>
      <rect x="380" y="136" width="120" height="46" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="440" y="155" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;backup.log&quot;
      </text>
      <text x="440" y="171" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        (2nd hard link!)
      </text>
      <text x="440" y="204" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        RAM-only cache (never on disk)
      </text>

      {/* 3. struct inode */}
      <rect x="546" y="24" width="144" height="196" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="618" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. struct inode
      </text>
      <text x="618" y="61" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Unique File Identity
      </text>
      <text x="556" y="88" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        i_ino = 502
      </text>
      <text x="556" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        i_nlink = 2 (links)
      </text>
      <text x="556" y="124" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        i_count = 1 (opens)
      </text>
      <text x="556" y="142" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        i_mode = 0100644
      </text>
      <text x="556" y="160" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        i_mapping → Page Cache
      </text>
      <text x="556" y="178" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        i_sb → super_block
      </text>
      <text x="618" y="204" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        One per file on disk
      </text>

      {/* 4. struct super_block */}
      <rect x="720" y="24" width="108" height="196" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="774" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        4. super_block
      </text>
      <text x="774" y="61" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Mounted FS
      </text>
      <text x="774" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        ext4 / XFS
      </text>
      <text x="774" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        btrfs / ZFS
      </text>
      <text x="774" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        procfs / tmpfs
      </text>
      <text x="774" y="156" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        s_blocksize
      </text>
      <text x="774" y="172" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        s_op · s_root
      </text>

      {/* Connecting Arrows */}
      <line x1="138" y1="128" x2="181" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vfsArrow)" />
      <line x1="334" y1="98" x2="377" y2="98" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#vfsArrowOk)" />
      <line x1="500" y1="98" x2="543" y2="108" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#vfsArrowPurple)" />
      <line x1="500" y1="158" x2="543" y2="122" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#vfsArrowPurple)" />
      <line x1="690" y1="122" x2="717" y2="122" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vfsArrow)" />
    </svg>
  );
}

function OverlayFsSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux unified VFS mount tree alongside container OverlayFS union filesystem showing read-only lowerdir, writable upperdir, whiteout deletion, and the O(file size) copy-up cliff"
    >
      <defs>
        <marker id="ovlArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ovlArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ovlArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Unified Mount Tree + Mount Namespaces */}
      <rect x="14" y="12" width="248" height="254" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="138" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        VFS Unified Mount Tree
      </text>
      <text x="138" y="49" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        struct vfsmount · CLONE_NEWNS
      </text>

      <rect x="78" y="60" width="120" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="138" y="80" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        /  (ext4 root)
      </text>

      <line x1="104" y1="92" x2="66" y2="122" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="138" y1="92" x2="138" y2="122" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="172" y1="92" x2="210" y2="122" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="26" y="122" width="76" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="64" y="139" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">/proc</text>
      <text x="64" y="153" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">procfs</text>

      <rect x="108" y="122" width="60" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="138" y="139" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">/tmp</text>
      <text x="138" y="153" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">tmpfs</text>

      <rect x="174" y="122" width="76" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="212" y="139" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">/data</text>
      <text x="212" y="153" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">NVMe PVC</text>

      <rect x="26" y="176" width="224" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="36" y="194" fontSize="8.9" fontWeight="700" fill="var(--text)">
        Per-Container Mount Namespace:
      </text>
      <text x="36" y="210" fontSize="8.5" fill="var(--text-secondary)">
        • Each container sees its own root <tspan fontFamily="var(--font-mono)">/</tspan>
      </text>
      <text x="36" y="226" fontSize="8.5" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)">rename()</tspan> across mounts → <tspan fontFamily="var(--font-mono)" fill="var(--warn)">EXDEV</tspan>
      </text>
      <text x="36" y="242" fontSize="8.5" fill="var(--text-secondary)">
        • DBs mount direct PVCs, bypassing overlay!
      </text>

      {/* Right: OverlayFS Architecture */}
      <rect x="278" y="12" width="548" height="254" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="552" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Container OverlayFS Union: Merged View, Whiteouts &amp; Copy-Up Cliff
      </text>

      {/* Merged view */}
      <rect x="294" y="48" width="516" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="308" y="65" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        merged/ (What the container sees as &quot;/&quot;)
      </text>
      <text x="308" y="80" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        /usr/bin/app (from lower) · /etc/old.cfg (HIDDEN by whiteout) · /var/db.dat (COPIED UP!)
      </text>

      {/* Upperdir */}
      <rect x="294" y="102" width="516" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="308" y="119" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        upperdir/ (Read-Write · Per-Container Delta Layer)
      </text>
      <rect x="308" y="127" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="385" y="143" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (empty for read-only bins)
      </text>
      <rect x="472" y="127" width="144" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="544" y="143" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        old.cfg (0/0 whiteout)
      </text>
      <rect x="626" y="127" width="172" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="712" y="143" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        db.dat (FULL 2 GiB COPY!)
      </text>

      {/* Lowerdir */}
      <rect x="294" y="176" width="516" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="308" y="193" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        lowerdir/ (Read-Only Immutable Image Layers — Shared Page Cache Across 50 Pods!)
      </text>
      <rect x="308" y="201" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="385" y="217" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        /usr/bin/app (shared RAM ✓)
      </text>
      <rect x="472" y="201" width="144" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="544" y="217" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        /etc/old.cfg (untouched)
      </text>
      <rect x="626" y="201" width="172" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="712" y="217" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        /var/db.dat (2 GiB base)
      </text>

      {/* Copy-up arrow */}
      <line x1="712" y1="201" x2="712" y2="154" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#ovlArrowDanger)" />
      <text x="702" y="171" textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        1-byte write → O(N) copy-up!
      </text>

      {/* Read-through arrow */}
      <line x1="385" y1="201" x2="385" y2="91" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#ovlArrowOk)" />

      {/* Bottom warning banner */}
      <text x="552" y="254" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Copy-up cliff: opening lowerdir O_RDWR stalls copying the ENTIRE file to upperdir!
      </text>
    </svg>
  );
}

const OPENAT2_CODE = `/* Vulnerable pattern: TOCTOU race + symlink/magic-link escape */
if (lstat(user_path, &st) == 0 && !S_ISLNK(st.st_mode)) {
    /* ATTACKER WINDOW: swaps user_path -> symlink to /etc/shadow! */
    fd = open(user_path, O_RDONLY);
}

/* Hardened Linux 5.6+ pattern: atomic kernel-enforced confinement */
int root_fd = open("/var/lib/container/rootfs", O_PATH | O_DIRECTORY);

struct open_how how = {
    .flags   = O_RDONLY | O_CLOEXEC,
    .mode    = 0,
    .resolve = RESOLVE_IN_ROOT          /* chroot-like scoping to root_fd */
             | RESOLVE_NO_MAGICLINKS    /* block /proc/self/fd/N escapes  */
             | RESOLVE_NO_XDEV,         /* refuse crossing mount points   */
};

/* Kernel validates EVERY path component atomically during lookup */
int safe_fd = syscall(SYS_openat2, root_fd, rel_path, &how, sizeof(how));
if (safe_fd < 0 && errno == EXDEV) {
    /* Path attempted escape via "..", absolute "/", or mount crossing */
}`;

export const vfsAndLookupTopic: Topic = {
  id: 'vfs-and-lookup',
  number: '6.1',
  title: 'Virtual File System & Pathname Lookup',
  summary:
    'End-to-end Linux storage stack, the VFS 4-object model, hard-link & open-unlinked reference-counting semantics, mounts & container OverlayFS, lockless 128-core RCU-walk vs. REF-walk pathname resolution, and openat2() TOCTOU confinement.',
  status: 'ready',
  sections: [
    {
      id: 'vfs-four-object-model',
      number: '6.1.1',
      title: 'Storage Stack, Files/Inodes/Directories, VFS 4-Object Model & OverlayFS',
      depth: 'concept',
      summary:
        'How a syscall crosses the 5-layer storage stack, why Unix separates filenames from inodes and data blocks, hard links vs. symlinks, the 4 VFS structs, open-unlinked files, and mount namespaces / container OverlayFS copy-up.',
      prerequisites: ['Chapter 2 (Processes & File Descriptors)', 'Chapter 4 (Virtual Memory & Page Frames)'],
      terms: ['storage stack', 'file', 'directory', 'rename', 'VFS', 'super_block', 'inode', 'dentry', 'struct file', 'hard link', 'symlink', 'i_nlink', 'i_count', 'open-unlinked', 'OverlayFS', 'copy-up'],
      slides: [
        {
          id: 'linux-storage-stack-overview',
          title: 'The Linux Storage Stack End-to-End: From read() to NVMe NAND',
          subtitle: 'Before diving into kernel internals, map how a single POSIX syscall traverses VFS, Page Cache, Filesystem, Block Layer, and hardware — and why caches turn 6+ disk I/Os into 0.',
          tag: 'Chapter 6 Map',
          takeaway: 'Every storage syscall crosses five software/hardware layers; VFS dcache/icache and the DRAM page cache exist to collapse cold 6+ disk-I/O path lookups into sub-microsecond RAM hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LinuxStorageStackSvg />
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text)' }}>Stack Acronyms in Plain English:</strong>{' '}
                <strong>VFS</strong> = Virtual File System (common kernel interface for <code>open</code>/<code>read</code>/<code>write</code> across filesystems) ·{' '}
                <strong>ext4</strong> = Fourth Extended Filesystem (Linux’s default journaling disk filesystem) ·{' '}
                <strong>F2FS</strong> = Flash-Friendly File System (append-only filesystem tuned for NAND flash SSDs) ·{' '}
                <strong>WAL</strong> = Write-Ahead Log (sequential redo log written before in-place updates for crash safety) ·{' '}
                <strong>CoW</strong> = Copy-on-Write (writes updated blocks to free space and flips a root pointer atomically) ·{' '}
                <strong>blk-mq</strong> = Block Multi-Queue (per-CPU lockless I/O queuing layer for multi-core NVMe drives).
              </div>
            </div>
          ),
          terms: ['storage stack', 'VFS', 'page cache', 'LBA', 'extent', 'fsync', 'dcache', 'icache'],
          notes: (
            <>
              <p>
                Reading storage internals cold can feel like drowning in disconnected subsystems. Keep this{' '}
                <strong>5-layer vertical map</strong> in mind as a roadmap for all of Chapter 6:
              </p>
              <ol>
                <li>
                  <strong>VFS (Section 6.1):</strong> Translates human pathnames (<code>/data/app.log</code>) into kernel
                  file objects using in-RAM caches (<code>dcache</code> for directory names, <code>icache</code> for file
                  metadata) and stitches multiple mounted filesystems into one unified tree.
                </li>
                <li>
                  <strong>Unified Page Cache (Section 6.2):</strong> Uses spare physical DRAM to cache file blocks for{' '}
                  <code>read()</code>, <code>write()</code>, and <code>mmap()</code>. Buffered <code>write()</code> stops
                  here in volatile RAM unless flushed with <code>fsync()</code>.
                </li>
                <li>
                  <strong>On-Disk Filesystem (Section 6.3):</strong> Translates a file’s logical byte offsets into flat{' '}
                  <strong>Logical Block Addresses (LBAs)</strong> on disk (usually grouped into contiguous ranges called{' '}
                  <strong>extents</strong>) and protects metadata against power loss via Write-Ahead Logging or Copy-on-Write.
                </li>
                <li>
                  <strong>Block Layer <code>blk-mq</code> (Section 6.5):</strong> Merges adjacent block I/Os per CPU,
                  schedules reads vs. writes, and enforces multi-tenant container QoS (cgroup v2).
                </li>
                <li>
                  <strong>Storage Hardware &amp; Durability (Sections 6.3.1 &amp; 6.4):</strong> Spinning HDDs or PCIe
                  NVMe flash drives with their own volatile DRAM caches — requiring explicit hardware barriers on{' '}
                  <code>fsync()</code> to survive sudden power loss.
                </li>
              </ol>
              <Callout kind="invariant" title="Worked Cold-Cache I/O Count">
                On a completely cold cache, opening and reading 4 KiB of <code>/data/app.log</code> requires at least{' '}
                <strong>6 sequential disk reads</strong>: root <code>/</code> inode → <code>/</code> directory data →{' '}
                <code>/data</code> inode → <code>/data</code> directory data → <code>app.log</code> inode →{' '}
                <code>app.log</code> data block. With warm <code>dcache</code>, <code>icache</code>, and page cache, that
                exact same operation hits DRAM in ~200 nanoseconds with <strong>zero disk I/O</strong>!
              </Callout>
            </>
          ),
        },
        {
          id: 'file-inode-directory-model',
          title: 'What Is a File vs. an Inode vs. a Directory?',
          subtitle: 'Unix decouples human pathnames (directories) from file metadata & block pointers (inodes) and raw bytes (data blocks) — making rename() O(1) even on a 100 GiB file.',
          tag: 'Core Abstraction',
          takeaway: 'A filename never lives inside an inode — a directory is just a (name → inode#) lookup table, so moving a 100 GiB file within the same filesystem copies zero bytes.',
          visual: <FileInodeDirectorySvg />,
          terms: ['file', 'inode', 'directory', 'rename', 'EXDEV', 'data blocks', 'metadata', 'HTree'],
          notes: (
            <>
              <p>
                New engineers often picture a folder as a container physically holding files inside it. In POSIX and
                Linux, the storage layer is split into <strong>three strictly separate concepts</strong>:
              </p>
              <ul>
                <li>
                  <strong>A File (Data Blocks):</strong> Simply an unstructured, untyped array of bytes scattered across
                  4 KiB disk blocks (addressed by flat <strong>Logical Block Addresses / LBAs</strong>, often grouped into
                  contiguous <em>extents</em> — Section 6.3.1). The kernel neither knows nor cares whether those bytes
                  hold JSON, ELF machine code, or a PostgreSQL table.
                </li>
                <li>
                  <strong>An Inode (Index Node):</strong> The file’s true identity on disk, numbered uniquely within its
                  filesystem (e.g., <code>inode #402</code>). It stores all metadata — file type, octal permission bits
                  (e.g., <code>0644</code> = <code>rw-r--r--</code>, unpacked in Section 6.4.2), owner UID/GID, byte
                  size, timestamps, directory reference count (<code>i_nlink</code>), and pointers to the data blocks —{' '}
                  <strong>but never the filename</strong>.
                </li>
                <li>
                  <strong>A Directory:</strong> Just a special file (type bit <code>S_IFDIR</code>) whose payload is a
                  mapping table of <code>(name string → inode#)</code>, always including <code>.</code> (itself) and{' '}
                  <code>..</code> (its parent).
                </li>
              </ul>
              <p>
                <strong>Why renaming a 100 GiB file takes microseconds:</strong> When you run{' '}
                <code>mv /data/big.bin /archive/big.bin</code> on the <em>same</em> mounted filesystem, the kernel calls{' '}
                <code>rename()</code>, which merely inserts <code>("big.bin" → #402)</code> into <code>/archive</code>{' '}
                and removes it from <code>/data</code>. Neither <code>inode #402</code>’s block map nor a single byte of
                the 100 GiB payload moves — it is strictly <strong>O(1)</strong>! By contrast, moving across{' '}
                <em>different</em> filesystems (e.g., <code>/tmp</code> on <code>tmpfs</code> — an in-RAM filesystem — to{' '}
                <code>/var</code> on <code>ext4</code>) fails <code>rename()</code> with <code>EXDEV</code> because inode
                numbers are scoped per filesystem, forcing <code>mv</code> to fall back to an O(N) byte-for-byte copy +
                unlink.
              </p>
              <Callout kind="invariant" title="Atomic Config Replacement via rename()">
                Because a directory entry update swaps <code>(name → inode#)</code> atomically, databases, package
                managers, and text editors never overwrite critical config files in-place: they write to a temp file in
                the <em>same directory</em> (<code>app.conf.tmp</code>), call <code>fsync()</code> (flushing cached writes
                to non-volatile storage, Section 6.4.1), and execute <code>rename("app.conf.tmp", "app.conf")</code>.
                Concurrent readers opening <code>"app.conf"</code> see either the complete old inode or the complete new
                inode — never a torn half-written file.
              </Callout>
              <Callout kind="production" title="How Real Directories Scale Past 100K Files (ext4 HTree & XFS B+tree)">
                Early Unix scanned directory entries linearly in <em>O(N)</em>, collapsing once a folder held 10,000+
                files. Modern filesystems index directories by filename hash — <strong>ext4 HTree</strong> (hashed B-tree
                enabled via <code>dir_index</code>) and <strong>XFS B+tree directories</strong> — giving <em>O(log N)</em>{' '}
                single-file lookup. Even so, dumping 1M+ files into one flat directory hurts <code>readdir()</code>{' '}
                sorting, bloats kernel <code>dcache</code> RAM, and stalls backup tools — which is why Git
                (<code>.git/objects/ab/cdef...</code>) and object stores shard into 2-level hex prefix directories.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Operating Systems: Three Easy Pieces — Ch. 39 & 40 (Files, Directories & File System Implementation)',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
              venue: 'OSTEP',
            },
          ],
        },
        {
          id: 'hard-links-vs-symlinks',
          title: 'Hard Links vs. Symbolic Links: Pointer Semantics Visualized',
          subtitle: 'Two directory entries pointing directly to the same inode (#402, i_nlink = 2) vs. a separate symlink inode storing a text pathname that can dangle or cross mounts.',
          tag: 'Pointer Semantics',
          takeaway: 'A hard link is another equal directory pointer to the same inode (i_nlink++), while a symlink is its own inode storing a pathname string that is re-resolved on every open().',
          visual: <HardVsSymlinkSvg />,
          terms: ['hard link', 'symbolic link', 'i_nlink', 'S_IFLNK', 'dangling symlink', 'ELOOP', 'fast symlink'],
          notes: (
            <>
              <p>
                Once you know that directories only map <code>name → inode#</code>, the difference between hard links and
                symbolic links becomes crystal clear — it is identical to <strong>two shared pointers to the same
                object</strong> vs. <strong>a small object holding a string path</strong>:
              </p>
              <ul>
                <li>
                  <strong>Hard Link (<code>ln a.txt b.txt</code>):</strong> Adds a second directory entry pointing
                  directly to <code>inode #402</code> and increments <code>i_nlink</code> from <code>1</code> to{' '}
                  <code>2</code>. Both names are 100% equal peers. Deleting <code>a.txt</code> simply decrements{' '}
                  <code>i_nlink</code> back to <code>1</code>; <code>b.txt</code> continues reading all data untouched!
                  Because inode numbers are only unique within one filesystem, hard links cannot cross mount points
                  (<code>EXDEV</code>), and POSIX forbids hard links on directories to prevent reference-count cycles
                  and infinite traversal loops.
                </li>
                <li>
                  <strong>Symbolic Link (<code>ln -s /dir/a.txt sym.txt</code>):</strong> Allocates a{' '}
                  <em>brand-new inode</em> (<code>#911</code>, type <code>S_IFLNK</code>) whose contents are literally
                  the text string <code>"/dir/a.txt"</code>. Target <code>inode #402</code>’s <code>i_nlink</code> stays{' '}
                  <code>1</code> — it has no idea any symlink points to it! If <code>a.txt</code> is deleted or moved,{' '}
                  <code>sym.txt</code> becomes a <strong>dangling symlink</strong> (<code>open()</code> fails with{' '}
                  <code>ENOENT</code>). In return, symlinks freely cross filesystems and point to directories (with
                  Linux capping symlink expansion at <code>MAXSYMLINKS = 40</code> to fail cycles with <code>ELOOP</code>).
                </li>
              </ul>
              <Callout kind="production" title="Fast Symlinks & Hard-Link Deduplication in Production">
                <ul>
                  <li>
                    <strong>Fast symlinks:</strong> On ext4 and XFS, symlink paths ≤ 60 bytes are stored{' '}
                    <em>inline</em> inside the symlink inode’s block-pointer area, avoiding a separate 4 KiB data block!
                  </li>
                  <li>
                    <strong>Zero-copy snapshots via hard links:</strong> Tools like <code>rsync --link-dest</code>,{' '}
                    <code>pnpm</code>’s content-addressed package store, and Git object packs create thousands of
                    directory trees sharing identical immutable files via hard links at zero extra disk cost.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'vfs-four-objects',
          title: 'The Linux VFS 4-Object Model',
          subtitle: 'One polymorphic kernel dispatch layer turns 50+ heterogeneous filesystems (ext4, XFS, NFS, procfs, tmpfs) into a single POSIX syscall interface.',
          tag: 'Core Abstraction',
          takeaway: 'VFS decouples open-session state (file), pathname binding (dentry), file identity (inode), and mounted volume (super_block).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <VfsFourObjectsSvg />
              <div className="lab-grid-2" style={{ fontSize: '0.78rem' }}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                    Universal OS Principle
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    Every OS must separate <strong>per-open session state</strong>, <strong>namespace resolution</strong>,{' '}
                    <strong>storage identity</strong>, and <strong>polymorphic dispatch</strong> across backends —
                    whether via Plan 9’s 9P RPCs, Windows NT’s Object Manager + IRPs, or a VFS vtable.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    POSIX / Linux VFS Implementation
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    Linux maps those roles onto 4 concrete structs (<code>file</code>, <code>dentry</code>,{' '}
                    <code>inode</code>, <code>super_block</code>) and C vtables (<code>file_operations</code>,{' '}
                    <code>inode_operations</code>) — allowing hard links (N dentries → 1 inode) and shared{' '}
                    <code>fork()</code>/<code>dup()</code> cursors.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['super_block', 'inode', 'dentry', 'struct file', 'file_operations', 'inode_operations'],
          notes: (
            <>
              <p>
                Originally introduced by Kleiman at Sun Microsystems (1986) to support NFS alongside local UFS, the{' '}
                <strong>Virtual File System (VFS)</strong> is essentially C-style object-oriented polymorphism via
                function-pointer vtables (<code>super_operations</code>, <code>inode_operations</code>,{' '}
                <code>dentry_operations</code>, <code>file_operations</code>).
              </p>
              <p>Each of the four VFS objects owns a strictly separate lifetime and responsibility:</p>
              <ul>
                <li>
                  <strong><code>struct super_block</code></strong> — represents one mounted filesystem instance
                  (block size, root dentry, dirty-inode lists, and filesystem-private state <code>s_fs_info</code> such as
                  crash-recovery log handles covered in Section 6.3).
                </li>
                <li>
                  <strong><code>struct inode</code></strong> — represents a unique file, directory, symlink, FIFO, or
                  device node <em>independent of its name</em>. Holds permissions, timestamps, size, link count{' '}
                  (<code>i_nlink</code>), in-memory reference count (<code>i_count</code>), and pointer to the in-RAM page
                  cache (<code>i_mapping</code>, backed by an XArray radix tree covered in Section 6.2.2).
                </li>
                <li>
                  <strong><code>struct dentry</code></strong> — a <em>RAM-only</em> directory-entry cache node binding
                  one filename component (<code>"app.log"</code>) under a parent directory to an <code>inode</code>{' '}
                  (or <code>NULL</code> for a <strong>negative dentry</strong> caching <code>ENOENT</code>!), plus
                  concurrency fields (version sequence counter <code>d_seq</code> and combined lock/refcount{' '}
                  <code>d_lockref</code>, unpacked in Section 6.1.2). Multiple dentries can point to the exact same{' '}
                  <code>inode</code> (hard links).
                </li>
                <li>
                  <strong><code>struct file</code></strong> — an <em>open file description</em> created by{' '}
                  <code>open()</code>, holding the per-open cursor (<code>f_pos</code>), access mode (<code>O_RDONLY</code>),
                  and a per-FD writeback error cursor (<code>f_sb_err</code>, tracked via <code>errseq_t</code> in Section
                  6.2.2). Recall from Chapter 2 that <code>dup()</code> and <code>fork()</code> share the same{' '}
                  <code>struct file</code> (hence shared <code>f_pos</code>), whereas two independent <code>open()</code>{' '}
                  calls allocate two distinct <code>struct file</code> objects.
                </li>
              </ul>
              <Callout kind="production" title="Negative Dentries Can Exhaust Gigabytes of Slab RAM">
                When an application repeatedly calls <code>stat()</code> on nonexistent paths (e.g., Python/Node module
                search paths or build systems), Linux caches <strong>negative dentries</strong> (<code>d_inode == NULL</code>)
                so repeated lookups fail in nanoseconds without hitting disk. Workloads generating millions of unique
                random filenames can bloat the <code>dentry</code> SLUB cache to tens of GiB until memory reclaim shrinks it.
              </Callout>
              <Callout kind="pitfall" title="Kubernetes ENOSPC Misdiagnosis: fs.inotify.max_user_watches">
                Logging agents (Fluent Bit, Promtail) and kubelet watch VFS inodes via <code>inotify_add_watch()</code>.
                When watches hit the kernel cap (<code>fs.inotify.max_user_watches</code>, often <code>8192</code> or{' '}
                <code>65536</code>), Linux returns <strong><code>ENOSPC</code></strong> (&quot;No space left on device&quot;)
                even when <code>df -h</code> and <code>df -i</code> show 80% free space! Fix via{' '}
                <code>sysctl -w fs.inotify.max_user_watches=1048576</code> (and check <code>max_user_instances</code>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Vnodes: An Architecture for Multiple File System Types in Sun UNIX',
              authors: 'S. R. Kleiman',
              venue: 'USENIX Summer Technical Conference',
              year: 1986,
            },
            {
              label: 'Overview of the Linux Virtual File System (Documentation/filesystems/vfs.rst)',
              authors: 'Richard Gooch & Linux VFS Maintainers',
              note: 'Authoritative kernel documentation of the 4-object model and vtable locking rules.',
            },
          ],
        },
        {
          id: 'hard-links-symlinks-unlinked',
          title: 'Hard Links, Symlinks & Why Deleting a 50 GiB Open Log Doesn’t Free Space',
          subtitle: 'Step through inode reference counts (i_nlink vs. i_count) to see why df and du disagree in production incidents.',
          tag: 'State Trace',
          takeaway: 'Disk blocks are freed ONLY when BOTH i_nlink == 0 (no directory names) AND i_count == 0 (no open file descriptions).',
          visual: (
            <StateTrace
              title="Lifecycle of a 50 GiB Log File Across link(), symlink(), unlink() & close()"
              columns={['Kernel / Disk State', 'Value', 'Transition']}
              steps={[
                {
                  label: '1. open("app.log")',
                  summary: 'Daemon opens /var/log/app.log (50 GiB, inode #502). One directory name and one open FD reference inode #502.',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '1  ("app.log")',
                    'Inode #502 i_count (in-RAM refs)': '1  (daemon fd=3)',
                    'Symlink /tmp/latest.log': '(does not exist)',
                    'Disk Space (df vs. du)': 'df: 50 GiB | du: 50 GiB',
                  },
                },
                {
                  label: '2. link("backup.log")',
                  summary: 'Hard link creates a second directory entry pointing directly to inode #502. Both names are equal peers — zero data copied.',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '2  ("app.log", "backup.log")',
                    'Inode #502 i_count (in-RAM refs)': '1  (daemon fd=3)',
                    'Symlink /tmp/latest.log': '(does not exist)',
                    'Disk Space (df vs. du)': 'df: 50 GiB | du: 50 GiB',
                  },
                },
                {
                  label: '3. symlink("latest.log")',
                  summary: 'Symlink allocates a SEPARATE inode (#911, S_IFLNK) whose payload is the path string "/var/log/app.log". Target i_nlink does NOT change!',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '2  ("app.log", "backup.log")',
                    'Inode #502 i_count (in-RAM refs)': '1  (daemon fd=3)',
                    'Symlink /tmp/latest.log': 'Inode #911 → "/var/log/app.log" (valid)',
                    'Disk Space (df vs. du)': 'df: 50 GiB | du: 50 GiB',
                  },
                },
                {
                  label: '4. unlink("app.log")',
                  summary: 'Removing "app.log" decrements i_nlink to 1. Symlink /tmp/latest.log is now DANGLING (ENOENT), while "backup.log" still reads all 50 GiB.',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '1  ("backup.log")',
                    'Inode #502 i_count (in-RAM refs)': '1  (daemon fd=3)',
                    'Symlink /tmp/latest.log': 'Inode #911 → DANGLING (ENOENT!)',
                    'Disk Space (df vs. du)': 'df: 50 GiB | du: 50 GiB',
                  },
                },
                {
                  label: '5. unlink("backup.log")',
                  status: 'fault',
                  summary: 'INCIDENT TRAP: i_nlink hits 0 (file vanished from ls/du!), YET i_count == 1 because daemon still holds fd=3 → 50 GiB stays allocated!',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '0  (ORPHAN LIST on disk)',
                    'Inode #502 i_count (in-RAM refs)': '1  (daemon fd=3 STILL OPEN!)',
                    'Symlink /tmp/latest.log': 'Inode #911 → DANGLING (ENOENT!)',
                    'Disk Space (df vs. du)': 'df: 50 GiB USED | du: 0 B (!)',
                  },
                },
                {
                  label: '6. close(fd=3)',
                  status: 'ok',
                  summary: 'Daemon closes fd=3 (or exits). iput_final() sees i_nlink==0 && i_count==0 → ext4_evict_inode() truncates extents and frees all 50 GiB!',
                  state: {
                    'Inode #502 i_nlink (on-disk names)': '0  (freed)',
                    'Inode #502 i_count (in-RAM refs)': '0  (evicted)',
                    'Symlink /tmp/latest.log': 'Inode #911 → DANGLING (ENOENT!)',
                    'Disk Space (df vs. du)': 'df: 0 B | du: 0 B (RECLAIMED ✓)',
                  },
                },
              ]}
            />
          ),
          terms: ['hard link', 'symbolic link', 'i_nlink', 'i_count', 'orphan inode list', 'lsof +L1', 'ENOSPC'],
          notes: (
            <>
              <p>
                Every on-call SRE eventually hits the <strong>"disk 100% full, <code>rm</code> freed nothing"</strong>{' '}
                incident. Step 5 explains the exact kernel invariant: POSIX guarantees that an open file descriptor
                remains readable and writable even after every directory entry pointing to it has been unlinked
                (indeed, programs intentionally call <code>open()</code> followed immediately by <code>unlink()</code>{' '}
                to create crash-proof temporary scratch files — or use Linux’s <code>O_TMPFILE</code> flag!).
              </p>
              <Callout kind="pitfall" title="Production Recovery & Crash-Safe Orphan Lists">
                <ul>
                  <li>
                    <strong>How to diagnose live:</strong> Run <code>lsof +L1</code> to list open files with{' '}
                    <code>nlink &lt; 1</code>. Either signal the daemon to reopen logs (<code>SIGHUP</code>/restart) or
                    truncate via procfs: <code>truncate -s 0 /proc/&lt;pid&gt;/fd/&lt;fd&gt;</code>.
                  </li>
                  <li>
                    <strong>What if power fails at Step 5?</strong> If the server crashes while{' '}
                    <code>i_nlink == 0</code> and <code>i_count == 1</code>, no process will ever call{' '}
                    <code>close()</code>. To prevent permanent 50 GiB leaks across crashes, ext4/XFS record unlinked-but-open
                    inodes in an on-disk <strong>orphan inode list</strong> (linked from the superblock) and automatically
                    truncate them during journal mount recovery!
                  </li>
                </ul>
              </Callout>
              <p>
                <strong>Hard links vs. Symlinks summary:</strong> Hard links cannot span different mounted filesystems
                (inode numbers are only unique per <code>super_block</code>) and are forbidden on directories by POSIX
                to keep the directory graph a cycle-free DAG (avoiding infinite traversal and reference-count cycles).
                Symlinks can cross filesystems and point to directories, at the cost of an extra inode lookup and
                cycle limits (<code>ELOOP</code> after <code>MAXSYMLINKS = 40</code> in Linux).
              </p>
            </>
          ),
        },
        {
          id: 'mounts-namespaces-overlayfs',
          title: 'Mounting, Mount Namespaces & Container OverlayFS (The Copy-Up Cliff)',
          subtitle: 'How Linux stitches heterogeneous filesystems into one root tree via vfsmount — and why OverlayFS shares image RAM across 50 containers yet wrecks in-place DB writes.',
          tag: 'Container Storage',
          takeaway: 'OverlayFS shares read-only lowerdir page-cache frames across containers, but modifying even 1 byte of a lowerdir file triggers a synchronous O(file size) copy-up to upperdir.',
          visual: <OverlayFsSvg />,
          terms: ['mount', 'vfsmount', 'mount namespace', 'OverlayFS', 'lowerdir', 'upperdir', 'whiteout', 'copy-up'],
          notes: (
            <>
              <p>
                Unlike Windows drive letters (<code>C:\</code>, <code>D:\</code>), Unix presents a{' '}
                <strong>single unified directory tree</strong> rooted at <code>/</code>. The <code>mount()</code> syscall
                attaches a filesystem’s <code>super_block</code> onto any existing directory (the <em>mount point</em>) via
                a kernel <code>struct vfsmount</code> object. Each Linux container gets its own isolated{' '}
                <strong>mount namespace</strong> (<code>CLONE_NEWNS</code>), giving it a private view of <code>/</code>{' '}
                and mounted volumes without touching the host’s tree.
              </p>
              <p>
                Container runtimes (Docker, containerd, CRI-O) assemble each container’s root filesystem using{' '}
                <strong>OverlayFS</strong>, a union filesystem layered over standard ext4/XFS:
              </p>
              <ul>
                <li>
                  <strong>Read-only <code>lowerdir</code> layers:</strong> Stacked immutable OCI image layers. Because
                  all 50 containers running the same image open the exact same underlying <code>lowerdir</code> inodes,
                  Linux’s page cache loads binaries and shared libraries (<code>libc.so</code>, Python, JVM) into DRAM{' '}
                  <strong>once</strong> across all 50 containers!
                </li>
                <li>
                  <strong>Writable <code>upperdir</code> &amp; whiteouts:</strong> New files land in the container’s
                  private <code>upperdir</code>. Deleting a file that lives in read-only <code>lowerdir</code> cannot
                  mutate the shared image, so OverlayFS creates a special <code>0/0</code> character-device{' '}
                  <strong>whiteout</strong> file in <code>upperdir</code> that hides the lower entry from{' '}
                  <code>merged/</code>.
                </li>
                <li>
                  <strong>The Copy-Up Cliff (why DBs never run on OverlayFS):</strong> When a process opens an existing{' '}
                  <code>lowerdir</code> file for writing (<code>O_WRONLY</code> or <code>O_RDWR</code>), OverlayFS must
                  synchronously copy the <strong>entire file</strong> byte-for-byte from <code>lowerdir</code> into{' '}
                  <code>upperdir</code> before the first byte is modified — an <em>O(file size)</em> latency spike that
                  also duplicates disk space and breaks page-cache sharing!
                </li>
              </ul>
              <Callout kind="production" title="Kubernetes Storage Rule: Never Store Stateful DB Data on OverlayFS">
                Stateful workloads (PostgreSQL, RocksDB, Kafka, etcd) MUST write to a dedicated bind-mounted volume or
                Kubernetes <strong>PersistentVolumeClaim (PVC)</strong> backed directly by ext4/XFS on local NVMe or block
                storage — bypassing OverlayFS copy-up, double-inode lookup overhead, and container-ephemeral eviction.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Overlay Filesystem (Documentation/filesystems/overlayfs.rst)',
              authors: 'Miklos Szeredi & Neil Brown (Linux Kernel)',
              note: 'Specifies lowerdir/upperdir layering, whiteouts, opaque directories, and synchronous copy-up semantics.',
            },
          ],
        },
      ],
    },
    {
      id: 'dcache-rcu-walk-and-openat2',
      number: '6.1.2',
      title: 'dcache, Lockless RCU-walk vs. REF-walk & openat2() Security',
      depth: 'internals',
      summary:
        'How Linux resolves /usr/lib/libc.so across 128 cores with zero refcount writes via RCU-walk + seqlocks, when it falls back via unlazy_walk(), and how openat2() eliminates pathname TOCTOU escapes.',
      prerequisites: ['Section 6.1.1 (VFS 4-Object Model)', 'Chapter 5 (RCU, Seqlocks & Cache-Line Bouncing)'],
      terms: ['dcache', 'RCU-walk', 'REF-walk', 'd_seq', 'rename_lock', 'unlazy_walk', 'd_lockref', 'openat2', 'RESOLVE_BENEATH', 'TOCTOU', 'magic links'],
      slides: [
        {
          id: 'dcache-rcu-walk',
          title: 'Scaling open() to 128 Cores: Lockless RCU-walk vs. REF-walk',
          subtitle: 'Every absolute path starts at "/". Taking a spinlock or atomic refcount on "/" would serialize every core in the machine via MESI cache-line bouncing.',
          tag: 'Kernel Internals',
          takeaway: 'RCU-walk traverses cached dentries with ZERO shared writes using rcu_read_lock() + d_seq seqlocks, falling back to REF-walk only on misses or races.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.45rem 0.75rem', borderTop: '3px solid var(--accent)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  3-Step RCU-Walk Trace for <code>open(&quot;/var/log/app.log&quot;)</code> Under Concurrent <code>rename()</code>
                </div>
                <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  1. Step <code>&quot;/&quot; → &quot;var&quot; → &quot;log&quot;</code>: read <code>d_seq = 42</code> (even), hash-walk, verify <code>d_seq == 42</code> (0 atomic writes!)<br />
                  2. Concurrent writer runs <code>rename(&quot;/var/log/app.log&quot;, &quot;app.log.1&quot;)</code>: <code>log-&gt;d_seq</code> becomes 43 → 44.<br />
                  3. Step <code>&quot;app.log&quot;</code>: <code>read_seqcount_retry</code> sees <code>44 != 42</code> → <code>unlazy_walk()</code> / retry in <code>REF-walk</code>!
                </div>
              </div>
              <SequenceDiagram
                title="Linux Pathname Resolution: Fast-Path RCU-walk vs. unlazy_walk() Fallback"
                actors={[
                  { id: 'cpu', label: 'Core 47 (open)', sublabel: 'path_lookupat()' },
                  { id: 'dcache', label: 'dcache Hash Table', sublabel: 'RCU-protected' },
                  { id: 'dentry', label: 'dentry ("/", "etc", "hosts")', sublabel: 'd_seq + d_lockref' },
                  { id: 'fs', label: 'ext4 / Disk', sublabel: 'Slow sleeping path' },
                ]}
                steps={[
                  {
                    from: 'cpu',
                    to: 'cpu',
                    label: 'Enter rcu_read_lock() + read rename_lock seq',
                    detail:
                      'Core 47 starts in LOOKUP_RCU mode. No spinlocks acquired, no atomic refcounts incremented on root "/" — pure read-only access keeps "/" hot in Shared (S) MESI state across all 128 cores!',
                    cost: '~5 ns · 0 writes',
                  },
                  {
                    from: 'cpu',
                    to: 'dcache',
                    label: 'Lockless hash lookup: (parent, hash("etc"))',
                    detail:
                      '__d_lookup_rcu() hashes (parent_dentry, name) and walks the RCU bit-locked hash chain (hlist_bl). Reads dentry->d_seq (seqlock) BEFORE inspecting d_name and d_inode.',
                    cost: '~15–30 ns',
                  },
                  {
                    from: 'dcache',
                    to: 'dentry',
                    label: 'Verify d_seq unchanged (seqlock retry check)',
                    detail:
                      'Recall Chapter 5 seqlocks: if a concurrent rename() modified d_name or d_parent while we read it, read_seqcount_retry(&dentry->d_seq, seq) detects the mismatch without taking any lock!',
                    cost: '~2 ns',
                  },
                  {
                    from: 'cpu',
                    to: 'dentry',
                    label: 'Advance to "hosts" → acquire single leaf refcount',
                    detail:
                      'Fast path succeeds! Only on the FINAL target dentry ("hosts") does complete_walk() take a real reference via d_lockref (a 64-bit struct packing spinlock + refcount for single-cmpxchg updates) and exit RCU. Intermediate dirs ("/", "/etc") were NEVER dirtied in cache!',
                    kind: 'return',
                    cost: 'Total ~120 ns',
                  },
                  {
                    from: 'cpu',
                    to: 'fs',
                    label: 'Fallback: unlazy_walk() → REF-walk on miss/race',
                    detail:
                      'If a component misses dcache, requires sleeping I/O, crosses a complex automount, or fails d_seq validation, Linux calls unlazy_walk() to grab d_lockref on the current dentry, drop rcu_read_lock(), and call i_op->lookup() in REF-walk mode.',
                    kind: 'fault',
                    cost: 'µs–ms (blocking)',
                  },
                ]}
              />
            </div>
          ),
          terms: ['RCU-walk', 'REF-walk', 'LOOKUP_RCU', 'd_seq', 'rename_lock', 'unlazy_walk', 'd_lockref', 'cache-line bouncing'],
          notes: (
            <>
              <p>
                In early multi-core Linux (pre-2.6.38), pathname lookup always ran in what is now called{' '}
                <strong>REF-walk</strong> mode: traversing <code>/usr/lib/libc.so.6</code> acquired a reference count
                (and spinlock) on <code>/</code>, then <code>usr</code>, then <code>lib</code>, then{' '}
                <code>libc.so.6</code>, decrementing each parent on every step. On a 64- or 128-core server, every{' '}
                <code>open()</code> and <code>stat()</code> issued atomic read-modify-write instructions to the exact
                same cache line of the root dentry <code>/</code>, causing catastrophic <strong>MESI cache-line
                bouncing</strong> (Chapter 5) and collapsing throughput.
              </p>
              <p>
                Nick Piggin’s <strong>RCU-walk</strong> (merged in Linux 2.6.38, refined by Al Viro) applies Chapter 5’s{' '}
                <strong>RCU + Seqlock</strong> primitives directly to VFS lookup:
              </p>
              <ul>
                <li>
                  <strong>Read-only traversal:</strong> Inside <code>rcu_read_lock()</code>, dentries cannot be freed
                  (dentry reclamation is deferred via <code>call_rcu()</code>), so the walker never touches{' '}
                  <code>d_lockref</code> on intermediate directories.
                </li>
                <li>
                  <strong>Per-dentry <code>d_seq</code> + global <code>rename_lock</code>:</strong> If another CPU
                  concurrently calls <code>rename()</code> or <code>unlink()</code> on a directory we are inspecting,
                  its seqlock counter increments. The walker detects the race and transparently transitions via{' '}
                  <code>unlazy_walk()</code> (or restarts from the root in <code>REF-walk</code> mode if validation
                  fails).
                </li>
                <li>
                  <strong><code>lockref</code> optimization:</strong> When <code>REF-walk</code> or final completion{' '}
                  <em>does</em> need a reference count, Linux packs the spinlock and 32-bit refcount into a single
                  64-bit <code>struct lockref</code> updated with one uncontended <code>cmpxchg64</code> instead of
                  lock + inc + unlock!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Pathname Lookup in Linux (LWN 3-part series & Documentation/filesystems/path-lookup.rst)',
              authors: 'Neil Brown',
              venue: 'LWN.net',
              year: 2015,
              note: 'Definitive walkthrough of RCU-walk, REF-walk, d_seq seqlocks, and unlazy_walk().',
            },
            {
              label: 'dcache: RCU-walk path lookup (Linux 2.6.38)',
              authors: 'Nick Piggin',
              year: 2011,
            },
          ],
        },
        {
          id: 'openat2-toctou-defenses',
          title: 'Pathname TOCTOU Attacks & openat2() Kernel-Enforced Confinement',
          subtitle: 'Why userspace path sanitization always loses race conditions against concurrent symlinks — and how Linux 5.6+ fixes it inside VFS lookup.',
          tag: 'Security Internals',
          takeaway: 'Never validate a path in userspace before open(): pass RESOLVE_IN_ROOT / RESOLVE_BENEATH / RESOLVE_NO_MAGICLINKS to openat2().',
          visual: (
            <CodeWalkthrough
              title="Defeating Pathname TOCTOU & Container Rootfs Escapes with openat2(2)"
              filename="safe_open.c"
              language="c"
              code={OPENAT2_CODE}
              steps={[
                {
                  title: 'The Classic TOCTOU Race (lstat + open)',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'Vulnerability',
                  explanation:
                    'Checking lstat() or realpath() in userspace and then calling open() has an unclosable Time-of-Check to Time-of-Use window: a concurrent attacker swaps a directory component for a symlink pointing to /etc/shadow between lines 2 and 4.',
                },
                {
                  title: 'Pin the Confining Root Directory FD (O_PATH)',
                  lines: [8],
                  tag: 'Anchor',
                  explanation:
                    'O_PATH opens a lightweight path/dentry anchor WITHOUT granting read or write access to file data. Combined with O_DIRECTORY, it pins the container rootfs dentry/mount in kernel memory — even if the path is renamed elsewhere, root_fd stays anchored to the intended subtree.',
                },
                {
                  title: 'Configure Extensible struct open_how Flags',
                  lines: [10, 11, 12, 13, 14, 15, 16],
                  tag: 'VFS Policy',
                  explanation:
                    'O_CLOEXEC auto-closes the FD across execve() so child processes do not inherit it. RESOLVE_IN_ROOT treats root_fd as "/" for absolute paths and symlinks (per-syscall chroot without root!). RESOLVE_NO_MAGICLINKS blocks procfs magic links such as /proc/self/fd/5 that bypass ordinary symlink rules. RESOLVE_NO_XDEV blocks crossing mount points.',
                },
                {
                  title: 'Atomic Per-Component Enforcement in VFS',
                  lines: [19, 20, 21, 22],
                  tag: 'Enforcement',
                  explanation:
                    'Inside path_lookupat(), the kernel enforces how.resolve atomically at every single path component (both RCU-walk and REF-walk). Any escape attempt fails immediately with EXDEV or ELOOP — eliminating an entire class of container-runtime (runc) and archive-extractor (tar/zip-slip) CVEs.',
                },
              ]}
            />
          ),
          terms: ['openat2', 'RESOLVE_BENEATH', 'RESOLVE_IN_ROOT', 'RESOLVE_NO_SYMLINKS', 'RESOLVE_NO_MAGICLINKS', 'TOCTOU', 'O_PATH'],
          notes: (
            <>
              <p>
                Container runtimes (<code>runc</code>, <code>crun</code>), web servers, and archive extractors routinely
                resolve untrusted relative paths inside a confined directory. Historically, they had to either{' '}
                <code>fork()</code> + <code>chroot()</code> (expensive, and requires the privileged{' '}
                <code>CAP_SYS_CHROOT</code> Linux Capability, Section 6.4.2) or walk every component manually with chained{' '}
                <code>openat(fd, comp, O_NOFOLLOW)</code> syscalls — and even that struggled with symlinks and{' '}
                <code>/proc/self/fd/N</code> <strong>magic links</strong> (special kernel objects whose internal{' '}
                <code>nd_jump_link()</code> hook jumps directly to an open file’s dentry in memory, bypassing ordinary
                text-symlink path checks).
              </p>
              <Callout kind="invariant" title="RESOLVE_BENEATH vs. RESOLVE_IN_ROOT">
                <ul>
                  <li>
                    <strong><code>RESOLVE_BENEATH</code>:</strong> Rejects (<code>EXDEV</code>) any absolute path,{' '}
                    <code>..</code>, or symlink that ever steps above <code>dirfd</code> — even temporarily (e.g.,{' '}
                    <code>../same_dir/file</code> fails!). Ideal for web servers and zip/tar extraction.
                  </li>
                  <li>
                    <strong><code>RESOLVE_IN_ROOT</code>:</strong> Interprets leading <code>/</code> and absolute
                    symlinks relative to <code>dirfd</code> (clamping <code>..</code> at <code>dirfd</code>), matching{' '}
                    <code>chroot</code> semantics safely per-syscall. Ideal for container runtimes inspecting a guest rootfs.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'openat2(2) — Linux Programmer’s Manual & Kernel Merge (Linux 5.6)',
              authors: 'Aleksa Sarai',
              year: 2020,
              note: 'Introduces struct open_how and RESOLVE_* flags to eliminate userspace path-resolution races.',
            },
          ],
        },
        {
          id: 'vfs-lookup-check',
          title: 'Retrieval Check: Why RCU-walk Scales Where REF-walk Collapses',
          subtitle: 'Verify the exact hardware/concurrency mechanism behind Linux pathname lookup scaling.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On a 128-core Linux server, 128 worker threads concurrently execute open('/var/www/static/logo.png', O_RDONLY) in a tight loop. All path components are already hot in dcache."
              prompt="Why does Linux RCU-walk scale nearly linearly across all 128 cores while REF-walk degrades severely?"
              options={[
                {
                  id: 'a',
                  label: 'RCU-walk avoids writing to intermediate dentry reference counts (d_lockref), keeping "/" and "/var" in Shared (S) CPU cache state while validating races with d_seq seqlocks',
                  detail: 'Zero shared-memory writes during intermediate traversal prevents MESI invalidation storms',
                },
                {
                  id: 'b',
                  label: 'RCU-walk bypasses the VFS layer entirely and reads ext4 extents directly from userspace via mmap',
                  detail: 'Kernel lookup is skipped once dentries are cached',
                },
                {
                  id: 'c',
                  label: 'RCU-walk acquires a single coarse reader-writer lock on the root superblock so all 128 readers share one counter',
                  detail: 'Shared reader locks avoid contention on modern CPUs',
                },
                {
                  id: 'd',
                  label: 'RCU-walk disables concurrent rename() and unlink() system calls system-wide until all open() calls finish',
                  detail: 'Global mutation freeze eliminates races',
                },
              ]}
              correctId="a"
              explanation="Every atomic increment/decrement on a shared reference count (or even a shared rwlock reader counter!) requires transitioning the cache line to Exclusive/Modified (M) state, bouncing that cache line across all 128 cores over the interconnect. RCU-walk traverses '/', '/var', '/var/www', '/var/www/static' purely read-only inside rcu_read_lock(), checking per-dentry d_seq seqlocks to detect concurrent renames and only acquiring a reference on the final target dentry."
            />
          ),
          terms: ['RCU-walk', 'REF-walk', 'MESI cache-line bouncing', 'd_seq', 'd_lockref'],
          notes: (
            <p>
              Notice why option C is also a classic concurrency trap from Chapter 5: even a "reader-shared" rwlock
              atomically increments a shared reader count on every acquisition, causing the exact same cache-line
              bouncing as a spinlock! True read-side scalability requires <strong>zero shared writes</strong> — which
              is the defining property of RCU + seqlocks.
            </p>
          ),
        },
      ],
    },
  ],
};
