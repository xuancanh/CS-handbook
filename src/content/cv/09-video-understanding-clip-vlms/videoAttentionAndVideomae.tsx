import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const VIDEOMAE_TUBE_CODE = `def tubelet_embed_and_tube_mask(video, patch_t=2, patch_h=16, patch_w=16, mask_ratio=0.90):
    # video: (B, C=3, T=16, H=224, W=224) -> T'=8 temporal steps, N=196 spatial patches
    B, C, T, H, W = video.shape
    tokens = conv3d_proj(video, kernel=(patch_t, patch_h, patch_w), stride=(patch_t, patch_h, patch_w))
    tokens = tokens.flatten(2).transpose(1, 2)               # (B, T'*N, D) = (B, 1568, D)
    tokens = tokens + pos_embed_3d                           # factorized or sin-cos 3D pos

    # Tube Masking: sample ONE 2D spatial mask (N,) and broadcast across ALL T' time steps!
    n_spatial = (H // patch_h) * (W // patch_w)              # 14 * 14 = 196
    n_keep_spatial = int(n_spatial * (1.0 - mask_ratio))     # ~20 visible spatial columns
    noise = torch.rand(B, n_spatial, device=video.device)
    ids_keep_2d = noise.argsort(dim=1)[:, :n_keep_spatial]   # (B, 20)

    # Expand across T'=8 tubelets -> encoder sees ONLY 8 * 20 = 160 tokens (not 1,568!)
    tube_mask = ids_keep_2d.unsqueeze(1).expand(-1, T // patch_t, -1)
    vis_tokens = gather_visible_tubes(tokens, tube_mask)     # 10x shorter encoder seq!
    return vis_tokens, tube_mask`;

function SpaceTimeAttentionSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Joint Space-Time Attention versus Divided Factorized Space-Time Attention across video frames"
    >
      {/* Left: Joint Space-Time */}
      <rect x="14" y="10" width="388" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Joint Space-Time Attention — O((T · N)²)
      </text>

      {[0, 1, 2].map((t) => {
        const x = 34 + t * 92;
        return (
          <g key={`joint-t-${t}`}>
            <rect x={x} y={48} width="68" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={x + 34} y={64} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              t = {t + 1}
            </text>
            {[0, 1].map((r) =>
              [0, 1].map((c) => (
                <rect
                  key={`j-${t}-${r}-${c}`}
                  x={x + 12 + c * 24}
                  y={72 + r * 20}
                  width="18"
                  height="15"
                  rx="3"
                  fill={t === 0 && r === 0 && c === 0 ? 'var(--danger)' : 'var(--danger-soft)'}
                  stroke="var(--danger-border)"
                />
              ))
            )}
          </g>
        );
      })}

      {/* Dense cross-frame lines */}
      <line x1="65" y1="80" x2="155" y2="80" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="65" y1="80" x2="155" y2="100" stroke="var(--danger)" strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1="65" y1="80" x2="248" y2="80" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="65" y1="80" x2="248" y2="100" stroke="var(--danger)" strokeWidth="1.1" strokeDasharray="3 2" />

      <rect x="330" y="54" width="58" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="359" y="78" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        All-to-All
      </text>
      <text x="359" y="95" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (TN)×(TN)
      </text>

      <rect x="30" y="132" width="356" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="152" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Quadratic Bottleneck:
      </text>
      <text x="44" y="170" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every patch (x, y, t) attends to every other patch (x&apos;, y&apos;, t&apos;).
      </text>
      <text x="44" y="188" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Doubling frame count T quadruples (4×) attention memory!
      </text>

      {/* Right: Factorized / Divided Space-Time */}
      <rect x="418" y="10" width="388" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Factorized Space-Time (TimeSformer) — O(TN² + NT²)
      </text>

      {/* Step 1: Temporal */}
      <rect x="434" y="48" width="170" height="70" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="519" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Temporal Attention (T×T)
      </text>
      {[0, 1, 2].map((t) => (
        <rect key={`ft-${t}`} x={450 + t * 50} y="76" width="30" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      ))}
      <line x1="480" y1="88" x2="500" y2="88" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="530" y1="88" x2="550" y2="88" stroke="var(--accent)" strokeWidth="1.6" />

      {/* Step 2: Spatial */}
      <rect x="620" y="48" width="170" height="70" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="705" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Spatial Attention (N×N)
      </text>
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <rect
            key={`fs-${r}-${c}`}
            x={678 + c * 30}
            y={74 + r * 20}
            width="22"
            height="14"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
          />
        ))
      )}

      <rect x="434" y="132" width="356" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="448" y="152" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Divided 2-Stage Block (Residual After Each):
      </text>
      <text x="448" y="170" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stage 1 mixes same (x, y) across all T frames: N × T² pairs.
      </text>
      <text x="448" y="188" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stage 2 mixes all N patches within each frame: T × N² pairs.
      </text>
    </svg>
  );
}

function VideoMaeTubeSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="VideoMAE architecture showing 90 percent tube masking, visible-only ViT encoder, and lightweight pixel-cube decoder"
    >
      {/* Input Video */}
      <rect x="14" y="14" width="176" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="102" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        1. Tubelet &amp; Mask (90%)
      </text>
      {[0, 1, 2].map((t) => (
        <g key={`tube-${t}`}>
          <rect x={28 + t * 48} y="54" width="40" height="72" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          {[0, 1, 2].map((r) => (
            <rect
              key={`cell-${t}-${r}`}
              x={34 + t * 48}
              y={62 + r * 20}
              width="28"
              height="15"
              rx="3"
              fill={r === 1 ? 'var(--ok-soft)' : 'var(--bg-muted)'}
              stroke={r === 1 ? 'var(--ok)' : 'var(--border)'}
            />
          ))}
        </g>
      ))}
      <text x="102" y="148" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Same spatial cols kept
      </text>
      <text x="102" y="164" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        across all T&apos; frames!
      </text>
      <text x="102" y="182" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Prevents copy-paste leak
      </text>

      {/* Arrow 1 */}
      <line x1="190" y1="110" x2="216" y2="110" stroke="var(--accent)" strokeWidth="1.8" />

      {/* Visible-Only ViT Encoder */}
      <rect x="216" y="14" width="194" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="313" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        2. Deep ViT Encoder
      </text>
      <rect x="234" y="54" width="158" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="313" y="74" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ONLY 10% Visible Tokens
      </text>
      <text x="313" y="90" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (e.g., 160 of 1,568 tubelets)
      </text>

      <rect x="234" y="114" width="158" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="313" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Joint Space-Time Attn
      </text>
      <text x="313" y="152" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        100× smaller QK^T matrix!
      </text>
      <text x="313" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No [MASK] tokens in encoder
      </text>

      {/* Arrow 2 */}
      <line x1="410" y1="110" x2="436" y2="110" stroke="var(--purple)" strokeWidth="1.8" />

      {/* Lightweight Decoder */}
      <rect x="436" y="14" width="186" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="529" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        3. Shallow Decoder
      </text>
      <rect x="452" y="54" width="154" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="529" y="75" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Latents + Learned [MASK]
      </text>
      <text x="529" y="92" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + 3D Sin-Cos Pos Embed
      </text>
      <rect x="452" y="120" width="154" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="529" y="140" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        4-Layer Transformer
      </text>
      <text x="529" y="155" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dropped after pretraining!
      </text>
      <text x="529" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Narrow dim (e.g., 384 vs 768)
      </text>

      {/* Arrow 3 */}
      <line x1="622" y1="110" x2="646" y2="110" stroke="var(--teal)" strokeWidth="1.8" />

      {/* Target Loss */}
      <rect x="646" y="14" width="160" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="726" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        4. Masked Pixel MSE
      </text>
      <rect x="662" y="56" width="128" height="66" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="726" y="80" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Predict RGB Cubes
      </text>
      <text x="726" y="98" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Normalized per-patch
      </text>
      <text x="726" y="112" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        MSE on masked 90%
      </text>
      <text x="726" y="152" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        VideoMAE v2 adds
      </text>
      <text x="726" y="168" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Dual Masking (decoder
      </text>
      <text x="726" y="182" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        also drops 50%!)
      </text>
    </svg>
  );
}

