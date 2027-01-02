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

function MobileOrderOnRampSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Everyday mobile-app order API showing Alice's phone sending POST /orders and GET /orders/42 across a trust boundary with no browser Same-Origin Policy into the Order API Server and Orders Database"
    >
      <defs>
        <marker id="mo-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mo-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="270" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Everyday Example: Mobile Coffee App Talking to an Order API (No Browser, No SOP)
      </text>

      {/* Mobile app / raw client */}
      <rect x="26" y="54" width="188" height="86" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="120" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Mobile App (or curl)
      </text>
      <text x="120" y="95" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        POST /orders {"{\"item\":\"latte\"}"}
      </text>
      <text x="120" y="112" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        GET /orders/42
      </text>
      <text x="120" y="129" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Can edit any URL, header, or JSON
      </text>

      {/* Trust Boundary */}
      <line x1="252" y1="42" x2="252" y2="152" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="190" y="40" width="124" height="17" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="252" y="52" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NO BROWSER SOP
      </text>

      <line x1="214" y1="97" x2="290" y2="97" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mo-arr-acc)" />
      <text x="252" y="88" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        HTTPS + JSON
      </text>

      {/* API server */}
      <rect x="294" y="54" width="234" height="86" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="411" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Order API Server
      </text>
      <text x="411" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Parse JSON  2. Check Owner
      </text>
      <text x="411" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Update Balance Safely
      </text>
      <text x="411" y="131" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Server is the ONLY line of defense
      </text>

      <line x1="528" y1="97" x2="578" y2="97" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mo-arr-ok)" />
      <text x="553" y="88" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        SQL
      </text>

      {/* Database */}
      <rect x="582" y="54" width="232" height="86" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="698" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Orders Database
      </text>
      <text x="698" y="96" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        #42 Alice: $50 (paid)
      </text>
      <text x="698" y="113" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        #43 Bob: $900 (private)
      </text>
      <text x="698" y="130" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Wallet: Alice = $100
      </text>

      {/* Three failure buckets */}
      <rect x="26" y="160" width="250" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="40" y="180" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Wrong Record or Action
      </text>
      <text x="40" y="198" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        GET /orders/43  |  DELETE /admin/...
      </text>
      <text x="40" y="216" fontSize="8.9" fill="var(--text-secondary)">
        BOLA, BFLA, Mass Assignment
      </text>

      <rect x="295" y="160" width="250" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="309" y="180" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Poisoned Input Data
      </text>
      <text x="309" y="198" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        pickle  |  {"{{7*7}}"}  |  ../../cron
      </text>
      <text x="309" y="216" fontSize="8.9" fill="var(--text-secondary)">
        Deserialization, SSTI, Zip Slip
      </text>

      <rect x="564" y="160" width="250" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="578" y="180" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. Simultaneous Requests
      </text>
      <text x="578" y="198" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2x withdraw $100 at same instant
      </text>
      <text x="578" y="216" fontSize="8.9" fill="var(--text-secondary)">
        TOCTOU double-spend races
      </text>

      {/* Bottom takeaway */}
      <rect x="26" y="242" width="788" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="259" textAnchor="middle" fontSize="9.7" fontWeight="650" fill="var(--ok)">
        Takeaway: Because phones and scripts ignore browser rules, the API server must validate shape, ownership, and timing itself.
      </text>
    </svg>
  );
}

