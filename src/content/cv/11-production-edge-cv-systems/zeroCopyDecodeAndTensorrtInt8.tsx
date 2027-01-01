import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function ZeroCopyDecodeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive CPU OpenCV decode stalling GPUs versus zero-copy NVDEC GStreamer and NVIDIA DALI GPU-resident preprocessing"
    >
      {/* Top: Naive CPU Path */}
      <rect x="14" y="10" width="792" height="96" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. Naive PyTorch + OpenCV Path (Stalls GPU at 18–35% Utilization!)
      </text>

      {[
        { x: 28, w: 122, title: '1. H.264 / JPEG', sub: 'RTSP / Disk bytes', col: 'var(--text)' },
        { x: 170, w: 146, title: '2. CPU cv2 Decode', sub: '24+ CPU cores + GIL', col: 'var(--danger)' },
        { x: 336, w: 148, title: '3. CPU Resize/Norm', sub: '6.2 MB RGB per frame', col: 'var(--danger)' },
        { x: 504, w: 144, title: '4. PCIe H2D Copy', sub: '1.5 GB/s DMA bounce', col: 'var(--warn)' },
        { x: 668, w: 124, title: '5. GPU Model Idle', sub: 'Starved waiting!', col: 'var(--danger)' },
      ].map((b, idx) => (
        <g key={b.title}>
          <rect x={b.x} y="42" width={b.w} height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={b.x + b.w / 2} y="63" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={b.col}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="79" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.sub}
          </text>
          {idx < 4 && (
            <line x1={b.x + b.w} y1="67" x2={b.x + b.w + 20} y2="67" stroke="var(--danger)" strokeWidth="1.5" />
          )}
        </g>
      ))}

      {/* Bottom: Zero-Copy NVDEC + DALI */}
      <rect x="14" y="120" width="792" height="96" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="140" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. Zero-Copy Hardware Path: NVDEC + GStreamer NVMM / NVIDIA DALI
      </text>

      {[
        { x: 28, w: 132, title: '1. Compressed Stream', sub: 'Only 4 MB/s H.264!', col: 'var(--text)' },
        { x: 180, w: 158, title: '2. NVDEC ASIC Decode', sub: '0 CUDA SM, 0 CPU cores', col: 'var(--ok)' },
        { x: 358, w: 162, title: '3. NVMM / DALI GPU', sub: 'Fused YUV→RGB+Resize', col: 'var(--accent)' },
        { x: 540, w: 130, title: '4. TensorRT Pointer', sub: 'Zero-copy VRAM ptr!', col: 'var(--teal)' },
        { x: 690, w: 102, title: '5. 95%+ GPU', sub: 'Full Tensor Cores', col: 'var(--ok)' },
      ].map((b, idx) => (
        <g key={b.title}>
          <rect x={b.x} y="152" width={b.w} height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x={b.x + b.w / 2} y="173" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={b.col}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="189" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.sub}
          </text>
          {idx < 4 && (
            <line x1={b.x + b.w} y1="177" x2={b.x + b.w + 20} y2="177" stroke="var(--ok)" strokeWidth="1.5" />
          )}
        </g>
      ))}
    </svg>
  );
}

