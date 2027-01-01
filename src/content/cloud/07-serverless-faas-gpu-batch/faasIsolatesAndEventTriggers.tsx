import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function FaasExecutionModelsSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Request-per-Sandbox FaaS scaling in AWS Lambda versus Concurrent-Requests-per-Container scaling in Google Cloud Run"
    >
      {/* Left: Request-per-Sandbox (AWS Lambda) */}
      <rect
        x="12"
        y="10"
        width="400"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Request-per-Sandbox (AWS Lambda · Firecracker MicroVM)
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        1 in-flight HTTP/event request per isolated sandbox (Concurrency = 1)
      </text>

      {/* Incoming 3 concurrent requests */}
      <rect x="28" y="66" width="94" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="75" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req #1 (t=0)
      </text>
      <rect x="28" y="106" width="94" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="75" y="126" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req #2 (t=0)
      </text>
      <rect x="28" y="146" width="94" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="75" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Req #3 (t=0)
      </text>

      {/* Arrows */}
      <line x1="122" y1="82" x2="170" y2="82" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="122" y1="122" x2="170" y2="122" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="122" y1="162" x2="170" y2="162" stroke="var(--warn)" strokeWidth="1.7" />

      {/* 3 separate MicroVMs */}
      <rect x="172" y="64" width="224" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="284" y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Warm MicroVM #1 (128 MB-10 GB)
      </text>

      <rect x="172" y="104" width="224" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="284" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Warm MicroVM #2 (Dedicated CPU)
      </text>

      <rect x="172" y="144" width="224" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="284" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        COLD Boot MicroVM #3 (+200-900 ms)
      </text>

      <rect x="28" y="188" width="368" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="212" y="206" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero thread-safety bugs; 3-req burst needs 3 sandboxes
      </text>

      {/* Right: Concurrent-Requests-per-Container (Cloud Run) */}
      <rect
        x="428"
        y="10"
        width="400"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="444" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Multi-Concurrency Container (Google Cloud Run)
      </text>
      <text x="444" y="48" fontSize="9.5" fill="var(--text-muted)">
        1 container instance multiplexes M concurrent I/O-bound requests (M=80)
      </text>

      <rect x="444" y="66" width="94" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="491" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req #1 (I/O)
      </text>
      <rect x="444" y="106" width="94" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="491" y="126" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req #2 (I/O)
      </text>
      <rect x="444" y="146" width="94" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="491" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Req #3 (I/O)
      </text>

      <line x1="538" y1="82" x2="588" y2="112" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="538" y1="122" x2="588" y2="122" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="538" y1="162" x2="588" y2="132" stroke="var(--ok)" strokeWidth="1.7" />

      <rect x="590" y="66" width="222" height="112" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="701" y="90" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        1 Warm Container Instance
      </text>
      <text x="701" y="110" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Async Event Loop / Go / ThreadPool
      </text>
      <text x="701" y="132" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        3 requests share 1 DB connection pool
      </text>
      <text x="701" y="152" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero extra cold starts up to M=80!
      </text>
      <text x="701" y="169" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Risk: noisy-neighbor CPU/RAM contention
      </text>

      <rect x="444" y="188" width="368" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="628" y="206" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Up to 80x fewer cold starts for I/O; needs thread safety
      </text>
    </svg>
  );
}

function SnapStartLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Firecracker MicroVM memory snapshot publish-time Init phase versus invoke-time userfaultfd lazy page restore and CRaC hook execution"
    >
      <defs>
        <marker id="ss-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="ss-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: Publish-Time Snapshot */}
      <rect x="10" y="10" width="820" height="96" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Phase 1 · Publish-Time Snapshot (Paid Once per Function Version)
      </text>

      <rect x="24" y="42" width="176" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="112" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Boot Firecracker VM
      </text>
      <text x="112" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Run JVM/Python Init (~5.8s)
      </text>

      <line x1="200" y1="67" x2="238" y2="67" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ss-arr-purple)" />

      <rect x="242" y="42" width="184" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="334" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        CRaC beforeCheckpoint()
      </text>
      <text x="334" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Close DB sockets &amp; flush logs
      </text>

      <line x1="426" y1="67" x2="464" y2="67" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ss-arr-purple)" />

      <rect x="468" y="42" width="170" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="553" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Pause VM &amp; Snapshot
      </text>
      <text x="553" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        4 KiB RAM + vCPU regs
      </text>

      <line x1="638" y1="67" x2="676" y2="67" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ss-arr-purple)" />

      <rect x="680" y="42" width="136" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="748" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Chunked Cache
      </text>
      <text x="748" y="80" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AES-GCM in S3/NVMe
      </text>

      {/* Bottom Row: Invoke-Time Restore */}
      <rect x="10" y="120" width="820" height="102" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="24" y="140" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Phase 2 · Cold Invoke Restore (Cloned N Times in Parallel · ~180–240 ms)
      </text>

      <rect x="24" y="154" width="176" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="112" y="175" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Restore MicroVM Shell
      </text>
      <text x="112" y="193" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Load vCPU state (~45 ms)
      </text>

      <line x1="200" y1="181" x2="238" y2="181" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ss-arr-ok)" />

      <rect x="242" y="154" width="184" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="334" y="175" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        userfaultfd Lazy Paging
      </text>
      <text x="334" y="193" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Fetch touched 4 KiB pages only
      </text>

      <line x1="426" y1="181" x2="464" y2="181" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ss-arr-ok)" />

      <rect x="468" y="154" width="170" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="553" y="175" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        CRaC afterRestore()
      </text>
      <text x="553" y="193" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Re-seed PRNG &amp; open TLS
      </text>

      <line x1="638" y1="181" x2="676" y2="181" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ss-arr-ok)" />

      <rect x="680" y="154" width="136" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="748" y="175" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Handler Invoked!
      </text>
      <text x="748" y="193" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        24x faster than Init
      </text>
    </svg>
  );
}

