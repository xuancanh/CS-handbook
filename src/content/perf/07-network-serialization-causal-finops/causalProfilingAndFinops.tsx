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
import { CausalProfilingFinopsLab } from './labs/CausalProfilingFinopsLab';

function HotVsCausalCriticalPathSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing a standard CPU profiler targeting non-critical Thread A at 74% CPU versus causal profiling identifying barrier Thread B at 21% CPU as the true throughput bottleneck"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Standard CPU Profilers Mislead: &quot;Hot&quot; Thread vs. Critical-Path Barrier
      </text>

      {/* Left: Standard CPU Flame Graph */}
      <rect x="26" y="46" width="374" height="152" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="213" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Standard perf / CPU Flame Graph
      </text>
      <rect x="44" y="80" width="256" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="172" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Thread A: audit_compress (74% CPU)
      </text>
      <rect x="306" y="80" width="76" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="344" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        B (21%)
      </text>
      <text x="213" y="136" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Engineer spends 2 wks optimizing A 2× faster...
      </text>
      <text x="213" y="156" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        End-to-end throughput lift = +0.4% (wasted!)
      </text>
      <text x="213" y="178" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Thread A runs asynchronously off the request barrier!
      </text>

      {/* Right: Causal DAG */}
      <rect x="420" y="46" width="374" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="607" y="66" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Causal Profiler (coz) Critical Path
      </text>
      <rect x="438" y="80" width="160" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="518" y="99" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Thread A (async side-branch)
      </text>
      <rect x="438" y="118" width="160" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="518" y="139" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Thread B: seq_commit (21%)
      </text>
      <line x1="598" y1="135" x2="640" y2="135" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="640,130 648,135 640,140" fill="var(--ok)" />
      <rect x="650" y="114" width="128" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="714" y="133" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        COZ_PROGRESS
      </text>
      <text x="714" y="148" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        barrier gated by B
      </text>
      <text x="607" y="178" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Speeding B 2× → +38% real throughput!
      </text>
    </svg>
  );
}

