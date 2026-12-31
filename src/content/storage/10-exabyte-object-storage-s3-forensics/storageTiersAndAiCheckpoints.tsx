import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

export const storageTiersAndAiCheckpointsTopic: Topic = {
  id: 'storage-tiers-and-ai-checkpoint-bursts',
  number: '10.2',
  title: 'S3 Tier Economics (Express One Zone to Glacier) & AI Checkpoint Bursts',
  summary:
    'Navigate the latency-vs-cost Pareto curve from single-AZ NVMe S3 Express One Zone through Intelligent-Tiering down to Glacier Deep Archive, leverage 2024–2026 S3 Conditional Writes (If-None-Match / If-Match), and size 100+ GiB/s distributed AI/ML training checkpoint bursts without 503 throttling.',
  status: 'ready',
  sections: [
    {
      id: 's3-tier-economics',
      number: '10.2.1',
      title: 'S3 Storage Tier Economics: Express One Zone, Intelligent-Tiering & Glacier',
      depth: 'mechanism',
      summary:
        'Compare NVMe directory buckets, automated access-tiering, and cold tape/SMR archive economics — including hidden per-object and minimum-retention traps.',
      prerequisites: ['Topic 10.1 (S3 Semantics & Sharding)'],
      terms: [
        'S3 Express One Zone',
        'directory bucket',
        'S3 Intelligent-Tiering',
        'Glacier Deep Archive',
        'If-None-Match',
        'minimum object size',
      ],
      slides: [
        {
          id: 's3-tiers-pareto-comparison',
          title: 'The Object Storage Tier Spectrum: Latency, Durability & Request Cost',
          subtitle: 'From single-digit millisecond NVMe directory buckets to 48-hour $0.99/TB/mo deep cold vaults.',
          tag: 'Economics & Hardware',
          fragments: 1,
          takeaway:
            'S3 Express One Zone cuts latency 10× by dropping multi-AZ sync onto local NVMe directory buckets; Intelligent-Tiering eliminates manual lifecycle rules above 128 KiB; Glacier Deep Archive trades 12–48h restore latency for ~23× cheaper storage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical First-Byte Read Latency Across Object Tiers (Log Scale, ms)"
                defaultScale="log"
                items={[
                  {
                    label: 'S3 Express One Zone (NVMe Directory Bucket)',
                    sublabel: 'Single-AZ · CreateSession auth · ~2–5 ms',
                    value: 3,
                    displayValue: '~3 ms TTFB',
                    tone: 'ok',
                  },
                  {
                    label: 'S3 Standard / Intelligent-Tiering (Freq)',
                    sublabel: 'Multi-AZ EC (≥3 AZs) · ~25–60 ms',
                    value: 40,
                    displayValue: '~40 ms TTFB',
                    tone: 'accent',
                  },
                  {
                    label: 'S3 Glacier Instant Retrieval',
                    sublabel: 'Multi-AZ · 90-day min · higher per-GET cost',
                    value: 55,
                    displayValue: '~55 ms TTFB',
                    tone: 'purple',
                  },
                  {
                    label: 'Glacier Deep Archive (Tape / Cold Vault)',
                    sublabel: '12–48h asynchronous staging · ~$0.99/TB/mo',
                    value: 43200000,
                    displayValue: '12–48 hours',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Glacier Deep Archive value is plotted in ms (12h = 43.2M ms) on log scale to show the 7-order-of-magnitude gap between hot NVMe and robotic tape vaults."
              />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      S3 Express One Zone (Directory Buckets)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Why it’s 10× faster:</strong> Co-located in the <em>same AZ</em> as compute (zero cross-AZ fiber RTT) on all-NVMe storage with session-cached auth (<code>CreateSession</code> instead of per-request SigV4/IAM round-trips!).
                      </li>
                      <li>
                        <strong>Trade-off:</strong> Single-AZ failure domain (99.95% availability; if an entire AZ burns down, Express One Zone data is lost unless replicated out-of-band).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Hidden Traps: Small Objects &amp; Early Deletion Fees
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Intelligent-Tiering &lt;128 KiB cliff:</strong> Objects smaller than 128 KiB are NEVER transitioned to cheaper tiers (remain at Standard price) and millions of tiny 4 KiB files pay monthly per-object monitoring fees!
                      </li>
                      <li>
                        <strong>Glacier minimum duration &amp; 40 KiB metadata tax:</strong> Deleting a Glacier Deep Archive object at day 10 still bills the remaining 170 days, plus 40 KiB metadata overhead per object! Always compact small files into ≥64 MiB Parquet/tar bundles first.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="research" title="2024–2025 SOTA: S3 Conditional Writes & Directory Bucket Append">
              Two major additions reshaped distributed data lakes and checkpoints in 2024:
              <br />• <strong>S3 Conditional Writes (<code>If-None-Match: *</code> and <code>If-Match: &lt;ETag&gt;</code>):</strong>{' '}
              Standard S3 buckets now enforce native compare-and-swap at the metadata Witness Quorum layer — letting Apache
              Iceberg, Delta Lake, and distributed lockless election commit manifest pointers atomically <em>without</em>{' '}
              an external DynamoDB coordinator!
              <br />• <strong>S3 Express One Zone Atomic Append:</strong> Supports appending bytes directly to open objects
              for streaming logs and incremental checkpoint writers.
            </Callout>
          ),
        },
      ],
    },
    {
      id: 'ai-checkpoint-burst-sizing',
      number: '10.2.2',
      title: 'Sizing AI/ML Distributed Checkpoint Bursts (100+ GiB/s Fan-In)',
      depth: 'sota',
      summary:
        'Engineer 1,000-GPU training checkpoint pipelines that sustain 100+ GiB/s aggregate PUT throughput without hitting S3 503 SlowDown throttling or NIC/DNS bottlenecks.',
      prerequisites: ['Section 10.2.1 (S3 Tiers)'],
      terms: ['AI checkpoint burst', 'CRT', 'aws-c-s3', 'Multipart Upload', 'prefix fan-out', 'DNS VIP pooling'],
      slides: [
        {
          id: 'ai-checkpoint-burst-math',
          title: 'Sizing a 100+ GiB/s AI Training Checkpoint Burst Without Throttling',
          subtitle: 'Every 15–30 minutes, 1,024 GPUs pause training and dump terabytes of optimizer state simultaneously.',
          tag: 'Capacity Engineering',
          takeaway:
            'Sustaining 200+ GiB/s checkpoint bursts requires fanning keys across ≥64 distinct S3 prefixes, striping Multipart PUTs across multiple S3 VIP IP addresses via AWS CRT, and matching part size to memory buffers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Capacity Sizing for a 10 TiB Distributed LLM Checkpoint in 40 Seconds"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Target aggregate ingress bandwidth',
                    tex: 'B_{\\text{ckpt}} = \\frac{10\\text{ TiB} \\times 1024\\text{ GiB/TiB}}{40\\text{ s}} = 256\\text{ GiB/s} \\;(\\approx 2.05\\text{ Tbps})',
                    note: 'Across 128× 8-GPU nodes, each node must push 2.0 GiB/s (16 Gbps) concurrently.',
                  },
                  {
                    label: '2. Concurrent Multipart PUT request rate (part_size = 64 MiB)',
                    tex: 'R_{\\text{PUT}} = \\frac{256\\text{ GiB/s} \\times 1024\\text{ MiB/GiB}}{64\\text{ MiB}} = 4,096\\text{ PUT/s}',
                    note: 'Exceeds a single S3 prefix partition limit (3,500 PUT/s) immediately if all ranks write under one cold prefix!',
                  },
                  {
                    label: '3. Minimum prefix shard fan-out (with 3× burst safety margin)',
                    tex: 'N_{\\text{prefixes}} \\ge \\left\\lceil \\frac{4,096}{3,500} \\times 3 \\right\\rceil \\implies \\text{Use } 16\\text{–}64\\text{ hash prefixes (e.g. } \\texttt{xx/ckpt\_500/rank\_r}\\text{)}',
                    note: 'Prepending a 2-hex-digit hash prefix spreads metadata commits evenly across 16–256 independent index partitions from second zero.',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Optimizing S3 Checkpoints with AWS CRT, Prefix Hashing & Conditional Commit"
                filename="s3-ckpt-upload.py"
                language="python"
                code={`import hashlib, boto3
from botocore.config import Config

# 1. Prepend 2-hex-digit hash prefix to prevent cold-shard 503 SlowDown
def ckpt_key(step: int, rank: int) -> str:
    h = hashlib.blake2b(f"{step}:{rank}".encode(), digest_size=1).hexdigest()
    return f"{h}/checkpoints/step_{step:06d}/rank_{rank:04d}.safetensors"

# 2. High-concurrency client + atomic marker commit using S3 Conditional Write (2024+)
s3 = boto3.client("s3", config=Config(max_pool_connections=128, retries={"mode": "adaptive"}))
s3.put_object(
    Bucket="ml-checkpoints",
    Key=f"manifests/step_{50000:06d}.done",
    Body=b'{"ranks": 1024, "status": "complete"}',
    IfNoneMatch="*",   # Atomic CAS: fails 412 PreconditionFailed if already committed!
)`}
                steps={[
                  {
                    title: 'Prefix Hash Distribution',
                    lines: [5, 6, 7],
                    tag: 'Zero 503 SlowDown',
                    explanation:
                      'Placing the 2-hex hash BEFORE step_050000 ensures every new checkpoint step immediately fans out across 256 already-warm or independent index shards instead of slamming one new step prefix.',
                  },
                  {
                    title: 'Atomic Checkpoint Barrier via IfNoneMatch="*"',
                    lines: [11, 12, 13, 14, 15],
                    tag: '2024+ S3 SOTA',
                    explanation:
                      'Once all 1,024 ranks finish uploading their shard files, rank 0 commits the step manifest atomically with IfNoneMatch="*" — preventing two competing training restarts from overwriting each other’s completion marker.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="DNS VIP Pooling Trap in Multi-100Gbps S3 Transfers">
                Even if your prefixes never throttle, a single TCP connection to one S3 front-end VIP IP caps out around
                ~10–25 Gbps due to TLS/kernel socket limits. Production AI/data-lake clients (<strong>AWS CRT /{' '}
                <code>mountpoint-s3</code></strong>) resolve multiple DNS A-records for the S3 endpoint and maintain a
                pool of dozens of concurrent TLS connections across distinct front-end VIPs, sustaining 100+ Gbps from a
                single compute host!
              </Callout>
              <CheckQuestion
                prompt="A 1,024-GPU job dumps 8 TiB checkpoints every 20 minutes under s3://bucket/run42/step_001/rank_0000..1023 using 16 MiB multipart parts (~25,000 PUT/s burst), and immediately hits HTTP 503 SlowDown despite S3 supporting auto-splitting. Why?"
                options={[
                  { id: 'a', label: 'S3 Express One Zone limits buckets to 1,000 objects.' },
                  { id: 'b', label: 'Strong Read-After-Write Consistency caps buckets at 100 PUT/s.' },
                  { id: 'c', label: 'S3 Multipart Upload only accepts 5 GiB parts.' },
                  { id: 'd', label: 'Every new step creates a brand-new cold prefix (/run42/step_001/) hitting a single unsplit metadata shard at 25,000 PUT/s (>3,500 PUT/s) before reactive auto-splitting can divide the range.' },
                ]}
                correctId="d"
                explanation="Dynamic auto-splitting is reactive over tens of seconds to minutes; suddenly bursting 25,000 PUT/s into a fresh lexicographic prefix hits a single 3,500 PUT/s index shard immediately. Leading with a hash prefix (e.g., <2-hex>/run42/step_001/) + larger 64–128 MiB parts prevents 503 SlowDown."
              />
            </>
          ),
        },
      ],
    },
  ],
};
