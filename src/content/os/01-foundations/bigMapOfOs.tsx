import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

function KernelArchitecturesSvg() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
            Monolithic (Linux) &amp; Hybrid (macOS XNU, Windows NT)
          </div>
          <svg
            viewBox="0 0 360 198"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.4rem' }}
            role="img"
            aria-label="Monolithic and Hybrid kernel diagram with apps in User Mode and Scheduler, Virtual Memory, File System, and Drivers all inside Kernel Mode"
          >
            {/* User Mode zone */}
            <rect x="6" y="4" width="348" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="16" y="19" fontSize="9.5" fontWeight="700" fill="var(--ok)">USER MODE</text>
            <rect x="16" y="24" width="102" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="67" y="38" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">Web Server</text>
            <rect x="128" y="24" width="102" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="179" y="38" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">Database</text>
            <rect x="240" y="24" width="104" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="292" y="38" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">Container App</text>

            {/* Boundary */}
            <line x1="6" y1="62" x2="354" y2="62" stroke="var(--warn)" strokeWidth="2" strokeDasharray="6 4" />
            <text x="180" y="59" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
              ── User / Kernel Mode Boundary (Syscall) ──
            </text>

            {/* Kernel Mode zone */}
            <rect x="6" y="72" width="348" height="120" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="16" y="88" fontSize="9.5" fontWeight="700" fill="var(--accent)">KERNEL MODE (Shared Privileged Address Space)</text>

            <rect x="16" y="96" width="158" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
            <text x="95" y="117" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">CPU Scheduler</text>

            <rect x="186" y="96" width="158" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
            <text x="265" y="117" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">Virtual Memory</text>

            <rect x="16" y="138" width="158" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
            <text x="95" y="159" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">File System</text>

            <rect x="186" y="138" width="158" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x="265" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Device Drivers</text>

            <text x="180" y="186" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Fast direct function calls · One driver crash panics the entire kernel
            </text>
          </svg>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <strong>Note on Hybrids:</strong> macOS (XNU) and Windows (NT) are structurally <em>hybrid kernels</em>,
            but still run file systems, networking, and most core drivers in Kernel Mode for monolithic-like speed.
          </p>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
            Microkernel (seL4, QNX, Fuchsia)
          </div>
          <svg
            viewBox="0 0 360 198"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.4rem' }}
            role="img"
            aria-label="Microkernel diagram with apps, file system, and device drivers isolated in User Mode, and only minimal scheduling and messaging in Kernel Mode"
          >
            {/* User Mode zone */}
            <rect x="6" y="4" width="348" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
            <text x="16" y="19" fontSize="9.5" fontWeight="700" fill="var(--ok)">USER MODE (Isolated Processes)</text>

            <rect x="16" y="26" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="95" y="44" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">Your App</text>

            <rect x="186" y="26" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="265" y="44" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">File System Server</text>

            <rect x="16" y="62" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
            <text x="95" y="80" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">Network Stack</text>

            <rect x="186" y="62" width="158" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="265" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Device Drivers (Isolated)</text>

            <text x="180" y="103" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              Buggy driver crashes only itself &amp; restarts cleanly
            </text>

            {/* Boundary */}
            <line x1="6" y1="122" x2="354" y2="122" stroke="var(--warn)" strokeWidth="2" strokeDasharray="6 4" />
            <text x="180" y="119" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
              ── User / Kernel Mode Boundary (Message Hops) ──
            </text>

            {/* Tiny Kernel Mode zone */}
            <rect x="6" y="132" width="348" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="16" y="148" fontSize="9.5" fontWeight="700" fill="var(--accent)">TINY KERNEL MODE CORE</text>
            <rect x="16" y="155" width="328" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
            <text x="180" y="173" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
              Minimal Scheduler · Basic Memory Map · Message Passing
            </text>
          </svg>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <strong>Trade-off:</strong> Tiny crash blast radius and easier formal verification (e.g., seL4), at the
            cost of extra User ↔ Kernel crossings between services.
          </p>
        </div>
      </Fragment>
    </div>
  );
}

