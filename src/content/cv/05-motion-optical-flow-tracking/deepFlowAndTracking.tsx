import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { OpticalFlowByteTrackLab } from './labs/OpticalFlowByteTrackLab';

const RAFT_PSEUDOCODE = `def raft_forward(img1, img2, iters=12):
    # 1. Feature & Context Encoders (stride 8 -> H/8 x W/8 x 256)
    fmap1, fmap2 = fnet(img1), fnet(img2)
    net, inp = torch.split(cnet(img1), [128, 128], dim=1)

    # 2. All-Pairs 4D Correlation Volume: (B, H8, W8, H8, W8)
    corr_full = torch.einsum("bchw,bcij->bhwij", fmap1, fmap2) / sqrt(256)
    corr_pyr = build_4d_avg_pool_pyramid(corr_full, levels=4) # pool last 2 dims

    # 3. Initialize zero flow at 1/8 resolution
    flow = torch.zeros(B, 2, H8, W8)
    for _ in range(iters):
        coords = base_grid + flow
        corr_feat = lookup_pyramid(corr_pyr, coords, radius=4) # 4*(9x9) = 324 ch
        net = conv_gru(net, torch.cat([corr_feat, flow, inp], dim=1))
        delta_flow = flow_head(net)
        flow = flow + delta_flow # residual update (no pyramid warping!)
    return convex_upsample_8x(flow, mask_head(net))`;

function RaftArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="RAFT optical flow architecture with 4D all-pairs correlation pyramid and ConvGRU iterative refinement"
    >
      <defs>
        <marker id="raftArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="229" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        RAFT Architecture (Teed &amp; Deng, ECCV 2020): All-Pairs 4D Correlation + Recurrent GRU Updates
      </text>

      {/* Encoders */}
      <rect x="24" y="50" width="146" height="72" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="97" y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">Feature Encoder</text>
      <text x="97" y="89" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">I₁, I₂ → F₁, F₂</text>
      <text x="97" y="106" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">H/8 × W/8 × 256</text>

      <rect x="24" y="138" width="146" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="97" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Context Encoder</text>
      <text x="97" y="177" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">I₁ only → (h₀, ctx)</text>
      <text x="97" y="194" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Injects semantic edges</text>

      <line x1="172" y1="86" x2="212" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#raftArr)" />

      {/* 4D Correlation Volume */}
      <rect x="216" y="46" width="202" height="110" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="317" y="67" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">4D Correlation Pyramid</text>
      <text x="317" y="85" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">C(i,j,k,l) = ⟨F₁[i,j], F₂[k,l]⟩</text>
      <text x="317" y="103" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">Pool last 2 dims: ÷1, ÷2, ÷4, ÷8</text>
      <text x="317" y="121" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">Never blurs F₁ or drops tiny</text>
      <text x="317" y="135" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">fast objects at coarse scales!</text>

      <line x1="420" y1="100" x2="462" y2="100" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#raftArr)" />
      <line x1="172" y1="174" x2="462" y2="148" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#raftArr)" />

      {/* ConvGRU Loop */}
      <rect x="466" y="48" width="180" height="162" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="556" y="69" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">ConvGRU Refiner (×K)</text>
      <text x="556" y="88" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">1. Lookup 9×9×4 patch</text>
      <text x="556" y="104" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">   at coords = x + f_k</text>
      <text x="556" y="124" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">2. h_{'{k+1}'} = GRU(h_k, ...)</text>
      <text x="556" y="144" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">3. f_{'{k+1}'} = f_k + Δf</text>
      <rect x="486" y="160" width="140" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="556" y="176" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Shared weights across</text>
      <text x="556" y="189" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">all K = 12..32 steps</text>

      <line x1="648" y1="126" x2="674" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#raftArr)" />

      {/* Upsample */}
      <rect x="678" y="76" width="98" height="100" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="727" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Convex 8×</text>
      <text x="727" y="117" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Upsampler</text>
      <text x="727" y="138" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">3×3 weighted</text>
      <text x="727" y="152" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">mask → sharp</text>
      <text x="727" y="166" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">H × W flow</text>
    </svg>
  );
}

