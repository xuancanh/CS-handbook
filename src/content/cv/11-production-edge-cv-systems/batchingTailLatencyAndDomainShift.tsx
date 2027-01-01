import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { EdgeCvPipelineLatencyLab } from './labs/EdgeCvPipelineLatencyLab';

const DRIFT_TELEMETRY_CODE = `def gpu_fleet_observability_probe(frame_gpu, feat_vec, ref_mu, ref_cov_inv):
    # frame_gpu: (B, 3, H, W) already in VRAM from DALI; feat_vec: (B, D) pooled backbone CLS
    # 1. Optical health: luma clipping (glare/blackout) & Sobel gradient sharpness (smudge/defocus)
    luma = 0.299 * frame_gpu[:, 0] + 0.587 * frame_gpu[:, 1] + 0.114 * frame_gpu[:, 2]
    pct_clipped = ((luma > 0.98) | (luma < 0.02)).float().mean(dim=(1, 2))
    sharpness = sobel_gradient_energy(luma).mean(dim=(1, 2))  # drops fast on fog/smudge!

    # 2. Label-free Embedding Drift (Mahalanobis / Cosine shift vs. golden validation baseline)
    delta = feat_vec - ref_mu                                  # (B, D) on GPU, < 0.05 ms!
    maha_dist = torch.sqrt((delta @ ref_cov_inv * delta).sum(dim=-1).clamp(min=0.0))

    # 3. Emit lightweight Prometheus / OpenTelemetry metrics (never log raw frames by default!)
    return {"pct_clipped": pct_clipped, "sharpness": sharpness, "feat_drift": maha_dist}`;

function BatchingAndNmsTailSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic resolution padding waste versus aspect-ratio bucketing and quadratic NMS tail explosion versus top-k GPU EfficientNMS"
    >
      {/* Left: Dynamic Resolution Batching */}
      <rect x="14" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        A. Dynamic Resolution: Pad-to-Max vs. Bucketing
      </text>

      {/* Pad-to-max */}
      <rect x="30" y="46" width="166" height="92" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="113" y="63" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pad-to-1080p Batch
      </text>
      <rect x="44" y="72" width="138" height="54" rx="4" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <rect x="44" y="72" width="46" height="24" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="67" y="87" textAnchor="middle" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        640×480
      </text>
      <text x="128" y="106" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--danger)">
        85% dead zeros!
      </text>

      {/* Bucketed */}
      <rect x="212" y="46" width="174" height="92" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="299" y="63" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Resolution Buckets
      </text>
      <rect x="228" y="74" width="66" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="261" y="97" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bucket 640p
      </text>
      <rect x="306" y="74" width="66" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="339" y="102" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bucket 1080p
      </text>

      <text x="208" y="162" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TensorRT optimization profiles (min / opt / max) allow discrete
      </text>
      <text x="208" y="178" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bucket shapes without paying 6.7× padding waste on small cameras!
      </text>

      {/* Right: NMS Tail */}
      <rect x="418" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        B. NMS Worst-Case Tail Latency: O(N²) Explosion
      </text>

      <rect x="434" y="46" width="356" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="448" y="64" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Uncapped NMS (e.g. heavy rain glare / crowd → N = 15,000 boxes)
      </text>
      <text x="448" y="81" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pairwise IoU matrix checks N(N−1)/2 ≈ 112.5M pairs → p99 = 95+ ms!
      </text>
      <text x="448" y="96" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        CPU torchvision.ops.nms forces GPU→CPU sync + single-thread bottleneck
      </text>

      <rect x="434" y="122" width="356" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="140" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bounded GPU NMS (EfficientNMSPlugin + score_thresh + top_k)
      </text>
      <text x="448" y="157" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. GPU score filter (&gt; 0.25)  2. Radix top_k ≤ 1,000 before IoU!
      </text>
      <text x="448" y="173" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Bitmask GPU NMS caps worst-case p99.9 strictly ≤ 0.8 ms!
      </text>
    </svg>
  );
}

function FleetObservabilitySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-camera fleet observability loop combining GPU optical quality checks, embedding drift detection, and synthetic sim-to-real validation"
    >
      {/* 1. Edge Camera Fleet */}
      <rect x="14" y="14" width="176" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="102" y="34" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        1. Edge Camera Fleet
      </text>
      <rect x="28" y="48" width="148" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="102" y="67" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cam 01..N (RTSP)
      </text>
      <text x="102" y="82" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sun glare · Fog · Night
      </text>
      <rect x="28" y="108" width="148" height="82" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="102" y="127" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Silent Failure Trap:
      </text>
      <text x="102" y="144" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No ground-truth labels
      </text>
      <text x="102" y="158" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        in prod; softmax conf
      </text>
      <text x="102" y="172" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--danger)">
        stays falsely high (0.92)!
      </text>

      <line x1="190" y1="110" x2="214" y2="110" stroke="var(--accent)" strokeWidth="1.8" />

      {/* 2. GPU Telemetry Probes */}
      <rect x="214" y="14" width="194" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="311" y="34" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        2. Label-Free GPU Probes
      </text>
      <rect x="228" y="48" width="166" height="64" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="311" y="67" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Optical Signal Metrics
      </text>
      <text x="311" y="83" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sobel/Laplacian blur score
      </text>
      <text x="311" y="97" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Luma clip % + Drop/FPS
      </text>

      <rect x="228" y="124" width="166" height="66" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="311" y="143" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Feature-Space Drift
      </text>
      <text x="311" y="159" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Mahalanobis / Fréchet / MMD
      </text>
      <text x="311" y="173" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        on pooled backbone vector
      </text>

      <line x1="408" y1="110" x2="432" y2="110" stroke="var(--teal)" strokeWidth="1.8" />

      {/* 3. Synthetic Sim-to-Real */}
      <rect x="432" y="14" width="186" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="525" y="34" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        3. Sim-to-Real Validation
      </text>
      <rect x="446" y="48" width="158" height="72" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="525" y="67" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Domain Randomization
      </text>
      <text x="525" y="83" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physics rain/fog/glare
      </text>
      <text x="525" y="97" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + ControlNet/3DGS edge cases
      </text>
      <text x="525" y="110" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        stress-tests rare hazards
      </text>

      <rect x="446" y="132" width="158" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="525" y="151" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Real-Slice Gate
      </text>
      <text x="525" y="167" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Never ship on sim gains
      </text>
      <text x="525" y="180" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        alone — verify real gap!
      </text>

      <line x1="618" y1="110" x2="642" y2="110" stroke="var(--ok)" strokeWidth="1.8" />

      {/* 4. Canary & Active Learning */}
      <rect x="642" y="14" width="164" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="724" y="34" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        4. Fleet Remediation
      </text>
      <rect x="656" y="52" width="136" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="724" y="72" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Targeted Capture
      </text>
      <text x="724" y="88" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sample ONLY high-drift
      </text>
      <text x="724" y="102" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        frames for labeling
      </text>

      <rect x="656" y="128" width="136" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="724" y="148" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shadow Canary + SLA
      </text>
      <text x="724" y="164" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Clean-lens alert +
      </text>
      <text x="724" y="178" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dark-cache recalib
      </text>
    </svg>
  );
}