export const bigMapOfOsTopic: Topic = {
  id: 'big-map-of-os',
  number: '1.3',
  title: 'The Big Map of an Operating System',
  summary:
    'Trace one everyday read() call across OS subsystems so Chapters 2–9 make complete sense, ground systems intuition in real hardware latency numbers and buffering math, and preview kernel architectures.',
  status: 'ready',
  sections: [
    {
      id: 'subsystems-and-latency',
      number: '1.3.1',
      title: 'How the Pieces Fit Together (and Why Speed Gaps Matter)',
      depth: 'concept',
      summary:
        'Follow a single file read end-to-end through Kernel Mode, compare hardware speeds from CPU cache to cloud storage, work through syscall buffering math, and preview kernel architectures and containers.',
      prerequisites: ['Topic 1.2 (User Mode, Kernel Mode & Controlled Entry)'],
      terms: [
        'Program vs. Process',
        'Process',
        'File Descriptor',
        'Scheduler',
        'File System',
        'Device Driver',
        'DRAM',
        'vDSO',
        'Buffering',
        'Monolithic Kernel',
        'Hybrid Kernel',
        'Microkernel',
      ],
      slides: [
        {
          id: 'anatomy-of-read',
          title: 'Follow One Line of Code: read(fd, buf, 4096)',
          subtitle: 'Program (static code on disk) → Process (running instance in RAM). Here fd = file handle, buf = RAM destination, 4096 = 4 KiB page/block.',
          tag: 'Course Map',
          takeaway: 'Every chapter zooms into one link of this chain: Processes (Ch 2–3) → Memory (Ch 4) → Concurrency (Ch 5) → Files (Ch 6) → Hardware I/O (Ch 7) → Devices/TTY/FUSE (Ch 8) → Architecture/Containers (Ch 9) → Virtualization (Ch 10) → Observability (Ch 11).',
          visual: (
            <SequenceDiagram
              title="Inside One Everyday read(fd, buf, 4096) Call — Every Return Goes Through the Kernel"
              actors={[
                { id: 'app', label: 'Your Process', sublabel: 'User Mode' },
                { id: 'proc', label: 'Kernel: Process & VM', sublabel: 'Chapters 2–4' },
                { id: 'fs', label: 'Kernel: File System', sublabel: 'Chapter 6' },
                { id: 'drv', label: 'Driver & SSD', sublabel: 'Chapter 7' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'proc',
                  label: 'System Call enters Kernel Mode',
                  detail:
                    'Your running instance of a program (called a Process — Ch 2) calls read(fd, buf, 4096). The kernel validates that fd is open and buf points to writable RAM owned by this Process (Virtual Memory — Ch 4).',
                },
                {
                  from: 'proc',
                  to: 'fs',
                  label: 'File System maps fd → disk blocks',
                  detail:
                    'The File System (Ch 6) checks permissions, checks if those 4,096 bytes (4 KiB) are already cached in RAM, and if not, looks up which physical SSD blocks store the file.',
                },
                {
                  from: 'fs',
                  to: 'drv',
                  label: 'Device Driver sends read command to SSD',
                  detail:
                    'The SSD Device Driver (Ch 7) issues a read command to storage hardware. Because disks are thousands of times slower than CPUs, your Process should not sit spinning on the CPU!',
                },
                {
                  from: 'proc',
                  to: 'proc',
                  label: 'Scheduler pauses Process & runs another app',
                  detail:
                    'While waiting on the SSD, the OS Scheduler (Ch 3) puts your Process to sleep and switches the CPU to another ready Process so the hardware stays productive.',
                },
                {
                  from: 'drv',
                  to: 'proc',
                  label: 'Disk Interrupt enters Kernel & copies bytes',
                  detail:
                    'When the SSD finishes, it fires an asynchronous Hardware Interrupt into Kernel Mode (via the Trap Table). The kernel copies the 4,096 bytes into buf and marks your Process ready.',
                },
                {
                  from: 'proc',
                  to: 'app',
                  label: 'Kernel resumes Process & returns to User Mode',
                  detail:
                    'The Scheduler picks your Process, restores its saved CPU registers, executes sysret/eret back to User Mode, and read() returns with your 4 KiB of data!',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['Program vs. Process', 'Process', 'File Descriptor', 'Scheduler', 'File System', 'Device Driver'],
          notes: (
            <>
              <p>
                <strong>Two quick definitions before diving into Chapter 2:</strong> A <strong>Program</strong> is a
                static executable file sitting passively on disk; a <strong>Process</strong> is a live running
                instance of that program in RAM with its own registers, memory space, and open files. In{' '}
                <code>read(fd, buf, 4096)</code>, <code>fd</code> is an integer <strong>file descriptor</strong>{' '}
                handle (returned by <code>open()</code> so the kernel avoids re-parsing the filename path every call),{' '}
                <code>buf</code> is the RAM address where bytes should be placed, and <code>4096</code> bytes (4 KiB)
                is the standard memory page and disk block unit.
              </p>
              <p>
                <strong>Tracing Steps 1–6 sequentially on the SequenceDiagram above:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Process → Kernel: Process &amp; VM):</strong> Your Process traps into Kernel Mode
                  via <code>read(fd, buf, 4096)</code>, where the kernel verifies that <code>fd</code> is open and{' '}
                  <code>buf</code> points to writable User Mode RAM owned by this Process.
                </li>
                <li>
                  <strong>Step 2 (Kernel → File System):</strong> The kernel delegates to the File System, which checks
                  file permissions, checks whether those 4,096 bytes are already cached in RAM, and otherwise maps the
                  file offset to physical SSD block numbers.
                </li>
                <li>
                  <strong>Step 3 (File System → Driver &amp; SSD):</strong> The File System instructs the SSD Device
                  Driver to send a hardware read command—because storage is thousands of times slower than the CPU, the
                  Process should not sit spinning.
                </li>
                <li>
                  <strong>Step 4 (Kernel Scheduler):</strong> While the SSD works in the background, the OS Scheduler
                  puts your Process to sleep and switches the CPU to another ready Process.
                </li>
                <li>
                  <strong>Step 5 (Driver &amp; SSD → Kernel):</strong> When the SSD finishes, it raises an asynchronous
                  Hardware Interrupt into Kernel Mode (via the Trap Table); the kernel copies the 4,096 bytes into{' '}
                  <code>buf</code> and marks your Process ready.
                </li>
                <li>
                  <strong>Step 6 (Kernel → Process):</strong> The Scheduler selects your Process, restores its saved
                  CPU registers, and runs <code>sysret</code>/<code>eret</code> back to User Mode so{' '}
                  <code>read()</code> returns with your 4 KiB of data.
                </li>
              </ol>
              <p>
                Notice how <strong>Steps 5 and 6</strong> obey Topic 1.2’s hardware invariant: the SSD never touches
                User Mode directly—its completion interrupt enters <strong>Kernel Mode</strong> first. This single
                flow also explains why the handbook follows a strict order across <strong>Chapters 2–11</strong>:
              </p>
              <ol>
                <li>
                  <strong>Chapters 2 &amp; 3 (Processes &amp; CPU Scheduling):</strong> How the OS represents a
                  Process, saves/restores registers, and picks which Process runs next.
                </li>
                <li>
                  <strong>Chapter 4 (Virtual Memory):</strong> How the OS gives every Process private RAM and
                  translates addresses cleanly.
                </li>
                <li>
                  <strong>Chapter 5 (Threads &amp; Concurrency):</strong> How multiple threads and multi-core CPUs
                  coordinate shared data safely without races.
                </li>
                <li>
                  <strong>Chapter 6 (File Systems &amp; Storage):</strong> How files, folders, RAM caching, and
                  crash-safe disk writes work.
                </li>
                <li>
                  <strong>Chapters 7–9 (Hardware I/O, Device Model/TTY/FUSE, Architectures &amp; Containers):</strong>{' '}
                  Deep dives into device drivers, interrupts, <code>sysfs</code>/<code>udev</code>/FUSE, kernel security,
                  monolithic vs. microkernel designs, and containers.
                </li>
                <li>
                  <strong>Chapters 10 &amp; 11 (Virtualization &amp; Observability):</strong> Hardware hypervisors
                  (VT-x/EPT/VFIO) and how Staff engineers measure, trace,
                  and debug every subsystem in live production (<code>perf</code>, <code>strace</code>, eBPF, flame
                  graphs, and tail-latency analysis).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'five-latency-numbers',
          title: 'Hardware Speed Numbers That Shape Every OS Design',
          subtitle: 'Toggle between Log₁₀ and Linear scale to feel the orders-of-magnitude gap from CPU cache and vDSO to SSDs and cloud storage.',
          tag: 'Systems Intuition',
          takeaway: 'Because an SSD is ~500× slower than DRAM (and cloud storage p99 is ~20,000× slower), OSes cache hot files in RAM, overlap I/O waits, and batch syscall crossings.',
          visual: (
            <div>
              <MetricChart
                title="Approximate Latency of Everyday Operations (in Nanoseconds)"
                defaultScale="log"
                items={[
                  { label: 'CPU Cache (L1 SRAM)', sublabel: 'Tiny ultra-fast static RAM built onto the CPU die', value: 1, displayValue: '~1 ns', tone: 'ok' },
                  { label: 'vDSO clock_gettime()', sublabel: 'Virtual Dynamic Shared Object kernel page in User Mode (zero trap!)', value: 15, displayValue: '~15 ns', tone: 'ok' },
                  { label: 'Main RAM (DRAM)', sublabel: 'Dynamic RAM chips outside the CPU core', value: 100, displayValue: '~100 ns', tone: 'teal' },
                  { label: 'System Call Boundary', sublabel: 'User → Kernel → User trap (with KPTI)', value: 200, displayValue: '~200 ns', tone: 'accent' },
                  { label: 'Local NVMe SSD (4 KiB)', sublabel: 'Fast PCIe flash storage read of one 4,096-byte block', value: 50000, displayValue: '~50,000 ns (50 µs)', tone: 'purple' },
                  { label: 'Datacenter Network RTT', sublabel: 'Round-Trip Time for a packet to another server and back', value: 200000, displayValue: '~200,000 ns (0.2 ms)', tone: 'warn' },
                  { label: 'Cloud Network SSD (p99)', sublabel: '99th-percentile tail latency on cloud block storage (e.g., AWS EBS)', value: 2000000, displayValue: '~2,000,000 ns (2 ms)', tone: 'danger' },
                ]}
                footnote="Ballpark server figures. 1 KiB = 1,024 binary bytes (4 KiB = 4,096 bytes). 1 µs = 1,000 ns; 1 ms = 1,000,000 ns."
              />
              <div
                style={{
                  marginTop: '0.55rem',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '0.3rem 0.85rem',
                }}
              >
                <div>
                  <strong>L1 SRAM:</strong> Level-1 static RAM inside the CPU core (no refresh needed).
                </div>
                <div>
                  <strong>vDSO:</strong> Virtual Dynamic Shared Object — read-only kernel page mapped into User Mode.
                </div>
                <div>
                  <strong>NVMe:</strong> Non-Volatile Memory Express — fast flash SSD connected over PCIe lanes.
                </div>
                <div>
                  <strong>RTT:</strong> Round-Trip Time — packet travel time to a peer server and back.
                </div>
                <div>
                  <strong>p99:</strong> 99th-percentile tail latency (slowest 1% of requests take this long or more).
                </div>
                <div>
                  <strong>EBS:</strong> Elastic Block Store — cloud network-attached virtual disk volume.
                </div>
              </div>
            </div>
          ),
          terms: ['CPU cache', 'DRAM', '4 KiB', 'vDSO', 'SSD latency', 'syscall cost', 'tail latency'],
          notes: (
            <>
              <p>
                <strong>Terminology check:</strong> <strong>CPU Cache</strong> is tiny SRAM memory built right onto
                the processor silicon (~1 ns). <strong>DRAM</strong> (Dynamic RAM) is your main memory sticks (~100 ns).{' '}
                <strong>KiB</strong> (kibibyte) is binary thousands (<code>1 KiB = 1,024 bytes</code>, so{' '}
                <code>4 KiB = 4,096 bytes</code> — the standard page/block size across OSes).
              </p>
              <p>
                Click <strong>Linear scale</strong> above — CPU cache, DRAM, and even system calls vanish into a
                single pixel next to local NVMe SSDs and cloud block storage! That physical gap explains why OSes
                aggressively keep recently read files cached in RAM (~500× faster than hitting local SSD) and switch
                to another Process during disk waits (at ~3 GHz with ~1 instruction/cycle, a 50,000 ns SSD read equals
                ~150,000 CPU cycles — proved on the very next slide).
              </p>
              <Callout kind="production" title="Sub-Syscall Tricks (vDSO) & Cloud Tail Latency">
                Latency-critical systems (HFT, databases, telemetry) optimize both ends of this chart. At the fast
                end, Linux maps a tiny read-only shared page called the <strong>vDSO</strong> (virtual Dynamic Shared
                Object) into every Process’s User Mode memory so high-frequency calls like{' '}
                <code>clock_gettime()</code> run in <strong>~15 ns</strong> without ever firing a hardware trap. At
                the slow end, cloud servers often store data on network-attached block volumes (like AWS EBS), where
                p99 tail latency routinely reaches <strong>1–5 ms</strong> — 20–100× slower than local NVMe!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Latency Numbers Every Programmer Should Know',
              authors: 'Jeff Dean & Peter Norvig (updated modern server figures)',
              note: 'Classic back-of-the-envelope latency hierarchy guiding systems design.',
            },
          ],
        },
        {
          id: 'worked-math-buffering',
          title: 'Worked Math: Why Buffering Makes File I/O ~4,000× Faster',
          subtitle: 'Turn the latency chart into concrete engineering math: compare writing 1 MiB unbuffered (1 byte at a time) vs. buffered (4 KiB chunks).',
          tag: 'Worked Example',
          takeaway: 'Batching 1 MiB into 4 KiB user-space buffers cuts syscall trap overhead from ~210 ms down to ~0.05 ms (4,096× fewer User ↔ Kernel crossings).',
          visual: (
            <Derivation
              title="Back-of-the-Envelope Syscall Buffering & CPU Opportunity-Cost Math"
              revealAllByDefault
              steps={[
                {
                  label: 'Problem Setup (Writing 1 MiB of Data)',
                  tex: String.raw`1\text{ MiB} = 1{,}048{,}576\text{ bytes}, \qquad t_{\text{syscall}} \approx 200\text{ ns}`,
                  note: 'Every write() syscall crosses the Trap Table into Kernel Mode and back.',
                },
                {
                  label: 'Unbuffered: 1 Byte per write() Syscall',
                  tex: String.raw`1{,}048{,}576\text{ syscalls} \times 200\text{ ns} \approx 209{,}715{,}200\text{ ns} \approx 210\text{ ms}`,
                  note: 'Over 0.2 seconds spent purely flipping User ↔ Kernel mode (spiking %sy CPU) — before counting actual disk time!',
                },
                {
                  label: 'Buffered: 4 KiB (4,096 Bytes) per write() Syscall',
                  tex: String.raw`\frac{1{,}048{,}576}{4{,}096} = 256\text{ syscalls} \times 200\text{ ns} = 51{,}200\text{ ns} \approx 0.05\text{ ms}`,
                  note: '4,096× fewer traps! Even adding ~1 ms to append bytes into a user-space RAM buffer first is ~200× faster end-to-end.',
                },
                {
                  label: 'CPU Opportunity Cost During One 50 µs SSD Read',
                  tex: String.raw`3\text{ GHz}\;(3\text{ cycles/ns}) \times 50{,}000\text{ ns} = 150{,}000\text{ CPU cycles}`,
                  note: 'At ~1 instruction/cycle (IPC ≈ 1), the CPU can run ~150,000 instructions for another Process while waiting on one SSD block.',
                },
              ]}
            />
          ),
          terms: ['Buffering', 'syscall overhead', 'IPC', 'throughput'],
          notes: (
            <>
              <p>
                This single calculation explains why virtually every standard library buffers file and network I/O in
                User Mode by default — C’s <code>stdio</code> (<code>fwrite</code>), Go’s <code>bufio.Writer</code>,
                Java’s <code>BufferedOutputStream</code>, and Python’s <code>io.BufferedWriter</code> all accumulate
                small writes into a 4 KiB–8 KiB user-space RAM buffer and issue one <code>write()</code> syscall only
                when the buffer fills or flushes.
              </p>
              <Callout kind="pitfall" title="Classic Production Bug: Unbuffered Logging in Hot Loops">
                When a developer writes directly to an unbuffered file descriptor (for example, Go’s raw{' '}
                <code>os.File.Write</code> or unbuffered <code>stderr</code> inside a tight loop), CPU{' '}
                <code>%sy</code> spikes dramatically even when total disk megabytes/second are tiny. Wrapping the
                writer in a 4–64 KiB buffer immediately eliminates &gt;99.9% of User ↔ Kernel crossings.
              </Callout>
            </>
          ),
        },
        {
          id: 'monolithic-vs-microkernel-preview',
          title: 'Preview: Where Should OS Subsystems Live?',
          subtitle: 'Once hardware splits the machine into User Mode and Kernel Mode, every OS chooses which subsystems cross the boundary.',
          tag: 'Architecture Preview',
          fragments: 1,
          takeaway: 'Monolithic & Hybrid kernels keep core subsystems in Kernel Mode for speed; Microkernels move drivers & filesystems to User Mode to shrink the crash blast radius.',
          visual: (
            <div>
              <KernelArchitecturesSvg />
              <div
                style={{
                  marginTop: '0.6rem',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--warn-soft)',
                  border: '1px solid var(--warn-border)',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>Staff Production Question — Do Docker / Kubernetes containers have their own kernel?</strong>{' '}
                <strong>No!</strong> Containers are isolated User Mode processes sharing <em>one monolithic Linux host kernel</em>.
                A kernel bug or exploit in one container affects the entire host node (unlike VMs, which run separate guest kernels).
              </div>
            </div>
          ),
          terms: ['Monolithic Kernel', 'Hybrid Kernel', 'Microkernel', 'Containers'],
          notes: (
            <>
              <p>
                Keep the core architectural trade-off — <strong>fast direct in-kernel calls vs. smaller crash blast
                radius</strong> — in mind as you study Chapters 2 through 7:
              </p>
              <ul>
                <li>
                  <strong>Left Panel — Monolithic (Linux) &amp; Hybrid (macOS XNU, Windows NT):</strong> The CPU
                  Scheduler, Virtual Memory, File System, and Device Drivers all live together inside one privileged
                  Kernel Mode address space. Subsystems call one another directly with minimal overhead, though one
                  buggy kernel driver can panic the entire host. (macOS XNU and Windows NT are structurally{' '}
                  <strong>Hybrid Kernels</strong> combining microkernel-style object/message layers with in-kernel
                  drivers and file systems for monolithic-class speed.)
                </li>
                <li>
                  <strong>Right Panel — Microkernel (seL4, QNX, Fuchsia):</strong> Shrinks Kernel Mode to the bare
                  minimum — a minimal scheduler, basic memory mapping, and inter-process message passing — while
                  running the File System Server, Network Stack, and Device Drivers as isolated User Mode processes.
                  A crashing driver restarts cleanly without bringing down the kernel, and the tiny trusted core is
                  small enough for formal verification (as in seL4), at the cost of extra User ↔ Kernel message hops.
                </li>
              </ul>
              <Callout kind="production" title="Containers Share One Kernel — Why That Matters in Production">
                Because Docker and Kubernetes containers share the host’s single monolithic Linux kernel, they start
                in milliseconds and have near-zero virtualization overhead. The trade-off is security blast radius:
                multi-tenant clouds often add extra hardware boundaries (microVMs like Firecracker or sandboxed
                kernels like gVisor — covered in Chapter 9) when running untrusted code.
              </Callout>
              <Callout kind="research" title="Where the Full Architecture Deep Dive Lives (Chapter 9)">
                In <strong>Chapter 9</strong> — after you understand Virtual Memory and Hardware I/O — we return to
                this trade-off quantitatively: comparing how much privileged code must be trusted, how OSes send
                messages between isolated processes quickly, how hardware prevents rogue devices from overwriting RAM,
                and how modern systems run safe custom programs inside the Linux kernel or bypass the kernel for
                ultra-low-latency networking.
              </Callout>
            </>
          ),
        },
        {
          id: 'big-map-check',
          title: 'Quick Check: Diagnosing a Production %sy Spike',
          subtitle: 'Synthesize User ↔ Kernel boundaries, latency math, and OS architecture before heading into Chapter 2.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A backend logging service writes only 10 MiB/s to a fast local NVMe SSD, yet top shows CPU pegged at 85% %sy (Kernel Mode) and request latency spikes. Kernel syscall accounting reveals 10 million tiny 1-byte write() calls per second."
              prompt="Why is Kernel Mode CPU (%sy) saturated despite tiny disk throughput, and what is the primary fix?"
              options={[
                {
                  id: 'a',
                  label: '10M 1-byte write() calls burn ~2 CPU-sec/sec in syscall traps alone; buffer writes to 4 KiB+ in User Mode',
                  detail: 'Batching into 4 KiB buffers cuts User ↔ Kernel boundary crossings by ~4,096×',
                },
                {
                  id: 'b',
                  label: 'Local NVMe SSDs saturate around 10 MiB/s under random I/O, forcing the CPU to spin-wait inside %sy',
                  detail: 'NVMe drives easily exceed thousands of MiB/s, and disk wait shows up as %wa, not %sy',
                },
                {
                  id: 'c',
                  label: 'Monolithic kernels trap twice per I/O; switching to a microkernel removes those boundary crossings',
                  detail: 'Microkernels actually add extra User ↔ Kernel message hops per I/O call',
                },
                {
                  id: 'd',
                  label: 'Hardware Timer Interrupts fire 10 million times per second during disk writes and must be masked',
                  detail: 'Timer interrupts fire every few milliseconds (hundreds of times/sec), not millions',
                },
              ]}
              correctId="a"
              explanation="At ~200 ns per User ↔ Kernel crossing, 10,000,000 tiny write() syscalls/sec consume ~2.0 full CPU-seconds every second in pure Kernel Mode trap overhead (%sy) — even if the bytes land straight in RAM cache! Accumulating log lines in a 4 KiB–64 KiB user-space buffer reduces syscalls by thousands of times and immediately drops %sy back near zero."
            />
          ),
          terms: ['%sy', 'Buffering', 'syscall cost', 'I/O buffering'],
          notes: (
            <p>
              You now have the full Chapter 1 mental model: why OSes exist, how CPU registers, User/Kernel Mode, and
              the Trap Vector Table enforce Limited Direct Execution, how a single <code>read()</code> spans every
              chapter ahead, and how real hardware latency numbers show up in production tools like <code>top</code>{' '}
              (and syscall profilers introduced in Chapter 2). Next up: <strong>Chapter 2 — Processes</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
