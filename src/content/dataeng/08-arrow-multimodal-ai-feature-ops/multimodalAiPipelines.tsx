import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function MultimodalActorPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Heterogeneous streaming actor pipeline in Ray Data or Daft separating I/O download, CPU PDF/video decode, and fractional GPU embedding stages with bounded backpressure"
    >
      <defs>
        <marker id="mmArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: S3 Read */}
      <rect x="14" y="34" width="160" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="94" y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Stage 1: Stream URIs
      </text>
      <text x="94" y="76" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        S3 / Lance / Parquet
      </text>
      <text x="94" y="96" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Async prefetch chunks
      </text>
      <rect x="28" y="114" width="132" height="52" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="94" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        Lazy Streaming
      </text>
      <text x="94" y="151" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Only 2–4 GB in flight
      </text>

      <line x1="174" y1="108" x2="212" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mmArrow)" />

      {/* Stage 2: CPU Decode Actors */}
      <rect x="216" y="34" width="188" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="310" y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Stage 2: CPU Actor Pool (16x)
      </text>
      <text x="310" y="76" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        PDF parse / Video decode
      </text>
      <text x="310" y="96" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Resize, OCR, Token chunk
      </text>
      <rect x="230" y="114" width="160" height="52" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="310" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Arrow Shared Memory
      </text>
      <text x="310" y="151" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Zero-copy tensor batch
      </text>

      <line x1="404" y1="108" x2="442" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mmArrow)" />

      {/* Stage 3: GPU Inference Actors */}
      <rect x="446" y="34" width="188" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="540" y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Stage 3: GPU Actors (2x A10G)
      </text>
      <text x="540" y="76" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        num_gpus=0.5 · batch=128
      </text>
      <text x="540" y="96" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Model loaded ONCE in VRAM
      </text>
      <rect x="460" y="114" width="160" height="52" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="540" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
        95%+ GPU Utilization
      </text>
      <text x="540" y="151" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Fed continuously by CPU
      </text>

      <line x1="634" y1="108" x2="668" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mmArrow)" />

      {/* Stage 4: Sink */}
      <rect x="672" y="34" width="134" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="739" y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Stage 4: Sink
      </text>
      <text x="739" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Lance / Iceberg
      </text>
      <text x="739" y="98" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        + Vector Index
      </text>
      <rect x="684" y="114" width="110" height="52" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="739" y="135" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Backpressure
      </text>
      <text x="739" y="151" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Pauses Stage 1 if full
      </text>

      {/* Footer note */}
      <rect x="14" y="196" width="792" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="220" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Unlike bulk-synchronous Spark stages (barrier between CPU &amp; GPU), streaming execution overlaps S3 I/O, CPU decoding, and GPU forward passes concurrently.
      </text>
    </svg>
  );
}

