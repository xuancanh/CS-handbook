import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { LoadTestAndCapacityModelLab } from './labs/LoadTestAndCapacityModelLab';

function EbpfUnwindingSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Frame Pointer unwinding, eBPF DWARF eh_frame table unwinding, and Linux Kernel ORC unwinding with asynchronous debuginfod symbolization"
    >
      <rect x="12" y="8" width="796" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2024–2026 Always-On eBPF Whole-System Unwinding Pipeline (&lt; 1% CPU Overhead)
      </text>
      <text x="792" y="30" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        19 Hz Coprime perf_event Timer → Kernel + User Stacks
      </text>

      {/* Left: 3 Unwinders */}
      <rect x="26" y="48" width="232" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="142" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Kernel Space: Linux ORC
      </text>
      <text x="142" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Oops Rewind Capability (O(log N) table)
      </text>

      <rect x="26" y="102" width="232" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="142" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. User Space: eBPF .eh_frame / DWARF
      </text>
      <text x="142" y="137" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tail-call unwind without copying 16 KiB stack
      </text>
      <text x="142" y="149" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        (+ emerging SFrame compact unwind format)
      </text>

      <rect x="26" y="162" width="232" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="142" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        3. FP / JIT: RBP Chain + perf.map
      </text>
      <text x="142" y="195" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -fno-omit-frame-pointer · JVM / V8 / Go
      </text>

      {/* Arrow to eBPF Map */}
      <line x1="258" y1="128" x2="314" y2="128" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="314,123 322,128 314,133" fill="var(--accent)" />

      {/* Middle: Kernel Ring Buffer / Aggregated Stack Map */}
      <rect x="318" y="64" width="224" height="124" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="430" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        eBPF Hash / Stack Map
      </text>
      <text x="430" y="106" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Key: (PID, ELF Build-ID, StackID)
      </text>
      <text x="430" y="123" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        In-kernel count aggregation!
      </text>
      <text x="430" y="140" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Drops duplicate stack transfers;
      </text>
      <text x="430" y="154" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        flushes folded counts every 10 s
      </text>
      <text x="430" y="174" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        CPU &lt; 0.7% · RAM &lt; 40 MiB
      </text>

      {/* Arrow to Symbolizer */}
      <line x1="536" y1="128" x2="586" y2="128" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="586,123 594,128 586,133" fill="var(--purple)" />

      {/* Right: Async Symbolization */}
      <rect x="596" y="54" width="196" height="144" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="694" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Async Symbolization
      </text>
      <text x="694" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        ELF GNU Build-ID
      </text>
      <text x="694" y="114" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Fetch stripped debuginfo via
      </text>
      <text x="694" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        debuginfod (HTTP cache)
      </text>
      <rect x="612" y="142" width="164" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="694" y="160" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Parca / Pyroscope Store
      </text>
      <text x="694" y="175" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Query any 3 AM 10 s window
      </text>
    </svg>
  );
}

function DiffFlameAndCiSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Differential flame graph comparing baseline before.folded against regression after.folded alongside noisy-VM Mann-Whitney U continuous integration gating"
    >
      <rect x="12" y="8" width="796" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Differential Flame Graphs + Noisy Multi-Tenant VM CI Regression Gates
      </text>

      {/* Left: Diff Flame Graph */}
      <rect x="26" y="46" width="380" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="66" fontSize="10.2" fontWeight="700" fill="var(--text)">
        A. Differential Flame Graph (Normalized -n)
      </text>
      <rect x="42" y="156" width="348" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="216" y="172" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        serve_http() (baseline width normalized)
      </text>
      <rect x="42" y="126" width="120" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="102" y="142" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        decode (−2.1%)
      </text>
      <rect x="168" y="126" width="222" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="279" y="142" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        match_acl() (+18.4% RED)
      </text>
      <rect x="190" y="96" width="178" height="24" rx="4" fill="var(--danger)" fillOpacity="0.22" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="279" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        linear_regex_scan() [Culprit]
      </text>
      <text x="216" y="83" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Red = CPU Share Grew · Blue = CPU Share Shrunk · White = Neutral
      </text>

      {/* Right: Mann-Whitney U + E-Divisive */}
      <rect x="422" y="46" width="372" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="438" y="66" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Multi-Tenant Cloud VM CI Gate
      </text>
      <text x="438" y="86" fontSize="9.2" fill="var(--text-secondary)">
        Naive ±5% mean alert fails under ±8% hypervisor CPU steal!
      </text>
      <rect x="438" y="98" width="340" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="450" y="115" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Mann–Whitney U (Rank-Sum, p &lt; 0.01)
      </text>
      <text x="450" y="131" fontSize="8.6" fill="var(--text-muted)">
        Distribution-free: ignores 1–2 noisy-neighbor outlier spikes
      </text>
      <rect x="438" y="146" width="340" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="450" y="163" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. E-Divisive Change-Point (Hunter / Nyrkiö)
      </text>
      <text x="450" y="179" fontSize="8.6" fill="var(--text-muted)">
        Flags persistent step-shifts across commit history
      </text>
    </svg>
  );
}