function SortVsByteTrackSvg() {
  return (
    <svg
      viewBox="0 0 800 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of SORT discarding low-confidence occluded detections versus ByteTrack two-stage association"
    >
      <defs>
        <marker id="btArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="784" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="29" fontSize="10.5" fontWeight="700" fill="var(--text)">
        SORT vs. ByteTrack: Why Discarding Low-Confidence Boxes Causes ID Switches
      </text>

      {/* Top: SORT */}
      <rect x="24" y="44" width="752" height="80" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="64" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        SORT / DeepSORT (Single Threshold τ_high = 0.50)
      </text>
      <rect x="38" y="74" width="166" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="121" y="91" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">Det A (0.91) ✓</text>
      <text x="121" y="104" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">Det B (0.28) ✗ DROPPED</text>

      <line x1="208" y1="93" x2="254" y2="93" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#btArr)" />

      <rect x="258" y="74" width="232" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="374" y="91" textAnchor="middle" fontSize="8.1" fill="var(--text)">Hungarian Match (IoU / ReID)</text>
      <text x="374" y="104" textAnchor="middle" fontSize="7.8" fill="var(--danger)">Track #2 has no match → Coasting</text>

      <line x1="494" y1="93" x2="540" y2="93" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#btArr)" />

      <rect x="544" y="74" width="218" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="653" y="91" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">Track #2 Deleted / New ID #9!</text>
      <text x="653" y="104" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Occlusion breaks trajectory continuity</text>

      {/* Bottom: ByteTrack */}
      <rect x="24" y="136" width="752" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="156" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        ByteTrack (Zhang et al., ECCV 2022) · Two-Stage BYTE Association
      </text>
      <rect x="38" y="166" width="166" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="121" y="183" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">D_high ≥ 0.50: Det A</text>
      <text x="121" y="198" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--warn)">D_low [0.1..0.5): Det B</text>

      <line x1="208" y1="187" x2="246" y2="187" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#btArr)" />

      <rect x="250" y="166" width="176" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="338" y="183" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">Stage 1: Match D_high</text>
      <text x="338" y="198" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Track #1 → Det A (IoU+ReID)</text>

      <line x1="430" y1="187" x2="466" y2="187" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#btArr)" />

      <rect x="470" y="166" width="292" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="616" y="183" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--teal)">Stage 2: Rescue Unmatched Tracks via D_low</text>
      <text x="616" y="198" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Track #2 → Det B (IoU=0.76) · FP sign (IoU=0) ignored!</text>
    </svg>
  );
}