export const causalProfilingAndFinopsTopic: Topic = {
  id: 'causal-profiling-and-finops',
  number: '5.2',
  title: 'Causal Profiling (coz), Critical-Path Attribution & FinOps',
  summary:
    'Why standard CPU profilers chase non-critical hot locks/threads; virtual-speedup causal inference in coz (Curtsinger & Berger) + 2024–2026 hardware PMU PEBS/IBS attribution; Unit Economics ($/M-req, $/GB) FinOps invariants across compute headroom, cross-AZ chatter, and compression ROI; automated unit-cost CI regression gates; and the interactive CausalProfilingFinopsLab.',
  status: 'ready',
  sections: [
    {
      id: 'causal-profiling-coz-pebs',
      number: '5.2.1',
      title: 'Causal Profiling (coz): Virtual Speedup & Hardware PEBS Attribution',
      depth: 'mechanism',
      summary:
        'Why optimizing high-CPU non-critical threads yields 0% speedup, how coz simulates virtual speedups via controlled peer-thread delays, interpreting positive/flat/negative causal slopes, and 2024–2026 PMU PEBS + coz attribution.',
      prerequisites: ['Topic 5.1 (Network & Serialization)', 'Chapter 3 (Flame Graphs & Hardware PMUs)'],
      terms: [
        'Causal Profiling (coz)',
        'Virtual Speedup',
        'COZ_PROGRESS',
        'Processor Event-Based Sampling (PEBS)',
      ],
      slides: [
        {
          id: 'hot-vs-causal-critical-path',
          title: 'Basics & Intuition: Why Standard Profilers Chase Non-Critical Hot Code',
          subtitle:
            'In concurrent pipelines, barrier synchronization and producer/consumer queues decouple CPU percentage from end-to-end throughput lift',
          tag: 'Concept · Critical-Path Blind Spot',
          fragments: 1,
          takeaway:
            'A profiler showing where CPU cycles burned cannot tell whether those cycles lie on the critical path; only causal sensitivity tells you what speeds up the system.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <HotVsCausalCriticalPathSvg />
              <div className="lab-grid-2">
                <Callout kind="invariant" title="Amdahl on Steroids: Concurrency Breaks CPU-Share Intuition">
                  When Thread A processes async audit compression off the request critical path, cutting A’s runtime by
                  50% simply leaves A sleeping longer in its queue—total requests/sec stays flat. Meanwhile, Thread B at
                  only <code>21%</code> CPU gates every barrier commit!
                </Callout>
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="research" title="What Is a coz Causal Speedup? (Tiny Worked Trace)">
                    Suppose Thread B takes <code>100 ms</code> on the critical path while async Thread A takes{' '}
                    <code>40 ms</code>. You cannot make B magically run 20% faster (<code>80 ms</code>) at runtime—so{' '}
                    <strong>coz</strong> simulates a <strong>virtual speedup</strong> by pausing Thread A for{' '}
                    <code>20 ms</code> whenever B runs, then subtracting that <code>20 ms</code> injected pause from
                    total wall time!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B in the diagram above: in <strong>Panel A</strong>, a standard CPU Flame
                Graph highlights <code>Thread A (audit_compress)</code> at <code>74%</code> of total CPU samples. An
                engineer optimizes Thread A to run 2× faster—yet end-to-end throughput climbs by only <code>+0.4%</code>{' '}
                because Thread A runs asynchronously on a side branch!
              </p>
              <p>
                In <strong>Panel B</strong>, <strong>causal profiling (<code>coz</code>)</strong> correlates code speed
                directly with <code>COZ_PROGRESS</code> throughput heartbeats. It discovers that{' '}
                <code>Thread B (seq_commit)</code>—despite burning only <code>21%</code> of CPU—gates the request
                barrier, predicting a <code>+38%</code> end-to-end throughput lift if B runs 2× faster!
              </p>
            </>
          ),
        },
        {
          id: 'coz-virtual-speedup-theory',
          title: 'Formal Theory: Virtual Speedup via Peer-Thread Delay Injection (coz)',
          subtitle:
            'Curtsinger & Berger (SOSP 2015): measuring the exact speedup of optimizing function F by s% without physically overclocking a single line of code',
          tag: 'Formal Theory · Virtual Speedup',
          fragments: 0,
          takeaway:
            'Slowing all concurrent peer threads by Δ = s · d whenever a thread runs inside F simulates making F itself s% faster in relative wall-clock time.',
          visual: (
            <Derivation
              title="coz Virtual Speedup Equivalence & Throughput Lift"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Why Direct Speedup Is Impossible (No Zero-Latency Magic)',
                  tex: '\\text{Cannot shrink } d_F \\to (1 - s)\\,d_F \\text{ at runtime without changing code}',
                  note: 'You cannot make an arbitrary compiled function run 30% faster on real silicon just to test if it matters.',
                },
                {
                  label: '2. Dual Equivalence: Slowing All Other Threads by Δ = s · d_F',
                  tex: '\\Delta_{\\text{peers}} = s \\cdot d_F \\implies \\frac{d_F}{d_{\\text{peers}} + \\Delta_{\\text{peers}}} \\equiv \\frac{(1 - s)\\,d_F}{d_{\\text{peers}}} \\text{ (relative rate)}',
                  note: 'Each time the profiled thread hits a PMU sample inside F (duration d_F), coz increments a global delay counter so all peer threads pause by s · d_F.',
                },
                {
                  label: '3. Subtracting Injected Delay Overhead to Recover True Speedup',
                  tex: 'T_{\\text{effective}} = T_{\\text{wall}} - \\Delta_{\\text{total}}, \\qquad \\text{Speedup}(s) = \\frac{\\text{Throughput}(s) - \\text{Throughput}(0)}{\\text{Throughput}(0)}',
                  note: 'Subtracting total injected delay Δ_total from wall time yields exact end-to-end throughput lift vs. virtual speedup s ∈ [0%, 100%]!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 3-step virtual-speedup proof with concrete numbers: suppose a job takes{' '}
                <code>100 ms</code> (critical Thread B = <code>100 ms</code>, parallel Thread A = <code>40 ms</code>).
                To measure a <code>s = 20%</code> virtual speedup on Thread B, <code>coz</code> pauses Thread A by{' '}
                <MathFormula tex="\Delta = 0.20 \times 100 = 20\text{ ms}" /> whenever B is sampled, keeping B faster
                relative to A without changing B’s machine code. Subtracting total injected delay (
                <MathFormula tex="\Delta_{\text{total}}" />) from wall time yields the exact end-to-end throughput lift
                as <MathFormula tex="s" /> sweeps from <code>0%</code> to <code>100%</code>.
              </p>
              <p>
                Because <code>coz</code> runs multiple randomized experiments sweeping <code>s</code> across candidate
                source lines, it plots a full <em>causal impact curve</em> for every function—predicting your exact
                return on engineering effort before you write a single optimization patch.
              </p>
            </>
          ),
          references: [
            {
              label: 'Coz: Finding Code that Counts with Causal Profiling',
              authors: 'Charlie Curtsinger, Emery D. Berger',
              venue: 'ACM SOSP',
              year: 2015,
            },
          ],
        },
        {
          id: 'coz-mechanics-and-pebs-sota',
          title: 'coz Mechanics, Negative Slopes & 2024–2026 PEBS/IBS Critical-Path SOTA',
          subtitle:
            'Instrumenting COZ_PROGRESS, spotting lock-contention negative slopes, and pairing Intel PEBS / AMD IBS hardware sampling with causal attribution',
          tag: 'Mechanism & SOTA · coz + PEBS',
          fragments: 1,
          takeaway:
            'A positive coz slope identifies true critical-path leverage; a negative slope exposes contention where speeding up a producer actually worsens lock/queue thrashing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Instrumenting COZ_PROGRESS & Interpreting Causal Curves"
                filename="causal_pipeline.c"
                language="c"
                code={`#include <coz.h>

void worker_loop(Queue *q) {
    while (running) {
        Job *j = dequeue_blocking(q);       // may wait behind producer barrier
        COZ_BEGIN("decode_and_commit");     // optional latency transaction start
        process_job(j);
        commit_tx_with_lock(j);             // <-- critical barrier (21% CPU)
        COZ_END("decode_and_commit");       // optional latency transaction end
        COZ_PROGRESS;                       // throughput heartbeat: 1 unit done!
    }
}
// Build with debug info (-g -O2) and run without recompiling logic:
// $ coz run --- ./my_service --threads 16`}
                steps={[
                  {
                    title: 'Define Throughput Progress Point',
                    lines: [10, 10],
                    tag: 'COZ_PROGRESS',
                    explanation:
                      'COZ_PROGRESS emits a zero-cost atomic increment (plus periodic check) telling coz what constitutes 1 completed unit of system throughput.',
                  },
                  {
                    title: 'Optional Latency Transaction Spans',
                    lines: [6, 9],
                    tag: 'Latency Mode',
                    explanation:
                      'COZ_BEGIN / COZ_END pairs measure causal effect on request latency (via Little’s Law arrival/completion spacing) rather than just raw throughput.',
                  },
                  {
                    title: 'Interpret Positive vs. Flat vs. Negative Slopes',
                    lines: [13, 14],
                    tag: 'coz plot',
                    explanation:
                      'Positive slope (+0.5): optimizing this line yields 50% of its speedup globally. Flat (0.0): non-critical. Negative slope (<0): speeding up this thread increases lock/cache-line contention and hurts throughput!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 SOTA: Hardware PMU PEBS / AMD IBS + Causal Attribution">
                  Modern Linux profilers pair <strong>Intel PEBS</strong> (Processor Event-Based Sampling) and{' '}
                  <strong>AMD IBS</strong> (Instruction-Based Sampling) precise hardware counters (exact L3{' '}
                  <code>MEM_LOAD_RETIRED.L3_MISS</code> / <code>HITM</code> stall addresses with zero skid) with
                  causal profiling &amp; eBPF critical-path span stitching—pinpointing not just which{' '}
                  <em>function</em> gates the critical path, but which exact <em>cache line or mutex</em> stalled it!
                </Callout>
              </Fragment>
              <CheckQuestion
                scenario="You run coz on a 16-thread order-matching engine. Function parse_tags() has a flat slope (0.00), ring_enqueue() has slope +0.62, and fast_prefetch() has a negative slope (-0.28) where virtual speedup actually reduces throughput."
                prompt="How should a Staff engineer prioritize engineering work from these three coz curves?"
                options={[
                  {
                    id: 'a',
                    label: 'Optimize parse_tags() first because flat 0.00 slope means zero overhead',
                    detail: 'A 0.00 slope means optimizing parse_tags() gives 0% global throughput lift.',
                  },
                  {
                    id: 'b',
                    label: 'Double down on optimizing fast_prefetch() because negative slope means it takes too much CPU',
                    detail: 'A negative slope means making it faster worsens contention/throughput.',
                  },
                  {
                    id: 'c',
                    label: 'Optimize ring_enqueue() (+0.62 critical-path leverage), skip parse_tags(), and investigate why accelerating fast_prefetch() triggers contention (-0.28)',
                    detail: 'Only +0.62 yields direct end-to-end throughput gains; negative slope flags lock/bus contention amplified when the thread runs faster.',
                  },
                  {
                    id: 'd',
                    label: 'Add more COZ_PROGRESS macros inside parse_tags() until its slope turns positive',
                    detail: 'Moving progress points off real business completions falsifies throughput attribution.',
                  },
                ]}
                correctId="c"
                explanation="coz predicts real end-to-end throughput sensitivity: ring_enqueue() (+0.62) sits squarely on the critical path (a 50% speedup yields ~31% global throughput lift). parse_tags() (0.00) has slack and yields zero lift. A negative slope on fast_prefetch() (-0.28) reveals a classic contention anomaly—running that thread faster causes it to hammer a shared lock or cache line harder, slowing peers down (often solved by batching or backing off, not micro-optimizing it)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three <code>coz</code> signatures in the code and question above: a{' '}
                <strong>positive slope</strong> (<code>+0.62</code>) means every 10% speedup on that line delivers{' '}
                <code>6.2%</code> faster whole-system throughput; a <strong>flat slope</strong> (<code>0.00</code>)
                means off-critical-path slack; and a <strong>negative slope</strong> (<code>-0.28</code>) exposes
                contention where speeding up one thread makes it hammer a shared mutex or cache line harder!
              </p>
              <p>
                Note a practical requirement for <code>coz</code>: compile release binaries with DWARF debug line tables
                (<code>-g -O2</code>) so <code>coz</code> can map sampled instruction pointers back to source lines
                without recompiling application logic.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'finops-unit-economics-ci',
      number: '5.2.2',
      title: 'FinOps Unit Economics ($/M-req, $/GB) & Automated Cost CI Gates',
      depth: 'internals',
      summary:
        'Translating CPU efficiency, safe utilization headroom, RAM instance tiering, and cross-AZ data transfer into exact $/M-req unit economics, plus 2024–2026 automated cloud unit-cost attribution pipelines and CI gates.',
      prerequisites: ['Section 5.2.1 (Causal Profiling)', 'Chapter 1 (M/M/1 Utilization Knee)'],
      terms: [
        'FinOps Unit Cost ($/M-req)',
        'Cross-AZ Transfer Tax ($/GB)',
        'Utilization Headroom Multiplier',
        'OpenCost / Kubecost Attribution',
      ],
      slides: [
        {
          id: 'unit-economics-cost-invariants',
          title: 'Formal Theory: Unit Economics Invariants ($/M-req & $/GB)',
          subtitle:
            'Deriving how safe utilization (ρ_safe), instance memory tiering, and cross-AZ network bytes combine into total cost per million requests',
          tag: 'Formal Theory · FinOps Equations',
          fragments: 0,
          takeaway:
            'Cutting P99 spikes to raise safe utilization from 35% to 70% halves compute spend—and eliminating cross-AZ uncompressed payloads often saves more dollars than CPU micro-tuning.',
          visual: (
            <Derivation
              title="Total Cloud Unit Cost per Million Requests ($/M-req)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Effective Compute Cost with Tail-Driven Safe Utilization ρ_safe',
                  tex: '\\text{Cost}_{\\text{cpu/M}} = \\frac{P_{\\text{vCPU/hr}} \\cdot 10^6}{3600 \\cdot \\mu_{\\text{core}} \\cdot \\rho_{\\text{safe}}}',
                  note: 'At $0.045/vCPU-hr and μ_core = 500 RPS, running at ρ_safe = 35% (to hide GC/JSON spikes) costs $0.071/M; raising ρ_safe to 70% halves it to $0.036/M!',
                },
                {
                  label: '2. Cross-AZ & Egress Network Transfer Cost ($/GB)',
                  tex: '\\text{Cost}_{\\text{net/M}} = \\frac{B_{\\text{cross-AZ}} \\cdot 10^6}{10^9} \\cdot \\$_{\\text{AZ/GB}} + \\frac{B_{\\text{egress}} \\cdot 10^6}{10^9} \\cdot \\$_{\\text{egress/GB}}',
                  note: 'Even at $0.02/GB round-trip cross-AZ ($0.01 each way in major clouds), a 36 KiB/req chatty JSON RPC costs $0.72/M-req—10× more than compute!',
                },
                {
                  label: '3. Total Unit Cost Invariant (Compute + RAM + Network)',
                  tex: '\\text{Unit Cost} = \\text{Cost}_{\\text{cpu/M}} + \\text{Cost}_{\\text{ram/M}} + \\text{Cost}_{\\text{net/M}}',
                  note: 'Always optimize the largest dollar term first: performance engineering without $/M-req attribution risks saving pennies of CPU while bleeding dollars of cross-AZ network.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three unit-cost equations step by step: <strong>Step 1</strong> converts cloud vCPU
                hourly price and per-core capacity (<MathFormula tex="\mu_{\text{core}}" />) into dollars per million
                requests—showing why fixing tail spikes to raise safe utilization <MathFormula tex="\rho_{\text{safe}}" />{' '}
                from <code>35%</code> to <code>70%</code> literally halves compute bills!
              </p>
              <p>
                <strong>Step 2</strong> shows why chatty cross-AZ JSON often dwarfs CPU spend: at{' '}
                <code>$0.02/GB</code> round-trip cross-AZ transfer, a <code>36 KiB</code> RPC costs{' '}
                <code>$0.72/M-req</code>—10× higher than compute! <strong>Step 3</strong> sums compute, RAM, and
                network so FinOps teams always attack the dominant dollar term first.
              </p>
            </>
          ),
        },
        {
          id: 'finops-compression-vs-cpu-tradeoff',
          title: 'Trade-Offs: Cross-AZ Chatter, RAM Tiering & Compression ROI',
          subtitle:
            'Real-world $1.12M/yr microservice cost anatomy showing how Protobuf + zstd + AZ-local routing and slab hygiene cut spend by 67%',
          tag: 'Mechanism & Trade-Offs · Cloud Spend',
          fragments: 1,
          takeaway:
            'Spend 1 CPU core at ~450 MB/s on zstd level 3 to save 300+ MB/s of cross-AZ or internet egress—yielding 10×–30× net dollar ROI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Annualized Fleet Spend ($k/yr) at 2,500 RPS: Before vs. After FinOps Tuning"
                defaultScale="linear"
                items={[
                  {
                    label: 'Before: Cross-AZ Uncompressed JSON ($0.02/GB RT)',
                    sublabel: '36 KiB/req across 3 AZs (50% of total cloud bill!)',
                    value: 560,
                    displayValue: '$560k / yr',
                    tone: 'danger',
                  },
                  {
                    label: 'Before: Compute + Oversized r7i RAM (35% safe ρ)',
                    sublabel: 'Low CPU target + double RAM for JSON GC churn',
                    value: 557,
                    displayValue: '$557k / yr',
                    tone: 'warn',
                  },
                  {
                    label: 'After: Protobuf + zstd + Topology-Aware AZ Routing',
                    sublabel: '85% same-AZ + 5× smaller wire bytes',
                    value: 50,
                    displayValue: '$50k / yr (-91%)',
                    tone: 'ok',
                  },
                  {
                    label: 'After: Right-Sized c7i/m7i Fleet (65% safe ρ)',
                    sublabel: 'Zero-alloc parsing lifts safe ρ & drops RAM tier',
                    value: 316,
                    displayValue: '$316k / yr (-43%)',
                    tone: 'accent',
                  },
                ]}
                footnote="Total annualized bill drops from $1,117k/yr ($1.18/M-req) to $366k/yr ($0.39/M-req)—saving $751k/yr."
              />
              <Fragment index={1} focusMode="highlight">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Compression ROI Math
                    </div>
                    <div style={{ fontSize: '0.78rem' }}>
                      <code>zstd -3</code> compresses JSON/Protobuf <code>~3.5×</code> at <code>~450 MB/s/core</code>.
                      One <code>$0.045/hr</code> vCPU compresses <code>~1.6 TB/hr</code>—saving{' '}
                      <code>~$22/hr</code> in cross-AZ transfer or <code>~$100/hr</code> in internet egress!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Instance Family Right-Sizing
                    </div>
                    <div style={{ fontSize: '0.78rem' }}>
                      Memory-optimized VMs (<code>8 GiB/vCPU</code>) carry a <code>~35%</code> hourly price premium
                      over compute/balanced nodes (<code>2–4 GiB/vCPU</code>). Fixing allocator/JSON bloat pays off
                      twice: less RAM AND cheaper VM SKUs.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the before-and-after spend chart from top to bottom: before optimization, uncompressed{' '}
                <code>36 KiB</code> cross-AZ JSON burns <code>$560k/yr</code> on network transfer alone plus{' '}
                <code>$557k/yr</code> on oversized memory-optimized (<code>r7i</code>) nodes running at{' '}
                <code>35%</code> utilization. Switching to compact Protobuf + <code>zstd -3</code> +{' '}
                <strong>Topology-Aware Routing</strong> (Envoy zone-aware balancing / Kubernetes{' '}
                <code>trafficDistribution: PreferClose</code>, avoiding the default <code>2/3</code> cross-AZ hop rate
                in 3-AZ clusters) slashes annual spend from <code>$1.12M</code> down to <code>$366k/yr</code>!
              </p>
            </>
          ),
        },
        {
          id: 'automated-finops-ci-gates',
          title: '2024–2026 SOTA: Automated Unit-Cost Attribution & CI Cost-Regression Gates',
          subtitle:
            'Catching silent serialization bloat and cross-AZ fan-out regressions in Pull Requests via OpenCost + eBPF bytes + continuous profiling attribution',
          tag: '2024–2026 SOTA · FinOps CI Gates',
          fragments: 1,
          takeaway:
            'Model unit cost ($/M-req) inside CI from measured CPU-seconds/req, peak RSS/req, and cross-AZ wire bytes/req so cost regressions fail PRs automatically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="FinOps Unit-Cost Regression CI Gate ($/M-req)"
                filename="finops_ci_gate.py"
                language="python"
                code={`def unit_cost_per_million(cpu_ms: float, rss_gb_s: float, az_kb: float) -> float:
    # Pricing weights (example cloud rates: vCPU-s, GiB-s RAM, Cross-AZ round-trip GB)
    P_VCPU_S = 0.042 / 3600.0
    P_RAM_GB_S = 0.0046 / 3600.0
    P_AZ_GB = 0.02

    cpu_cost = (cpu_ms / 1000.0) * P_VCPU_S * 1_000_000
    ram_cost = rss_gb_s * P_RAM_GB_S * 1_000_000
    net_cost = (az_kb / (1024.0 * 1024.0)) * P_AZ_GB * 1_000_000
    return cpu_cost + ram_cost + net_cost

def check_pr_cost_gate(base: dict, cand: dict, peak_rps: float = 2500.0) -> tuple[bool, str]:
    c_base = unit_cost_per_million(**base)
    c_cand = unit_cost_per_million(**cand)
    delta_pct = ((c_cand - c_base) / c_base) * 100.0
    annual_delta = (c_cand - c_base) * (peak_rps * 31.536e6 / 1e6)
    passed = delta_pct <= 5.0 and annual_delta <= 25_000.0
    return passed, f"unit=\${c_cand:.3f}/M ({delta_pct:+.1f}%), est_yr=\${annual_delta:+,.0f}"`}
                steps={[
                  {
                    title: 'Combine CPU, RAM & Wire Bytes into $/M-req',
                    lines: [1, 10],
                    tag: 'Unit Cost Model',
                    explanation:
                      'Benchmarks measure CPU milliseconds/req, memory GiB-seconds/req, and serialized wire KiB/req—converting engineering telemetry directly into dollars per million requests.',
                  },
                  {
                    title: 'Compute Annualized Fleet Dollar Impact',
                    lines: [12, 16],
                    tag: 'P&L Scaling',
                    explanation:
                      'Scaling $/M-req by production volume (e.g., 2,500 RPS ≈ 78.8B req/yr) immediately reveals whether a seemingly small +8 KiB payload bloat adds $100k/yr in cross-AZ bills.',
                  },
                  {
                    title: 'Enforce Dual Percentage + Dollar Gate',
                    lines: [17, 18],
                    tag: 'CI Regression Gate',
                    explanation:
                      'Gate fails if a PR regresses unit cost by >5% OR exceeds an annualized spend threshold ($25k/yr), preventing cloud bill surprises before merge.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="2024–2026 Production Cloud Cost Attribution Pipelines">
                  Modern FinOps platforms correlate <strong>OpenCost / Kubecost</strong> node billing with{' '}
                  <strong>eBPF socket byte accounting</strong> (cross-AZ vs. intra-AZ traffic) and{' '}
                  <strong>continuous eBPF CPU profiles (Parca/Pyroscope)</strong>—attributing exact monthly cloud
                  dollars down to individual RPC endpoints and function call stacks!
                </Callout>
              </Fragment>
              <CheckQuestion
                scenario="A microservice runs at 4,000 RPS across 3 AZs ($0.02/GB round-trip cross-AZ). A PR changes an internal RPC from compact Protobuf (1.5 KiB) to verbose un-gzipped JSON (17.5 KiB, +16 KiB/req) while CPU time per request only increases by +0.05 ms."
                prompt="Why would a traditional CPU-only CI gate pass this PR, and what is the approximate annualized cross-AZ transfer cost increase alone (~126B req/yr)?"
                options={[
                  {
                    id: 'a',
                    label: 'CPU gate fails immediately because +0.05 ms is 500× slower; network cost increases by ~$380/yr',
                    detail: '16 KiB × 126B req is ~2 PB/yr, far more than $380.',
                  },
                  {
                    id: 'b',
                    label: 'CPU-only gate sees negligible +0.05 ms CPU shift and passes, yet +16 KiB/req across 126B req/yr adds ~1.92 PB/yr → ~$38,400/yr in cross-AZ transfer spend!',
                    detail: '(16 KiB / 1024 / 1024) GB × $0.02/GB × 126B req ≈ $38,450/yr—caught immediately by a $/M-req FinOps CI gate.',
                  },
                  {
                    id: 'c',
                    label: 'Network cost decreases because JSON uses ASCII characters which bypass TCP_NODELAY',
                    detail: 'ASCII text is larger on the wire than binary Protobuf and still obeys TCP_NODELAY.',
                  },
                  {
                    id: 'd',
                    label: 'Annualized network cost jumps by $38,400,000/yr because cross-AZ charges $20/GB',
                    detail: 'Standard cross-AZ transfer is ~$0.01/GB each way ($0.02/GB round-trip), not $20/GB.',
                  },
                ]}
                correctId="b"
                explanation="Each +16 KiB/req equals 1.526 × 10⁻⁵ GiB/req. Multiplied by ~126 × 10⁹ requests/year (4,000 RPS × 31.5M s/yr) = ~1.92 million GB/yr. At $0.02/GB round-trip cross-AZ transfer, that single 'harmless' JSON switch silently adds ~$38,450/yr to the cloud bill while CPU latency barely budged—which is why FinOps CI gates must track bytes/req alongside CPU-ms/req."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <code>finops_ci_gate.py</code> script and the worked CheckQuestion arithmetic: lines
                1–10 convert measured <code>cpu_ms</code>, <code>rss_gb_s</code>, and <code>az_kb</code> directly into{' '}
                <code>$/M-req</code>, and lines 12–18 fail any Pull Request regressing unit cost by <code>&gt;5%</code>{' '}
                or <code>&gt;$25k/yr</code>.
              </p>
              <p>
                In the scenario above, <code>+16 KiB/req</code> looks harmless in latency terms (<code>+0.05 ms</code>{' '}
                CPU), yet multiplied by <code>4,000 RPS × 31.5M s/yr ≈ 126B req/yr</code> adds{' '}
                <code>~1.92 million GB/yr</code>—costing <code>~$38,450/yr</code> in silent cross-AZ transfer spend!
              </p>
            </>
          ),
          references: [
            {
              label: 'Cloud FinOps: Collaborative, Real-Time Cloud Financial Management (2nd Ed.)',
              authors: 'J. R. Storment, Mike Fuller',
              venue: 'O’Reilly Media / FinOps Foundation',
              year: 2023,
            },
          ],
        },
      ],
    },
    {
      id: 'staff-causal-finops-lab-synthesis',
      number: '5.2.3',
      title: 'Staff Diagnostics, Interactive POE Lab & Chapter 5 Synthesis',
      depth: 'sota',
      summary:
        'Production CLI runbook for diagnosing socket stalls, SIMD/allocation parse storms, coz causal paths, and cross-AZ unit costs; interactive CausalProfilingFinopsLab; and full-chapter synthesis check.',
      prerequisites: ['Section 5.1.3 (Kernel Zero-Copy)', 'Section 5.2.2 (FinOps CI Gates)'],
      terms: [
        'ss -tinp',
        'nstat -az TcpExt*',
        'coz run',
        'Unit Economics ($/M-req)',
      ],
      slides: [
        {
          id: 'staff-network-coz-finops-playbook',
          title: 'Staff Production Playbook: Sockets, SIMD Parse, coz & FinOps CLI',
          subtitle:
            'Exact Linux inspection commands to verify Nagle/Delayed-ACK flags, receive-buffer drops, branch-misprediction stalls, and causal throughput curves',
          tag: 'Staff App · Diagnostic Runbook',
          fragments: 1,
          takeaway:
            'Always corroborate application RPC P99 spikes with ss -ti socket state, hardware branch-miss counters, coz causal slopes, and cross-AZ byte telemetry.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Staff Forensics CLI: Sockets, SIMD Branches & coz Causal Runs"
                filename="net_coz_finops_diag.sh"
                language="bash"
                code={`# 1. Inspect live TCP socket RTT, cwnd, ATO (Delayed-ACK), and nodelay state
ss -tinp sport = :8080 or dport = :8080

# 2. Check kernel TCP drops, Delayed-ACK counts & zero-copy / buffer truncations
nstat -az TcpExtDelayedACKs TcpExtTCPRcvQDrop TcpRetransSegs

# 3. Profile branch mispredictions & IPC during JSON/Protobuf deserialization
perf stat -e cycles,instructions,branches,branch-misses,L1-dcache-load-misses ./rpc_bench

# 4. Run causal profiling to rank functions by true end-to-end throughput lift
coz run --- ./ingest_pipeline --threads 16`}
                steps={[
                  {
                    title: 'Socket Timer & Window Inspection (ss -ti)',
                    lines: [1, 2],
                    tag: 'Socket State',
                    explanation:
                      'Look for ato (ACK timeout ~40 ms), small rcv_space / cwnd, or missing nodelay hints on active RPC connections.',
                  },
                  {
                    title: 'Kernel TCP Extension Counters (nstat)',
                    lines: [4, 5],
                    tag: 'TcpExt Counters',
                    explanation:
                      'Spiking TcpExtDelayedACKs or TcpExtTCPRcvQDrop (socket buffer overflow) confirms network-layer stalls invisible to CPU/disk USE graphs.',
                  },
                  {
                    title: 'Branch Mispredictions & Causal Attribution',
                    lines: [7, 11],
                    tag: 'perf + coz',
                    explanation:
                      'High branch-misses flags scalar JSON/text lexing (fix with simdjson/FlatBuffers), while coz run isolates which concurrent thread actually gates system progress.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Cross-Chapter Diagnostic Chain (Chapters 1–5)">
                  When an RPC P99 incident occurs: (1) verify open-loop true tail via <code>HdrHistogram</code> (Ch 2);
                  (2) check CPU + Off-CPU Flame Graphs &amp; TMA (Ch 3) and Allocator/GC/NVMe PSI (Ch 4); (3) if CPU/RAM/IO
                  are clean or threads sleep, inspect <code>ss -ti</code> / serialization allocs / <code>coz</code>{' '}
                  critical paths and compute <code>$/M-req</code> FinOps impact (Ch 5)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 commands in <code>net_coz_finops_diag.sh</code> sequentially during a live "healthy
                host, slow RPC" incident: first run <code>ss -tinp</code> to inspect live socket{' '}
                <code>ato</code> (ACK timeout) and receive window; second run <code>nstat -az</code> (note that{' '}
                <code>-az</code> reads cumulative absolute kernel SNMP/MIB values without resetting shared host counters)
                to catch silent <code>TcpExtDelayedACKs</code> and buffer drops; third run <code>perf stat</code> to
                spot branch-misprediction storms in scalar JSON parsers; and fourth run <code>coz run</code> to isolate
                critical-path threads.
              </p>
            </>
          ),
        },
        {
          id: 'causal-profiling-finops-lab-slide',
          title: 'Interactive Lab: Sockets, simdjson, coz Causal Paths & FinOps Unit Cost',
          subtitle:
            'Predict → Observe → Explain (POE): investigate 40 ms Nagle/Delayed-ACK deadlocks, JSON DOM GC storms, coz critical-path traps, and cross-AZ $/M-req cliffs',
          tag: 'Interactive Lab · Chapter 5 Capstone',
          fragments: 0,
          takeaway:
            'Diagnose each symptom from first principles first, then toggle socket flags, SIMD parsers, causal targets, and FinOps routing to observe the exact system shift.',
          visual: <CausalProfilingFinopsLab />,
          notes: (
            <>
              <p>
                Explore all four production scenarios starting at Step 1 (Predict):
              </p>
              <ol>
                <li>
                  <strong>Nagle + Delayed-ACK 40 ms:</strong> Watch split writes pin RPC P99 at <code>41.2 ms</code>{' '}
                  while host CPU stays <code>18%</code>, then drop to <code>1.15 ms</code> with{' '}
                  <code>TCP_NODELAY=1 + writev()</code>.
                </li>
                <li>
                  <strong>JSON DOM GC Storm:</strong> Compare scalar DOM parsing (<code>420 MiB/s</code> allocs,{' '}
                  <code>52%</code> GC CPU) against <code>simdjson</code> On-Demand (<code>3.6 GB/s</code>, zero DOM
                  nodes).
                </li>
                <li>
                  <strong>coz Critical-Path Trap:</strong> See why optimizing a <code>74%</code> CPU background thread
                  gains <code>+0.4%</code> while optimizing a <code>21%</code> CPU barrier gains <code>+38%</code>.
                </li>
                <li>
                  <strong>Cross-AZ FinOps Cliff:</strong> Watch Protobuf + <code>zstd</code> + AZ-local routing cut{' '}
                  <code>$1.18/M-req</code> down to <code>$0.39/M-req</code> (<code>-67%</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chapter-5-synthesis',
          title: 'Diagnostic Check: Full-Stack Chapter 5 Synthesis',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Chapter 5 Synthesis',
          fragments: 0,
          takeaway:
            'Combine socket flag diagnostics (TCP_NODELAY), zero-alloc serialization, coz critical-path slopes, and $/M-req FinOps gating to solve invisible distributed bottlenecks.',
          visual: (
            <CheckQuestion
              scenario="A multi-AZ payment gateway shows green host CPU (26%) and zero NVMe PSI, yet P99 RPC latency sits at 44 ms. Investigation reveals: (1) clients issue separate header+body writes without TCP_NODELAY, (2) a background audit thread takes 68% of CPU while a mutex-guarded commit thread shows 19% CPU and coz slope +0.55, and (3) internal 24 KiB JSON payloads cross AZ boundaries uncompressed."
              prompt="Which remediation sequence eliminates BOTH the 44 ms tail stall AND maximizes throughput and cloud cost savings?"
              options={[
                {
                  id: 'a',
                  label: 'Enable MSG_ZEROCOPY on 8-byte headers, optimize the 68% CPU audit thread, and shrink SO_RCVBUF to 64 KiB',
                  detail: 'MSG_ZEROCOPY hurts tiny writes, optimizing non-critical Thread A gives 0% lift, and shrinking SO_RCVBUF throttles BDP.',
                },
                {
                  id: 'b',
                  label: 'Set TCP_QUICKACK once at startup, parse full JSON DOM trees faster via mmap, and force cross-AZ round-robin',
                  detail: 'TCP_QUICKACK resets on Linux after recv(), DOM trees still allocate GC storms, and cross-AZ round-robin maximizes $0.02/GB transfer spend.',
                },
                {
                  id: 'c',
                  label: 'Increase container memory limits 4× and raise Kubernetes HPA target CPU to 95% without touching sockets or wire formats',
                  detail: 'Adding RAM ignores the 40 ms TCP deadlock and 95% utilization crosses the M/M/1 knee.',
                },
                {
                  id: 'd',
                  label: 'Enable TCP_NODELAY + writev() to kill the 40 ms DelACK stall, shard the coz +0.55 commit thread, and switch internal JSON to compressed Protobuf/FlatBuffers with AZ-local routing',
                  detail: 'Removes the 40 ms TCP timer deadlock, unlocks real critical-path throughput, eliminates JSON GC churn, and slashes $/M-req cross-AZ transfer.',
                },
              ]}
              correctId="d"
              explanation="Every clue maps to a distinct Chapter 5 mechanism: (1) split writes without TCP_NODELAY hit Linux’s 40 ms Delayed-ACK timer (TCP_NODELAY=1 + writev() fixes it permanently); (2) coz proves the 19% CPU commit thread (+0.55 slope) is the true critical path rather than the 68% async audit thread; and (3) switching 24 KiB uncompressed cross-AZ JSON to Protobuf/FlatBuffers + zstd with AZ-local routing slashes both GC CPU and $0.02/GB cross-AZ spend."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through all three clues together:</strong> (1) split header+body writes without{' '}
                <code>TCP_NODELAY</code> trigger the 40 ms Delayed-ACK timer (ruling out <code>MSG_ZEROCOPY</code> on 8 B
                headers and one-shot <code>TCP_QUICKACK</code>); (2) <code>coz</code> slope <code>+0.55</code> proves
                the 19% CPU commit thread is the critical barrier; and (3) compressing Protobuf/FlatBuffers with
                AZ-local routing eliminates both JSON GC churn and cross-AZ network spend.
              </p>
              <p>
                With Chapter 5 complete, you now bridge single-node mechanics (Ch 1–4) with network sockets, wire
                serialization, causal critical-path profiling, and FinOps unit economics—preparing directly for Chapter 6
                (Microbenchmarks &amp; Backpressure) and Chapter 7 (Fleet Load Testing &amp; Continuous Profiling).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