export const continuousProfilingAndPerfCiTopic: Topic = {
  id: 'continuous-profiling-perf-ci',
  number: '7.2',
  title: 'Continuous Fleet Profiling (2024–2026) & Performance CI Gates',
  summary:
    'Why 100 Hz on-demand perf misses 3 AM micro-bursts, always-on eBPF whole-system profiling (Parca, Pyroscope, Google GWP) at <1% CPU overhead using DWARF/eh_frame, Linux ORC, and debuginfod symbolization, differential flame graphs, and Mann–Whitney U / E-Divisive CI regression gates.',
  status: 'ready',
  sections: [
    {
      id: 'adhoc-sampling-vs-always-on-fleet',
      number: '7.2.1',
      title: 'Basics & Sampling Math: Why Ad-Hoc 100 Hz perf Misses 3 AM Micro-Bursts',
      depth: 'concept',
      summary:
        'Statistical limits of reactive SSH profiling against transient P99 micro-bursts, coprime sampling frequencies (19 Hz / 99 Hz) to prevent lockstep timer aliasing, and fleet-wide CPU/memory overhead budgets (< 1%).',
      terms: [
        'Always-On Continuous Profiling',
        'Lockstep Timer Aliasing',
        'Coprime Sampling Frequency (19 Hz)',
        'Google-Wide Profiling (GWP)',
      ],
      slides: [
        {
          id: 'why-adhoc-perf-misses-3am',
          title: 'Why 100 Hz On-Demand perf Misses 3 AM P99 Micro-Bursts',
          subtitle:
            'Comparing reactive Secure Shell (SSH) perf record sessions against always-on fleet-wide Central Processing Unit (CPU) profiling via Linux Performance Monitoring Unit (PMU) / Operating System (OS) timers at coprime Hertz (Hz) rates',
          tag: 'Concept · Sampling Blind Spots',
          fragments: 2,
          takeaway:
            'If an anomaly lasts 40 ms at 03:14 UTC and vanishes before an engineer opens an SSH shell, on-demand profiling captures zero samples—only always-on fleet profiling catches transient tail regressions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Profiler CPU Overhead vs. Fleet Micro-Burst Detection Window"
                defaultScale="linear"
                items={[
                  { label: 'On-Demand perf (999 Hz)', sublabel: '3–6% CPU · Misses 3 AM bursts (not running)', value: 4.5, displayValue: '4.5% CPU (Ad-hoc)', tone: 'danger' },
                  { label: 'Instrumentation / DTrace uprobe', sublabel: '15–40% CPU on hot functions · Unusable always-on', value: 22.0, displayValue: '22.0% CPU (Prohibitive)', tone: 'danger' },
                  { label: 'Always-On eBPF (19 Hz/core)', sublabel: '< 0.7% CPU · Captures 19,000 samples/s across 1k cores', value: 0.65, displayValue: '0.65% CPU (Always-On)', tone: 'ok' },
                  { label: 'Always-On eBPF (99 Hz/core)', sublabel: '~1.4% CPU · High-resolution canary pools', value: 1.4, displayValue: '1.40% CPU (Canary)', tone: 'accent' },
                ]}
                footnote="Coprime frequencies (19 Hz, 49 Hz, 99 Hz) avoid lockstep synchronization with 100 Hz / 250 Hz / 1,000 Hz kernel tick and cron timers."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="pitfall" title="The 100 Hz Lockstep Aliasing Bug">
                    Sampling at exactly <code>100 Hz</code> (every <code>10.000 ms</code>) synchronizes with <code>10 ms</code> kernel scheduler ticks, garbage collection pacers, and periodic health-check timers—systematically over- or under-counting periodic work. Always pick a coprime rate like <code>19 Hz</code> or <code>99 Hz</code>!
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Fleet Aggregation Replaces High Local Hz">
                    You do not need <code>4,000 Hz</code> on one machine. At <code>19 Hz</code> across a <code>1,000-core</code> microservice fleet, you collect <code>19,000 stack traces/sec</code> continuously at <code>&lt; 0.7%</code> CPU overhead—turning 3 AM mysteries into historical flame graphs.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 profiler rows in the chart above: running ad-hoc <code>perf record -F 999</code> or
                uprobe instrumentation burns <code>4.5–22%</code> CPU and only runs <em>after</em> an engineer SSHs into a
                sick host—long after a <code>40 ms</code> 3 AM micro-burst has vanished! Switching to always-on{' '}
                <strong>Extended Berkeley Packet Filter (eBPF)</strong> sampling at coprime <code>19 Hz/core</code>{' '}
                costs just <code>0.65%</code> CPU while capturing <code>19,000</code> fleet stack traces every second.
              </p>
              <p>
                Google-Wide Profiling (GWP, OSDI 2010) proved that continuous fleet profiling pays for itself multiple
                times over: even a <code>0.5%</code> profiler overhead routinely discovers <code>5–15%</code> wasted CPU
                in compression, memory allocation, or regex parsing across thousands of production hosts.
              </p>
            </>
          ),
          references: [
            {
              label: 'Google-Wide Profiling: A Continuous Profiling Infrastructure for Data Centers',
              authors: 'Gang Ren, Eric Tune, Tipp Moseley, Yixin Shi, Silvius Rus, Robert Hundt',
              venue: 'IEEE Micro / OSDI',
              year: 2010,
              note: 'Foundational architecture for low-overhead (<1%) always-on production fleet profiling.',
            },
          ],
        },
        {
          id: 'sampling-detection-probability-math',
          title: 'Formal Sampling Math: Burst Detection Probability & Overhead Budget',
          subtitle:
            'Hand-traceable binomial bound showing why a 40 ms burst vanishes on 1 host at 19 Hz yet yields ~152 samples across 200 fleet cores',
          tag: 'Formal Theory · Sampling Bounds',
          fragments: 0,
          takeaway:
            'Low per-core sampling frequency (19 Hz) trades single-host resolution for fleet-wide statistical power while guaranteeing strict < 1% CPU overhead.',
          visual: (
            <Derivation
              title="Fleet Sampling Probability vs. Single-Host Blindness"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single-Host Expected Samples in a 40 ms Burst at f = 19 Hz',
                  tex: 'E[K_{\\text{1 core}}] = f \\cdot \\Delta t_{\\text{burst}} = 19\\text{ Hz} \\times 0.040\\text{ s} = 0.76\\text{ samples}',
                  note: 'On 1 core, P(K = 0) = e^{-0.76} ≈ 46.8%—nearly half of 40 ms micro-bursts leave zero trace!',
                },
                {
                  label: 'Fleet-Wide Expected Samples Across M = 200 Cores Running Identical Binary',
                  tex: 'E[K_{\\text{fleet}}] = M \\cdot f \\cdot \\Delta t_{\\text{burst}} = 200 \\times 19 \\times 0.040 = 152\\text{ samples}',
                  note: 'Across 200 cores experiencing a coordinated burst (e.g. cache expiry or cert reload), 152 samples capture the full stack distribution cleanly.',
                },
                {
                  label: 'CPU Overhead Budget Per Sample (c_sample ≈ 350 μs with eBPF Unwind)',
                  tex: '\\text{CPU Overhead} = f \\cdot c_{\\text{sample}} = 19\\text{ s}^{-1} \\times 350\\text{ }\\mu\\text{s} = 0.00665 = 0.665\\%',
                  note: 'At ~350 microseconds per eBPF kernel+user stack unwind and map update, 19 Hz stays comfortably under the 1% Staff SLO overhead ceiling.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three-step binomial/overhead proof above: at <code>19 Hz</code> on a single core, a{' '}
                <code>40 ms</code> stall expects only <MathFormula tex="19 \times 0.04 = 0.76" /> samples (missing nearly
                half of bursts via <MathFormula tex="e^{-0.76} = 46.8\%" />). Across a <code>200-core</code> fleet,
                however, expected samples multiply to <code>152</code>—giving crystal-clear stack resolution for{' '}
                <code>0.665%</code> CPU!
              </p>
              <p>
                What if a burst hits only <strong>1 host</strong> (e.g., a single-shard Zipfian hot key) for <code>40 ms</code>? On an 8-core pod, <code>8 × 0.76 = 6.08</code> expected samples—and if the shard stalls for <code>500 ms</code>, <code>8 × 19 × 0.5 = 76</code> samples! Plus, continuous profilers can pair low-rate CPU timers with <strong>latency-triggered eBPF off-CPU probes</strong> when request latency crosses a threshold.
              </p>
            </>
          ),
        },
        {
          id: 'gwp-fleet-profiler-architecture',
          title: 'Always-On Fleet Architecture: GWP, Parca & Grafana Pyroscope',
          subtitle:
            'How modern continuous profilers collect, deduplicate, compress, and query 19 Hz stack profiles across 10,000+ hosts without network or storage blowup',
          tag: 'Concept · Fleet Architecture',
          fragments: 2,
          takeaway:
            'Always-on fleet profilers hash unique stack traces into integer IDs inside eBPF kernel maps, flush compact deltas every 10 seconds, and index by service, pod, and commit SHA.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. Three-Stage Fleet Pipeline (&lt; 1% Overhead)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Node Agent (19 Hz):</strong> Attaches eBPF <code>perf_event</code> timer per core, unwinds
                      kernel + user stacks, and increments <code>counts[pid, build_id, stack_id]</code> in RAM.
                    </div>
                    <div>
                      <strong>10-Second Flush:</strong> Emits deduplicated pprof/Arrow batches (~5–20 KB/s per host)
                      tagged with Kubernetes labels (<code>pod</code>, <code>az</code>, <code>git_sha</code>).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    2. Time-Travel 3 AM Incident Queries
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Zero Reproduction Needed:</strong> Open any 10-second historical window during a 3 AM
                      P99 spike and inspect exact On-CPU/Off-CPU flame graphs for the degraded pod.
                    </div>
                    <div>
                      <strong>Exemplar Linking (2024–2026):</strong> OpenTelemetry traces attach span/profile IDs so
                      clicking a single slow <code>420 ms</code> trace jumps directly to the concurrent CPU profile!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why continuous profiling changes incident response culture: instead of trying to reproduce a
                fleeting memory spike or mutex storm in staging—or scrambling to SSH into a container before Kubernetes
                restarts it—every pod’s stack history is already stored and searchable by commit SHA, AZ, and exact
                second!
              </p>
              <p>
                In 2024–2026 production stacks, projects like <strong>Parca</strong> (Polar Signals) and{' '}
                <strong>Grafana Pyroscope</strong> also pair continuous eBPF profiles with OpenTelemetry span{' '}
                <strong>exemplars</strong>, connecting RED Duration spikes (Ch 1) directly to exact offending functions.
              </p>
            </>
          ),
          terms: ['Always-On Continuous Profiling', 'Google-Wide Profiling (GWP)'],
        },
      ],
    },
    {
      id: 'ebpf-unwinding-dwarf-orc-debuginfod',
      number: '7.2.2',
      title: '2024–2026 SOTA: eBPF Whole-System Unwinding (DWARF, ORC, SFrame) & debuginfod',
      depth: 'sota',
      summary:
        'Always-on Extended Berkeley Packet Filter (eBPF) stack unwinding (Parca, Grafana Pyroscope) across kernel and stripped user-space binaries using Oops Rewind Capability (ORC), DWARF .eh_frame tables, emerging SFrame, ELF Build-IDs, and debuginfod.',
      terms: [
        'Extended Berkeley Packet Filter (eBPF)',
        'DWARF .eh_frame Unwinding',
        'Linux ORC (Oops Rewind Capability)',
        'SFrame Compact Unwind Format',
        'debuginfod & ELF Build-ID',
      ],
      slides: [
        {
          id: 'ebpf-unwinding-dwarf-orc-sframe',
          title: 'Always-On eBPF Profiling: Unwinding Without Frame Pointers',
          subtitle:
            'How Parca Agent and Grafana Pyroscope walk kernel stacks via Oops Rewind Capability (ORC) and user-space Application Binary Interface (ABI) frames via Frame Pointers (FP), Debugging With Attributed Record Formats (DWARF) .eh_frame, or Simple Frame (SFrame) over Executable and Linkable Format (ELF) binaries and Just-In-Time (JIT) Java Virtual Machine (JVM) / V8 runtimes in 2024–2026',
          tag: '2024–2026 SOTA · Stack Unwinding',
          fragments: 2,
          takeaway:
            'Modern eBPF profilers unwind stripped C++/Rust/Go binaries in kernel space via parsed .eh_frame tables (or ORC for the kernel) without copying 16 KiB raw stacks to user space or recompiling with -fno-omit-frame-pointer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <EbpfUnwindingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="research" title="DWARF .eh_frame vs. Linux ORC vs. SFrame">
                    Old <code>perf --call-graph dwarf</code> copied <code>8–16 KiB</code> of raw stack per sample to disk (<code>10–25%</code> overhead!). Modern eBPF profilers (Parca / Polar Signals, Pyroscope) parse Executable and Linkable Format (<strong>ELF</strong>) <code>.eh_frame</code> compact tables into eBPF maps and unwind inside chained eBPF tail calls—while Linux uses <strong>ORC</strong> for kernel frames and binutils/glibc are adopting <strong>SFrame</strong> for 10× smaller unwind tables.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Frame Pointer Trade-Off (Fedora / Ubuntu 24.04)">
                    Compiling with <code>-fno-omit-frame-pointer</code> lets eBPF walk the <code>RBP</code> chain in ~20 instructions (<code>&lt; 0.3%</code> overhead), at a small ~1–2% CPU register cost in tight loops. When third-party binaries or Rust/C++ dependencies omit Frame Pointers, eBPF <code>.eh_frame</code> unwinding rescues truncated <code>[unknown]</code> stacks.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why in-kernel aggregation in an eBPF hash map is crucial: instead of pushing 19,000 raw stack buffers per second across the kernel-to-user-space ring buffer, eBPF hashes the unwound instruction-pointer array into a <code>stack_id</code> integer and increments a counter inside a kernel per-CPU map. User-space agents read aggregated counts only once every <code>10 seconds</code>!
              </p>
            </>
          ),
          references: [
            {
              label: 'Continuous Profiling with eBPF DWARF Unwinding',
              authors: 'Javier Honduvilla Coto, Frederic Branczyk (Polar Signals / Parca)',
              venue: 'Polar Signals Engineering / FOSDEM',
              year: 2023,
              note: 'Details in-kernel eBPF .eh_frame unwinding via tail calls for stripped native binaries.',
            },
            {
              label: 'The Linux Kernel ORC Unwinder Documentation',
              authors: 'Josh Poimboeuf',
              venue: 'Linux Kernel Documentation (x86/orc-unwinder)',
              year: 2017,
              note: 'Replaces in-kernel DWARF with compact O(log N) binary-searchable stack unwind tables.',
            },
          ],
        },
        {
          id: 'debuginfod-symbolization-jit',
          title: 'Symbolization Pipeline: ELF Build-IDs, debuginfod & JIT Maps',
          subtitle:
            'Resolving raw virtual instruction addresses into source files and line numbers for stripped release Executable and Linkable Format (ELF) binaries in Continuous Integration (CI) and Just-In-Time (JIT) Java Virtual Machine (JVM) runtimes without shipping 500 MiB debug symbols to production containers',
          tag: '2024–2026 SOTA · Symbolization',
          fragments: 0,
          takeaway:
            'Keep production containers small and stripped: tag binaries with a GNU Build-ID, upload DWARF symbols to an internal debuginfod server, and let the continuous profiler symbolize asynchronously.',
          visual: (
            <CodeWalkthrough
              title="Production eBPF Agent Setup & Symbolization Verification"
              filename="ebpf_profiler_ops.sh"
              language="bash"
              code={`# 1. Verify production binary contains .note.gnu.build-id & .eh_frame (even when stripped!)
readelf -n ./checkout-svc | grep -A2 "Build ID"
readelf -S ./checkout-svc | grep -E "eh_frame|sframe"

# 2. Extract separate debug symbols in CI & publish to internal debuginfod (never bloat prod image)
objcopy --only-keep-debug ./checkout-svc ./checkout-svc.debug
strip --strip-debug ./checkout-svc
# CI pushes checkout-svc.debug keyed by Build-ID to https://debuginfod.internal/

# 3. Run Parca / Pyroscope eBPF agent at 19 Hz with DWARF unwinding & remote symbolization
parca-agent --profiling-cpu-sampling-frequency=19 --dwarf-unwinding-pids-enable \\
  --remote-store-address=parca.monitoring.svc:7070 \\
  --debuginfod-upstream-servers=https://debuginfod.internal

# 4. For JVM / Node.js / V8 JIT frames, expose perf-map or jitdump so dynamic addresses resolve
java -XX:+PreserveFramePointer -XX:+UnlockDiagnosticVMOptions -XX:+DumpPerfMapAtExit -jar app.jar`}
              steps={[
                {
                  title: 'Check Build-ID & .eh_frame Presence',
                  lines: [1, 3],
                  tag: 'ELF Metadata',
                  explanation:
                    'Every compiled binary needs a deterministic GNU Build-ID (unique hash of code + metadata) and .eh_frame (kept by default for C++/Rust unwinding).',
                },
                {
                  title: 'Split Debuginfo Out of Production Containers',
                  lines: [5, 8],
                  tag: 'Image Hygiene',
                  explanation:
                    'strip --strip-debug keeps production Docker images tiny while objcopy preserves full DWARF function/line tables in CI artifacts indexed by Build-ID on debuginfod.',
                },
                {
                  title: 'Attach Always-On 19 Hz eBPF Agent',
                  lines: [10, 13],
                  tag: 'Fleet Agent',
                  explanation:
                    'parca-agent (or Grafana Alloy/Pyroscope eBPF) samples at 19 Hz, unwinds kernel (ORC) + user (.eh_frame) stacks in eBPF, and streams compact Build-ID + offset tuples.',
                },
                {
                  title: 'Resolve Dynamic JIT Frames',
                  lines: [15, 16],
                  tag: 'JIT Support',
                  explanation:
                    'Managed runtimes (JVM, V8) compile bytecode at runtime outside static ELF files. Enable frame pointers plus perf-map / jitdump so dynamic JIT addresses symbolize.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps in <code>ebpf_profiler_ops.sh</code>: Step 1 verifies each ELF binary carries a
                unique <code>.note.gnu.build-id</code> and <code>.eh_frame</code> section; Step 2 strips heavy DWARF
                debuginfo out of the production container image and uploads it to <code>debuginfod</code> keyed by
                Build-ID; Step 3 runs the 19 Hz eBPF agent; and Step 4 enables frame pointers + <code>perf-map</code>{' '}
                so dynamic JVM/V8 JIT frames symbolize cleanly alongside native C++/Rust frames.
              </p>
              <p>
                Notice a subtle security win too: production nodes never need source-symbol tables mounted locally on disk, because raw virtual addresses are mapped to <code>(build_id, relative_offset)</code> and symbolized centrally inside the observability backend!
              </p>
            </>
          ),
        },
        {
          id: 'check-ebpf-unwinding-debuginfod',
          title: 'Diagnostic Check: eBPF Unwinding & Symbolization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'In-kernel eBPF .eh_frame/ORC unwinding plus out-of-band debuginfod symbolization solves both truncated stacks and container bloat at < 1% CPU.',
          visual: (
            <CheckQuestion
              scenario="A fleet of stripped C++20 microservices compiled without -fno-omit-frame-pointer runs in lightweight 60 MiB containers. Engineers attach perf record -g during an incident and see 80% [unknown] frames; switching to perf record --call-graph dwarf spikes CPU by +14% and fills /tmp with 4 GiB/min traces."
              prompt="Which 2024–2026 continuous profiling architecture restores full stack traces at < 1% CPU overhead without bloating container images?"
              options={[
                {
                  id: 'a',
                  label: 'Deploy an always-on 19 Hz eBPF profiler (Parca/Pyroscope) that unwinds .eh_frame tables in kernel eBPF tail calls and resolves stripped Build-IDs asynchronously via debuginfod',
                  detail: 'Avoids copying raw 16 KiB stacks per sample and keeps stripped binaries tiny in production.',
                },
                {
                  id: 'b',
                  label: 'Increase perf record sampling frequency to 4,000 Hz in fp mode so missing RBP frames are statistically interpolated',
                  detail: 'Higher frequency cannot reconstruct missing Frame Pointers on stripped binaries.',
                },
                {
                  id: 'c',
                  label: 'Ship unstripped 800 MiB DWARF binaries inside every container and run perf --call-graph dwarf continuously',
                  detail: 'Copying raw stacks for user-space DWARF unwinding still burns 10–25% CPU and disk bandwidth.',
                },
                {
                  id: 'd',
                  label: 'Disable Linux kernel ORC unwinding so user-space stack pointers align with 64-byte cache lines',
                  detail: 'ORC is the kernel-space unwinder; disabling it breaks kernel stack traces.',
                },
              ]}
              correctId="a"
              explanation="Copying 8–16 KiB of raw user stack per sample for offline DWARF unwinding (perf --call-graph dwarf) is what causes the +14% CPU and multi-gigabyte disk explosion. Always-on eBPF profilers parse .eh_frame unwind tables once, walk frames in-kernel via eBPF tail calls, aggregate stack counts in kernel hash maps at 19 Hz (<0.7% CPU), and resolve Build-IDs out-of-band via debuginfod."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through why Option A solves both bottlenecks:</strong> Offline <code>perf --call-graph dwarf</code>{' '}
                must copy <code>8–16 KiB</code> of raw user stack per sample into ring buffers because user-space has to
                decode <code>.eh_frame</code> later. Always-on eBPF profilers load compact <code>.eh_frame</code> unwind
                tables into kernel maps and unwind in kernel space—sending only tiny integer StackIDs across the ring
                buffer while <code>debuginfod</code> handles symbols out-of-band!
              </p>
              <p>
                Keep in mind that Go 1.7+ on x86_64/arm64 preserves frame pointers by default, whereas optimized C/C++ and Rust binaries traditionally omit them unless explicitly compiled with <code>-C force-frame-pointers=yes</code> or unwound via <code>.eh_frame</code>/<code>SFrame</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'diff-flame-perf-ci-capstone-lab',
      number: '7.2.3',
      title: 'Differential Flame Graphs, Noisy-VM CI Gates & Capstone Interactive Lab',
      depth: 'sota',
      summary:
        'Isolating exact code regressions with normalized Differential Flame Graphs (before.folded vs. after.folded), statistical Performance CI gating on noisy multi-tenant cloud VMs via Mann–Whitney U and E-Divisive change-point detection, the capstone LoadTestAndCapacityModelLab, and chapter synthesis check.',
      terms: [
        'Differential Flame Graph',
        'Mann–Whitney U Test',
        'E-Divisive Change-Point Detection',
        'Noisy-Neighbor Virtual Machine (VM) Jitter',
      ],
      slides: [
        {
          id: 'differential-flame-graphs',
          title: 'Differential Flame Graphs: Pinpointing Regressions Visually',
          subtitle:
            'Comparing before.folded vs. after.folded with sample normalization (-n) so red frames expose real Central Processing Unit (CPU) growth and blue frames expose wins in Continuous Integration (CI) Scalable Vector Graphics (SVG) reports',
          tag: 'SOTA · Differential Profiling',
          fragments: 1,
          takeaway:
            'Never eyeball two side-by-side flame graphs: compute a normalized differential flame graph (difffolded.pl -n) so only functions whose relative CPU share changed light up red or blue.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <DiffFlameAndCiSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Generating Normalized Differential Flame Graphs From Fleet Profiles"
                  filename="diff_flamegraph.sh"
                  language="bash"
                  code={`# 1. Collapse perf.data stacks for baseline (v4.17) and canary (v4.18) into folded format
perf script -i before.perf.data | stackcollapse-perf.pl > before.folded
perf script -i after.perf.data | stackcollapse-perf.pl > after.folded

# 2. CRITICAL: Pass -n (normalize total sample counts!) so unequal traffic volume doesn't paint all frames red
difffolded.pl -n before.folded after.folded | flamegraph.pl \\
  --title="v4.17 -> v4.18 CPU Diff (Red = Regression)" > diff_v418.svg

# 3. Inspect top positive delta callstacks directly in terminal CI logs
awk 'BEGIN{FS=" "} {d=$3-$2; if (d>0) print d, $1}' <(difffolded.pl -n before.folded after.folded) \\
  | sort -nr | head -n 5`}
                  steps={[
                    {
                      title: 'Collapse Baseline & Canary Stacks to Folded Format',
                      lines: [1, 3],
                      tag: 'Extract',
                      explanation:
                        'Convert raw perf.data captures (or pprof via go tool pprof -raw | stackcollapse-go.pl) into folded stack lines (main;authorize_request;validate_acl_rules 4120) over matched traffic windows.',
                    },
                    {
                      title: 'Normalize Sample Counts (-n) Before Diffing',
                      lines: [5, 7],
                      tag: 'Normalization Bug Fix',
                      explanation:
                        'If before.folded had 100k samples and after.folded had 140k samples (longer window or higher RPS), un-normalized diffs paint EVERY frame red. Passing -n normalizes totals before subtracting!',
                    },
                    {
                      title: 'Rank Top Regressing Call Paths in CI',
                      lines: [9, 11],
                      tag: 'CI Summary',
                      explanation:
                        'Print the top 5 stack paths by positive normalized delta directly onto the pull-request comment alongside the interactive SVG.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A of the SVG and the 3-step script above: in a differential flame graph, frame{' '}
                <strong>width</strong> shows the <em>after</em> profile’s CPU share, while <strong>color</strong> encodes
                the change from <em>before</em> (red = grew, blue = shrunk). Passing <code>-n</code> to{' '}
                <code>difffolded.pl</code> scales total sample counts before subtracting so higher traffic volume never
                paints healthy frames red.
              </p>
              <p>
                Notice a subtle differential flame graph limitation: if a function completely disappears in <code>after.folded</code>, it has zero width on the <code>after</code> frame layout (blue drops are only visible on paths that still exist or when you flip the diff direction <code>difffolded.pl -n after.folded before.folded</code> to inspect eliminated bottlenecks).
              </p>
            </>
          ),
          references: [
            {
              label: 'The Flame Graph (including Differential Flame Graphs)',
              authors: 'Brendan Gregg',
              venue: 'Communications of the ACM 59(6)',
              year: 2016,
              note: 'Formalizes folded stack representation, differential color encoding, and normalization.',
            },
          ],
        },
        {
          id: 'perf-ci-gates-noisy-vms',
          title: 'Performance CI Gates on Noisy Cloud Virtual Machines (VMs)',
          subtitle:
            'Replacing brittle ±5% mean thresholds with non-parametric Mann–Whitney U rank tests and E-Divisive change-point detection across Continuous Integration (CI) runs',
          tag: 'Staff App · Statistical CI Gates',
          fragments: 1,
          takeaway:
            'Cloud CI runners suffer 5–15% hypervisor noisy-neighbor jitter and bimodal outliers; use Mann–Whitney U rank tests on paired runs plus E-Divisive change-point detection across commit history.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Noisy-VM Regression Gate: Mann–Whitney U + Effect Size Check"
                filename="perf_ci_gate.py"
                language="python"
                code={`from scipy.stats import mannwhitneyu
import statistics

def evaluate_perf_gate(baseline_ms: list[float], candidate_ms: list[float],
                       alpha: float = 0.01, min_shift_pct: float = 5.0) -> tuple[bool, str]:
    # 1. Require sufficient independent iterations (interleave A/B runs on same host!)
    if len(baseline_ms) < 20 or len(candidate_ms) < 20:
        return False, "Insufficient samples (n < 20) to reject noisy-neighbor jitter"

    # 2. Non-parametric Mann-Whitney U (one-sided: test if candidate > baseline)
    stat, p_val = mannwhitneyu(candidate_ms, baseline_ms, alternative="greater")

    # 3. Practical significance via median shift (ignores single GC/steal outlier)
    med_base = statistics.median(baseline_ms)
    med_cand = statistics.median(candidate_ms)
    shift_pct = ((med_cand - med_base) / med_base) * 100.0

    # Gate fails ONLY if BOTH statistically significant (p < 0.01) AND practically > 5%
    regressed = (p_val < alpha) and (shift_pct >= min_shift_pct)
    verdict = f"shift={shift_pct:+.2f}%, U={stat:.0f}, p={p_val:.5f}"
    return (not regressed), verdict`}
                steps={[
                  {
                    title: 'Interleave A/B Trials & Enforce Sample Count',
                    lines: [4, 8],
                    tag: 'Experiment Design',
                    explanation:
                      'Run baseline and candidate interleaved (A-B-A-B) on the same VM or bare-metal runner so slow hypervisor drift affects both groups equally.',
                  },
                  {
                    title: 'Test Rank Shift with Mann–Whitney U',
                    lines: [10, 11],
                    tag: 'Non-Parametric Test',
                    explanation:
                      'Latency distributions on cloud VMs are heavily skewed and non-Gaussian. Mann–Whitney U compares ranks rather than means, staying immune to one 200 ms VM steal outlier.',
                  },
                  {
                    title: 'Pair Statistical p-Value With Practical Median Shift',
                    lines: [13, 19],
                    tag: 'Dual Threshold',
                    explanation:
                      'With large n, even a meaningless +0.4% shift can reach p < 0.01. Requiring BOTH p < 0.01 AND median shift >= 5% prevents alert fatigue while catching real regressions.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="E-Divisive Change-Point Detection (Hunter / Nyrkiö, 2020–2026)">
                  For continuous nightly benchmarks across hundreds of commits, MongoDB’s <strong>Hunter</strong> (and its successor <strong>Nyrkiö</strong>) applies <strong>E-Divisive with Medians</strong> (Daly et al., ICPE 2020) over the time series of benchmark medians—detecting exact commit indices where a persistent step-change occurred without requiring manual baseline pinning.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>mean ± 5%</code> alerts fail in practice: if a single CI run experiences a <code>40 ms</code> hypervisor preemption during <code>20</code> iterations of a <code>5 ms</code> test, the arithmetic mean jumps by <code>+35%</code> while the median barely moves—triggering constant false rollbacks. Combining A/B interleaving, Mann–Whitney U, and E-Divisive change-point analysis eliminates noisy-neighbor churn.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Use of Change Point Detection to Identify Software Performance Regressions in a Continuous Integration System',
              authors: 'David Daly, William Brown, Henrik Ingo, Jim O’Leary, David Bradford',
              venue: 'ACM/SPEC ICPE',
              year: 2020,
              note: 'Introduces E-Divisive change-point detection in MongoDB CI (open-sourced as Hunter / Nyrkiö).',
            },
            {
              label: 'On a Test of Whether One of Two Random Variables is Stochastically Larger than the Other',
              authors: 'H. B. Mann, D. R. Whitney',
              venue: 'Annals of Mathematical Statistics 18(1)',
              year: 1947,
              note: 'Defines the non-parametric Mann–Whitney U rank-sum test used in noisy-VM benchmark gates.',
            },
          ],
        },
        {
          id: 'load-test-capacity-model-lab-slide',
          title: 'Interactive Lab: Load Generation, AZ Failover & Differential Profiling',
          subtitle:
            'Predict → Observe → Explain (POE): compare Open-Loop vs. Closed-Loop Coordinated Omission under a 200 ms GC pause, Zipfian shard skew, N+1 vs. N+2 AZ failover headroom, and eBPF Differential Flame Graph regression hunting',
          tag: 'Interactive Lab · Capstone Synthesis',
          fragments: 0,
          takeaway:
            'Predict the mechanism from symptoms first—then toggle between naive and Staff-grade load generation, AZ sizing, and eBPF profiling models to verify the quantitative outcome.',
          visual: <LoadTestAndCapacityModelLab />,
          notes: (
            <>
              <p>
                Walk through all four Staff production scenarios starting at Step 0 (select your prediction above the diagram, then step through System Model View, Telemetry &amp; Math, and Verdict &amp; Runbook):
              </p>
              <ol>
                <li>
                  <strong>Coordinated Omission (200 ms GC):</strong> Watch 10 closed-loop VUs under-report P99 by <code>29.4×</code> (<code>7.2 ms</code> vs. <code>212 ms</code>).
                </li>
                <li>
                  <strong>Zipfian Skew vs. Uniform Keys:</strong> See Shard 0 surge to <code>152%</code> capacity while cluster average stays <code>48%</code>.
                </li>
                <li>
                  <strong>N+1 vs. N+2 AZ Failover:</strong> Observe how 1 AZ loss + 12% rolling deploy pushes N+1 to <code>88.6%</code> (past the 70% knee), while N+2 holds at <code>59.1%</code>.
                </li>
                <li>
                  <strong>eBPF Diff Flame Graph CI Gate:</strong> Catch an <code>O(N²)</code> <code>validate_acl_rules()</code> regression at <code>&lt; 0.7%</code> CPU amidst <code>±8%</code> VM noise.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chapter-6-synthesis',
          title: 'Diagnostic Check: Continuous Profiling & Noisy-VM CI Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Combine normalized differential flame graphs with non-parametric rank tests (Mann–Whitney U) or E-Divisive change-point detection to catch real code regressions without noisy-neighbor false positives.',
          visual: (
            <CheckQuestion
              scenario="A platform team runs nightly benchmarks on shared multi-tenant cloud VMs with ±9% CPU steal jitter. Their CI gate (mean_after > 1.05 * mean_before) pages engineers 3 times a week on noise, yet missed a real +12% P99 latency regression introduced 4 commits ago. Meanwhile, difffolded.pl without -n painted every stack frame bright red because the new run executed 30% more total requests."
              prompt="Which combination of fixes resolves BOTH the noisy-VM CI gating failures and the misleading all-red differential flame graph?"
              options={[
                {
                  id: 'a',
                  label: 'Lower the naive mean alert from +5% to +1% and increase perf frequency to 4,000 Hz',
                  detail: 'Tightening a mean threshold on ±9% noisy VMs worsens false positives.',
                },
                {
                  id: 'b',
                  label: 'Drop Mann–Whitney testing and use closed-loop ab -c 4 so hypervisor jitter pauses the load driver',
                  detail: 'Closed-loop ab introduces Coordinated Omission and hides real regressions.',
                },
                {
                  id: 'c',
                  label: 'Gate CI with interleaved A/B Mann–Whitney U (p < 0.01 + median shift) or E-Divisive change-point detection, and pass -n to difffolded.pl to normalize total sample counts before coloring CPU-share deltas',
                  detail: 'Rank/change-point statistics reject outlier VM steal spikes, while -n normalizes sample volume so only true proportional CPU regressions turn red.',
                },
                {
                  id: 'd',
                  label: 'Disable -n in difffolded.pl and switch from 19 Hz eBPF to 100 Hz perf synchronized with kernel ticks',
                  detail: '100 Hz causes lockstep timer aliasing and omitting -n preserves volume bias.',
                },
              ]}
              correctId="c"
              explanation="Without -n, difffolded.pl subtracts raw sample counts, so a run with 30% more traffic paints every function red even with zero per-request regression. Passing -n normalizes total sample counts first. On noisy multi-tenant VMs (±9% steal), replacing brittle ±5% mean thresholds with A/B interleaved Mann–Whitney U (p < 0.01 + practical median shift) and E-Divisive change-point detection isolates genuine step regressions cleanly."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through both fixes cleanly:</strong> First, un-normalized <code>difffolded.pl</code>{' '}
                subtracts raw sample counts, so a 30% longer or busier run looks 100% regressed; <code>-n</code>{' '}
                normalizes to equal total samples first. Second, replacing fragile mean thresholds with A/B interleaved{' '}
                <code>Mann–Whitney U</code> rank tests (and <code>E-Divisive</code> change-point detection across commits)
                rejects isolated hypervisor CPU steal spikes while catching persistent regressions.
              </p>
              <p>
                Together, Topics 7.1 and 7.2 close the full performance engineering loop: generate realistic open-loop Zipfian load against N+2 sized fleets, capture always-on 19 Hz eBPF profiles across every host at <code>&lt; 1%</code> CPU, diff normalized flame graphs, and gate releases statistically against noisy-VM drift.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
