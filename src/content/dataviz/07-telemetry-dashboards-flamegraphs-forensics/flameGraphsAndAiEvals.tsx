import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function FlameVsIcicleDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of bottom-up Brendan Gregg Flame Graph, top-down Icicle Graph, and red-blue Differential Flame Graph"
    >
      {/* Left: Flame Graph (Bottom-Up) */}
      <rect x="20" y="14" width="380" height="215" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="210" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        CPU Flame Graph (Bottom-Up; X = Alphabetical!)
      </text>
      {/* Leaf hot frame */}
      <rect x="200" y="64" width="168" height="26" rx="3" fill="var(--danger)" />
      <text x="284" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        gzip_compress (Self: 48%!)
      </text>
      {/* Middle callers */}
      <rect x="44" y="94" width="120" height="26" rx="3" fill="var(--warn)" />
      <text x="104" y="111" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#fff">
        auth_verify (34%)
      </text>
      <rect x="168" y="94" width="208" height="26" rx="3" fill="var(--accent)" />
      <text x="272" y="111" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#fff">
        write_response (59%)
      </text>
      {/* Root at bottom */}
      <rect x="44" y="124" width="332" height="26" rx="3" fill="var(--teal)" />
      <text x="210" y="141" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
        main() / handle_request (100% samples)
      </text>
      <text x="210" y="176" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Look for WIDE PLATEAUS at the top (high self-time)!
      </text>
      <text x="210" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Color is random warm hue (or diff red/blue), NOT time!
      </text>

      {/* Right: Icicle + Differential */}
      <rect x="420" y="14" width="380" height="215" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="610" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Icicle Graph (Top-Down) + Differential Colors
      </text>
      {/* Root at top */}
      <rect x="444" y="54" width="332" height="26" rx="3" fill="var(--border-strong)" />
      <text x="610" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        handle_request (Baseline vs. Canary)
      </text>
      <rect x="444" y="84" width="120" height="26" rx="3" fill="var(--accent)" />
      <text x="504" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">
        auth (-12% BLUE)
      </text>
      <rect x="568" y="84" width="208" height="26" rx="3" fill="var(--danger)" />
      <text x="672" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">
        json_parse (+38% RED)
      </text>
      <rect x="600" y="114" width="168" height="26" rx="3" fill="var(--danger)" fillOpacity="0.85" />
      <text x="684" y="131" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">
        utf8_validate (+35%)
      </text>
      <text x="610" y="176" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Icicle puts root at top (favored by Chrome/Datadog UIs)
      </text>
      <text x="610" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Differential hue: Red = regression, Blue = speedup!
      </text>
    </svg>
  );
}

function ReliabilityDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ML reliability calibration diagram comparing predicted probability against observed accuracy, showing overconfidence gaps below the diagonal"
    >
      {/* Left: Reliability Diagram */}
      <rect x="20" y="14" width="380" height="206" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="210" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Reliability Diagram (Calibration Curve)
      </text>
      <rect x="66" y="48" width="290" height="135" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Perfect diagonal */}
      <line x1="66" y1="183" x2="356" y2="48" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="348" y="63" textAnchor="end" fontSize="9" fontWeight="700" fill="var(--ok)">
        Perfect (Acc = Conf)
      </text>
      {/* Overconfident curve below diagonal */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.4"
        points="95,168 165,142 240,122 325,94"
      />
      {/* Gap bars showing miscalibration */}
      <line x1="240" y1="102" x2="240" y2="122" stroke="var(--warn)" strokeWidth="3" />
      <line x1="325" y1="62" x2="325" y2="94" stroke="var(--warn)" strokeWidth="3" />
      <text x="292" y="114" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Overconfident! (Pred 90%, Acc 68%)
      </text>
      <text x="210" y="203" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        X = Mean Predicted Confidence | Y = Observed Accuracy
      </text>

      {/* Right: Slice Regression Trap */}
      <rect x="420" y="14" width="380" height="206" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="610" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Eval Slice Regression Matrix (Beyond Overall Accuracy)
      </text>
      <rect x="444" y="54" width="332" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="610" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Aggregate Benchmark: 84.2% &rarr; 86.0% (+1.8% Overall)
      </text>
      <rect x="444" y="96" width="332" height="28" rx="4" fill="var(--ok-soft)" />
      <text x="458" y="114" fontSize="9.5" fill="var(--text)">
        English Q&amp;A (80% weight): 86% &rarr; 90% (+4.0%)
      </text>
      <rect x="444" y="132" width="332" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="458" y="150" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Tool-Call JSON (10% weight): 82% &rarr; 64% (-18.0%!)
      </text>
      <text x="610" y="186" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Overall average masks a catastrophic slice regression!
      </text>
      <text x="610" y="204" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Plot per-slice delta dot plots + confidence intervals
      </text>
    </svg>
  );
}

