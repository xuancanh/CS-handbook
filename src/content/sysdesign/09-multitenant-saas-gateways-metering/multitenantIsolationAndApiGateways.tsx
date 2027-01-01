import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TenancyModelsSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Pool versus Bridge versus Silo multi-tenant SaaS isolation architectures"
    >
      <rect x="12" y="12" width="816" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        SaaS Tenancy Isolation Spectrum: Pool vs. Bridge vs. Silo
      </text>

      {/* Pool */}
      <rect x="28" y="56" width="246" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="151" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Pool (Shared Everything)
      </text>
      <rect x="44" y="92" width="214" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="151" y="115" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared L7 Pods (T1, T2, T3)
      </text>
      <rect x="44" y="140" width="214" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="151" y="159" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared DB + RLS (tenant_id)
      </text>
      <text x="151" y="175" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Highest density ($0.05/tenant)
      </text>
      <text x="151" y="214" textAnchor="middle" fontSize="7.8" fill="var(--warn)">
        Risk: Noisy neighbor + RLS bug
      </text>

      {/* Bridge */}
      <rect x="297" y="56" width="246" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="420" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Bridge (Shared App / Split DB)
      </text>
      <rect x="313" y="92" width="214" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="420" y="115" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Stateless API Tier
      </text>
      <rect x="313" y="140" width="66" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="346" y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        DB T1
      </text>
      <rect x="387" y="140" width="66" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="420" y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        DB T2
      </text>
      <rect x="461" y="140" width="66" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="494" y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        DB T3
      </text>
      <text x="420" y="214" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Per-tenant backup/GDPR delete
      </text>

      {/* Silo */}
      <rect x="566" y="56" width="246" height="178" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="689" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Silo (Dedicated Cell / Stack)
      </text>
      <rect x="582" y="92" width="100" height="92" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="632" y="122" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cell T1
      </text>
      <text x="632" y="142" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        App + Redis
      </text>
      <text x="632" y="160" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        + Dedicated DB
      </text>
      <rect x="696" y="92" width="100" height="92" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="746" y="122" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cell T2
      </text>
      <text x="746" y="142" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        BYOK KMS
      </text>
      <text x="746" y="160" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        EU-only VPC
      </text>
      <text x="689" y="214" textAnchor="middle" fontSize="7.8" fill="var(--ok)">
        Zero noisy neighbor · Enterprise $$$
      </text>
    </svg>
  );
}

function TenantShardEscapeSvg() {
  return (
    <svg
      viewBox="0 0 840 244"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="L7 Gateway tenant shard directory routing normal tenants to pooled shards and whale tenants to split sub-shards or silo cells"
    >
      <defs>
        <marker id="mt-sh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="816" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--teal-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Tenant-Aware Shard Splitting &amp; Celebrity Escape Hatches at L7 Gateway
      </text>

      {/* Incoming traffic */}
      <rect x="28" y="68" width="148" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="102" y="92" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SMB Tenants (99%)
      </text>
      <text x="102" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        10–100 RPS each
      </text>

      <rect x="28" y="144" width="148" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="102" y="168" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Whale Tenant_X
      </text>
      <text x="102" y="186" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        50,000 RPS (1,000×)
      </text>

      <line x1="176" y1="97" x2="226" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mt-sh-arr)" />
      <line x1="176" y1="173" x2="226" y2="146" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#mt-sh-arr)" />

      {/* L7 Routing Directory */}
      <rect x="232" y="68" width="234" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="349" y="92" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        L7 Gateway Tenant Map
      </text>
      <text x="349" y="114" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        default -&gt; hash(tenant_id) % 16
      </text>
      <text x="349" y="136" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Tenant_X -&gt; sub-shard K=8
      </text>
      <text x="349" y="156" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        (tenant_id, hash(entity) % 8)
      </text>
      <text x="349" y="178" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Enterprise_Y -&gt; Silo Cell-09
      </text>

      <line x1="466" y1="104" x2="520" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mt-sh-arr)" />
      <line x1="466" y1="136" x2="520" y2="136" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#mt-sh-arr)" />
      <line x1="466" y1="170" x2="520" y2="184" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mt-sh-arr)" />

      {/* Target Clusters */}
      <rect x="526" y="60" width="286" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="669" y="80" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Pool Shards 00..15
      </text>
      <text x="669" y="96" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Quietly serves 99% of SMB tenants with low latency
      </text>

      <rect x="526" y="114" width="286" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="669" y="134" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Whale Sub-Shards X#0..X#7
      </text>
      <text x="669" y="150" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        6,250 RPS per shard; dual-write migration before cutover
      </text>

      <rect x="526" y="168" width="286" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="669" y="188" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Dedicated Enterprise Silo Cell-09
      </text>
      <text x="669" y="204" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Physically isolated compute, cache, and KMS keys
      </text>
    </svg>
  );
}