const SQS_HANDLER_CODE = `import json, os, boto3, psycopg2
from botocore.exceptions import ClientError

# 1. Warm-sandbox global DB pool (reused across invokes in this MicroVM)
DB_CONN = psycopg2.connect(os.environ["DB_URL"], connect_timeout=2)
DDB = boto3.client("dynamodb")

def lambda_handler(event, context):
    batch_failures = []  # Reported back to SQS Event Source Mapping (ESM)

    for record in event["Records"]:
        msg_id = record["messageId"]
        payload = json.loads(record["body"])
        idem_key = payload["order_id"]

        # 2. Guard against VisibilityTimeout redelivery or at-least-once duplicates
        if context.get_remaining_time_in_millis() < 3000:
            batch_failures.append({"itemIdentifier": msg_id})
            continue

        try:
            DDB.put_item(
                TableName="ProcessedOrders",
                Item={"order_id": {"S": idem_key}},
                ConditionExpression="attribute_not_exists(order_id)",
            )
            with DB_CONN.cursor() as cur:
                cur.execute("INSERT INTO ledger(order_id) VALUES (%s)", (idem_key,))
            DB_CONN.commit()
        except ClientError as exc:
            if exc.response["Error"]["Code"] == "ConditionalCheckFailedException":
                continue  # Already committed by an earlier delivery -> ACK safely
            batch_failures.append({"itemIdentifier": msg_id})
        except Exception:
            DB_CONN.rollback()
            batch_failures.append({"itemIdentifier": msg_id})

    # 3. Only failed messageIds stay visible for retry / DLQ; healthy items delete!
    return {"batchItemFailures": batch_failures}`;

