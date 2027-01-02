import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';
import { FrameBudgetBitmapOomLab } from './labs/FrameBudgetBitmapOomLab';

function BitmapExplosionSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Disk compressed JPEG (1.8 MB) exploding into 48 MB uncompressed ARGB_8888 bitmap in RAM versus 3 MB downsampled with inSampleSize=4"
    >
      <defs>
        <marker id="bmArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Why a 1.8 MB Photo Explodes Into 48 MB of Dirty RAM
      </text>

      {/* Compressed */}
      <rect x="28" y="64" width="186" height="122" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="121" y="94" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">JPEG / HEIC on Disk</text>
      <text x="121" y="122" textAnchor="middle" fontSize="22" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">1.8 MB</text>
      <text x="121" y="146" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">4000 × 3000 px</text>
      <text x="121" y="164" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Entropy-compressed</text>

      {/* Naive Decode */}
      <rect x="288" y="48" width="234" height="154" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.8" />
      <text x="405" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">Naive Full Decode (ARGB_8888)</text>
      <text x="405" y="114" textAnchor="middle" fontSize="24" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">48.0 MB</text>
      <text x="405" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">4000 × 3000 × 4 B/px</text>
      <text x="405" y="158" textAnchor="middle" fontSize="10.5" fill="var(--danger)">26.7× larger than disk file!</text>
      <text x="405" y="182" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Kills a 24 MB Extension instantly</text>

      {/* Downsampled */}
      <rect x="596" y="64" width="196" height="122" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="694" y="94" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Downsampled (÷4)</text>
      <text x="694" y="122" textAnchor="middle" fontSize="22" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">3.0 MB</text>
      <text x="694" y="146" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">1000 × 750 × 4 B/px</text>
      <text x="694" y="164" textAnchor="middle" fontSize="10" fill="var(--ok)">16× RAM savings! Zero loss!</text>

      <line x1="214" y1="125" x2="284" y2="125" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#bmArr)" />
      <text x="249" y="114" textAnchor="middle" fontSize="9.5" fill="var(--danger)">decode</text>
      <line x1="522" y1="125" x2="592" y2="125" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bmArr)" />
      <text x="557" y="114" textAnchor="middle" fontSize="9.5" fill="var(--ok)">1/16x</text>

      <text x="410" y="230" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Golden Rule: Decode images to the EXACT target View pixel size (never decode 12 MP into a 120×120 px avatar!).
      </text>
    </svg>
  );
}

const LRU_CACHE_CODE = `# Byte-budgeted image LRU cache (never count items—count decoded BYTES!)
from collections import OrderedDict

class BitmapLruCache:
    def __init__(self, max_bytes: int):
        self.max_bytes = max_bytes   # e.g., 1/8 of available memory budget
        self.used_bytes = 0
        self.entries = OrderedDict()  # key -> (bitmap_ref, byte_size)

    def put(self, key: str, bitmap_ref, width: int, height: int, bpp: int = 4):
        size_bytes = width * height * bpp
        if size_bytes > self.max_bytes // 2:
            return False  # Refuse single giant bitmap from evicting entire cache
        if key in self.entries:
            _, old_size = self.entries.pop(key)
            self.used_bytes -= old_size
        self.entries[key] = (bitmap_ref, size_bytes)
        self.used_bytes += size_bytes
        while self.used_bytes > self.max_bytes:
            _, (_, evicted_size) = self.entries.popitem(last=False)  # Evict LRU
            self.used_bytes -= evicted_size
        return True`;

