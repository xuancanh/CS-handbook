import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

const BOLA_MASS_ASSIGN_CODE = `# 1. VULNERABLE HANDLER (BOLA + Mass Assignment)
@app.patch("/api/v1/invoices/{invoice_id}")
def patch_invoice(invoice_id: int, body: dict, user=Depends(require_auth)):
    # Checks AuthN (valid JWT), NOT object ownership (AuthZ)!
    inv = db.get(Invoice, invoice_id)
    # Binds raw JSON body directly: attacker sends {"discount_pct": 100, "status": "paid"}
    inv.update(**body)
    return inv

# 2. HARDENED HANDLER (Principal-Bound Query + Strict Pydantic Allowlist)
class PatchInvoiceDTO(BaseModel):
    model_config = ConfigDict(extra="forbid")  # Rejects unknown / __proto__ keys (422/400)
    memo: str = Field(max_length=240)

@app.patch("/api/v1/invoices/{invoice_id}")
def patch_invoice_safe(invoice_id: int, dto: PatchInvoiceDTO, user=Depends(require_auth)):
    updated = db.execute(
        update(Invoice).where(Invoice.id == invoice_id, Invoice.tenant_id == user.tid, Invoice.owner_id == user.sub).values(memo=dto.memo)
    )
    if updated.rowcount == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}`;

function ApiTrustBoundarySvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Browser Same-Origin Policy boundary versus Direct API, Webhook, and Mobile trust boundaries where object authorization, parser typing, and concurrency state machines become the sole defense"
    >
      <defs>
        <marker id="api-tb-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="api-tb-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="api-tb-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="144" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        A. Browser Model (Ch 6) vs. Direct API Boundary: Same-Origin Policy (SOP) Does Not Exist Here
      </text>

      <rect x="24" y="46" width="210" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="129" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Direct API Caller
      </text>
      <text x="129" y="86" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        curl / SDK / Webhook / Mobile
      </text>
      <text x="129" y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        No CORS preflight, no Origin trust,
      </text>
      <text x="129" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        forges arbitrary JSON, headers &amp; IDs
      </text>

      <line x1="234" y1="91" x2="274" y2="91" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#api-tb-warn)" />

      <rect x="278" y="46" width="262" height="90" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="409" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        API Trust Boundary (3 Gates)
      </text>
      <text x="409" y="86" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Schema Parser  2. Object AuthZ
      </text>
      <text x="409" y="104" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Atomic State Machine
      </text>
      <text x="409" y="120" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Valid JWT only proves identity (AuthN)
      </text>

      <line x1="540" y1="91" x2="580" y2="91" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#api-tb-ok)" />

      <rect x="584" y="46" width="232" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="700" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Protected Domain State
      </text>
      <text x="700" y="86" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        SQL Rows · Balances · Secrets
      </text>
      <text x="700" y="104" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Invariant must hold even under
      </text>
      <text x="700" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        concurrent bursts &amp; bad payloads
      </text>

      <rect x="10" y="168" width="820" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="190" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        B. Three Classic API Boundary Collapses Beyond Browser Isolation
      </text>

      <rect x="24" y="206" width="250" height="102" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="149" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Authorization Gap (BOLA/BFLA)
      </text>
      <text x="149" y="246" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        GET /invoices/1042 (other tenant)
      </text>
      <text x="149" y="264" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Middleware checks JWT signature,
      </text>
      <text x="149" y="281" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        forgets owner/function predicate.
      </text>

      <rect x="294" y="206" width="252" height="102" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="420" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Parser / Gadget Collapse
      </text>
      <text x="420" y="246" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        pickle / __proto__ / SSTI / Zip
      </text>
      <text x="420" y="264" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Untyped hydration executes code or
      </text>
      <text x="420" y="281" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        mutates prototype before app logic.
      </text>

      <rect x="566" y="206" width="250" height="102" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="691" y="227" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. Concurrent State-Machine Race
      </text>
      <text x="691" y="246" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        if (bal &gt;= 100) bal -= 100
      </text>
      <text x="691" y="264" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        20 HTTP/2 frames in 1 TCP packet
      </text>
      <text x="691" y="281" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        trigger TOCTOU double-spend.
      </text>
    </svg>
  );
}