function Int8OutlierSensitivitySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="INT8 MinMax outlier stretching quantization bins on tiny object boxes versus KL Entropy calibration and FP16 regression heads"
    >
      {/* Left: MinMax Failure */}
      <rect x="14" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        A. MinMax PTQ: Outlier Crushes Tiny-Box Precision
      </text>

      {/* Number line */}
      <line x1="36" y1="112" x2="380" y2="112" stroke="var(--border-strong)" strokeWidth="2" />
      {/* Tiny box cluster squeezed into 1 bin */}
      <rect x="44" y="72" width="46" height="48" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="67" y="92" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Tiny Boxes
      </text>
      <text x="67" y="106" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [0.0 .. 0.3]
      </text>

      {/* Outlier far right */}
      <circle cx="364" cy="112" r="5.5" fill="var(--danger)" />
      <text x="352" y="95" textAnchor="end" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 outlier = 42.0!
      </text>

      <rect x="30" y="138" width="356" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="158" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Step Δ = 42.0 / 127 = 0.331 per INT8 level!
      </text>
      <text x="44" y="176" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All sub-pixel box offsets &lt; 0.16 round to integer 0 → mAP collapses!
      </text>

      {/* Right: KL Entropy + FP16 Head */}
      <rect x="418" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        B. KL-Entropy Calibration + FP16 Reg/Keypoint Head
      </text>

      <line x1="440" y1="112" x2="784" y2="112" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="448" y="64" width="150" height="56" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="84" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        KL Threshold |T| = 6.0
      </text>
      <text x="523" y="100" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Δ = 6.0/127 = 0.047 (7× finer!)
      </text>
      <line x1="598" y1="54" x2="598" y2="128" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="690" y="95" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rare outlier clipped cleanly
      </text>

      <rect x="434" y="138" width="356" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="448" y="158" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Mixed Precision Rule in TensorRT:
      </text>
      <text x="448" y="176" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Backbone Convs = INT8 · FPN P2/P3 + Box/Kpt Heads = FP16!
      </text>
    </svg>
  );
}

