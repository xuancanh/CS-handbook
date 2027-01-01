import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { AllocatorGcIoCliffLab } from './labs/AllocatorGcIoCliffLab';

function MinorVsMajorFaultSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a Minor Page Fault resolved in RAM in 1 to 4 microseconds versus a Major Page Fault sleeping off-CPU for NVMe storage read"
    >
      {/* Top / Left: Minor Fault */}
      <rect x="14" y="10" width="386" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Minor Page Fault (minflt) — ~1–4 us
      </text>
      <text x="30" y="49" fontSize="8.9" fill="var(--text-muted)">
        Frame ALREADY in RAM; only Page Table Entry (PTE) missing
      </text>

      <rect x="30" y="66" width="118" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="89" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        MMU Trap
      </text>
      <text x="89" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PTE not present
      </text>

      <line x1="148" y1="88" x2="180" y2="88" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="180,83 188,88 180,93" fill="var(--ok)" />

      <rect x="190" y="66" width="194" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="287" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Zero-Fill / Page-Cache Hit
      </text>
      <text x="287" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Update PTE → resume same thread
      </text>

      <rect x="30" y="126" width="354" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="145" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Zero Disk I/O · Thread stays On-CPU
      </text>
      <text x="207" y="162" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        First touch of malloc/mmap, Copy-on-Write, or warm cache
      </text>
      <text x="207" y="177" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10,000 minflt/s = ~20 ms CPU/s (2% of 1 core)
      </text>

      {/* Right: Major Fault */}
      <rect x="420" y="10" width="386" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Major Page Fault (majflt) — ~100 us–15 ms
      </text>
      <text x="436" y="49" fontSize="8.9" fill="var(--text-muted)">
        Page NOT in RAM (evicted/cold) → synchronous NVMe disk read
      </text>

      <rect x="436" y="66" width="112" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="492" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        MMU Trap
      </text>
      <text x="492" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Thread sleeps!
      </text>

      <line x1="548" y1="88" x2="580" y2="88" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="580,83 588,88 580,93" fill="var(--danger)" />

      <rect x="590" y="66" width="200" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="690" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        NVMe / Swap Block Read
      </text>
      <text x="690" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TASK_UNINTERRUPTIBLE off-CPU
      </text>

      <rect x="436" y="126" width="354" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="613" y="145" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        100×–5,000× slower · Stalls thread &amp; safepoints
      </text>
      <text x="613" y="162" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        On-CPU misses it; Off-CPU shows filemap_fault()
      </text>
      <text x="613" y="177" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10,000 majflt/s @ 1.5 ms = 15 threads blocked!
      </text>
    </svg>
  );
}

function BlktraceQ2dD2cSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux blktrace and eBPF biolatency decomposition of block I/O wait Q2D from physical NVMe service time D2C"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Linux Block Layer Anatomy: Splitting iostat await (Q2C) into Q2D vs. D2C
      </text>
      <text x="792" y="32" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Response Time R = W (Q2D) + S (D2C)
      </text>

      {/* Node Q */}
      <rect x="28" y="54" width="154" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="105" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q: block_rq_insert
      </text>
      <text x="105" y="93" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Bio enters block multi-queue
      </text>

      {/* Arrow Q2D */}
      <line x1="182" y1="81" x2="322" y2="81" stroke="var(--warn)" strokeWidth="2.2" />
      <polygon points="322,76 330,81 322,86" fill="var(--warn)" />
      <text x="256" y="71" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Q2D (OS Queue W)
      </text>

      {/* Node D */}
      <rect x="332" y="54" width="160" height="54" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="412" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        D: block_rq_issue
      </text>
      <text x="412" y="93" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        NVMe driver rings SQ doorbell
      </text>

      {/* Arrow D2C */}
      <line x1="492" y1="81" x2="626" y2="81" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="626,76 634,81 626,86" fill="var(--ok)" />
      <text x="563" y="71" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D2C (NVMe Media S)
      </text>

      {/* Node C */}
      <rect x="636" y="54" width="156" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="714" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C: block_rq_complete
      </text>
      <text x="714" y="93" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        DMA done + MSI-X IRQ
      </text>

      {/* Bottom explanation cards */}
      <rect x="28" y="126" width="372" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="214" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        High Q2D = Kernel / Scheduler / cgroup Bottleneck
      </text>
      <text x="214" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        io.max throttling, nr_requests cap, or mq-deadline queue
      </text>

      <rect x="420" y="126" width="372" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="606" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        High D2C = Physical Device / PCIe / EBS Saturation
      </text>
      <text x="606" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        eBPF biolatency default: SSD GC, thermal, or IOPS cap
      </text>
    </svg>
  );
}

