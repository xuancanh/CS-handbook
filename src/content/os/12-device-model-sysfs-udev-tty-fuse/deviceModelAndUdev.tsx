import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';

function DeviceClassesSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Character device files, Block device files, and Network interfaces in Unix and Linux"
    >
      {/* Card 1: Character */}
      <rect x="12" y="10" width="262" height="198" rx="9" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="143" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Character Devices (c)
      </text>
      <text x="143" y="48" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unbuffered Byte Stream · Sequential
      </text>
      <rect x="26" y="60" width="234" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="143" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        crw-rw-rw- 1, 3 /dev/null
      </text>
      <text x="143" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        crw--w---- 136, 0 /dev/pts/0
      </text>
      <text x="26" y="124" fontSize="8.4" fill="var(--text-secondary)">• No page cache or block scheduler</text>
      <text x="26" y="142" fontSize="8.4" fill="var(--text-secondary)">• No random lseek() on streams</text>
      <text x="26" y="160" fontSize="8.4" fill="var(--text-secondary)">• Examples: TTY, /dev/urandom,</text>
      <text x="26" y="175" fontSize="8.4" fill="var(--text-secondary)">  /dev/fuse, /dev/kvm, GPUs</text>
      <text x="143" y="196" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        read()/write() → direct driver op
      </text>

      {/* Card 2: Block */}
      <rect x="289" y="10" width="262" height="198" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Block Devices (b)
      </text>
      <text x="420" y="48" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fixed-Sector · Random Access
      </text>
      <rect x="303" y="60" width="234" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="420" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        brw-rw---- 259, 0 /dev/nvme0n1
      </text>
      <text x="420" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        brw-rw----   8, 0 /dev/sda
      </text>
      <text x="303" y="124" fontSize="8.4" fill="var(--text-secondary)">• Backed by blk-mq &amp; Page Cache</text>
      <text x="303" y="142" fontSize="8.4" fill="var(--text-secondary)">• Random seekable 512B/4KiB LBAs</text>
      <text x="303" y="160" fontSize="8.4" fill="var(--text-secondary)">• Mountable by filesystems (ext4,</text>
      <text x="303" y="175" fontSize="8.4" fill="var(--text-secondary)">  XFS) or opened via O_DIRECT</text>
      <text x="420" y="196" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        read()/write() → VFS + blk-mq
      </text>

      {/* Card 3: Network */}
      <rect x="566" y="10" width="262" height="198" rx="9" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="697" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Network Interfaces (No /dev!)
      </text>
      <text x="697" y="48" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Packet Boundaries · Socket API
      </text>
      <rect x="580" y="60" width="234" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="697" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        eth0 / ens5 (struct net_device)
      </text>
      <text x="697" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        /sys/class/net/eth0 (ifindex=2)
      </text>
      <text x="580" y="124" fontSize="8.4" fill="var(--text-secondary)">• Packet-framed, async RX push</text>
      <text x="580" y="142" fontSize="8.4" fill="var(--text-secondary)">• Multiplexed across L3/L4 flows</text>
      <text x="580" y="160" fontSize="8.4" fill="var(--text-secondary)">• Accessed via socket(), bind(),</text>
      <text x="580" y="175" fontSize="8.4" fill="var(--text-secondary)">  sendmsg() &amp; Netlink/ethtool</text>
      <text x="697" y="196" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        No /dev node → socket + netns
      </text>
    </svg>
  );
}

function SysfsDevtmpfsUdevSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux device model pipeline from hardware bus enumeration through kobject, sysfs, devtmpfs, NETLINK_KOBJECT_UEVENT, and systemd-udevd"
    >
      <defs>
        <marker id="udev-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="udev-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="udev-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Kernel Layer */}
      <rect x="14" y="12" width="812" height="104" rx="9" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        KERNEL SPACE (Ring 0) — Hardware Enumeration, Device Model &amp; devtmpfs
      </text>

      <rect x="26" y="42" width="166" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="109" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">1. Bus Enumeration</text>
      <text x="109" y="76" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">ACPI / DT / PCIe ECAM</text>
      <text x="109" y="90" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">BAR MMIO + driver probe()</text>

      <path d="M 194 72 L 222 72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#udev-arr-acc)" />

      <rect x="226" y="42" width="176" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="314" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">2. kobject &amp; sysfs</text>
      <text x="314" y="76" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">/sys/devices/pci0000:00</text>
      <text x="314" y="90" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">/sys/class/block/nvme0n1</text>

      <path d="M 404 72 L 432 72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#udev-arr-acc)" />

      <rect x="436" y="42" width="174" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">3. devtmpfs Node</text>
      <text x="523" y="76" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">/dev/nvme0n1 (259:0)</text>
      <text x="523" y="90" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Default root:disk 0660</text>

      <path d="M 612 72 L 640 72" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#udev-arr-pur)" />

      <rect x="644" y="42" width="168" height="60" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="728" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">4. kobject_uevent()</text>
      <text x="728" y="76" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">ACTION=add MAJOR=259</text>
      <text x="728" y="90" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">NETLINK_KOBJECT_UEVENT</text>

      {/* Boundary line */}
      <line x1="20" y1="128" x2="820" y2="128" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="5 3" />
      <path d="M 728 104 L 728 148" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#udev-arr-pur)" />
      <text x="615" y="142" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Async Netlink Multicast Socket
      </text>

      {/* Userspace Layer */}
      <rect x="14" y="148" width="812" height="68" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="166" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        USER SPACE (Ring 3) — systemd-udevd Policy, Probing &amp; Persistent Symlinks
      </text>

      <rect x="598" y="174" width="214" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="705" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">5. systemd-udevd</text>
      <text x="705" y="201" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Reads /sys + blkid + rules.d</text>

      <path d="M 596 191 L 546 191" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#udev-arr-ok)" />

      <rect x="302" y="174" width="240" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="422" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">6. Stable Symlinks &amp; ACLs</text>
      <text x="422" y="201" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">/dev/disk/by-uuid/... chmod/chown</text>

      <path d="M 300 191 L 250 191" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#udev-arr-ok)" />

      <rect x="26" y="174" width="220" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="136" y="189" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">7. Notify Daemons (libudev)</text>
      <text x="136" y="201" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">systemd-mount · LVM · multipath</text>
    </svg>
  );
}