const ONRAMP_GLOSSARY: Array<{ term: string; plain: string; example: string; span?: boolean }> = [
  {
    term: 'REST / JSON API',
    plain: 'An HTTPS address that trades structured text data directly with mobile apps, scripts, or partner servers—no HTML web page or browser needed.',
    example: 'POST /orders with {"item":"latte","qty":1}',
  },
  {
    term: 'BOLA / IDOR (Broken Object Level Authorization)',
    plain: 'The server confirms who you are (logged in as Alice) but forgets to check whether you own the specific record you asked for.',
    example: 'Alice changes GET /orders/42 to GET /orders/43 and reads Bob’s order.',
  },
  {
    term: 'BFLA (Broken Function Level Authorization)',
    plain: 'The server forgets to verify whether your account role is allowed to call an admin-only action or route.',
    example: 'Regular shopper Alice calls DELETE /admin/users/7 directly.',
  },
  {
    term: 'Mass Assignment',
    plain: 'The server blindly copies every field from incoming JSON into a database record instead of only allowlisted fields.',
    example: 'Alice sends {"bio":"hi","role":"admin"} to PATCH /me.',
  },
  {
    term: 'Taint Analysis (Source → Sanitizer → Sink)',
    plain: 'A way to trace untrusted input (Source) through code to make sure it passes a safety check (Sanitizer) before hitting a risky operation (Sink).',
    example: 'URL param (Source) → realpath check (Sanitizer) → open() (Sink).',
  },
  {
    term: 'Deserialization',
    plain: 'Converting raw bytes or text back into a live object in memory. Unsafe formats let attackers slip code inside the bytes.',
    example: 'Python pickle.loads(untrusted_bytes) runs commands during loading.',
  },
  {
    term: 'SSTI (Server-Side Template Injection)',
    plain: 'Gluing user text into a template blueprint before rendering it, so the server mistakenly executes expressions inside the text.',
    example: 'Passing {{7*7}} as a name prints "Hello 49" instead of literal text.',
  },
  {
    term: 'Zip Slip',
    plain: 'Uploading a ZIP or TAR file containing ../ path-escape filenames so extracting it overwrites files outside the upload folder.',
    example: 'Archive entry ../../etc/cron.d/pwn escapes /app/uploads.',
  },
  {
    term: 'TOCTOU (Time-of-Check to Time-of-Use)',
    plain: 'A timing bug where two requests both pass a safety check before either updates the database, letting them spend the same money or coupon twice.',
    example: 'Two requests both see balance=$100, then both withdraw $100.',
    span: true,
  },
];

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
        A. Browser Model (SOP) vs. Direct API Boundary: Same-Origin Policy Does Not Exist Here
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
        GET /orders/43 (other tenant)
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
          id: 'api-sec-onramp-mobile-order',
          title: 'Start Here: A Mobile-App Order API & Nine Core Terms',
          subtitle: 'Before formulas or exploits, trace POST /orders and GET /orders/42 with no browser guardrails',
          tag: '7.1 · Concept · Zero-Jargon On-Ramp',
          fragments: 1,
          takeaway:
            'Unlike web pages inside a browser, mobile apps and scripts talk straight to APIs—so every chapter defense protects three things: who owns a record, what input bytes can do, and how simultaneous requests update state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <MobileOrderOnRampSvg />
              </Fragment>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.5rem',
                  }}
                >
                  {ONRAMP_GLOSSARY.map((item) => (
                    <div
                      key={item.term}
                      className="panel-box"
                      style={{
                        minWidth: 0,
                        padding: '0.5rem 0.65rem',
                        gridColumn: item.span ? '1 / -1' : undefined,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.2rem',
                      }}
                    >
                      <strong style={{ fontSize: '0.79rem', color: 'var(--accent)' }}>{item.term}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text)', lineHeight: 1.35 }}>
                        {item.plain}
                      </span>
                      <code
                        className="mono"
                        style={{ fontSize: '0.7rem', color: 'var(--text-muted)', wordBreak: 'break-word' }}
                      >
                        {item.example}
                      </code>
                    </div>
                  ))}
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Start with the diagram at the top of this slide before worrying about any acronyms. Imagine Alice taps &ldquo;Buy Latte&rdquo; in a coffee shop&apos;s mobile app. Behind the scenes, the app sends an HTTPS request—such as <code>POST /orders</code> with a small block of JSON text, or <code>GET /orders/42</code> to view her receipt—across a dashed <strong>trust boundary</strong> directly to the company&apos;s Order API server.
              </p>
              <p>
                Inside a regular web browser, built-in safety rules like the <strong>Same-Origin Policy (SOP)</strong> stop a random website from reading Alice&apos;s bank tab. A mobile app, Python script, or command-line tool like <code>curl</code> has <strong>no browser SOP</strong> enforcing those rules. An attacker can send any URL, any header, any JSON field, or twenty copies of the same request in the same millisecond. That is why the API server on the right side of the dashed line must defend itself across three buckets: (1) checking who owns each record and action, (2) treating every incoming byte as potentially poisoned data, and (3) updating shared database balances safely under simultaneous requests.
              </p>
              <p>
                Now reveal the second step to read the nine plain-English definitions. Notice how every single term in this chapter maps cleanly onto one of those three buckets: <strong>BOLA/IDOR</strong>, <strong>BFLA</strong>, and <strong>Mass Assignment</strong> belong to Bucket 1 (authorization); <strong>Taint Analysis</strong>, <strong>Deserialization</strong>, <strong>SSTI</strong>, and <strong>Zip Slip</strong> belong to Bucket 2 (input handling); and <strong>TOCTOU</strong> belongs to Bucket 3 (timing and concurrency). Keep this mobile coffee app picture in mind—we will revisit it as we add formal models, real exploit traces, and database fixes.
              </p>
            </div>
          ),
        },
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
                  Consider three tiny worked failures on an order API: (1) Alice logs in with a valid token and requests <code>GET /orders/43</code> belonging to Bob (<strong>Authentication</strong> passed, <strong>Object Authorization</strong> failed); (2) Alice sends <code>{`{"role":"admin"}`}</code> to <code>PATCH /me</code> (parser blindly binds fields); (3) Alice fires two concurrent <code>POST /withdraw</code> calls on a $100 balance and both pass <code>if balance &gt;= 100</code> before either commits. Note that browser defenses—<strong>SOP</strong> (blocking cross-site JavaScript reads), <strong>CORS</strong> (browser-enforced cross-origin header checks), and <code>SameSite</code> cookies (limiting automatic cookie sends)—are completely absent for non-browser clients.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk across Panel A from left to right. In a classic browser app, the browser itself enforces helpful guardrails: the <strong>Same-Origin Policy (SOP)</strong> stops evil.com JavaScript from reading responses from your bank, <strong>CORS</strong> (Cross-Origin Resource Sharing) asks the browser to honor server opt-in headers, and <code>SameSite</code> cookies stop other sites from riding along on your login cookie. An API server serving mobile apps, partner webhooks, gRPC services, or <code>curl</code> scripts gets none of that help—direct clients simply ignore CORS preflight checks and forge any headers, JSON keys, or record IDs they want.
              </p>
              <p>
                Therefore, everything inside the blue center box—the <strong>API Trust Boundary</strong>—must hold on its own through three sequential gates: (1) a strict <strong>Schema Parser</strong> that rejects unexpected shapes and types, (2) <strong>Object Authorization (AuthZ)</strong> that checks whether the verified caller actually owns the target record, and (3) an <strong>Atomic State Machine</strong> in the database so concurrent bursts cannot break invariants like &ldquo;balance stays non-negative.&rdquo; Note the bottom line inside the blue box: a valid <strong>JWT</strong> (JSON Web Token—a signed digital login badge) only proves <em>Authentication (AuthN)</em>, meaning &ldquo;this caller really is Alice.&rdquo; It says nothing about whether Alice owns order #43.
              </p>
              <p>
                Reveal Panel B to see how ignoring any one of those three gates collapses the boundary: skipping Gate 2 causes BOLA/BFLA (reading Bob&apos;s order #43), skipping Gate 1 causes parser/gadget collapses (such as unsafe <code>pickle</code> loading or prototype pollution), and skipping Gate 3 causes concurrent TOCTOU double-spends when twenty HTTP/2 requests arrive together in a single TCP packet.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.55rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.2rem' }}>
                        Concrete Unsafe Flow (Untainted ⊑ Tainted)
                      </div>
                      <code className="mono" style={{ fontSize: '0.72rem', display: 'block', lineHeight: 1.45, color: 'var(--text)' }}>
                        Source (⊤): name = req.args[&quot;name&quot;]  // &quot;{`{{7*7}}`}&quot;<br />
                        Propagate: msg = &quot;Hi &quot; + name      // ⊥ ⊔ ⊤ = ⊤<br />
                        Unsafe Sink: render_template_string(msg) → 49!
                      </code>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.2rem' }}>
                        Sink-Matched Sanitizer / Typed Boundary (⊤ → ⊥)
                      </div>
                      <code className="mono" style={{ fontSize: '0.72rem', display: 'block', lineHeight: 1.45, color: 'var(--text)' }}>
                        Template AST fixed: render_template(&quot;hi.html&quot;, name=name)<br />
                        FS Sink: realpath + commonpath(base, target) == base<br />
                        JSON Sink: StrictDTO.model_validate_json(body) → ⊥
                      </code>
                    </div>
                  </div>
                  <Derivation
                    title="Source-to-Sink Taint-Flow Lattice & Typed AST Invariant"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: '1. Two-Point Security Lattice',
                        tex: 'L = \\{\\bot\\text{ (Untainted)},\\; \\top\\text{ (Tainted)}\\},\\quad \\bot \\sqsubseteq \\top,\\quad t_1 \\sqcup t_2 = \\top \\iff t_1 = \\top \\lor t_2 = \\top',
                        note: 'Read ⊑ as "is at most as tainted as" and ⊔ as "combine two labels." Joining any untrusted byte (⊤) with a trusted literal (⊥) keeps the result Tainted (⊤).',
                      },
                      {
                        label: '2. Sources (S), Propagators (P), and Sanitizers (Z)',
                        tex: 'x \\in S \\implies \\ell(x)=\\top;\\quad y = f(x_1, x_2) \\implies \\ell(y)=\\ell(x_1)\\sqcup\\ell(x_2);\\quad z = \\text{Sanitize}_K(y) \\implies \\ell_K(z)=\\bot',
                        note: 'Sources (HTTP params, JSON bodies, archive entry names) introduce ⊤. A sanitizer lowers ⊤ → ⊥ ONLY for sink class K (e.g., realpath prefix check for filesystem sinks, never for SQL).',
                      },
                      {
                        label: '3. Sink Safety Non-Interference Condition',
                        tex: '\\forall k \\in \\text{Sinks}_K:\\; \\text{exec}_K(v) \\text{ safe} \\iff \\ell_K(v) = \\bot',
                        note: 'Read ∀ as "for every." Dangerous sinks (pickle.loads, ObjectInputStream, Jinja template source, fs.writeFile) must never receive a tainted value with ℓ_K(v) = ⊤.',
                      },
                      {
                        label: '4. Typed AST / DTO vs. Untyped Object Hydration',
                        tex: '\\text{Parse}_{\\text{AST}}(\\text{bytes},\\, \\tau_{\\text{static}}) \\to \\text{Passive Data} \\quad\\text{vs.}\\quad \\text{Hydrate}(\\text{bytes},\\, \\text{tag}) \\to \\text{Gadget}(\\top)',
                        note: 'An AST (Abstract Syntax Tree) or DTO (Data Transfer Object) fixes allowed types and fields up front; untyped deserializers let wire bytes pick arbitrary executable classes.',
                      },
                    ]}
                  />
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Why Typed Schemas Beat Runtime Escaping">
                  Dorothy Denning (<em>Communications of the ACM</em>, 1976) formalized lattice-based information flow to prove <strong>non-interference</strong>—meaning untrusted inputs cannot steer privileged code or control paths. In modern APIs, parsing directly into a closed typed struct (Rust <code>serde</code> with <code>#[serde(deny_unknown_fields)]</code>, TypeScript <code>zod.strict()</code>, or Python <code>pydantic</code> <code>extra=&quot;forbid&quot;</code>) replaces fragile string escaping with a schema-time type boundary—ensuring <MathFormula tex="\ell_K(v)=\bot" /> by construction.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Start with the two tiny worked-trace boxes at the top before opening the math steps. On the left, a single untrusted query parameter <code>name</code> enters from the network with label <strong>⊤ (Tainted)</strong>. Concatenating it with the harmless literal <code>&quot;Hi &quot;</code> (<strong>⊥, Untainted</strong>) does <em>not</em> dilute the danger—the combined string <code>msg</code> stays Tainted (⊤). Passing that tainted string into <code>render_template_string(msg)</code> hands an attacker control of the template code itself. On the right, notice that each dangerous sink needs its <em>own</em> matched defense: keeping a static template file, checking canonical file paths for disk writes, or parsing JSON into a closed typed schema.
              </p>
              <p>
                Now step through the formal <strong>Derivation</strong> one line at a time. Step 1 defines the simplest possible taint lattice with two values: ⊥ (Untainted/trusted) and ⊤ (Tainted/untrusted). The rule <code>t₁ ⊔ t₂ = ⊤</code> simply says &ldquo;mixing clean data with dirty data produces dirty data.&rdquo; Step 2 names the three places taint changes in a program: <strong>Sources</strong> create ⊤, <strong>Propagators</strong> like string concatenation preserve ⊤, and <strong>Sanitizers</strong> lower ⊤ back to ⊥—but only for one specific sink class <em>K</em>. Escaping HTML quotes will not protect a filesystem path, and checking a filepath will not protect a SQL query.
              </p>
              <p>
                Step 3 states the golden invariant: for every dangerous sink of class <em>K</em>, the input must have label ⊥ for that class before executing. Step 4 explains why modern engineers prefer typed <strong>ASTs</strong> (Abstract Syntax Trees—parsed code/data structures with fixed shapes) and closed <strong>DTOs</strong> (Data Transfer Objects—plain structs with explicitly listed fields) over dynamic object hydration: when the wire payload cannot choose which class gets constructed, an entire category of exploits disappears by construction.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.77rem', color: 'var(--danger)' }}>
                        BOLA / IDOR (API1) · Wrong Record
                      </strong>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        Alice (<code>user_id=42</code>) calls <code className="mono">GET /orders/43</code>. Server verifies JWT but skips <code>WHERE owner_id = 42</code> → leaks Bob&apos;s $900 order!
                      </div>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.77rem', color: 'var(--warn)' }}>
                        BFLA (API5) · Wrong Action
                      </strong>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        Regular user Alice (<code>role=&quot;user&quot;</code>) calls <code className="mono">DELETE /admin/users/7</code>. Button was hidden in the UI, but server forgot the admin check!
                      </div>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', gridColumn: '1 / -1' }}>
                      <strong style={{ fontSize: '0.77rem', color: 'var(--purple)' }}>
                        Mass Assignment (API3) · Sneaky Extra Field
                      </strong>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        Alice calls <code className="mono">PATCH /me</code> with <code className="mono">{`{"bio":"hi","role":"admin"}`}</code>. The ORM (Object-Relational Mapper that copies JSON keys to database columns) writes <code>role=&quot;admin&quot;</code> straight into the row.
                      </div>
                    </div>
                  </div>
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
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="UI Hiding & Random UUIDs Are Not Authorization">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li>
                      <strong>Never rely on the UI for BFLA:</strong> Hiding <code>DELETE /admin/users/7</code> from the React UI while forgetting a server-side role check (<strong>RBAC</strong> — Role-Based Access Control) lets any logged-in user call that endpoint with <code>curl</code>.
                    </li>
                    <li>
                      <strong>UUIDs do not fix BOLA:</strong> Switching integer IDs (<code>42</code>, <code>43</code>) to long random UUIDs makes guessing harder, but any leaked URL in logs, shared links, or Referer headers still grants full access unless the server enforces ownership (<strong>ReBAC</strong> — Relationship-Based Access Control, e.g., &ldquo;Alice owns order #42&rdquo;) on every request.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read the three concrete attack cards at the top first—they are the exact trio of authorization bugs that dominate the OWASP API Security Top 10. In <strong>BOLA</strong> (sometimes called IDOR), Alice uses her own valid login token to ask for <code>GET /orders/43</code>, which belongs to Bob. In <strong>BFLA</strong>, Alice stays inside her own role but calls an admin-only endpoint like <code>DELETE /admin/users/7</code> that the frontend hid from her menu. In <strong>Mass Assignment</strong>, Alice edits a harmless profile or invoice endpoint and slips an extra JSON property like <code>{`{"role":"admin"}`}</code> or <code>{`{"discount_pct":100}`}</code> into the request body.
              </p>
              <p>
                Now step through the Python code walkthrough. Notice line 3: <code>user=Depends(require_auth)</code> verifies Alice&apos;s JWT signature, which feels safe to a hurried reviewer—yet line 5 runs <code>db.get(Invoice, invoice_id)</code> with no check on who owns that invoice! Then line 7 runs <code>inv.update(**body)</code>, blindly unpacking every JSON key straight into the <strong>ORM</strong> (Object-Relational Mapper, the helper library that translates Python objects into SQL updates).
              </p>
              <p>
                Lines 11–22 show the structural fix for both bugs at once. First, <code>PatchInvoiceDTO</code> declares an explicit allowlist containing <em>only</em> <code>memo</code>, and <code>extra=&quot;forbid&quot;</code> makes Pydantic reject unknown keys like <code>role</code> or <code>discount_pct</code> before your handler even executes. Second, the SQL <code>WHERE</code> clause binds both <code>tenant_id == user.tid</code> and <code>owner_id == user.sub</code> directly from the verified token—not from the request body. In production, enforce this tenant scoping in one central repository layer or via database <strong>Row-Level Security (RLS)</strong> so a single forgotten <code>if</code> check in a new route can never leak cross-tenant rows.
              </p>
            </div>
          ),
        },
        {
          id: 'graphql-depth-and-alias-amplification',
          title: 'GraphQL Query-Depth, Alias Batching & Cost Amplification (API4)',
          subtitle: 'When one HTTP POST request fans out into 100,000 backend resolver invocations',
          tag: '7.1 · Trade-Offs · GraphQL DoS',
          fragments: 1,
          takeaway:
            'IP rate limiting per HTTP request fails against GraphQL alias batching and cyclic depth; defend with query-cost budgets, depth caps, and Persisted Queries (allowlisted operation hashes).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.77rem', color: 'var(--warn)' }}>
                        Worked Count Trace 1 · Alias Batching
                      </strong>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.4 }}>
                        GraphQL lets callers send custom field labels (aliases) in one <code>POST /graphql</code>:
                        <code className="mono" style={{ display: 'block', marginTop: '0.2rem', fontSize: '0.69rem' }}>
                          {`{ a0: verifyOtp("0000") a1: verifyOtp("0001") ... a499: verifyOtp("0499") }`}
                        </code>
                        Gateway counts <strong>1 HTTP request</strong> · Server runs <strong>500 OTP checks!</strong>
                      </div>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.77rem', color: 'var(--danger)' }}>
                        Worked Count Trace 2 · Cyclic Nesting (fanout = 10)
                      </strong>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.4 }}>
                        Depth 1: <strong>1</strong> user → Depth 2: <strong>10</strong> friends → Depth 3: <strong>100</strong> posts → Depth 4: <strong>1,000</strong> comments → Depth 5: <strong>10,000</strong> replies → Depth 6: <strong>100,000</strong> author lookups!
                        <span style={{ display: 'block', marginTop: '0.15rem' }}>Total = <strong>111,111 resolver calls</strong> from 1 tiny HTTP POST.</span>
                      </div>
                    </div>
                  </div>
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
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Production GraphQL Hardening Stack">
                  Disable schema introspection in public production if unauthenticated, cap maximum AST depth (e.g., <code>depth &le; 7</code>) and static <strong>Query Complexity Cost</strong> (assigning weight multipliers to list fields like <code>first: 100</code>), disallow multi-mutation aliasing/batching arrays, and ideally ship <strong>Persisted Operations</strong> (clients send a pre-approved SHA-256 query ID generated at build time, rejecting arbitrary runtime GraphQL strings).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                If you have not used <strong>GraphQL</strong> before, think of it as a single API endpoint (usually <code>POST /graphql</code>) where the caller writes a miniature query asking for exactly the nested fields they want. That flexibility is wonderful for mobile apps trying to save round trips—but it completely breaks the classic assumption that &ldquo;1 HTTP request equals roughly 1 unit of server work.&rdquo;
              </p>
              <p>
                Walk through the two worked count traces above the chart. In <strong>Alias Batching</strong>, a caller renames the same mutation 500 times inside one JSON body (<code>a0</code> through <code>a499</code>). An API gateway enforcing &ldquo;10 requests per minute per IP&rdquo; happily logs <em>one</em> HTTP request, while the backend diligently tests 500 OTP (one-time passcode) guesses! In <strong>Cyclic Nesting</strong>, multiplying a modest branching factor of 10 across 6 nested hops blows up exponentially: <code>1 + 10 + 100 + 1,000 + 10,000 + 100,000 = 111,111</code> resolver calls from a single 150-byte request—easily exhausting CPU or memory (OOM). Notice how the chart uses a <strong>log scale</strong> so you can compare 1 operation next to 100,000 on the same screen.
              </p>
              <p>
                Reveal the Production callout to see the layered fix: put rate limits inside the domain resolver (not just on HTTP request counts), calculate a static query-complexity score <em>before</em> executing the query, cap maximum nesting depth, and for first-party apps register <strong>Persisted Operations</strong> at build time so attackers cannot invent arbitrary queries at all.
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
                Check each detail in the scenario against the three API trust gates from Section 7.1. First, the gateway verifies the EdDSA JWT signature—that only proves <em>who</em> the caller is (Authentication). Because <code>updateProfile(id, input)</code> spreads raw <code>input</code> straight into an ORM model without an ownership predicate or field allowlist, both <strong>BOLA</strong> (modifying someone else&apos;s <code>id</code>) and <strong>Mass Assignment</strong> (passing extra fields like <code>role: &quot;admin&quot;</code>) remain wide open. Second, a 20 req/min gateway limit counts HTTP requests, not GraphQL aliases inside one request body—leaving <strong>alias-batched brute force</strong> wide open. That matches <strong>Option B</strong>.
              </p>
              <p>
                Why are the other options wrong? <strong>Option A</strong> describes browser-cache and TLS transport issues that do not follow from unscoped GraphQL/ORM code. <strong>Option C</strong> describes DNS rebinding against browser CORS preflights, whereas here the attacker sends direct API requests. <strong>Option D</strong> suggests a C-style stack buffer overflow inside a memory-safe Node.js Base64URL JWT decoder, which is unrelated to the authorization and rate-limiting gaps shown.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