export const multitenantIsolationAndApiGatewaysTopic: Topic = {
  id: 'multitenant-isolation-and-api-gateways',
  number: '7.1',
  title: 'Multi-Tenant SaaS Isolation, L7 API Gateways & Fair Queueing',
  summary:
    'Pool vs. Bridge vs. Silo tenancy models, L7 API Gateway pipeline responsibilities, O(1) Deficit Round Robin (DRR) & Hierarchical Token Bucket (HTB) fairness, celebrity tenant shard-splitting escape hatches, Kubernetes Gateway API / Envoy Gateway, and AI API Token-per-Minute (TPM) + Context-Window quota limiting.',
  status: 'ready',
  sections: [
    {
      id: 'saas-tenancy-models-and-l7-gateway',
      number: '7.1.1',
      title: 'Pool vs. Bridge vs. Silo Tenancy & L7 API Gateway Core',
      depth: 'concept',
      prerequisites: [
        'Chapter 1 (Load Balancers, Reverse Proxies & Storage Selection)',
        'Chapter 6 (Token Buckets & Shuffle-Sharded Cells)',
      ],
      summary:
        'Economic and blast-radius trade-offs across Pool, Bridge, and Silo SaaS tenancy models, plus the core responsibilities and latency budget of a Layer-7 (L7) API Gateway.',
      terms: [
        'Pool vs Bridge vs Silo',
        'Row-Level Security (RLS)',
        'L7 API Gateway',
        'Request Coalescing',
      ],
      slides: [
        {
          id: 'tenancy-models-pool-bridge-silo',
          title: 'Tenancy Models: Pool vs. Bridge vs. Silo Unit Economics',
          subtitle:
            'Choosing where tenants share compute, schemas, and storage—and how hybrid SaaS tiers evolve from self-serve to regulated enterprise',
          tag: 'Basics & Tenancy Intuition',
          fragments: 1,
          takeaway:
            'Pool maximizes margin for self-serve tiers via shared compute and Row-Level Security; Bridge isolates per-tenant data; Silo isolates full cells for enterprise compliance and noisy-neighbor immunity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TenancyModelsSvg />

              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Plain-English Tenancy Vocabulary
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  <strong>L7 Pods:</strong> Layer-7 application containers inspecting HTTP/gRPC paths, headers, and tokens.{' '}
                  <strong>RLS (Row-Level Security):</strong> Database policy automatically appending{' '}
                  <code>WHERE tenant_id = ...</code> on every table access.{' '}
                  <strong>GDPR:</strong> EU data-privacy law requiring prompt, verifiable deletion of a customer’s data.{' '}
                  <strong>BYOK KMS (Bring Your Own Key — Key Management Service):</strong> Customer-controlled cloud encryption
                  key so the SaaS vendor loses decryption access if the customer revokes the key.{' '}
                  <strong>VPC:</strong> Virtual Private Cloud (isolated virtual network perimeter).
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Hybrid Tiering Rule (Don’t Rebuild Twice)">
                  Treat <strong>every request</strong> as carrying an explicit, cryptographically verified{' '}
                  <code>tenant_id</code> context from Day 1, and route via a tenant directory table. That lets self-serve
                  tenants run cheaply in <strong>Pool</strong> ($0.05/tenant/mo) while promoting regulated or whale
                  accounts into <strong>Bridge</strong> or <strong>Silo</strong> cells via configuration—without rewriting
                  application business logic.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across all three columns of the spectrum from left to right. In <strong>1. Pool (Shared Everything)</strong>,
                thousands of workspaces share the same L7 Pods and the same database tables—delivering the highest margin
                ($0.05/tenant/mo). Suppose you run 50,000 free/pro workspaces alongside 40 Fortune-500 accounts: putting all
                50,040 into dedicated databases would burn $5M/month on mostly idle instances, so Pool is mandatory for
                self-serve economics. Always enforce PostgreSQL <strong>Row-Level Security (RLS)</strong> (
                <code>CREATE POLICY tenant_iso ON orders USING (tenant_id = current_setting(&apos;app.tenant_id&apos;)::uuid)</code>)
                as defense-in-depth behind application filters so a missing <code>WHERE</code> clause cannot leak rows.
              </p>
              <p>
                In <strong>2. Bridge (Shared App / Split DB)</strong>, stateless API servers remain shared while each tenant
                gets a separate database or schema—making per-tenant backups, restores, and GDPR hard-deletes trivial without
                duplicating compute. In <strong>3. Silo (Dedicated Cell / Stack)</strong>, regulated or whale tenants get
                dedicated app pods, Redis, database, <strong>BYOK KMS</strong> keys, and an EU-only <strong>VPC</strong> for
                zero noisy-neighbor variance and maximum compliance. Routing via a verified tenant directory lets accounts
                graduate from Pool to Bridge or Silo purely through configuration.
              </p>
            </>
          ),
        },
        {
          id: 'l7-api-gateway-pipeline',
          title: 'Layer-7 (L7) API Gateway Core Responsibilities & Pipeline',
          subtitle:
            'TLS 1.3 termination, JWT/API-key authentication, tenant context injection, rate limiting, request coalescing, and dynamic upstream routing within a < 4 ms P99 budget',
          tag: 'Core L7 Gateway Pipeline',
          fragments: 1,
          takeaway:
            'The L7 API Gateway centralizes cross-cutting edge concerns—TLS, auth, quota enforcement, coalescing, and tenant routing—so backend microservices stay stateless and tenant-aware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="L7 API Gateway Request Lifecycle (Target Edge Overhead ≤ 3.5 ms)"
                actors={[
                  { id: 'client', label: 'Tenant Client', sublabel: 'SDK / Browser' },
                  { id: 'gw', label: 'L7 Gateway', sublabel: 'Envoy / Edge' },
                  { id: 'auth', label: 'Auth & Quota', sublabel: 'JWKS / Redis' },
                  { id: 'up', label: 'Upstream Cell', sublabel: 'Pool or Silo' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'gw',
                    label: '1. TLS 1.3 + HTTP/2 or HTTP/3 (QUIC)',
                    detail: 'Terminates mTLS/TLS at edge, negotiates ALPN, normalizes headers, and assigns X-Request-Id trace context.',
                    cost: '0.2 ms (resumed)',
                  },
                  {
                    from: 'gw',
                    to: 'auth',
                    label: '2. JWT Verify / API-Key HMAC Lookup',
                    detail: 'Verifies EdDSA/RS256 JWT offline via cached JWKS or hashes sk_live_... API key against local LRU + Redis.',
                    cost: '0.4 ms',
                  },
                  {
                    from: 'gw',
                    to: 'auth',
                    label: '3. HTB Quota & Entitlement Check',
                    detail: 'Checks tenant plan tier, weighted rate/concurrency budget, and injects signed internal X-Tenant-Id + X-Plan-Tier headers.',
                    cost: '0.8 ms',
                  },
                  {
                    from: 'gw',
                    to: 'gw',
                    label: '4. Request Coalescing & Route Lookup',
                    detail: 'Collapses identical cacheable GETs (Singleflight) and resolves tenant_id -> Pool vs. Whale Sub-Shard vs. Silo upstream.',
                    cost: '0.1 ms',
                  },
                  {
                    from: 'gw',
                    to: 'up',
                    label: '5. Fair-Queued Forward & Circuit Break',
                    detail: 'Forwards over pooled HTTP/2 gRPC connections with per-tenant timeout budget and outlier ejection.',
                    cost: 'Upstream RTT',
                    kind: 'return',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.4rem' }}>
                  Plain-English L7 Gateway Definitions
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem 0.9rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.48,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Envoy:</strong> High-performance C++ L7 edge proxy handling TLS, auth, and routing.{' '}
                    <strong>mTLS/TLS:</strong> Encrypted transport; mutual TLS verifies both client and server certs.{' '}
                    <strong>ALPN:</strong> TLS extension negotiating HTTP/2 vs. HTTP/1.1 without extra round trips.{' '}
                    <strong>QUIC:</strong> UDP multiplexed transport powering HTTP/3 with 0-RTT resumption.{' '}
                    <strong>JWT:</strong> Signed JSON Web Token carrying verified tenant claims.{' '}
                    <strong>JWKS:</strong> Public cryptographic key set cached locally for offline JWT verification.{' '}
                    <strong>EdDSA/RS256:</strong> Asymmetric signature algorithms used to sign JWTs.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>HMAC:</strong> Symmetric keyed hash validating opaque API keys without storing raw secrets.{' '}
                    <strong>LRU:</strong> Least Recently Used in-memory cache keeping key lookups sub-millisecond.{' '}
                    <strong>HTB:</strong> Hierarchical Token Bucket (Section 7.1.2) — nested limiter sharing spare burst
                    headroom. <strong>Singleflight:</strong> Request coalescing collapsing duplicate concurrent GETs into
                    one backend call. <strong>gRPC:</strong> Binary RPC over HTTP/2.{' '}
                    <strong>RTT:</strong> Network Round-Trip Time. <strong>Outlier Ejection:</strong> Temporarily removing
                    unhealthy upstream pods from rotation.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Never Trust Client-Supplied X-Tenant-Id Headers">
                  The L7 Gateway must <strong>strip</strong> any incoming <code>X-Tenant-Id</code> or{' '}
                  <code>X-Roles</code> header from untrusted external callers and re-populate them exclusively from the
                  verified JWT claim or API-key record—otherwise any caller can spoof another tenant simply by setting
                  a header!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace all 5 steps of the L7 Gateway pipeline within its &le; 3.5 ms edge overhead budget.{' '}
                <strong>Step 1:</strong> Client connections terminate TLS 1.3 (or mTLS for B2B partners) at Envoy/edge,
                negotiating HTTP/2 via <strong>ALPN</strong> or HTTP/3 over <strong>QUIC</strong> in ~0.2 ms for resumed
                sessions, while tagging each request with an <code>X-Request-Id</code>. Centralizing TLS here saves huge
                backend CPU because 100,000 short-lived client sockets multiplex onto persistent backend connections.{' '}
                <strong>Step 2:</strong> Auth verifies <strong>EdDSA/RS256 JWTs</strong> offline against a cached{' '}
                <strong>JWKS</strong> or checks an <strong>HMAC</strong> hash of an <code>sk_live_...</code> key in a
                local <strong>LRU</strong> + Redis (~0.4 ms).
              </p>
              <p>
                <strong>Step 3:</strong> The quota layer checks the tenant’s plan tier and <strong>HTB</strong> budget (~0.8 ms)
                and injects signed internal <code>X-Tenant-Id</code> and <code>X-Plan-Tier</code> headers.{' '}
                <strong>Step 4:</strong> The gateway collapses identical cacheable reads via <strong>Singleflight</strong>{' '}
                and looks up whether the tenant lives in Pool, a Whale Sub-Shard, or a Silo Cell (~0.1 ms).{' '}
                <strong>Step 5:</strong> It forwards over pooled HTTP/2 <strong>gRPC</strong> streams with per-tenant
                timeouts and <strong>Outlier Ejection</strong> (adding only upstream <strong>RTT</strong>). Finally, per
                the spoofing callout, always strip external <code>X-Tenant-Id</code> and <code>X-Roles</code> headers at
                ingress before injecting verified claims so callers can never impersonate another tenant.
              </p>
            </>
          ),
        },
        {
          id: 'check-tenancy-gateway',
          title: 'Retrieval Check: Tenancy Models & L7 Gateway Boundaries',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Use Pool + RLS for high-margin self-serve tiers, Bridge/Silo for regulated or whale tenants, and always strip/re-inject verified X-Tenant-Id at the L7 Gateway.',
          visual: (
            <CheckQuestion
              scenario="A B2B analytics SaaS serves 40,000 small startups ($29/mo) alongside 15 global banks requiring Bring-Your-Own-Key (BYOK) KMS encryption, EU data residency, and zero noisy-neighbor variance."
              prompt="Which tenancy and L7 Gateway architecture delivers optimal unit economics without compromising enterprise isolation?"
              correctId="c"
              options={[
                {
                  id: 'a',
                  label: 'Provision 40,015 dedicated Silo RDS + Kubernetes clusters, one per customer',
                  detail: 'Burns millions per month on idle databases for $29/mo self-serve workspaces.',
                },
                {
                  id: 'b',
                  label: 'Keep all 40,015 tenants in one shared Pool table and let clients pass X-Tenant-Id directly',
                  detail: 'Violates BYOK/residency isolation and allows trivial header-spoofing cross-tenant reads.',
                },
                {
                  id: 'c',
                  label: 'Hybrid Pool (with Postgres RLS) for startups + Silo cells for banks, routed by verified JWT/API-key claims at the L7 Gateway',
                  detail: 'Maximizes density for 99.9% of tenants while enforcing cryptographic identity and physical Silo isolation for banks.',
                },
                {
                  id: 'd',
                  label: 'Use L4 TCP round-robin load balancing directly to DB pods with no L7 Gateway',
                  detail: 'L4 lacks HTTP/JWT inspection, per-tenant quotas, and tenant-aware routing.',
                },
              ]}
              explanation="Hybrid Pool + Silo tenancy keeps self-serve infrastructure pennies per tenant while giving banks dedicated KMS keys, EU cells, and noisy-neighbor immunity—all abstracted behind the L7 Gateway's verified tenant directory."
            />
          ),
          notes: (
            <>
              <p>
                Compare all four options carefully. <strong>Option A</strong> (40,015 dedicated Silo clusters) guarantees
                isolation for banks but destroys unit economics by provisioning tens of thousands of idle RDS and Kubernetes
                stacks for $29/mo startups. <strong>Option B</strong> (single shared Pool table + trusting client{' '}
                <code>X-Tenant-Id</code>) fails twice: it violates bank BYOK KMS and EU data-residency mandates, and lets
                any attacker spoof another customer’s header to read cross-tenant data.
              </p>
              <p>
                <strong>Option D</strong> (raw L4 TCP round-robin straight to database pods) cannot inspect HTTP/JWT
                credentials, apply per-tenant rate limits, or route by tenant tier. <strong>Option C</strong> is the
                winning hybrid architecture: 99.9% of startups run profitably in shared Pool mode guarded by PostgreSQL RLS,
                while the 15 global banks live in physically isolated EU Silo cells with BYOK KMS—all routed transparently
                by verified JWT/API-key claims at the L7 Gateway. Next in Section 7.1.2, we formalize the queueing math
                that protects shared Pool tiers when one tenant spikes 100&times; above normal traffic.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fair-queueing-htb-and-shard-splitting',
      number: '7.1.2',
      title: 'Weighted Fair Queueing (DRR), Hierarchical Token Buckets & Shard Splitting',
      depth: 'mechanism',
      prerequisites: [
        'Section 7.1.1 (Pool vs. Bridge vs. Silo)',
        'Section 6.1.1 (Token Bucket Rate Limiting)',
      ],
      summary:
        'Formal Generalized Processor Sharing (GPS) vs. O(1) Deficit Round Robin (DRR) scheduling, Hierarchical Token Bucket (HTB) burst borrowing invariants, celebrity tenant shard-splitting escape hatches, and noisy-neighbor Head-of-Line (HoL) containment.',
      terms: [
        'Deficit Round Robin (DRR)',
        'Weighted Fair Queueing (WFQ)',
        'Hierarchical Token Bucket (HTB)',
        'Head-of-Line (HoL) Blocking',
      ],
      slides: [
        {
          id: 'drr-htb-motivating-primer',
          title: 'Why Request Counts & Static Caps Fail: DRR & HTB Primer',
          subtitle:
            'Worked small-number Deficit Round Robin trace plus plain-English definitions for GPS, WFQ, DRR, HTB, EWMA, and every queueing symbol',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Request-count fairness lets heavy queries steal 98% of CPU while hard static caps waste idle capacity; cost-weighted DRR gives O(1) compute fairness and HTB lends spare parent tokens safely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Small-Number Worked DRR Trace (Tenant A weight=2, Tenant B weight=1, cost c=60)
                </div>
                <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Assign Tenant A quantum <MathFormula tex="Q_A = 200" /> and Tenant B quantum{' '}
                  <MathFormula tex="Q_B = 100" /> (a 2:1 compute weight ratio). Suppose both tenants have backlogged
                  requests of cost <MathFormula tex="c = 60" />, starting with deficit counters{' '}
                  <MathFormula tex="D_A = 0,\; D_B = 0" />:
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <li>
                    <strong>Round 1:</strong> <MathFormula tex="D_A = 0 + 200 = 200" /> &rarr; serves <strong>3</strong>{' '}
                    requests (<MathFormula tex="200 - 3\times 60 = 20" />; next <MathFormula tex="c=60 > 20" />, pause
                    with <MathFormula tex="D_A=20" />). Then <MathFormula tex="D_B = 0 + 100 = 100" /> &rarr; serves{' '}
                    <strong>1</strong> request (<MathFormula tex="D_B = 40" />).
                  </li>
                  <li>
                    <strong>Round 2:</strong> <MathFormula tex="D_A = 20 + 200 = 220" /> &rarr; serves <strong>3</strong>{' '}
                    requests (<MathFormula tex="D_A = 40" />). Then <MathFormula tex="D_B = 40 + 100 = 140" /> &rarr; serves{' '}
                    <strong>2</strong> requests (<MathFormula tex="D_B = 20" />).
                  </li>
                  <li>
                    <strong>Round 3:</strong> <MathFormula tex="D_A = 40 + 200 = 240" /> &rarr; serves <strong>4</strong>{' '}
                    requests (<MathFormula tex="D_A = 0" />). Then <MathFormula tex="D_B = 20 + 100 = 120" /> &rarr; serves{' '}
                    <strong>2</strong> requests (<MathFormula tex="D_B = 0" />). Total served ={' '}
                    <strong>10 vs. 5 requests (exact 2:1 share!)</strong> When a queue empties, reset{' '}
                    <MathFormula tex="D_i \leftarrow 0" /> so idle tenants cannot hoard credit.
                  </li>
                </ul>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Queueing Vocabulary</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>GPS (Generalized Processor Sharing):</strong> Ideal continuous-fluid scheduler serving all
                      active tenants simultaneously in exact proportion to their weights.
                    </li>
                    <li>
                      <strong>WFQ (Weighted Fair Queueing):</strong> Discrete packet/request approximation of GPS using a
                      sorted virtual-time priority heap (<MathFormula tex="O(\log N)" /> per request).
                    </li>
                    <li>
                      <strong>DRR (Deficit Round Robin):</strong> <MathFormula tex="O(1)" /> fair scheduler that visits
                      active queues in a ring, adds a quantum, and carries leftover deficit credit.
                    </li>
                    <li>
                      <strong>HTB (Hierarchical Token Bucket):</strong> Tree of rate buckets where child tenants get a
                      guaranteed floor and can burst higher only when the shared parent bucket has spare tokens.
                    </li>
                    <li>
                      <strong>EWMA:</strong> Exponentially Weighted Moving Average—smooths recent request latency to
                      estimate cost <MathFormula tex="c" /> dynamically.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Formula Symbol Key (Used on Next Slide)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <MathFormula tex="S_i(t_1, t_2)" />: Work/service received by tenant <MathFormula tex="i" /> over
                      time interval <MathFormula tex="[t_1, t_2]" />.
                    </li>
                    <li>
                      <MathFormula tex="w_i,\; B,\; C" />: Tenant <MathFormula tex="i" /> weight, set of currently
                      backlogged tenants <MathFormula tex="B" />, and total server capacity <MathFormula tex="C" />.
                    </li>
                    <li>
                      <MathFormula tex="D_i,\; Q_i,\; c" />: Tenant <MathFormula tex="i" /> accumulated deficit counter,
                      per-round quantum, and estimated request cost <MathFormula tex="c" />.
                    </li>
                    <li>
                      <MathFormula tex="r_i,\; r_i^{\text{ceil}},\; C_{\text{parent}}" />: Guaranteed floor rate, max
                      burst ceiling rate, and total parent cluster capacity.
                    </li>
                    <li>
                      <MathFormula tex="\text{tok}_i,\; \text{tok}_i^{\text{ceil}},\; \text{tok}_{\text{parent}},\; b" />:
                      Current guaranteed, ceiling, and parent bucket tokens vs. request token cost <MathFormula tex="b" />.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reading the formal invariants on the next slide, ground the intuition with two everyday failure
                modes. First, if you rate-limit purely by request count (100 RPS each), Tenant A sending 100 ms analytical
                scans consumes 50&times; more worker CPU per request than Tenant B sending 2 ms key lookups—stealing 98% of
                the cluster. Weighting DRR by estimated cost <MathFormula tex="c" /> (via payload size or{' '}
                <strong>EWMA</strong> latency) restores true compute fairness.
              </p>
              <p>
                Walk the 3-round trace carefully: Tenant A has quantum 200 and Tenant B has quantum 100 against cost 60
                requests. Because leftover deficit carries across rounds while backlogged (20 &rarr; 40 &rarr; 0 for A;
                40 &rarr; 20 &rarr; 0 for B), over 3 rounds A dispatches 10 requests and B dispatches 5—hitting the exact
                2:1 target in <strong>O(1)</strong> time per request without sorting a WFQ priority heap. Second,{' '}
                <strong>HTB</strong> prevents wasted idle hardware: guaranteed rates <MathFormula tex="r_i" /> sum within{' '}
                <MathFormula tex="C_{\text{parent}}" />, while spare parent tokens let any busy tenant burst up to{' '}
                <MathFormula tex="r_i^{\text{ceil}}" /> until neighbors return.
              </p>
            </>
          ),
        },
        {
          id: 'drr-wfq-htb-formal-theory',
          title: 'Formal Fairness: WFQ, Deficit Round Robin (DRR) & HTB Invariants',
          subtitle:
            'Moving from fluid Generalized Processor Sharing (GPS) to O(1) DRR per-tenant scheduling and Hierarchical Token Bucket (HTB) burst borrowing',
          tag: 'Foundations & Formal Theory',
          fragments: 1,
          takeaway:
            'Deficit Round Robin achieves weighted max-min fairness in O(1) work per request without sorting timestamps, while Hierarchical Token Buckets allow idle burst borrowing only when the parent pool has spare capacity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Fair Queueing & Hierarchical Token Bucket (HTB) Invariants"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Weighted Max-Min Fair Share (GPS Ideal)',
                    tex: String.raw`S_i(t_1, t_2) \ge \frac{w_i}{\sum_{j \in B} w_j} \cdot C \cdot (t_2 - t_1)`,
                    note: 'Any backlogged tenant i receives at least its weighted fraction of total server capacity C, independent of how aggressively other tenants flood queues.',
                  },
                  {
                    label: '2. O(1) Deficit Round Robin (DRR) Scheduling Rule',
                    tex: String.raw`D_i \leftarrow D_i + Q_i,\quad \text{serve req of cost } c \text{ while } c \le D_i \implies O(1)\text{ per dequeue}`,
                    note: 'Unlike WFQ (O(log N) virtual-time heap), DRR visits active tenant queues in round-robin, adds weighted quantum Q_i, and carries leftover deficit D_i—charging heavy queries by cost c.',
                  },
                  {
                    label: '3. Hierarchical Token Bucket (HTB) Parent-Child Invariant',
                    tex: String.raw`\sum_{i=1}^{M} r_i \le C_{\text{parent}}, \qquad \text{admit}(i, b) \iff \text{tok}_i \ge b \;\lor\; \big(\text{tok}_i^{\text{ceil}} \ge b \;\land\; \text{tok}_{\text{parent}} \ge b\big)`,
                    note: 'Guaranteed rates r_i sum to at most cluster capacity C_parent; a tenant can burst up to ceiling r_i^ceil only by borrowing spare tokens from the shared parent bucket.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Why Cost-Weighted DRR Beats Request-Count Fairness">
                  If Tenant A sends 100 ms analytical queries and Tenant B sends 2 ms key lookups, equal <em>request counts</em>{' '}
                  still hand <strong>98% of worker CPU time</strong> to Tenant A! Setting DRR cost <code>c</code>{' '}
                  proportional to estimated CPU/DB cost (e.g., payload tokens or EWMA response latency) restores true
                  compute fairness.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk each formal invariant in order. <strong>Step 1 (GPS Ideal):</strong> Over any interval{' '}
                <code>[t_1, t_2]</code> where tenant <code>i</code> remains continuously backlogged in active set{' '}
                <code>B</code>, Generalized Processor Sharing guarantees service <code>S_i(t_1, t_2)</code> at least
                equal to its normalized weight share <code>w_i / sum(w_j)</code> times cluster capacity <code>C</code>—even
                if a noisy neighbor sends 1,000&times; more traffic. <strong>Step 2 (DRR Rule):</strong> Because WFQ
                requires an <code>O(log N)</code> priority heap to sort virtual finish times across thousands of tenants,
                Shreedhar &amp; Varghese’s DRR achieves near-GPS fairness in <code>O(1)</code> work per dequeue: add
                quantum <code>Q_i</code> to deficit <code>D_i</code>, pop requests while <code>c &lt;= D_i</code>, and
                carry residual deficit forward.
              </p>
              <p>
                <strong>Step 3 (HTB Invariant):</strong> Guaranteed tenant rates <code>r_i</code> sum to at most{' '}
                <code>C_parent</code>, ensuring nobody can starve another tenant’s baseline SLA. A request of token cost{' '}
                <code>b</code> is admitted if the tenant’s guaranteed bucket <code>tok_i &gt;= b</code>, <em>or</em> if
                its burst ceiling <code>tok_i^ceil &gt;= b</code> and the shared parent bucket{' '}
                <code>tok_parent &gt;= b</code> still has unspent capacity. That eliminates the static-quota trap where
                95% of a 10,000 RPS cluster sits idle while one backfilling tenant gets <code>429</code> errors. Finally,
                the callout reinforces setting DRR cost <code>c</code> by EWMA CPU/DB cost rather than raw request count.
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Fair Queueing Using Deficit Round-Robin',
              authors: 'M. Shreedhar & George Varghese',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 1996,
              note: 'Proves O(1) scheduling complexity and near-GPS fairness bounds for variable-cost workloads.',
            },
          ],
        },
        {
          id: 'drr-and-shard-splitting-internals',
          title: 'DRR Scheduler Internals & Celebrity Tenant Shard Splitting',
          subtitle:
            'Implementing an O(1) Deficit Round Robin queue in Python and breaking single-shard hot spots via tenant-aware sub-sharding',
          tag: 'Mechanisms & Internals',
          fragments: 1,
          takeaway:
            'Pair O(1) DRR queuing at the gateway with (tenant_id, hash(entity_id) % K_tenant) sub-sharding so a 50,000 RPS whale tenant fans out across K dedicated shards without disturbing SMB neighbors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TenantShardEscapeSvg />

              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Vocabulary:</strong> <strong>SMB:</strong> Small and Medium Business tenants generating
                  modest traffic (10–100 RPS each). <strong>L7:</strong> Layer-7 HTTP/gRPC gateway tier inspecting verified
                  tenant IDs. <strong>RPS:</strong> Requests Per Second. <strong>KMS:</strong> Key Management Service
                  holding customer encryption keys.
                </div>
              </div>

              <CodeWalkthrough
                title="O(1) Cost-Weighted Deficit Round Robin (DRR)"
                filename="drr_scheduler.py"
                language="python"
                code={`from collections import deque

def drr_step(active_q, queues, deficit, quantum):
    while active_q:
        tid = active_q.popleft()
        deficit[tid] += quantum[tid]
        q = queues[tid]
        while q and q[0].est_cost <= deficit[tid]:
            req = q.popleft()
            deficit[tid] -= req.est_cost
            yield req  # dispatch to worker pool
        if q:
            active_q.append(tid)  # keep in ring
        else:
            deficit[tid] = 0      # reset idle credit!`}
                steps={[
                  {
                    title: '1. Active-Only Circular Ring',
                    lines: [4, 5, 6],
                    tag: 'O(1)',
                    explanation:
                      'Only tenants with queued requests sit in active_q, avoiding O(N) scans over 50,000 idle tenants.',
                  },
                  {
                    title: '2. Cost-Aware Deficit Accumulation',
                    lines: [7, 8, 9, 10, 11],
                    tag: 'FAIR',
                    explanation:
                      'Adds weighted quantum[tid] and drains jobs whose estimated cost (ms or tokens) fits within deficit[tid].',
                  },
                  {
                    title: '3. Zero-Idle-Credit Reset',
                    lines: [14, 15],
                    tag: 'BOUND',
                    explanation:
                      'Crucial invariant: reset deficit[tid] = 0 when a queue empties so an idle tenant cannot hoard hours of deficit for a sudden burst.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Live Whale Escape Hatch Migration (Zero Downtime)">
                  When a Pool tenant grows 100× and saturates Shard 07, promote it via 4 phases: (1) enable{' '}
                  <strong>dual-write</strong> to new sub-shards <code>X#0..X#7</code> (or dedicated Silo cell), (2){' '}
                  <strong>backfill</strong> historical rows by monotonic cursor, (3) <strong>shadow-read verify</strong>{' '}
                  checksums, and (4) flip the L7 Gateway tenant routing table atomically with connection drain.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                First walk all 3 routing tiers in the full-width diagram. <strong>Tier 1 (Shared Pool Shards 00..15):</strong>{' '}
                99% of SMB tenants run at 10–100 RPS and route via <code>hash(tenant_id) % 16</code> so they share
                hardware economically. <strong>Tier 2 (Whale Sub-Shards X#0..X#7):</strong> When Whale <code>Tenant_X</code>{' '}
                spikes 1,000&times; to 50,000 RPS, hashing by <code>tenant_id</code> alone would melt one shard; adding a
                second-level key <code>(tenant_id, hash(entity) % 8)</code> splits its load to 6,250 RPS per shard.{' '}
                <strong>Tier 3 (Dedicated Enterprise Silo Cell-09):</strong> Regulated accounts route to physically
                isolated compute, cache, and KMS keys.
              </p>
              <p>
                Next trace lines 1–15 of <code>drr_scheduler.py</code>: lines 4–6 pop the next backlogged tenant from{' '}
                <code>active_q</code> (skipping idle tenants in O(1)) and add <code>quantum[tid]</code> to{' '}
                <code>deficit[tid]</code>. Lines 7–11 inspect <code>q[0].est_cost</code>, subtract it from{' '}
                <code>deficit[tid]</code>, and <code>yield req</code> to the worker pool while enough credit remains.
                Lines 12–15 decide whether to re-append <code>tid</code> to the active ring or—crucially on line 15—reset{' '}
                <code>deficit[tid] = 0</code> when empty so idle tenants never hoard deficit for a later burst. Use the
                4-phase dual-write/backfill/shadow-read/atomic-cutover plan in the callout to promote whales safely.
              </p>
            </>
          ),
        },
        {
          id: 'noisy-neighbor-hol-and-retry-amplification',
          title: 'Failure Mode: Noisy-Neighbor HoL Blocking & Pool Starvation',
          subtitle:
            'Tracing how one tenant’s slow analytical query exhausts shared DB connection pools, triggers 504 timeouts, and sparks fleet-wide retry amplification',
          tag: 'Failure Modes & Forensics',
          fragments: 0,
          takeaway:
            'Never share an unbounded worker or DB connection pool across tenants without per-tenant concurrency semaphores, statement timeouts, and retry budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Noisy Neighbor Cascade vs. Per-Tenant Concurrency + DRR Containment"
                columns={['Subsystem Metric', 'Current State', 'Isolation Mechanism']}
                steps={[
                  {
                    label: 'Steady State',
                    status: 'normal',
                    summary: '200 HikariCP/PgBouncer DB connections serve 1,000 SMB tenants smoothly at 12 ms P99.',
                    state: {
                      'Active DB Conns': '34 / 200 (17%)',
                      'Tenant A Queries': '40 RPS @ 10 ms',
                      'Tenant B P99': '12 ms (100% OK)',
                      'Gateway Queue': '0 queued',
                    },
                  },
                  {
                    label: 'Whale Slow Query',
                    status: 'fault',
                    summary: 'Tenant A deploys an unindexed LIKE query taking 4.5 s at 300 RPS -> holds all 200 DB connections.',
                    state: {
                      'Active DB Conns': '200 / 200 (100% STARVED)',
                      'Tenant A Queries': '200 pinned @ 4,500 ms',
                      'Tenant B P99': '3,900 ms (504 Timeout)',
                      'Gateway Queue': '4,200 mixed FIFO jobs',
                    },
                  },
                  {
                    label: 'Retry Storm',
                    status: 'fault',
                    summary: 'Tenant B & C SDKs see 504s and blind-retry 3× -> shared gateway threads saturate across all routes.',
                    state: {
                      'Active DB Conns': '200 / 200 + pool wait queue',
                      'Tenant A Queries': '900 RPS (3× retries)',
                      'Tenant B P99': '8,000 ms (Total Outage)',
                      'Gateway Queue': '14,000 jobs (OOM risk)',
                    },
                  },
                  {
                    label: 'Bulkhead + DRR Fixed',
                    status: 'ok',
                    summary: 'Apply per-tenant max_in_flight = 20 conns, 1.5 s statement_timeout, DRR queues, and 10% retry budget.',
                    state: {
                      'Active DB Conns': '48 / 200 (A capped at 20)',
                      'Tenant A Queries': '429 Bulkhead Shed (isolated)',
                      'Tenant B P99': '14 ms (100% Healthy)',
                      'Gateway Queue': 'DRR isolates A’s queue only',
                    },
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.35rem' }}>
                  Plain-English Failure &amp; Isolation Vocabulary
                </div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>HoL (Head-of-Line Blocking):</strong> Fast requests stuck behind a single tenant’s slow requests
                  in a shared queue. <strong>HikariCP / PgBouncer:</strong> Java / PostgreSQL database connection poolers
                  bounding concurrent backend sessions. <strong>P99:</strong> 99th-percentile latency (slowest 1% tail).{' '}
                  <strong>504:</strong> HTTP Gateway Timeout when upstream fails to reply in time.{' '}
                  <strong>FIFO:</strong> First-In, First-Out unpartitioned queue. <strong>OOM:</strong> Out-Of-Memory
                  crash caused by unbounded queue growth. <strong>429:</strong> HTTP Too Many Requests shed signal.{' '}
                  <strong>Bulkhead:</strong> Per-tenant resource cap (max in-flight connections) preventing one fault
                  from sinking innocent tenants.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all 4 stages of the cascade. In <strong>1. Steady State</strong>, 200 HikariCP/PgBouncer
                connections run at 17% utilization (34/200 active) and Tenant B enjoys 12 ms P99. In{' '}
                <strong>2. Whale Slow Query</strong>, Tenant A ships an unindexed query taking 4.5 s at 300 RPS. By
                Little’s Law (<code>L = &lambda;W</code>), even 50 RPS at 4.5 s demands 225 concurrent connections—so all
                200 pool slots pin instantly, pushing Tenant B to 3,900 ms P99 and 504 timeouts inside a mixed FIFO
                queue of 4,200 jobs.
              </p>
              <p>
                In <strong>3. Retry Storm</strong>, client SDKs blind-retry those 504 errors 3&times;, tripling load to 900
                RPS, swelling the gateway backlog to 14,000 jobs (OOM risk), and turning a single-tenant bug into an
                8,000 ms total outage. In <strong>4. Bulkhead + DRR Fixed</strong>, capping Tenant A at{' '}
                <code>max_in_flight = 20</code> connections with a 1.5 s <code>statement_timeout</code>, DRR per-tenant
                queues, and a 10% retry budget sheds Tenant A’s excess with HTTP 429 while holding Tenant B at 14 ms P99.
                Always enforce <strong>both</strong> RPS limits and concurrency semaphores!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'envoy-gateway-api-and-ai-tpm-quotas',
      number: '7.1.3',
      title: '2024–2026 SOTA: Envoy Gateway, K8s Gateway API & AI Token-per-Minute (TPM)',
      depth: 'sota',
      prerequisites: [
        'Section 7.1.1 (L7 API Gateway Core)',
        'Section 7.1.2 (HTB & Fair Queueing)',
      ],
      summary:
        'Replacing legacy Ingress annotations with Kubernetes Gateway API + Envoy Gateway, and implementing Two-Phase AI API Token-per-Minute (TPM) + Context-Window quota limiting over Server-Sent Events (SSE) streams.',
      terms: [
        'Kubernetes Gateway API',
        'Envoy Gateway',
        'Tokens Per Minute (TPM)',
        'Two-Phase Token Reservation',
      ],
      slides: [
        {
          id: 'k8s-gateway-api-and-envoy-gateway',
          title: '2024–2026 SOTA: Kubernetes Gateway API & Envoy Gateway',
          subtitle:
            'Role-oriented HTTPRoute / BackendTrafficPolicy CRDs compiled dynamically to Envoy xDS with out-of-band ext_authz and global Redis ratelimit services',
          tag: '2024–2026 SOTA · Control Plane',
          fragments: 1,
          takeaway:
            'Kubernetes Gateway API separates infrastructure (GatewayClass/Gateway) from team routing (HTTPRoute) and multi-tenant traffic policies (BackendTrafficPolicy), compiled by Envoy Gateway into zero-reload xDS config.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="L7 Gateway Architecture Comparison (100k RPS Multi-Tenant Cluster)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Envoy Gateway + K8s Gateway API',
                    sublabel: 'Typed CRDs, dynamic xDS, gRPC ext_authz + Global Rate Limit Service',
                    value: 96,
                    displayValue: '1.4 ms P99 · Zero-reload xDS',
                    tone: 'ok',
                  },
                  {
                    label: 'Legacy Ingress-NGINX Annotations',
                    sublabel: 'Monolithic nginx.conf reloads, weak multi-tenant isolation',
                    value: 58,
                    displayValue: 'Reload spikes · Annotation sprawl',
                    tone: 'warn',
                  },
                  {
                    label: 'In-App Monolith Middleware Only',
                    sublabel: 'Couples TLS/auth/rate-limit to app language GC & pods',
                    value: 34,
                    displayValue: 'App-tier OOM on floods',
                    tone: 'danger',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  Plain-English Envoy &amp; Kubernetes Gateway API Glossary
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem 0.9rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.48,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>CRDs:</strong> Custom Resource Definitions extending Kubernetes with typed config objects.{' '}
                    <strong>xDS:</strong> Envoy’s dynamic gRPC discovery protocol pushing route/policy updates with zero
                    process restarts. <strong>gRPC ext_authz:</strong> Out-of-band external authorization hook called
                    per request. <strong>Global Rate Limit Service:</strong> Centralized Redis-backed quota service
                    enforcing cross-pod limits. <strong>NGINX:</strong> Legacy proxy requiring full{' '}
                    <code>nginx.conf</code> reloads on route changes. <strong>GC / OOM:</strong> Garbage-Collection
                    pauses and Out-Of-Memory crashes when app pods absorb floods directly.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>HTTPRoute:</strong> Gateway API CRD mapping hosts/paths to backend services.{' '}
                    <strong>BackendTrafficPolicy:</strong> Envoy Gateway CRD attaching JWT rate limits, retries, and
                    circuit breakers to routes. <strong>LoRA adapter:</strong> Small fine-tuned weight layer hot-swapped
                    onto a shared base LLM. <strong>KV-cache:</strong> GPU memory holding attention Key/Value tensors for
                    reused prompt prefixes. <strong>ext_proc:</strong> Envoy external processing filter inspecting or
                    modifying streaming request/response bodies.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Envoy Gateway + AI Inference Routing (2024–2026)">
                  With <strong>Kubernetes Gateway API v1.x</strong> and <strong>Envoy Gateway</strong>, platform teams
                  attach typed <code>BackendTrafficPolicy</code> rules (per-tenant rate limits keyed on JWT claims,
                  circuit breakers, and retry budgets) directly to <code>HTTPRoute</code> objects. For LLM workloads,
                  the emerging <strong>Gateway API Inference Extension</strong> adds model-aware routing (LoRA adapter
                  routing and KV-cache prefix affinity) on top of Envoy’s <code>ext_proc</code> external processing filter.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three bars in the <code>MetricChart</code>.{' '}
                <strong>Envoy Gateway + K8s Gateway API</strong> compiles typed <code>HTTPRoute</code> and{' '}
                <code>BackendTrafficPolicy</code> CRDs into dynamic <strong>xDS</strong> updates with zero reloads (1.4 ms
                P99), delegating auth to <code>gRPC ext_authz</code> and quotas to a centralized{' '}
                <strong>Global Rate Limit Service</strong>. By contrast,{' '}
                <strong>Legacy Ingress-NGINX Annotations</strong> suffer monolithic <code>nginx.conf</code> reload spikes
                and fragile unstructured annotations across teams, while <strong>In-App Monolith Middleware Only</strong>{' '}
                couples TLS, auth, and flood shedding to application language GC pauses—causing app-tier OOM crashes during
                traffic spikes.
              </p>
              <p>
                Inside Envoy, <code>ext_authz</code> and the Global Rate Limit Service communicate over sub-millisecond
                local Unix sockets or same-AZ gRPC streams; set <code>failure_mode_allow: true</code> on non-billing
                routes so a transient rate-limiter hiccup degrades gracefully instead of blackholing traffic. Finally, as
                the callout notes, the <strong>Gateway API Inference Extension</strong> pairs Envoy’s{' '}
                <code>ext_proc</code> filter with model-aware routing so requests sharing a prompt prefix or LoRA adapter
                land on GPUs holding a warm KV-cache.
              </p>
            </>
          ),
        },
        {
          id: 'ai-api-tpm-and-context-window-limiting',
          title: 'AI API Token-per-Minute (TPM) & Context-Window Quota Limiting',
          subtitle:
            'Why RPM breaks under 1,000× LLM payload skew—and how Two-Phase Token Reservation (pre-flight debit + SSE completion refund) prevents GPU KV-cache exhaustion',
          tag: '2024–2026 SOTA · AI Gateways',
          fragments: 1,
          takeaway:
            'LLM gateways enforce Context-Window bounds upfront and use Two-Phase TPM Accounting: debit prompt_tokens + max_tokens pre-flight, then refund unused completion tokens when the SSE stream finishes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="AI Gateway Two-Phase TPM & Context-Window Invariants"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Context-Window Guard (Before Inference)',
                    tex: String.raw`T_{\text{in}} + T_{\text{max\_out}} \le W_{\text{model}} \quad (\text{e.g., } 128{,}000\text{ tokens})`,
                    note: 'Estimate T_in via fast byte/BPE heuristic or exact tokenizer at the gateway; reject oversized contexts with HTTP 400 before touching GPU queues.',
                  },
                  {
                    label: '2. Phase 1: Pre-Flight TPM Bucket Reservation',
                    tex: String.raw`T_{\text{reserve}} = T_{\text{in}} + \min(T_{\text{max\_out}}, \text{cap}_{\text{default}}) \implies \text{DECRBY}(\text{tpm}_{i}, T_{\text{reserve}})`,
                    note: 'Wait-free Redis Lua script atomically checks and debits worst-case tokens BEFORE opening the vLLM/TensorRT-LLM GPU stream, preventing concurrent burst over-admission.',
                  },
                  {
                    label: '3. Phase 2: Post-Stream SSE Reconciliation Refund',
                    tex: String.raw`\Delta_{\text{refund}} = T_{\text{reserve}} - (T_{\text{in,exact}} + T_{\text{out,actual}}) \implies \text{INCRBY}(\text{tpm}_{i}, \Delta_{\text{refund}})`,
                    note: 'When the final SSE usage chunk arrives (or client disconnects early), Envoy ext_proc / AI proxy refunds unused max_tokens capacity back to the tenant TPM bucket.',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Small-Number Reserve &amp; Refund Trace
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Input &amp; Ceiling:</strong> Prompt <MathFormula tex="T_{\text{in}} = 800" /> tokens,{' '}
                      <MathFormula tex="T_{\text{max\_out}} = 500" />, model limit{' '}
                      <MathFormula tex="W_{\text{model}} = 128{,}000" /> (<MathFormula tex="1{,}300 \le 128{,}000" />{' '}
                      passes guard).
                    </li>
                    <li>
                      <strong>Phase 1 Debit:</strong> Reserve <MathFormula tex="T_{\text{reserve}} = 800 + 500 = 1{,}300" />{' '}
                      tokens atomically via Redis <code>DECRBY</code> before GPU dispatch.
                    </li>
                    <li>
                      <strong>Phase 2 Refund:</strong> Stream ends early at{' '}
                      <MathFormula tex="T_{\text{out,actual}} = 200" /> tokens &rarr; refund{' '}
                      <MathFormula tex="\Delta_{\text{refund}} = 1{,}300 - (800 + 200) = 300" /> via{' '}
                      <code>INCRBY</code>.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">AI Gateway Symbol &amp; Engine Definitions</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>TPM:</strong> Tokens Per Minute quota. <strong>BPE:</strong> Byte-Pair Encoding subword
                    tokenizer. <MathFormula tex="T_{\text{in}},\; T_{\text{max\_out}},\; W_{\text{model}},\; T_{\text{reserve}}" />:
                    prompt tokens, requested output cap, model context limit, and pre-flight debit.{' '}
                    <strong>DECRBY/INCRBY:</strong> Atomic Redis decrement/increment ops.{' '}
                    <strong>vLLM/TensorRT-LLM:</strong> GPU inference engines. <strong>SSE:</strong> Server-Sent Events
                    streaming chunks. <strong>ext_proc:</strong> Envoy stream filter. <strong>KV-cache / OOM:</strong>{' '}
                    GPU attention memory and Out-Of-Memory crash.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Why Pre-Flight Debit Beats Post-Response Counting">
                  If you wait until an LLM finishes streaming (10–30 seconds!) to charge TPM, a tenant can fire 500
                  concurrent 100k-token prompts at <code>t = 0</code>—admitting <strong>50M tokens</strong> before the
                  first response completes and OOM-crashing GPU KV-cache! Pre-flight reservation closes that 30-second
                  race window completely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all three <code>Derivation</code> steps alongside the <code>800 / 500 / 200</code> numeric
                trace. <strong>Step 1 (Context-Window Guard):</strong> Before queuing on GPUs, the gateway estimates{' '}
                <code>T_in</code> via a fast byte/BPE tokenizer and enforces <code>T_in + T_max_out &lt;= W_model</code>{' '}
                (e.g., <code>800 + 500 = 1,300 &lt;= 128,000</code>), rejecting oversized payloads immediately with HTTP
                400. <strong>Step 2 (Phase 1 Pre-Flight Reservation):</strong> A wait-free Redis Lua script runs{' '}
                <code>DECRBY</code> for <code>T_reserve = 1,300</code> tokens <em>before</em> opening the{' '}
                <code>vLLM</code> or <code>TensorRT-LLM</code> stream, preventing concurrent burst over-admission.
              </p>
              <p>
                <strong>Step 3 (Phase 2 Post-Stream SSE Refund):</strong> Once the final SSE usage chunk arrives (or the
                client disconnects early), Envoy’s <code>ext_proc</code> filter computes{' '}
                <code>&Delta;_refund = T_reserve - (T_in,exact + T_out,actual)</code>—e.g.,{' '}
                <code>1,300 - (800 + 200) = 300</code> tokens—and credits it back via <code>INCRBY</code>. As the
                callout highlights, counting tokens only after a 30-second stream finishes lets 500 concurrent 100k-token
                requests admit 50M tokens and OOM GPU KV-cache. If callers routinely send huge{' '}
                <code>max_tokens = 32768</code> hints, cap <code>cap_default</code> on Phase 1 reservations and reconcile
                exact usage in Phase 2.
              </p>
            </>
          ),
        },
        {
          id: 'check-ai-tpm-and-envoy',
          title: 'Retrieval Check: AI Gateway TPM Limiting & Envoy Gateway',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Two-Phase TPM reservation (pre-flight prompt + max_tokens debit, post-SSE unused refund) prevents 30-second KV-cache over-admission bursts.',
          visual: (
            <CheckQuestion
              scenario="An AI SaaS offers a 100,000 TPM tier. A customer fires 40 concurrent streaming requests at t = 0, each with 60,000 input tokens and max_tokens = 4,000 (30-second stream duration)."
              prompt="Which L7 AI Gateway mechanism prevents all 40 requests (2.56M tokens) from reaching GPU KV-cache simultaneously while staying accurate if responses stop early at 200 tokens?"
              correctId="d"
              options={[
                {
                  id: 'a',
                  label: 'Enforce 60 RPM only and count tokens after each SSE stream finishes',
                  detail: 'Admits all 40 requests (2.56M tokens) during the 30-second stream window before any token counter increments.',
                },
                {
                  id: 'b',
                  label: 'Hard-reject every request whose max_tokens exceeds 500',
                  detail: 'Breaks legitimate long-form generation use cases.',
                },
                {
                  id: 'c',
                  label: 'Cache the tenant TPM counter locally on each gateway pod for 10 seconds',
                  detail: 'Allows N pods × 100k tokens overshoot simultaneously.',
                },
                {
                  id: 'd',
                  label: 'Check context window upfront, reserve (T_in + T_max_out) atomically via Redis Lua pre-flight, and refund unused output tokens after SSE completion',
                  detail: 'Blocks the 2.56M-token burst at ingress while promptly returning unused completion quota on early EOS.',
                },
              ]}
              explanation="Two-Phase Token Reservation debits worst-case tokens atomically in Redis before touching GPU inference—stopping concurrent over-admission—and reconciles the exact difference once the SSE usage chunk completes."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate each option against the 100,000 TPM / 40 concurrent 64k-token burst scenario.{' '}
                <strong>Option A</strong> (60 RPM + post-stream counting) admits all 40 requests (2.56M tokens—25&times;
                over quota!) during the 30-second stream window before counters increment, crashing GPU KV-cache.{' '}
                <strong>Option B</strong> (hard-rejecting <code>max_tokens &gt; 500</code>) breaks legitimate long-form
                generation even when TPM budget is available.
              </p>
              <p>
                <strong>Option C</strong> (10-second per-pod local TPM caching) repeats the stale-quota race across{' '}
                <code>N</code> pods, multiplying overshoot by pod count. <strong>Option D</strong> is exact: validate the
                context window upfront, debit <code>T_in + T_max_out</code> atomically via Redis Lua pre-flight, and
                refund unused completion tokens via <code>INCRBY</code> when the SSE stream completes early. Next in Topic
                7.2, we connect this L7 Gateway enforcement directly to{' '}
                <strong>idempotent usage metering pipelines, double-entry prepaid credit ledgers, stale-quota race containment, and our interactive MultiTenantGatewayMeteringLab</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