export const deepFlowAndTrackingTopic: Topic = {
  id: 'deep-flow-and-tracking',
  number: '5.2',
  title: 'RAFT 4D Correlation, Multi-Object Tracking & CoTracker',
  summary:
    'Deep optical flow via RAFT all-pairs 4D correlation volumes, Kalman + Hungarian multi-object tracking (SORT & ByteTrack), and dense video point tracking with CoTracker.',
  status: 'ready',
  sections: [
    {
      id: 'raft-4d-correlation',
      number: '5.2.1',
      title: 'RAFT Iterative 4D Correlation Volumes',
      depth: 'sota',
      summary:
        'Why RAFT replaced coarse-to-fine CNN warping with a full-resolution all-pairs 4D correlation pyramid and recurrent ConvGRU residual updates.',
      prerequisites: ['Section 5.1.2 (Coarse-to-Fine Pyramids)', '2D CNN feature maps and dot-product similarity'],
      terms: ['RAFT', '4D Correlation Volume', 'ConvGRU', 'Convex Upsampling', 'On-Demand Correlation'],
      slides: [
        {
          id: 'raft-motivation-vocab',
          title: 'Breaking the Coarse-to-Fine Bottleneck: RAFT Vocabulary Primer',
          subtitle: 'Stage 1 · How all-pairs matching at 1/8 scale avoids missing small fast objects',
          tag: 'SOTA · Section 5.2.1',
          fragments: 1,
          takeaway:
            'RAFT preserves full 1/8 spatial resolution in the source frame while multi-scale pooling only the target coordinates of a 4D all-pairs dot-product volume.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.87rem' }}>
                  <strong>Core Idea (Teed &amp; Deng, 2020):</strong> Instead of downsampling <em>both</em> frames and
                  losing small objects, keep Frame 1 at <MathFormula tex="1/8" /> resolution, match every pixel in Frame
                  1 against <em>every</em> pixel in Frame 2 once, and iteratively read local patches out of that lookup
                  table!
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Feature vs. Context Encoders</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Feature Encoder</strong> (shared weights on <MathFormula tex="I_1, I_2" />) outputs{' '}
                    <MathFormula tex="F_1, F_2 \in \mathbb{R}^{H/8 \times W/8 \times 256}" /> for appearance matching.
                    <br />
                    <strong>Context Encoder</strong> runs on <MathFormula tex="I_1" /> only so the recurrent updater knows
                    where object edges and boundaries sit.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">4D All-Pairs Correlation Volume</div>
                  <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    For every pair of <MathFormula tex="1/8" />-res coordinates <MathFormula tex="(i,j)" /> in{' '}
                    <MathFormula tex="I_1" /> and <MathFormula tex="(k,l)" /> in <MathFormula tex="I_2" />:
                  </p>
                  <MathFormula tex="C_{ijkl} = \frac{1}{\sqrt{D}} \sum_c F_1[i,j,c]\,F_2[k,l,c]" display />
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Multi-Scale Target Pooling (Pyramid)</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Average-pool <em>only</em> the <MathFormula tex="(k,l)" /> axes by factors{' '}
                      <MathFormula tex="1, 2, 4, 8" />. Because <MathFormula tex="(i,j)" /> stays at{' '}
                      <MathFormula tex="1/8" /> resolution, a tiny <MathFormula tex="8\times 8\text{ px}" /> object is
                      never blurred out of Frame 1!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">ConvGRU Fixed-Point Iteration</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Starting from <MathFormula tex="\mathbf{f}_0 = 0" />, one weight-tied <strong>ConvGRU</strong>{' '}
                      looks up correlation scores around <MathFormula tex="\mathbf{x} + \mathbf{f}_k" /> and outputs a
                      residual <MathFormula tex="\Delta\mathbf{f}" />, unrolled for <MathFormula tex="K=12\text{–}32" />{' '}
                      steps.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle genius of RAFT compared to PWC-Net or FlowNet2. Earlier deep flow networks warped
                feature maps at each coarse pyramid level: if a small fast object disappeared at <MathFormula tex="1/32" />{' '}
                scale, fine layers could never recover it.
              </p>
              <p>
                In RAFT, Frame 1 coordinates <MathFormula tex="(i,j)" /> remain pinned at crisp{' '}
                <MathFormula tex="1/8" /> resolution across all four pyramid levels of the correlation volume. Level 4
                pools the <em>destination</em> grid <MathFormula tex="(k,l)" /> by <MathFormula tex="8\times" />, so a
                small <MathFormula tex="9\times 9" /> lookup window at Level 4 spans <MathFormula tex="\pm 256\text{ px}" />{' '}
                in the original image—finding tiny fast objects anywhere in the frame!
              </p>
            </>
          ),
          terms: ['RAFT', '4D Correlation Volume', 'ConvGRU'],
        },
        {
          id: 'raft-architecture-diagram',
          title: 'RAFT Dataflow & Convex Upsampling Architecture',
          subtitle: 'Stage 2 · Guided walkthrough from dual encoders through the recurrent correlation lookup loop',
          tag: 'SOTA · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Decoupling heavy all-pairs feature matching (done once) from lightweight recurrent ConvGRU lookups makes 12–32 refinement iterations fast and well-regularized.',
          visual: <RaftArchitectureSvg />,
          notes: (
            <>
              <p>
                Walk through the pipeline left to right. First, the <strong>Feature Encoder</strong> extracts 256-dim
                descriptors for both images once, and their <MathFormula tex="O((HW/64)^2)" /> inner product populates the
                4D correlation pyramid. Simultaneously, the <strong>Context Encoder</strong> extracts semantic boundaries
                from <MathFormula tex="I_1" /> alone so the updater knows which pixels belong to the same rigid object.
              </p>
              <p>
                Inside the blue <strong>ConvGRU loop</strong>, each iteration shifts the lookup coordinates to{' '}
                <MathFormula tex="\mathbf{x} + \mathbf{f}_k" />, fetches four <MathFormula tex="9\times 9" /> correlation
                slices (radius <MathFormula tex="r=4" /> across the 4 pyramid scales = <MathFormula tex="324" />{' '}
                channels), and predicts <MathFormula tex="\Delta\mathbf{f}" />. Finally, instead of blurry bilinear{' '}
                <MathFormula tex="8\times" /> upsampling, a <strong>convex upsampler</strong> predicts a learned{' '}
                <MathFormula tex="3\times 3" /> softmax combination over coarse neighbors for every high-res pixel,
                keeping car and pedestrian edges razor-sharp.
              </p>
            </>
          ),
          terms: ['Convex Upsampling'],
        },
        {
          id: 'raft-tiny-grid-worked',
          title: 'Worked Example: 4×4 Feature Correlation Lookup & Memory Scaling',
          subtitle: 'Stage 3 · Computing an exact correlation slice and diagnosing the 4K VRAM cliff',
          tag: 'Internals · Section 5.2.1',
          fragments: 2,
          takeaway:
            'Computing all-pairs correlation scales quadratically in pixel count O((HW/64)²), exploding VRAM at 1080p/4K unless replaced by on-demand local lookup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny 1D Feature Line Example (W/8 = 4 Cells, D = 2 Channels)</div>
                <p style={{ fontSize: '0.83rem', margin: '0 0 0.5rem', color: 'var(--text-secondary)' }}>
                  Suppose <MathFormula tex="F_1" /> has feature <MathFormula tex="[1, 0]" /> at cell{' '}
                  <MathFormula tex="i=1" />, and <MathFormula tex="F_2" /> has vectors{' '}
                  <MathFormula tex="\{[0,1], [0.2, 0.9], [0.95, 0.1], [0.1, -0.5]\}" /> at cells{' '}
                  <MathFormula tex="k = 0, 1, 2, 3" />.
                </p>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Dot products C[i=1, k=0..3] / √2</span>
                    <strong className="mono">[0.00, 0.14, 0.67, 0.07]</strong>
                  </div>
                  <div className="kv-row">
                    <span>At iter 0 (flow f₀ = 0, lookup around k=1)</span>
                    <strong className="mono">Sees peak to the right (k=2: 0.67) → Δf = +1.0</strong>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why the 4D Volume Hits a VRAM Wall at High Resolution</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>KITTI / Sintel (384 × 768 → 48 × 96 = 4,608 tokens)</span>
                      <strong className="mono">4,608² × 2 B (FP16) = 42.5 MB</strong>
                    </div>
                    <div className="kv-row">
                      <span>1080p HD (1088 × 1920 → 136 × 240 = 32,640 tokens)</span>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>32,640² × 2 B = 2.13 GB (1 frame!)</strong>
                    </div>
                    <div className="kv-row">
                      <span>4K UHD (2160 × 3840 → 270 × 480 = 129,600 tokens)</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>129,600² × 2 B = 33.6 GB → OOM!</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Production Optimization: On-Demand Correlation & FlowFormer/SEA-RAFT">
                  To run RAFT at 1080p/4K without OOM, production engines either (1) compute dot products{' '}
                  <strong>on demand</strong> only inside the <MathFormula tex="9\times 9" /> lookup window at each
                  iteration (reducing memory from <MathFormula tex="O((HW)^2)" /> to <MathFormula tex="O(HW \cdot 81)" />
                  ), or (2) use alternate 1D separable correlation (<code>RAFT-A</code> / <code>Flow1D</code>) or{' '}
                  <code>SEA-RAFT</code> (Wang et al., ECCV 2024) which initializes flow directly from a regressed prior
                  so fewer ConvGRU iterations are needed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize that scaling law: doubling image height and width (<MathFormula tex="2\times" /> each) increases
                token count by <MathFormula tex="4\times" /> and the 4D correlation volume by{' '}
                <MathFormula tex="4^2 = 16\times" />! That is why an architecture that feels lightweight on{' '}
                <MathFormula tex="384\times 768" /> research benchmarks crashes immediately with CUDA OOM when deployed on
                4K cinema or drone streams unless you switch to on-demand correlation sampling.
              </p>
            </>
          ),
          terms: ['On-Demand Correlation'],
        },
        {
          id: 'raft-code-walkthrough',
          title: 'PyTorch Walkthrough: RAFT Correlation Pyramid & ConvGRU Update',
          subtitle: 'Stage 4 · Tracing exact tensor shapes and residual supervision in code',
          tag: 'Internals · Section 5.2.1',
          fragments: 0,
          takeaway:
            'RAFT supervises every intermediate prediction f_k with exponentially growing weights γ^{K-k} so early steps jump coarsely and late steps polish sub-pixel edges.',
          visual: (
            <CodeWalkthrough
              title="RAFT Forward Pass & Correlation Lookup"
              filename="raft_flow.py"
              language="python"
              code={RAFT_PSEUDOCODE}
              steps={[
                {
                  title: 'Dual Encoders at Stride 8',
                  lines: [2, 3, 4],
                  tag: 'Features',
                  explanation:
                    'fnet produces matching descriptors for both frames at 1/8 resolution; cnet splits into initial GRU hidden state net (128 ch) and static context injection inp (128 ch).',
                },
                {
                  title: 'All-Pairs 4D Inner Product & Target Pooling',
                  lines: [6, 7, 8],
                  tag: 'O(N²) Volume',
                  explanation:
                    'einsum contracts channel dimension C=256 across every (h,w) in frame 1 and (i,j) in frame 2. Average pooling only the (i,j) axes builds 4 scales without blurring frame 1.',
                },
                {
                  title: 'Recurrent Lookup & Residual Flow Update',
                  lines: [10, 11, 12, 13, 14, 15, 16],
                  tag: 'ConvGRU',
                  explanation:
                    'Because flow is updated purely as flow += delta_flow while always sampling the precomputed correlation pyramid, RAFT avoids repeated feature warping artifacts.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              During training, RAFT applies an exponentially weighted L1 loss across <em>all</em>{' '}
              <MathFormula tex="K" /> iterations:{' '}
              <MathFormula tex="\mathcal{L} = \sum_{k=1}^K \gamma^{K-k}\|\mathbf{f}_{\text{gt}} - \mathbf{f}_k\|_1" />{' '}
              with <MathFormula tex="\gamma = 0.8" />. Because later steps carry higher weight while early steps still get
              gradient, the ConvGRU learns a stable contraction mapping—even allowing you to run fewer iterations at
              inference for lower latency!
            </p>
          ),
          references: [
            {
              label: 'RAFT: Recurrent All-Pairs Field Transforms for Optical Flow',
              authors: 'Teed & Deng',
              venue: 'ECCV (Best Paper)',
              year: 2020,
            },
          ],
        },
        {
          id: 'raft-check',
          title: 'Retrieval Check: RAFT Complexity & Pyramid Design',
          subtitle: 'Verify why RAFT keeps Frame 1 unpooled and where memory scales',
          tag: 'Check · Section 5.2.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You deploy RAFT trained on 512×512 images directly onto 1024×2048 security camera frames without changing the 4D correlation materialization."
              prompt="By what factor does the materialized 4D correlation volume memory grow compared to 512×512?"
              options={[
                { id: 'a', label: '8× larger (linear in total pixel count)', detail: 'True for 2D feature maps, not all-pairs volumes' },
                { id: 'b', label: '64× larger (quadratic in total pixel count: 8² = 64)', detail: 'Tokens grow 2×4 = 8×; 4D volume grows 8² = 64×' },
                { id: 'c', label: '4× larger (only height/width ratio matters)', detail: 'Underestimates both dimensions scaling' },
                { id: 'd', label: 'Unchanged because ConvGRU weights are resolution-invariant', detail: 'ConvGRU weights are constant, but activations/4D tensor scale quadratically' },
              ]}
              correctId="b"
              explanation="Going from 512×512 to 1024×2048 increases height 2× and width 4×, so total pixels (and 1/8-res tokens N = HW/64) increase by 2 × 4 = 8×. Because the 4D correlation volume stores N × N all-pairs dot products, its memory scales as 8² = 64×!"
            />
          ),
          notes: (
            <p>
              Always distinguish weight-count invariance (CNNs/GRUs work at any resolution) from activation/volume memory
              scaling (<MathFormula tex="O(N^2)" /> for all-pairs correlation).
            </p>
          ),
        },
      ],
    },
    {
      id: 'mot-sort-bytetrack-cotracker',
      number: '5.2.2',
      title: 'Multi-Object Tracking (SORT / ByteTrack) & Dense Point Tracking (CoTracker)',
      depth: 'mechanism',
      summary:
        'Tracking-by-detection with Kalman filtering + Hungarian assignment, why ByteTrack rescues occluded objects via low-confidence detections, CoTracker joint space-time attention, and an interactive lab.',
      prerequisites: ['Section 5.1 (Motion estimation)', 'Bounding boxes & Intersection over Union (IoU)'],
      terms: ['SORT', 'ByteTrack', 'Kalman Filter', 'Hungarian Algorithm', 'ID Switch', 'CoTracker'],
      slides: [
        {
          id: 'mot-vocab-primer',
          title: 'Multi-Object Tracking & Dense Point Tracking: Vocabulary Primer',
          subtitle: 'Stage 1 · Turning per-frame bounding boxes into persistent object trajectories',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 1,
          takeaway:
            'Tracking-by-detection links independent frame detections across time using a motion predictor (Kalman filter) and a bipartite matcher (Hungarian algorithm).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.87rem' }}>
                  <strong>Core Problem:</strong> An object detector tells you <em>“there are 3 people in Frame 10 and 3
                  people in Frame 11”</em>—it does <strong>not</strong> tell you which box in Frame 11 is Person #1!
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Kalman Filter Motion State (SORT)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Models each tracklet with an 8D constant-velocity state:{' '}
                    <MathFormula tex="\mathbf{x} = [c_x, c_y, s, r, \dot{c}_x, \dot{c}_y, \dot{s}, \dot{r}]^T" />{' '}
                    (center, scale area <MathFormula tex="s" />, aspect ratio <MathFormula tex="r" />, and their
                    velocities). Predicts where each box should land in frame <MathFormula tex="t+1" />.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Hungarian Bipartite Matching</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Builds an <MathFormula tex="N_{\text{tracks}} \times M_{\text{dets}}" /> cost matrix using{' '}
                    <MathFormula tex="1 - \text{IoU}" /> (plus optional ReID appearance cosine distance), rejects pairs
                    below <MathFormula tex="\text{IoU}_{\min}" />, and finds the optimal 1-to-1 assignment in{' '}
                    <MathFormula tex="O(N^3)" />.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      ByteTrack &amp; ID Switches (IDF1 / HOTA)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      An <strong>ID switch</strong> happens when a tracklet drops or swaps identities during occlusion.{' '}
                      <strong>ByteTrack</strong> runs Hungarian matching in <em>two</em> stages: high-score boxes first,
                      then low-score boxes to rescue occluded tracklets!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      CoTracker (Dense Long-Term Point Tracking)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of boxes, <strong>CoTracker</strong> (Karaev et al., 2024) tracks a grid of 2D surface
                      points across 100+ frames—even through complete occlusion—by sharing motion context across nearby
                      points!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of modern tracking at two complementary granularities: <strong>object-level MOT</strong> (bounding
                boxes with persistent IDs like SORT/ByteTrack for traffic, retail, sports analytics) and{' '}
                <strong>point-level dense tracking</strong> (CoTracker/TAPIR for robotics manipulation, 4D reconstruction,
                and video editing).
              </p>
              <p>
                Why did <strong>SORT</strong> (Bewley et al., 2016) stay relevant for a decade? Because combining a
                simple linear Kalman filter with the Hungarian algorithm runs in{' '}
                <MathFormula tex="< 0.5\text{ ms}" /> per frame on CPU—leaving 99% of the GPU budget for the detector!
              </p>
            </>
          ),
          terms: ['SORT', 'Kalman Filter', 'Hungarian Algorithm', 'ID Switch'],
        },
        {
          id: 'mot-sort-vs-bytetrack-diagram',
          title: 'SORT vs. ByteTrack Two-Stage Association Diagram',
          subtitle: 'Stage 2 · How rescuing low-confidence boxes eliminates occlusion ID switches without adding false positives',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Low-confidence detections (0.1–0.5) are dangerous when used to spawn new tracks, but safe and vital when matched strictly to existing Kalman-predicted tracklets.',
          visual: <SortVsByteTrackSvg />,
          notes: (
            <>
              <p>
                Follow the top row (<strong>SORT / DeepSORT</strong>). A pedestrian walks partly behind a streetlamp, so
                the detector’s confidence drops from <MathFormula tex="0.91" /> to <MathFormula tex="0.28" />. Because
                standard detectors filter at <MathFormula tex="\tau_{\text{high}} = 0.50" />, Detection B is thrown away
                before the tracker ever sees it. Track #2 gets no match, times out, and spawns a brand-new ID #9 when
                the pedestrian exits the shadow.
              </p>
              <p>
                Now look at the bottom row (<strong>ByteTrack</strong>, Zhang et al., 2022). Every box above{' '}
                <MathFormula tex="0.10" /> is kept and partitioned into <MathFormula tex="\mathcal{D}_{\text{high}}" />{' '}
                and <MathFormula tex="\mathcal{D}_{\text{low}}" />. In <strong>Stage 1</strong>, confident detections
                claim clear tracks. In <strong>Stage 2</strong>, only <em>unmatched existing tracklets</em> can match{' '}
                <MathFormula tex="\mathcal{D}_{\text{low}}" /> by spatial IoU. Notice why the background false positive
                (a street sign at score 0.19) does <em>not</em> pollute tracking: it has zero IoU with Track #2’s Kalman
                box, and ByteTrack <strong>never initializes new tracks</strong> from{' '}
                <MathFormula tex="\mathcal{D}_{\text{low}}" />!
              </p>
            </>
          ),
          terms: ['ByteTrack'],
        },
        {
          id: 'mot-cost-matrix-worked',
          title: 'Worked Example: Stage 1 & Stage 2 Hungarian Cost Matrix',
          subtitle: 'Stage 3 · Exact IoU cost matrix arithmetic rescuing an occluded walker at score 0.28',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 1,
          takeaway:
            'Gating invalid IoU pairs (< 0.30) to +∞ forces Hungarian matching to respect physical overlap while Stage 2 recovers occluded targets cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Kalman Predictions vs. Frame Detections (Cost = 1 − IoU, Gate IoU ≥ 0.30)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Tracklet \ Detection</th>
                      <th>D₁ (score 0.91 · High)</th>
                      <th>D₂ (score 0.28 · Low)</th>
                      <th>D₃ (score 0.19 · Low FP)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">Track #1 (Runner)</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        IoU = 0.84 → Cost 0.16
                      </td>
                      <td className="mono">IoU = 0.00 → ∞ (gated)</td>
                      <td className="mono">IoU = 0.00 → ∞ (gated)</td>
                    </tr>
                    <tr>
                      <td className="mono">Track #2 (Walker)</td>
                      <td className="mono">IoU = 0.05 → ∞ (gated)</td>
                      <td className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>
                        IoU = 0.76 → Cost 0.24
                      </td>
                      <td className="mono">IoU = 0.00 → ∞ (gated)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Stage 1 (Tracks vs. D_high = {'{D₁}'})</div>
                    <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • Track #1 matches <strong>D₁</strong> (cost 0.16 &lt; 0.70).
                      <br />
                      • Track #2 remains unmatched because its true box D₂ scored 0.28 &lt; 0.50.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Stage 2 (Unmatched {'{Track #2}'} vs. D_low = {'{D₂, D₃}'})</div>
                    <p style={{ fontSize: '0.83rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • Track #2 matches <strong>D₂</strong> (cost 0.24). Track continuity preserved!
                      <br />
                      • Unmatched low-score D₃ (street sign) is discarded without spawning a ghost track.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In real benchmarks (MOT17 / DanceTrack), simply adding Stage 2 low-confidence association boosts IDF1 and
              HOTA significantly with virtually zero extra compute—because the detector already computed those boxes
              before NMS thresholding!
            </p>
          ),
        },
        {
          id: 'cotracker-and-production-triage',
          title: 'CoTracker Joint Point Tracking & Staff Production MOT Triage',
          subtitle: 'Stage 4 · Factorized space-time attention across occluded points + camera motion pitfalls',
          tag: 'SOTA · Section 5.2.2',
          fragments: 0,
          takeaway:
            'CoTracker prevents occluded points from drifting by letting support points exchange rigid motion via space-time transformer attention; production MOT fails without Camera Motion Compensation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="research" title="CoTracker & CoTracker3 (Karaev et al., 2024): Why Joint Point Tracking Beats Independent Tracking">
                Earlier point trackers (<code>PIPs</code>, <code>TAP-Net</code>) tracked each query pixel independently:
                when your hand passes behind a mug, the occluded point has zero local correlation and drifts randomly.{' '}
                <strong>CoTracker</strong> feeds query points <em>plus</em> a regular support grid into a transformer with
                alternating <strong>Time Attention</strong> (along each point’s trajectory) and{' '}
                <strong>Group/Space Attention</strong> (across points at the same frame) plus{' '}
                <strong>virtual proxy tracks</strong>. Even when 40% of a car is occluded, visible roof points pull the
                hidden door points smoothly along the shared rigid trajectory!
              </Callout>

              <Callout kind="production" title="Staff Production Triage: Camera Panning & ReID Drift">
                <ul>
                  <li>
                    <strong>Moving-Camera ID Switches (BoT-SORT / StrongSORT):</strong> A constant-velocity Kalman filter
                    in pixel coordinates fails completely when a handheld/drone camera pans rapidly—every static person
                    suddenly jumps 40 px sideways, breaking IoU gating. Fix: run fast sparse LK + RANSAC affine/homography{' '}
                    <strong>Camera Motion Compensation (CMC)</strong> to warp old track boxes into the new frame before
                    computing IoU.
                  </li>
                  <li>
                    <strong>ReID Appearance Poisoning:</strong> Updating a tracklet’s ReID embedding EMA while the target
                    is occluded by another person contaminates the appearance vector with the occluder’s jacket! Only
                    update EMA embeddings from high-confidence, unoccluded matches (NSA-Kalman / OC-SORT).
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Keep this diagnostic checklist handy when debugging production video analytics: if IDs break during camera
              jerks, add CMC; if IDs drop behind glass/poles, tune ByteTrack’s <MathFormula tex="\tau_{\text{low}}" />;
              if IDs swap after two people cross paths (e.g., sports or dance), add appearance ReID + OC-SORT
              observation-centric momentum rather than relying on pure IoU.
            </p>
          ),
          terms: ['CoTracker'],
          references: [
            {
              label: 'ByteTrack: Multi-Object Tracking by Associating Every Detection Box',
              authors: 'Zhang et al.',
              venue: 'ECCV',
              year: 2022,
            },
            {
              label: 'CoTracker: It is Better to Track Together',
              authors: 'Karaev et al.',
              venue: 'ECCV',
              year: 2024,
            },
          ],
        },
        {
          id: 'mot-check',
          title: 'Retrieval Check: ByteTrack & CoTracker Failure Modes',
          subtitle: 'Diagnose why ByteTrack avoids ghost tracks and why CoTracker uses group attention',
          tag: 'Check · Section 5.2.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You deploy ByteTrack on a busy sidewalk camera. A real pedestrian partially behind a pillar drops to detector score 0.25, while a flickering background reflection on a shop window also appears at score 0.25 with zero overlap to any existing track."
              prompt="How does ByteTrack handle both detections?"
              options={[
                {
                  id: 'a',
                  label: 'Both detections spawn brand-new track IDs so neither target is missed',
                  detail: 'Only high-confidence detections can birth new tracks',
                },
                {
                  id: 'b',
                  label: 'Both detections are discarded before matching because 0.25 < τ_high',
                  detail: 'Describes SORT, not ByteTrack',
                },
                {
                  id: 'c',
                  label: 'The window reflection steals an existing track ID due to its low confidence',
                  detail: 'IoU gating blocks non-overlapping boxes regardless of confidence',
                },
                {
                  id: 'd',
                  label: 'The pedestrian detection rescues the unmatched existing tracklet via Stage 2 IoU, while the unaligned reflection is discarded without spawning a new track',
                  detail: 'Stage 2 only matches existing tracklets and never initializes new IDs from D_low',
                },
              ]}
              correctId="d"
              explanation="ByteTrack's key asymmetry is that D_low boxes can only continue existing tracklets that failed Stage 1 and pass IoU/ReID gating; unmatched D_low boxes (like the 0.25 reflection) are never allowed to initialize new track IDs."
            />
          ),
          notes: (
            <p>
              Without that birth asymmetry (only <MathFormula tex="\mathcal{D}_{\text{high}}" /> can create new tracks),
              keeping <MathFormula tex="\tau_{\text{low}} = 0.1" /> would flood the tracker with false-positive ghost
              tracks.
            </p>
          ),
        },
      ],
    },
    {
      id: 'optical-flow-bytetrack-lab-section',
      number: '5.2.3',
      title: 'Interactive Lab: Structure Tensor Aperture & ByteTrack Association',
      depth: 'internals',
      summary:
        'Experiment live with corner vs. edge vs. flat patches in Lucas–Kanade velocity space and simulate SORT vs. ByteTrack under occlusion.',
      prerequisites: ['Sections 5.1.1 and 5.2.2'],
      terms: ['Structure Tensor', 'ByteTrack', 'Aperture Problem'],
      slides: [
        {
          id: 'of-bt-interactive-lab',
          title: 'Interactive Lab: Lucas–Kanade Tensor & ByteTrack Two-Stage Matching',
          subtitle: 'Adjust patch geometry, motion vectors, and confidence thresholds in real time',
          tag: 'Interactive Lab · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Corners make λ₁, λ₂ both large so constraint lines cross uniquely; ByteTrack recovers occluded tracks without raising false positives.',
          visual: <OpticalFlowByteTrackLab />,
          notes: (
            <>
              <p>
                <strong>Experiment 1 (Lucas–Kanade Tab):</strong> Start on <em>Corner (Rank 2)</em> and verify that the
                two intersecting dashed constraint lines pin down the exact <MathFormula tex="(u, v)" /> vector. Then
                switch to <em>Straight Edge (Rank 1)</em> and drag the edge normal angle <MathFormula tex="\theta" />:
                watch <MathFormula tex="\lambda_2" /> collapse to zero and the estimated arrow snap strictly onto the
                normal projection perpendicular to the edge!
              </p>
              <p>
                <strong>Experiment 2 (ByteTrack Tab):</strong> Select <em>Occluded Frame (0.28)</em> and toggle between{' '}
                <em>SORT</em> and <em>ByteTrack</em>. Observe Track #2 drop under SORT, then switch to ByteTrack to
                watch Stage 2 rescue D2 while D3 (the 0.19 background sign) stays safely ignored.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