export const flameGraphsAndAiEvalsTopic: Topic = {
  id: 'flame-graphs-and-ai-evals',
  number: '7.2',
  title: 'CPU/Off-CPU Flame Graphs, Icicle Graphs & AI/ML Eval Dashboards',
  summary:
    'Interpret Brendan Gregg Flame Graphs, Icicle Graphs, and Differential Flames, and build honest ML/AI calibration and slice-regression dashboards.',
  status: 'ready',
  sections: [
    {
      id: 'flame-icicle-differential-graphs',
      number: '7.2.1',
      title: 'Reading Flame Graphs, Icicle Graphs & Off-CPU Stacks',
      depth: 'internals',
      summary:
        'Master the visual grammar of Flame Graphs (alphabetical X-axis, width = sample fraction, top plateau = self time), Icicle inversions, and Differential colors.',
      terms: [
        'Flame Graph',
        'Icicle Graph',
        'Differential Flame Graph',
        'Off-CPU Flame Graph',
        'Plateau (Self Time)',
      ],
      slides: [
        {
          id: 'flame-vocab',
          title: 'The Most Misread Chart in Performance Engineering',
          subtitle: 'Defining Flame Graphs, Icicle Graphs, X-axis sorting, and off-CPU views on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'In a Flame Graph, left-to-right is ALPHABETICAL (not time!); box width equals total sample share, and exposed top width equals self time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Classic Rookie Mistake:</strong> An engineer opens a CPU Flame Graph,
                  points to the far right edge, and says &ldquo;Look, <code>zlib_deflate</code>{' '}
                  ran at the end of the request!&rdquo; Wrong! The horizontal axis of a Flame Graph
                  is <strong>NOT time</strong>—it merges identical stacks across the entire trace and
                  sorts sibling frames alphabetically!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Flame Graph vs. Icicle Graph</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Flame Graph (Gregg):</strong> Root frame at the <em>bottom</em>, leaf
                      frames growing upward like flames.{' '}
                      <strong>Icicle Graph:</strong> Exact same data flipped upside down (root at
                      the <em>top</em>, leaves hanging down—popular in Chrome DevTools &amp; Datadog).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">CPU vs. Off-CPU Flame Graph</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>CPU Flame:</strong> Box width = samples actively running on CPU.{' '}
                      <strong>Off-CPU Flame:</strong> Box width = wall time spent <em>blocked</em>{' '}
                      (mutex locks, disk I/O, epoll wait). Note: kernel/eBPF capture mechanics belong
                      to <em>perf</em>; here we cover visual decoding.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Two Visual Reading Rules</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    1. <strong>Width = Inclusive Cost</strong> (function + its callees). 2.{' '}
                    <strong>Exposed Top Edge (Plateau) = Self Cost</strong>. Tall skinny spires just
                    mean deep recursion; wide flat plateaus at the top mean actual CPU hotspots!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Flame Graphs sort horizontally by function name instead of timestamp: by
                merging every occurrence of <code>main &rarr; write_response &rarr; gzip_compress</code>{' '}
                into one contiguous wide rectangle, a 5% overhead called 10,000 times suddenly
                merges into a huge, unmissable visual bar! (If you need chronological order, use a{' '}
                <em>Flame Chart</em> / Trace Waterfall instead.)
              </p>
            </>
          ),
        },
        {
          id: 'flame-diagram',
          title: 'Visual Grammar: Flame Graph vs. Differential Icicle Graph',
          subtitle: 'Reading plateaus, alphabetical merges, and red/blue regression colors',
          tag: 'Visual Grammar',
          takeaway:
            'In standard Flame Graphs color is meaningless (warm palette for contrast); in Differential Flame Graphs, red marks regressions and blue marks speedups.',
          visual: <FlameVsIcicleDiagramSvg />,
          notes: (
            <>
              <p>
                Compare the two views:
              </p>
              <ul>
                <li>
                  <strong>Left (CPU Flame):</strong> Notice <code>auth_verify</code> sits left of{' '}
                  <code>write_response</code> simply because <code>a &lt; w</code> alphabetically.{' '}
                  <code>gzip_compress</code> forms a wide plateau covering almost all of{' '}
                  <code>write_response</code>&apos;s top edge—showing where CPU actually burns.
                </li>
                <li>
                  <strong>Right (Differential Icicle):</strong> Comparing canary vs. baseline, box{' '}
                  <em>width</em> shows canary CPU share while <em>color</em> encodes delta vs.
                  baseline. Red <code>json_parse (+38%)</code> jumps out immediately!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'flame-state-trace',
          title: 'Worked Trace: Folded Stack Counts to Flame Box Widths',
          subtitle: 'How 100 collapsed stack samples aggregate into merged rectangles',
          tag: 'Worked Trace',
          takeaway:
            'Stack collapse merges identical call-path strings first, then sorts siblings alphabetically at each depth to lay out x-intervals.',
          visual: (
            <StateTrace
              title="Stack Collapse -> Flame Graph Layout (Total = 100 CPU samples)"
              columns={['Stage', 'Folded Stacks / Boxes', 'Visual Layout']}
              steps={[
                {
                  label: '1. Raw Folded Stack Samples',
                  summary: 'Profiler outputs semicolon-delimited call paths with sample counts.',
                  status: 'normal',
                  state: {
                    'main;auth_verify': '34 samples',
                    'main;write_resp;gzip_compress': '48 samples',
                    'main;write_resp': '11 samples (self)',
                    'main (root self)': '7 samples',
                  },
                },
                {
                  label: '2. Sort Depth 1 Alphabetically',
                  summary: 'At depth 1 under main (100%), auth_verify precedes write_resp.',
                  status: 'normal',
                  state: {
                    'main (depth 0)': 'x = [0%, 100%] (width 100%)',
                    'auth_verify (depth 1)': 'x = [0%, 34%] (width 34%)',
                    'write_resp (depth 1)': 'x = [34%, 93%] (width 59%)',
                    'main exposed self': 'x = [93%, 100%] (7% plateau)',
                  },
                },
                {
                  label: '3. Place Leaf Plateau at Depth 2',
                  summary: 'gzip_compress sits on top of write_resp, leaving 11% exposed self time.',
                  status: 'ok',
                  state: {
                    'gzip_compress (depth 2)': 'x = [34%, 82%] (48% wide plateau!)',
                    'write_resp exposed self': 'x = [82%, 93%] (11% plateau)',
                    'Hotspot diagnosis': 'Optimize gzip_compress (48% CPU)',
                    'Color rule': 'Random warm hue (unless differential)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through how those four folded lines become a Flame Graph! Notice why a tiny
              differential trap exists: if a function <em>disappeared completely</em> in the new
              build (100% speedup!), its width in the new Flame Graph is 0, so a naive diff based on
              the new build cannot show it—which is why Brendan Gregg recommends generating diffs
              using the <em>larger/baseline</em> profile or negated diffs when hunting removed work.
            </p>
          ),
        },
        {
          id: 'flame-check',
          title: 'Flame Graph Triage Check: CPU vs. Off-CPU & X-Axis Semantics',
          subtitle: 'Diagnose a slow endpoint whose CPU Flame Graph looks almost empty',
          tag: 'Concept Check',
          takeaway:
            'When an endpoint has 400 ms wall latency but only 5 ms of CPU time, switch from CPU Flame Graph to Off-CPU Flame Graph or Trace Waterfall.',
          visual: (
            <CheckQuestion
              scenario="An API endpoint takes 420 ms per request, yet a CPU-only Flame Graph shows almost all time in lightweight handlers and reports only ~8 ms of CPU work per request. Also, a teammate notices 'zlib' sits to the right of 'auth' and assumes zlib ran after auth."
              prompt="Which diagnosis accurately corrects both your teammate’s reading and the empty-CPU mystery?"
              options={[
                {
                  id: 'a',
                  label: 'CPU Flame Graphs show time left-to-right, so zlib ran after auth; increase CPU sample rate to 10 MHz',
                  detail: 'Flame Graph X-axis is alphabetical, not chronological.',
                },
                {
                  id: 'b',
                  label: 'Tall narrow towers always indicate the biggest CPU bottleneck',
                  detail: 'Tall narrow towers show deep call stacks consuming very little time; wide plateaus indicate hotspots.',
                },
                {
                  id: 'c',
                  label: 'Switch to an Icicle Graph because flipping the Y-axis reveals blocked mutex locks',
                  detail: 'An Icicle Graph only flips a Flame Graph vertically; it plots the exact same dataset.',
                },
                {
                  id: 'd',
                  label: 'The X-axis is alphabetical (not time), and high wall latency with low CPU indicates threads are blocked off-CPU (locks, DB/network I/O)—requiring an Off-CPU Flame Graph or Trace Waterfall',
                  detail: 'Correct: CPU profilers only sample ON-CPU threads; I/O or lock waits require off-CPU stack profiling or trace waterfalls.',
                },
              ]}
              correctId="d"
              explanation="Flame Graphs sort sibling frames alphabetically along X to merge identical call stacks, so X is never time. Low CPU samples alongside 420 ms wall latency means threads are sleeping off-CPU on I/O or locks—use an Off-CPU Flame Graph or distributed trace waterfall."
            />
          ),
          notes: (
            <p>
              Keep CPU vs. Off-CPU paired cleanly in your mental toolkit: CPU Flame Graphs catch
              hot loops, JSON parsing, regex backtracking, and compression; Off-CPU Flame Graphs
              and Trace Waterfalls catch lock contention, DNS stalls, and slow downstream RPCs!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ml-ai-eval-dashboards',
      number: '7.2.2',
      title: 'ML/AI Eval & Calibration Dashboards (ECE, Reliability & Slices)',
      depth: 'sota',
      summary:
        'Design honest ML and LLM evaluation dashboards using reliability diagrams, Expected Calibration Error (ECE), slice-regression matrices, and uncertainty intervals.',
      terms: [
        'Reliability Diagram',
        'Expected Calibration Error (ECE)',
        'Overconfidence Bias',
        'Slice Regression',
        'Bootstrap Confidence Interval',
      ],
      slides: [
        {
          id: 'eval-vocab',
          title: 'Why 86% Overall Eval Accuracy Can Still Ship a Broken AI Model',
          subtitle: 'Defining calibration, reliability diagrams, ECE, and slice regressions on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Aggregate benchmark scores hide both miscalibrated confidence (saying 95% sure when right 65% of the time) and catastrophic minority-slice regressions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Eval Dashboard Illusion:</strong> A fine-tuned LLM jumps from{' '}
                  <strong>84.2% to 86.0%</strong> on your main eval suite. Ship it! Next morning,
                  structured tool-calling breaks in production (-18% on JSON schema adherence) and
                  auto-triage routes wrong answers with 0.94 confidence because RLHF sharpened logits!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Calibration &amp; Reliability Diagram</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A model is <strong>calibrated</strong> when predictions made with confidence{' '}
                      <MathFormula tex="p" /> are correct fraction <MathFormula tex="p" /> of the
                      time. A <strong>Reliability Diagram</strong> plots binned predicted confidence
                      (X) against observed accuracy (Y); curves below the diagonal indicate{' '}
                      <strong>overconfidence</strong>.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Slice Regression &amp; Error Bars</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Breaking metrics down by task/language/difficulty slice with{' '}
                      <strong>bootstrap confidence intervals</strong> prevents a +4% win on a large
                      easy slice from masking a -18% crash on a smaller critical slice.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Reliability Diagrams Must Pair With a Confidence Histogram</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A reliability curve by itself can look alarming in a bin with only 3 samples!
                    Best-practice ML dashboards (Guo et al., 2017; EvalLM/Weights &amp; Biases)
                    always pair the calibration curve with a sample-count histogram or bar width
                    proportional to bin count <MathFormula tex="|B_m|/N" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how RLHF and instruction-tuning often preserve or raise top-1 accuracy while
              severely hurting calibration (pushing softmax probabilities toward 0.99 even on
              hallucinations). Visualizing reliability curves alongside raw accuracy keeps teams
              from trusting uncalibrated threshold gates!
            </p>
          ),
        },
        {
          id: 'eval-diagram',
          title: 'Visualizing Reliability Curves & Slice Regressions',
          subtitle: 'Reading calibration gaps below the identity diagonal and weighted slice deltas',
          tag: 'Visual Architecture',
          takeaway:
            'Always plot per-slice deltas with uncertainty whiskers alongside calibration curves—never rely on one headline accuracy bar.',
          visual: <ReliabilityDiagramSvg />,
          notes: (
            <>
              <p>
                Inspect both panels:
              </p>
              <ul>
                <li>
                  <strong>Left (Reliability Diagram):</strong> The dashed green diagonal is ideal
                  calibration. The red model curve bows below the diagonal: when it predicts 90%
                  confidence, observed accuracy is only 68%—a 22-percentage-point overconfidence gap.
                </li>
                <li>
                  <strong>Right (Slice Matrix):</strong> Because English Q&amp;A is 80% of eval
                  items (+4.0%) and Tool-Call JSON is 10% (-18.0%), the weighted headline score
                  still looks positive (+1.8%). Disaggregated slice rows expose the regression
                  immediately.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'eval-ece-derivation',
          title: 'Worked Hand Calculation: Expected Calibration Error (ECE)',
          subtitle: 'Computing ECE from 3 confidence bins on N = 100 eval predictions',
          tag: 'Worked Math',
          takeaway:
            'ECE weights each bin’s |accuracy - confidence| gap by its sample fraction |B_m| / N.',
          visual: (
            <Derivation
              title="Expected Calibration Error (ECE) Across M = 3 Confidence Bins (N = 100)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'ECE Formula (All Variables Defined)',
                  tex: '\\text{ECE} = \\sum_{m=1}^{M} \\frac{|B_m|}{N} \\left| \\text{acc}(B_m) - \\text{conf}(B_m) \\right|',
                  note: 'N = total samples (100), |B_m| = samples in bin m, acc(B_m) = empirical accuracy, conf(B_m) = mean predicted probability.',
                },
                {
                  label: 'Bin 1 ([0.5, 0.7)): |B1| = 20, conf = 0.60, acc = 0.55',
                  tex: '\\text{contrib}_1 = \\frac{20}{100} |0.55 - 0.60| = 0.20 \\times 0.05 = 0.010',
                  note: 'Small 5% gap over 20% of predictions contributes 1.0 percentage point.',
                },
                {
                  label: 'Bin 2 ([0.7, 0.9)): |B2| = 30, conf = 0.80, acc = 0.70',
                  tex: '\\text{contrib}_2 = \\frac{30}{100} |0.70 - 0.80| = 0.30 \\times 0.10 = 0.030',
                  note: 'Overconfident by 10% across 30% of predictions.',
                },
                {
                  label: 'Bin 3 ([0.9, 1.0]): |B3| = 50, conf = 0.95, acc = 0.79 -> Total ECE',
                  tex: '\\text{ECE} = 0.010 + 0.030 + \\frac{50}{100}|0.79 - 0.95| = 0.040 + 0.080 = 0.120\\;(12.0\\%)',
                  note: 'Half of all predictions sit in the high-confidence bin with a 16% gap—driving ECE to 12%!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at how clean that calculation is—and also note one subtle caveat: standard
              equal-width binning ECE can be manipulated by bin count, so modern eval suites pair
              it with <strong>adaptive (equal-mass) binning</strong> and{' '}
              <strong>Brier Score</strong> alongside the visual reliability diagram.
            </p>
          ),
        },
        {
          id: 'eval-sota-check',
          title: '2024–2026 LLM Eval Practice & Concept Check',
          subtitle: 'Avoid pass@k, judge-bias, and uncalibrated confidence traps on AI dashboards',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway:
            'Never hide confidence intervals, slice counts, or calibration curves behind a single leaderboard bar chart.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="2024–2026 AI Eval Visualization Standards">
                Top AI eval platforms (Inspect AI, Braintrust, LangSmith, Arize) pair{' '}
                <strong>paired-bootstrap confidence intervals</strong> on slice deltas (because 100
                eval questions have &plusmn;6–9% sampling noise!), <strong>pass@k vs. pass^k</strong>{' '}
                consistency bars for agents, and <strong>drill-down failure clustering</strong>{' '}
                rather than bare leaderboard rankings.
              </Callout>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="An AI team displays a reliability diagram for a medical triage classifier. In the [0.9, 1.0] confidence bin, observed accuracy is 0.72, while the bin holds 65% of all model predictions. Overall accuracy is 81%."
                  prompt="What does the reliability diagram immediately reveal that the 81% overall accuracy score hides?"
                  options={[
                    {
                      id: 'a',
                      label: 'The model is severely overconfident in its highest-confidence predictions, risking unsafe auto-routing above a 0.90 threshold',
                      detail: 'Correct: 65% of predictions claim 90–100% certainty while failing 28% of the time!',
                    },
                    {
                      id: 'b',
                      label: 'The model is underconfident and needs temperature scaling with T < 1',
                      detail: 'Curve below the diagonal means overconfidence (needs T > 1 smoothing), not underconfidence.',
                    },
                    {
                      id: 'c',
                      label: 'ECE is guaranteed to equal zero whenever overall accuracy exceeds 80%',
                      detail: 'Accuracy and calibration are independent; high accuracy can coexist with terrible ECE.',
                    },
                    {
                      id: 'd',
                      label: 'A reliability diagram must always be plotted with a truncated Y-axis starting at 0.70',
                      detail: 'Both axes of a reliability diagram span [0, 1] so the y=x diagonal stays meaningful.',
                    },
                  ]}
                  correctId="a"
                  explanation="Because the reliability curve lies well below the y=x diagonal in the heavily populated [0.9, 1.0] bin (72% actual vs. ~95% predicted), auto-approving predictions >= 0.90 would silently make errors 28% of the time."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That connects statistical calibration directly to product safety: an uncalibrated
              0.92 score should never drive an automated ship/escalate threshold without checking the
              reliability diagram first!
            </p>
          ),
        },
      ],
    },
  ],
};