export const multimodalAiPipelinesTopic: Topic = {
  id: 'multimodal-ai-pipelines',
  number: '8.2',
  title: '2024–2026 Multimodal AI Pipelines: Ray Data & Daft',
  summary:
    'Understand why traditional bulk-synchronous SQL/Spark engines stall or OOM on heterogeneous PDF, image, and video ETL, and master streaming CPU+GPU actor pipelines in Ray Data and Daft.',
  status: 'ready',
  sections: [
    {
      id: 'why-spark-chokes-multimodal',
      number: '8.2.1',
      title: 'Why Bulk-Synchronous SQL/Spark Chokes on PDFs, Video & Images',
      depth: 'sota',
      summary:
        'Analyze the three structural mismatches between classical tabular batch engines and heterogeneous multimodal AI inference pipelines.',
      terms: ['multimodal ETL', 'bulk-synchronous', 'GPU starvation', 'binary blob OOM', 'Ray Data', 'Daft'],
      slides: [
        {
          id: 'multimodal-tensor-expansion-basics',
          title: 'Basics: Why Unstructured Media Explodes RAM & Starves GPUs',
          subtitle: 'Hand-calculate the 1,100× video expansion cliff and define bulk-synchronous vs. streaming actor pools.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Compressed media on S3 expands 100–1,100× when decoded into float32 tensors; streaming actor pipelines decode tiny bounded batches right before GPU inference.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Worked Expansion Math (1 Video Clip)</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Compressed H.265 video on S3 = <strong>40 MB</strong><br />
                  1,800 frames × 1920 × 1080 × 3 RGB × 4B (float32):<br />
                  = <strong>44.8 GB in RAM!</strong> (<strong>1,120× blowup!</strong>)
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Materializing decoded tensors for even 10 videos in one Spark stage instantly OOM-kills executors!
                </p>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Multimodal Pipeline Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Bulk-Synchronous Execution:</strong> Classic Spark model where Stage 1 finishes across 100% of data before Stage 2 begins—forcing huge intermediate materialization.</li>
                  <li><strong>GPU Starvation:</strong> Expensive A100/L40S GPUs sitting idle at 0–15% utilization while waiting on S3 downloads or CPU PDF/video decoding.</li>
                  <li><strong>Stateful Actor Pool:</strong> Long-lived worker processes (in Ray Data / Daft) that load 4 GB model weights into GPU VRAM <em>once</em> and stream bounded Arrow batches continuously.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['multimodal ETL', 'bulk-synchronous', 'GPU starvation', 'binary blob OOM', 'stateful actors'],
          notes: (
            <>
              <p>
                Check the worked arithmetic on the left card: a 40 MB compressed video clip explodes to nearly 45 GB of
                uncompressed <code>float32</code> RGB tensors in RAM. Classical SQL and Spark engines were designed for
                numbers and short strings that shrink or stay ~3× size in memory—never 1,100× expansion!
              </p>
              <p>
                On the right card, note the second killer: attaching GPUs to every batch worker wastes expensive VRAM
                while CPUs download S3 files and parse PDFs. Separating CPU decode pools from{' '}
                <strong>Stateful GPU Actor Pools</strong> keeps RAM flat and GPU utilization near 95%.
              </p>
            </>
          ),
        },
        {
          id: 'multimodal-three-cliffs',
          title: 'Three Failure Modes of Classical Batch Engines on Unstructured Data',
          subtitle: 'Processing 10M PDFs or 500k videos is fundamentally a heterogeneous pipeline—not a homogenous SQL shuffle.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway: 'Multimodal ETL mixes network-bound S3 fetches, CPU-heavy decode/chunking, and VRAM-bound GPU inference; running them in homogeneous bulk-synchronous stages causes GPU starvation and OOMs.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Homogeneous Node Waste
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Attaching GPUs to every Spark executor leaves expensive A100/L40S GPUs idle at <strong>0%</strong>{' '}
                    while tasks download S3 blobs, run PDF OCR, or decode H.264 keyframes on CPU.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Barrier Amplification &amp; OOM
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A single 100 MB video file decodes into <strong>12+ GB of raw RGB float32 tensors</strong>!
                    Materializing a whole stage before the next stage runs instantly blows executor heap &amp; disk spill.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Model Reload Thrashing
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Stateless UDFs re-initialize 4 GB CLIP/BGE weights on every partition if not wrapped in persistent{' '}
                    <strong>Actor pools</strong>, turning 20 ms inference into 15-second cold loads.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['GPU starvation', 'tensor expansion OOM', 'stateful actors'],
          notes: (
            <>
              <p>
                Walk across the three failure cards left to right: (1) homogeneous executors waste GPU dollars during
                CPU-bound OCR/decode steps; (2) stage barriers force gigabytes of decoded tensors into RAM/disk at once;
                and (3) stateless UDFs reload multi-gigabyte model weights from disk on every task partition.
              </p>
              <p>
                That is why 2024–2026 multimodal pipelines (<strong>Ray Data</strong> and <strong>Daft</strong>) keep
                raw media as lightweight URI strings until the exact moment a streaming operator decodes one small batch,
                feeds a persistent GPU actor pool, and frees the decoded frames immediately after writing embeddings.
              </p>
            </>
          ),
        },
        {
          id: 'multimodal-vs-batch-comparison',
          title: 'Architectural Fit: Classical SQL/Spark vs. Ray Data / Daft',
          subtitle: 'Choosing the right distributed engine by payload shape and hardware heterogeneity.',
          tag: 'Decision Matrix',
          takeaway: 'Use Spark/DuckDB/Trino for tabular SQL joins and aggregations; use Ray Data or Daft when mixing async S3 blob fetches, CPU decode, and GPU inference.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Classic Tabular Batch (Spark / Trino / DuckDB)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Strength:</strong> Complex multi-way SQL joins, window functions, CBO query optimization over Parquet/Iceberg tables.</li>
                  <li><strong>Weakness:</strong> Bulk-synchronous stage barriers and uniform CPU worker pools struggle with 100× tensor expansion and fractional GPU sharing.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Streaming Multimodal (Ray Data / Daft)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Strength:</strong> Overlaps async S3 downloads, CPU decoding, and persistent fractional GPU actors (<code>num_gpus=0.5</code>) with bounded memory backpressure.</li>
                  <li><strong>Output:</strong> Writes compact embeddings &amp; metadata directly into Arrow-native Lance or Iceberg/Parquet tables.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Ray Data', 'Daft', 'Lance', 'fractional GPU'],
          notes: (
            <p>
              In practice, production AI platforms run both engines side by side: DuckDB/Spark/Trino prepare the
              filtered metadata index of URIs (e.g., “active product catalog images updated today”), and Ray Data or Daft
              streams those URIs through CPU+GPU actor pools to produce embeddings.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ray-data-and-daft-actors',
      number: '8.2.2',
      title: 'Heterogeneous Streaming Execution in Ray Data & Daft',
      depth: 'mechanism',
      summary:
        'How Ray Data and Daft overlap S3 I/O, CPU decoding, and persistent fractional GPU actor pools using Arrow-backed shared memory and backpressure.',
      terms: ['Ray Data', 'Daft', 'Arrow shared memory', 'ActorPoolStrategy', 'backpressure', 'Lance'],
      slides: [
        {
          id: 'streaming-actor-pipeline',
          title: 'Pipelined CPU+GPU Streaming with Bounded Object-Store Backpressure',
          subtitle: 'Decoupling CPU pre-processing scale from GPU inference scale on the same streaming DAG.',
          tag: 'Engine Architecture',
          takeaway: 'Streaming actor pipelines assign independent concurrency to CPU decode vs. GPU inference and apply backpressure whenever object-store memory nears its budget.',
          visual: <MultimodalActorPipelineSvg />,
          terms: ['Ray Data', 'Daft', 'backpressure', 'fractional GPU', 'shared memory'],
          notes: (
            <>
              <p>
                Both <strong>Ray Data</strong> (built atop Ray’s Arrow-backed Plasma shared-memory object store) and{' '}
                <strong>Daft</strong> (a Rust/Arrow distributed dataframe engine built natively for multimodal URLs,
                images, and Python/GPU UDFs) solve the three cliffs via four shared mechanisms:
              </p>
              <ul>
                <li>
                  <strong>Streaming Execution + Backpressure:</strong> Instead of materializing Stage 2 across the whole
                  petabyte before Stage 3 begins, blocks flow continuously through an internal memory queue. If GPU
                  actors lag behind CPU decoders, backpressure throttles upstream S3 reads automatically—keeping RAM flat.
                </li>
                <li>
                  <strong>Heterogeneous Resource Pools:</strong> You independently allocate e.g. 64 cheap CPU workers
                  for PDF parsing/image decoding and 4 L4/A10G GPUs for embeddings (<code>num_gpus=0.5</code> lets 2
                  model replicas share one GPU if VRAM allows).
                </li>
                <li>
                  <strong>Stateful Actor Reuse:</strong> Model weights load once in <code>__init__()</code> and serve
                  thousands of Arrow batches over shared memory.
                </li>
                <li>
                  <strong>Native Multimodal Expressions (Daft) &amp; Vector Formats (Lance):</strong> Daft’s Rust core
                  executes async S3 downloads, image decoding/resizing (<code>col("url").url.download().image.decode()</code>),
                  and projection pushdowns over Arrow buffers before handing clean tensors to PyTorch/vLLM.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'code-ray-data-daft',
          title: 'Code Walkthrough: Ray Data Stateful GPU Actors & Daft Multimodal Pushdown',
          subtitle: 'Inspecting how production pipelines encode PDFs/images into Lance/Iceberg without OOMs.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Ray Data Heterogeneous Actor Pool + Daft Multimodal Pipeline"
              filename="multimodal_embed.py"
              language="python"
              code={`# --- Ray Data: Streaming CPU Preprocess -> Stateful GPU Embedder ---
import ray

class ClipEmbedder:
    def __init__(self):
        # Loaded ONCE per persistent GPU actor (not per batch!)
        self.model = load_clip_fp16(device="cuda")

    def __call__(self, batch: dict) -> dict:
        # batch["image"] arrives via zero-copy Arrow/NumPy shared memory
        embs = self.model.encode_images(batch["image"])
        return {"doc_id": batch["doc_id"], "embedding": embs}

ds = (
    ray.data.read_parquet("s3://lake/raw_docs_index/")  # lazy streaming
    .map(decode_pdf_pages_cpu, concurrency=32)          # 32 CPU tasks
    .map_batches(
        ClipEmbedder,
        compute=ray.data.ActorPoolStrategy(size=4),     # 4 persistent GPU actors
        num_gpus=1,
        batch_size=128,
    )
)
ds.write_parquet("s3://lake/doc_embeddings/")

# --- Daft: Rust-accelerated async URL download + decode -> GPU UDF ---
import daft

df = daft.read_parquet("s3://lake/image_uris/")
df = df.with_column("img", df["s3_url"].url.download().image.decode())
df = df.with_column("emb", run_clip_udf(df["img"]))  # Arrow batch to GPU`}
              steps={[
                {
                  title: 'Persistent Model Initialization',
                  lines: [4, 5, 6, 7],
                  tag: 'Actor Lifecycle',
                  explanation:
                    '__init__ runs once when the GPU actor starts, pinning model weights in GPU VRAM across thousands of incoming Arrow RecordBatches.',
                },
                {
                  title: 'Decoupled CPU vs. GPU Concurrency',
                  lines: [15, 16, 17, 18, 19, 20, 21, 22],
                  tag: 'Heterogeneous Pool',
                  explanation:
                    '32 CPU workers continuously decode PDFs/images while 4 GPU actors consume batch_size=128 batches via ActorPoolStrategy, bounded by Ray object-store backpressure.',
                },
                {
                  title: 'Daft Rust Multimodal Expressions',
                  lines: [28, 29, 30],
                  tag: 'Async I/O + Arrow',
                  explanation:
                    'Daft executes parallel async S3 fetches and Rust image decoding directly into Arrow memory before calling the Python GPU UDF, eliminating GIL stalls on I/O.',
                },
              ]}
            />
          ),
          terms: ['ActorPoolStrategy', 'map_batches', 'daft', 'url.download', 'batch_size'],
          notes: (
            <Callout kind="production" title="Sizing batch_size vs. VRAM &amp; Object-Store Spill">
              Always tune <code>batch_size</code> in <code>map_batches</code> to saturate GPU tensor cores without
              exceeding VRAM (e.g., 64–256 images for ViT/CLIP, or dynamic token-length batching for text/LLM models),
              and cap the streaming memory budget so decoded tensors never spill to slow local EBS disks.
            </Callout>
          ),
        },
        {
          id: 'check-multimodal-pipeline',
          title: 'Retrieval Check: Debugging a Starved Multimodal GPU Pipeline',
          subtitle: 'Diagnose why an 8-GPU embedding cluster achieves only 12% GPU utilization and OOMs on large PDFs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team runs a Spark job on 8 × g5.4xlarge nodes (1 GPU + 16 vCPU each) to download 2M PDFs from S3, extract page images with Poppler on CPU, and compute CLIP embeddings. GPU utilization averages 12% while executors crash with OutOfMemoryError when caching intermediate decoded image partitions."
              prompt="What is the primary root cause, and which architecture resolves both GPU starvation and OOMs?"
              options={[
                {
                  id: 'a',
                  label: 'Bulk-synchronous Spark ties 1 GPU to every CPU executor (starving GPUs during S3/CPU PDF parsing) and materializes expanded decoded image partitions; moving to a streaming heterogeneous actor pipeline (Ray Data or Daft) decouples CPU decode pools from persistent GPU actor pools with bounded backpressure',
                  detail: 'Independent CPU/GPU scaling + streaming backpressure eliminates both idle VRAM and tensor expansion OOM',
                },
                {
                  id: 'b',
                  label: 'Switching Parquet compression from Snappy to Gzip shrinks decoded RGB tensors in JVM heap memory',
                  detail: 'Compression applies to disk bytes, not decoded in-memory float32 tensors',
                },
                {
                  id: 'c',
                  label: 'Replacing Ray Data ActorPoolStrategy with Airflow Dynamic Task Mapping (.expand) per PDF eliminates GPU cold-start loading',
                  detail: 'Spawning 2M Airflow pods makes model loading overhead orders of magnitude worse',
                },
                {
                  id: 'd',
                  label: 'Increasing Spark spark.sql.shuffle.partitions to 50,000 keeps all decoded PDF images in GPU VRAM simultaneously',
                  detail: 'Shuffle partitions do not manage GPU VRAM allocation or streaming backpressure',
                },
              ]}
              correctId="a"
              explanation="Colocating GPUs 1:1 inside bulk-synchronous Spark tasks forces expensive GPUs to sit idle during S3 downloads and CPU PDF rendering, and caching/materializing decoded RGB images causes massive memory expansion. Streaming frameworks like Ray Data and Daft run separate, right-sized CPU decode pools feeding stateful GPU actor pools continuously over Arrow memory with backpressure so only active batches occupy RAM."
            />
          ),
          terms: ['heterogeneous scaling', 'streaming backpressure', 'Ray Data', 'Daft'],
          notes: (
            <p>
              In production, monitor <strong>GPU SM occupancy / duty cycle</strong> alongside <strong>object-store memory spill</strong>:
              if GPU utilization is low while CPUs are 100% pegged, scale up the CPU decode worker group independently
              without paying for extra GPUs!
            </p>
          ),
        },
      ],
    },
  ],
};
