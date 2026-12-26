import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { GeoPaymentsArchitectureLab } from './labs/GeoPaymentsArchitectureLab';

function VideoTranscodingDagSvg() {
  return (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="GOP-aligned video splitting and parallel Directed Acyclic Graph transcoding pipeline to CMAF HLS and DASH segments"
    >
      <defs>
        <marker id="vid-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vid-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="816" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Parallel Transcoding Directed Acyclic Graph (DAG): IDR Keyframe Split -&gt; ABR Ladder -&gt; CMAF CDN Origin
      </text>

      {/* Stage 1: Raw S3 */}
      <rect x="24" y="88" width="132" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="90" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Raw S3 Object
      </text>
      <text x="90" y="133" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Multipart upload
      </text>
      <text x="90" y="149" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        16 MB parts · ETag
      </text>

      <line x1="156" y1="130" x2="184" y2="130" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vid-arr)" />

      {/* Stage 2: GOP Splitter */}
      <rect x="190" y="88" width="144" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="262" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. GOP Splitter
      </text>
      <text x="262" y="133" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Split at IDR frames
      </text>
      <text x="262" y="149" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4 s closed GOP chunks
      </text>

      {/* Fanout lines to 3 parallel rungs */}
      <line x1="334" y1="130" x2="368" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vid-arr)" />
      <line x1="334" y1="130" x2="368" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vid-arr)" />
      <line x1="334" y1="130" x2="368" y2="184" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vid-arr)" />

      {/* Stage 3: Parallel Workers */}
      <rect x="374" y="56" width="218" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="483" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1080p @ 5 Mbps (H.264 / AV1)
      </text>
      <text x="483" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        GPU Worker Pool · seg_000..N
      </text>

      <rect x="374" y="110" width="218" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="483" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        720p @ 2.5 Mbps + 480p @ 1 Mbps
      </text>
      <text x="483" y="142" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Aligned --keyint=4s IDR boundaries
      </text>

      <rect x="374" y="164" width="218" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="483" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        360p @ 450 kbps + AAC Audio
      </text>
      <text x="483" y="196" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        CPU Spot Workers · low-bitrate rung
      </text>

      {/* Merge lines */}
      <line x1="592" y1="76" x2="628" y2="124" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vid-ok)" />
      <line x1="592" y1="130" x2="628" y2="130" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vid-ok)" />
      <line x1="592" y1="184" x2="628" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vid-ok)" />

      {/* Stage 4: CMAF + CDN */}
      <rect x="634" y="76" width="180" height="108" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="724" y="102" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. CMAF + Manifests
      </text>
      <text x="724" y="122" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Single .m4s fMP4 cache
      </text>
      <text x="724" y="139" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        HLS .m3u8 + DASH .mpd
      </text>
      <text x="724" y="158" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CDN Edge 95%+ Hit Rate
      </text>

      <rect x="24" y="216" width="790" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="419" y="236" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Result: A 60-min 4K upload (900 chunks) encodes across 100 parallel workers in ~45 seconds instead of 90 minutes!
      </text>
    </svg>
  );
}

function CdnTieringSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Multi-tier CDN caching architecture from Client Player through Edge PoP and Origin Shield to S3 Origin"
    >
      <defs>
        <marker id="cdn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="816" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--teal-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Multi-Tier Content Delivery Network (CDN): Keeping 2.5 Tbps Off S3 Origin
      </text>

      <rect x="28" y="64" width="166" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="111" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Client ABR Player
      </text>
      <text x="111" y="112" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        1. Fetch master.m3u8
      </text>
      <text x="111" y="130" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        2. Pick rung by Mbps
      </text>
      <text x="111" y="148" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        3. GET seg_004.m4s
      </text>

      <line x1="194" y1="123" x2="226" y2="123" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#cdn-arr)" />

      <rect x="232" y="64" width="192" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="328" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Edge PoP (RAM + NVMe)
      </text>
      <text x="328" y="112" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        92–96% Hit Ratio (&lt; 10 ms)
      </text>
      <text x="328" y="132" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Cache-Control: max-age=31536000
      </text>
      <text x="328" y="149" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        immutable content-hash URLs
      </text>

      <line x1="424" y1="123" x2="456" y2="123" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#cdn-arr)" />

      <rect x="462" y="64" width="176" height="118" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="550" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Origin Shield Tier
      </text>
      <text x="550" y="112" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Request Coalescing:
      </text>
      <text x="550" y="130" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1,000 misses -&gt; 1 S3 read
      </text>
      <text x="550" y="148" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Absorbs long-tail misses
      </text>

      <line x1="638" y1="123" x2="670" y2="123" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#cdn-arr)" />

      <rect x="676" y="64" width="136" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="744" y="90" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S3 Media Origin
      </text>
      <text x="744" y="112" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        &lt; 2% traffic hits S3
      </text>
      <text x="744" y="130" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        11-nines durability
      </text>
      <text x="744" y="148" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Multi-region bucket
      </text>
    </svg>
  );
}

