import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, MathFormula, MetricChart } from '@/primitives';
import { MipmapAnisoFilterLab } from './labs/MipmapAnisoFilterLab';

function BcAndTbnSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', maxWidth: 780, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="BC1 4x4 block compression storing 2 RGB565 endpoints and 2-bit indices versus Tangent-Bitangent-Normal orthonormal TBN basis"
    >
      {/* Left: BC1 4x4 Block */}
      <g transform="translate(20, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">BC1 / DXT1 (4&times;4 Texels = 64 Bits!)</text>
        {/* 4x4 grid */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const r = Math.floor(idx / 4);
          const c = idx % 4;
          const tones = ['var(--accent)', 'var(--accent-soft)', 'var(--teal-soft)', 'var(--teal)'];
          const code = (r + c) % 4;
          return (
            <g key={idx}>
              <rect x={34 + c * 32} y={40 + r * 30} width="28" height="26" rx="3" fill={tones[code]} stroke="var(--border-strong)" />
              <text x={48 + c * 32} y={57 + r * 30} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={code === 0 || code === 3 ? '#fff' : 'var(--text)'}>
                {code.toString(2).padStart(2, '0')}
              </text>
            </g>
          );
        })}
        {/* Metadata panel */}
        <g transform="translate(178, 42)">
          <rect x="0" y="0" width="160" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="80" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">c0 (RGB565 · 16b)</text>
          <text x="80" y="29" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Endpoint A</text>

          <rect x="0" y="44" width="160" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="80" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">c1 (RGB565 · 16b)</text>
          <text x="80" y="73" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Endpoint B (2 lerps)</text>

          <rect x="0" y="88" width="160" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
          <text x="80" y="109" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">16 &times; 2b = 32 bits</text>
        </g>
        <text x="177" y="176" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">4 bpp (8:1 vs RGBA8) &mdash; random-access O(1) GPU decode!</text>
      </g>

      {/* Right: TBN Basis */}
      <g transform="translate(405, 14)">
        <rect x="0" y="0" width="355" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="177" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Tangent-Space Normal Mapping (TBN)</text>
        {/* Surface parallelogram */}
        <polygon points="62,148 228,148 288,108 122,108" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
        {/* N, T, B vectors */}
        <line x1="168" y1="130" x2="168" y2="48" stroke="var(--accent)" strokeWidth="2.8" />
        <text x="176" y="54" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">N (+Z blue)</text>
        <line x1="168" y1="130" x2="254" y2="130" stroke="var(--danger)" strokeWidth="2.8" />
        <text x="259" y="134" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">T (+U red)</text>
        <line x1="168" y1="130" x2="212" y2="96" stroke="var(--ok)" strokeWidth="2.8" />
        <text x="218" y="96" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B (+V green)</text>
        <circle cx="168" cy="130" r="4" fill="var(--text)" />
        <text x="177" y="176" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">MikkTSpace + Gram–Schmidt: N_world = TBN * (2*RGB - 1)</text>
      </g>
    </svg>
  );
}

const TBN_POM_CODE = `// 1. Decode BC5 two-channel normal map (RG only! Z reconstructed on ALU)
vec2 nxy = texture(normal_bc5, uv).rg * 2.0 - 1.0;
vec3 n_ts = vec3(nxy, sqrt(max(1.0 - dot(nxy, nxy), 0.0)));

// 2. Gram-Schmidt re-orthogonalize interpolated T against N (handedness w = +-1)
vec3 N = normalize(v_normal_ws);
vec3 T = normalize(v_tangent_ws.xyz - dot(v_tangent_ws.xyz, N) * N);
vec3 B = cross(N, T) * v_tangent_ws.w;  // w handles mirrored UV islands!
vec3 N_world = normalize(T * n_ts.x + B * n_ts.y + N * n_ts.z);`;