export const zeroCopyDecodeAndTensorrtInt8Topic: Topic = {
  id: 'zero-copy-decode-and-tensorrt-int8',
  number: '11.1',
  title: 'Zero-Copy Hardware Decode & TensorRT INT8 Calibration',
  summary:
    'Why Python/OpenCV image decoding starves TensorRT GPUs, how NVDEC + GStreamer NVMM + NVIDIA DALI keep frames GPU-resident, and why naive INT8 MinMax calibration destroys tiny bounding boxes and keypoints.',
  status: 'ready',
  sections: [
    {
      id: 'zero-copy-nvdec-dali',
      number: '11.1.1',
      title: 'Why cv2.imread Stalls GPUs: NVDEC, GStreamer & NVIDIA DALI',
      depth: 'concept',
      summary:
        'Eliminating CPU decode, Python GIL contention, and redundant PCIe Host-to-Device RGB copies using dedicated NVDEC ASICs and GPU-resident DALI pipelines.',
      prerequisites: ['GPU memory hierarchy (VRAM vs. Host RAM) and video codecs (H.264/HEVC)'],
      terms: ['NVDEC', 'NVMM Zero-Copy', 'GStreamer', 'NVIDIA DALI', 'PCIe H2D Bottleneck', 'YUV420 NV12'],
      slides: [
        {
          id: 'decode-stall-vocab',
          title: 'The 500-FPS Model Running at 18% GPU Utilization',
          subtitle: 'Stage 1 · Motivating problem & plain-English zero-copy decode primer',
          tag: 'Concept · Foundations',
          fragments: 1,
          takeaway:
            'In production CV, the neural network is rarely the bottleneck: decoding compressed JPEG/H.264 streams on the CPU and copying uncompressed RGB over PCIe starves fast GPUs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Naive PyTorch Pipelines Stall</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine compiling YOLOv8-FP16 in TensorRT to run at <strong>2.0 ms per batch</strong>, yet your
                  production throughput peaks at 45 FPS while CPU usage hits 100%. Why? Calling{' '}
                  <code>cv2.imread()</code> or <code>cv2.VideoCapture()</code> decodes H.264/JPEG on CPU threads,
                  allocates uncompressed <code>uint8</code> RGB arrays in Host RAM, resizes on CPU, and ships gigabytes
                  per second over PCIe!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Hardware Decode</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>NVDEC ASIC</strong></span>
                        <span>Dedicated silicon H.264/HEVC/AV1 decoder on GPU</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>NVMM / CUDA IPC</strong></span>
                        <span>Zero-copy GPU buffer handle (no CPU bounce)</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>NV12 (YUV 4:2:0)</strong></span>
                        <span>Half-size chroma format emitted natively by NVDEC</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Pipelines</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>GStreamer</strong></span>
                        <span>C-level media graph (<span className="mono">rtspsrc → nvv4l2decoder</span>)</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>NVIDIA DALI</strong></span>
                        <span>Async GPU decode + fused resize/norm/NCHW cast</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Zero-Copy Binding</strong></span>
                        <span>Pass GPU pointer directly into TRT <span className="mono">enqueueV3</span></span>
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
                Notice an extra win with <strong>NVDEC</strong>: it is a completely separate silicon block on the GPU die
                from the CUDA Streaming Multiprocessors (SMs) and Tensor Cores! That means NVDEC can decode 16+ 1080p
                streams concurrently while using <strong>0% of your Tensor Core compute</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'zerocopy-pipeline-diagram',
          title: 'Naive CPU OpenCV Path vs. Zero-Copy NVDEC + DALI Path',
          subtitle: 'Stage 2 · Tracing every memory copy and CPU/GPU synchronization point',
          tag: 'Concept · Visual Diagram',
          fragments: 0,
          takeaway:
            'Moving compressed bitstreams (4 MB/s) directly into NVDEC + DALI eliminates CPU decode cores, Python GIL stalls, and 1.5 GB/s RGB PCIe traffic.',
          visual: <ZeroCopyDecodeSvg />,
          notes: (
            <>
              <p>
                Compare the two rows step by step:
              </p>
              <ul>
                <li>
                  <strong>Top Row (Naive Path):</strong> Every frame is inflated to full RGB in CPU RAM, touched by
                  Python/NumPy, copied across PCIe into GPU VRAM, and only <em>then</em> transposed from{' '}
                  <code>NHWC uint8</code> to <code>NCHW fp16</code>.
                </li>
                <li>
                  <strong>Bottom Row (Zero-Copy Path):</strong> GStreamer (<code>rtspsrc → h264parse → nvv4l2decoder</code>)
                  or <code>nvidia.dali.fn.readers.video</code> feeds compressed H.264 packets straight into NVDEC. NVDEC
                  writes decoded NV12 surfaces directly into GPU VRAM (<code>NVMM</code>). A single fused CUDA/DALI
                  kernel converts NV12 → RGB, letterboxes, normalizes, and outputs <code>NCHW FP16</code> directly at the
                  memory address bound to TensorRT!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zerocopy-bandwidth-math',
          title: 'Worked Example: 8× 1080p@30fps Bandwidth & CPU Core Budget',
          subtitle: 'Stage 3 · Quantifying raw RGB PCIe traffic vs. compressed bitstream transfer',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'Sending uncompressed 1080p RGB across 8 cameras burns 1.49 GB/s of Host RAM + PCIe bandwidth, whereas compressed H.264 streams need just 4 MB/s — a 373× data reduction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Fleet Workload: 8 Cameras × 1920×1080 @ 30 FPS (240 Frames/s)</div>
                <div className="lab-grid-2">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      CPU Decode + H2D Copy Path
                    </div>
                    <div className="kv-list">
                      <div className="kv-row"><span>1 RGB frame</span><span className="mono">1920×1080×3 = 6.22 MB</span></div>
                      <div className="kv-row"><span>240 FPS H2D traffic</span><strong className="mono" style={{ color: 'var(--danger)' }}>240 × 6.22 = 1.49 GB/s</strong></div>
                      <div className="kv-row"><span>CPU decode+resize load</span><span className="mono">~16–24 vCPUs saturated</span></div>
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      Zero-Copy NVDEC + DALI Path
                    </div>
                    <div className="kv-list">
                      <div className="kv-row"><span>1 H.264 stream (4 Mbps)</span><span className="mono">0.50 MB/s compressed</span></div>
                      <div className="kv-row"><span>8 streams PCIe traffic</span><strong className="mono" style={{ color: 'var(--ok)' }}>8 × 0.50 = 4.0 MB/s (373× less!)</strong></div>
                      <div className="kv-row"><span>CPU decode load</span><span className="mono">&lt; 1 vCPU (packet demux only)</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Jetson Orin & Edge Unified Memory Trap">
                  On Jetson Orin (LPDDR5 unified memory shared by CPU &amp; GPU), <code>cv2.imread</code> +{' '}
                  <code>.cuda()</code> doesn&apos;t even use PCIe — yet it STILL stalls the GPU because CPU-side
                  malloc/copy thrashes the shared memory controller and L2 cache! Using <strong>NVMM zero-copy EGL/CUDA
                  interop</strong> avoids CPU cache pollution completely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the hidden JPEG trap for static image servers: high-throughput image microservices using{' '}
                <code>PIL.Image.open</code> or <code>cv2.imread</code> can switch to{' '}
                <strong>NVIDIA nvJPEG (via DALI <code>fn.decoders.image(device=&quot;mixed&quot;)</code>)</strong>,
                which offloads Huffman + IDCT decoding onto GPU hardware and removes the Python GIL bottleneck!
              </p>
            </>
          ),
        },
        {
          id: 'zerocopy-seq-check',
          title: 'Zero-Copy Frame Lifecycle & Retrieval Check',
          subtitle: 'Stage 4 · Buffer ownership trace + Predict → Observe → Explain',
          tag: 'Internals · Sequence & Check',
          fragments: 1,
          takeaway:
            'In a zero-copy pipeline, pixel bytes never touch CPU user-space memory from network packet arrival through TensorRT inference.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Zero-Copy Edge Frame Lifecycle (RTSP → NVDEC → DALI/CUDA → TensorRT)"
                actors={[
                  { id: 'cam', label: 'RTSP / NIC', sublabel: 'H.264 NALUs' },
                  { id: 'nvdec', label: 'NVDEC ASIC', sublabel: 'Hardware Decode' },
                  { id: 'dali', label: 'DALI / CUDA', sublabel: 'Fused Prep' },
                  { id: 'trt', label: 'TensorRT', sublabel: 'FP16 / INT8' },
                ]}
                steps={[
                  {
                    from: 'cam',
                    to: 'nvdec',
                    label: '1. Compressed Packet DMA',
                    detail: 'GStreamer rtspsrc demuxes 4 Mbps H.264 NAL units into NVDEC bitstream ring.',
                    cost: '0.5 MB/s/cam',
                  },
                  {
                    from: 'nvdec',
                    to: 'dali',
                    label: '2. NVMM Surface Pointer (NV12)',
                    detail: 'NVDEC writes decoded YUV420 directly to VRAM and passes only a lightweight device pointer.',
                    cost: '0 CPU copies',
                  },
                  {
                    from: 'dali',
                    to: 'trt',
                    label: '3. Fused Crop + Resize + NCHW Cast',
                    detail: 'Single CUDA kernel converts NV12 → RGB, normalizes, and writes into TRT input binding address.',
                    cost: '0.4 ms/batch',
                  },
                  {
                    from: 'trt',
                    to: 'trt',
                    label: '4. Async Graph Launch (enqueueV3)',
                    detail: 'TensorRT executes fused Conv+BN+SiLU layers on Tensor Cores with zero host sync until final boxes.',
                    cost: '0.7 ms/frame',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="An edge server processes 12 RTSP 1080p cameras with a TensorRT YOLOv8-FP16 engine that takes 1.8 ms per 12-frame batch, yet total pipeline throughput is stuck at 14 FPS/camera with 95% CPU usage. Which fix unlocks full GPU speed?"
                  options={[
                    {
                      id: 'a',
                      label: 'Move H.264 decoding and RGB resize onto NVDEC + GStreamer NVMM / NVIDIA DALI so frames stay in GPU VRAM with zero CPU RGB copies',
                      detail: 'Removes CPU software decode bottleneck and 2.2 GB/s RGB H2D transfers',
                    },
                    {
                      id: 'b',
                      label: 'Quantize the TensorRT engine from FP16 to INT8 to shave 0.6 ms off inference',
                    },
                    {
                      id: 'c',
                      label: 'Increase Python OpenCV worker threads from 4 to 64 inside the same process',
                    },
                    {
                      id: 'd',
                      label: 'Convert H.264 cameras to uncompressed BMP over HTTP',
                    },
                  ]}
                  correctId="a"
                  explanation="Because TensorRT inference is only 1.8 ms while CPU usage is pinned at 95%, the pipeline is strictly decode/preprocess-bound. Quantizing TRT to INT8 saves <1 ms while leaving the CPU bottleneck untouched; NVDEC + DALI offloads decoding and resizing directly into VRAM."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This is Amdahl&apos;s Law in computer vision engineering: never spend two weeks tuning INT8 calibration
                to shave 0.5 ms off a neural network before profiling <code>nsys</code> (Nsight Systems) to verify that
                data loading and preprocessing aren&apos;t consuming 80% of wall time!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tensorrt-int8-tiny-box-sensitivity',
      number: '11.1.2',
      title: 'TensorRT INT8 PTQ Sensitivity on Tiny Boxes & Keypoints',
      depth: 'internals',
      summary:
        'How symmetric INT8 quantization maps floating-point tensors into [-127, 127], why MinMax calibration destroys small-object FPN heads and sub-pixel keypoints, and how KL-Entropy + mixed FP16 precision preserves accuracy.',
      prerequisites: ['11.1.1 TensorRT execution and FPN multi-scale detection heads'],
      terms: ['Post-Training Quantization (PTQ)', 'Symmetric Scale s', 'MinMax Calibration', 'KL-Entropy Calibration', 'Quantization-Aware Training (QAT)', 'Mixed Precision'],
      slides: [
        {
          id: 'int8-ptq-vocab',
          title: 'Why INT8 Accelerates Backbones Yet Breaks Tiny Boxes & Keypoints',
          subtitle: 'Stage 1 · Quantization benefits vs. small-object sensitivity primer',
          tag: 'Internals · Foundations',
          fragments: 1,
          takeaway:
            'INT8 cuts memory bandwidth 4× vs FP32, but squeezing continuous bounding-box coordinates and peak keypoint heatmaps into just 255 integer levels exposes severe outlier sensitivity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Spatial Precision Dilemma in INT8</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Classification models only care about which logit is largest (<code>argmax</code>) — coarse INT8
                  rounding rarely flips the winner. Object detectors and pose estimators are completely different: a{' '}
                  <strong>12×12 px distant pedestrian</strong> or a <strong>sub-pixel wrist keypoint</strong> depends on
                  tiny continuous deltas in FPN P2/P3 feature maps and regression heads!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Quantization</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Symmetric INT8</strong></span>
                        <span><MathFormula tex="q = \text{clip}(\text{round}(x / \Delta), -127, 127)" /></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Step Size <span className="mono">Δ</span></strong></span>
                        <span><MathFormula tex="\Delta = \alpha / 127" /> for clipping threshold <span className="mono">α</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>MinMax PTQ</strong></span>
                        <span>Sets <span className="mono">α = max|x|</span> observed in calibration</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Calibration</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>KL-Entropy PTQ</strong></span>
                        <span>Picks <span className="mono">α</span> minimizing <span className="mono">D_KL(P_fp32 || P_int8)</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Mixed Precision</strong></span>
                        <span>Keep sensitive FPN/Box/Kpt layers in FP16</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>QAT</strong></span>
                        <span>Fake-quantize during fine-tuning (best recovery)</span>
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
                Notice why TensorRT uses <strong>symmetric per-channel quantization</strong> for convolution weights (one{' '}
                <MathFormula tex="\Delta_c" /> per output filter, cheap and high precision) but{' '}
                <strong>per-tensor quantization</strong> for activations (one single <MathFormula tex="\Delta" /> for
                the entire feature map!). That single per-tensor activation scale is where tiny-box precision lives or
                dies.
              </p>
            </>
          ),
        },
        {
          id: 'int8-outlier-diagram',
          title: 'How One Activation Outlier Crushes Tiny-Object Resolution',
          subtitle: 'Stage 2 · Comparing MinMax dynamic-range stretching vs. KL-Entropy clipping + FP16 heads',
          tag: 'Internals · Visual Diagram',
          fragments: 0,
          takeaway:
            'A single outlier activation stretches MinMax’s step Δ across empty range, collapsing subtle tiny-box signals to zero; KL-Entropy clips the tail while FP16 protects regression heads.',
          visual: <Int8OutlierSensitivitySvg />,
          notes: (
            <>
              <p>
                Walk through Panel A vs. Panel B:
              </p>
              <ul>
                <li>
                  <strong>Panel A (MinMax PTQ):</strong> Suppose 99.9% of activations in FPN P3 lie in{' '}
                  <MathFormula tex="[-3, 3]" />, while a single bright specular headlight spikes one neuron to{' '}
                  <MathFormula tex="42.0" />. MinMax sets <MathFormula tex="\Delta = 42.0 / 127 = 0.331" />! Every subtle
                  signal difference smaller than <MathFormula tex="0.165" /> rounds identically to the same integer,
                  erasing tiny distant boxes and flattening sub-pixel keypoint Gaussian peaks.
                </li>
                <li>
                  <strong>Panel B (KL-Entropy + Mixed FP16):</strong> TensorRT&apos;s <code>IInt8EntropyCalibrator2</code>{' '}
                  collects activation histograms on 500–1,000 representative calibration frames and sweeps candidate
                  thresholds <MathFormula tex="\alpha" /> to minimize KL divergence, clipping the extreme outlier tail at{' '}
                  <MathFormula tex="\alpha = 6.0" /> (<MathFormula tex="\Delta = 0.047" /> — <strong>7× finer</strong>!).
                  Even better, keeping the final box-regression and keypoint-heatmap layers in <strong>FP16</strong>{' '}
                  costs &lt;5% latency while preserving exact sub-pixel coordinates!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'int8-worked-example',
          title: 'Worked Example: Quantizing a Sub-Pixel Box Offset Under MinMax vs. KL',
          subtitle: 'Stage 3 · Exact quantization error on a 10×10 px object bounding box offset',
          tag: 'Internals · Worked Example',
          fragments: 1,
          takeaway:
            'Under MinMax (Δ=0.331), two distinct box offsets 0.08 and 0.22 collapse or jump by 2+ pixels on a stride-8 FPN map; under KL (Δ=0.047), error stays under 0.2 pixels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given Stride-8 FPN P3 Regression Predictions (Tiny 10×10 px Box)</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  True FP32 center offsets: <span className="mono">dx₁ = 0.08</span> (0.64 px),{' '}
                  <span className="mono">dx₂ = 0.22</span> (1.76 px). Feature tensor has one outlier at{' '}
                  <span className="mono">42.0</span>.
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    MinMax PTQ (α = 42.0 → Δ = 0.331)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row"><span><span className="mono">dx₁ = 0.08 / 0.331</span></span><span className="mono">round(0.24) = 0 → 0.000</span></div>
                    <div className="kv-row"><span><span className="mono">dx₂ = 0.22 / 0.331</span></span><span className="mono">round(0.66) = 1 → 0.331</span></div>
                    <div className="kv-row"><span>Pixel error (×8 stride)</span><strong className="mono" style={{ color: 'var(--danger)' }}>0.89 px jump (~9% of box!)</strong></div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    KL-Entropy PTQ (α = 6.0 → Δ = 0.047)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row"><span><span className="mono">dx₁ = 0.08 / 0.047</span></span><span className="mono">round(1.70) = 2 → 0.094</span></div>
                    <div className="kv-row"><span><span className="mono">dx₂ = 0.22 / 0.047</span></span><span className="mono">round(4.68) = 5 → 0.235</span></div>
                    <div className="kv-row"><span>Pixel error (×8 stride)</span><strong className="mono" style={{ color: 'var(--ok)' }}>0.12 px max (negligible!)</strong></div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Silent Calibration Dataset Bias">
                  Never calibrate INT8 using 50 random daytime highway images if your detector also runs at night or in
                  warehouses! Missing night headlight glare or dark-room histograms causes KL calibration to pick the
                  wrong clipping threshold <MathFormula tex="\alpha" /> — sample your calibration cache across all
                  lighting, weather, and crowd densities.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why a 1-pixel error matters catastrophically for tiny objects: on a <MathFormula tex="10\times 10" />{' '}
                pixel pedestrian, shifting two edges by <MathFormula tex="1\text{ px}" /> drops Intersection-over-Union
                (IoU) below the <span className="mono">0.50</span> detection threshold — turning a true positive into a
                complete miss! That is why TensorRT deployments for detection and pose almost always keep{' '}
                <code>--precisionConstraints=obey</code> with the final <code>Conv/DFL/Softmax/Sigmoid</code> head nodes
                pinned to FP16.
              </p>
            </>
          ),
        },
        {
          id: 'int8-derivation-check',
          title: 'Quantization Error Trade-Off Derivation & Retrieval Check',
          subtitle: 'Stage 4 · Clipping vs. rounding error + Predict → Observe → Explain',
          tag: 'Formal Theory · Derivation & Check',
          fragments: 1,
          takeaway:
            'Choosing clipping threshold α trades quadratic rounding MSE (Δ²/12) inside [-α, α] against tail clipping MSE outside [-α, α]; layer-wise sensitivity profiling catches fragile heads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Uniform Symmetric Quantization Noise Decomposition"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Quantize-Dequantize Operator',
                    tex: String.raw`\hat{x} = \Delta \cdot \text{clip}\!\left(\left\lfloor \frac{x}{\Delta} \right\rceil, -127, 127\right), \qquad \Delta = \frac{\alpha}{127}`,
                    note: 'α is the chosen clipping threshold; Δ is the width of one integer bin.',
                  },
                  {
                    label: 'In-Range Rounding Variance (|x| ≤ α)',
                    tex: String.raw`\mathbb{E}\big[(\hat{x} - x)^2 \,\big|\, |x|\le \alpha\big] \approx \frac{\Delta^2}{12} = \frac{\alpha^2}{12 \cdot 127^2}`,
                    note: 'Doubling α quadruples (4×) rounding MSE across 99.9% of normal activations!',
                  },
                  {
                    label: 'Total Error = Rounding Noise + Tail Clipping Error',
                    tex: String.raw`\text{MSE}(\alpha) \approx \frac{\alpha^2}{12 \cdot 127^2} \int_{-\alpha}^{\alpha} p(x)\,dx + \int_{|x|>\alpha} (|x| - \alpha)^2 p(x)\,dx`,
                    note: 'MinMax sets tail error = 0 at huge rounding cost; KL-Entropy & Percentile balance both terms.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="After converting a YOLOv8 / Pose detector to TensorRT INT8 with MinMax calibration, overall COCO mAP drops only 0.9%, yet tiny-object (<16px) mAP collapses by 11% and wrist keypoints jitter noticeably. What is the best production remediation?"
                  options={[
                    {
                      id: 'a',
                      label: 'Switch from TensorRT back to PyTorch FP32 in Python',
                    },
                    {
                      id: 'b',
                      label: 'Switch to KL-Entropy (or Percentile) calibration on a diverse multi-weather cache, and pin sensitive FPN P2/P3 + box-regression/keypoint heads to FP16 (or run QAT)',
                      detail: 'Preserves backbone INT8 speedup while restoring sub-pixel spatial precision where Δ matters most',
                    },
                    {
                      id: 'c',
                      label: 'Increase NMS IoU threshold from 0.45 to 0.95',
                    },
                    {
                      id: 'd',
                      label: 'Duplicate the calibration dataset 10× with identical daytime frames',
                    },
                  ]}
                  correctId="b"
                  explanation="MinMax stretches activation scale Δ across extreme outliers, destroying fine regression/heatmap precision. Switching to KL-Entropy calibration + pinning the final detection/keypoint heads to FP16 (using TensorRT Polygraphy layer sensitivity analysis) recovers tiny-object mAP within ~0.2% of FP32 while keeping ~90% of INT8 speedup."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Tooling tip: NVIDIA <strong>Polygraphy</strong> (`polygraphy debug precision`) automates binary-search
                sensitivity profiling over your TensorRT ONNX graph, telling you the exact 2 or 3 layers that need FP16
                fallback to restore full FP32 mAP!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