export const apiAuthorizationAndTaintTheoryTopic: Topic = {
  id: 'api-authorization-and-taint-theory',
  number: '7.1',
  title: 'API Trust Boundaries, Taint Lattices & OWASP API Flaws',
  summary:
    'Move beyond browser Same-Origin Policy into backend API trust boundaries, formalize source-to-sink taint-flow lattices, and defeat OWASP API Top 10 authorization and GraphQL amplification flaws.',
  status: 'ready',
  sections: [
    {
      id: 'api-boundaries-taint-and-owasp-authz',
      number: '7.1.1',
      title: 'Trust Boundaries, Taint-Flow Lattices & OWASP API Authorization',
      depth: 'concept',
      summary:
        'Model untrusted API inputs via Denning taint lattices, enforce object- and function-level authorization (BOLA/BFLA), lock DTO schemas against Mass Assignment, and cap GraphQL query cost.',
      prerequisites: ['6.3', 'sec-03-access-control', 'sec-11-formal-models-mac-ifc'],
      terms: [
        'Taint-Flow Lattice',
        'Broken Object Level Authorization (BOLA / IDOR)',
        'Broken Function Level Authorization (BFLA)',
        'Mass Assignment',
        'GraphQL Query-Depth & Alias Amplification',
      ],
      slides: [
        {
          id: 'api-trust-boundaries-beyond-sop',
          title: 'Beyond Browser SOP: API Parser & State-Machine Trust Boundaries',
          subtitle: 'REST, GraphQL, gRPC, and Webhook endpoints face raw clients that ignore CORS and browser isolation',
          tag: '7.1 · Concept · API Boundaries',
          fragments: 1,
          takeaway:
            'Browser Same-Origin Policy (SOP) protects browser sessions from cross-site scripts; API servers face direct callers, shifting the entire trust boundary onto parser schemas, object AuthZ, and atomic state transitions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <ApiTrustBoundarySvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="First-Principles Intuition: AuthN != AuthZ != Valid State">
                  Consider three tiny worked failures on a billing API: (1) Alice logs in with a valid token and requests <code>GET /invoices/1042</code> belonging to Bob (<strong>Authentication</strong> passed, <strong>Object Authorization</strong> failed); (2) Alice sends <code>{`{"role":"admin"}`}</code> to <code>PATCH /me</code> (parser blindly binds fields); (3) Alice fires two concurrent <code>POST /withdraw</code> calls on a $100 balance and both pass <code>if balance &gt;= 100</code> before either commits.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Chapter 6 defenses like CORS headers and <code>SameSite</code> cookies do nothing when an attacker holds an API key, mobile OAuth token, or webhook endpoint URL and sends requests directly from Python or <code>curl</code>. At the API boundary, every request header, path parameter, JSON key, and uploaded archive is adversarial until parsed into a strict type, authorized against the specific target object, and serialized through atomic state transitions.
              </p>
            </div>
          ),
          references: [
            {
              label: 'OWASP API Security Top 10 (2023 Edition)',
              venue: 'OWASP Foundation',
              year: 2023,
            },
          ],
        },
        {
          id: 'taint-flow-lattice-model',
          title: 'Formal Taint-Flow Lattice Models & Typed ASTs vs. Dynamic Instantiation',
          subtitle: 'Modeling Sources, Propagators, Sanitizers, and Sinks via Denning’s Information-Flow Lattice (1976)',
          tag: '7.1 · Foundations · Taint Lattice',
          fragments: 1,
          takeaway:
            'Security taint forms a two-point join-semilattice (Untainted ⊑ Tainted); any expression combining tainted and untainted operands stays Tainted until an explicit type-safe sanitizer lowers it for a specific sink.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Source-to-Sink Taint-Flow Lattice & Typed AST Invariant"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Two-Point Security Lattice',
                      tex: 'L = \\{\\bot\\text{ (Untainted)},\\; \\top\\text{ (Tainted)}\\},\\quad \\bot \\sqsubseteq \\top,\\quad t_1 \\sqcup t_2 = \\top \\iff t_1 = \\top \\lor t_2 = \\top',
                      note: 'Every runtime value carries a security label. Joining any untrusted byte with a trusted template or path keeps the result Tainted (⊤).',
                    },
                    {
                      label: '2. Sources (S), Propagators (P), and Sanitizers (Z)',
                      tex: 'x \\in S \\implies \\ell(x)=\\top;\\quad y = f(x_1, x_2) \\implies \\ell(y)=\\ell(x_1)\\sqcup\\ell(x_2);\\quad z = \\text{Sanitize}_K(y) \\implies \\ell_K(z)=\\bot',
                      note: 'Sources (HTTP params, JSON bodies, archive entry names) introduce ⊤. A sanitizer lowers ⊤ → ⊥ ONLY for sink class K (e.g., realpath prefix check for FS sinks, never for SQL).',
                    },
                    {
                      label: '3. Sink Safety Non-Interference Condition',
                      tex: '\\forall k \\in \\text{Sinks}_K:\\; \\text{exec}_K(v) \\text{ safe} \\iff \\ell_K(v) = \\bot',
                      note: 'Dangerous sinks (pickle.loads, ObjectInputStream, Jinja template source, fs.writeFile) must never receive a value with ℓ_K(v) = ⊤.',
                    },
                    {
                      label: '4. Typed AST / DTO vs. Untyped Object Hydration',
                      tex: '\\text{Parse}_{\\text{AST}}(\\text{bytes},\\, \\tau_{\\text{static}}) \\to \\text{Passive Data} \\quad\\text{vs.}\\quad \\text{Hydrate}(\\text{bytes},\\, \\text{tag}) \\to \\text{Gadget}(\\top)',
                      note: 'Static Data Transfer Objects (DTOs) fix allowed constructors and fields at compile/schema time; untyped deserializers let the wire payload pick arbitrary classes.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Why Typed Schemas Beat Runtime Escaping">
                  Dorothy Denning (<em>Communications of the ACM</em>, 1976) formalized lattice-based information flow to prove non-interference statically. In modern APIs, parsing directly into a closed typed struct (Rust <code>serde</code> with <code>#[serde(deny_unknown_fields)]</code>, TypeScript <code>zod.strict()</code>, or Python <code>pydantic</code> <code>extra=&quot;forbid&quot;</code>) replaces fragile string sanitization with a compile-time/schema-time type boundary—requiring <MathFormula tex="\ell_K(v)=\bot" /> by construction.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the crucial nuance in step 2: sanitization is <em>sink-specific</em>. URL-encoding a string does not make it safe for a filesystem path; escaping HTML quotes does not make a string safe inside an unquoted SQL identifier or Jinja2 template source. That is why modern static taint engines (Semgrep, CodeQL) track distinct taint kinds or require sink-matched barriers.
              </p>
            </div>
          ),
          references: [
            {
              label: 'A Lattice Model of Secure Information Flow',
              authors: 'D. E. Denning',
              venue: 'Communications of the ACM',
              year: 1976,
            },
          ],
        },
        {
          id: 'owasp-bola-bfla-mass-assignment',
          title: 'OWASP API Flaws: BOLA / IDOR, BFLA & Mass Assignment',
          subtitle: 'Why valid JWT authentication never substitutes for object-scoped predicates and strict DTO allowlists',
          tag: '7.1 · Mechanism · OWASP API1/3/5',
          fragments: 1,
          takeaway:
            'Always bind database queries to the authenticated principal (BOLA defense), enforce per-route capability/role checks (BFLA defense), and map request bodies through closed allowlisted schemas (Mass Assignment defense).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Eliminating BOLA (API1) & Mass Assignment (API3) in an API Handler"
                  filename="invoices_controller.py"
                  language="python"
                  code={BOLA_MASS_ASSIGN_CODE}
                  steps={[
                    {
                      title: 'AuthN Middleware Does Not Check Object Ownership (BOLA)',
                      lines: [1, 2, 3, 4, 5],
                      tag: 'BOLA / IDOR',
                      explanation:
                        'Broken Object Level Authorization (BOLA, formerly Insecure Direct Object Reference / IDOR) occurs when an authenticated caller swaps invoice_id to another tenant’s invoice and the query fetches by primary key alone.',
                    },
                    {
                      title: 'Mass Assignment via Unfiltered ORM Binding',
                      lines: [6, 7, 8],
                      tag: 'API3 BUG',
                      explanation:
                        'Unpacking raw JSON body (**body) into inv.update() lets callers inject internal columns such as role, is_admin, status, or discount_pct=100.',
                    },
                    {
                      title: 'Closed DTO Allowlist + Principal-Bound SQL Predicate',
                      lines: [11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22],
                      tag: 'SAFE BOUNDARY',
                      explanation:
                        'ConfigDict(extra="forbid") rejects unknown keys at parse time, while the SQL WHERE clause binds tenant_id and owner_id directly from the verified JWT—returning 404/403 on cross-tenant IDs.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="BFLA (API5) & Random UUIDs Are Not Authorization">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li>
                      <strong>Broken Function Level Authorization (BFLA):</strong> Hiding <code>POST /api/admin/export_users</code> from the React UI while forgetting server-side admin role enforcement lets any logged-in user invoke admin functions directly.
                    </li>
                    <li>
                      <strong>UUIDs Do Not Fix BOLA:</strong> Switching integer IDs (<code>1042</code>) to UUIDv4 reduces enumeration, but leaked URLs in logs, Referer headers, or shared links still grant full cross-tenant access unless server-side AuthZ (Ch 3 ReBAC/RBAC) checks every request.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                BOLA (API1:2023) consistently ranks #1 on the OWASP API Security Top 10 because static linters rarely understand domain ownership semantics automatically—an ORM call <code>Invoice.findByPk(id)</code> looks syntactically valid! Enforce tenant/owner scoping at the repository/ORM layer (e.g., PostgreSQL Row-Level Security or typed query wrappers requiring a <code>PrincipalContext</code>) rather than relying on every route handler remembering an <code>if</code> check.
              </p>
            </div>
          ),
        },
        {
          id: 'graphql-depth-and-alias-amplification',
          title: 'GraphQL Query-Depth, Alias Batching & Cost Amplification (API4)',
          subtitle: 'When one HTTP POST request fans out into 10,000 backend resolver invocations',
          tag: '7.1 · Trade-Offs · GraphQL DoS',
          fragments: 1,
          takeaway:
            'IP rate limiting per HTTP request fails against GraphQL alias batching and cyclic depth; defend with query-cost budgets, depth caps, and Persisted Queries (allowlisted operation hashes).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Backend DB/Auth Operations Triggered by 1 Single HTTP POST (Log Scale)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Standard REST GET /api/v1/user (1 op)',
                      sublabel: 'Single HTTP request maps 1:1 to handler query',
                      value: 1,
                      displayValue: '1 DB/Auth op per HTTP req',
                      tone: 'ok',
                    },
                    {
                      label: 'GraphQL Alias Batching (500x login aliases in 1 POST)',
                      sublabel: 'a0: login(...) a1: login(...) ... bypasses per-IP HTTP rate limit!',
                      value: 500,
                      displayValue: '500 ops in 1 HTTP req',
                      tone: 'warn',
                    },
                    {
                      label: 'Cyclic Nesting Depth=6 (friends -> posts -> comments, fanout 10)',
                      sublabel: 'Unbounded AST recursion without DataLoader / cost cap',
                      value: 100000,
                      displayValue: '10^5+ resolver calls (OOM / CPU exhaustion)',
                      tone: 'danger',
                    },
                    {
                      label: 'Persisted Queries + Cost Cap (Allowlisted AST hashes)',
                      sublabel: 'Rejects arbitrary client ASTs; bounds cost <= 100 units',
                      value: 10,
                      displayValue: '<= 100 cost units (bounded)',
                      tone: 'teal',
                    },
                  ]}
                  footnote="Per-request API gateway rate limits count HTTP requests, not GraphQL AST resolver fan-out."
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Production GraphQL Hardening Stack">
                  Disable schema introspection in public production if unauthenticated, cap maximum AST depth (e.g., <code>depth &le; 7</code>) and static <strong>Query Complexity Cost</strong> (assigning weight multipliers to list connections like <code>first: 100</code>), disable/limit operation batching arrays, and ideally ship <strong>Persisted Operations</strong> (clients send a SHA-256 operation ID registered at build time, rejecting arbitrary runtime GraphQL strings).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A notorious real-world GraphQL flaw is <strong>2FA/OTP Brute Force via Aliasing</strong>: if an API limits <code>POST /graphql</code> to 10 requests/minute per IP, an attacker sends a single HTTP request containing 500 GraphQL aliases (<code>m0: verifyOtp(code:&quot;0000&quot;) ... m499: verifyOtp(code:&quot;0499&quot;)</code>). The API gateway counts 1 request, while the resolver checks 500 OTPs! Always enforce rate limits inside the domain resolver (or ban multi-mutation aliases) and cap query complexity before execution.
              </p>
            </div>
          ),
        },
        {
          id: 'check-sec-6-1',
          title: 'Retrieval Check · API Trust Boundaries & Taint Lattices',
          subtitle: 'Diagnose why JWT validation and HTTP rate limits fail against BOLA and GraphQL batching',
          tag: 'Check · Section 7.1',
          takeaway:
            'Authentication proves caller identity, not object ownership; HTTP request counts do not bound GraphQL AST resolver fan-out.',
          visual: (
            <CheckQuestion
              scenario="An API gateway validates the caller's EdDSA JWT signature, applies a 20 req/min per-IP rate limit, and forwards GraphQL mutations to a Node backend where updateProfile(id, input) spreads input into an ORM model."
              prompt="Which pair of vulnerabilities remains exploitable despite valid JWT signatures and gateway IP rate limiting?"
              options={[
                {
                  id: 'a',
                  label: 'Same-Origin Policy bypass and TLS downgrade attacks against the browser cache.',
                },
                {
                  id: 'b',
                  label: 'BOLA/Mass Assignment via unscoped ORM updates plus GraphQL alias-batched brute force.',
                },
                {
                  id: 'c',
                  label: 'DNS rebinding against link-local IP addresses inside browser preflight requests.',
                },
                {
                  id: 'd',
                  label: 'Stack buffer overflow inside JSON Web Token header Base64URL decoding.',
                },
              ]}
              correctId="b"
              explanation="Validating a JWT proves Authentication (AuthN), not that the caller owns the target id (BOLA) or that extra fields in input like role:'admin' are permitted (Mass Assignment). Likewise, an attacker can pack hundreds of aliased mutations into a single HTTP POST, bypassing a 20 req/min HTTP-level rate limit."
            />
          ),
          notes: (
            <div>
              <p>
                Options A and C conflate browser SOP/SSRF models with direct API flaws, and Option D is unrelated to managed-runtime GraphQL/ORM binding.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