export const vmFaultsAndDiskIoProfilingTopic: Topic = {
  id: 'vm-faults-and-disk-io-profiling',
  number: '4.2',
  title: 'Virtual Memory Faults & Disk/NVMe I/O Profiling',
  summary:
    'Distinguish minor vs. major page faults and page-cache direct reclaim storms, monitor Linux Pressure Stall Information (PSI), expose multi-queue NVMe iostat %util traps via blktrace/biolatency Q2D vs. D2C separation, and adopt O_DIRECT + io_uring safely.',
  status: 'ready',
  sections: [
    {
      id: 'vm-faults-and-page-cache',
      number: '4.2.1',
      title: 'Virtual Memory Faults, Page-Cache Thrashing & Linux PSI',
      depth: 'concept',
      summary:
        'Compare minor vs. major page faults, trace Linux kswapd and synchronous Direct Reclaim thrashing, and read /proc/pressure/{memory,io} Pressure Stall Information (PSI) metrics.',
      prerequisites: ['Section 4.1.1 (Virtual Memory Syscalls)'],
      terms: [
        'Minor Page Fault (minflt)',
        'Major Page Fault (majflt)',
        'Direct Reclaim',
        'kswapd',
        'Pressure Stall Information (PSI)',
        'workingset_refault_file',
      ],
      slides: [
        {
          id: 'minor-vs-major-page-faults',
          title: 'Basics: Minor vs. Major Page Faults & Demand Paging Cost',
          subtitle:
            'How the Memory Management Unit (MMU) and Page Table Entries (PTEs) turn Virtual Memory (VM) misses into microsecond RAM mappings or millisecond Non-Volatile Memory Express (NVMe) Input/Output (I/O) stalls',
          tag: 'Concept · Demand Paging',
          fragments: 2,
          takeaway:
            'Minor faults only wire up a PTE to a frame already in RAM (~1–4 us); major faults block the thread off-CPU waiting on storage (~100 us–15 ms).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MinorVsMajorFaultSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Anonymous malloc() Causes Minor Faults</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Linux allocates virtual memory lazily: <code>malloc(1 GiB)</code> only records a Virtual Memory
                      Area (VMA) without zeroing <code>262,144</code> pages. Each <code>4 KiB</code> page triggers one{' '}
                      <strong>minor fault</strong> on first write—taking <code>~2 us</code> each (<code>~520 ms</code>{' '}
                      total latency spike if touched synchronously on a request thread!). Pre-faulting or using{' '}
                      <code>2 MiB</code> hugepages cuts fault count by <code>512×</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Little’s Law on Major Faults (L = λ · W)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose page-cache eviction forces <code>λ = 10,000 majflt/s</code> against cloud block storage
                      averaging <code>W = 1.5 ms</code>. By Little’s Law, <code>L = 10,000 × 0.0015 = 15</code> worker
                      threads are permanently frozen off-CPU inside <code>filemap_fault()</code>, blowing up P99 even
                      while CPU utilization looks idle!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B of the diagram above: in <strong>Panel A (Minor Fault)</strong>, the Memory
                Management Unit (MMU) raises a trap because a virtual page has no Page Table Entry (PTE) yet, even
                though the physical RAM frame is ready (e.g., first touch of a <code>malloc()</code> buffer or a warm
                page-cache hit). Linux wires up the PTE in <code>1–4 us</code> with zero disk I/O.
              </p>
              <p>
                In <strong>Panel B (Major Fault)</strong>, the page is missing from RAM, putting the thread to sleep off
                CPU (<code>TASK_UNINTERRUPTIBLE</code>) inside <code>filemap_fault()</code> for <code>100 us–15 ms</code>{' '}
                while NVMe or swap fetches it. Verify fault rates per process with <code>pidstat -r 1</code> (columns{' '}
                <code>minflt/s</code> and <code>majflt/s</code>) or system-wide with <code>sar -B 1</code>; latency-critical
                engines call <code>mlockall(MCL_CURRENT | MCL_FUTURE)</code> or pre-touch pages at boot.
              </p>
            </>
          ),
        },
        {
          id: 'page-cache-thrashing-direct-reclaim',
          title: 'Internals: Linux Page-Cache Thrashing & Direct Reclaim Cascade',
          subtitle:
            'Tracing the Least Recently Used (LRU) page-cache lists, Control Group (cgroup) limits, kswapd saturation, and Out-Of-Memory (OOM) failure',
          tag: 'Internals · Linux VM Reclaim',
          fragments: 0,
          takeaway:
            'When allocation rate outpaces background kswapd, Linux forces request threads into synchronous Direct Reclaim inside alloc_pages(), collapsing P99 before OOM ever fires.',
          visual: (
            <StateTrace
              title="Linux Kernel Memory Reclaim Escalation Sequence"
              columns={['Kernel VM Counter / State', 'Observed Value', 'Transition']}
              steps={[
                {
                  label: '1. Warm Steady State',
                  status: 'ok',
                  summary:
                    'Active mmap B-tree pages sit comfortably in the Active File LRU; free pages stay above the high watermark.',
                  state: {
                    'Free Pages vs. Watermark': 'Above high watermark',
                    'kswapd State': 'Sleeping (idle)',
                    'Direct Reclaim (pgsteal_direct)': '0 pages/s',
                    'Major Faults (majflt)': '0 /s',
                    'Request P99 Latency': '2.4 ms',
                  },
                },
                {
                  label: '2. Streaming Buffered Scan',
                  status: 'normal',
                  summary:
                    'An analytical batch job runs buffered read() at 1.2 GB/s, flooding the Inactive File LRU and pushing free RAM below the low watermark.',
                  state: {
                    'Free Pages vs. Watermark': 'Below low watermark',
                    'kswapd State': 'Awake (async scanning)',
                    'Direct Reclaim (pgsteal_direct)': '0 pages/s',
                    'Major Faults (majflt)': '120 /s',
                    'Request P99 Latency': '3.8 ms',
                  },
                },
                {
                  label: '3. Direct Reclaim Stall',
                  status: 'fault',
                  summary:
                    'Heap + buffered scan outrun kswapd, crossing the min watermark (or cgroup memory.max). Request threads stall synchronously inside alloc_pages()!',
                  state: {
                    'Free Pages vs. Watermark': 'Below min watermark',
                    'kswapd State': '100% saturated',
                    'Direct Reclaim (pgsteal_direct)': '62,000 pages/s (STALL)',
                    'Major Faults (majflt)': '1,800 /s',
                    'Request P99 Latency': '94.0 ms',
                  },
                },
                {
                  label: '4. Refault Thrashing Storm',
                  status: 'fault',
                  summary:
                    'Direct reclaim evicts hot B-tree index pages; milliseconds later queries fault them right back from NVMe (workingset_refault_file surges).',
                  state: {
                    'Free Pages vs. Watermark': 'Pinned at min / cgroup cap',
                    'kswapd State': '100% saturated',
                    'Direct Reclaim (pgsteal_direct)': '78,000 pages/s',
                    'Major Faults (majflt)': '8,400 /s (refault storm)',
                    'Request P99 Latency': '290.0 ms',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 4-stage state trace above from top to bottom: in <strong>Stage 1</strong>, free RAM sits
                comfortably above Linux’s high watermark and P99 is <code>2.4 ms</code>. In <strong>Stage 2</strong>, an
                analytical table scan streams <code>1.2 GB/s</code> through the OS Page Cache, pushing free RAM below
                the low watermark and waking the background <code>kswapd</code> daemon.
              </p>
              <p>
                In <strong>Stages 3–4</strong>, allocation outpaces <code>kswapd</code> and crosses the minimum
                watermark (or a container’s cgroup <code>memory.max</code>). Now normal request threads stall
                synchronously inside <code>alloc_pages()</code> (<strong>Direct Reclaim</strong>,{' '}
                <code>pgsteal_direct = 62k–78k/s</code>), evicting hot B-tree pages that immediately refault from NVMe (
                <code>workingset_refault_file</code> surges) and exploding P99 to <code>290 ms</code>!
              </p>
            </>
          ),
        },
        {
          id: 'linux-psi-memory-and-io',
          title: 'Staff Diagnostics: Reading Linux Pressure Stall Information (PSI)',
          subtitle:
            'Using /proc/pressure/memory and /proc/pressure/io across hosts and Control Groups (cgroups) to detect saturation minutes before Out-Of-Memory (OOM) kills',
          tag: 'SOTA & Staff App · Kernel PSI',
          fragments: 2,
          takeaway:
            'PSI measures the exact wall-clock percentage where tasks stall waiting for memory reclaim/refault or I/O—splitting partial slowdowns (some) from total lockups (full).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title">Live Snapshot: /proc/pressure/memory &amp; /proc/pressure/io</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: '0.77rem',
                    lineHeight: 1.55,
                    color: 'var(--text)',
                    overflowX: 'auto',
                  }}
                >
                  {`$ cat /proc/pressure/memory
some avg10=31.40 avg60=18.25 avg300=6.10 total=184920142
full avg10=24.20 avg60=12.80 avg300=3.45 total=112048910

$ cat /proc/pressure/io
some avg10=26.15 avg60=14.90 avg300=4.20 total=149201884
full avg10=19.80 avg60=9.40 avg300=2.10 total=88412005`}
                </pre>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. some vs. full Semantics (Formal Meaning)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong><code>some</code></strong> = fraction of wall time in which{' '}
                      <em>at least one</em> non-idle task was stalled on memory reclaim/swap/refault (or block I/O).{' '}
                      <strong><code>full</code></strong> = fraction of wall time in which{' '}
                      <em>ALL</em> runnable tasks were stalled simultaneously—meaning the CPU produced{' '}
                      <strong>0% useful work</strong> during that window!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Alerting &amp; cgroup v2 Isolation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Traditional <code>free -m</code> fails because Linux fills free RAM with clean Page Cache.{' '}
                      <code>PSI memory full avg10 &gt; 2–5%</code> is an exact, calibrated saturation signal: Meta’s{' '}
                      <code>oomd</code> and <code>systemd-oomd</code> monitor per-cgroup{' '}
                      <code>memory.pressure</code> (<code>full avg10 &gt; 10%</code>) to shed thrashing workloads
                      minutes before host lockup!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the live <code>/proc/pressure/memory</code> and <code>/proc/pressure/io</code> output above:
                <code>avg10</code>, <code>avg60</code>, and <code>avg300</code> are 10-second, 1-minute, and 5-minute
                exponential moving percentages of wall time stalled. Here <code>full avg10=24.20</code> means for nearly
                a quarter of the last 10 seconds, <em>every runnable task</em> on the machine was frozen waiting on
                memory reclaim!
              </p>
              <p>
                In Kubernetes / Linux <code>cgroup v2</code>, every pod/service exposes its own{' '}
                <code>/sys/fs/cgroup/&lt;slice&gt;/memory.pressure</code> and <code>io.pressure</code> files. Notice
                that <code>total=...</code> is a monotonic microsecond counter—just like Prometheus counters, you can
                sample <code>total</code> every 100 ms in an adaptive load-shedder without losing short bursts!
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: PSI — Pressure Stall Information',
              authors: 'Weiner, J. (Meta)',
              venue: 'docs.kernel.org/accounting/psi.html',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-vm-faults-and-psi',
          title: 'Retrieval Check: Minor/Major Faults & Linux PSI',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'High pgmajfault/s combined with pgsteal_direct and elevated /proc/pressure/memory full indicates page-cache thrashing and synchronous Direct Reclaim.',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive database node shows CPU utilization at 35%, free memory near 90 MiB (mostly page cache), sar -B reporting pgmajfault/s = 6,500 and pgsteal_direct/s = 48,000, and /proc/pressure/memory reporting full avg10=18.50. P99 query latency spiked from 3 ms to 240 ms."
              prompt="What is happening inside the Linux Virtual Memory subsystem, and why did P99 jump 80×?"
              options={[
                {
                  id: 'a',
                  label: 'The host is page-cache thrashing: kswapd is overwhelmed, threads stall synchronously in Direct Reclaim (alloc_pages), and evicted hot pages incur Major Faults from disk',
                  detail: 'PSI full avg10=18.5% proves all runnable tasks are simultaneously stalled 18.5% of wall time waiting on memory reclaim and refault I/O.',
                },
                {
                  id: 'b',
                  label: 'Minor faults (minflt) are consuming 18.5% of CPU zeroing anonymous pages in RAM',
                  detail: 'Minor faults require disk I/O and drive pgmajfault/s into the thousands.',
                },
                {
                  id: 'c',
                  label: 'PSI full avg10=18.50 means 18.5% of RAM is still free for the database buffer pool',
                  detail: 'Higher PSI values indicate healthier idle memory headroom.',
                },
                {
                  id: 'd',
                  label: 'The Linux OOM killer is pausing threads for 240 ms every second without logging',
                  detail: 'OOM kills pause threads rather than terminating processes.',
                },
              ]}
              correctId="a"
              explanation="pgsteal_direct > 0 means allocating threads are stalling synchronously inside Direct Reclaim because background kswapd cannot free pages fast enough. Evicted hot pages immediately trigger pgmajfault/s (Major Faults) requiring off-CPU storage reads, while PSI memory full avg10=18.50 confirms total stall across all runnable tasks for 18.5% of the last 10 seconds."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the four telemetry signals:</strong> <code>pgsteal_direct = 48,000/s</code> proves
                background <code>kswapd</code> fell behind, forcing request threads to reclaim pages synchronously inside{' '}
                <code>alloc_pages()</code>. Meanwhile <code>pgmajfault/s = 6,500</code> proves evicted hot index/code
                pages are being read right back from disk, and <code>PSI memory full avg10 = 18.50</code> confirms all
                runnable tasks stalled together for 18.5% of the last 10 seconds.
              </p>
              <p>
                Contrast this cleanly with Minor Faults (Option B): minor faults happen in RAM, never increment{' '}
                <code>pgmajfault</code>, and never wait on NVMe/disk I/O. Options C and D invert what PSI measures and
                how the Linux OOM killer behaves.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'iostat-blktrace-ebpf-io-uring',
      number: '4.2.2',
      title: 'Disk & NVMe I/O Profiling: iostat, blktrace (Q2D vs. D2C) & io_uring',
      depth: 'internals',
      summary:
        'Explain why iostat -xz %util misleads on multi-queue NVMe SSDs, isolate kernel queue wait (Q2D) from hardware latency (D2C) with blktrace and eBPF biolatency, and compare buffered I/O vs. O_DIRECT + io_uring.',
      prerequisites: ['Section 4.2.1 (VM Faults & PSI)', 'Chapter 3 (eBPF biolatency)'],
      terms: [
        'Extended I/O Statistics (iostat -xz)',
        'Average Queue Size (aqu-sz)',
        'blktrace Q2D vs. D2C',
        'eBPF biolatency',
        'Direct I/O (O_DIRECT)',
        'io_uring',
      ],
      slides: [
        {
          id: 'iostat-await-svctm-aqu-sz',
          title: 'Trade-Offs: Why iostat -xz %util Lies on Multi-Queue NVMe',
          subtitle:
            'Interpreting Average Wait Time (await), deprecated Service Time (svctm), Input/Output Operations Per Second (IOPS), and Average Queue Size (aqu-sz) across Queue Depth (QD) on parallel Non-Volatile Memory Express (NVMe) Solid-State Drives (SSDs)',
          tag: 'Trade-Offs · iostat -xz Traps',
          fragments: 2,
          takeaway:
            'On multi-queue NVMe devices, %util hits 100% long before bandwidth saturates; use await + aqu-sz (Little’s Law L = λ · await) to spot real queueing buildup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Same %util (98–99%) on NVMe SSD: Healthy Parallelism vs. Saturated Queue"
                defaultScale="log"
                items={[
                  {
                    label: 'Healthy NVMe (QD = 16)',
                    sublabel: '%util = 98% · 64,000 IOPS · r_await = 0.25 ms',
                    value: 0.25,
                    displayValue: '0.25 ms await',
                    tone: 'ok',
                  },
                  {
                    label: 'Throttled / Queued NVMe (QD = 64)',
                    sublabel: '%util = 99% · 3,480 IOPS · w_await = 18.4 ms',
                    value: 18.4,
                    displayValue: '18.40 ms await',
                    tone: 'danger',
                  },
                  {
                    label: 'aqu-sz (Healthy: 16 vs. Queued: 64)',
                    sublabel: 'Little’s Law: aqu-sz = IOPS × await (in seconds)',
                    value: 64,
                    displayValue: '64.0 aqu-sz',
                    tone: 'warn',
                  },
                ]}
                footnote="Both workloads print ~99% %util in iostat -xz, yet only the queued regime exhibits high await (18.4 ms) and deep aqu-sz (64)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why %util = 100% Does Not Mean Saturated</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>%util</code> only measures the percentage of wall time during which{' '}
                      <em>at least one</em> request was in flight. A spinning HDD handles 1 request at a time, so{' '}
                      <code>%util = 100%</code> meant full. An NVMe SSD has 32–64 internal flash channels and{' '}
                      <code>64k</code> queues: keeping 2 requests in flight hits <code>%util = 100%</code> while
                      delivering just <code>5%</code> of peak Input/Output Operations Per Second (IOPS)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why svctm Was Deprecated &amp; How await + aqu-sz Work
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Legacy <code>sysstat</code> derived <code>svctm = %util / IOPS</code>, which breaks completely on
                      parallel devices (reporting fake <code>10 us</code> service times when 32 requests overlap)—so
                      modern <code>iostat</code> removed/deprecated <code>svctm</code>. Instead, compare{' '}
                      <code>r_await</code>/<code>w_await</code> against baseline media latency and check{' '}
                      <code>aqu-sz</code> (<code>= IOPS &times; await</code>) for queue depth!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Little’s Law connects <code>iostat</code> columns directly: if a drive serves{' '}
                <code>3,480 IOPS</code> with <code>await = 18.4 ms (0.0184 s)</code>, then{' '}
                <code>aqu-sz = 3,480 × 0.0184 ≈ 64</code> concurrent I/O requests! Still, <code>iostat</code> cannot
                tell you whether those 64 requests are stuck in the Linux OS block scheduler or inside the NVMe
                controller—which is why we need <code>blktrace</code> / <code>eBPF biolatency</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Edition, Ch. 9 Disks)',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley / Pearson',
              year: 2020,
            },
          ],
        },
        {
          id: 'blktrace-q2d-vs-d2c-ebpf',
          title: 'Internals: blktrace & eBPF biolatency (Q2D vs. D2C Separation)',
          subtitle:
            'Splitting iostat await (Queue-to-Completion, Q2C) into Queue-to-Driver (Q2D) kernel queueing vs. Driver-to-Completion (D2C) Non-Volatile Memory Express (NVMe) Direct Memory Access (DMA) + Message Signaled Interrupts (MSI-X)',
          tag: 'Internals · Block Layer Tracepoints',
          fragments: 2,
          takeaway:
            'iostat await = Q2C = Q2D + D2C: blktrace and eBPF biolatency -Q split OS scheduler/cgroup queue delay (Q2D) from physical NVMe controller latency (D2C).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BlktraceQ2dD2cSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Standard biolatency Only Shows D2C</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      By default, Extended Berkeley Packet Filter (<code>eBPF</code>) <code>biolatency</code> hooks{' '}
                      <code>block_rq_issue</code> → <code>block_rq_complete</code> (<code>D2C</code>), deliberately
                      measuring physical device service time <code>S</code>. Passing <code>biolatency -Q</code> adds OS
                      queued time from <code>block_rq_insert</code> (<code>Q2C</code>)—subtracting the two exposes{' '}
                      <code>Q2D</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Common Q2D Culprits in Production Linux
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When <code>Q2D = 18 ms</code> and <code>D2C = 0.3 ms</code>, replacing the SSD will fix nothing!
                      Common causes are <code>cgroup v2 io.max</code> bandwidth/IOPS throttles,{' '}
                      <code>mq-deadline</code>/<code>bfq</code> scheduler contention on fast NVMe (where{' '}
                      <code>none</code> is preferred), or tiny <code>/sys/block/*/queue/nr_requests</code> tags.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also in <code>blktrace</code> / <code>btt</code>: if you capture a 5-second trace during an I/O
                spike, <code>btt</code> prints exact average and P99 breakdowns for <code>Q2G</code> (wait to get a
                request tag), <code>G2I</code>, <code>I2D</code> (scheduler queue = <code>Q2D</code>), and{' '}
                <code>D2C</code> (device latency). In eBPF environments where writing raw <code>blktrace</code> ring
                files is too heavy, <code>biolatency -Q</code> gives the histogram safely at sub-1% overhead!
              </p>
            </>
          ),
        },
        {
          id: 'cli-iostat-biolatency-blktrace-code',
          title: 'Staff CLI Workflow: iostat, biolatency & blktrace in Action',
          subtitle:
            'Step-by-step production diagnostic commands to prove whether storage latency lives in the Linux block queue (Q2D) or NVMe media (D2C)',
          tag: 'Staff App · Storage Diagnostics',
          fragments: 0,
          takeaway:
            'Run iostat -xz 1 for await/aqu-sz symptoms, then biolatency vs. biolatency -Q (or blktrace + btt) to separate Q2D OS wait from D2C device latency.',
          visual: (
            <CodeWalkthrough
              title="Diagnosing NVMe Storage Latency: iostat → eBPF biolatency → blktrace"
              filename="nvme_triage.sh"
              language="bash"
              code={`# 1. Check await, aqu-sz (queue depth), and r/w throughput (ignore %util alone)
iostat -xz 1 5

# 2. Measure physical NVMe device service time (D2C: block_rq_issue -> complete)
sudo biolatency -m 1 5

# 3. Measure total queue + device time (Q2C: block_rq_insert -> complete)
sudo biolatency -Q -m 1 5

# 4. Deep-dive per-stage Q2D vs D2C breakdown & scheduler/cgroup config
sudo blktrace -d /dev/nvme0n1 -w 5 -o nvme_trace && btt -i nvme_trace.blktrace.*
cat /sys/block/nvme0n1/queue/scheduler /sys/fs/cgroup/app.slice/io.max`}
              steps={[
                {
                  title: 'Detect Queue Buildup via iostat -xz',
                  lines: [1, 2],
                  tag: 'STEP 1 · SYMPTOM',
                  explanation:
                    'Watch r_await, w_await, and aqu-sz (average in-flight requests). High await coupled with high aqu-sz signals queueing—either inside Linux or on the SSD.',
                },
                {
                  title: 'Isolate NVMe Hardware D2C via biolatency',
                  lines: [4, 5],
                  tag: 'STEP 2 · D2C',
                  explanation:
                    'Default biolatency (-m = milliseconds) hooks block_rq_issue -> block_rq_complete. If the P99 bucket is < 1 ms, your physical NVMe drive and PCIe link are healthy!',
                },
                {
                  title: 'Expose OS Queue Q2D via biolatency -Q',
                  lines: [7, 8],
                  tag: 'STEP 3 · Q2C vs D2C',
                  explanation:
                    'Adding -Q starts timing at block_rq_insert. When biolatency -Q shows 16–32 ms while default biolatency shows < 1 ms, 95%+ of await is OS block-queue delay (Q2D).',
                },
                {
                  title: 'Inspect Scheduler & cgroup io.max Caps',
                  lines: [10, 11, 12],
                  tag: 'STEP 4 · ROOT CAUSE',
                  explanation:
                    'Confirm exact Q2D vs D2C averages with blktrace + btt, verify whether an unnecessary I/O scheduler (mq-deadline vs. none) is enabled on NVMe, and check cgroup io.max throttling.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the four-step triage ladder in <code>nvme_triage.sh</code>: Step 1 (<code>iostat -xz</code>)
                reveals whether queue depth (<code>aqu-sz</code>) and wait time (<code>await</code>) are climbing. Steps 2
                and 3 pair <code>biolatency</code> (<code>D2C</code>, device hardware time) against{' '}
                <code>biolatency -Q</code> (<code>Q2C</code>, total OS queue + device time) so subtracting{' '}
                <code>Q2C − D2C</code> isolates kernel queueing delay (<code>Q2D</code>).
              </p>
              <p>
                On <code>bcc</code> / <code>bpftrace</code> systems, <code>biolatency</code> aggregates log₂ histograms
                in kernel space, making it safe on production nodes at high IOPS, whereas <code>blktrace</code> streams
                every block event to disk and should be capped to short windows (<code>-w 5</code>) or a{' '}
                <code>tmpfs</code> buffer.
              </p>
            </>
          ),
          references: [
            {
              label: 'BPF Performance Tools: Linux System and Application Observability',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley Professional',
              year: 2019,
            },
          ],
        },
        {
          id: 'o-direct-and-io-uring-sota',
          title: '2024–2026 SOTA: O_DIRECT vs. Buffered Traps & io_uring',
          subtitle:
            'Eliminating Page-Cache double copies via Direct I/O (O_DIRECT), shared Submission Queue (SQ) / Completion Queue (CQ) Submission Queue Entry (SQE) rings in io_uring, and Linux 6.x NVMe passthru Direct Memory Access (DMA)',
          tag: '2024–2026 SOTA · Modern Storage I/O',
          fragments: 2,
          takeaway:
            'Storage engines pair O_DIRECT (bypassing Page Cache thrashing and folio locks) with io_uring shared SQ/CQ rings (amortizing syscalls or eliminating them via SQPOLL and NVMe passthru).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Buffered I/O vs. O_DIRECT Traps
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>Buffered I/O traps:</strong> Double copy (disk → Page Cache → user buffer),{' '}
                      <code>folio</code> lock contention on concurrent writes, sudden stalls when{' '}
                      <code>vm.dirty_ratio</code> forces synchronous writeback, and scan pollution.
                    </div>
                    <div>
                      <strong><code>O_DIRECT</code> rules:</strong> Zero-copy DMA straight into user buffer pools
                      (RocksDB/PostgreSQL/ScyllaDB), but requires <code>512 B</code>/<code>4 KiB</code> buffer &amp;
                      offset alignment (or fails with <code>EINVAL</code>).
                    </div>
                    <div>
                      <strong>Coherence hazard:</strong> Never mix buffered and <code>O_DIRECT</code> writes on the
                      same file without flushing—readers can see stale Page Cache lines!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. io_uring &amp; 2024–2026 Linux NVMe Passthru
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>Shared rings:</strong> User space writes batched <code>SQE</code>s into a memory-mapped{' '}
                      Submission Queue (<code>SQ</code>) and reads <code>CQE</code>s from Completion Queue (
                      <code>CQ</code>), cutting syscalls from <code>N</code> to <code>1</code> (or <code>0</code> with{' '}
                      <code>IORING_SETUP_SQPOLL</code> + <code>IORING_REGISTER_BUFFERS</code>).
                    </div>
                    <div>
                      <strong>2024–2026 NVMe Passthru (<code>uring_cmd</code>):</strong> Linux 6.x{' '}
                      <code>IORING_OP_URING_CMD</code> on <code>/dev/ng0n1</code> bypasses the block layer and
                      filesystem page cache entirely—saturating <code>1M+ IOPS/core</code> on NVMe.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two columns on this slide: <strong>Column 1</strong> explains why storage engines like
                RocksDB and PostgreSQL use <code>O_DIRECT</code> (Direct I/O, DMA straight from NVMe to aligned user
                memory) to avoid OS Page-Cache pollution, double copies, and <code>vm.dirty_ratio</code> stalls.{' '}
                <strong>Column 2</strong> shows how Linux <code>io_uring</code> batches Submission Queue Entries (
                <code>SQE</code>) and Completion Queue Entries (<code>CQE</code>) in shared memory rings—with Linux
                6.x NVMe passthru bypassing the block layer completely!
              </p>
              <Callout kind="pitfall" title="Unbounded io_uring Depth Still Queues!">
                <code>io_uring</code> eliminates syscall overhead, NOT hardware physics: submitting 4,096 unthrottled{' '}
                <code>O_DIRECT</code> reads at once into an NVMe drive simply moves the queue into the NVMe
                Submission Queue (<code>D2C</code> spikes!). Always pair <code>io_uring</code> with Chapter 6’s bounded
                in-flight concurrency limit!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient IO with io_uring',
              authors: 'Axboe, J.',
              venue: 'kernel.dk / Linux Kernel Documentation',
              year: 2024,
            },
            {
              label: 'I/O Passthru: Upstreaming a Flexible and Efficient I/O Path in Linux',
              authors: 'Joshi, K., et al.',
              venue: 'USENIX FAST',
              year: 2024,
            },
          ],
        },
      ],
    },
    {
      id: 'staff-lab-and-chapter-synthesis',
      number: '4.2.3',
      title: 'Staff Diagnostics, Interactive POE Lab & Chapter Synthesis',
      depth: 'sota',
      summary:
        'Apply the complete Memory, GC & Storage Staff/Principal triage playbook, investigate 4 realistic cliff scenarios in the Predict-Observe-Explain AllocatorGcIoCliffLab, and validate mastery with the final synthesis check.',
      prerequisites: [
        'Section 4.1.3 (GC Cliffs)',
        'Section 4.2.2 (blktrace Q2D vs D2C & io_uring)',
      ],
      terms: [
        'Service Level Objective (SLO)',
        'Resident Set Size (RSS)',
        'Pressure Stall Information (PSI)',
        'blktrace Q2D vs. D2C',
        'O_DIRECT + io_uring',
      ],
      slides: [
        {
          id: 'staff-memory-gc-io-playbook',
          title: 'Real-Life Staff/Principal Applications: Sizing & Triage Playbook',
          subtitle:
            'Unifying Resident Set Size (RSS) allocator tuning, Garbage Collection (GC) headroom sizing, Linux Pressure Stall Information (PSI), and Queue-to-Driver (Q2D) vs. Driver-to-Completion (D2C) Non-Volatile Memory Express (NVMe) triage to protect Service Level Objectives (SLOs)',
          tag: 'Staff Application · End-to-End Playbook',
          fragments: 2,
          takeaway:
            'Isolate each layer cleanly: allocator RSS bloat (jeprof/MALLOC_ARENA_MAX), GC headroom (GOGC/GOMEMLIMIT/ZGC), VM reclaim (PSI + majflt), and block queueing (Q2D vs D2C).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Memory &amp; GC Sizing Invariants
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>C/C++/Rust RSS &gt;&gt; Live Heap:</strong> Check <code>/proc/&lt;pid&gt;/smaps_rollup</code>;
                      cap <code>MALLOC_ARENA_MAX=2</code> or adopt <code>jemalloc</code> (<code>dirty_decay_ms:1000</code>
                      ) and pad cross-thread structs to <code>64 B</code> (verify via <code>perf c2c</code>).
                    </div>
                    <div>
                      <strong>Go / JVM GC Cliff Prevention:</strong> Maintain{' '}
                      <code>GOMEMLIMIT &ge; 1.4 &times; H_live</code>; watch <code>GODEBUG=gctrace=1</code> for Mark
                      Assist and <code>-Xlog:gc*,safepoint</code> for <code>TTSP</code> stalls.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. VM &amp; NVMe Saturation Triage
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>Memory Pressure:</strong> Alert on <code>/proc/pressure/memory</code>{' '}
                      <code>full avg10 &gt; 2%</code> + <code>pgsteal_direct &gt; 0</code>; isolate scanners with{' '}
                      <code>O_DIRECT</code> or <code>cgroup memory.low</code>.
                    </div>
                    <div>
                      <strong>Block I/O Triage:</strong> Never trust <code>iostat %util</code> alone on NVMe. Compare{' '}
                      <code>biolatency</code> (<code>D2C</code>) vs. <code>biolatency -Q</code> (<code>Q2C</code>) to
                      pinpoint OS queue throttling (<code>Q2D</code>) vs. physical drive saturation (<code>D2C</code>).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the two-card playbook above as a quick incident checklist when latency spikes: <strong>Card 1</strong>{' '}
                covers user-space memory (checking <code>smaps_rollup</code> for <code>ptmalloc2</code> arena bloat,
                profiling allocations with <code>jeprof</code>, checking cross-core cache bouncing with{' '}
                <code>perf c2c</code>, and sizing Go <code>GOMEMLIMIT &ge; 1.4 × H_live</code>). <strong>Card 2</strong>{' '}
                covers kernel VM and storage (<code>PSI memory full</code>, <code>pgsteal_direct</code>, and{' '}
                <code>biolatency</code> vs. <code>biolatency -Q</code>).
              </p>
              <p>
                Notice how Chapters 1–4 unify: when P99 explodes under load, determine first whether threads are burning
                CPU (<code>On-CPU Flame Graph</code> + <code>TMA</code> + <code>perf c2c</code> +{' '}
                <code>Mark Assist</code>) or sleeping off-CPU (<code>Off-CPU</code> + <code>PSI</code> +{' '}
                <code>majflt</code> + <code>biolatency Q2D/D2C</code>).
              </p>
            </>
          ),
        },
        {
          id: 'allocator-gc-io-cliff-lab-slide',
          title: 'Interactive Lab: Allocator Bloat, GC Cliffs & blktrace Q2D/D2C Triage',
          subtitle:
            'Predict → Observe → Explain (POE): diagnose cross-thread slab fragmentation, Go GOGC/GOMEMLIMIT thrashing, blktrace Q2D vs. D2C separation, and Page-Cache Direct Reclaim',
          tag: 'Interactive Lab · Memory, GC & I/O',
          fragments: 0,
          takeaway:
            'Always form a quantitative hypothesis from symptoms before opening allocator dumps, GC traces, or blktrace histograms.',
          visual: <AllocatorGcIoCliffLab />,
          notes: (
            <>
              <p>
                Work through all four production scenarios starting from Step 0 (select your prediction first, then step
                through Subsystem View, Kernel &amp; Runtime Counters, and Verdict &amp; Fix):
              </p>
              <ol>
                <li>
                  <strong>Cross-Thread Slab Bloat:</strong> <code>ptmalloc2</code> 3.4× RSS bloat + 64 B false sharing;
                  toggle to <code>jemalloc</code> decay purging + 64 B padding.
                </li>
                <li>
                  <strong>Go GOGC / GOMEMLIMIT Cliff:</strong> Tiny STW pause (0.4 ms) yet 380 ms P99 from 68% Mark
                  Assist CPU throttling near 4.0 GiB cap.
                </li>
                <li>
                  <strong>blktrace Q2D vs. D2C:</strong> <code>iostat</code> shows <code>%util=99%</code>,{' '}
                  <code>await=18.4 ms</code>, yet NVMe hardware <code>D2C</code> is only <code>0.28 ms</code>—98.5% is
                  kernel queue wait (<code>Q2D</code>)!
                </li>
                <li>
                  <strong>Page-Cache Direct Reclaim:</strong> Buffered table scan pollutes cache, driving{' '}
                  <code>PSI memory full = 24.2%</code> and <code>8,400/s</code> major faults while NVMe{' '}
                  <code>D2C</code> stays at <code>300 us</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chapter-4-synthesis',
          title: 'Diagnostic Check: End-to-End Storage, VM & Memory Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Separating Q2D from D2C prevents useless hardware upgrades when the real culprit is Linux cgroup throttling or buffered writeback queueing.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput logging service on an NVMe instance reports request P99 latency jumping to 45 ms during compaction bursts. iostat -xz prints %util = 99.4%, aqu-sz = 52, and w_await = 21.5 ms. Meanwhile, /proc/pressure/memory is 0.0%, eBPF biolatency (default) shows D2C P99 = 0.32 ms, and biolatency -Q shows Q2C P99 = 21.8 ms."
              prompt="Which diagnosis and engineering remediation accurately explain this incident?"
              options={[
                {
                  id: 'a',
                  label: 'The NVMe SSD is failing hardware garbage collection; migrate to a faster drive to drop D2C below 21 ms',
                  detail: 'biolatency %util=99.4% proves the physical SSD controller is saturated.',
                },
                {
                  id: 'b',
                  label: 'glibc ptmalloc2 arena fragmentation triggered 21 ms minor page faults during compaction',
                  detail: 'Minor faults register in biolatency -Q as 21.8 ms block writes.',
                },
                {
                  id: 'c',
                  label: 'The host is inside Linux Direct Reclaim thrashing the page cache, causing 21 ms major faults',
                  detail: 'PSI memory at 0.0% indicates heavy anonymous page-cache eviction.',
                },
                {
                  id: 'd',
                  label: 'Physical NVMe hardware is healthy (D2C = 0.32 ms); 98.5% of await is kernel block-layer queueing (Q2D = 21.48 ms) from bursty buffered writes or cgroup io.max / I/O scheduler queuing—fix by tuning io.max/scheduler=none and pacing bounded O_DIRECT io_uring writes',
                  detail: 'Q2D = Q2C − D2C = 21.8 − 0.32 = 21.48 ms proves the delay sits inside the OS queue before reaching the NVMe submission ring.',
                },
              ]}
              correctId="d"
              explanation="Subtracting default eBPF biolatency (D2C = 0.32 ms) from biolatency -Q (Q2C = 21.8 ms) proves Q2D = 21.48 ms—over 98% of iostat w_await is spent waiting in the Linux block-layer queue before the NVMe driver even rings the submission doorbell! Since PSI memory is 0%, there is no VM reclaim crisis. Removing cgroup io.max burst bottlenecks, setting scheduler=none, and pacing bounded O_DIRECT io_uring writes eliminates the Q2D queue."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the subtraction step by step:</strong> <code>iostat -xz</code> reports{' '}
                <code>w_await = 21.5 ms</code> (total Q2C time) and <code>aqu-sz = 52</code> queued requests, which
                looks scary—yet <code>biolatency</code> (default) shows physical NVMe <code>D2C P99 = 0.32 ms</code>!
                Subtracting <code>21.8 ms (Q2C) − 0.32 ms (D2C) = 21.48 ms</code> proves 98.5% of the delay sits in OS
                block queueing (<code>Q2D</code>) before commands even hit the SSD.
              </p>
              <p>
                Notice how cleanly this unifies Chapter 2’s <code>R = W + S</code> with Chapter 4’s block-layer probes:
                <code>iostat await</code> gives you <code>R</code>, <code>biolatency</code> gives you physical device{' '}
                <code>S</code> (<code>D2C</code>), and <code>Q2C − D2C</code> isolates OS queue wait <code>W</code> (
                <code>Q2D</code>)! Meanwhile <code>PSI memory = 0%</code> rules out Direct Reclaim (Option C) and minor
                faults (Option B).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