export const videoStreamingAndPaymentsLedgerTopic: Topic = {
  id: 'video-streaming-and-payments-ledger',
  number: '8.2',
  title: 'Case Studies 3 & 4: Video Streaming Pipeline & Global Payments Ledger',
  summary:
    'Worked Staff/Principal blueprints for chunked S3 multipart upload, GOP-aligned parallel transcoding DAGs, HLS/DASH ABR segments with CMAF at CDN edges, and immutable Double-Entry Global Payments Ledgers with idempotent PSP execution, K-bucket hot-account sharding, T+1 three-way reconciliation, and the GeoPaymentsArchitectureLab.',
  status: 'ready',
  sections: [
    {
      id: 'video-upload-and-dag-transcoding',
      number: '8.2.1',
      title: 'Case Study 3: Video Upload, Chunking & Transcoding DAG',
      depth: 'concept',
      prerequisites: [
        'Section 1.1.2 (CDN & Object Storage Building Blocks)',
        'Section 1.2.3 (Object Blob Storage)',
        'Section 2.1.2 (Bandwidth & Storage Sizing)',
        'Section 5.1.2 (Async Task Pipelines)',
      ],
      summary:
        'Petabyte-scale egress sizing, pre-signed Simple Storage Service (S3) multipart upload with resumable part ETags, and Group of Pictures (GOP) keyframe-aligned parallel Directed Acyclic Graph (DAG) transcoding.',
      terms: ['S3 Multipart Upload', 'Transcoding DAG', 'GOP Keyframe Alignment', 'Adaptive Bitrate (ABR)'],
      slides: [
        {
          id: 'video-sizing-and-multipart-upload',
          title: 'Video Platform Scale & Pre-Signed S3 Multipart Uploads',
          subtitle:
            '500k daily uploads, 10 Petabytes (PB)/day Content Delivery Network (CDN) egress (2.5 Terabits per second (Tbps) peak), Simple Storage Service (S3) pre-signed Application Programming Interface (API) chunking, Group of Pictures (GOP) Directed Acyclic Graph (DAG) encoding, and Adaptive Bitrate (ABR) HTTP Live Streaming (HLS) / Dynamic Adaptive Streaming over HTTP (DASH)',
          tag: 'Case Study 3 · Basics & Sizing',
          fragments: 1,
          takeaway:
            'Never proxy gigabyte video uploads through stateless API servers; issue pre-signed S3 multipart URLs so mobile clients upload 16 MB parts directly with per-chunk resume.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Video Storage & Global Egress Capacity Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Daily Raw Ingest & Multi-Rung Encoded Storage',
                    tex: '\\text{Raw} = 500\\text{k uploads} \\times 500\\text{ MB} = 250\\text{ TB/day};\\quad \\text{Encoded} = 250\\text{ TB} \\times 3\\text{x (4 ABR rungs + 2 codecs)} = 750\\text{ TB/day}',
                    note: 'Terabytes (TB) accumulate to ~274 PB/year raw+encoded; cold uploads move to S3 Glacier / infrequent access after 90 days.',
                  },
                  {
                    label: 'Global Playback Egress Bandwidth',
                    tex: '\\text{Egress} = 50\\text{M views/day} \\times 200\\text{ MB} = 10\\text{ PB/day} \\implies \\frac{10^{16}\\text{ B} \\times 8}{86{,}400\\text{ s}} \\approx 925\\text{ Gbps avg}\\;(\\sim 2.5\\text{ Tbps peak})',
                    note: 'With 95% CDN Edge hit rate, S3 Origin serves only ~125 Gbps instead of 2.5 Tbps—saving millions per month in origin egress.',
                  },
                  {
                    label: 'Resumable Multipart Upload Protocol',
                    tex: '\\text{Parts} = \\left\\lceil \\frac{500\\text{ MB}}{16\\text{ MB/part}} \\right\\rceil = 32\\text{ parallel PUTs with MD5/SHA-256 ETag verification}',
                    note: 'API signs 32 pre-signed S3 URLs; client uploads directly to S3, retries only dropped parts, and commits CompleteMultipartUpload -> Kafka.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Why API Pods Must Stay Out of the Media Data Plane">
                  Streaming a 4 GB video through an application reverse proxy pins worker threads for minutes and exhausts
                  pod memory/network NICs. Pre-signed object URLs decouple the lightweight JSON control plane (auth,
                  metadata, quota) from the multi-gigabyte S3 data plane.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>deduplicated chunk hashing</strong> allows instant upload completion if the same
                creator re-uploads an identical clip or resumes after losing subway signal at part 19 of 32.
              </p>
            </>
          ),
        },
        {
          id: 'video-dag-gop-transcoding',
          title: 'GOP-Aligned Chunk Splitting & Parallel Transcoding DAG',
          subtitle:
            'Splitting at Instantaneous Decoder Refresh (IDR) keyframes for Graphics Processing Unit (GPU) / Central Processing Unit (CPU) encoding, Advanced Audio Coding (AAC) audio, and Common Media Application Format (CMAF)',
          tag: 'Case Study 3 · Pipeline Internals',
          fragments: 1,
          takeaway:
            'Splitting at IDR keyframes into 4 s closed GOPs unlocks 100× parallel transcoding speedups and guarantees glitch-free ABR bitrate switching across 1080p/720p/480p.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VideoTranscodingDagSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Unaligned Keyframes Break ABR Switching">
                  If <code>1080p</code> places an IDR keyframe at <code>t = 4.0 s</code> while <code>720p</code> places
                  its next keyframe at <code>t = 5.3 s</code>, a player dropping from 1080p to 720p mid-playback either
                  stalls or repeats 1.3 seconds of frames! Every transcoding worker MUST enforce identical closed-GOP
                  intervals (<code>--keyint=4s --no-scenecut</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Facebook (SVE) and Netflix (Cosmos) both moved from monolithic per-video encoding jobs to{' '}
                <strong>chunked GOP-level DAGs</strong>. A 2-hour movie splits into ~1,800 four-second chunks that fan
                out across idle spot GPU/CPU instances and finish encoding in under a minute!
              </p>
            </>
          ),
          references: [
            {
              label: 'SVE: Distributed Video Processing at Facebook Scale',
              authors: 'Qi Huang, Petchean Ang, Peter Knowles, et al.',
              venue: 'ACM SOSP',
              year: 2017,
              note: 'Demonstrates GOP-aligned chunking and parallel DAG workers cutting encoding latency by > 10×.',
            },
          ],
        },
      ],
    },
    {
      id: 'video-abr-cdn-and-edge',
      number: '8.2.2',
      title: 'Adaptive Bitrate Streaming (HLS/DASH) & Multi-Tier CDN Edge',
      depth: 'mechanism',
      prerequisites: [
        'Section 8.2.1 (Multipart Upload & Transcoding DAG)',
        'Section 1.1.2 (CDN Edge & Origin Shield)',
        'Section 4.1.2 (Request Coalescing / Singleflight)',
      ],
      summary:
        'Client MPEG-4 Part 14 (MP4) / CMAF segment fetching, Megabits per second (Mbps) buffer-based ABR state transitions, Edge Point of Presence (PoP) vs. Origin Shield request coalescing, and per-title encoding.',
      terms: ['HLS (RFC 8216)', 'MPEG-DASH', 'CMAF (.m4s)', 'Origin Shield'],
      slides: [
        {
          id: 'video-abr-and-cmaf',
          title: 'HLS/DASH Manifests, ABR Buffer Switching & CMAF Storage Savings',
          subtitle:
            'Serving Megabits per second (Mbps) MPEG-4 Part 14 (MP4) fragmented segments across Edge Point of Presence (PoP) servers with immutable Cache-Control and Time To Live (TTL) policies',
          tag: 'Case Study 3 · Mechanisms & SOTA',
          fragments: 1,
          takeaway:
            'CMAF shares one set of fragmented MP4 (.m4s) segments across both HLS and DASH manifests, halving origin storage and doubling CDN Edge cache hit rates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CdnTieringSvg />

              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Client ABR Player State Machine (4-Second Segment Loop)"
                  columns={['Player Metric', 'Current Value', 'ABR Decision']}
                  steps={[
                    {
                      label: 'Startup (Fast First Frame)',
                      summary: 'Player fetches master.m3u8 and starts at 480p (1 Mbps) so first video frame renders in < 400 ms.',
                      status: 'normal',
                      state: {
                        selected_rung: '480p @ 1.0 Mbps',
                        est_bandwidth: '6.2 Mbps (initial probe)',
                        buffer_ahead: '4.0 s',
                        segment_url: 'v42/480p/seg_001.m4s',
                      },
                    },
                    {
                      label: 'Step-Up (1080p Steady)',
                      summary: 'Measured download throughput exceeds 5 Mbps and buffer > 12 s -> upgrades cleanly at next 4 s IDR boundary.',
                      status: 'ok',
                      state: {
                        selected_rung: '1080p @ 5.0 Mbps',
                        est_bandwidth: '9.4 Mbps',
                        buffer_ahead: '16.0 s',
                        segment_url: 'v42/1080p/seg_005.m4s',
                      },
                    },
                    {
                      label: 'Cellular Tunnel Drop (ABR Rescue)',
                      summary: 'Throughput crashes to 1.4 Mbps; buffer drains toward 6 s -> player steps down to 480p at seg_012 to prevent rebuffer spinner.',
                      status: 'fault',
                      state: {
                        selected_rung: '480p @ 1.0 Mbps (step-down)',
                        est_bandwidth: '1.4 Mbps (tunnel!)',
                        buffer_ahead: '6.0 s (saving stall)',
                        segment_url: 'v42/480p/seg_012.m4s',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                2024–2026 SOTA video pipelines add <strong>Per-Title / Shot-Based Encoding</strong> (pioneered by
                Netflix): instead of forcing every video through a static bitrate ladder, complexity analysis assigns
                1.2 Mbps to flat animation at 1080p and 6.5 Mbps to fast-action sports, saving ~35% CDN egress at
                higher perceptual visual quality (VMAF).
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 8216: HTTP Live Streaming (HLS)',
              authors: 'R. Pantos, W. May',
              venue: 'IETF Informational',
              year: 2017,
              note: 'Specifies .m3u8 master/media playlists and fMP4/CMAF segment delivery over standard HTTP.',
            },
            {
              label: 'Per-Title Encode Optimization',
              authors: 'Jan De Cock, Zhi Li, et al. (Netflix Engineering)',
              venue: 'Netflix TechBlog',
              year: 2015,
              note: 'Demonstrates tailoring bitrate ladders per title complexity using perceptual quality curves.',
            },
          ],
        },
        {
          id: 'video-check-question',
          title: 'Retrieval Check: Video Upload, Transcoding DAG & CDN',
          subtitle: 'Verify multipart upload boundaries, GOP keyframe alignment, and CDN origin protection',
          tag: 'Check · Case Study 3',
          fragments: 0,
          takeaway:
            'Pre-signed S3 multipart chunks, IDR-aligned parallel DAG encoding, and CMAF segments behind Origin Shielding keep 2.5 Tbps egress scalable and glitch-free.',
          visual: (
            <CheckQuestion
              scenario="A video platform sees 4-hour encoding delays on 4K uploads, visible frame freezes whenever mobile viewers switch from 1080p to 480p, and origin S3 outages when viral videos premiere."
              prompt="Which architectural fix solves all three bottlenecks simultaneously?"
              correctId="c"
              options={[
                {
                  id: 'a',
                  label: 'Stream full 4 GB uploads through REST API pods to a single GPU ffmpeg process and disable CDN caching',
                  detail: 'Exhausts API pod sockets, serializes encoding for hours, and sends 100% traffic to S3.',
                },
                {
                  id: 'b',
                  label: 'Store separate MPEG-TS files for HLS and WebM files for DASH with variable scene-cut keyframes',
                  detail: 'Doubles CDN cache footprint and causes ABR switch glitches across mismatched keyframe boundaries.',
                },
                {
                  id: 'c',
                  label: 'Split uploads at fixed IDR GOP boundaries across a parallel DAG into shared CMAF (.m4s) segments behind a coalescing CDN Origin Shield',
                  detail: 'Parallelizes encoding, enforces aligned ABR switch points, halves cache footprint, and collapses viral origin misses.',
                },
                {
                  id: 'd',
                  label: 'Encode only 1080p and let mobile devices drop HTTP packets when cellular bandwidth falls below 5 Mbps',
                  detail: 'Forces continuous rebuffer stalls on constrained networks.',
                },
              ]}
              explanation="Splitting at fixed closed-GOP IDR boundaries allows parallel DAG encoding and glitch-free ABR switching; CMAF lets HLS and DASH share one cached .m4s segment set; and Origin Shield request coalescing collapses thundering-herd viral misses into one S3 read."
            />
          ),
          notes: (
            <>
              <p>
                Now let’s examine Case Study 4 — <strong>Global Double-Entry Payments Ledger</strong> — where data
                integrity and auditability are absolute invariants, and hot merchant flash sales require sub-ledger
                sharding.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'payments-double-entry-and-idempotency',
      number: '8.2.3',
      title: 'Case Study 4: Global Double-Entry Payments Ledger & Idempotency',
      depth: 'internals',
      prerequisites: [
        'Section 1.2.1 (ACID Relational OLTP)',
        'Section 3.2.1 (Idempotency-Key Leases)',
        'Section 3.2.2 (Transactional Outbox + CDC)',
        'Section 5.2.1 (Sagas & Avoiding 2PC Over External APIs)',
      ],
      summary:
        'Why mutable balance columns fail audits, the immutable double-entry invariant (ΣDebits = ΣCredits), integer minor-unit arithmetic (never IEEE-754 float), SQL ledger schema, and decoupling ACID DB transactions from external Payment Service Provider (PSP) HTTP calls.',
      terms: ['Double-Entry Ledger', 'Minor Units (BigInt)', 'Idempotency-Key', 'PSP Decoupling'],
      slides: [
        {
          id: 'payments-double-entry-schema',
          title: 'Double-Entry Ledger Invariant & Append-Only SQL Schema',
          subtitle:
            'Atomicity, Consistency, Isolation, Durability (ACID) Structured Query Language (SQL) accounting using exact United States Dollar (USD) integer cents—never Institute of Electrical and Electronics Engineers (IEEE) 754 floats—with Universally Unique Identifier (UUID) journal entries before calling any Payment Service Provider (PSP)',
          tag: 'Case Study 4 · Invariants & Schema',
          fragments: 1,
          takeaway:
            'Money is never created or destroyed inside a ledger: every transaction appends immutable balanced postings where Σ(debits) − Σ(credits) = 0 in exact integer minor units.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Immutable Double-Entry Ledger Schema (PostgreSQL / CockroachDB)"
                filename="payments_ledger.sql"
                language="sql"
                code={`CREATE TABLE accounts (
  account_id     UUID PRIMARY KEY,
  owner_id       UUID NOT NULL,
  currency       CHAR(3) NOT NULL,   -- ISO-4217: 'USD', 'EUR', 'JPY'
  account_type   TEXT NOT NULL,      -- 'ASSET' | 'LIABILITY' | 'CLEARING'
  cached_balance BIGINT NOT NULL DEFAULT 0 -- integer minor units (cents)
);

CREATE TABLE ledger_transactions (
  tx_id           UUID PRIMARY KEY,
  idempotency_key TEXT NOT NULL,
  merchant_id     UUID NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (merchant_id, idempotency_key)
);

CREATE TABLE ledger_postings (
  posting_id   UUID PRIMARY KEY,
  tx_id        UUID NOT NULL REFERENCES ledger_transactions(tx_id),
  account_id   UUID NOT NULL REFERENCES accounts(account_id),
  direction    TEXT NOT NULL CHECK (direction IN ('DEBIT', 'CREDIT')),
  amount_minor BIGINT NOT NULL CHECK (amount_minor > 0) -- NEVER FLOAT!
);
-- Invariant enforced per tx_id: SUM(DEBIT) == SUM(CREDIT)`}
                steps={[
                  {
                    title: 'Exact Integer Minor Units Eliminate Float Drift',
                    lines: [4, 6, 22],
                    tag: 'PRECISION',
                    explanation:
                      'In IEEE-754 floating point, 0.1 + 0.2 = 0.30000000000000004. Store integer minor units (cents: $10.50 -> 1050; JPY ¥100 -> 100) using currency exponent metadata.',
                  },
                  {
                    title: 'Merchant-Scoped Idempotency Key Constraint',
                    lines: [11, 12, 14],
                    tag: 'IDEMPOTENCY',
                    explanation:
                      'Enforcing UNIQUE (merchant_id, idempotency_key) at the database layer guarantees a retried checkout call never creates two financial journal transactions.',
                  },
                  {
                    title: 'Immutable Append-Only Postings (Zero UPDATE/DELETE)',
                    lines: [17, 18, 19, 20, 21, 24],
                    tag: 'AUDIT',
                    explanation:
                      'Refunds or reversals never overwrite past rows—they append a new reversing ledger_transaction! Every cent in cached_balance is provably reconstructible by summing ledger_postings.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="The Zero-Sum Conservation Law">
                  A payment of <code>$100.00</code> with a <code>$2.90</code> platform fee appends three postings inside
                  one ACID transaction: <strong>DEBIT</strong> <code>buyer_clearing: 10000</code>,{' '}
                  <strong>CREDIT</strong> <code>merchant_payable: 9710</code>, <strong>CREDIT</strong>{' '}
                  <code>platform_fee_revenue: 290</code>. Sum of debits (<code>10000</code>) strictly equals sum of
                  credits (<code>9710 + 290 = 10000</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why auditors and regulators reject mutable <code>UPDATE accounts SET balance = balance - 100</code>{' '}
                designs: if a bug or crash mutates a balance, there is no cryptographic or accounting proof of{' '}
                <em>where</em> the money went. Append-only double-entry postings create a complete, tamper-evident
                financial trail.
              </p>
            </>
          ),
        },
        {
          id: 'payments-psp-decoupling-and-sequence',
          title: 'Idempotent PSP Execution & Never Holding DB Locks Over HTTP',
          subtitle:
            'Decoupling Database (DB) locks from external Hypertext Transfer Protocol (HTTP) Payment Service Provider (PSP) calls while maintaining Payment Card Industry Data Security Standard (PCI-DSS) isolation',
          tag: 'Case Study 4 · Execution Safety',
          fragments: 1,
          takeaway:
            'Split every external PSP payment into three short steps: (1) local DB reserve commit, (2) external HTTP call with Idempotency-Key, (3) local DB settle or compensating reversal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Safe 3-Phase Checkout Across External PSP & Timeout Recovery"
                actors={[
                  { id: 'client', label: 'Checkout', sublabel: 'PCI Token' },
                  { id: 'pay', label: 'Payment Svc', sublabel: 'State Machine' },
                  { id: 'db', label: 'Ledger DB', sublabel: 'ACID SQL' },
                  { id: 'psp', label: 'External PSP', sublabel: 'Stripe/Adyen' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'pay',
                    label: 'POST /charges {Idempotency-Key: k9, $50}',
                    detail: 'Client sends tokenized card (PCI-DSS isolated vault) and client-generated idempotency key k9.',
                    cost: '1 ms',
                  },
                  {
                    from: 'pay',
                    to: 'db',
                    label: 'TX 1: INSERT intent(PROCESSING) + HOLD $50 -> COMMIT',
                    detail: 'Short (< 3 ms) local ACID transaction creates intent_id=pi_77 and closes DB connection BEFORE any network call.',
                    cost: '3 ms',
                  },
                  {
                    from: 'pay',
                    to: 'psp',
                    label: 'HTTP POST /psp/v1/charges (Idempotency-Key: pi_77)',
                    detail: 'Calls PSP with deterministic key pi_77; DB pool is completely free while PSP talks to Visa/Mastercard (~600 ms).',
                    cost: '600 ms',
                  },
                  {
                    from: 'psp',
                    to: 'pay',
                    label: 'FAULT: HTTP 504 Timeout after PSP charged card!',
                    detail: 'Payment Service does NOT assume failure or refund blindly—it retries with the same key pi_77 (or polls GET /charges/pi_77).',
                    cost: 'AMBIGUOUS',
                    kind: 'fault',
                  },
                  {
                    from: 'pay',
                    to: 'db',
                    label: 'TX 2: Confirm SUCCEEDED -> Post SETTLEMENT + COMMIT',
                    detail: 'Once PSP confirms pi_77 succeeded, TX 2 moves $50 from PENDING_HOLD to MERCHANT_PAYABLE and transitions intent to SUCCEEDED.',
                    cost: '3 ms',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why Open DB Transactions Across HTTP Calls Cause Cascading Outages">
                  If 200 concurrent checkouts hold PostgreSQL transactions open for a 2-second PSP slowdown, the entire
                  database connection pool (`max_connections = 200`) saturates—taking down unrelated reads, refunds, and
                  health checks across the whole payment platform.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also <strong>PCI-DSS scope reduction</strong>: raw 16-digit PANs (card numbers) enter an isolated
                vault/tokenizer edge proxy and never touch the Payment Service or Ledger DB—only opaque tokens (
                <code>tok_visa_4242</code>) travel through the ledger.
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Robust and Predictable APIs with Idempotency',
              authors: 'Brandur Leach (Stripe Engineering)',
              venue: 'Stripe Engineering Blog',
              year: 2017,
              note: 'Documents atomic state-machine phases + recovery points so database transactions never span external PSP RPCs.',
            },
          ],
        },
      ],
    },
    {
      id: 'payments-hot-shards-reconciliation-and-lab',
      number: '8.2.4',
      title: 'Hot-Account Sub-Ledger Sharding, T+1 Reconciliation & Interactive Lab',
      depth: 'sota',
      prerequisites: [
        'Section 8.2.3 (Double-Entry Ledger & PSP Decoupling)',
        'Section 4.2.2 (Hot-Key Write Sharding)',
        'Section 6.1.2 (Priority Load Shedding)',
      ],
      summary:
        'Breaking the single-row Transactions Per Second (TPS) lock wall with K-bucket sub-ledger sharding, Write-Ahead Log (WAL) batching engines (TigerBeetle), T+1 three-way Comma-Separated Values (CSV) / Foreign Exchange (FX) reconciliation, the GeoPaymentsArchitectureLab, and Chapter 8 synthesis check.',
      terms: ['Sub-Ledger Sharding', 'Hot Merchant Contention', 'T+1 Reconciliation', 'TigerBeetle'],
      slides: [
        {
          id: 'payments-hot-account-sharding-and-recon',
          title: 'Solving Hot Merchant Contention & T+1 Three-Way Reconciliation',
          subtitle:
            'Scaling past the Write-Ahead Log (WAL) single-row Transactions Per Second (TPS) ceiling via K-bucket sub-accounts, TigerBeetle batching, and daily Comma-Separated Values (CSV) / Foreign Exchange (FX) reconciliation',
          tag: 'Case Study 4 · SOTA & Failure Modes',
          fragments: 1,
          takeaway:
            'Shard hot merchant accounts into K sub-ledger buckets (scaling lock ceiling K×) and run automated T+1 three-way reconciliation across Internal Ledger, PSP reports, and Bank statements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Hot-Row Lock Ceiling & Sub-Ledger Sharding Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Single-Row Serial Lock Ceiling',
                    tex: '\\text{TPS}_{\\max}(K=1) = \\frac{1}{t_{\\text{lock}} + t_{\\text{fsync}}} = \\frac{1}{0.004\\text{ s}} = 250\\text{ TPS}',
                    note: 'Even on fast NVMe SSDs, updating one shared merchant balance row forces strict serial row locking: a 4,000 TPS flash sale creates a 16× queue collapse.',
                  },
                  {
                    label: 'K-Bucket Sub-Ledger Account Sharding',
                    tex: 'b = \\text{hash}(\\text{tx\\_id}) \\bmod K,\\quad K = 64 \\implies \\text{TPS}_{\\max} = 64 \\times 250 = 16{,}000\\text{ TPS}',
                    note: 'Each bucket acct_merchant#00..#63 handles only 4,000 / 64 = 62.5 TPS; a background sweeper periodically rolls buckets into acct_merchant_master.',
                  },
                  {
                    label: '2024–2026 SOTA: Dedicated Financial State Engines (TigerBeetle)',
                    tex: '\\text{Batch } 8{,}190\\text{ transfers / fsync} \\implies > 1{,}000{,}000\\text{ TPS on strict serializable 2-phase ledger}',
                    note: 'TigerBeetle batches thousands of 128-byte fixed double-entry transfers per Consensus/WAL fsync in RAM, eliminating general-purpose SQL lock overhead.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="T+1 Three-Way Reconciliation Pipeline">
                  Even with idempotent APIs, external PSP webhooks drop or FX settlement fees differ by cents. Every night
                  at <code>T+1</code>, a Spark/SQL reconciliation job joins (1) <strong>Internal Ledger Postings</strong>,
                  (2) <strong>PSP Settlement CSV/API</strong>, and (3) <strong>Bank Nostro Statement</strong>, routing
                  any penny discrepancy into an automated adjustment or human ops queue.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Note one subtle detail about <strong>sub-ledger sharding</strong>: it works cleanly for{' '}
                <em>inbound credits</em> (4,000 shoppers paying Amazon simultaneously). For <em>outbound payouts</em>{' '}
                requiring an exact single balance check (preventing overdraft), either keep payouts on the master
                account after periodic sweeps or maintain a shard-local floor threshold.
              </p>
            </>
          ),
          references: [
            {
              label: 'TigerBeetle: Financial Accounting Database Architecture',
              authors: 'Joran Dirk Greef et al.',
              venue: 'TigerBeetle Systems Documentation',
              year: 2024,
              note: 'Demonstrates fixed-size double-entry transfers, io_uring batching, and Viewstamped Replication for 1M+ TPS ledgering.',
            },
            {
              label: 'Designing Data-Intensive Applications (Chapter 11 & Consistency)',
              authors: 'Martin Kleppmann',
              venue: 'O’Reilly Media',
              year: 2017,
              note: 'Foundational treatment of idempotency, end-to-end exact-once semantics, and audit-log accounting.',
            },
          ],
        },
        {
          id: 'lab-geo-payments-architecture',
          title: 'Interactive Lab: Geospatial Dispatch & Double-Entry Ledger Sharding',
          subtitle:
            'Run Predict -> Observe -> Explain (POE) across Geohash boundary misses, H3 kRing(1) + Redis leases, single-row merchant lock collapse, and K=64 sub-ledger sharding',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'H3 kRing(1) + atomic NX leases eliminate geospatial boundary misses and double-bookings, while K-bucket sub-ledger sharding removes hot merchant row-lock walls.',
          visual: <GeoPaymentsArchitectureLab />,
          notes: (
            <>
              <p>
                Walk through all 4 presets starting at Step 0, and toggle <strong>Fence &amp; Idempotency Guard: OFF</strong>{' '}
                on presets 2 and 4 to verify how missing atomic leases or idempotency keys still corrupt correctness
                even when spatial indexing or sub-sharding scales throughput!
              </p>
            </>
          ),
        },
        {
          id: 'chapter-08-synthesis-check',
          title: 'Retrieval Check: Double-Entry Ledger & Chapter 8 Synthesis',
          subtitle: 'Synthesize double-entry invariants, PSP decoupling, hot-account sharding, and reconciliation',
          tag: 'Check · Chapter 8 Synthesis',
          fragments: 0,
          takeaway:
            'Immutable balanced postings (ΣDebits = ΣCredits), decoupled PSP state machines, K-bucket sub-ledger sharding, and T+1 reconciliation make global payments both fast and provably auditable.',
          visual: (
            <CheckQuestion
              scenario="During a flash sale, a global marketplace processes 4,000 card captures/sec for one flagship merchant. Previously, holding PostgreSQL transactions open across PSP calls exhausted DB pools, FLOAT rounding caused $14.20 daily drift, and updating the merchant’s single balance row stalled at 250 TPS."
              prompt="Which ledger architecture resolves the DB pool exhaustion, floating-point drift, and 250 TPS hot-row bottleneck?"
              correctId="b"
              options={[
                {
                  id: 'a',
                  label: 'Switch PostgreSQL isolation to READ UNCOMMITTED and store USD balances as DOUBLE PRECISION',
                  detail: 'Permits dirty reads/double-spends and preserves IEEE-754 rounding drift.',
                },
                {
                  id: 'b',
                  label: 'Append-only BIGINT minor-unit postings (ΣDebits = ΣCredits), 3-phase PSP decoupling with Idempotency-Key, K=64 merchant sub-accounts, and T+1 3-way reconciliation',
                  detail: 'Eliminates rounding drift, frees DB pools during PSP HTTP I/O, scales hot-row locks 64×, and catches external drift nightly.',
                },
                {
                  id: 'c',
                  label: 'Keep a single BEGIN...COMMIT open around the PSP HTTP call and retry failed calls with a fresh UUID',
                  detail: 'Exhausts connection pools on PSP latency spikes and double-charges customers on retry.',
                },
                {
                  id: 'd',
                  label: 'Update the merchant balance row in Redis only and skip double-entry journal postings',
                  detail: 'Destroys financial auditability and risks silent balance loss on cache eviction.',
                },
              ]}
              explanation="Using exact BIGINT minor units eliminates IEEE-754 rounding errors; appending balanced DEBIT/CREDIT postings preserves auditability; splitting local DB commits from external PSP HTTP calls with Idempotency-Keys prevents pool exhaustion and double-charges; sharding hot merchants into K=64 sub-accounts lifts the 250 TPS row-lock ceiling to 16,000 TPS; and T+1 three-way reconciliation verifies ledger, PSP, and bank agreement."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing all 8 chapters of the System Design track—spanning capacity &amp; tail
                latency math, contracts &amp; idempotency, caching &amp; multi-region failover, async messaging &amp;
                sagas, resilience &amp; shuffle-sharded cells, and 8 complete worked Staff/Principal blueprints!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
