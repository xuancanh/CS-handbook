import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { LandingZoneObservabilityLab } from './labs/LandingZoneObservabilityLab';

function OtelGatewayTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-tier OpenTelemetry Collector pipeline using LoadBalanceExporter consistent hashing by trace_id to stateful tail-sampling gateway collectors"
    >
      <defs>
        <marker id="og-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="og-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="og-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Two-Tier OTel Collector Fleet: Consistent-Hash Trace Routing &amp; Tail-Sampling Gateways
      </text>

      <rect x="20" y="52" width="160" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="100" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        1. Node DaemonSets
      </text>
      <text x="100" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        memory_limiter + batch
      </text>
      <text x="100" y="110" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        LoadBalanceExporter:
      </text>
      <text x="100" y="128" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        hash(trace_id) % N
      </text>

      <line x1="180" y1="78" x2="226" y2="68" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#og-arr-accent)" />
      <line x1="180" y1="122" x2="226" y2="132" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#og-arr-purple)" />

      {/* Two Gateway Pods */}
      <rect x="230" y="44" width="214" height="48" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="337" y="64" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--purple)">
        2a. Tail Gateway Pod #0
      </text>
      <text x="337" y="80" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Holds all spans for trace A (20s)
      </text>

      <rect x="230" y="106" width="214" height="48" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="337" y="126" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--purple)">
        2b. Tail Gateway Pod #1
      </text>
      <text x="337" y="142" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Holds all spans for trace B (20s)
      </text>

      <line x1="444" y1="68" x2="484" y2="88" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#og-arr-ok)" />
      <line x1="444" y1="130" x2="484" y2="110" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#og-arr-ok)" />

      <rect x="488" y="52" width="160" height="96" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="568" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        3. Tail Policy Engine
      </text>
      <text x="568" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        100% status == ERROR
      </text>
      <text x="568" y="110" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        100% latency &gt; 500ms
      </text>
      <text x="568" y="128" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1% healthy 200 OKs
      </text>

      <line x1="648" y1="100" x2="676" y2="100" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#og-arr-ok)" />

      <rect x="680" y="52" width="140" height="96" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="750" y="74" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        4. Trace &amp; TSDB
      </text>
      <text x="750" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Tempo / Jaeger Store
      </text>
      <text x="750" y="110" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Bounded Prom TSDB
      </text>
      <text x="750" y="128" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        + Exemplars link!
      </text>

      <rect x="20" y="164" width="800" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="188" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Why Round-Robin Fails: If Frontend span hits Pod #0 and DB error span hits Pod #1, Pod #0 drops the slow trace!
      </text>
    </svg>
  );
}

function PrivateLinkGovernanceSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cross-account AWS PrivateLink governance using VPC Endpoint Policies with aws:PrincipalOrgID to prevent data exfiltration to external attacker accounts"
    >
      <defs>
        <marker id="pl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pl-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Cross-Account PrivateLink Governance: Defeating Exfiltration via VPC Endpoint Policies
      </text>

      <rect x="24" y="50" width="212" height="100" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="130" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Prod Workload VPC
      </text>
      <text x="130" y="91" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        Compromised Pod (SSRF)
      </text>
      <text x="130" y="109" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        No IGW / NAT route!
      </text>
      <text x="130" y="127" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Calls S3 Gateway Endpoint
      </text>

      <line x1="236" y1="100" x2="278" y2="100" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pl-arr-ok)" />

      <rect x="282" y="50" width="246" height="100" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="405" y="72" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        VPC Endpoint Policy Gate
      </text>
      <text x="405" y="91" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        aws:ResourceOrgID == o-prod123
      </text>
      <text x="405" y="109" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        aws:PrincipalOrgID == o-prod123
      </text>
      <text x="405" y="129" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Evaluates on Hyperplane edge
      </text>

      <line x1="528" y1="80" x2="574" y2="72" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pl-arr-ok)" />
      <line x1="528" y1="120" x2="574" y2="132" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#pl-arr-danger)" />

      <rect x="578" y="46" width="234" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="695" y="66" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">
        Company Prod S3 (o-prod123)
      </text>
      <text x="695" y="82" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ALLOWED (PrivateLink Backbone)
      </text>

      <rect x="578" y="108" width="234" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="695" y="128" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--danger)">
        Attacker S3 Bucket (External)
      </text>
      <text x="695" y="144" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        DENIED (ResourceOrgID mismatch!)
      </text>

      <rect x="24" y="164" width="788" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="418" y="186" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PrivateLink without an Endpoint Policy still lets an attacker copy secrets to ANY public S3 bucket in the region!
      </text>
    </svg>
  );
}