export const deviceModelAndUdevTopic: Topic = {
  id: 'device-model-and-udev',
  number: '8.1',
  title: 'Device Abstractions, Bus Enumeration & Userspace Hotplug (sysfs, devtmpfs, udev)',
  summary:
    'From major/minor device files and terminal mode intuition to ACPI/Device Tree/PCIe BAR discovery, the Linux kobject/sysfs device model, Netlink uevents, and solving hotplug naming races.',
  status: 'ready',
  sections: [
    {
      id: 'device-files-major-minor-terminals',
      number: '8.1.1',
      title: 'Device Files (Char vs. Block vs. Net), Major/Minor Numbers & Terminal Modes',
      depth: 'concept',
      summary:
        'Build a concrete first-principles mental model of how Unix exposes hardware as inode-backed character and block files, why network NICs reject /dev, and how terminals switch between line-edited and raw byte streams.',
      prerequisites: ['Chapter 2 (File Descriptors)', 'Chapter 6 (VFS Inodes & Block Layer)'],
      terms: [
        'Character Device',
        'Block Device',
        'Major & Minor Numbers (dev_t)',
        'Special Device File (mknod)',
        'Canonical vs. Raw Terminal Mode',
      ],
      slides: [
        {
          id: 'char-block-net-taxonomy',
          title: 'Everything Is a File — Except When It’s a Stream, a Block, or a Packet',
          subtitle: 'Why /dev/tty0 and /dev/nvme0n1 are filesystem inodes, while eth0 has no /dev node at all',
          tag: 'Concept · Device Classes',
          fragments: 3,
          takeaway:
            'Unix splits devices into sequential Character byte streams (c), cached random-access Block arrays (b), and socket-addressed Network interfaces (which skip /dev because packets lack file-offset semantics).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DeviceClassesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Character (<code>c</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Reads and writes flow directly to the driver&rsquo;s <code>file_operations</code> methods one
                      stream at a time. Examples: <strong>Teletypewriter (TTY)</strong> terminals, keyboards, serial
                      ports (<code>/dev/ttyS0</code>), <code>/dev/urandom</code>, and virtual subsystems like{' '}
                      <code>/dev/kvm</code> or <code>/dev/fuse</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Block (<code>b</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Exposes a random-access array of fixed sectors (512 B / 4 KiB{' '}
                      <strong>Logical Block Addresses, LBAs</strong>) backed by the{' '}
                      <strong>Virtual File System (VFS) Page Cache</strong> and <code>blk-mq</code> (multi-queue
                      block I/O scheduler, Chapter 6). Seeking to byte offset 1,048,576 works identically on{' '}
                      <code>/dev/nvme0n1</code> or a regular file, or with <code>O_DIRECT</code> (bypassing page cache).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Network (No <code>/dev</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Network Interface Cards (NICs) receive asynchronous frames for hundreds of sockets simultaneously
                      and require L3/L4 protocol framing (IP/TCP)—not byte offsets. Thus Linux exposes them via{' '}
                      <code>socket()</code> and <code>/sys/class/net/</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three panels of the diagram above from left to right to see how Unix separates device
                semantics even though both Character and Block devices live inside <code>/dev</code>:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 — Character Devices (<code>c</code>):</strong> Unlike a regular file on{' '}
                  <code>ext4</code>, a special device inode in <code>/dev</code> holds <strong>zero data blocks</strong>{' '}
                  on disk. Its <code>i_mode</code> marks it <code>S_IFCHR</code> and stores a 32-bit device ID{' '}
                  <code>i_rdev</code>. Reads and writes bypass the Page Cache and invoke the driver&rsquo;s{' '}
                  <code>file_operations</code> directly on an unbuffered byte stream—so random <code>lseek()</code> is
                  meaningless on serial lines, Teletypewriter (TTY) terminals, or <code>/dev/urandom</code>.
                </li>
                <li>
                  <strong>Panel 2 — Block Devices (<code>b</code>):</strong> Marked <code>S_IFBLK</code>, devices like{' '}
                  <code>/dev/nvme0n1</code> and <code>/dev/sda</code> expose fixed-size 512 B or 4 KiB{' '}
                  <strong>Logical Block Addresses (LBAs)</strong>. The Virtual File System (VFS) routes I/O through the{' '}
                  <strong>Page Cache</strong> and <code>blk-mq</code> (multi-queue block layer), allowing random{' '}
                  <code>lseek()</code>, filesystem mounting (<code>ext4</code>, <code>XFS</code>), or raw cache-bypass
                  via <code>O_DIRECT</code>.
                </li>
                <li>
                  <strong>Panel 3 — Network Interfaces (No <code>/dev</code> node):</strong> A NIC like <code>eth0</code>{' '}
                  (<code>struct net_device</code>, visible at <code>/sys/class/net/eth0</code>) receives asynchronous
                  packets for hundreds of concurrent L3/L4 flows at once. Because packets have no byte-offset file
                  cursor, Linux rejects <code>/dev</code> inodes here and exposes NICs via <code>socket()</code>,{' '}
                  <code>bind()</code>, <code>sendmsg()</code>, and network namespaces (<code>netns</code>).
                </li>
              </ul>
              <Callout kind="invariant" title="File Descriptor Table Meets Device Drivers">
                Opening <code>/dev/null</code> or <code>/dev/nvme0n1</code> still allocates a normal{' '}
                <code>struct file</code> in your process&rsquo;s file descriptor table (Chapter 2), except its{' '}
                <code>f_op</code> function pointer table is swapped during <code>open()</code> to the registered
                character or block driver&rsquo;s handlers!
              </Callout>
            </>
          ),
          terms: ['Character Device', 'Block Device', 'Special Device File (mknod)'],
        },
        {
          id: 'major-minor-dev-t-worked',
          title: 'Inside dev_t: Major & Minor Numbers (Hand-Traced ls -l /dev)',
          subtitle: 'How the VFS resolves a pathname string like /dev/nvme0n1p1 into an exact kernel driver and unit',
          tag: 'Concept · Device Addressing',
          fragments: 2,
          takeaway:
            'The 32-bit dev_t pairs a Major number (which driver subsystem handles the device) with a Minor number (which specific drive, partition, or pseudo-terminal instance inside that driver).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="Linux 32-bit dev_t Encoding (MKDEV(major, minor) in <linux/kdev_t.h>)"
                wordWidthLabel="32-bit dev_t"
                segments={[
                  {
                    id: 'major',
                    bits: '31:20',
                    name: 'Major (12 bits)',
                    value: '0..4095',
                    widthWeight: 3,
                    tone: 'accent',
                    description:
                      'Identifies the device driver class (e.g., 1 = memory/null/zero, 8 = SCSI/SATA disks, 136..143 = Unix98 PTY slaves, 259 = dynamic blockext / NVMe).',
                    hardwareEffect: 'VFS looks up Major in chrdevs[] or bdev_map to locate struct file_operations / block_device_operations.',
                  },
                  {
                    id: 'minor',
                    bits: '19:0',
                    name: 'Minor (20 bits)',
                    value: '0..1,048,575',
                    widthWeight: 5,
                    tone: 'ok',
                    description:
                      'Passed directly into the driver to distinguish individual device instances or sub-partitions (e.g., 8:0 = sda, 8:1 = sda1, 8:16 = sdb).',
                    hardwareEffect: 'Driver reads iminor(inode) inside open() to index its internal device table (max 1M minors per major).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Worked Example: Reading <code>ls -l /dev</code>
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-subtle)',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border)',
                        lineHeight: 1.5,
                      }}
                    >
                      <div>crw-rw-rw- 1 root root   1,   3 /dev/null</div>
                      <div>crw-rw-rw- 1 root root   1,   5 /dev/zero</div>
                      <div>crw-rw-rw- 1 root tty    5,   2 /dev/ptmx</div>
                      <div>brw-rw---- 1 root disk   8,   0 /dev/sda</div>
                      <div>brw-rw---- 1 root disk   8,   1 /dev/sda1</div>
                      <div>brw-rw---- 1 root disk 259,   0 /dev/nvme0n1</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Filenames Are Just Convenience Labels
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The kernel does <em>not</em> care what you name a device file! If root runs{' '}
                      <code>mknod /tmp/secret_disk b 8 0</code> (make special device node), opening{' '}
                      <code>/tmp/secret_disk</code> gives direct raw access to <code>/dev/sda</code>—which is why
                      container runtimes mount <code>/dev</code> with <code>nodev</code> (forbid opening device nodes)
                      inside unprivileged mounts and filter device cgroups (<code>devices</code> eBPF in cgroup v2).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the <code>BitField</code> diagram and the <code>ls -l /dev</code> table above to trace how Linux
                turns a pathname into an exact driver callback:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Unpacking the 32-bit <code>dev_t</code> BitField:</strong> Bits <code>31:20</code>{' '}
                  (12 bits, values <code>0..4095</code>) encode the <strong>Major</strong> number, which VFS looks up in{' '}
                  <code>chrdevs[]</code> or <code>bdev_map</code> to pick the driver class. Bits <code>19:0</code>{' '}
                  (20 bits, values <code>0..1,048,575</code>) encode the <strong>Minor</strong> number, read inside the
                  driver via <code>iminor(inode)</code> to select a specific disk, partition, or terminal instance.
                </li>
                <li>
                  <strong>Step 2 — Worked <code>MKDEV(major, minor)</code> Math:</strong> The macro packs{' '}
                  <code>(major &lt;&lt; 20) | minor</code>. For <code>/dev/sda1</code> (Major <code>8</code>, Minor{' '}
                  <code>1</code>), <code>dev_t = (8 &lt;&lt; 20) | 1 = 0x00800001</code>. For <code>/dev/nvme0n1</code>{' '}
                  (Major <code>259</code>, Minor <code>0</code>), <code>dev_t = (259 &lt;&lt; 20) | 0 = 0x10300000</code>.
                </li>
                <li>
                  <strong>Step 3 — Worked <code>ls -l /dev</code> Comparison:</strong> Look at Fragment 1: notice{' '}
                  <code>/dev/null</code> (<code>1, 3</code>) and <code>/dev/zero</code> (<code>1, 5</code>) share{' '}
                  <strong>Major 1</strong> (the kernel memory char driver) and differ only by Minor;{' '}
                  <code>/dev/sda</code> (<code>8, 0</code>) and <code>/dev/sda1</code> (<code>8, 1</code>) share SCSI
                  disk <strong>Major 8</strong> (whole disk vs. partition 1); and <code>/dev/ptmx</code> sits at{' '}
                  <code>5, 2</code>.
                </li>
                <li>
                  <strong>Step 4 — Security Consequence (Fragment 2):</strong> Because VFS binds purely on{' '}
                  <code>(type, major, minor)</code> rather than filename, running <code>mknod /tmp/secret_disk b 8 0</code>{' '}
                  creates a backdoor to <code>/dev/sda</code>—hence <code>nodev</code> mounts and cgroup v2 device
                  filtering in containers.
                </li>
              </ul>
              <Callout kind="production" title="Dynamic Majors Prevent Global Collisions">
                Historically Linux assigned static majors (like <code>8</code> for SCSI disks). With hundreds of NVMe
                namespaces, GPUs, and virtual devices, modern drivers call <code>alloc_chrdev_region()</code> or{' '}
                <code>blk_alloc_ext_minor()</code> (major <code>259</code>) dynamically at probe time and let{' '}
                <code>devtmpfs</code> + <code>udev</code> populate <code>/dev</code> automatically.
              </Callout>
            </>
          ),
          terms: ['Major & Minor Numbers (dev_t)', 'Special Device File (mknod)'],
        },
        {
          id: 'terminals-raw-vs-canonical-intuition',
          title: 'First-Principles Terminal Intuition: Canonical vs. Raw Mode',
          subtitle: 'Why typing Backspace works in cat, yet vim and ssh react to every single keypress immediately',
          tag: 'Concept · Terminal I/O',
          fragments: 2,
          takeaway:
            'A TTY character device inserts an in-kernel line-editing stage between hardware/PTY bytes and your process: Canonical mode buffers whole lines and turns Ctrl-C into signals; Raw mode delivers every raw byte instantly.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Canonical Mode (Default Shell / <code>cat</code>)
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Suppose you run <code>cat</code> and type <code>h</code> <code>e</code> <code>l</code>{' '}
                    <code>x</code> <code>Backspace</code> <code>l</code> <code>o</code> <code>Enter</code>. Does{' '}
                    <code>cat</code> implement Backspace editing? <strong>No!</strong>
                  </p>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div>Kernel buffers: &quot;helx&quot; → Backspace erases &apos;x&apos;</div>
                    <div>On &apos;\n&apos;: read(0) wakes once → returns &quot;hello\n&quot;</div>
                    <div style={{ color: 'var(--danger)' }}>On Ctrl-C (0x03): kernel sends SIGINT!</div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Raw Mode (<code>vim</code> / <code>htop</code> / <code>ssh</code>)
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Full-screen Terminal User Interfaces (TUIs) and remote SSH clients cannot wait for{' '}
                    <code>Enter</code> and must receive arrow keys, <code>Esc</code>, and even <code>Ctrl-C</code> as
                    literal bytes to forward or interpret themselves.
                  </p>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div>cfmakeraw(&amp;termios) clears ICANON (line edit), ECHO, ISIG (signals)</div>
                    <div>read(0) wakes on every single byte (VMIN=1 min bytes)</div>
                    <div style={{ color: 'var(--ok)' }}>Ctrl-C (0x03) delivered as byte 0x03!</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast the two terminal panels step by step to see where keyboard intelligence actually lives:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Tracing the Canonical <code>helx</code> + Backspace Example (Fragment 1):</strong>{' '}
                  When you start <code>cat</code>, it immediately blocks inside <code>read(0, buf, 4096)</code>. As you
                  type <code>h</code>, <code>e</code>, <code>l</code>, <code>x</code>, the kernel terminal layer collects
                  those bytes in an in-kernel line buffer and echoes them back to your screen—<code>cat</code> has not
                  woken up yet! When you press <code>Backspace</code>, the <em>kernel</em> pops <code>&apos;x&apos;</code>{' '}
                  from its buffer and erases it visually. Typing <code>l</code>, <code>o</code>, <code>Enter</code>{' '}
                  appends <code>&quot;lo\n&quot;</code> and finally wakes <code>cat</code>&rsquo;s <code>read(0)</code>{' '}
                  with the clean string <code>&quot;hello\n&quot;</code>. Pressing <code>Ctrl-C</code> (<code>0x03</code>)
                  instead flushes the line and delivers <code>SIGINT</code>.
                </li>
                <li>
                  <strong>Step 2 — Tracing Raw Mode for TUIs and Remote Shells (Fragment 2):</strong> Programs like{' '}
                  <code>vim</code>, <code>htop</code>, and <code>ssh</code> cannot wait for <code>Enter</code>—and{' '}
                  <code>ssh</code> must forward <code>Ctrl-C</code> to the remote host rather than killing itself! Calling{' '}
                  <code>cfmakeraw(&amp;termios)</code> disables canonical line buffering (<code>ICANON</code>), kernel
                  echo (<code>ECHO</code>), and signal conversion (<code>ISIG</code>), setting <code>VMIN=1</code> so{' '}
                  <code>read(0)</code> returns on every single byte, including raw <code>0x03</code>.
                </li>
                <li>
                  <strong>Step 3 — Where the Line Editor Lives (Preview of 8.2.1):</strong> Your terminal window
                  (iTerm2, GNOME Terminal) does <em>not</em> edit lines—it simply forwards keystrokes into the kernel
                  terminal layer (specifically the <code>n_tty</code> line discipline attached to a virtual software
                  terminal pair called a Pseudoterminal, which we unpack in Section 8.2.1).
                </li>
              </ul>
            </>
          ),
          terms: ['Canonical vs. Raw Terminal Mode'],
        },
        {
          id: 'check-device-basics',
          title: 'Retrieval Check: Device Classes & Major/Minor Numbers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Block devices route through VFS Page Cache and blk-mq; Character devices stream directly to driver handlers; Network interfaces use socket/netns rather than /dev inodes.',
          visual: (
            <CheckQuestion
              scenario="An engineer runs ls -l /dev on a Linux host and observes brw-rw---- 1 root disk 259, 0 /dev/nvme0n1 and crw-rw-rw- 1 root root 1, 3 /dev/null, while eth0 does not appear anywhere in /dev."
              prompt="Which statement accurately explains why /dev/nvme0n1 and eth0 are exposed differently by the Linux kernel?"
              options={[
                {
                  id: 'a',
                  label: 'eth0 has Major=0, Minor=0 so devtmpfs hides it from directory listings unless mknod is run',
                  detail: 'A 0/0 character device is an OverlayFS whiteout, not a network interface.',
                },
                {
                  id: 'b',
                  label: 'Block devices (259,0) support random-access fixed sectors via the Page Cache & blk-mq, whereas NICs handle packet-framed async traffic multiplexed across sockets rather than file offsets',
                  detail: 'Network devices live in struct net_device (/sys/class/net) and are scoped per network namespace.',
                },
                {
                  id: 'c',
                  label: 'Character devices like /dev/null always bypass the VFS file descriptor table and write straight to PCIe MMIO',
                  detail: '/dev/null still uses a standard process fd and struct file with character file_operations.',
                },
                {
                  id: 'd',
                  label: 'The Minor number (259) identifies the NVMe kernel driver, while Major (0) identifies the first namespace',
                  detail: 'Major identifies the driver class (259 = blkext/NVMe); Minor identifies the specific unit/partition.',
                },
              ]}
              correctId="b"
              explanation="Block devices (type 'b', here major 259 minor 0) expose seekable fixed-size sectors integrated with the Page Cache and blk-mq. Network interfaces transmit discrete packets concurrently for many connections, so Linux exposes them via the socket API and network namespaces rather than /dev byte-offset inodes."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>(b)</strong> is correct and why the other three choices fail:
              </p>
              <ul>
                <li>
                  <strong>Why (b) is right:</strong> <code>/dev/nvme0n1</code> is a block device (<code>b</code>, major{' '}
                  <code>259</code>, minor <code>0</code>) exposing seekable LBAs through the VFS Page Cache and{' '}
                  <code>blk-mq</code>, whereas <code>eth0</code> handles concurrent L3/L4 packet streams and lives in{' '}
                  <code>struct net_device</code> (<code>/sys/class/net</code>) scoped to a network namespace.
                </li>
                <li>
                  <strong>Why (a), (c), and (d) fail:</strong> A <code>0/0</code> character device is an OverlayFS
                  whiteout marker, not a hidden NIC; <code>/dev/null</code> still uses a normal process FD and{' '}
                  <code>struct file</code> with character <code>file_operations</code>; and in <code>259, 0</code>,{' '}
                  <code>259</code> is the <em>Major</em> (driver class) while <code>0</code> is the <em>Minor</em>{' '}
                  (specific namespace/unit).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'bus-discovery-sysfs-udev',
      number: '8.1.2',
      title: 'Bus Discovery (ACPI/DT/PCIe), kobject/sysfs, devtmpfs, udev & Hotplug Races',
      depth: 'internals',
      summary:
        'Trace how firmware and buses enumerate hardware, how Linux unifies buses/drivers/devices via kobject and sysfs, why Netlink beats ioctl for hotplug events, and how udev resolves async probe naming races.',
      prerequisites: ['Section 8.1.1 (Device Files & dev_t)', 'Chapter 7 (MMIO, DMA & Boot)'],
      terms: [
        'ACPI & Device Tree (FDT)',
        'PCIe ECAM & BARs',
        'kobject & sysfs (/sys)',
        'devtmpfs',
        'systemd-udevd & NETLINK_KOBJECT_UEVENT',
        'ioctl vs. Netlink',
      ],
      slides: [
        {
          id: 'acpi-dt-pcie-enumeration',
          title: 'How the Kernel Discovers Hardware: ACPI, Device Tree & PCIe BARs',
          subtitle: 'Non-discoverable SoC buses need firmware tables; PCIe and USB are self-describing via configuration headers',
          tag: 'Internals · Bus Discovery',
          fragments: 3,
          takeaway:
            'SoC platforms pass static hardware maps via ACPI or Flattened Device Tree (FDT); PCIe ECAM probes self-describing Vendor/Device IDs and assigns physical MMIO Base Address Registers (BARs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ borderLeft: '3px solid var(--accent)', background: 'var(--bg-subtle)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  Why Can&rsquo;t the OS Hardcode Device Addresses at Boot?
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  A single Linux kernel image must boot on millions of different laptops, cloud VMs, and embedded
                  boards—it cannot hardcode where your NVMe SSD, NIC, or serial port sits in physical memory. Blindly
                  probing arbitrary physical addresses can trigger hardware bus faults, so the OS must either read a
                  static hardware map from firmware (<strong>ACPI</strong> or <strong>Device Tree</strong>) or scan a
                  self-describing bus (<strong>PCIe</strong>).
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Non-Discoverable Buses: ACPI &amp; FDT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Embedded <strong>System-on-Chip (SoC)</strong> peripherals—like <strong>UART</strong>{' '}
                      (Universal Asynchronous Receiver-Transmitter serial ports), <strong>I2C</strong>{' '}
                      (Inter-Integrated Circuit sensor buses), and interrupt lines—cannot self-report. Firmware passes
                      either <strong>ACPI</strong> (Advanced Configuration and Power Interface) tables—such as the{' '}
                      <strong>DSDT</strong> (Differentiated System Description Table, device addresses) and{' '}
                      <strong>MADT</strong> (Multiple APIC Description Table, CPUs &amp; interrupts)—on x86-64/ARM64
                      servers, or a <strong>Flattened Device Tree (FDT, <code>.dtb</code>)</strong> on embedded
                      ARM/RISC-V listing MMIO bases, IRQs, and <code>compatible</code> strings.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Discoverable PCIe ECAM &amp; BARs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      PCIe switches and endpoints are self-describing: the kernel scans{' '}
                      <strong>Enhanced Configuration Access Mechanism (ECAM)</strong> memory at{' '}
                      <code>Bus:Device.Function</code> (BDF), reads <code>VendorID:DeviceID</code>, and sizes{' '}
                      <strong>Base Address Registers (BAR0..BAR5)</strong> by writing all-<code>1</code>s to learn how
                      much physical MMIO aperture each device needs before assigning non-overlapping host physical ranges.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Unified Driver Match → <code>probe()</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Linux models every bus with three structs: <code>struct bus_type</code>,{' '}
                      <code>struct device</code>, and <code>struct device_driver</code>. When a device or driver
                      registers, the bus core runs <code>bus-&gt;match(dev, drv)</code> (comparing PCI IDs or DT{' '}
                      <code>compatible</code>) and invokes <code>drv-&gt;probe(dev)</code> to map BARs (
                      <code>ioremap</code>, mapping physical MMIO into kernel virtual memory), register IRQs, and expose
                      a class interface.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three discovery mechanisms in order to see how Linux turns raw silicon into bound
                kernel drivers:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Non-Discoverable Firmware Tables (ACPI vs. Device Tree):</strong> Fixed SoC
                  controllers (UART, I2C, GPIO) lack standard ID registers, so probing random physical addresses risks
                  machine checks. On servers and PCs, BIOS/UEFI hands the kernel <strong>ACPI</strong> tables—chiefly{' '}
                  <strong>MADT</strong> (enumerating CPU cores and APIC/GIC interrupt controllers) and{' '}
                  <strong>DSDT</strong> (AML bytecode describing onboard devices and addresses). On embedded ARM/RISC-V
                  boards, the bootloader passes a <strong>Flattened Device Tree (<code>.dtb</code>)</strong> blob whose{' '}
                  <code>compatible = &quot;vendor,chip&quot;</code> strings match kernel drivers.
                </li>
                <li>
                  <strong>Step 2 — Self-Describing PCIe ECAM &amp; BAR Sizing:</strong> For plug-in PCIe cards (NVMe,
                  NICs, GPUs), the kernel scans memory-mapped <strong>ECAM</strong> configuration space across{' '}
                  <code>Bus:Device.Function</code> addresses. Reading <code>0xFFFF</code> means an empty slot; a valid{' '}
                  <code>VendorID:DeviceID</code> identifies the card. Writing all-<code>1</code>s to{' '}
                  <code>BAR0..BAR5</code> and reading back which low bits stay <code>0</code> reveals the aperture size
                  (e.g., 16 MiB), allowing the OS to program non-overlapping physical MMIO ranges.
                </li>
                <li>
                  <strong>Step 3 — Unified <code>bus_type</code> Match &amp; Single-Owner <code>probe()</code>:</strong>{' '}
                  Whether discovered via ACPI, DT, or PCIe, every device enters Linux&rsquo;s unified driver model.{' '}
                  <code>bus-&gt;match(dev, drv)</code> pairs device and driver, then <code>drv-&gt;probe(dev)</code>{' '}
                  calls <code>ioremap()</code> on BARs and claims IRQs. At most <strong>one</strong> driver binds to a{' '}
                  <code>struct device</code> (<code>dev-&gt;driver</code>)—which is why VFIO/DPDK must unbind the
                  kernel driver via <code>/sys/bus/pci/devices/&lt;BDF&gt;/driver/unbind</code> before binding{' '}
                  <code>vfio-pci</code> (Chapter 10).
                </li>
              </ul>
            </>
          ),
          terms: ['ACPI & Device Tree (FDT)', 'PCIe ECAM & BARs'],
        },
        {
          id: 'kobject-sysfs-devtmpfs-udev',
          title: 'kobject, sysfs, devtmpfs & systemd-udevd Hotplug Pipeline',
          subtitle: 'Separating kernel device state (/sys) and minimal /dev creation (devtmpfs) from userspace naming policy (udev)',
          tag: 'Internals · Device Model',
          fragments: 2,
          takeaway:
            'The kernel owns device discovery, reference counting (kobject), topology export (/sys), and raw /dev nodes (devtmpfs); systemd-udevd subscribes to NETLINK_KOBJECT_UEVENT to enforce permissions and stable symlinks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SysfsDevtmpfsUdevSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      <code>kobject</code>, <code>kset</code> &amp; <code>sysfs</code> (<code>/sys</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every <code>struct device</code> embeds a <code>struct kobject</code> (<strong>kernel object</strong>)
                      grouped in a <code>kset</code> (<strong>object set</strong>) providing atomic <code>kref</code>{' '}
                      (<strong>kernel reference counting</strong>) and a directory in <code>sysfs</code> (the{' '}
                      <strong>system filesystem</strong> mounted at <code>/sys</code>). Subsystems expose physical
                      topology under <code>/sys/devices/</code> and logical views under <code>/sys/class/</code> (e.g.{' '}
                      <code>net</code>, <code>block</code>, <code>tty</code>), where attribute files call kernel{' '}
                      <code>show()</code>/<code>store()</code> handlers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Both <code>devtmpfs</code> AND <code>udev</code>?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Before <code>devtmpfs</code> (the kernel-managed temporary device filesystem at <code>/dev</code>),
                      early boot couldn&rsquo;t open <code>/dev/console</code> until a userspace daemon ran! Today, the
                      kernel creates <code>/dev/*</code> immediately in <code>devtmpfs</code> so PID 1 boots reliably,
                      while <code>udev</code> (<code>systemd-udevd</code>, the userspace device manager) listens on{' '}
                      <code>NETLINK_KOBJECT_UEVENT</code> to run policy: <code>chmod</code>/<code>chown</code>,
                      multipath setup, firmware loading, and persistent <code>/dev/disk/by-*</code> symlinks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all <strong>7 numbered steps</strong> of <code>SysfsDevtmpfsUdevSvg</code> from top-left across
                Ring 0 and down into Ring 3:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Bus Enumeration (Ring 0):</strong> Firmware tables (ACPI/DT) or PCIe ECAM discover
                  the hardware, allocate BAR MMIO windows, and invoke <code>driver-&gt;probe()</code>.
                </li>
                <li>
                  <strong>Step 2 — <code>kobject</code> &amp; <code>sysfs</code> (Ring 0):</strong> Registering the{' '}
                  <code>struct device</code> initializes its embedded <code>kobject</code> (with atomic{' '}
                  <code>kref</code> refcounting so hot-unplug never frees memory while a process has a{' '}
                  <code>/sys</code> file open), populating <code>/sys/devices/pci0000:00/...</code> and a logical symlink
                  under <code>/sys/class/block/nvme0n1</code>.
                </li>
                <li>
                  <strong>Step 3 — <code>devtmpfs</code> Node (Ring 0):</strong> The kernel immediately creates{' '}
                  <code>/dev/nvme0n1</code> (<code>259:0</code>) with conservative defaults (<code>root:disk 0660</code>)
                  so early boot (PID 1 / initramfs) can mount root before any userspace daemon starts.
                </li>
                <li>
                  <strong>Step 4 — <code>kobject_uevent()</code> (Ring 0 → Ring 3 Boundary):</strong> The kernel packs
                  key-value metadata (<code>ACTION=add</code>, <code>MAJOR=259</code>, <code>MINOR=0</code>) and
                  broadcasts it over an async <code>NETLINK_KOBJECT_UEVENT</code> multicast socket.
                </li>
                <li>
                  <strong>Step 5 — <code>systemd-udevd</code> (Ring 3):</strong> Wakes on the Netlink message, reads
                  hardware attributes from <code>/sys</code>, invokes userspace probers such as <code>blkid</code> to
                  read partition UUIDs, and matches <code>/etc/udev/rules.d/</code>.
                </li>
                <li>
                  <strong>Step 6 — Stable Symlinks &amp; ACLs (Ring 3):</strong> Applies final <code>chmod</code>/
                  <code>chown</code> permissions on <code>/dev/nvme0n1</code> and creates deterministic symlinks like{' '}
                  <code>/dev/disk/by-uuid/...</code> and <code>/dev/disk/by-id/...</code>.
                </li>
                <li>
                  <strong>Step 7 — Notify Daemons (Ring 3):</strong> Re-emits an enriched <code>libudev</code> event so
                  higher-level services (<code>systemd-mount</code>, LVM, multipath) act only after rules complete.
                </li>
              </ul>
              <Callout kind="production" title="Kernel Owns Mechanism; Userspace Owns Policy">
                Never put complex naming heuristics (like reading filesystem UUIDs or WWIDs) inside Ring 0! By pushing
                device probing and symlink creation into <code>systemd-udevd</code>, a malformed partition table or
                custom naming rule in <code>/etc/udev/rules.d/</code> cannot panic the kernel.
              </Callout>
            </>
          ),
          terms: ['kobject & sysfs (/sys)', 'devtmpfs', 'systemd-udevd & NETLINK_KOBJECT_UEVENT'],
        },
        {
          id: 'ioctl-vs-netlink-and-hotplug-races',
          title: 'Control Planes: ioctl vs. Netlink — and Solving Hotplug Naming Races',
          subtitle: 'Why modern Linux subsystems prefer Netlink TLVs over ioctl, and why /dev/sdX breaks in production',
          tag: 'Internals · Control & Races',
          fragments: 2,
          takeaway:
            'ioctl is synchronous and fd-scoped with fragile fixed C structs; Netlink supports async kernel-to-userspace multicast and self-describing TLV attributes. Meanwhile, async bus probing makes /dev/sdX non-deterministic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      <code>ioctl()</code> vs. <code>Netlink (AF_NETLINK)</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <strong><code>ioctl(fd, req, arg)</code> (Input/Output Control):</strong> Synchronous syscall on
                        an open fd; great for device-local control (<code>TIOCGWINSZ</code>, <code>KVM_RUN</code>,{' '}
                        <code>FUSE_DEV_IOC_BACKING_OPEN</code>), but no async multicast push and brittle binary C
                        struct ABI versioning.
                      </div>
                      <div>
                        <strong><code>Netlink</code>:</strong> Datagram socket (<code>AF_NETLINK</code>) supporting
                        kernel-initiated multicast events (<code>NETLINK_KOBJECT_UEVENT</code>,{' '}
                        <code>NETLINK_ROUTE</code>) and extensible Type-Length-Value Netlink attributes (
                        <code>nlattr</code>) across namespaces.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Hotplug Ownership &amp; Naming Race Conditions
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <strong>1. Async Probe Race:</strong> Parallel PCIe/SCSI/USB discovery means{' '}
                        <code>/dev/sda</code> and <code>/dev/sdb</code> swap across reboots—mounting{' '}
                        <code>/dev/sda1</code> in <code>/etc/fstab</code> can mount the wrong volume!
                      </div>
                      <div>
                        <strong>2. <code>devtmpfs</code> vs. <code>udev</code> Permission Race:</strong> A container or
                        service opening <code>/dev/nvme1n1</code> right after kernel <code>add</code> may hit{' '}
                        <code>EACCES</code> for ~5–20 ms until <code>udevd</code> finishes applying{' '}
                        <code>GROUP=&quot;app&quot;</code>; scripts must wait with <code>udevadm settle</code> or listen
                        for <code>bind</code>/<code>udev</code> events.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="Inspecting a Live Netlink Uevent & udev Database Entry"
                filename="udev-netlink-trace.sh"
                language="bash"
                code={`# 1. Watch live kernel (KERNEL) vs processed (UDEV) Netlink uevents
udevadm monitor --property --udev --kernel

# 2. Inspect sysfs attributes, major:minor, and persistent symlinks for nvme0n1
udevadm info --query=all --name=/dev/nvme0n1
# P: /devices/pci0000:00/.../nvme/nvme0/nvme0n1
# N: nvme0n1
# S: disk/by-id/nvme-Amazon_Elastic_Block_Store_vol0a1b2c3d
# E: MAJOR=259  MINOR=0  ID_SERIAL_SHORT=vol0a1b2c3d

# 3. Wait deterministically in provisioning scripts after hotplugging a volume
udevadm settle --timeout=10`}
                steps={[
                  {
                    title: 'Compare KERNEL vs UDEV uevents',
                    lines: [1, 2],
                    tag: 'Netlink',
                    explanation:
                      'udevadm monitor opens two AF_NETLINK sockets: KERNEL shows raw kobject_uevent() broadcasts immediately upon probe(); UDEV shows the enriched event after systemd-udevd finishes rules and symlinks.',
                  },
                  {
                    title: 'Query sysfs & persistent by-id symlinks',
                    lines: [4, 5, 6, 7, 8],
                    tag: 'sysfs + udev',
                    explanation:
                      'udevadm info prints the sysfs devpath (P:), devtmpfs node (N:), deterministic symlinks (S:), and environment tags (E:) used by /etc/fstab and CSI storage drivers.',
                  },
                  {
                    title: 'Synchronize after hotplug',
                    lines: [10, 11],
                    tag: 'Race Fix',
                    explanation:
                      'udevadm settle blocks until systemd-udevd drains its in-flight uevent queue, preventing callers from racing devtmpfs node creation against udev symlink/permission setup.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both the control-plane trade-offs and the live Netlink trace in{' '}
                <code>udev-netlink-trace.sh</code>:
              </p>
              <ul>
                <li>
                  <strong>Part 1 — Why Netlink Beats <code>ioctl()</code> for Subsystems (Fragment 1):</strong>{' '}
                  <code>ioctl(fd, req, arg)</code> requires an already-open file descriptor and passes rigid C structs,
                  so userspace cannot receive unsolicited hotplug events without polling and adding new fields breaks
                  binary ABIs. <code>AF_NETLINK</code> solves both: the kernel multicasts events asynchronously, and
                  extensible <code>nlattr</code> (Type-Length-Value) records let old parsers safely skip unknown fields.
                </li>
                <li>
                  <strong>Part 2 — Race Mode 1: Async Probe Ordering (Fragment 2):</strong> Because PCIe, SCSI, and
                  USB host controllers probe hardware in parallel, whichever drive responds first wins{' '}
                  <code>/dev/sda</code> or <code>/dev/nvme1n1</code>. Mounting raw <code>/dev/sdX</code> or{' '}
                  <code>/dev/nvmeXn1</code> names in <code>/etc/fstab</code> can silently swap volumes across reboots.
                </li>
                <li>
                  <strong>Part 3 — Race Mode 2: <code>devtmpfs</code> vs. <code>udev</code> Permission Window:</strong>{' '}
                  <code>devtmpfs</code> creates the raw device node immediately on kernel <code>add</code>, while{' '}
                  <code>systemd-udevd</code> applies <code>GROUP=&quot;app&quot;</code> and builds{' '}
                  <code>/dev/disk/by-id/...</code> ~5–20 ms later—creating a classic <code>EACCES</code>/
                  <code>ENOENT</code> race if scripts open the node prematurely.
                </li>
                <li>
                  <strong>Part 4 — Tracing <code>udev-netlink-trace.sh</code>:</strong> Step 1 of the script (
                  <code>udevadm monitor --property --udev --kernel</code>) prints the raw <code>KERNEL</code> uevent
                  next to the post-rules <code>UDEV</code> event; Step 2 (<code>udevadm info</code>) exposes the sysfs
                  path (<code>P:</code>), node (<code>N:</code>), deterministic symlinks (<code>S:</code>), and tags (
                  <code>E:</code>); Step 3 (<code>udevadm settle --timeout=10</code>) blocks until <code>udevd</code>{' '}
                  drains its queue, eliminating the permission race.
                </li>
              </ul>
              <Callout kind="pitfall" title="Classic Cloud Outage: /dev/nvme1n1 vs. /dev/nvme2n1 Swap">
                On multi-NVMe cloud instances (e.g., AWS EBS + local NVMe ephemeral SSDs), PCIe devices probe
                asynchronously at boot. Any automation hardcoding <code>/dev/nvme1n1</code> instead of{' '}
                <code>/dev/disk/by-id/nvme-Amazon_Elastic_Block_Store_vol...</code> or <code>UUID=...</code> risks
                formatting or mounting the wrong disk after a reboot!
              </Callout>
            </>
          ),
          terms: ['ioctl vs. Netlink', 'systemd-udevd & NETLINK_KOBJECT_UEVENT'],
        },
        {
          id: 'check-sysfs-udev-race',
          title: 'Retrieval Check: sysfs, devtmpfs, udev & Hotplug Races',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Kernel probe() assigns transient major:minor nodes in devtmpfs and emits NETLINK_KOBJECT_UEVENT; systemd-udevd handles userspace probing, ACLs, and deterministic by-id/by-uuid symlinks.',
          visual: (
            <CheckQuestion
              scenario="A fleet team attaches two EBS data volumes to a Linux server. After a kernel upgrade reboot, Volume A (previously /dev/nvme1n1) becomes /dev/nvme2n1 and Volume B becomes /dev/nvme1n1, causing an init script to mount the wrong filesystem."
              prompt="Why did the device names swap, and which OS mechanism prevents this permanently?"
              options={[
                {
                  id: 'a',
                  label: 'sysfs caches device names in /etc/mtab; clearing /sys/class/block before reboot locks the order',
                  detail: '/sys is an in-memory kernel kobject hierarchy regenerated on every boot, not a persistent cache.',
                },
                {
                  id: 'b',
                  label: 'ioctl(BLKRRPART) randomly shuffles NVMe major numbers; switching to static mknod fixes it',
                  detail: 'Static mknod still binds to transient probe-assigned minors.',
                },
                {
                  id: 'c',
                  label: 'devtmpfs runs udev rules inside Ring 0 before ACPI initializes PCIe BARs',
                  detail: 'devtmpfs only creates default kernel nodes; udev rules run asynchronously in Ring 3.',
                },
                {
                  id: 'd',
                  label: 'Parallel async PCIe/NVMe probing assigns minor numbers in completion order; mounting via udev-maintained /dev/disk/by-uuid/ or /dev/disk/by-id/ symlinks binds to hardware serial/FS UUID instead',
                  detail: 'systemd-udevd consumes NETLINK_KOBJECT_UEVENT, probes metadata, and builds invariant symlinks.',
                },
              ]}
              correctId="d"
              explanation="Async device probing assigns devtmpfs names (/dev/nvmeXn1, /dev/sdX) strictly in probe completion order, which varies across boots and hotplugs. systemd-udevd listens to NETLINK_KOBJECT_UEVENT, reads device serials/UUIDs, and creates deterministic /dev/disk/by-id/ and /dev/disk/by-uuid/ symlinks."
            />
          ),
          notes: (
            <>
              <p>
                Verify why <strong>(d)</strong> is the only durable production answer:
              </p>
              <ul>
                <li>
                  <strong>Why (d) is right:</strong> Parallel PCIe/NVMe discovery assigns minor numbers and{' '}
                  <code>devtmpfs</code> names in probe-completion order, which shifts whenever hardware timing or kernel
                  init order changes. <code>systemd-udevd</code> listens to <code>NETLINK_KOBJECT_UEVENT</code>, reads
                  invariant serials and filesystem UUIDs, and maintains <code>/dev/disk/by-id/</code> and{' '}
                  <code>/dev/disk/by-uuid/</code> symlinks.
                </li>
                <li>
                  <strong>Operational takeaway:</strong> In Kubernetes CSI drivers and cloud-init scripts, always mount
                  by <code>/dev/disk/by-id/</code>, <code>UUID=</code>, or <code>PARTUUID=</code>, and run{' '}
                  <code>udevadm settle</code> before opening freshly hotplugged volumes.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