export const filteringCompressionAndTbnTopic: Topic = {
  id: 'filtering-compression-and-tbn',
  number: '5.2',
  title: 'Mipmaps, Anisotropic Filtering, BCn/ASTC & TBN',
  summary:
    'Bilinear/trilinear/anisotropic math, exact 4/3 mipmap memory overhead, hardware BCn/ASTC random-access compression, and tangent-space normal/parallax mapping.',
  status: 'ready',
  sections: [
    {
      id: 'filtering-and-mipmaps',
      number: '5.2.1',
      title: 'Bilinear, Trilinear, Anisotropic Filtering & Mipmap Overhead',
      depth: 'internals',
      summary:
        'Stopping Moiré shimmering without wasting bandwidth, proving mipmaps add only 33% VRAM, and sampling elliptically at grazing angles.',
      terms: ['Bilinear', 'Trilinear', 'Anisotropic Filtering', 'Mipmap Pyramid', 'Moiré Aliasing', 'Sampler Feedback'],
      slides: [
        {
          id: 'gfx-c5-mip-worked',
          title: 'Worked Example: Bilinear Weights & 1/3 Mipmap Overhead',
          subtitle: 'Hand-calculating the 2×2 tap blend and summing the geometric series.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="panel-box">
                <div className="panel-box-title">1. Bilinear Tap Weights at fractional offset (s, t) = (0.75, 0.25)</div>
                <div style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                  w₀₀ = (1-0.75)(1-0.25) = <strong>0.1875</strong> &nbsp;|&nbsp; w₁₀ = (0.75)(0.75) = <strong>0.5625</strong><br />
                  w₀₁ = (0.25)(0.25) &nbsp;&nbsp;&nbsp;&nbsp;= <strong>0.0625</strong> &nbsp;|&nbsp; w₁₁ = (0.75)(0.25) = <strong>0.1875</strong><br />
                  Sum = 0.1875 + 0.5625 + 0.0625 + 0.1875 = <strong>1.0000</strong>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">2. Total VRAM Cost of a Full Mipmap Chain</div>
                <MathFormula display tex={'1 + \\frac{1}{4} + \\frac{1}{16} + \\frac{1}{64} + \\cdots = \\frac{1}{1 - 1/4} = \\frac{4}{3} = 1.333\\times'} />
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Only <strong>+33.3% extra memory</strong> — and it dramatically <em>improves</em> GPU frame time because distant meshes hit tiny mip levels that stay 100% resident in L1 texture cache!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>2024–2026 SOTA (Sampler Feedback &amp; Virtual Texturing):</strong> Engines stream only the exact 128&times;128 tiles of huge 16K&times;16K mipmaps actually requested by the GPU TMU, using hardware <em>Sampler Feedback</em> maps to trigger async SSD streaming via DirectStorage!
            </p>
          ),
        },
      ],
    },
    {
      id: 'bcn-astc-tbn',
      number: '5.2.2',
      title: 'BCn / ASTC Block Compression, TBN Normal Mapping & Lab',
      depth: 'sota',
      summary:
        'Why PNG/JPEG fail on GPUs, decoding BC1/BC5/BC7/ASTC directly in fixed-function silicon, MikkTSpace Gram–Schmidt TBN normals, and the interactive filter lab.',
      terms: ['BC1 / BC5 / BC7', 'ASTC', 'bpp', 'MikkTSpace', 'Gram–Schmidt', 'Parallax Occlusion Mapping'],
      slides: [
        {
          id: 'gfx-c5-bc-tbn-svg',
          title: 'Random-Access BC1 Block Compression & TBN Basis',
          subtitle: 'GPUs never decompress PNG/JPEG into VRAM — every texel must decode in O(1) inside silicon.',
          tag: 'Diagram',
          visual: <BcAndTbnSvg />,
          notes: (
            <ol>
              <li><strong>BC1 / BC5 / BC7 (Desktop/Console):</strong> Fixed 4&times;4 blocks allow the TMU to jump straight to <em>any</em> pixel coordinate in <code>O(1)</code> arithmetic! Use <strong>BC7</strong> (8 bpp) for high-quality albedo, <strong>BC5</strong> (8 bpp) for normal maps (two crisp RG channels, reconstruct Z in shader!), and <strong>BC4</strong> (4 bpp) for roughness/AO masks.</li>
              <li><strong>ASTC (Mobile/Apple Silicon):</strong> Variable block sizes (4&times;4 up to 12&times;12) let artists dial quality from 8.0 bpp down to 0.89 bpp per texture!</li>
              <li><strong>TBN:</strong> Tangent-space normal maps look mostly light blue <code>(0.5, 0.5, 1.0)</code> because flat surface perturbations point along <code>+Z</code> (normal <code>N</code>).</li>
            </ol>
          ),
        },
        {
          id: 'gfx-c5-vram-and-tbn',
          title: 'VRAM Footprint Benchmarks & Orthonormal TBN Reconstruction',
          subtitle: 'Always match tangent generation with your baker (MikkTSpace) and keep handedness w.',
          tag: 'Benchmarks',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MetricChart
                title="GPU Memory for One 4096×4096 Texture + Full Mip Chain (MB)"
                defaultScale="linear"
                items={[
                  { label: 'RGBA8 Uncompressed (32 bpp)', value: 89.5, displayValue: '89.5 MB', tone: 'danger' },
                  { label: 'BC7 / BC5 / ASTC 4×4 (8 bpp)', value: 22.4, displayValue: '22.4 MB (4× smaller)', tone: 'ok' },
                  { label: 'BC1 / BC4 (4 bpp)', value: 11.2, displayValue: '11.2 MB (8× smaller)', tone: 'accent' },
                  { label: 'ASTC 6×6 (3.56 bpp)', value: 10.0, displayValue: '10.0 MB (9× smaller)', tone: 'teal' },
                ]}
                footnote="Because textures stay compressed in VRAM and L2 cache, BCn/ASTC saves 4–8× bandwidth on every single bilinear tap!"
              />
              <CodeWalkthrough
                title="BC5 Normal Reconstruction + Gram–Schmidt TBN"
                filename="tbn_normal.c"
                language="c"
                code={TBN_POM_CODE}
                steps={[
                  { title: 'Reconstruct unit Z from BC5', lines: [2, 3], explanation: 'Normal maps satisfy x²+y²+z²=1 with z ≥ 0; storing only RG doubles precision in 8 bpp!', tag: 'BC5' },
                  { title: 'Gram–Schmidt + handedness', lines: [6, 8], explanation: 'Vertex interpolation skews T relative to N; projecting out dot(T,N)*N restores 90° orthogonality.', tag: 'TBN' },
                ]}
              />
              <Callout kind="production" title="Steep Parallax Occlusion Mapping (POM)">
                When normal mapping alone looks flat at grazing angles, POM ray-marches a heightmap in tangent space (<code>V_ts</code>) to shift UVs inward — creating convincing self-occluding bricks and cobblestones using zero extra triangles!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Normal-map orientation pitfall:</strong> OpenGL/glTF expects <strong>+Y (up)</strong> green channel; DirectX/Unreal defaults to <strong>-Y (down)</strong> green channel. A flipped green channel makes every rivet and brick look inverted (poking in instead of out)!
            </p>
          ),
        },
        {
          id: 'gfx-c5-lab-slide',
          title: 'Interactive Lab: UV Footprint & Anisotropic Mipmap Filtering',
          subtitle: 'Tilt the floor to 78° and toggle Trilinear vs. Anisotropic to see why horizon textures blur.',
          tag: 'Lab',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MipmapAnisoFilterLab />
              <CheckQuestion
                prompt="Why do game engines use BC5 (two-channel RG) or BC7 instead of storing normal maps as smaller PNG files directly inside GPU VRAM?"
                options={[
                  { id: 'a', label: 'PNG only supports 1-bit monochrome images.' },
                  { id: 'b', label: 'PNG uses variable-length DEFLATE streams that cannot be random-accessed in O(1) per texel, whereas BCn/ASTC decode fixed 4×4 blocks straight in hardware TMUs.' },
                  { id: 'c', label: 'BC5 automatically applies anisotropic filtering with zero taps.' },
                  { id: 'd', label: 'PNG cannot store linear sRGB flags.' },
                ]}
                correctId="b"
                explanation="GPUs sample arbitrary UV coordinates out of order across millions of pixels. Fixed-size block formats (BCn/ASTC) support O(1) byte addressing, stay compressed in VRAM/L2 cache, and decode in dedicated silicon."
              />
            </div>
          ),
          notes: (
            <p>
              PNG/JPEG/KTX2-BasisU are great for <em>disk/network transport</em>; just remember they always transcode into GPU-native BCn or ASTC before rendering!
            </p>
          ),
        },
      ],
    },
  ],
};
