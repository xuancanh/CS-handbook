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
  number: '9.2',
  title: 'Case Studies 3 & 4: Video Streaming Pipeline & Global Payments Ledger',
  summary:
    'Worked Staff/Principal blueprints for chunked S3 multipart upload, GOP-aligned parallel transcoding DAGs, HLS/DASH ABR segments with CMAF at CDN edges, and immutable Double-Entry Global Payments Ledgers with idempotent PSP execution, K-bucket hot-account sharding, T+1 three-way reconciliation, and the GeoPaymentsArchitectureLab.',
  status: 'ready',
  sections: [
    {
      id: 'video-upload-and-dag-transcoding',
      number: '9.2.1',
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
          id: 'video-pipeline-motivating-primer',
          title: 'Why Raw 4K Uploads Break API Pods & Media Pipeline Vocabulary',
          subtitle:
            'Decoupling control plane from data plane, a 4-second GOP parallel DAG trace, and streaming vocabulary',
          tag: 'Case Study 3 · Motivating Primer',
          fragments: 1,
          takeaway:
            'Proxying gigabyte video uploads through API pods exhausts sockets and restarting on drop wastes bandwidth; pre-signed chunked uploads + 4-second DAG transcoding solve both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Motivating Problem: Raw 4K Upload &amp; 3G Playback
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Suppose a creator uploads a <strong>2 GB raw 4K file</strong> from a train. Streaming 2 GB through
                    stateless API servers pins worker threads for minutes and fails completely if signal drops at 80%.
                    Meanwhile, a viewer on a <code>1.5 Mbps</code> 3G phone cannot play a raw <code>20 Mbps</code> 4K
                    stream without freezing.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Worked DAG Transcoding Trace
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Upload <code>16 MB</code> chunks directly to S3 with per-part resume. Then split <strong>1 video</strong>{' '}
                    at fixed <strong>4-second</strong> keyframe boundaries (e.g., 15 chunks for a 1-minute clip) and fan
                    out across <strong>4 quality rungs</strong> (<code>1080p</code>, <code>720p</code>,{' '}
                    <code>480p</code>, <code>360p</code>) in a parallel worker <strong>DAG</strong>!
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Media Upload &amp; Transcoding Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.48,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Multipart Upload &amp; ETag:</strong> Splitting big files into independent chunks uploaded
                      in parallel; each chunk returns a checksum <code>ETag</code> for resume verification.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Control Plane vs Data Plane:</strong> Lightweight API metadata/auth signing (control)
                      separated from heavy gigabyte media transfers direct to S3 (data).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>DAG (Directed Acyclic Graph):</strong> Dependency pipeline fanning out independent chunk
                      encodes across parallel GPU/CPU workers with no cycles.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>GOP &amp; IDR Keyframe:</strong> Group of Pictures (fixed 4 s chunk) starting with an
                      Instantaneous Decoder Refresh full image so players switch rungs cleanly.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>ABR (Adaptive Bitrate):</strong> Player logic automatically switching between 1080p/480p/360p
                      segments as network bandwidth fluctuates.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>CMAF / fMP4 &amp; HLS / DASH:</strong> Common Media Application Format fragmented MP4 (
                      <code>.m4s</code>) shared by Apple HLS (<code>.m3u8</code>) and MPEG-DASH (<code>.mpd</code>).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>PB / Tbps:</strong> Petabyte (<code>1,000 TB</code> storage) and Terabits per second (
                      <code>1,000 Gbps</code> global streaming egress).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Video platforms live or die by keeping gigabyte media streams off stateless application servers and
                converting monolithic encoding jobs into parallel chunk pipelines. A raw <code>2 GB</code> 4K file cannot
                traverse API reverse proxies without exhausting worker threads, and a <code>1.5 Mbps</code> 3G phone
                will buffer endlessly on a 20 Mbps raw stream.
              </p>
              <p>
                The worked trace shows the two-step fix: upload 16 MB parts straight to S3 using{' '}
                <strong>Multipart Upload</strong> + <strong>ETag</strong> verification (separating{' '}
                <strong>Control Plane vs Data Plane</strong>), then slice 1 video at <strong>4-second</strong>{' '}
                <strong>IDR Keyframe</strong> boundaries across 4 <strong>ABR</strong> quality rungs in a parallel{' '}
                <strong>DAG</strong>. Packaging outputs as shared <strong>CMAF / fMP4</strong> segments serves both{' '}
                <strong>HLS</strong> and <strong>DASH</strong> players at <strong>PB / Tbps</strong> scale.
              </p>
            </>
          ),
        },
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

              <div className="panel-box">
                <div className="panel-box-title">On-Canvas Upload Protocol &amp; Storage Terms</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 0.9rem',
                    fontSize: '0.78rem',
                    lineHeight: 1.48,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>PUT &amp; MD5/SHA-256:</strong> HTTP upload verb writing each 16 MB chunk straight to S3;
                    cryptographic hashes (<code>MD5/SHA-256</code>) verify chunk integrity via ETag.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>CompleteMultipartUpload &amp; Kafka:</strong> Final S3 API call stitching parts into one
                    immutable object, emitting a <code>Kafka</code> event to launch transcoding.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>NICs &amp; S3 Glacier:</strong> Server Network Interface Cards (protected from proxy upload
                    saturation) and cold archival object storage (<code>S3 Glacier</code>) cutting costs after 90 days.
                  </div>
                </div>
              </div>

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
                Walk all three <strong>Derivation</strong> steps carefully. Step 1 (Storage): 500k daily uploads × 500 MB
                average = <code>250 TB/day</code> raw; encoding 4 ABR rungs across 2 codecs adds ~3× ={' '}
                <code>750 TB/day</code> (~274 PB/year), so cold videos tier to <strong>S3 Glacier</strong> after 90
                days. Step 2 (Egress): 50M views × 200 MB = <code>10 PB/day</code> (<code>925 Gbps</code> avg,{' '}
                <code>2.5 Tbps</code> peak), where a 95% CDN Edge hit ratio keeps S3 origin traffic at ~125 Gbps.
              </p>
              <p>
                Step 3 (Multipart Protocol): a 500 MB file splits into 32 parallel 16 MB HTTP <code>PUT</code>s signed by
                the API with <code>MD5/SHA-256</code> ETag checks; if subway signal drops on part 19, only part 19
                retries before <code>CompleteMultipartUpload</code> emits a <strong>Kafka</strong> job. As the
                data-plane callout warns, keeping API pods out of byte streaming protects pod memory and{' '}
                <strong>NICs</strong> from multi-minute proxy stalls.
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

              <div className="panel-box">
                <div className="panel-box-title">On-Canvas Codec, Flag &amp; Container Terms</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 0.9rem',
                    fontSize: '0.78rem',
                    lineHeight: 1.48,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>H.264 / AV1 &amp; GPU:</strong> Universal compatibility codec (<code>H.264</code>) vs.
                    high-compression royalty-free codec (<code>AV1</code>) encoded in parallel on <code>GPU</code>{' '}
                    worker pools.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>seg_000..N &amp; --keyint=4s:</strong> Sequential 4 s chunk outputs;{' '}
                    <code>--keyint=4s</code> forces every rung to emit a matching IDR keyframe every 4 seconds.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>AAC &amp; .m4s:</strong> Advanced Audio Coding track multiplexed alongside CMAF fragmented
                    MP4 media chunks (<code>.m4s</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>.m3u8 &amp; .mpd:</strong> HLS text playlist manifest (<code>.m3u8</code>) and MPEG-DASH
                    XML manifest (<code>.mpd</code>) pointing to the same <code>.m4s</code> files.
                  </div>
                </div>
              </div>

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
                Walk all four stages of <strong>VideoTranscodingDagSvg</strong> left to right. Stage 1 ingests the{' '}
                <strong>Raw S3 Object</strong> assembled from 16 MB multipart chunks. Stage 2 runs a fast{' '}
                <strong>GOP Splitter</strong> at IDR keyframes to slice the video into independent 4-second closed-GOP
                segments. Stage 3 fans those chunks out across parallel worker pools: <strong>GPU</strong> workers encode
                high rungs (<code>1080p @ 5 Mbps</code> H.264/AV1 and <code>720p/480p</code> with{' '}
                <code>--keyint=4s</code>) into <code>seg_000..N</code>, while CPU spot workers handle{' '}
                <code>360p @ 450 kbps</code> plus <strong>AAC</strong> audio.
              </p>
              <p>
                Stage 4 packages all rungs into single-copy <strong>CMAF</strong> <code>.m4s</code> segments referenced
                by both HLS <code>.m3u8</code> and DASH <code>.mpd</code> manifests—achieving 95%+ CDN hit rates and
                turning a 90-minute sequential 4K encode (900 chunks) into ~45 seconds across 100 workers. Remember the
                pitfall callout: disabling scene-cut drift via <code>--keyint=4s --no-scenecut</code> ensures ABR switches
                never freeze or repeat frames.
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
      number: '9.2.2',
      title: 'Adaptive Bitrate Streaming (HLS/DASH) & Multi-Tier CDN Edge',
      depth: 'mechanism',
      prerequisites: [
        'Section 9.2.1 (Multipart Upload & Transcoding DAG)',
        'Section 1.1.2 (CDN Edge & Origin Shield)',
        'Section 4.1.2 (Request Coalescing / Singleflight)',
      ],
      summary:
        'Client MPEG-4 Part 14 (MP4) / CMAF segment fetching, Megabits per second (Mbps) buffer-based ABR state transitions, Edge Point of Presence (PoP) vs. Origin Shield request coalescing, and per-title encoding.',
      terms: ['HLS (RFC 8216)', 'MPEG-DASH', 'CMAF (.m4s)', 'Origin Shield'],
      slides: [
        {
          id: 'video-abr-cdn-primer',
          title: 'Why Commuter Bandwidth Swings & Viral Premieres Break Naive CDNs',
          subtitle:
            'Mid-train 25 Mbps -> 1.5 Mbps step-down trace, 100-PoP Origin Shield coalescing, and edge caching vocabulary',
          tag: 'Case Study 3 · ABR & CDN Primer',
          fragments: 1,
          takeaway:
            'ABR players prevent rebuffer stalls by stepping down quality at 4 s segment boundaries, while an Origin Shield collapses hundreds of simultaneous PoP cache misses into a single S3 read.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Trace 1: 25 Mbps -&gt; 1.5 Mbps Mid-Train Drop
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    A viewer starts streaming <code>1080p @ 5 Mbps</code> on 5G (<code>25 Mbps</code>). As the train
                    enters a tunnel, speed drops to <code>1.5 Mbps</code>. Instead of freezing, the player reads{' '}
                    <code>master.m3u8</code> and switches from <code>1080p</code> to <code>480p @ 1 Mbps</code> at the
                    very next <strong>4 s</strong> segment boundary!
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Trace 2: 100 Edge PoP Misses -&gt; 1 Origin Fetch
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    When a viral premiere drops, <strong>100 global Edge PoPs</strong> miss on{' '}
                    <code>seg_001.m4s</code> in the same millisecond. Without protection, 100 concurrent fetches slam
                    origin storage. Placing an <strong>Origin Shield</strong> in front coalesces all 100 misses into{' '}
                    <strong>1 S3 Origin read</strong>.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup CDN &amp; ABR Playback Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.48,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>PoP (Point of Presence):</strong> Regional CDN edge server close to end users caching hot
                      video segments in RAM and flash storage.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>NVMe:</strong> Non-Volatile Memory Express—ultra-fast local SSD drives inside Edge PoPs
                      serving 92–96% of segment hits under 10 ms.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Origin Shield:</strong> Dedicated mid-tier cache sitting between global Edge PoPs and S3
                      Origin to absorb viral and long-tail misses.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Request Coalescing:</strong> Singleflight deduplication collapsing thousands of identical
                      concurrent cache-miss requests into one upstream S3 read.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>11-Nines Durability:</strong> <code>99.999999999%</code> annual data survival guarantee
                      on S3 object storage across multiple availability zones.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>master.m3u8:</strong> Top-level HLS manifest listing every bitrate rung and resolution so
                      the player selects chunks dynamically.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Playback scale faces two distinct failure modes: last-mile wireless volatility and origin thundering
                herds. In Trace 1, a commuter’s bandwidth collapses from <code>25 Mbps</code> to <code>1.5 Mbps</code>{' '}
                inside a tunnel; because every quality rung shares aligned 4-second IDR keyframes, the player cleanly
                steps down from <code>1080p</code> to <code>480p</code> on the next segment fetch instead of stalling
                with a buffering spinner.
              </p>
              <p>
                In Trace 2, 100 global Edge <strong>PoPs</strong> missing simultaneously on a premiere would hammer S3
                origin bandwidth. Inserting an <strong>Origin Shield</strong> tier with{' '}
                <strong>Request Coalescing</strong> collapses 100 PoP misses into 1 S3 read, while{' '}
                <strong>NVMe</strong> edge caches, <code>master.m3u8</code> playlists, and{' '}
                <strong>11-nines durability</strong> keep origin traffic under 2%.
              </p>
            </>
          ),
        },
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
                Walk across <strong>CdnTieringSvg</strong> from left to right: the <strong>Client ABR Player</strong>{' '}
                fetches <code>master.m3u8</code>, picks a bitrate rung, and requests <code>seg_004.m4s</code>.{' '}
                <strong>Edge PoP (RAM + NVMe)</strong> serves 92–96% of requests in &lt; 10 ms using immutable
                content-hashed URLs (<code>Cache-Control: max-age=31536000</code>). On cache misses, the{' '}
                <strong>Origin Shield Tier</strong> applies request coalescing (1,000 misses -&gt; 1 S3 read), keeping
                &lt; 2% of traffic on the 11-nines <strong>S3 Media Origin</strong>.
              </p>
              <p>
                Now walk the three <strong>StateTrace</strong> steps: (1) <em>Startup</em> begins at 480p @ 1.0 Mbps for
                &lt; 400 ms time-to-first-frame; (2) <em>Step-Up</em> climbs to 1080p @ 5.0 Mbps once bandwidth hits 9.4
                Mbps and buffer_ahead reaches 16.0 s; (3) <em>Cellular Tunnel Drop</em> rescues playback at{' '}
                <code>seg_012.m4s</code> when throughput crashes to 1.4 Mbps, dropping to 480p with 6.0 s buffer intact.
                SOTA <strong>Per-Title Encoding</strong> further tailors ladders per shot complexity (VMAF), cutting
                egress ~35%.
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
                Option <strong>c</strong> resolves every symptom in the scenario: fixed closed-GOP IDR splitting unlocks
                parallel DAG encoding and clean ABR switching, shared CMAF <code>.m4s</code> segments halve cache
                footprint across HLS/DASH, and a coalescing CDN Origin Shield shields S3 during viral premieres. Options{' '}
                <strong>a</strong>, <strong>b</strong>, and <strong>d</strong> fail due to serialized encoding,
                mismatched keyframes/doubled caches, and unadaptive stalling. Next: Case Study 4 on Global Double-Entry
                Payments!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'payments-double-entry-and-idempotency',
      number: '9.2.3',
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
          id: 'payments-double-entry-primer',
          title: 'Why Mutable Balances & Floats Break Money + Ledger Vocabulary',
          subtitle:
            'Auditability vs. in-place balance updates, IEEE-754 drift, a worked $100.00 posting trace, and payments terminology',
          tag: 'Case Study 4 · Motivating Primer',
          fragments: 1,
          takeaway:
            'Updating balance = balance - 100 erases audit history and binary floats lose pennies; represent money in integer minor units and append immutable zero-sum DEBIT/CREDIT rows.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Motivating Problem: Mutable Rows &amp; Float Math
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Running <code>UPDATE accounts SET balance = balance - 100</code> overwrites past state, leaving
                    zero proof of <em>where</em> money moved if a bug strikes. Worse, storing dollars as{' '}
                    <code>IEEE-754</code> floats breaks exact arithmetic because{' '}
                    <code>0.1 + 0.2 = 0.30000000000000004</code>!
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Worked $100.00 Ledger Posting
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Store <code>$100.00</code> as integer cents: <code>amount_minor = 10000</code>. Inside one{' '}
                    <strong>ACID</strong> transaction, append two immutable postings: <strong>DEBIT</strong>{' '}
                    <code>buyer -10000</code> and <strong>CREDIT</strong> <code>seller +10000</code>. Sum ={' '}
                    <code>0</code>—every cent is conserved and auditable forever.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Payments &amp; Accounting Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.48,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Double-Entry Bookkeeping:</strong> Accounting invariant requiring every transaction to
                      record equal and opposite postings whose net sum is zero.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>DEBIT / CREDIT:</strong> Directional journal legs—money flowing out of a source account
                      paired with money flowing into destination accounts.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Minor Units &amp; ISO-4217:</strong> Smallest currency integer (<code>10000</code> cents
                      for <code>$100.00</code>) paired with 3-letter currency codes (<code>USD</code>, <code>EUR</code>,{' '}
                      <code>JPY</code>).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>IEEE-754:</strong> Binary floating-point number representation whose base-2 rounding makes
                      it unsafe for decimal financial balances.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>PSP (Payment Service Provider):</strong> External card acquirer/processor (Stripe, Adyen)
                      talking to Visa/Mastercard networks over HTTP.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>PCI-DSS Vault:</strong> Isolated compliance boundary encrypting raw card numbers into
                      opaque tokens so ledger services never touch PANs.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Idempotency-Key &amp; ACID:</strong> Client retry token preventing duplicate charges,
                      paired with all-or-nothing SQL transaction durability.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before inspecting SQL tables and external payment retries, anchor the two non-negotiable rules of
                financial engineering. First, never mutate a balance column in place—when regulators or merchants ask
                why a balance changed, an overwritten number proves nothing. Second, never store money in{' '}
                <strong>IEEE-754</strong> floats where <code>0.1 + 0.2 !== 0.3</code> silently bleeds pennies across
                millions of transactions.
              </p>
              <p>
                In the worked <code>$100.00</code> example, we convert dollars into integer <strong>Minor Units</strong>{' '}
                (<code>amount_minor = 10000</code> under <strong>ISO-4217</strong> <code>USD</code>) and append two
                immutable <strong>Double-Entry Bookkeeping</strong> rows inside one <strong>ACID</strong> commit:{' '}
                <strong>DEBIT</strong> buyer <code>-10000</code> and <strong>CREDIT</strong> seller <code>+10000</code>,
                summing strictly to <code>0</code>. The vocabulary box also defines <strong>PSP</strong>,{' '}
                <strong>PCI-DSS Vault</strong>, and <strong>Idempotency-Key</strong> for the upcoming slides.
              </p>
            </>
          ),
        },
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
                Walk all three SQL tables in <code>payments_ledger.sql</code>. First, <code>accounts</code> stores{' '}
                <code>CHAR(3)</code> ISO-4217 currencies and a <code>BIGINT cached_balance</code> in exact integer minor
                units. Second, <code>ledger_transactions</code> enforces <code>UNIQUE (merchant_id, idempotency_key)</code>{' '}
                at the database layer so retried checkouts never double-post. Third, <code>ledger_postings</code>{' '}
                constrains <code>direction</code> to <code>DEBIT</code> or <code>CREDIT</code> with strictly positive{' '}
                <code>BIGINT amount_minor</code>—zero <code>UPDATE</code> or <code>DELETE</code> operations are allowed;
                refunds append reversing transactions.
              </p>
              <p>
                Walk the three annotated steps (Precision, Idempotency, Audit) and then check the{' '}
                <strong>Zero-Sum Conservation Law</strong> callout: a <code>$100.00</code> payment with a{' '}
                <code>$2.90</code> fee commits <strong>DEBIT</strong> <code>buyer_clearing: 10000</code> against{' '}
                <strong>CREDIT</strong> <code>merchant_payable: 9710</code> + <strong>CREDIT</strong>{' '}
                <code>platform_fee_revenue: 290</code>, conserving <code>10000 == 10000</code>.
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

              <div className="panel-box">
                <div className="panel-box-title">On-Canvas PSP &amp; Timeout Vocabulary</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 0.9rem',
                    fontSize: '0.78rem',
                    lineHeight: 1.48,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>PENDING_HOLD:</strong> Temporary reserve clearing account holding authorized funds while the
                    external PSP network call is in flight.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>MERCHANT_PAYABLE:</strong> Destination liability account credited once settlement confirms
                    that funds are owed to the merchant.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>HTTP 504:</strong> Gateway Timeout—ambiguous network failure where the upstream PSP may
                    have already charged the card before the response dropped.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>PSP (Payment Service Provider):</strong> External processor (Stripe/Adyen) handling card
                    network authorization and settlement over ~600 ms HTTP calls.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why Open DB Transactions Across HTTP Calls Cause Cascading Outages">
                  If 200 concurrent checkouts hold PostgreSQL transactions open for a 2-second PSP slowdown, the entire
                  database connection pool (<code>max_connections = 200</code>) saturates—taking down unrelated reads,
                  refunds, and health checks across the whole payment platform.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all five steps of the <strong>SequenceDiagram</strong>. Step 1 (1 ms): Checkout submits a PCI-DSS
                vault token and <code>Idempotency-Key: k9</code>. Step 2 (3 ms): <code>TX 1</code> commits{' '}
                <code>PROCESSING</code> intent <code>pi_77</code> plus a <code>$50</code> reserve in{' '}
                <code>PENDING_HOLD</code>, then immediately closes the DB transaction before touching the network. Step
                3 (600 ms): Payment Service sends <code>POST /psp/v1/charges</code> with deterministic key{' '}
                <code>pi_77</code> to the external <strong>PSP</strong> while the DB connection pool stays completely
                idle.
              </p>
              <p>
                Step 4 models an ambiguous <strong>HTTP 504</strong> timeout after the card was charged: instead of
                assuming failure, Payment Service safely retries using the same <code>pi_77</code> key or polls{' '}
                <code>GET /charges/pi_77</code>. Step 5 (3 ms): <code>TX 2</code> settles <code>$50</code> from{' '}
                <code>PENDING_HOLD</code> into <code>MERCHANT_PAYABLE</code> and marks <code>SUCCEEDED</code>. As the
                pitfall callout notes, wrapping HTTP calls inside SQL transactions starves <code>max_connections</code>,
                and PCI-DSS tokenization keeps raw PANs out of core services.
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
      number: '9.2.4',
      title: 'Hot-Account Sub-Ledger Sharding, T+1 Reconciliation & Interactive Lab',
      depth: 'sota',
      prerequisites: [
        'Section 9.2.3 (Double-Entry Ledger & PSP Decoupling)',
        'Section 4.2.2 (Hot-Key Write Sharding)',
        'Section 6.1.2 (Priority Load Shedding)',
      ],
      summary:
        'Breaking the single-row Transactions Per Second (TPS) lock wall with K-bucket sub-ledger sharding, Write-Ahead Log (WAL) batching engines (TigerBeetle), T+1 three-way Comma-Separated Values (CSV) / Foreign Exchange (FX) reconciliation, the GeoPaymentsArchitectureLab, and Chapter 9 synthesis check.',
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

              <div className="panel-box">
                <div className="panel-box-title">On-Canvas Sharding, Engine &amp; Reconciliation Terms</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 0.9rem',
                    fontSize: '0.78rem',
                    lineHeight: 1.48,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>TPS_max(K=1), t_lock &amp; t_fsync:</strong> Serial throughput ceiling on one unsharded row
                    governed by row lock hold time (<code>t_lock</code>) + WAL disk flush time (<code>t_fsync</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>hash(tx_id) mod K:</strong> Deterministic shard router distributing writes evenly across{' '}
                    <code>K</code> merchant sub-accounts (<code>#00..#63</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>TigerBeetle &amp; Strict Serializable:</strong> Purpose-built double-entry database batching
                    fixed-size transfers per fsync under the strongest serializable transaction guarantee.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>FX &amp; T+1:</strong> Foreign Exchange currency conversion fees and next-business-day
                    settlement cycle (Trade date + 1 day).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Bank Nostro Statement &amp; Spark/SQL:</strong> Our platform’s authoritative bank account
                    statement reconciled nightly against ledger + PSP data using distributed <code>Spark/SQL</code>{' '}
                    batch joins.
                  </div>
                </div>
              </div>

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
                Walk all three <strong>Derivation</strong> steps. Step 1: updating a single merchant row serially with{' '}
                <code>t_lock + t_fsync = 0.004 s</code> caps throughput at <code>TPS_max(K=1) = 250 TPS</code>—a 4,000
                TPS flash sale creates a 16× queue collapse. Step 2: routing via <code>hash(tx_id) mod 64</code> across{' '}
                <code>K = 64</code> sub-ledger buckets raises the ceiling 64× to <code>16,000 TPS</code> (just 62.5
                TPS per bucket), while a periodic sweeper rolls credits into the master account (keeping outbound
                overdraft checks on the swept master balance).
              </p>
              <p>
                Step 3 highlights SOTA <strong>TigerBeetle</strong>, which batches 8,190 fixed-size transfers per
                consensus/WAL fsync under <strong>Strict Serializable</strong> semantics for &gt; 1M TPS. Finally, walk
                the <strong>T+1 Three-Way Reconciliation</strong> callout: every night, a <strong>Spark/SQL</strong> job
                joins (1) Internal Ledger Postings, (2) PSP Settlement CSV/API, and (3) the{' '}
                <strong>Bank Nostro Statement</strong> to catch dropped webhooks or <strong>FX</strong> rounding cents.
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
                Walk through all 4 presets of <strong>GeoPaymentsArchitectureLab</strong> starting at Step 0 (Predict)
                before stepping forward: (1) <em>Geohash-6 Single Cell</em> shows a rider 60 m from border{' '}
                <code>9q8yyk</code> missing a driver 120 m away in <code>9q8yym</code>; (2) <em>H3 Hex kRing(1) + Lock</em>{' '}
                scans 7 equidistant hexes and acquires a Redis <code>SET NX PX 15000</code> lease to meet the 100 ms
                SLO; (3) <em>Hot Merchant Row Lock</em> hits the 250 TPS lock wall under a 4,000 TPS flash sale; and
                (4) <em>Sub-Ledger Sharding (SOTA)</em> spreads writes across <code>K=64</code> buckets at 62.5 TPS
                each.
              </p>
              <p>
                Toggle <strong>Fence &amp; Idempotency Guard: OFF</strong> on Presets 2 and 4 to observe how scaling
                throughput still fails correctness (double-booked drivers or duplicate webhook charges) without atomic
                leases and idempotency keys.
              </p>
            </>
          ),
        },
        {
          id: 'chapter-08-synthesis-check',
          title: 'Retrieval Check: Double-Entry Ledger & Chapter 9 Synthesis',
          subtitle: 'Synthesize double-entry invariants, PSP decoupling, hot-account sharding, and reconciliation',
          tag: 'Check · Chapter 9 Synthesis',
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
                Option <strong>b</strong> resolves all four production failures in the flash-sale scenario simultaneously:
                exact <code>BIGINT</code> minor-unit postings eliminate the <code>$14.20</code> IEEE-754 rounding drift;
                3-phase PSP decoupling with <code>Idempotency-Key</code> keeps database pools free during slow external
                PSP HTTP calls; <code>K=64</code> sub-ledger sharding lifts the 250 TPS row-lock ceiling to 16,000 TPS;
                and T+1 3-way reconciliation catches any external settlement discrepancy.
              </p>
              <p>
                Why the distractors fail: (<strong>a</strong>) <code>READ UNCOMMITTED</code> and{' '}
                <code>DOUBLE PRECISION</code> worsen double-spends and float drift; (<strong>c</strong>) holding locks
                across HTTP + fresh UUIDs causes pool collapse and double-charges; (<strong>d</strong>) Redis-only
                updates destroy auditability. Next in <strong>Chapter 10</strong>, we cover Cloud File Sync, CRDTs, and
                a 100M-DAU Notification Engine!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