export const fleetObservabilitySovereignKmsAndLabTopic: Topic = {
  id: 'fleet-observability-sovereign-kms-and-lab',
  number: '9.2',
  title: 'Fleet Observability Pipelines, Sovereign KMS, 2024–2026 SOTA & Forensics',
  summary:
    'Architect two-tier OTel Collector fan-in and tail-sampling routers, bound high-cardinality TSDB RAM explosions, enforce PrivateLink OrgID and BYOK/HYOK KMS boundaries, survey 2024–2026 SOTA, and triage real incidents.',
  status: 'ready',
  sections: [
    {
      id: 'otel-fanin-tail-routers-and-tsdb',
      number: '9.2.1',
      title: 'OTel Collector Fan-In, Tail-Sampling Routers & High-Cardinality TSDB Bounds',
      depth: 'internals',
      summary:
        'Trace consistent-hash LoadBalanceExporter routing across DaemonSets and Gateway Collectors, and bound TSDB inverted-index RAM explosions that blow up Prometheus and SaaS observability bills.',
      prerequisites: [
        'Section 9.1.2 (Tail-Sampling Math & Buffer Bounds)',
        'cloud-08-iac-obs (Ch 8: OpenTelemetry Basics)',
      ],
      terms: [
        'LoadBalanceExporter (trace_id Hash)',
        'Tail-Sampling Gateway Tier',
        'TSDB Inverted-Index Cardinality',
        'Prometheus Exemplars',
      ],
      slides: [
        {
          id: 'otel-collector-fanin-architecture',
          title: 'OTel Collector Fan-In & Stateful Tail-Sampling Routers',
          subtitle:
            'Why edge DaemonSets must consistent-hash by trace_id into a two-tier stateful Gateway pool rather than round-robinning spans',
          tag: 'Internals · Telemetry Pipeline',
          fragments: 2,
          takeaway:
            'Tail-based sampling requires every span sharing a trace_id to converge on the same Gateway Collector instance via hash(trace_id) % N; edge DaemonSets handle local batching and memory_limiter backpressure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <OtelGatewayTopologySvg />
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Pipeline Terms On-Canvas:</strong> <strong>OTel (OpenTelemetry)</strong> is the vendor-neutral
                  collector and telemetry standard; <strong>OTLP (OpenTelemetry Protocol)</strong> is its gRPC/HTTP wire
                  format; a <strong>DaemonSet</strong> runs one local agent on every cluster node; and a{' '}
                  <strong>TSDB (Time-Series Database)</strong> (such as Prometheus) stores timestamped numeric metrics
                  indexed by label sets.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tier 1: Node DaemonSet Agent</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Runs on every Kubernetes node/VM via host-local <code>localhost:4317</code> gRPC OTLP. Applies{' '}
                      <code>k8sattributes</code> enrichment, <code>memory_limiter</code> (sheds before node OOM), and
                      the OTel <code>loadbalancing</code> exporter hashing <code>trace_id</code> across Tier 2 DNS SRV
                      endpoints.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Tier 2: Stateful Tail-Sampling Gateway
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Holds each trace’s spans in RAM for <code>decision_wait</code> (e.g., <code>15–30s</code>). Notice
                      one subtle rule: <strong>autoscaling Tier 2 mid-incident reshuffles the hash ring</strong>,
                      splitting active traces temporarily—so size Gateways with static headroom or consistent-hash
                      rings!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the four stages of the OpenTelemetry (<strong>OTel</strong>) pipeline diagram
                above:
              </p>
              <ol>
                <li>
                  <strong>Stage 1 — Node DaemonSets:</strong> Application pods emit spans locally to{' '}
                  <code>localhost:4317</code> over OTLP gRPC. The DaemonSet adds Kubernetes metadata, protects node RAM
                  via <code>memory_limiter</code>, and uses <code>LoadBalanceExporter</code> to compute{' '}
                  <code>hash(trace_id) % N</code>.
                </li>
                <li>
                  <strong>Stage 2 — Stateful Tail Gateways (#0, #1, …):</strong> Because of consistent hashing, every
                  span belonging to <code>trace A</code> converges on Pod #0 for the 20-second{' '}
                  <code>decision_wait</code> window. Round-robin fails here: if the frontend span lands on Pod #0 and
                  the downstream DB error span lands on Pod #1, Pod #0 sees an incomplete healthy trace and drops it!
                </li>
                <li>
                  <strong>Stage 3 — Tail Policy Engine:</strong> Once the trace completes, the gateway deterministically
                  keeps <code>100%</code> of <code>ERROR</code> or slow (<code>&gt; 500ms</code>) traces and keeps only{' '}
                  <code>1%</code> of healthy <code>200 OK</code> traces.
                </li>
                <li>
                  <strong>Stage 4 — Tempo/Jaeger + TSDB + Exemplars:</strong> Meanwhile, an{' '}
                  <strong>OTel SpanMetrics Connector</strong> computes RED metrics (Rate, Errors, Duration histograms)
                  from <em>100% of unsampled spans</em> in memory before tail-dropping—giving exact SLO error-budget
                  math in Prometheus TSDB at 1/100th the trace storage cost. Note Panel 2’s warning: autoscaling Tier 2
                  mid-incident reshuffles the hash ring, so provision static headroom.
                </li>
              </ol>
            </>
          ),
          terms: ['LoadBalanceExporter (trace_id Hash)', 'Tail-Sampling Gateway Tier'],
          references: [
            {
              label: 'OpenTelemetry Collector Architecture & Tail Sampling Processor',
              authors: 'CNCF OpenTelemetry',
              venue: 'opentelemetry.io/docs/collector/',
            },
          ],
        },
        {
          id: 'tsdb-cardinality-and-bill-explosions',
          title: 'High-Cardinality TSDB RAM Bounds & Observability Bill Explosions',
          subtitle:
            'Why one unbounded label turns 1,000 Prometheus series into 50,000,000 series and how Exemplars eliminate the trade-off',
          tag: 'Internals · TSDB Scaling',
          fragments: 2,
          takeaway:
            'TSDB inverted-index RAM scales with the Cartesian product of metric labels; keep metric labels bounded (< 10^4 series/metric) and offload high-cardinality IDs to Exemplars, traces, and structured logs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Active Prometheus TSDB (Time-Series Database) Series & Head-Block RAM Growth by Label Design (Log₁₀ Series)"
                defaultScale="log"
                items={[
                  {
                    label: 'Bounded SLO Histogram',
                    sublabel: 'service(10) × status(4) × 8 buckets',
                    value: 320,
                    displayValue: '320 series (~1 MB RAM)',
                    tone: 'ok',
                  },
                  {
                    label: '+ K8s Pod & AZ Labels',
                    sublabel: '× 200 pods × 3 AZs (churns on deploy)',
                    value: 192000,
                    displayValue: '192k series (~0.6 GB RAM)',
                    tone: 'warn',
                  },
                  {
                    label: '+ Unbounded customer_id',
                    sublabel: '× 50,000 active tenants (bill shock!)',
                    value: 16000000,
                    displayValue: '16M series (~48 GB RAM + $$$)',
                    tone: 'danger',
                  },
                  {
                    label: '+ request_id / trace_id',
                    sublabel: 'Every HTTP call creates a new series',
                    value: 100000000,
                    displayValue: '100M+ series (TSDB OOM Crash)',
                    tone: 'danger',
                  },
                ]}
                footnote="TSDB (Time-Series Database) stores ~3–5 KiB of inverted-index + XOR chunk head memory per active series over Prometheus's 2-hour head-block window; SaaS vendors often bill $0.05–$0.10 per custom metric series/month."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. The SaaS Bill &amp; TSDB OOM Multiplier
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A single developer PR adding <code>user_id</code> or raw <code>url_path</code> (containing UUIDs
                      like <code>/orders/9f1c...</code>) to an HTTP histogram creates millions of unique label tuples
                      inside Prometheus’s 2-hour head block—crashing TSDB pods with OOMKilled or triggering six-figure
                      monthly SaaS overage bills overnight.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Fix: Route Normalization + Exemplars
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Always use parameterized HTTP templates (<code>/orders/:id</code>), drop ephemeral labels via OTel{' '}
                      <code>metricstransform</code> / Prometheus <code>metric_relabel_configs</code>, and attach{' '}
                      <code>trace_id</code> as a <strong>Prometheus Exemplar</strong> (sampled out-of-band per bucket,
                      zero inverted-index series growth!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step-by-step down the log-scale chart above to watch the Cartesian product of metric labels explode
                inside a Time-Series Database (<strong>TSDB</strong>):
              </p>
              <ol>
                <li>
                  <strong>Bounded SLO (Service Level Objective) Histogram:</strong>{' '}
                  <code>10 services × 4 status codes × 8 latency buckets = 320</code> active series—only{' '}
                  <code>~1 MB</code> of head-block RAM.
                </li>
                <li>
                  <strong>+ Pod &amp; AZ Labels:</strong> Multiplying by <code>200 pods × 3 AZs</code> jumps to{' '}
                  <code>192,000</code> series (<code>~0.6 GB</code> RAM). Worse, every rolling deployment replaces 500
                  pod names, causing <em>series churn</em> that doubles or triples active series in Prometheus’s 2-hour
                  head block until old series age out.
                </li>
                <li>
                  <strong>+ Unbounded <code>customer_id</code>:</strong> Multiplying by <code>50,000</code> tenants hits{' '}
                  <code>16,000,000</code> series (<code>~48 GB</code> RAM, and at <code>$0.05/series/month</code> on a
                  SaaS vendor, an instant <code>$800,000/month</code> bill shock!).
                </li>
                <li>
                  <strong>+ <code>request_id</code> / <code>trace_id</code>:</strong> Every single HTTP call mints a
                  permanent new inverted-index entry until the TSDB OOM-kills.
                </li>
              </ol>
              <p>
                Panel 2 gives the fix: normalize URLs to parameterized templates (<code>/orders/:id</code>), aggregate
                away ephemeral <code>pod</code> labels via recording rules, and attach <code>trace_id</code> as an
                out-of-band <strong>Prometheus Exemplar</strong> so engineers jump straight from a spiked latency bucket
                to a trace without adding a single TSDB series.
              </p>
            </>
          ),
          terms: ['TSDB Inverted-Index Cardinality', 'Prometheus Exemplars'],
        },
        {
          id: 'check-otel-and-cardinality',
          title: 'Diagnostic Check: OTel Tail Routing & TSDB Cardinality Explosion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Tail-sampling requires trace_id consistent hashing across collectors, while high-cardinality identifiers belong in Exemplars and traces—never in TSDB metric labels.',
          visual: (
            <CheckQuestion
              scenario="An observability platform team spots two alerts: (1) Their 6-pod OTel Tail-Sampling Gateway is dropping 80% of slow multi-service traces because upstream DaemonSets use round-robin gRPC load balancing; (2) Prometheus head-block RAM spiked from 4 GiB to 64 GiB after a microservice began exporting `http_request_duration_seconds` with a `raw_url` label containing user UUIDs."
              prompt="Which remediation fixes BOTH failures cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Switch the OTel Gateway to 0.1% head sampling and double Prometheus heap RAM to 128 GiB',
                  detail: 'Head sampling removes the need for LoadBalanceExporter and more RAM fixes UUID labels permanently.',
                },
                {
                  id: 'b',
                  label: 'Enable HTTP/2 keepalives on round-robin gRPC and store raw_url inside Prometheus alerting rule labels',
                  detail: 'Persistent gRPC streams pin trace_ids automatically without consistent hashing.',
                },
                {
                  id: 'c',
                  label: 'Configure OTel DaemonSets with LoadBalanceExporter hashing on trace_id (1), and strip raw_url UUIDs into route templates (/orders/:id) while attaching trace_id via Prometheus Exemplars (2)',
                  detail: 'trace_id hashing routes every span of a trace to the same tail gateway, and normalized routes + Exemplars restore bounded TSDB cardinality.',
                },
                {
                  id: 'd',
                  label: 'Move all metrics into CloudTrail S3 Object Lock buckets and increase tail decision_wait to 600s',
                  detail: 'Increasing decision_wait to 600s reduces OTel Gateway RAM usage by 30×.',
                },
              ]}
              correctId="c"
              explanation="With round-robin balancing across 6 tail gateways, spans from one distributed trace scatter across multiple pods so no single pod sees the slow root or error span (dropping 80%+ of error traces). Switching DaemonSets to LoadBalanceExporter (hash(trace_id) % N) fixes trace assembly, while normalizing raw_url UUIDs into bounded route templates + Prometheus Exemplars collapses TSDB inverted-index RAM back to normal."
            />
          ),
          notes: (
            <>
              <p>
                Diagnose both production alerts from the scenario: (1) 80% of slow distributed traces are missing because
                the 6-pod OTel Tail-Sampling Gateway receives spans via round-robin gRPC, and (2) Prometheus head-block
                RAM jumped from <code>4 GiB</code> to <code>64 GiB</code> because <code>raw_url</code> contains user
                UUIDs.
              </p>
              <ul>
                <li>
                  <strong>(a) Fails:</strong> Switching to <code>0.1%</code> head sampling drops <code>99.9%</code> of
                  rare faults, and unbounded UUID cardinality grows monotonically until even <code>128 GiB</code> OOMs.
                </li>
                <li>
                  <strong>(b) Fails:</strong> HTTP/2 keepalives pin a <em>TCP connection</em> from one pod, not all
                  spans sharing a <code>trace_id</code> across separate microservices, and moving <code>raw_url</code>{' '}
                  into alerting labels still explodes series.
                </li>
                <li>
                  <strong>(c) Correct:</strong> <code>LoadBalanceExporter</code> consistent-hashes on{' '}
                  <code>trace_id</code> so every span of a trace reaches the same gateway pod, while normalized routes
                  (<code>/orders/:id</code>) + Exemplars restore bounded TSDB memory.
                </li>
                <li>
                  <strong>(d) Fails:</strong> CloudTrail is an AWS API audit log (not a TSDB), and increasing{' '}
                  <code>decision_wait</code> to <code>600s</code> multiplies gateway buffer RAM by 30× rather than
                  shrinking it!
                </li>
              </ul>
              <p>
                Section 9.2.2 next examines cross-account PrivateLink governance and sovereign cryptographic boundaries
                (BYOK vs. HYOK External Key Stores).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'privatelink-governance-and-byok-hyok',
      number: '9.2.2',
      title: 'Cross-Account PrivateLink Governance & BYOK/HYOK Sovereign KMS Boundaries',
      depth: 'internals',
      summary:
        'Prevent VPC-endpoint data exfiltration with PrivateLink PrincipalOrgID policies and compare native Cloud KMS, Bring Your Own Key (BYOK), and Hold Your Own Key (HYOK / XKS) sovereign boundaries.',
      prerequisites: [
        'Section 9.1.1 (Multi-Account Landing Zones)',
        'cloud-06-networking-mesh (Ch 5: PrivateLink Hyperplane Endpoints)',
      ],
      terms: [
        'VPC Endpoint Policy (PrincipalOrgID)',
        'BYOK (Bring Your Own Key)',
        'HYOK / External Key Store (XKS)',
        'Cryptographic Shredding',
      ],
      slides: [
        {
          id: 'cross-account-privatelink-governance',
          title: 'Cross-Account PrivateLink Governance & Exfiltration Defense',
          subtitle:
            'Why private endpoints without aws:PrincipalOrgID / ResourceOrgID policies still permit silent data exfiltration',
          tag: 'Internals · Network Governance',
          fragments: 2,
          takeaway:
            'PrivateLink removes public internet routing, NOT cross-tenant API reachability; attaching VPC Endpoint Policies bounded by aws:PrincipalOrgID and aws:ResourceOrgID stops compromised pods from copying data to external attacker accounts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PrivateLinkGovernanceSvg />
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Private Network Terms On-Canvas:</strong> <strong>PrivateLink</strong> is AWS’s private
                  backbone fabric connecting a VPC to AWS or third-party SaaS endpoints with zero public internet
                  routing—even when the VPC has no <strong>IGW (Internet Gateway)</strong> or{' '}
                  <strong>NAT (Network Address Translation)</strong> gateway. <strong>SSRF (Server-Side Request Forgery)</strong>{' '}
                  is a vulnerability that tricks a backend pod into issuing unauthorized requests or stealing instance
                  credentials.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. The Default S3 Gateway Endpoint Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose a private VPC has zero Internet Gateway and zero NAT Gateway, only an S3 VPC Gateway
                      Endpoint with the default <code>Allow *</code> endpoint policy. If an attacker exploits Server-Side
                      Request Forgery (SSRF) or a stolen temporary credential inside a pod, they can run{' '}
                      <code>aws s3 cp</code> straight into their own external attacker AWS account over AWS’s private
                      backbone!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Endpoint Policy + OrgID Guardrails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Attach a VPC Endpoint Policy requiring{' '}
                      <code>aws:ResourceOrgID = &quot;o-prod123&quot;</code> (for S3/KMS) and{' '}
                      <code>aws:PrincipalOrgID = &quot;o-prod123&quot;</code>. Even for cross-account SaaS{' '}
                      <strong>PrivateLink Interface Endpoints</strong>, enforce explicit allowed-principal allowlists
                      and Endpoint Service acceptance checks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the exfiltration path in the diagram above from left to right. A compromised pod inside{' '}
                <strong>Prod Workload VPC</strong> has no Internet Gateway and no NAT Gateway—many teams assume it is
                air-gapped from external AWS accounts. However, as Panel 1 warns, the pod still holds a route to the
                regional <strong>S3 Gateway Endpoint</strong>, whose default policy is <code>Allow *</code> on any S3
                bucket in the region. Using stolen temporary credentials or an SSRF pivot, the attacker uploads secrets
                straight into an external bucket over AWS’s private backbone.
              </p>
              <p>
                Now trace the purple <strong>VPC Endpoint Policy Gate</strong> in the center: evaluated on the AWS
                Hyperplane edge before traffic reaches S3, it checks two distinct conditions:
              </p>
              <ul>
                <li>
                  <code>aws:PrincipalOrgID == o-prod123</code> checks <strong>WHO</strong> is issuing the API call
                  (blocking stolen external attacker identities from abusing your endpoint).
                </li>
                <li>
                  <code>aws:ResourceOrgID == o-prod123</code> checks <strong>WHICH</strong> organization owns the target
                  S3 bucket or KMS key—allowing writes to <code>Company Prod S3 (o-prod123)</code> (green) while
                  denying <code>Attacker S3 Bucket (External)</code> (red) even with valid local pod credentials (plus
                  explicit allowlist exceptions for verified vendor buckets or AMIs if needed).
                </li>
              </ul>
            </>
          ),
          terms: ['VPC Endpoint Policy (PrincipalOrgID)'],
        },
        {
          id: 'byok-vs-hyok-sovereign-kms',
          title: 'Sovereign KMS Boundaries: Native CMK vs. BYOK vs. HYOK (XKS)',
          subtitle:
            'Trading cryptographic custody and instant revocation against WAN availability coupling and GenerateDataKey latency',
          tag: 'Internals · Sovereign Cryptography',
          fragments: 0,
          takeaway:
            'BYOK imports customer-generated key material into cloud HSMs for revocable custody at cloud-native speed, whereas HYOK (XKS) keeps root keys physically outside the cloud provider—trading higher latency and external outage coupling for strict sovereignty.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Sovereign Key Terms On-Canvas:</strong> <strong>KMS (Key Management Service)</strong> manages{' '}
                  <strong>CMKs (Customer Managed Keys)</strong> stored inside FIPS 140-3{' '}
                  <strong>HSMs (Hardware Security Modules)</strong> to wrap <strong>DEKs (Data Encryption Keys)</strong>.{' '}
                  <strong>BYOK (Bring Your Own Key)</strong> generates key material on-prem and imports it into cloud
                  HSMs. <strong>HYOK (Hold Your Own Key)</strong> keeps root keys strictly outside the cloud provider;{' '}
                  <strong>XKS (External Key Store)</strong> is AWS’s mTLS proxy protocol forwarding every KMS call to
                  your external HSM.
                </p>
              </div>
              <StateTrace
                title="KMS Key Custody Spectrum: Cloud Native vs. BYOK vs. HYOK (External Key Store)"
                columns={['Property / Dimension', 'State & Operational Behavior', 'Shift']}
                steps={[
                  {
                    label: '1. Cloud-Native KMS CMK',
                    status: 'ok',
                    summary: 'Root key generated inside cloud FIPS 140-3 HSM; lowest latency (~1–2 ms) and 99.999% regional SLA.',
                    state: {
                      'Key Material Custody': 'Generated & stored in Cloud HSM',
                      'Data-Key Latency': '~1–2 ms regional RPC',
                      'Revocation / Shred': '7–30 day waiting period (ScheduleKeyDeletion)',
                      'Availability Coupling': 'Cloud Region KMS SLA only',
                    },
                  },
                  {
                    label: '2. BYOK (Imported Key Material)',
                    status: 'normal',
                    summary: 'Customer generates 256-bit key in on-prem HSM, wraps with cloud RSA public key, imports to Cloud KMS.',
                    state: {
                      'Key Material Custody': 'Originates on-prem; imported to Cloud HSM',
                      'Data-Key Latency': '~1–2 ms regional RPC (same dataplane)',
                      'Revocation / Shred': 'DeleteImportedKeyMaterial = immediate (<1 min)',
                      'Availability Coupling': 'Cloud KMS SLA (Note: cloud outage does not drop HSM)',
                    },
                  },
                  {
                    label: '3. HYOK / AWS KMS XKS',
                    status: 'fault',
                    summary: 'Key material NEVER enters cloud HSM; Cloud KMS proxies every Encrypt/Decrypt over mTLS to customer XKS HSM.',
                    state: {
                      'Key Material Custody': 'Strictly External HSM (never in cloud RAM/HSM)',
                      'Data-Key Latency': '+8–25 ms cross-WAN mTLS RTT per KMS call!',
                      'Revocation / Shred': 'Pull on-prem firewall / HSM key = instant kill switch',
                      'Availability Coupling': 'HIGH RISK: On-prem XKS outage halts cloud DB/EBS!',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the massive operational warning on <strong>HYOK / External Key Store (XKS)</strong>: if your
                on-premises XKS proxy or Direct Connect / VPN circuit goes down for 10 minutes, EBS volume attachments,
                RDS restarts, S3 reads, and uncached DEK refreshes fail across your entire cloud region! Always combine
                HYOK with active-active multi-region XKS proxies and local Envelope Encryption DEK caching (with bounded
                TTL) for data-plane services.
              </p>
              <Callout kind="pitfall" title="BYOK Accidental Permanent Data Loss">
                With <strong>BYOK</strong>, AWS/GCP cannot recover your imported key material if you delete it—AND
                unlike native keys, imported key material has no mandatory 7-day deletion safeguard. Store the wrapped
                master backup in offline multi-person escrow before calling <code>DeleteImportedKeyMaterial</code>.
              </Callout>
            </>
          ),
          terms: ['BYOK (Bring Your Own Key)', 'HYOK / External Key Store (XKS)', 'Cryptographic Shredding'],
          references: [
            {
              label: 'AWS KMS External Key Store (XKS) & Imported Key Material',
              authors: 'Amazon Web Services',
              venue: 'AWS Key Management Service Developer Guide',
            },
          ],
        },
        {
          id: 'check-privatelink-and-hyok',
          title: 'Diagnostic Check: PrivateLink Exfiltration & HYOK Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'PrivateLink Endpoint Policies enforce ResourceOrgID/PrincipalOrgID to block cross-account exfiltration, while HYOK trades external availability and +latency for non-cloud key custody.',
          visual: (
            <CheckQuestion
              scenario="A healthcare enterprise deploys workloads in private VPCs (no IGW/NAT) using an S3 Gateway Endpoint and evaluates AWS KMS External Key Store (HYOK / XKS) vs. BYOK for regulatory data residency."
              prompt="Which statement is TRUE regarding both PrivateLink exfiltration risk and HYOK vs. BYOK?"
              options={[
                {
                  id: 'a',
                  label: 'Without an Endpoint Policy restricting aws:ResourceOrgID, a compromised pod can still copy data to an external attacker S3 bucket via the S3 endpoint; meanwhile, HYOK keeps keys out of cloud HSMs but couples cloud availability and latency to the external XKS proxy',
                  detail: 'BYOK imports key material into cloud HSMs (keeping cloud-native latency/SLA while supporting fast revocation), whereas HYOK proxies every KMS call out to external hardware.',
                },
                {
                  id: 'b',
                  label: 'Removing the Internet Gateway automatically blocks pods from writing to external S3 buckets via the S3 Gateway Endpoint',
                  detail: 'S3 Gateway Endpoints only route to buckets owned by the same AWS account by default.',
                },
                {
                  id: 'c',
                  label: 'HYOK stores plaintext DEKs inside AWS Nitro Hyperplane so an on-prem XKS outage never affects EBS or S3 reads',
                  detail: 'XKS caches root keys permanently inside cloud KMS memory.',
                },
                {
                  id: 'd',
                  label: 'BYOK adds +20 ms WAN latency per GenerateDataKey call because keys never enter cloud HSMs',
                  detail: 'BYOK proxies every cryptographic operation over Direct Connect.',
                },
              ]}
              correctId="a"
              explanation="An S3 Gateway Endpoint with the default Allow-* policy reaches ANY S3 bucket in the AWS region, letting a compromised pod exfiltrate data to an attacker’s bucket unless restricted by aws:ResourceOrgID / aws:PrincipalOrgID. For KMS, BYOK imports keys into cloud HSMs (cloud latency/SLA, immediate delete capability), whereas HYOK/XKS keeps keys strictly outside the cloud provider—adding cross-WAN latency and making your external XKS availability a hard dependency for cloud KMS calls."
            />
          ),
          notes: (
            <>
              <p>
                Break down both architectural claims in the healthcare scenario—PrivateLink exfiltration and KMS custody
                models:
              </p>
              <ul>
                <li>
                  <strong>(a) Correct:</strong> An S3 Gateway Endpoint with the default <code>Allow *</code> policy reaches
                  every S3 bucket in the region unless locked down with <code>aws:ResourceOrgID</code> /{' '}
                  <code>aws:PrincipalOrgID</code>; meanwhile, HYOK (XKS) keeps root keys physically outside cloud HSMs
                  at the price of cross-WAN mTLS latency and external availability coupling.
                </li>
                <li>
                  <strong>(b) Fails:</strong> Removing an IGW/NAT stops public internet routing, <em>not</em> private
                  backbone access to external S3 buckets via an unrestricted S3 Gateway Endpoint.
                </li>
                <li>
                  <strong>(c) Fails:</strong> HYOK/XKS never caches root keys inside cloud KMS or Nitro Hyperplane, so a
                  10-minute on-prem XKS outage halts uncached EBS, RDS, and S3 KMS calls.
                </li>
                <li>
                  <strong>(d) Fails:</strong> Confuses BYOK with HYOK: BYOK imports customer key material into cloud HSMs,
                  so <code>GenerateDataKey</code> runs at cloud-native ~1–2 ms latency.
                </li>
              </ul>
              <p>
                Section 9.2.3 concludes the chapter with 2024–2026 SOTA (OTel eBPF continuous profiling, CNAPP posture
                graphs, Landing Zone as Code), lateral-movement &amp; bill-runaway postmortems, and our interactive lab.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-cnapp-postmortems-and-lab',
      number: '9.2.3',
      title: '2024–2026 SOTA, Security/Observability Postmortems & Interactive Lab',
      depth: 'sota',
      summary:
        'Survey 2024–2026 SOTA (OTel eBPF continuous profiler, CNAPP attack-path graphs, Landing Zone as Code), triage cross-account lateral-movement and observability-bill postmortems, and explore LandingZoneObservabilityLab.',
      prerequisites: ['Sections 9.1.1–9.2.2 (Landing Zones, Perimeter, OTel & KMS)'],
      terms: [
        'OTel eBPF Continuous Profiler',
        'CNAPP Security Posture Graph',
        'Landing Zone as Code (AFT)',
        'TSDB Status Forensics',
      ],
      slides: [
        {
          id: 'landing-zone-obs-sota-2026',
          title: '2024–2026 SOTA: OTel eBPF Profiler, CNAPP Graphs & Landing Zone as Code',
          subtitle:
            'Zero-code kernel-level profiling, graph-based toxic-combination security analysis, and GitOps account vending',
          tag: 'SOTA · 2024–2026 Security & Observability',
          fragments: 3,
          takeaway:
            '2024–2026 platforms unify continuous eBPF stack profiling under OpenTelemetry, replace flat compliance checklists with CNAPP reachability attack graphs, and vend entire multi-account landing zones declaratively via GitOps.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. OTel eBPF Continuous Profiler</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Donated to OpenTelemetry (2024, originally Parca/Prodfiler lineage), the{' '}
                    <strong>OTel eBPF (Extended Berkeley Packet Filter) Profiler</strong> uses Linux{' '}
                    <code>perf_event</code> + kernel-space DWARF/frame unwinding to sample C, C++, Rust, Go, JVM,
                    Python, and Node stacks fleet-wide at ~1% CPU without SDK changes—emitting OTLP profile signals
                    linked to trace IDs.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. CNAPP Security Posture Graphs</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Flat CSPM (Cloud Security Posture Management) tools drown teams in 10,000 low-signal alerts. Modern{' '}
                    <strong>CNAPPs (Cloud-Native Application Protection Platforms)</strong> build a unified graph
                    combining Network Reachability + Runtime Vulnerabilities (CWPP, Cloud Workload Protection) +
                    Effective IAM Paths (CIEM, Infrastructure Entitlement)—surfacing the 3 toxic chains where an
                    internet-facing CVE leads to an admin role.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Landing Zone as Code (AFT)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Control Tower Account Factory for Terraform (AFT)</strong> and GCP Org-as-Code pipelines
                    treat new cloud accounts as PRs: merging a YAML/HCL request automatically vends the account, attaches
                    OU SCPs, enables org CloudTrail/Flow Logs, and configures OIDC CI trust in minutes.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three 2024–2026 platform shifts above—notice how each closes an operational blind spot
                from earlier sections:
              </p>
              <ol>
                <li>
                  <strong>OTel eBPF Continuous Profiler:</strong> Instead of deploying language-specific agents or
                  manually wrapping functions with spans, kernel-space eBPF attaches to <code>perf_event</code> and
                  unwinds user stacks across Go, JVM, Python, Node, C/C++, and Rust at ~1% CPU—linking hot frames
                  directly to OTLP <code>trace_id</code>s.
                </li>
                <li>
                  <strong>CNAPP Security Posture Graphs:</strong> Just as distributed tracing correlates spans across
                  services, CNAPPs correlate network exposure, runtime CVEs (CWPP), and IAM privilege chains (CIEM)
                  into a reachability graph—isolating the handful of toxic external-CVE-to-admin paths out of 10,000
                  flat CSPM alerts.
                </li>
                <li>
                  <strong>Landing Zone as Code (AFT):</strong> Account vending moves out of manual console click-ops
                  into GitOps pull requests that stamp out isolated accounts with baseline SCPs, WORM CloudTrail, Flow
                  Logs, and OIDC CI trust in minutes.
                </li>
              </ol>
            </>
          ),
          terms: ['OTel eBPF Continuous Profiler', 'CNAPP Security Posture Graph', 'Landing Zone as Code (AFT)'],
          references: [
            {
              label: 'OpenTelemetry eBPF Profiler & Profiling Data Model',
              authors: 'CNCF OpenTelemetry Profiling SIG',
              venue: 'opentelemetry.io/blog/2024/otel-ebpf-profiler/',
              year: 2024,
            },
            {
              label: 'AWS Control Tower Account Factory for Terraform (AFT)',
              authors: 'Amazon Web Services',
              venue: 'AWS Control Tower Documentation',
            },
          ],
        },
        {
          id: 'lateral-movement-and-bill-runaway-postmortems',
          title: 'Incident Postmortems: Lateral-Movement Triage & Observability-Bill Runaway',
          subtitle:
            'Real CLI & Prometheus TSDB forensic commands to trace cross-account AssumeRole chains and isolate runaway metric cardinality',
          tag: 'SOTA · Incident Forensics',
          fragments: 0,
          takeaway:
            'Containment starts by querying immutable Log Archive CloudTrail events (AssumeRole / KMS Decrypt chains) and Prometheus /api/v1/status/tsdb cardinality tables before dropping offending labels at the OTel collector.',
          visual: (
            <CodeWalkthrough
              title="Postmortem Forensics: Cross-Account Lateral Movement & TSDB Cardinality"
              filename="forensics-lz-obs.sh"
              language="bash"
              code={`# POSTMORTEM A: Cross-account lateral movement via CloudTrail AssumeRole chain
aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=EventName,AttributeValue=AssumeRole \\
  --query 'Events[*].{Time:EventTime,User:Username,Resources:Resources[*].ResourceName}'

# Inspect CloudTrail for anomalous KMS Decrypt spikes or S3 Exfil outside OrgID
aws athena start-query-execution --query-string \\
  "SELECT useridentity.arn, sourceipaddress, eventname, count(*) FROM cloudtrail_logs WHERE eventname IN ('AssumeRole','Decrypt','GetObject') GROUP BY 1,2,3 ORDER BY 4 DESC LIMIT 20;"

# POSTMORTEM B: Prometheus TSDB / OTel observability bill runaway diagnostics
curl -s http://localhost:9090/api/v1/status/tsdb | jq '.data.seriesCountByMetricName[:10]'
curl -s http://localhost:9090/api/v1/status/tsdb | jq '.data.labelValueCountByLabelName[:10]'

# Emergency OTel Collector mitigation: drop offending high-cardinality label before export
# processors: { metricstransform: { transforms: [{ include: "http_.*", action: "update", operations: [{ action: "delete_label_value", label: "raw_url" }] }] } }`}
              steps={[
                {
                  title: 'Reconstruct cross-account AssumeRole hop graph',
                  lines: [1, 2, 3, 4],
                  tag: 'LATERAL TRACE',
                  explanation:
                    'When an attacker pivots from a compromised Sandbox or CI role into Prod via overly permissive trust policies, CloudTrail AssumeRole events in the central Log Archive account reveal the exact hop chain and source IP.',
                },
                {
                  title: 'Query Athena over immutable S3 CloudTrail for Decrypt/GetObject spikes',
                  lines: [6, 7, 8],
                  tag: 'EXFIL AUDIT',
                  explanation:
                    'Running SQL over central Log Archive CloudTrail tables identifies which IAM ARN suddenly called KMS Decrypt or S3 GetObject thousands of times from an unexpected source IP or VPC endpoint.',
                },
                {
                  title: 'Query Prometheus TSDB cardinality offenders in 5 seconds',
                  lines: [10, 11, 12],
                  tag: 'BILL RUNAWAY',
                  explanation:
                    'Prometheus exposes /api/v1/status/tsdb directly: seriesCountByMetricName pinpoints the exploding metric, and labelValueCountByLabelName names the exact unbounded label (e.g., raw_url or user_id) driving RAM and SaaS bills.',
                },
                {
                  title: 'Drop runaway label at the OTel Collector gateway',
                  lines: [14, 15],
                  tag: 'MITIGATION',
                  explanation:
                    'Instead of waiting hours for every microservice team to redeploy patched SDK code, updating the central OTel Collector metricstransform / transform processor strips the offending label fleet-wide within seconds.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through both real-world incident playbooks in <code>forensics-lz-obs.sh</code>:
              </p>
              <ul>
                <li>
                  <strong>Postmortem A — Cross-Account Lateral Movement (Lines 1–8):</strong> Start in the immutable
                  Log Archive account with <code>aws cloudtrail lookup-events</code> filtered on <code>AssumeRole</code>{' '}
                  (Lines 1–4) to reconstruct the exact hop chain from a compromised Sandbox or CI role into Production.
                  Then run an <strong>Amazon Athena</strong> SQL aggregation over central S3 CloudTrail logs (Lines 6–8)
                  grouping <code>AssumeRole</code>, KMS <code>Decrypt</code>, and S3 <code>GetObject</code> counts by{' '}
                  <code>useridentity.arn</code> and <code>sourceipaddress</code>—exposing anomalous bulk exfiltration
                  instantly.
                </li>
                <li>
                  <strong>Postmortem B — Observability-Bill Runaway (Lines 10–15):</strong> Hit Prometheus’s built-in{' '}
                  <code>/api/v1/status/tsdb</code> endpoint (Lines 10–12) to rank the top metrics by active series count
                  (<code>seriesCountByMetricName</code>) and the offending unbounded label (
                  <code>labelValueCountByLabelName</code>, e.g., <code>raw_url</code>). Then update the central{' '}
                  <strong>OTel Collector</strong> <code>metricstransform</code> processor (Lines 14–15) to strip the
                  runaway label fleet-wide—acting as a 30-second billing circuit breaker while app teams ship clean
                  parameterized code fixes.
                </li>
              </ul>
            </>
          ),
          terms: ['TSDB Status Forensics'],
        },
        {
          id: 'landing-zone-observability-interactive-lab',
          title: 'Interactive Lab: Landing Zones, Cloud Perimeter & Fleet Observability',
          subtitle:
            'Predict → Observe → Explain across SCP blast-radius bounds, GWLB GENEVE + SSM, OTel tail routers & TSDB RAM, and PrivateLink + HYOK + CNAPP',
          tag: 'Interactive Lab · Security & Observability',
          fragments: 0,
          takeaway:
            'Multi-account SCPs bound blast radius, GWLB GENEVE preserves 5-tuples without port 22, trace_id-hashed tail routers + Exemplars balance observability depth vs. cost, and PrivateLink + HYOK + CNAPP harden governance.',
          visual: <LandingZoneObservabilityLab />,
          notes: (
            <>
              <p>
                Work through all four scenarios starting from <strong>Step 0 (Inspect &amp; Predict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>SCP Blast Radius:</strong> See how OU SCP intersection blocks even <code>*:*</code> admin
                  tokens while the Log Archive account preserves WORM trails.
                </li>
                <li>
                  <strong>GWLB &amp; Bastionless SSM:</strong> Trace <code>GENEVE (UDP 6081)</code> flow-cookie
                  inspection keeping 5-tuples intact alongside outbound-443 SSM access.
                </li>
                <li>
                  <strong>OTel Tail &amp; TSDB RAM:</strong> Contrast 1% head loss + UUID TSDB crashes against{' '}
                  <code>hash(trace_id)</code> tail routers + Prometheus Exemplars.
                </li>
                <li>
                  <strong>PrivateLink, HYOK &amp; CNAPP:</strong> Observe <code>PrincipalOrgID</code> exfiltration
                  guards, external XKS latency/outage trade-offs, and CNAPP toxic-path graphs.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-lz-perimeter-obs-synthesis',
          title: 'Diagnostic Check: Enterprise Landing Zone, Perimeter & Fleet Telemetry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.3',
          fragments: 0,
          takeaway:
            'Staff security and observability platforms pair isolated accounts + SCP ceilings + GWLB/SSM perimeters + PrivateLink OrgID guards with trace_id-hashed tail gateways, bounded metric labels, and eBPF profiling.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer reviews a global fintech platform after three findings: (1) a leaked Staging IAM role wiped Prod CloudTrail buckets in the same AWS account; (2) an attacker pivoted via an S3 Gateway Endpoint to copy files to an external bucket; and (3) a 1% head-sampled OTel pipeline missed a rare checkout failure while a `trace_id` label on Prometheus histograms crashed TSDB RAM."
              prompt="Which integrated architecture resolves ALL THREE findings without sacrificing production visibility?"
              options={[
                {
                  id: 'a',
                  label: 'Move Prod into the Org Management Account, open port 22 on bastions for debugging, and raise head sampling to 5%',
                  detail: 'The Management Account provides stronger SCPs and 5% head sampling captures most errors.',
                },
                {
                  id: 'b',
                  label: 'Disable S3 VPC Endpoints to route traffic over public NAT Gateways and store stack traces inside Prometheus labels',
                  detail: 'Public NAT Gateways enforce ResourceOrgID automatically and stack-trace labels replace profiling.',
                },
                {
                  id: 'c',
                  label: 'Adopt HYOK XKS with zero DEK caching on all Prometheus pods and switch OTel Gateways to round-robin UDP',
                  detail: 'External XKS keys prevent TSDB OOMs and round-robin UDP balances tail samplers evenly.',
                },
                {
                  id: 'd',
                  label: 'Separate accounts under Landing Zone OUs with SCPs + WORM Log Archive (1), add aws:ResourceOrgID/PrincipalOrgID VPC Endpoint Policies + GWLB/SSM (2), and deploy trace_id-hashed OTel tail gateways + bounded metric labels with Exemplars + eBPF profiling (3)',
                  detail: 'Isolates account blast radius, blocks cross-org S3 exfiltration, captures 100% of error traces, and eliminates TSDB cardinality crashes.',
                },
              ]}
              correctId="d"
              explanation="Every finding maps directly to Chapter 9’s architectural pillars: (1) account-per-workload OUs with Explicit Deny SCPs and a separate S3 Object Lock Log Archive account stop compromised staging/prod roles from touching audit trails or sibling workloads; (2) VPC Endpoint Policies enforcing aws:ResourceOrgID / aws:PrincipalOrgID prevent data exfiltration over PrivateLink/S3 endpoints while GWLB + SSM harden the perimeter; and (3) consistent-hash OTel tail gateways capture 100% of rare fault traces while Exemplars + eBPF continuous profiling keep TSDB metric cardinality bounded."
            />
          ),
          notes: (
            <>
              <p>
                Synthesize all three findings in the fintech architecture review before checking each option: (1) a
                leaked Staging IAM role wiped Prod CloudTrail in the same account; (2) an attacker exfiltrated files
                over an S3 Gateway Endpoint to an external bucket; (3) 1% head sampling missed a rare checkout failure
                while a <code>trace_id</code> Prometheus label crashed TSDB RAM.
              </p>
              <ul>
                <li>
                  <strong>(a) Fails:</strong> The Org Management Account is exempt from SCPs, port 22 bastions expand
                  the perimeter attack surface, and 5% head sampling still drops 95% of rare faults.
                </li>
                <li>
                  <strong>(b) Fails:</strong> Public NAT Gateways do not enforce <code>aws:ResourceOrgID</code>{' '}
                  boundaries, and putting stack traces into Prometheus metric labels explodes TSDB RAM even faster than{' '}
                  <code>trace_id</code>.
                </li>
                <li>
                  <strong>(c) Fails:</strong> Deploying HYOK XKS with zero DEK caching creates a severe availability
                  coupling risk without solving TSDB cardinality, and round-robin UDP scatters spans across tail
                  gateways so slow/error traces break.
                </li>
                <li>
                  <strong>(d) Correct:</strong> Isolates Staging/Prod accounts under Landing Zone OUs + SCPs + WORM Log
                  Archive (1), enforces <code>ResourceOrgID</code>/<code>PrincipalOrgID</code> Endpoint Policies +
                  GWLB/SSM (2), and combines <code>trace_id</code>-hashed OTel tail gateways + Exemplars + eBPF
                  profiling (3).
                </li>
              </ul>
              <p>
                With Chapter 9 complete, you now master multi-account isolation, zero-trust cloud perimeters, and
                fleet-wide observability economics. Chapter 10 concludes the course with{' '}
                <strong>Cloud Autoscaling, FinOps Economics &amp; Multi-Region Disaster Recovery</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