export const batchingTailLatencyAndDomainShiftTopic: Topic = {
  id: 'batching-tail-latency-and-domain-shift',
  number: '11.2',
  title: 'Dynamic Batching, NMS Tail Latency & Fleet Domain-Shift Observability',
  summary:
    'Taming worst-case p99 latency from dynamic-resolution padding and O(N²) NMS explosions, plus label-free optical & embedding drift telemetry, synthetic sim-to-real validation, and multi-camera fleet observability.',
  status: 'ready',
  sections: [
    {
      id: 'dynamic-batching-and-nms-tail',
      number: '11.2.1',
      title: 'Dynamic-Resolution Batching & NMS Worst-Case Tail Latency',
      depth: 'mechanism',
      summary:
        'Why p50 latency hides multi-hundred-millisecond tail spikes during rain/crowds, and how resolution bucketing + top-k GPU EfficientNMS bound p99.9 strictly.',
      prerequisites: ['11.1.1 TensorRT engines and detection post-processing'],
      terms: ['Tail Latency (p99)', 'Dynamic-Shape Profile', 'Resolution Bucketing', 'Letterbox Padding Waste', 'Quadratic O(N²) NMS', 'EfficientNMSPlugin'],
      slides: [
        {
          id: 'tail-latency-vocab',
          title: 'Why p50 Looks Green While p99.9 Misses Real-Time Deadlines',
          subtitle: 'Stage 1 · Motivating problem & plain-English tail-latency primer',
          tag: 'Mechanism · Foundations',
          fragments: 1,
          takeaway:
            'In multi-camera CV serving, p50 latency measures empty-street frames; production SLAs break at p99 when mixed-resolution batch padding and O(N²) NMS hit dense scenes simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Two Hidden Sources of Tail Latency Spikes</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose your camera fleet mixes <span className="mono">640×480</span> doorway feeds with{' '}
                  <span className="mono">1920×1080</span> parking-lot feeds. Most hours, each frame has 5 objects and
                  finishes in 12 ms. Then rush hour + rain glare hits: one batch pads every 480p stream to 1080p, while
                  water droplets trigger <strong>15,000 raw anchor boxes</strong> above confidence 0.05 — causing NMS to
                  spike from 0.4 ms to <strong>95+ ms</strong> and drop frames!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Dynamic Shapes</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>TRT Optimization Profile</strong></span>
                        <span>Compiled min/opt/max tensor dims</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Pad-to-Max Waste</strong></span>
                        <span>Mixing 480p + 1080p wastes 85% FLOPs</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Resolution Bucketing</strong></span>
                        <span>Group streams by discrete aspect/size tier</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: NMS Tail</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Uncapped NMS</strong></span>
                        <span><MathFormula tex="O(N^2)" /> pairwise IoU checks on <span className="mono">N</span> boxes</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>top_k Pre-Filter</strong></span>
                        <span>GPU radix select keeps only top 1,000 boxes</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>EfficientNMSPlugin</strong></span>
                        <span>Fused GPU sort + bitmask IoU (no CPU sync!)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle architectural difference between CNN/YOLO detectors and DETR-family detectors:
                DETR/RT-DETR predicts a fixed set of 300 queries via Hungarian matching and <strong>needs no NMS</strong>{' '}
                (constant <MathFormula tex="O(1)" /> post-processing time regardless of crowd density!). For anchor/grid
                detectors (YOLOv8/v10/Faster R-CNN), bounding worst-case NMS latency is mandatory before production
                rollout.
              </p>
            </>
          ),
        },
        {
          id: 'batching-nms-diagram',
          title: 'Padding Waste vs. Bucketing & O(N²) NMS vs. Top-K GPU NMS',
          subtitle: 'Stage 2 · Visualizing both tail-latency traps and their deterministic fixes',
          tag: 'Mechanism · Visual Diagram',
          fragments: 0,
          takeaway:
            'Resolution bucketing eliminates cross-camera padding waste, while GPU score thresholding + radix top_k ≤ 1,000 caps NMS complexity at O(1) bounded microseconds.',
          visual: <BatchingAndNmsTailSvg />,
          notes: (
            <>
              <p>
                Trace both panels carefully:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Dynamic Resolution):</strong> A <MathFormula tex="640 \times 480" /> frame has{' '}
                  <MathFormula tex="307{,}200" /> pixels; a <MathFormula tex="1920 \times 1080" /> frame has{' '}
                  <MathFormula tex="2{,}073{,}600" /> pixels (<strong>6.75× more</strong>!). If one 1080p frame enters a
                  shared batch, every 480p frame gets padded with zeros to 1080p, burning 85% of Tensor Core cycles on
                  black border pixels! Routing feeds into 2–3 fixed resolution buckets eliminates padding waste and lets
                  TensorRT pick kernel tactics tuned specifically for each bucket.
                </li>
                <li>
                  <strong>Panel B (NMS Tail):</strong> Passing raw decoded anchor tensors straight into CPU{' '}
                  <code>torchvision.ops.nms</code> is doubly fatal: it forces a synchronous GPU→CPU copy and runs{' '}
                  <MathFormula tex="O(N^2)" /> IoU comparisons sequentially. Replacing it with TensorRT&apos;s{' '}
                  <code>EfficientNMSPlugin</code> filters by score on-GPU, radix-sorts the top <MathFormula tex="k = 1{,}000" />{' '}
                  candidates, and runs bitmask suppression in CUDA warps.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tail-latency-worked-chart',
          title: 'Worked Cost Model: p50 vs. p99.9 Latency Across Optimizations',
          subtitle: 'Stage 3 · Quantifying padding waste and N=15,000 rain/crowd NMS explosion',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'Without top_k capping, increasing pre-NMS boxes 12× (from 1,200 to 15,000) multiplies pairwise IoU work by 156× — turning a 0.9 ms step into a 95 ms stall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="End-to-End 8-Frame Batch Latency Under Rain/Crowd Stress (N = 15,000 Pre-NMS Boxes)"
                defaultScale="log"
                items={[
                  {
                    label: '1. Naive: Pad-1080p + Uncapped CPU NMS',
                    sublabel: '2.15× TRT waste + 112.5M IoU pairs on CPU',
                    value: 118.4,
                    displayValue: '118.4 ms',
                    tone: 'danger',
                  },
                  {
                    label: '2. Bucketed TRT + Uncapped GPU NMS',
                    sublabel: 'TRT fast (9.2ms), but N=15k O(N²) NMS still stalls',
                    value: 104.0,
                    displayValue: '104.0 ms',
                    tone: 'warn',
                  },
                  {
                    label: '3. Bucketed FP16 + top_k=1000 EfficientNMS',
                    sublabel: 'TRT 9.2 ms + bounded NMS 0.77 ms + DALI 3.4 ms',
                    value: 13.4,
                    displayValue: '13.4 ms',
                    tone: 'accent',
                  },
                  {
                    label: '4. Optimal: Bucketed INT8-KL + top_k EfficientNMS',
                    sublabel: 'DALI 3.4 ms + Mixed INT8 5.8 ms + NMS 0.77 ms',
                    value: 10.0,
                    displayValue: '10.0 ms (800 FPS)',
                    tone: 'ok',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Dynamic Batching Needs a Max-Wait Deadline</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    In Triton Inference Server or custom TensorRT schedulers, setting{' '}
                    <span className="mono">max_batch_size = 16</span> with an unbounded wait hurts single-stream
                    latency. Pair a tight <span className="mono">max_queue_delay_microseconds = 2000</span> (2 ms) with
                    bucketed shapes so bursts batch automatically while idle streams execute immediately!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the quadratic arithmetic: at <MathFormula tex="N = 1{,}200" />,{' '}
                <MathFormula tex="N(N-1)/2 \approx 7.2 \times 10^5" /> IoU checks. At <MathFormula tex="N = 15{,}000" />{' '}
                (when fog/rain glare pushes thousands of low-score anchors over a lax <span className="mono">0.01</span>{' '}
                eval threshold accidentally left in production config!), <MathFormula tex="N(N-1)/2 \approx 1.125 \times 10^8" />{' '}
                checks — <strong>156× more work</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'tail-latency-check',
          title: 'Retrieval Check: Diagnosing p99.9 Latency Spikes',
          subtitle: 'Stage 4 · Predict → Observe → Explain',
          tag: 'Check · Tail Latency',
          fragments: 0,
          takeaway:
            'Whenever p50 stays flat while p99 explodes only in cluttered scenes or mixed-camera batches, suspect uncapped O(N²) NMS or cross-resolution padding.',
          visual: (
            <CheckQuestion
              prompt="Your production detector maintains a steady 11 ms p50 latency on normal days, but during crowded stadium events p99 latency jumps to 140 ms even though GPU TensorRT backbone time barely changed. Which misconfiguration is the most likely culprit?"
              options={[
                {
                  id: 'a',
                  label: 'NVDEC takes 10× longer to decode frames containing crowds',
                },
                {
                  id: 'b',
                  label: 'INT8 KL calibration slows down when more people stand in the frame',
                },
                {
                  id: 'c',
                  label: 'A lax confidence threshold (e.g. 0.001) + uncapped NMS causes O(N²) IoU matrix blowup when thousands of dense detections fire simultaneously',
                  detail: 'Raising score_thresh to 0.25 and enabling pre-NMS top_k ≤ 1,000 inside GPU EfficientNMS caps p99 under 1 ms',
                },
                {
                  id: 'd',
                  label: 'TensorRT re-compiles its CUDA kernels whenever object count exceeds 50',
                },
              ]}
              correctId="c"
              explanation="The neural backbone runs in constant time for a fixed input resolution regardless of how many people appear in the image! Only post-processing (specifically O(N²) NMS when score_thresh is left at eval settings like 0.001 without a top_k cap) scales quadratically with candidate box count."
            />
          ),
          notes: (
            <>
              <p>
                Real-world war story: evaluation scripts commonly default to <code>conf_thres = 0.001</code> to measure
                full COCO Precision-Recall curves up to 300 boxes per image. Copying that <code>0.001</code> threshold
                into production serving is one of the most frequent causes of edge CV latency outages!
              </p>
            </>
          ),
        },
        {
          id: 'edge-cv-lab-slide',
          title: 'Interactive Lab: Edge CV Decode, INT8 Sensitivity & NMS Tail',
          subtitle: 'Stage 5 · Tune decode path, TensorRT calibration, resolution bucketing, and NMS top_k',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Explore how each pipeline stage shifts GPU utilization, tiny-box mAP, and worst-case NMS latency.',
          visual: <EdgeCvPipelineLatencyLab />,
          notes: (
            <>
              <p>
                Click through the three presets in the top-right corner of the lab:
              </p>
              <ol>
                <li>
                  <strong>Naive PyTorch:</strong> Watch CPU decode take 38.5 ms while the GPU sits under-utilized and
                  INT8 MinMax drops tiny-box mAP by 12.6 points.
                </li>
                <li>
                  <strong>Rain/Crowd Tail:</strong> Even with DALI + Bucketed FP16, 15,000 uncapped candidate boxes
                  explode NMS to nearly 100 ms!
                </li>
                <li>
                  <strong>Optimal Edge TRT:</strong> DALI + Bucketed INT8-KL (with FP16 box head) + <code>top_k</code>{' '}
                  pre-filter achieves 800 FPS across 8 streams while preserving 43.7% tiny-box mAP.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'domain-shift-sim2real-observability',
      number: '11.2.2',
      title: 'Domain-Shift Monitoring, Sim-to-Real Validation & Fleet Observability',
      depth: 'sota',
      summary:
        'Detecting silent weather, glare, and camera-smudge degradation without ground-truth labels, stress-testing rare hazards with synthetic sim-to-real validation, and operating real-time multi-camera fleet observability.',
      prerequisites: ['11.2.1 Edge CV serving pipeline and backbone embeddings'],
      terms: ['Covariate Shift', 'Embedding Drift', 'Fréchet / Mahalanobis Distance', 'Sim-to-Real Domain Randomization', 'Optical Telemetry', 'Canary Shadow Rollout'],
      slides: [
        {
          id: 'domain-shift-vocab',
          title: 'Why Production CV Fails Silently Under Lighting & Weather Shift',
          subtitle: 'Stage 1 · Motivating problem & plain-English observability vocabulary primer',
          tag: 'SOTA · Foundations',
          fragments: 1,
          takeaway:
            'Unlike web APIs that throw HTTP 500s when broken, a smudged or glare-blinded camera keeps returning HTTP 200 with zero boxes (or confident hallucinations) unless optical and embedding drift probes watch every stream.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Silent Degradation Problem</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In production fleets (retail stores, warehouses, traffic intersections), ground-truth bounding boxes
                  do not exist at inference time! When heavy rain hits a lens, sunset glare saturates the sensor, or a
                  spiderweb blocks focus, softmax confidence scores remain wildly overconfident — so naive accuracy
                  dashboards stay blind until an incident occurs.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Drift Signals</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Optical Health</strong></span>
                        <span>Sobel sharpness, luma clipping %, color cast</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Covariate Shift</strong></span>
                        <span>Input distribution <span className="mono">P(X)</span> shifts (fog, night)</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Embedding Drift</strong></span>
                        <span>Mahalanobis / Fréchet / MMD distance in feature space</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Validation</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Sim-to-Real Gap</strong></span>
                        <span>Accuracy drop between synthetic &amp; real cameras</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Domain Randomization</strong></span>
                        <span>Randomize lighting, fog, rain, sensor noise in sim</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Shadow Canary</strong></span>
                        <span>Run candidate model silently beside prod stream</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>two levels of drift detection</strong> complement each other:
              </p>
              <ul>
                <li>
                  <strong>Low-level optical metrics</strong> (Sobel gradient sharpness, % over-exposed pixels, RTSP packet
                  loss) tell field technicians <em>what physical camera problem</em> happened (e.g., dirty lens or broken
                  IR illuminator at night).
                </li>
                <li>
                  <strong>High-level embedding drift</strong> (measuring distance from the training validation manifold in
                  pooled backbone feature space) catches semantic shifts that look sharp optically (e.g., a new seasonal
                  uniform or a snowstorm) and automatically triggers active-learning frame capture!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'fleet-observability-diagram',
          title: 'Closed-Loop Multi-Camera Observability & Sim-to-Real Validation',
          subtitle: 'Stage 2 · Connecting edge GPU probes, synthetic stress matrices, and targeted capture',
          tag: 'SOTA · Architecture',
          fragments: 0,
          takeaway:
            'Lightweight GPU-side optical + embedding probes avoid shipping raw video to the cloud while driving targeted hard-frame capture and physics-based sim-to-real validation.',
          visual: <FleetObservabilitySvg />,
          notes: (
            <>
              <p>
                Walk through the 4 stages of a Staff-level CV observability loop:
              </p>
              <ol>
                <li>
                  <strong>Stage 1–2 (GPU Probes on Edge):</strong> Since decoded frames already reside in GPU VRAM,
                  computing luminance clipping, Sobel sharpness, and pooled backbone Mahalanobis distance adds{' '}
                  <strong>&lt; 0.05 ms</strong> and emits tiny numeric gauges (Prometheus / OpenTelemetry) without
                  burning uplink bandwidth on raw video!
                </li>
                <li>
                  <strong>Stage 3 (Sim-to-Real Validation):</strong> Rare hazards (forklift collision in dense fog,
                  blinding low-angle sun glare) are scarce in real datasets. Synthetic renderers + physics weather
                  augmentations (plus generative 3DGS/ControlNet synthesis) test model robustness across controlled
                  visibility sweeps — always anchored by a real-world shadow validation slice so synthetic overfitting
                  is caught early.
                </li>
                <li>
                  <strong>Stage 4 (Targeted Remediation):</strong> High optical blur routes an alert to hardware ops
                  (&quot;clean lens on Cam 14&quot;); high embedding drift with crisp optics routes those exact frames
                  to human annotation and INT8 recalibration!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fleet-incident-trace',
          title: 'Incident Trace: Detecting Sunset Glare & Lens Smudge on Camera #14',
          subtitle: 'Stage 3 · Tracing real-time fleet telemetry before customer SLA breach',
          tag: 'Mechanism · Incident Trace',
          fragments: 0,
          takeaway:
            'Optical sharpness + luma-clipping + embedding Mahalanobis distance separate physical lens faults from semantic domain shift in real time without ground-truth labels.',
          visual: (
            <StateTrace
              title="Multi-Camera Fleet Observability Trace (Camera #14 — West Loading Dock)"
              columns={['Telemetry Signal', 'Value', 'Operational Meaning']}
              steps={[
                {
                  label: '1. Noon Baseline (Healthy)',
                  status: 'ok',
                  summary: 'Clear lighting, crisp edges, and feature embeddings sit inside the validation distribution.',
                  state: {
                    'Sobel Sharpness Energy': '0.184 (nominal > 0.10)',
                    'Luma Clipping (>0.98 or <0.02)': '1.4% of pixels',
                    'Embedding Mahalanobis D²': '2.1σ (within golden manifold)',
                    'Detector Mean Conf / Box Rate': '0.86 / 6.2 boxes/frame',
                  },
                },
                {
                  label: '2. 17:45 Sunset Glare + Smudge',
                  status: 'fault',
                  summary: 'Grease smudge scatters low-angle sunlight; real recall collapses while false high-conf glare boxes fire.',
                  state: {
                    'Sobel Sharpness Energy': '0.031 (ALERT: 6× blur drop!)',
                    'Luma Clipping (>0.98 or <0.02)': '34.8% saturated white glare',
                    'Embedding Mahalanobis D²': '9.4σ (severe covariate shift)',
                    'Detector Mean Conf / Box Rate': '0.89 / 6.0 (falsely normal!)',
                  },
                },
                {
                  label: '3. Automated Mitigation & Recalibration',
                  status: 'ok',
                  summary: 'Fleet alert dispatches lens cleaning + enables glare-augmented INT8 calibration cache + dynamic exposure.',
                  state: {
                    'Sobel Sharpness Energy': '0.172 (restored)',
                    'Luma Clipping (>0.98 or <0.02)': '2.2% (HDR / exposure tuned)',
                    'Embedding Mahalanobis D²': '2.5σ (back inside manifold)',
                    'Detector Mean Conf / Box Rate': '0.87 / 6.4 (recall verified)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice row 4 in Step 2: <code>Detector Mean Conf / Box Rate = 0.89 / 6.0</code>! If your monitoring
                dashboard only tracked average detector confidence and detection count, you would see <em>zero anomaly</em>{' '}
                while real pedestrians in the glare shadow went completely undetected. Optical + embedding telemetry
                exposes the failure immediately.
              </p>
            </>
          ),
        },
        {
          id: 'drift-code-and-check',
          title: 'GPU Telemetry Probe Code & Retrieval Check',
          subtitle: 'Stage 4 · Zero-copy VRAM drift probe + Predict → Observe → Explain',
          tag: 'Internals · Code & Check',
          fragments: 1,
          takeaway:
            'Running Sobel sharpness, luma clipping, and Mahalanobis embedding drift directly on GPU tensors adds <0.05 ms and catches silent domain shift across hundreds of cameras.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="GPU-Resident Optical Health & Embedding Drift Probe"
                filename="fleet_telemetry.py"
                language="python"
                code={DRIFT_TELEMETRY_CODE}
                steps={[
                  {
                    title: 'Optical Clipping & Sharpness on GPU',
                    lines: [4, 5, 6],
                    tag: '< 0.02 ms',
                    explanation:
                      'Computes Rec.601 luminance directly on the DALI VRAM tensor to detect over-exposed glare, dead night IR, and fog/smudge contrast loss without touching the CPU.',
                  },
                  {
                    title: 'Label-Free Mahalanobis Feature Drift',
                    lines: [9, 10],
                    tag: 'Domain Shift',
                    explanation:
                      'Measures standardized distance from the golden validation feature mean/covariance using the backbone’s already-computed pooled embedding vector.',
                  },
                  {
                    title: 'Privacy-Safe Scalar Telemetry',
                    lines: [13],
                    tag: 'Fleet Scale',
                    explanation:
                      'Exports lightweight per-camera numeric gauges to Prometheus/OpenTelemetry; raw frames are captured only selectively when drift triggers active learning.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="A warehouse camera fleet experiences a major drop in detection recall during winter fog/condensation, yet average predicted box confidence stays at 0.88 and synthetic fog augmentation improved validation mAP only in simulation. What two actions fix observability and close the sim-to-real gap?"
                  options={[
                    {
                      id: 'a',
                      label: 'Turn off confidence thresholding so every anchor box is logged as a detection',
                    },
                    {
                      id: 'b',
                      label: 'Switch from NVDEC hardware decoding to CPU cv2.imread to sharpen images',
                    },
                    {
                      id: 'c',
                      label: 'Train only on synthetic fog renders and skip real-world shadow evaluation',
                    },
                    {
                      id: 'd',
                      label: 'Add GPU-side optical sharpness/clipping + embedding drift probes (and trigger targeted real fog capture) while gating synthetic sim-to-real models on a real-world shadow slice',
                      detail: 'Separates sensor blur from semantic drift and verifies synthetic gains transfer to actual camera noise',
                    },
                  ]}
                  correctId="d"
                  explanation="Confidence scores remain miscalibrated under covariate shift, and pure synthetic fog can diverge from real lens condensation physics. Pairing label-free optical + embedding drift telemetry (to capture real fog failures) with real-world shadow gating closes both the observability and sim-to-real gaps."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Congratulations — you now have the complete end-to-end systems picture for production computer vision:
                from zero-copy <strong>NVDEC + DALI</strong> ingestion and mixed-precision <strong>TensorRT INT8</strong>{' '}
                calibration, through bounded <strong>bucketed batching + top-k GPU NMS</strong>, all the way to{' '}
                <strong>label-free fleet observability</strong> and sim-to-real validation!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