export const bitmapMemoryAndOomTopic: Topic = {
  id: 'bitmap-memory-and-oom',
  number: '4.2',
  title: 'ARGB_8888 Bitmap Memory Math, GPU Buffers & OOM Prevention',
  summary:
    'Calculate exact uncompressed raster memory across pixel formats and mipmaps, prevent Jetsam/OOM crashes with target-size decoding (inSampleSize / ImageIO), build byte-budgeted LRU caches, and run the dual lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-4-2-1-bitmap-math',
      number: '4.2.1',
      title: 'ARGB_8888 Bitmap Memory Math & Pixel Formats',
      depth: 'mechanism',
      summary:
        'Why file size on disk lies to you during decoding, exact bytes-per-pixel math across ARGB_8888, RGB_565, RGBA_F16, and ASTC GPU textures, and why inSampleSize saves memory quadratically.',
      terms: ['ARGB_8888', 'RGB_565', 'RGBA_F16', 'inSampleSize', 'Mipmap', 'ImageIO Thumbnailing'],
      slides: [
        {
          id: 'm4-s7-explosion',
          title: 'Disk Size vs. Decoded RAM: The 26× Bitmap Surprise',
          subtitle: 'GPUs and screens need flat pixel grids, not compressed JPEG entropy streams.',
          tag: 'Primer',
          takeaway: 'Never estimate image memory from download KB—always compute width × height × bytesPerPixel.',
          visual: <BitmapExplosionSvg />,
          notes: (
            <>
              <p>
                A 12-megapixel phone photo compresses down to ~1.8 MB as a JPEG/HEIC file on disk. The instant your
                image decoder unpacks it into a displayable raster buffer using default <code>ARGB_8888</code> (4 bytes
                per pixel: Alpha, Red, Green, Blue), it consumes <code>4000 × 3000 × 4 = 48,000,000 bytes</code> (~45.8 MiB).
              </p>
              <p>
                Putting 20 naive photos into a feed gallery eats nearly <strong>1 GB of dirty RAM</strong>—triggering
                immediate OOM / Jetsam termination!
              </p>
            </>
          ),
        },
        {
          id: 'm4-s8-derivation',
          title: 'Exact Bitmap Memory Equations (Worked Step-by-Step)',
          subtitle: 'Downsampling by factor s cuts RAM quadratically (1 / s²), while mipmaps add 33%.',
          tag: 'Derivation',
          takeaway: 'Halving both dimensions cuts memory by 4×; dividing by 4 cuts memory by 16×!',
          visual: (
            <Derivation
              title="Uncompressed Bitmap Footprint Formula"
              steps={[
                {
                  label: '1. Raw Uncompressed Buffer',
                  tex: 'M = W \\cdot H \\cdot b \\quad \\text{(bytes)}',
                  note: 'W = pixel width, H = pixel height, b = bytes per pixel (4 for ARGB_8888, 2 for RGB_565, 8 for RGBA_F16).',
                },
                {
                  label: '2. Subsampling (inSampleSize = s)',
                  tex: 'M_s = \\left\\lfloor \\frac{W}{s} \\right\\rfloor \\cdot \\left\\lfloor \\frac{H}{s} \\right\\rfloor \\cdot b \\approx \\frac{M}{s^2}',
                  note: 'Quadratic savings! For a 4000×3000 photo with s = 4: 1000 × 750 × 4 = 3,000,000 B ≈ 2.86 MiB (16× less!).',
                },
                {
                  label: '3. With GPU Mipmap Pyramid',
                  tex: 'M_{\\text{mip}} = M \\cdot \\sum_{k=0}^{\\infty} \\left(\\frac{1}{4}\\right)^k = \\frac{4}{3}\\,M \\approx 1.333\\,M',
                  note: 'Each smaller mip level is 1/2 width × 1/2 height = 1/4 area; geometric series converges to exactly 4/3.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the pixel format interacts with color accuracy: use <code>RGB_565</code> (2 B/px)
                only for opaque low-gradient photos (banding appears on smooth skies), keep <code>ARGB_8888</code> (4
                B/px) as the default, and reserve <code>RGBA_F16</code> (8 B/px) strictly for HDR/P3 assets—it doubles
                RAM!
              </p>
            </>
          ),
        },
        {
          id: 'm4-s9-check',
          title: 'Retrieval Check: Bitmap Memory Calculation',
          subtitle: 'Verify the exact RAM cost of an HDR avatar before loading 15 of them.',
          tag: 'Check',
          takeaway: 'Check both dimensions and pixel format (bpp) before decoding into memory.',
          visual: (
            <CheckQuestion
              prompt="How much RAM does a single 2000 × 2000 pixel image occupy in RGBA_F16 format (8 bytes/pixel) with NO downsampling?"
              options={[
                { id: 'a', label: '4 MB (4,000,000 bytes)' },
                { id: 'b', label: '16 MB (16,000,000 bytes)' },
                { id: 'c', label: '2 MB (2,000,000 bytes)' },
                { id: 'd', label: '32 MB decimal (~30.5 MiB) — 2000 × 2000 × 8 bytes!' },
              ]}
              correctId="d"
              explanation="2000 × 2000 = 4,000,000 pixels. At 8 bytes per pixel (RGBA_F16, 16-bit float per channel), 4,000,000 × 8 = 32,000,000 bytes (32 MB decimal / ~30.5 MiB). Decoding directly to a 200×200 target thumbnail shrinks it 100× down to 320 KB!"
            />
          ),
          notes: (
            <>
              <p>
                On iOS, always use <code>CGImageSourceCreateThumbnailAtIndex</code> with{' '}
                <code>kCGImageSourceShouldCache: false</code> and <code>kCGImageSourceThumbnailMaxPixelSize</code> so
                the full 32 MB intermediate raster buffer is <em>never</em> even allocated!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-4-2-2-oom-prevention',
      number: '4.2.2',
      title: 'Byte-Budgeted Caches, Staff OOM Triage & Interactive Lab',
      depth: 'internals',
      summary:
        'Evict image caches by decoded bytes (never item count), understand Android Bitmap memory placement (Java vs. Native vs. HARDWARE), diagnose OOMs with LeakCanary / Memory Graph, and use the live lab.',
      terms: ['HARDWARE Bitmap', 'AHardwareBuffer', 'LRU Byte Budget', 'LeakCanary', 'Xcode Memory Graph', 'dumpsys meminfo'],
      slides: [
        {
          id: 'm4-s10-lru-code',
          title: 'Byte-Budgeted LRU Cache & Hardware Bitmaps',
          subtitle: 'Counting "max 50 images" crashes when a user loads 50 panoramas instead of 50 icons.',
          tag: 'Code Pattern',
          fragments: 2,
          takeaway: 'Always size in-memory caches by decoded byte weight and trim aggressively on OS memory warnings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Byte-Budgeted Bitmap LRU Cache"
                filename="bitmap_lru.py"
                language="python"
                code={LRU_CACHE_CODE}
                steps={[
                  {
                    title: 'Cap cache as fraction of RAM',
                    lines: [5, 6, 7, 8],
                    tag: 'Budget',
                    explanation:
                      'Typically allocate ~1/8 of process memory class (Android ActivityManager.memoryClass) or respond dynamically to onTrimMemory / didReceiveMemoryWarning.',
                  },
                  {
                    title: 'Guard against giant outliers',
                    lines: [10, 11, 12, 13],
                    tag: 'Guard',
                    explanation:
                      'Refusing one oversized bitmap stops it from wiping 40 useful thumbnails out of the hot cache.',
                  },
                  {
                    title: 'Evict oldest by byte total',
                    lines: [19, 20, 21],
                    tag: 'Evict',
                    explanation:
                      'Keep evicting least-recently-used entries until used_bytes drops back below max_bytes.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Android Bitmap Placement</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Android 8+ stores pixels in <strong>native memory</strong> (still tied to GC lifetime via
                      NativeAllocationRegistry). Use <code>Config.HARDWARE</code> (<code>AHardwareBuffer</code>) for
                      read-only textures so there is only 1 GPU copy!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Staff OOM Triage Toolkit</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Android:</strong> LeakCanary, <code>dumpsys meminfo</code>, Perfetto heap profiler.<br />
                      <strong>iOS:</strong> Xcode Memory Graph Debugger, <code>vmmap --summary</code>, MetricKit.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern image loaders (<strong>Coil 3</strong>, <strong>Glide</strong>, <strong>Kingfisher</strong>,{' '}
                <strong>Nuke</strong>) already implement byte-budgeted LRU caches, target-size downsampling, request
                cancellation when RecyclerView/LazyColumn cells scroll offscreen, and automatic trimming on memory
                warnings. Your job as a Staff engineer is verifying you never bypass them with raw{' '}
                <code>BitmapFactory.decodeStream()</code> or <code>UIImage(data:)</code>!
              </p>
            </>
          ),
        },
        {
          id: 'm4-s11-lab',
          title: 'Interactive Lab: 120 Hz Frame Budget & Bitmap OOM Math',
          subtitle: 'Drag UI/Render/GPU sliders against 120/90/60/10 Hz VSyncs, then tune inSampleSize and pixel format.',
          tag: 'Lab',
          takeaway: 'Use both tabs to feel the exact threshold where 0.5 ms extra drops FPS in half or 16× downsampling stops OOM.',
          visual: <FrameBudgetBitmapOomLab />,
          notes: (
            <>
              <p>
                Two quick lab checks:
              </p>
              <ol>
                <li>
                  On <strong>Frame Pipeline</strong>, set <code>120 Hz</code> and drag <em>UI Thread</em> from{' '}
                  <code>4.2 ms</code> to <code>5.4 ms</code> (keeping <code>RenderThread = 3.4 ms</code>)—watch total
                  cross <code>8.33 ms</code> and snap effective FPS right down to <strong>60 fps</strong>!
                </li>
                <li>
                  On <strong>Bitmap OOM Math</strong>, start with <code>4000 × 3000</code>, <code>ARGB_8888</code>,{' '}
                  <code>10 photos</code> (~458 MB danger!) and switch <code>inSampleSize</code> to <code>÷4</code>—watch
                  total plummet to <strong>28.6 MB</strong>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm4-s12-check',
          title: 'Retrieval Check: Production OOM Prevention',
          subtitle: 'Select the safest end-to-end architecture for an infinite-scroll photo feed.',
          tag: 'Check',
          takeaway: 'Combine target-size decoding, byte-budgeted LRU eviction, and offscreen request cancellation.',
          visual: (
            <CheckQuestion
              prompt="Which combination of techniques MOST reliably prevents OOM / Jetsam kills in an infinite-scroll feed showing 400×400 px thumbnails from 12 MP source photos?"
              options={[
                { id: 'a', label: 'Decode full 12 MP photos into RGBA_F16 and cache up to 100 entries in a static HashMap' },
                { id: 'b', label: 'Store full decoded bitmaps inside SavedStateHandle so they survive process death' },
                { id: 'c', label: 'Disable the LRU cache completely and re-download every image on every scroll frame' },
                { id: 'd', label: 'Downsample during decode to 400×400 px (inSampleSize / ImageIO thumbnail), cancel requests when cells scroll offscreen, and evict a byte-budgeted LRU cache on memory warnings' },
              ]}
              correctId="d"
              explanation="Decoding straight to the target 400×400 px size slashes memory ~75× per photo compared to 4000×3000. Cancelling offscreen requests prevents wasted bandwidth/RAM bursts, and byte-budgeted LRU eviction keeps total dirty memory flat regardless of scroll depth."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapters 1–4 of <strong>Book #50 Mobile Development</strong>! You now trace
                the entire mobile stack from kernel kills and hardware keys up through declarative UI graphs and
                120 Hz GPU pipelines.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