export const faasIsolatesAndEventTriggersTopic: Topic = {
  id: 'faas-isolates-and-event-triggers',
  number: '6.1',
  title: 'Serverless FaaS Execution, SnapStart, V8 Isolates & Event Triggers',
  summary:
    'First principles of Function-as-a-Service (FaaS) request-per-sandbox vs. multi-concurrency scaling, cold-start latency anatomy, Firecracker MicroVM snapshots (SnapStart), sub-5 ms V8 Isolates / WebAssembly (Wasm), and SQS/EventBridge retry amplification.',
  status: 'ready',
  sections: [
    {
      id: 'faas-execution-and-cold-starts',
      number: '6.1.1',
      title: 'FaaS Execution Model, Sandbox Scaling & Cold-Start Anatomy',
      depth: 'concept',
      summary:
        'How request-per-sandbox (AWS Lambda) and concurrent-request containers (Google Cloud Run) turn idle compute into scale-to-zero economics, governed by Little’s Law concurrency and Init-vs-Invoke cold-start bursts.',
      prerequisites: ['cloud-04-foundations'],
      terms: [
        'Function-as-a-Service (FaaS)',
        'Cold Start',
        'Little’s Law Concurrency',
        'Init vs. Invoke Phase',
      ],
      slides: [
        {
          id: 'faas-request-per-sandbox-vs-concurrency',
          title: 'First Principles: The Function-as-a-Service (FaaS) Execution Contract',
          subtitle:
            'Comparing one-request-per-sandbox isolation (AWS Lambda) against multi-request containers (Google Cloud Run)',
          tag: 'Concept · FaaS Concurrency Models',
          fragments: 2,
          takeaway:
            'AWS Lambda binds 1 in-flight request to 1 Firecracker MicroVM (eliminating in-sandbox thread contention), whereas Google Cloud Run multiplexes M concurrent requests onto 1 container instance to amortize cold starts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.45rem' }}>
                  Zero-Jargon On-Ramp: Core Vocabulary for Topic 6.1
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: '0.4rem 1rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                  }}
                >
                  <div>
                    <strong>FaaS (Function-as-a-Service):</strong> Cloud compute where you upload handler functions and pay per millisecond only while code executes, scaling to zero when idle.
                  </div>
                  <div>
                    <strong>MicroVM:</strong> A stripped-down virtual machine (like AWS Firecracker) with its own isolated Linux kernel and memory that boots in ~125 ms instead of tens of seconds.
                  </div>
                  <div>
                    <strong>Cold Start:</strong> The extra startup delay when no warm sandbox is waiting, forcing the platform to create, boot, and initialize a fresh sandbox before running your code.
                  </div>
                  <div>
                    <strong>Init vs. Invoke:</strong> The two lifecycle phases of a sandbox—<strong>Init</strong> runs once per cold sandbox to load runtime and imports; <strong>Invoke</strong> runs your handler on each request.
                  </div>
                  <div>
                    <strong>V8 Isolate:</strong> A lightweight sandbox inside Google’s V8 engine (used by Cloudflare Workers) that isolates each tenant’s heap inside one shared OS process in under 5 ms.
                  </div>
                  <div>
                    <strong>Wasm (WebAssembly):</strong> A portable, memory-safe binary format that runs compiled Rust, C++, or Go code inside a V8 Isolate at near-native speed without a guest OS.
                  </div>
                  <div>
                    <strong>SQS (Simple Queue Service):</strong> AWS’s managed message queue that buffers background work and triggers functions via pollers, retrying any message whose lease timer expires.
                  </div>
                  <div>
                    <strong>DLQ (Dead-Letter Queue):</strong> A quarantine queue where repeatedly failing messages are moved after hitting a retry limit so poison pills stop blocking healthy traffic.
                  </div>
                </div>
              </div>
              <FaasExecutionModelsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      Request-per-Sandbox (AWS Lambda): Clean Isolation, Burst Cold Starts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>Function-as-a-Service (FaaS)</strong>, you upload stateless handler code and pay in{' '}
                      <strong>1 millisecond (ms)</strong> Central Processing Unit (CPU) and Random-Access Memory (RAM)
                      slices only while executing. AWS Lambda guarantees each sandbox handles strictly{' '}
                      <strong>1 Hypertext Transfer Protocol (HTTP) or event request at a time</strong>: if 50 Requests
                      Per Second (RPS) overlap at 200 ms duration, the control plane spins up 10 isolated Virtual
                      Machines (VMs) immediately.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Multi-Concurrency Containers (Cloud Run): Amortized Warm Pools
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Serverless container platforms like <strong>Google Cloud Run</strong> (and Knative) set{' '}
                      <code>containerConcurrency = M</code> (default <code>80</code>). For I/O-bound workloads waiting on
                      database queries, one warm container multiplexes 80 requests over an async event loop—cutting cold
                      starts by <strong>up to 80×</strong> and sharing 1 connection pool, at the cost of requiring
                      thread-safe code and risking noisy-neighbor tail latency.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram above from left to right to see how the concurrency contract shapes both
                latency and downstream databases:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Request-per-Sandbox in AWS Lambda):</strong> Three simultaneous requests arrive at{' '}
                  <code>t = 0</code>. Because a Firecracker MicroVM handles strictly one in-flight request at a time,
                  even though two warm MicroVMs are ready, Request #3 forces an immediate <strong>cold start</strong>{' '}
                  (<code>+200–900 ms</code>). The upside is zero thread-safety bugs or noisy neighbors inside your code.
                </li>
                <li>
                  <strong>Panel B (Multi-Concurrency in Cloud Run):</strong> All three I/O-bound requests enter the same
                  warm container instance and multiplex over one async event loop or thread pool while awaiting database
                  responses—producing zero extra cold starts until concurrency exceeds <code>M = 80</code>.
                </li>
                <li>
                  <strong>Connection Pool Explosion in Request-per-Sandbox:</strong> If a Lambda function scales to{' '}
                  <code>2,000</code> concurrent MicroVMs and each opens a direct PostgreSQL TCP connection on Init, it
                  exhausts <code>max_connections</code> immediately. Production architectures place an external proxy (
                  <code>RDS Proxy</code> / <code>PgBouncer</code>) or HTTP-stateless data API in front of relational
                  databases.
                </li>
                <li>
                  <strong>Container Reuse Window:</strong> Both Lambda and Cloud Run keep warm sandboxes frozen (with{' '}
                  <code>cgroups</code> CPU throttled to 0%) for ~5–15 minutes after an invocation finishes. Global
                  clients and parsed TLS certificates initialized outside the handler persist across warm invokes—turning
                  200 ms cold requests into sub-10 ms warm calls.
                </li>
              </ul>
            </>
          ),
          terms: ['Function-as-a-Service (FaaS)', 'Request-per-Sandbox'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Agache, A., Brooker, M., Florescu, A., Iordache, A., Liguori, A., Neugebauer, R., Piwonka, P., & Popa, D.-M.',
              venue: 'USENIX NSDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'cold-start-lifecycle-and-littles-law',
          title: 'Cold-Start Anatomy: Control-Plane Init Phase vs. Invoke Phase & Little’s Law',
          subtitle:
            'Tracing the boot pipeline from container chunk fetching to runtime Init, and sizing burst concurrency with Little’s Law',
          tag: 'Concept · Cold-Start Physics & Sizing',
          fragments: 0,
          takeaway:
            'Total cold-start latency sums Control-Plane placement, lazy OCI/rootfs paging, MicroVM boot, and Runtime Init—amplified whenever arrival rate λ or duration D spikes concurrently.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Cold-Start Lifecycle: Control-Plane Placement -> Init Phase -> First Invoke"
                actors={[
                  { id: 'gw', label: 'API Gateway', sublabel: 'Ingress Trigger' },
                  { id: 'cp', label: 'Placement Svc', sublabel: 'Worker Lease' },
                  { id: 'store', label: 'Chunk Store', sublabel: 'OCI / Rootfs' },
                  { id: 'vm', label: 'Firecracker Host', sublabel: 'KVM MicroVM' },
                ]}
                steps={[
                  {
                    from: 'gw',
                    to: 'cp',
                    label: '1. Lease Warm Sandbox (Miss)',
                    detail: 'Worker Manager checks warm MicroVM slots for this function version; all slots are busy or empty, forcing a cold create.',
                    cost: '~3–8 ms',
                  },
                  {
                    from: 'cp',
                    to: 'store',
                    label: '2. Lazy-Mount Deduped Chunks',
                    detail: 'Instead of downloading a 2 GB OCI tarball eagerly, AWS Lambda mounts convergent-encrypted 512 KiB blocks on demand via FUSE/block cache (Brooker et al., ATC 2023).',
                    cost: '~40–120 ms',
                  },
                  {
                    from: 'store',
                    to: 'vm',
                    label: '3. Boot KVM MicroVM + Guest OS',
                    detail: 'Firecracker spawns a minimal virtio-net/virtio-blk Linux guest inside a jailer cgroup without BIOS or PCI enumeration.',
                    cost: '~125 ms',
                  },
                  {
                    from: 'vm',
                    to: 'vm',
                    label: '4. INIT Phase (Runtime + SDK)',
                    detail: 'Loads Python/Node/Java Virtual Machine (JVM), imports dependencies, establishes AWS Software Development Kit (SDK) / Transport Layer Security (TLS) pools. Billed on container/Init.',
                    cost: '80 ms–6,000 ms',
                  },
                  {
                    from: 'vm',
                    to: 'gw',
                    label: '5. INVOKE Handler -> 200 OK',
                    detail: 'Executes handler(event, context) and returns response; sandbox freezes until next invoke.',
                    cost: '5–50 ms',
                    kind: 'return',
                  },
                ]}
              />

              <Derivation
                title="Little’s Law Concurrency & Burst Cold-Start Amplification"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Steady-State Concurrency C (Little’s Law)',
                    tex: 'C = \\lambda \\times D',
                    note: 'At arrival rate λ = 500 RPS and average execution duration D = 0.12 s (120 ms), steady-state concurrency is C = 500 × 0.12 = 60 active sandboxes.',
                  },
                  {
                    label: 'Downstream Tail-Latency Feedback Loop',
                    tex: '\\text{If DB slows } D: 0.12\\text{ s} \\to 1.2\\text{ s} \\implies C = 500 \\times 1.2 = 600\\text{ sandboxes}',
                    note: 'Even at constant traffic λ = 500 RPS, a 10× database slowdown forces 540 new cold starts simultaneously!',
                  },
                  {
                    label: 'Provisioned Concurrency Headroom Equation',
                    tex: 'C_{\\text{cold/s}} = \\max\\!\\left(0,\\; \\lceil \\lambda(t) \\cdot D(t) \\rceil - C_{\\text{warm}}(t)\\right)',
                    note: 'Because 540 cold starts queue requests during Init, latency snowballs unless you cap concurrency, shed load, or pre-warm Provisioned Concurrency.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the sequence diagram and Little’s Law derivation together to see where cold-start latency lives
                and why it explodes under downstream stalls:
              </p>
              <ul>
                <li>
                  <strong>Reading the Boot Pipeline (Steps 1–5):</strong> Steps 1–3 belong to the cloud provider’s
                  control plane and take a relatively fixed ~170–250 ms (leasing a slot, lazy-mounting 512 KiB image
                  chunks, and booting the minimal KVM guest kernel). Step 4 (<strong>Init</strong>: 80 ms–6,000 ms) is
                  controlled by your code—importing heavy SDKs or scanning a JVM classpath dominates cold starts before
                  Step 5 (<strong>Invoke</strong>) can even begin.
                </li>
                <li>
                  <strong>Reading the Little’s Law Derivation:</strong> Steady-state concurrency equals arrival rate
                  times duration (<code>C = λ × D</code>). At <code>λ = 500 RPS</code> and <code>D = 0.12 s</code>, you
                  need <code>60</code> sandboxes. If a slow database raises <code>D</code> 10× to <code>1.2 s</code>,
                  concurrency jumps to <code>600</code>—forcing <code>540</code> simultaneous cold starts even though
                  incoming traffic <code>λ</code> never increased!
                </li>
                <li>
                  <strong>Virtual Private Cloud (VPC) Elastic Network Interface (ENI) Myth vs. Reality:</strong> Prior to
                  2019, attaching a Lambda to a private VPC created a brand-new ENI per cold sandbox, adding{' '}
                  <strong>10–15 seconds</strong>. Since AWS Hyperplane ENI sharing (2019+), VPC-attached Lambdas reuse
                  pre-provisioned shared tunnel ENIs across functions in the same subnet/security group—cutting network
                  attach overhead to ~10 ms.
                </li>
                <li>
                  <strong>On-Demand OCI Chunking (ATC 2023):</strong> Most container images read only ~6% of their bytes
                  at startup. Flattening layers into deduplicated, content-addressed 512 KiB chunks cached across
                  Availability Zones (AZs) cuts multi-GB container cold starts by ~10×.
                </li>
              </ul>
            </>
          ),
          terms: ['Little’s Law Concurrency', 'Init vs. Invoke Phase', 'Convergent Encryption Chunking'],
          references: [
            {
              label: 'On-demand Container Loading in AWS Lambda',
              authors: 'Brooker, M., Danilov, M., Greenwood, C., & Piwonka, P.',
              venue: 'USENIX Annual Technical Conference (ATC)',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-faas-concurrency-cold-start',
          title: 'Diagnostic Check: FaaS Concurrency & Cold-Start Amplification',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'In request-per-sandbox FaaS, downstream latency spikes multiply active concurrency C = λ × D linearly, triggering cascading cold starts and database connection exhaustion.',
          visual: (
            <CheckQuestion
              scenario="An Amazon Web Services (AWS) Lambda checkout API runs at a steady arrival rate of λ = 400 Requests Per Second (RPS) with normal duration D = 100 ms (0.1 s), keeping 40 warm Firecracker sandboxes active. A downstream PostgreSQL lock stall increases average query duration to D = 1.5 s while traffic stays flat at 400 RPS."
              prompt="How many concurrent Lambda sandboxes does Little’s Law require during the stall, and what secondary failure cascade hits the service?"
              options={[
                {
                  id: 'a',
                  label: '40 sandboxes remain active; extra requests multiplex inside existing warm Firecracker MicroVMs',
                  detail: 'AWS Lambda automatically raises per-sandbox HTTP concurrency from 1 to 15 during DB stalls.',
                },
                {
                  id: 'b',
                  label: '600 concurrent sandboxes are needed (560 new cold starts), multiplying PostgreSQL connection pressure 15x',
                  detail: 'C = 400 RPS x 1.5 s = 600 sandboxes; 560 cold boots open new DB connections and push P99 latency even higher.',
                },
                {
                  id: 'c',
                  label: '400 sandboxes are needed; Init time is zero because container layers are always cached locally on every host',
                  detail: 'Cold starts never add latency when traffic arrival rate λ stays constant.',
                },
                {
                  id: 'd',
                  label: '0 new sandboxes spawn because FaaS drops any request whose duration exceeds 100 ms automatically',
                  detail: 'Control plane caps active concurrency at the 5-minute moving average.',
                },
              ]}
              correctId="b"
              explanation="Because AWS Lambda enforces 1 in-flight request per Firecracker MicroVM (a), Little’s Law (C = λ × D) jumps from 400 × 0.1 = 40 to 400 × 1.5 = 600 concurrent sandboxes. That forces 560 simultaneous cold boots across hosts (c, d), each executing Init and opening fresh database connections—further saturating the stalled PostgreSQL primary unless protected by RDS Proxy, circuit breakers, or multi-concurrency containers."
            />
          ),
          notes: (
            <>
              <p>
                Step through the calculation and check why each option succeeds or fails:
              </p>
              <ul>
                <li>
                  <strong>Apply Little’s Law (C = λ × D):</strong> Before the stall, <code>400 RPS × 0.1 s = 40</code>{' '}
                  warm sandboxes handle all traffic. When the PostgreSQL lock stretches duration to <code>1.5 s</code>,
                  required concurrency jumps to <code>400 × 1.5 = 600</code> sandboxes—requiring{' '}
                  <code>600 − 40 = 560</code> immediate cold boots.
                </li>
                <li>
                  <strong>Why (b) is right:</strong> Each of those 560 fresh Firecracker MicroVMs runs its Init phase
                  and opens a new database connection, multiplying pressure on the already-stalled PostgreSQL primary by
                  15× unless protected by RDS Proxy, concurrency caps, or circuit breakers.
                </li>
                <li>
                  <strong>Why (a) fails:</strong> AWS Lambda strictly enforces 1 in-flight request per MicroVM—it never
                  auto-multiplexes 15 requests inside a single sandbox like Cloud Run.
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Constant RPS does <em>not</em> mean zero cold starts; slowing down{' '}
                  <code>D</code> forces new sandboxes to spawn, and every cold sandbox still pays Init latency.
                </li>
                <li>
                  <strong>Why (d) fails:</strong> FaaS platforms scale up to meet concurrency up to your account quota—they
                  do not silently drop requests just because <code>D</code> exceeds 100 ms.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'snapstart-isolates-and-event-triggers',
      number: '6.1.2',
      title: 'Firecracker SnapStart, V8 Edge Isolates & Event-Driven Concurrency Cliffs',
      depth: 'internals',
      summary:
        'Memory-snapshot lazy restoration (Firecracker SnapStart / CRaC), multi-tenant V8 Isolates & WebAssembly (Wasm) sub-5 ms edge execution, and SQS/EventBridge retry storms that exhaust regional account concurrency.',
      prerequisites: ['faas-execution-and-cold-starts'],
      terms: [
        'AWS Lambda SnapStart',
        'userfaultfd Lazy Paging',
        'V8 Isolate',
        'WebAssembly (Wasm)',
        'SQS Event Source Mapping (ESM)',
      ],
      slides: [
        {
          id: 'firecracker-snapstart-and-lazy-paging',
          title: 'Firecracker VM Memory Snapshots: SnapStart, userfaultfd & Cloned-State Hazards',
          subtitle:
            'How lazy VM memory snapshots cut multi-second cold starts by 24x, and why cloned sandboxes must re-seed randomness and sockets',
          tag: 'Internals · VM Snapshot Restoration',
          fragments: 2,
          takeaway:
            'SnapStart freezes a post-Init MicroVM once and clones it via userfaultfd lazy page faults—cutting cold starts by >10×, but requiring CRaC hooks to re-seed PRNG entropy and reopen TLS/DB sockets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SnapStartLifecycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Lazy Page Faulting Beats Eager RAM Restore
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A warmed Spring Boot or PyTorch MicroVM can hold <strong>512 MiB–2 GiB</strong> of initialized
                      heap, yet a single invocation touches only <strong>15–30%</strong> of those 4 KiB memory pages.
                      Using Linux <code>userfaultfd</code>, the hypervisor resumes vCPU registers immediately (~45 ms) and
                      fetches only faulted 4 KiB pages over the network/NVMe cache on demand.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Uniqueness Hazard: Cloned Entropy &amp; Stale Sockets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because 200 concurrent cold starts all clone the <strong>identical memory snapshot</strong>, any{' '}
                      <strong>Universally Unique Identifier (UUID)</strong>, <strong>PRNG</strong> seed,{' '}
                      <strong>Transport Layer Security (TLS)</strong> session ticket, or open TCP socket created during
                      Init is duplicated verbatim across all 200 sandboxes! Always use{' '}
                      <code>beforeCheckpoint()</code> / <code>afterRestore()</code> hooks to close sockets and re-seed
                      from <code>/dev/urandom</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the two rows of the SnapStart diagram to see how cold starts drop from ~5.8 s to ~240 ms:
              </p>
              <ul>
                <li>
                  <strong>Phase 1 (Publish-Time Snapshot, paid once):</strong> When you publish a version, AWS boots one
                  MicroVM, runs the full ~5.8 s Init, invokes CRaC <code>beforeCheckpoint()</code> so your code closes
                  network sockets, pauses the vCPUs, and saves encrypted 4 KiB memory pages into a chunked S3/NVMe cache.
                </li>
                <li>
                  <strong>Phase 2 (Invoke-Time Restore, cloned N times):</strong> On a cold request, Firecracker loads
                  only vCPU registers (~45 ms) and uses Linux <code>userfaultfd</code> to page in just the 15–30% of
                  4 KiB memory pages the request touches—then calls <code>afterRestore()</code> before invoking your
                  handler.
                </li>
              </ul>
              <Callout kind="pitfall" title="Cryptographic Nonce Reuse Across VM Clones">
                In cryptographic protocols like AES-GCM or ECDSA, reusing the exact same PRNG state or nonce across two
                cloned VMs allows an attacker to XOR ciphertexts and recover plaintext or private keys! Hypervisors
                mitigate this at the kernel level via <code>vmgenid</code> (Virtual Machine Generation ID), which
                exposes a monotonic counter to the guest kernel’s ChaCha20 RNG on every snapshot restore—while
                user-space language pools (Java <code>SecureRandom</code>, Python/OpenSSL buffers) still rely on CRaC
                or <code>pthread_atfork</code>-style restore hooks.
              </Callout>
              <p>
                <strong>2024–2026 Expansion:</strong> AWS Lambda SnapStart initially launched for Java 11/17/21 and
                expanded in late 2024 to <strong>Python 3.12+ and .NET 8+</strong>, cutting heavy ML/data-SDK Python
                cold starts (e.g., <code>pandas</code>, <code>numpy</code>, <code>pydantic</code>) from ~1.8 s to
                ~150–250 ms.
              </p>
            </>
          ),
          terms: ['AWS Lambda SnapStart', 'userfaultfd Lazy Paging', 'vmgenid'],
          references: [
            {
              label: 'AWS Lambda SnapStart & Runtime Restore Hooks',
              authors: 'Amazon Web Services',
              venue: 'AWS Lambda Developer Guide',
              year: 2025,
            },
          ],
        },
        {
          id: 'v8-isolates-and-wasm-edge',
          title: 'V8 Isolates & WebAssembly (Wasm): Sub-5 ms Edge Compute (Cloudflare Workers)',
          subtitle:
            'Packing thousands of JS and Wasm sandboxes into one warm process at global edge locations with CPU-only billing',
          tag: 'Internals · Isolate Sandboxing',
          fragments: 2,
          takeaway:
            'V8 Isolates eliminate guest kernels and MicroVM boot completely (<5 ms startup, ~3 MB/tenant), charging only active CPU milliseconds while trading away native Linux syscalls and fork().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Cold-Start Time Across Serverless Runtimes (ms, Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'V8 Isolate + Wasm (Cloudflare Workers)',
                    sublabel: 'Shared OS process · ~3 MB heap · CPU-time metered',
                    value: 4,
                    displayValue: '~4 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'Firecracker SnapStart (Python / Java)',
                    sublabel: 'userfaultfd lazy RAM restore · full Linux guest',
                    value: 220,
                    displayValue: '~220 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Firecracker Cold Python (128 MB)',
                    sublabel: 'Fresh KVM boot + pip import Init',
                    value: 450,
                    displayValue: '~450 ms',
                    tone: 'purple',
                  },
                  {
                    label: 'Cloud Run Container (Go / Node)',
                    sublabel: 'gVisor / container boot · M=80 concurrency amortizes',
                    value: 850,
                    displayValue: '~850 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Cold JVM Container (No SnapStart)',
                    sublabel: 'Full Spring Boot classpath scan + JIT warmup',
                    value: 5800,
                    displayValue: '5,800 ms',
                    tone: 'danger',
                  },
                ]}
                footnote="Cold-start ranges depend on package size and runtime; V8 Isolates avoid per-tenant OS boot entirely by hosting thousands of sandboxed V8 contexts in one long-lived worker process."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Isolate Density &amp; CPU-Time Billing (Zero Idle Wait Tax)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In an <strong>Operating System (OS)</strong> worker process running V8, each customer’s{' '}
                      <strong>JSON Web Token (JWT)</strong> verifier or edge proxy gets an isolated heap +{' '}
                      <strong>Just-In-Time (JIT)</strong> context (~3 MB overhead, <strong>&lt; 5 ms</strong> cold
                      create). While awaiting upstream <code>fetch()</code> Input/Output (I/O) responses, the isolate
                      yields the thread—so billing measures active <strong>CPU time</strong>, not wall-clock idle
                      wait!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Security &amp; Capability Boundaries vs. MicroVMs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because tenants share virtual address space inside one process, Spectre-class timing side
                      channels require disabling high-resolution timers, pointer compression cages, and{' '}
                      <strong>Address Space Layout Randomization (ASLR)</strong> + process-pool sharding by trust tier.
                      You also lose arbitrary <strong>Foreign Function Interface (FFI)</strong> C++ binaries,{' '}
                      <code>fork()</code>, local filesystem sockets, and Graphics Processing Unit (GPU) drivers—unless
                      compiled to <strong>WebAssembly (Wasm)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the logarithmic scale in the chart above: moving from a cold JVM container (<code>5,800 ms</code>)
                to SnapStart (<code>~220 ms</code>) is a 26× drop, and moving from SnapStart to a V8 Isolate (
                <code>~4 ms</code>) is another 50× drop because there is zero guest OS or MicroVM boot. Use this rule
                of thumb when choosing between <strong>Edge Isolates</strong> and <strong>MicroVM / Container FaaS</strong>:
              </p>
              <ul>
                <li>
                  <strong>Choose V8 Isolates / Wasm (Cloudflare Workers, Fastly Compute, Deno Deploy):</strong> When logic
                  is latency-sensitive HTTP glue, auth, header rewriting, rate limiting, or streaming SSE/AI gateway
                  orchestration running at global POPs where <code>&lt; 5 ms</code> startup and zero I/O-wait billing
                  matter (you are billed only for active CPU milliseconds, not time spent awaiting upstream{' '}
                  <code>fetch()</code>).
                </li>
                <li>
                  <strong>Choose Firecracker / Cloud Run:</strong> When workloads need native Linux shared libraries (
                  <code>ffmpeg</code>, <code>libpq</code>, headless Chromium, PyTorch/NumPy C extensions), POSIX{' '}
                  <code>/tmp</code> scratch, arbitrary <code>fork()</code>, or VPC-private database access—capabilities
                  blocked inside V8’s Spectre-hardened sandbox.
                </li>
              </ul>
            </>
          ),
          terms: ['V8 Isolate', 'WebAssembly (Wasm)', 'CPU-Time Billing'],
          references: [
            {
              label: 'Cloudflare Workers Runtime Architecture: How V8 Isolates Work',
              authors: 'Cloudflare Engineering',
              venue: 'Cloudflare Developers Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'event-triggers-sqs-retry-and-quota-cliffs',
          title: 'Event-Driven Triggers: SQS Retry Amplification & Account Concurrency Exhaustion',
          subtitle:
            'How queue visibility timeouts, poison-pill retries, and uncapped async pollers can starve live synchronous APIs',
          tag: 'Internals · Async Failure Cascades',
          fragments: 0,
          takeaway:
            'Never set SQS VisibilityTimeout below 6× Lambda Timeout, always return partial batchItemFailures, and cap async ESM MaximumConcurrency so poisoned retries cannot exhaust your regional account quota.',
          visual: (
            <CodeWalkthrough
              title="Resilient SQS Partial-Batch Lambda Consumer (Idempotent + Bounded)"
              filename="sqs_partial_batch_handler.py"
              language="python"
              code={SQS_HANDLER_CODE}
              steps={[
                {
                  title: 'Reuse Warm Sandbox Database Connection',
                  lines: [4, 5, 6],
                  tag: 'Warm Global State',
                  explanation:
                    'Initializing DB_CONN and boto3 clients outside lambda_handler() runs once during the Init phase and persists across warm invocations—remembering to bound total Lambdas via Reserved/Max Concurrency so connections stay below Database (DB) max_connections.',
                },
                {
                  title: 'Guard Against Remaining Execution Time vs. VisibilityTimeout',
                  lines: [16, 17, 18],
                  tag: 'Lease Safety',
                  explanation:
                    'If SQS VisibilityTimeout (e.g., 30 s) is shorter than FunctionTimeout (e.g., 60 s), SQS redelivers in-flight messages to a second sandbox while the first is still running! Always configure VisibilityTimeout >= 6 × FunctionTimeout and skip work when remaining time is low.',
                },
                {
                  title: 'Enforce Idempotency with Conditional Writes',
                  lines: [21, 22, 23, 24, 25, 31, 32],
                  tag: 'At-Least-Once Safe',
                  explanation:
                    'SQS Standard guarantees at-least-once delivery. Using DynamoDB ConditionExpression="attribute_not_exists(order_id)" ensures duplicate retries see ConditionalCheckFailedException and safely acknowledge instead of double-charging.',
                },
                {
                  title: 'Report Partial Batch Failures (ReportBatchItemFailures)',
                  lines: [9, 33, 36, 39],
                  tag: 'No Poison-Pill Loops',
                  explanation:
                    'Without batchItemFailures, one malformed JavaScript Object Notation (JSON) message in a 10-item batch forces SQS to retry all 9 healthy messages repeatedly until maxReceiveCount moves the batch to the Dead-Letter Queue (DLQ). Returning batchItemFailures deletes healthy items immediately.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the four defensive patterns in the code walkthrough above: (1) initialize <code>DB_CONN</code>{' '}
                at module scope so warm MicroVMs reuse connections, (2) check{' '}
                <code>get_remaining_time_in_millis()</code> so slow batches abort before SQS’s lease expires, (3) guard
                writes with DynamoDB <code>ConditionExpression</code> so duplicate deliveries safely acknowledge, and (4)
                return <code>batchItemFailures</code> so one poison-pill message goes to the DLQ without forcing nine
                healthy items to retry.
              </p>
              <Callout kind="pitfall" title="The Regional Account Concurrency Exhaustion Outage">
                Every AWS account shares a default regional Lambda concurrency pool (commonly <code>1,000</code>{' '}
                concurrent sandboxes across <em>all</em> functions in that Region!). When an uncapped SQS ESM or
                EventBridge rule encounters a downstream DB outage, the ESM poller ramps up by{' '}
                <code>+60</code> concurrent workers per minute until it consumes all <code>1,000</code> slots—causing
                unrelated synchronous customer-facing APIs (login, checkout) to fail with{' '}
                <code>429 TooManyRequestsException</code>. Always configure <strong>Maximum Concurrency</strong> on
                SQS ESMs (or <strong>Reserved Concurrency</strong> on async consumers) to isolate blast radius!
              </Callout>
              <p>
                <strong>EventBridge &amp; Asynchronous Invoke Retry Amplification:</strong> Asynchronous Lambda
                invocations (S3 notifications, EventBridge, SNS) automatically retry twice with exponential backoff
                and keep events in an internal queue for up to <code>6 hours</code>. If an unhandled 500 error triggers
                downstream writes before failing, 3× retry amplification plus SQS redelivery can create a 10× traffic
                storm during partial brownouts unless guarded by idempotency keys and Dead-Letter Queues (DLQs).
              </p>
            </>
          ),
          terms: [
            'SQS Event Source Mapping (ESM)',
            'VisibilityTimeout',
            'ReportBatchItemFailures',
            'Account Concurrency Exhaustion',
          ],
          references: [
            {
              label: 'Using Lambda with Amazon SQS: Partial Batch Responses & Maximum Concurrency',
              authors: 'Amazon Web Services',
              venue: 'AWS Lambda Operator Guide',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-isolates-snapstart-and-sqs',
          title: 'Diagnostic Check: SnapStart Hazards, V8 Isolates & SQS Quota Cliffs',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'SnapStart clones require runtime restore hooks for entropy/sockets, V8 Isolates trade Linux syscalls for sub-5 ms density, and SQS consumers need VisibilityTimeout >= 6× Timeout plus bounded concurrency.',
          visual: (
            <CheckQuestion
              scenario="A fintech platform enables AWS Lambda SnapStart on a Python token-issuing function (which initializes a random seed and HTTPS connection pool at module import time) AND runs an uncapped Amazon Simple Queue Service (SQS) consumer with FunctionTimeout = 60 s and VisibilityTimeout = 20 s."
              prompt="Which pair of production failures will occur under burst load and downstream latency?"
              options={[
                {
                  id: 'a',
                  label: 'V8 Isolates crash due to userfaultfd limits, and SQS drops all messages after 20 s without retrying',
                  detail: 'SnapStart uses V8 Isolates internally and SQS deletes unacknowledged messages at VisibilityTimeout.',
                },
                {
                  id: 'b',
                  label: 'SnapStart restores are slower than cold JVM boots, while SQS FIFO blocks all regional API Gateway routes',
                  detail: 'Lazy page faulting makes SnapStart 5x slower than eager full-memory download.',
                },
                {
                  id: 'c',
                  label: 'Cloned SnapStart MicroVMs emit duplicate PRNG tokens/broken pooled sockets, while SQS redelivers in-flight messages at 20 s and drains the 1,000-slot account concurrency pool',
                  detail: 'Snapshot clones inherit identical module-level state without restore hooks, and VisibilityTimeout < Timeout triggers overlapping retries.',
                },
                {
                  id: 'd',
                  label: 'Cloudflare Workers blocks the SQS Event Source Mapping (ESM) because Python cannot compile to WebAssembly',
                  detail: 'AWS Lambda executes Python handlers inside Cloudflare V8 Isolates.',
                },
              ]}
              correctId="c"
              explanation="SnapStart freezes post-Init RAM once and clones it across cold starts: any PRNG state or socket initialized before snapshot is duplicated identically across clones unless refreshed in an afterRestore hook (eliminating a, b, d). Meanwhile, SQS VisibilityTimeout (20 s) < Lambda FunctionTimeout (60 s) causes SQS to hand running messages to duplicate workers at t=20 s; without Maximum/Reserved Concurrency, the ESM poller scales until it exhausts the regional account concurrency quota and starves synchronous APIs."
            />
          ),
          notes: (
            <>
              <p>
                Break this scenario into its two independent failure mechanisms and verify why each option is right or
                wrong:
              </p>
              <ul>
                <li>
                  <strong>Failure 1 — SnapStart Cloned Memory State:</strong> SnapStart snapshots post-Init RAM once and
                  clones that memory across every cold start. Without an <code>afterRestore()</code> hook, every cloned
                  MicroVM inherits the exact same PRNG seed (producing duplicate tokens) and dead/shared HTTPS sockets.
                </li>
                <li>
                  <strong>Failure 2 — SQS Lease Mismatch &amp; Quota Exhaustion:</strong> Because{' '}
                  <code>VisibilityTimeout (20 s) &lt; FunctionTimeout (60 s)</code>, SQS hands still-running messages to
                  duplicate workers at <code>t = 20 s</code>. With no <code>MaximumConcurrency</code> cap, the ESM
                  poller scales at <code>+60/min</code> until it consumes the regional 1,000-slot Lambda quota and
                  starves synchronous APIs.
                </li>
                <li>
                  <strong>Why (c) is right:</strong> It accurately names both the cloned PRNG/socket bug and the 20 s
                  redelivery + regional quota exhaustion cascade.
                </li>
                <li>
                  <strong>Why (a), (b), and (d) fail:</strong> SnapStart uses Firecracker MicroVMs and{' '}
                  <code>userfaultfd</code> lazy paging (24× faster, not V8 Isolates or 5× slower as (a) and (b) claim),
                  SQS retries after <code>VisibilityTimeout</code> instead of dropping messages (a), and AWS Lambda never
                  executes inside Cloudflare V8 Isolates (d).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