export const videoAttentionAndVideomaeTopic: Topic = {
  id: 'video-attention-and-videomae',
  number: '9.1',
  title: 'Spatiotemporal Attention & VideoMAE',
  summary:
    'Why stacking 2D image frames explodes attention complexity, how factorized space-time attention (TimeSformer/ViViT) cuts O((TN)²) to O(TN² + NT²), and how VideoMAE uses 90% tube masking to eliminate temporal copy-paste shortcuts.',
  status: 'ready',
  sections: [
    {
      id: 'spatiotemporal-factorized-attention',
      number: '9.1.1',
      title: 'Temporal Redundancy & Factorized Space-Time Attention',
      depth: 'concept',
      summary:
        'From 2D image patches to 3D tubelets, and why divided space-time attention tames the quadratic cost of video transformers.',
      prerequisites: ['Standard ViT patch tokenization and self-attention'],
      terms: ['Tubelet', 'Temporal Redundancy', 'Joint Space-Time Attention', 'Divided Space-Time Attention', 'TimeSformer', 'ViViT'],
      slides: [
        {
          id: 'video-problem-vocab',
          title: 'Why Video Is Not Just Stacked Images',
          subtitle: 'Stage 1 · Motivating problem & plain-English spatiotemporal vocabulary primer',
          tag: 'Concept · Foundations',
          fragments: 1,
          takeaway:
            'Video carries massive frame-to-frame temporal redundancy yet explodes sequence length by T× — forcing transformers to factorize space and time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Video Scaling Trap</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A single <span className="mono">224×224</span> image divided into <span className="mono">16×16</span>{' '}
                  patches yields <span className="mono">N = 196</span> tokens. A short 2-second clip at 16 fps has{' '}
                  <span className="mono">T = 32</span> frames — instantly jumping to{' '}
                  <strong>196 × 32 = 6,272 tokens</strong>. Because full self-attention costs{' '}
                  <MathFormula tex="O(L^2)" />, attention memory multiplies by{' '}
                  <strong>32² = 1,024×</strong>!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Tokens &amp; Structure</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Temporal Redundancy</strong></span>
                        <span>90%+ pixels repeat across frames</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>3D Tubelet (<span className="mono">t×p×p</span>)</strong></span>
                        <span>3D voxel patch spanning <span className="mono">t</span> frames</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Joint Attention</strong></span>
                        <span>Every patch attends to all <span className="mono">T·N</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer: Factorization</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Divided Space-Time</strong></span>
                        <span>Time attn first, then Space attn</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Factorized Encoder</strong></span>
                        <span>Spatial ViT first, then Temporal ViT</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Motion Cues</strong></span>
                        <span>Order-sensitive action (open vs close)</span>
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
                Notice the fundamental paradox of video understanding: raw video pixels are{' '}
                <strong>far more redundant</strong> than still images (the background wall barely moves between frame 1
                and frame 2), yet naive Vision Transformers pay an astronomical <MathFormula tex="O((TN)^2)" /> tax to
                process them.
              </p>
              <p>
                To tame this without throwing away temporal order (a person opening a door looks identical in single
                frames to a person closing a door!), modern video ViTs combine two ideas: <strong>3D tubelets</strong>{' '}
                (Conv3D stem merging <MathFormula tex="t=2" /> adjacent frames immediately) and{' '}
                <strong>factorized attention</strong> (splitting space and time into separate attention passes).
              </p>
            </>
          ),
        },
        {
          id: 'factorized-diagram-walkthrough',
          title: 'Joint vs. Divided Space-Time Attention Architecture',
          subtitle: 'Stage 2 · Comparing all-to-all 3D attention against TimeSformer two-stage factorization',
          tag: 'Concept · Visual Diagram',
          fragments: 0,
          takeaway:
            'Divided space-time attention decouples temporal tracking (N×T²) from spatial grouping (T×N²), turning multiplicative O(T²N²) cost into additive O(TN² + NT²).',
          visual: <SpaceTimeAttentionSvg />,
          notes: (
            <>
              <p>
                Walk through the diagram from left to right. In <strong>Panel A (Joint Space-Time)</strong>, every
                patch at coordinate <MathFormula tex="(x, y, t)" /> computes dot products against all{' '}
                <MathFormula tex="T \times N" /> patches across all frames and all locations simultaneously. That gives
                maximum expressivity, but the attention matrix has <MathFormula tex="(TN)^2" /> entries.
              </p>
              <p>
                In <strong>Panel B (TimeSformer Divided Space-Time)</strong>, each transformer block splits into two
                sequential residual steps:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Temporal Attention):</strong> Hold spatial coordinate <MathFormula tex="(x, y)" />{' '}
                  fixed and attend across the <MathFormula tex="T" /> frames (<MathFormula tex="N" /> tiny{' '}
                  <MathFormula tex="T \times T" /> matrices).
                </li>
                <li>
                  <strong>Step 2 (Spatial Attention):</strong> Hold frame index <MathFormula tex="t" /> fixed and
                  attend across the <MathFormula tex="N" /> spatial patches (<MathFormula tex="T" /> matrices of size{' '}
                  <MathFormula tex="N \times N" />), followed by the FFN.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Is Space-Time Attention All You Need for Video Understanding? (TimeSformer)',
              authors: 'G. Bertasius, H. Wang, L. Torresani',
              venue: 'ICML',
              year: 2021,
            },
            {
              label: 'ViViT: A Video Vision Transformer',
              authors: 'A. Arnab, M. Dehghani, G. Heigold, C. Sun, M. Lucic, C. Schmid',
              venue: 'ICCV',
              year: 2021,
            },
          ],
        },
        {
          id: 'factorized-worked-example',
          title: 'Worked Example: Counting Attention Pairs for T = 8, N = 196',
          subtitle: 'Stage 3 · Exact arithmetic comparing Joint, Divided Space-Time, and ViViT Factorized Encoder',
          tag: 'Mechanism · Worked Example',
          fragments: 1,
          takeaway:
            'For 8 tubelet steps of 196 patches, divided space-time attention cuts attention pairs by 7.69× — and ViViT late temporal fusion cuts them even further.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Given Clip: 16 Frames (224×224), Tubelet (2×16×16)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Temporal steps <MathFormula tex="T' = 16 / 2 = 8" /> · Spatial patches per step{' '}
                  <MathFormula tex="N = (224/16)^2 = 14 \times 14 = 196" /> · Total tokens{' '}
                  <MathFormula tex="L = T' \cdot N = 8 \times 196 = 1{,}568" />.
                </div>
              </div>

              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Joint Space-Time</div>
                  <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--danger)' }}>
                    2,458,624 pairs
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <MathFormula tex="(8 \times 196)^2 = 1568^2" />
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Divided Space-Time</div>
                  <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ok)' }}>
                    319,872 pairs (7.69× less)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <MathFormula tex="196\cdot 8^2 + 8\cdot 196^2 = 12{,}544 + 307{,}328" />
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3. ViViT Factorized Enc.</div>
                  <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
                    307,328 + 64 pairs
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Per-frame ViT pools 1 CLS token/step; late temporal attn sees <MathFormula tex="8^2 = 64" />!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Expressivity vs. Efficiency Trade-off">
                  <strong>ViViT Factorized Encoder</strong> (spatial encoder followed by temporal encoder on frame CLS
                  tokens) is fastest, but cannot track fine local pixel displacement between early layers.{' '}
                  <strong>Divided Space-Time</strong> preserves local coordinate alignment across layers at{' '}
                  <MathFormula tex="O(TN^2 + NT^2)" />, though moving objects that cross patch boundaries rely on spatial
                  hops in the second sub-layer.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the arithmetic step by step: in Divided Space-Time, temporal attention runs{' '}
                <MathFormula tex="N = 196" /> independent attentions of length <MathFormula tex="T' = 8" />, costing{' '}
                <MathFormula tex="196 \times 64 = 12{,}544" /> pairs. Spatial attention runs <MathFormula tex="T' = 8" />{' '}
                independent attentions of length <MathFormula tex="N = 196" />, costing{' '}
                <MathFormula tex="8 \times 38{,}416 = 307{,}328" /> pairs. Adding them gives{' '}
                <MathFormula tex="319{,}872" /> pairs — nearly identical to <MathFormula tex="8\times" /> standalone
                images, and <strong>7.69× cheaper</strong> than Joint Attention!
              </p>
            </>
          ),
        },
        {
          id: 'spatiotemporal-check',
          title: 'Retrieval Check: Choosing the Right Video Attention Variant',
          subtitle: 'Stage 4 · Predict → Observe → Explain',
          tag: 'Check · Space-Time Trade-offs',
          fragments: 0,
          takeaway:
            'Factorized attention scales linearly in T for spatial terms, while joint attention remains affordable only when extreme token pruning or masking shrinks L.',
          visual: (
            <CheckQuestion
              prompt="You are scaling a video transformer from T = 8 temporal steps to T = 64 steps (N = 196 spatial patches per step). How do Joint Space-Time Attention vs. Divided Space-Time Attention FLOPs scale?"
              scenario="Attention pair count: Joint = (T·N)², Divided = N·T² + T·N²"
              options={[
                {
                  id: 'a',
                  label: 'Both scale by 8× because attention is linear in sequence length',
                },
                {
                  id: 'b',
                  label: 'Joint jumps 64× (to ~157M pairs) while Divided jumps ~8.4× (dominated by T·N² = 2.46M)',
                  detail: 'At T = 64, N·T² = 196×4096 ≈ 0.80M and T·N² = 64×38416 ≈ 2.46M (total ~3.26M vs 157.3M)',
                },
                {
                  id: 'c',
                  label: 'Divided Space-Time becomes slower than Joint once T > 16',
                },
                {
                  id: 'd',
                  label: 'Temporal attention dominates at T = 64 because T > N',
                },
              ]}
              correctId="b"
              explanation="Increasing T by 8× scales Joint (TN)² by 8² = 64× (from 2.46M to 157.3M pairs). In Divided Space-Time, N·T² grows from 12.5K to 803K and T·N² grows 8× to 2.46M, giving 3.26M total — a 48× advantage over Joint at T = 64!"
            />
          ),
          notes: (
            <>
              <p>
                Notice why Joint Attention only returns in masked pretraining architectures like <strong>VideoMAE</strong>:
                if you mask away 90% of the tokens before the encoder runs, <MathFormula tex="L_{\text{vis}}" /> drops
                by 10×, making <MathFormula tex="L_{\text{vis}}^2" /> 100× smaller so full Joint Space-Time Attention
                becomes fast again!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'videomae-tube-masking',
      number: '9.1.2',
      title: 'VideoMAE: Extreme 90% Tube Masking & Asymmetric Reconstruction',
      depth: 'mechanism',
      summary:
        'Why image MAE’s 75% random masking leaks trivially across adjacent frames, and how VideoMAE forces motion understanding via 90–95% tube masking.',
      prerequisites: ['9.1.1 Tubelets and ViT self-attention'],
      terms: ['VideoMAE', 'Tube Masking', 'Information Density', 'Temporal Correlation Shortcut', 'Asymmetric Encoder-Decoder', 'VideoMAE v2 Dual Masking'],
      slides: [
        {
          id: 'videomae-shortcut-vocab',
          title: 'The Temporal Copy-Paste Shortcut in Masked Video Modeling',
          subtitle: 'Stage 1 · Why 75% random masking fails on video + vocabulary primer',
          tag: 'Mechanism · Foundations',
          fragments: 1,
          takeaway:
            'Because adjacent video frames are nearly identical, random per-frame masking lets a model copy missing patches from t−1 or t+1 without ever learning motion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Failure: Random / Frame-Independent Masking (75%)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    If patch <span className="mono">(x=4, y=7)</span> is masked at frame <span className="mono">t=3</span>,
                    chances are <span className="mono">1 - 0.75² ≈ 44%</span> it is visible at{' '}
                    <span className="mono">t=2</span> or <span className="mono">t=4</span>! The decoder simply{' '}
                    <strong>interpolates pixels locally in time</strong> and gets near-zero loss without understanding
                    objects or dynamics.
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Solution: 90–95% Tube Masking (VideoMAE)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Sample <strong>one</strong> 2D spatial mask and extrude it identically across every temporal
                    step! A masked spatial column stays blind for the entire clip, forcing the encoder to track{' '}
                    <strong>moving objects</strong> as they enter and exit the 10% visible peepholes.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">VideoMAE Vocabulary Primer</div>
                  <div className="lab-grid-2">
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Tube Mask</strong></span>
                        <span>Identical 2D mask broadcast over time <span className="mono">T&apos;</span></span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Information Density</strong></span>
                        <span>Video is lower-density than text/images → 90% mask</span>
                      </div>
                    </div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span><strong>Asymmetric Design</strong></span>
                        <span>Deep ViT sees only 10% tokens; shallow decoder</span>
                      </div>
                      <div className="kv-row">
                        <span><strong>Dual Masking (v2)</strong></span>
                        <span>Encoder masks 90%, decoder also masks 50%</span>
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
                Notice why <strong>VideoMAE (Tong et al., NeurIPS 2022)</strong> raised the masking ratio from Image
                MAE&apos;s 75% all the way to <strong>90% (or even 95%)</strong>: natural video has dramatically lower
                information density per pixel than static images.
              </p>
              <p>
                Even with tube masking, if you kept 40% of spatial columns visible, static backgrounds and slow motions
                would still be easy to hallucinate. Pushing masking to 90% leaves only ~20 small spatial peepholes per
                frame — so the only way to reconstruct the missing 90% of a swinging tennis racket is to infer velocity,
                trajectory, and 3D shape from the brief moments the racket crosses those peepholes!
              </p>
            </>
          ),
        },
        {
          id: 'videomae-arch-diagram',
          title: 'Asymmetric Encoder-Decoder Pipeline & Dual Masking',
          subtitle: 'Stage 2 · How 90% masking unlocks Joint Space-Time Attention in the encoder',
          tag: 'Mechanism · Architecture',
          fragments: 0,
          takeaway:
            'Because the heavy ViT encoder processes only the 10% unmasked tubelets, VideoMAE can afford full Joint Space-Time Attention during pretraining at a fraction of the FLOPs.',
          visual: <VideoMaeTubeSvg />,
          notes: (
            <>
              <p>
                Follow the 4 stages of the pipeline:
              </p>
              <ol>
                <li>
                  <strong>Tubelet Projection + Tube Mask:</strong> A 3D convolution (<MathFormula tex="2 \times 16 \times 16" />)
                  turns <MathFormula tex="16 \times 224 \times 224" /> into <MathFormula tex="8 \times 196 = 1{,}568" />{' '}
                  tokens. A single 90% spatial mask drops 9 out of 10 spatial columns across all 8 steps, leaving just{' '}
                  <strong>160 visible tokens</strong>.
                </li>
                <li>
                  <strong>Deep ViT Encoder (Visible-Only):</strong> No <code>[MASK]</code> tokens enter the encoder!
                  Because <MathFormula tex="L_{\text{vis}} = 160" /> is tiny, full Joint Space-Time Attention runs
                  100× cheaper than on all 1,568 tokens.
                </li>
                <li>
                  <strong>Shallow Decoder:</strong> The 160 encoded latents are reunited with learnable{' '}
                  <code>[MASK]</code> tokens and 3D sinusoidal positional embeddings, then passed through a narrow
                  4-layer transformer to predict normalized pixel cubes.
                </li>
                <li>
                  <strong>VideoMAE v2 Scaling:</strong> To train billion-parameter backbones (`ViT-g`),{' '}
                  <strong>Dual Masking</strong> also drops 50% of the masked tokens inside the decoder (computing loss
                  only on the remaining running subset), cutting decoder VRAM by ~2×!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'VideoMAE: Masked Autoencoders are Data-Efficient Learners for Self-Supervised Video Pre-Training',
              authors: 'Z. Tong, Y. Song, J. Wang, L. Wang',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'VideoMAE V2: Scaling Video Masked Autoencoders with Dual Masking',
              authors: 'L. Wang, B. Huang, Z. Zhao, Z. Tong, Y. He, Y. Wang, Y. Wang, Y. Qiao',
              venue: 'CVPR',
              year: 2023,
            },
          ],
        },
        {
          id: 'videomae-compute-derivation',
          title: 'Compute & Memory Scaling of Asymmetric Tube Masking',
          subtitle: 'Stage 3 · Step-by-step FLOPs derivation for 90% masking + Dual Masking',
          tag: 'Formal Theory · Derivation',
          fragments: 0,
          takeaway:
            'With mask ratio m = 0.90, encoder self-attention memory shrinks by (1 − m)² = 100× and MLP FLOPs shrink by 10×.',
          visual: (
            <Derivation
              title="VideoMAE Encoder Complexity Under Mask Ratio m = 0.90"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Full Unmasked Sequence Length',
                  tex: String.raw`L = T' \cdot N = 8 \times 196 = 1{,}568 \text{ tokens}`,
                  note: '16 frames at 224×224 with 2×16×16 tubelets.',
                },
                {
                  label: 'Visible Token Retention Ratio (1 − m)',
                  tex: String.raw`L_{\text{vis}} = (1 - m) \cdot L = 0.10 \times 1{,}568 \approx 160 \text{ tokens}`,
                  note: 'All masked columns are discarded before entering the deep ViT encoder.',
                },
                {
                  label: 'Encoder MLP & QKV Projection Speedup',
                  tex: String.raw`\text{Speedup}_{\text{linear}} = \frac{L}{L_{\text{vis}}} = \frac{1}{1 - m} = 10\times`,
                  note: 'Linear projections and MLP blocks scale linearly with token count.',
                },
                {
                  label: 'Encoder Attention Matrix QK^T Speedup',
                  tex: String.raw`\text{Speedup}_{\text{attn}} = \left(\frac{L}{L_{\text{vis}}}\right)^2 = \frac{1}{(1 - m)^2} = 100\times`,
                  note: '160² = 25,600 attention entries vs. 1568² = 2,458,624 entries!',
                },
                {
                  label: 'VideoMAE v2 Decoder Dual-Masking Savings',
                  tex: String.raw`L_{\text{dec}} = L_{\text{vis}} + (1 - m_d)\cdot m \cdot L \quad (m_d = 0.50 \implies L_{\text{dec}} \approx 0.55 L)`,
                  note: 'Decoder skips reconstructing half of the masked cubes, slashing decoder memory nearly in half for ViT-g.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle catch when transferring a VideoMAE checkpoint to downstream fine-tuning: during
                pretraining, the encoder only saw <MathFormula tex="160" /> tokens with Joint Attention; during
                fine-tuning on full unmasked videos, it sees all <MathFormula tex="1{,}568" /> tokens! Because
                transformer weights are sequence-length-agnostic and 3D positional embeddings are defined across the
                full grid, it transfers cleanly — though fine-tuning requires FlashAttention and gradient checkpointing to
                handle the 10× longer unmasked sequence.
              </p>
            </>
          ),
        },
        {
          id: 'videomae-code-and-check',
          title: 'Tubelet Masking Implementation & Retrieval Check',
          subtitle: 'Stage 4 · PyTorch tube-masking trace + SOTA shift toward latent V-JEPA',
          tag: 'Internals · Code & Check',
          fragments: 1,
          takeaway:
            'Broadcasted 2D spatial indices create temporal tubes in 4 lines of PyTorch; modern 2024–2026 video SSL (V-JEPA) builds on this tube-masking principle in latent space.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="VideoMAE Tubelet Patching & Consistent Tube Masking"
                filename="videomae_mask.py"
                language="python"
                code={VIDEOMAE_TUBE_CODE}
                steps={[
                  {
                    title: '3D Conv Tubelet Embedding',
                    lines: [4, 5, 6],
                    tag: 'Shape: (B, 1568, D)',
                    explanation:
                      'A single Conv3d with kernel=(2,16,16) and matching stride converts 16 frames into 8×14×14 = 1,568 tubelet tokens and adds 3D positional embeddings.',
                  },
                  {
                    title: 'Sample 2D Spatial Columns Once',
                    lines: [9, 10, 11, 12],
                    tag: '90% Mask',
                    explanation:
                      'Random noise is generated ONLY over n_spatial = 196 columns, keeping the top 10% (~20 spatial locations) per clip.',
                  },
                  {
                    title: 'Extrude Across Time & Gather Visible Tubes',
                    lines: [15, 16],
                    tag: '10× Shorter Seq',
                    explanation:
                      'Expanding the 2D indices across all T/2 = 8 temporal steps ensures masked locations stay masked for the entire clip, then gathers only 160 tokens for the ViT encoder.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  prompt="Why does VideoMAE normalize pixel targets per-patch (zero mean, unit variance inside each masked cube) and use 90% tube masking rather than 50% random per-frame masking?"
                  options={[
                    {
                      id: 'a',
                      label: 'To make the encoder accept raw JPEG bytes without decoding',
                    },
                    {
                      id: 'b',
                      label: 'Because Conv3d cannot backpropagate through random masks',
                    },
                    {
                      id: 'c',
                      label: 'To prevent trivial temporal copy-pasting from adjacent frames and reduce local brightness dominance in pixel MSE',
                      detail: 'High masking + tube geometry blocks inter-frame copying; per-patch norm sharpens texture/motion gradients',
                    },
                    {
                      id: 'd',
                      label: 'To guarantee zero hallucination on POPE benchmarks',
                    },
                  ]}
                  correctId="c"
                  explanation="Adjacent video frames share near-identical pixels, so random per-frame masking or low masking ratios allow trivial temporal interpolation. Tube masking at 90% blocks that shortcut, and per-patch pixel normalization prevents smooth brightness values from dominating MSE (note: 2024–2026 V-JEPA models go one step further by predicting abstract latent features instead of pixels!)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>2024–2026 SOTA context:</strong> While VideoMAE dominated action recognition (Something-Something
                v2, Kinetics-400) via pixel reconstruction, modern video foundation models like <strong>V-JEPA</strong>{' '}
                and <strong>VideoPrism</strong> retain VideoMAE&apos;s multi-block/tube masking insight while moving the
                prediction target from raw pixels into EMA latent space (avoiding wasted capacity on unpredictable leaf
                flutter or camera grain).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
