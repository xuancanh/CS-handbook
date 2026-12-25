import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { WebOriginAndInjectionLab } from './labs/WebOriginAndInjectionLab';

const SQL_AST_SEPARATION = `-- 1. VULNERABLE PATTERN (Dynamic String Concatenation)
-- Untrusted input alters the SQL Abstract Syntax Tree (AST):
-- query = "SELECT id, role FROM users WHERE email = '" + user_email + "'";

-- 2. SAFE PARAMETERIZED PREPARED STATEMENT (Code vs. Data Boundary)
PREPARE find_user (TEXT) AS
  SELECT id, role
  FROM users
  WHERE email = $1;

-- Driver binds user_email strictly as a typed scalar literal ($1).
-- Even quotes or SQL keywords inside $1 remain inert string data:
EXECUTE find_user('alice@example.com');`;

function HttpSmugglingClTeSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="HTTP/1.1 CL.TE request smuggling where frontend reverse proxy parses Content-Length and backend origin parses Transfer-Encoding chunked on a shared keep-alive TCP socket"
    >
      <defs>
        <marker id="smug-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="smug-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="324"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />

      <text x="26" y="32" fontSize="12" fontWeight="700" fill="var(--text)">
        HTTP/1.1 CL.TE Request Smuggling: Two Parsers Disagree on Message Boundaries
      </text>

      {/* Incoming Ambiguous HTTP Frame */}
      <rect x="24" y="48" width="236" height="176" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="142" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Ambiguous Wire Stream
      </text>
      <rect x="36" y="82" width="212" height="128" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="46" y="101" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        POST /search HTTP/1.1
      </text>
      <text x="46" y="118" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Content-Length: 44
      </text>
      <text x="46" y="135" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Transfer-Encoding: chunked
      </text>
      <text x="46" y="156" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0\r\n\r\n &lt;-- End of 0-chunk
      </text>
      <text x="46" y="176" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        [Smuggled Prefix Bytes]
      </text>
      <text x="46" y="196" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (Left unread in socket)
      </text>

      {/* Frontend Reverse Proxy */}
      <line x1="260" y1="136" x2="300" y2="136" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#smug-arr-warn)" />
      <rect x="306" y="48" width="222" height="176" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="417" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Frontend Proxy (CL Parser)
      </text>
      <text x="417" y="92" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Reads Content-Length = 44B
      </text>
      <rect x="320" y="106" width="194" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="417" y="128" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Treats entire 44B payload
      </text>
      <text x="417" y="146" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        as 1 single request frame
      </text>
      <text x="417" y="186" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Forwards all 44B onto
      </text>
      <text x="417" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        shared keep-alive pool
      </text>

      {/* Backend Origin */}
      <line x1="528" y1="136" x2="568" y2="136" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#smug-arr-danger)" />
      <rect x="574" y="48" width="238" height="176" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="693" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Backend Origin (TE Parser)
      </text>
      <text x="693" y="92" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Prioritizes chunked TE
      </text>
      <rect x="588" y="106" width="210" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="693" y="128" textAnchor="middle" fontSize="9.4" fill="var(--text)">
        Stops reading at 0\r\n\r\n;
      </text>
      <text x="693" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        trailing bytes stay buffered!
      </text>
      <text x="693" y="186" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Next victim request on socket
      </text>
      <text x="693" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        inherits poisoned prefix!
      </text>

      {/* Bottom Mitigation Bar */}
      <rect x="24" y="240" width="788" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="263" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Structural Defenses (RFC 9112 &amp; James Kettle Desync Mitigations):
      </text>
      <text x="40" y="283" fontSize="9.8" fill="var(--text-secondary)">
        1. Reject messages carrying both Content-Length and Transfer-Encoding (400 Bad Request) — never forward ambiguity.
      </text>
      <text x="40" y="301" fontSize="9.8" fill="var(--text-secondary)">
        2. Use end-to-end HTTP/2 (explicit binary length frames) without H2-to-H1.1 downgrade on backend keep-alive pools.
      </text>
    </svg>
  );
}

export const injectionSsrfAndSmugglingTopic: Topic = {
  id: 'injection-ssrf-and-smuggling',
  number: '5.3',
  title: 'Injection, SSRF (Capital One) & HTTP Request Smuggling',
  summary:
    'Prevent Structured Query Language Injection (SQLi) and Log4Shell (CVE-2021-44228) via strict code-vs-data boundaries, eliminate Server-Side Request Forgery (SSRF) metadata theft with AWS IMDSv2, and close HTTP Request Smuggling parser desyncs.',
  status: 'ready',
  sections: [
    {
      id: 'injection-ssrf-smuggling-internals',
      number: '5.3',
      title: 'Injection, SSRF & HTTP Request Smuggling',
      depth: 'internals',
      summary:
        'Unify SQLi, Log4Shell, SSRF, and HTTP Request Smuggling under one structural lesson: parser confusion across trust boundaries—then test your predictions in the interactive POE simulator.',
      prerequisites: ['5.2', 'sec-01-threat-modeling'],
      terms: [
        'Structured Query Language Injection (SQLi)',
        'Abstract Syntax Tree (AST) Separation',
        'Log4Shell (CVE-2021-44228)',
        'Java Naming and Directory Interface (JNDI)',
        'Server-Side Request Forgery (SSRF)',
        'Instance Metadata Service (IMDSv1 / IMDSv2)',
        'HTTP Request Smuggling (CL.TE / TE.CL / H2.1)',
      ],
      slides: [
        {
          id: 'sqli-and-log4shell-ast',
          title: 'Code vs. Data Separation: Parameterized SQL & Log4Shell (CVE-2021-44228)',
          subtitle: 'Structured Query Language (SQL) injection happens whenever untrusted input is re-parsed as grammar instead of inert data',
          tag: '5.3 · Internals · Parser ASTs',
          fragments: 1,
          takeaway:
            'Prepared statements compile the SQL Abstract Syntax Tree (AST) before binding data; never evaluate template lookups inside untrusted log strings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="SQL Abstract Syntax Tree (AST) Separation via Parameterized Statements"
                  filename="find_user.sql"
                  language="sql"
                  code={SQL_AST_SEPARATION}
                  steps={[
                    {
                      title: 'Why string concatenation breaks trust boundaries',
                      lines: [1, 2, 3],
                      tag: 'BUG',
                      explanation:
                        'When user input is concatenated before SQL parsing, quotes or SQL operators mutate the parsed Abstract Syntax Tree (AST)—turning data into database commands.',
                    },
                    {
                      title: 'Pre-compile the query structure with placeholders',
                      lines: [5, 6, 7, 8, 9],
                      tag: 'AST LOCKED',
                      explanation:
                        'PREPARE fixes the SQL grammar tree once inside the database engine. The placeholder $1 can represent only a single scalar value node, never a keyword or join.',
                    },
                    {
                      title: 'Bind untrusted values strictly as typed data',
                      lines: [11, 12, 13],
                      tag: 'SAFE DATA',
                      explanation:
                        'EXECUTE passes the user string out-of-band in the wire protocol. Even malformed quotes remain literal text inside $1—completely immune to SQL injection.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Log4Shell (CVE-2021-44228): Untrusted Template Evaluation in Logs">
                  In 2021, Apache Log4j2 defaulted to evaluating <code>$&#123;...&#125;</code> message lookups inside
                  logged strings—including attacker-controlled HTTP headers like <code>User-Agent</code>. A lookup
                  targeting the Java Naming and Directory Interface (JNDI) over Lightweight Directory Access Protocol
                  (LDAP) caused servers to connect out to untrusted directory servers and resolve remote objects.
                  Setting <code>log4j2.formatMsgNoLookups=true</code> only mitigated <code>2.10–2.14.1</code> message
                  lookups and was bypassed in <code>2.15.0</code> via non-default <code>PatternLayout</code> context
                  lookups (<code>$&#123;ctx:...&#125;</code>, <code>CVE-2021-45046</code>); subsequent fixes (
                  <code>CVE-2021-45105</code>, <code>CVE-2021-44832</code>) required stripping <code>JndiLookup</code>{' '}
                  and upgrading to Log4j <code>2.17.1+</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the structural equivalence between SQLi and Log4Shell: both failed because a subsystem parsed
                control syntax out of what the developer thought was inert user data. Note that parameterized SQL
                protects scalar values—if your query dynamically chooses column names or <code>ORDER BY</code>{' '}
                directions, validate those identifiers against an explicit server-side allowlist!
              </p>
            </div>
          ),
          references: [
            {
              label: 'CVE-2021-44228 — Apache Log4j2 JNDI Lookup Vulnerability',
              venue: 'NVD / Apache Security',
              year: 2021,
            },
          ],
        },
        {
          id: 'ssrf-capital-one-imdsv2',
          title: 'Server-Side Request Forgery (SSRF) & Capital One (2019): IMDSv1 -> IMDSv2',
          subtitle: 'When a public proxy becomes a Confused Deputy for the link-local Instance Metadata Service (IMDS)',
          tag: '5.3 · SOTA & Failures · Cloud Boundary',
          fragments: 1,
          takeaway:
            'Require AWS Instance Metadata Service v2 (IMDSv2: PUT /latest/api/token + X-aws-ec2-metadata-token + IP hop limit 1) alongside egress allowlists so SSRF proxies cannot steal IAM role keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Capital One (2019) IMDSv1 SSRF vs. AWS Instance Metadata Service (IMDSv2) Session Defense"
                  actors={[
                    { id: 'ext', label: 'External Caller', sublabel: 'Untrusted Internet' },
                    { id: 'proxy', label: 'WAF / App Proxy', sublabel: 'EC2 Host (Confused Deputy)' },
                    { id: 'imds', label: 'AWS IMDS', sublabel: 'Instance Metadata Service (169.254.169.254)' },
                  ]}
                  steps={[
                    {
                      from: 'ext',
                      to: 'proxy',
                      label: 'Supplies URL=http://169.254.169.254/latest/meta-data/iam/...',
                      detail: 'In Capital One (2019), a misconfigured Web Application Firewall (WAF) / reverse proxy accepted a target URL pointing to the link-local metadata IP.',
                      kind: 'fault',
                    },
                    {
                      from: 'proxy',
                      to: 'imds',
                      label: 'IMDSv1: Plain HTTP GET (no session header)',
                      detail: 'IMDSv1 trusts any local HTTP GET from the EC2 host—returning temporary Identity and Access Management (IAM) credentials that the proxy echoes outward.',
                      kind: 'fault',
                    },
                    {
                      from: 'proxy',
                      to: 'imds',
                      label: 'IMDSv2 Step 1: PUT /latest/api/token (TTL header, HopLimit=1)',
                      detail: 'Legitimate host software issues PUT with X-aws-ec2-metadata-token-ttl-seconds; HttpPutResponseHopLimit=1 drops packets at hop 2, blocking bridged containers/Pods and NAT routers.',
                      kind: 'normal',
                    },
                    {
                      from: 'imds',
                      to: 'proxy',
                      label: 'IMDSv2 Step 2: GET requires X-aws-ec2-metadata-token -> 401 on SSRF',
                      detail: 'An on-host SSRF proxy (1 hop away, like Capital One’s WAF) is stopped because plain-GET proxies cannot issue the PUT session handshake and custom token header.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="SSRF as a Network Confused Deputy">
                  In Hardy&apos;s Confused Deputy terms, the EC2 proxy holds ambient network reachability to{' '}
                  <code>169.254.169.254</code> and internal Virtual Private Cloud (VPC) services. Defense-in-depth
                  requires three controls: disable <code>IMDSv1</code> (enforce <code>IMDSv2</code> with{' '}
                  <code>HttpPutResponseHopLimit=1</code> for container/NAT isolation alongside <code>PUT</code> +
                  custom-header token binding for on-host proxies), validate outbound URLs against resolved IP
                  deny-lists (blocking RFC 1918, loopback, and <code>169.254.0.0/16</code> without TOCTOU DNS
                  rebinding), and apply least-privilege IAM roles.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Capital One (2019) Postmortem Lesson:</strong> Even after a proxy/WAF steals temporary IAM
                credentials via SSRF, blast radius depends on IAM scope (Ch 6). In Capital One, the EC2 instance role
                also held overly broad S3 read permissions—compounding SSRF into mass S3 exfiltration.
              </p>
              <p>
                Note also <code>curl</code> verification on an EC2 host: querying <code>IMDSv2</code> explicitly uses{' '}
                <code>PUT http://169.254.169.254/latest/api/token</code> with{' '}
                <code>-H &quot;X-aws-ec2-metadata-token-ttl-seconds: 21600&quot;</code>, then passes{' '}
                <code>-H &quot;X-aws-ec2-metadata-token: $TOKEN&quot;</code> on subsequent <code>GET</code> calls.
              </p>
            </div>
          ),
          references: [
            {
              label: 'AWS EC2 Documentation — Transition to Instance Metadata Service Version 2 (IMDSv2)',
              venue: 'Amazon Web Services',
              year: 2019,
            },
          ],
        },
        {
          id: 'http-request-smuggling-desync',
          title: 'HTTP Request Smuggling: CL.TE, TE.CL & HTTP/2 Downgrade Desync',
          subtitle: 'When reverse proxies and backend origin pools disagree on where one HTTP message ends',
          tag: '5.3 · Internals · RFC 9112 & Desync',
          fragments: 1,
          takeaway:
            'Reject ambiguous Content-Length + Transfer-Encoding requests (400 Bad Request) and avoid downgrading HTTP/2 to HTTP/1.1 across shared backend pools.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <HttpSmugglingClTeSvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="CL.TE, TE.CL & H2.1 Downgrade Variants">
                  In <strong>CL.TE</strong>, the frontend uses <code>Content-Length</code> while the backend uses{' '}
                  <code>Transfer-Encoding: chunked</code>; in <strong>TE.CL</strong>, the roles flip. Even modern
                  <strong>HTTP/2 (H2)</strong> edges suffer <strong>H2.1 desync</strong> if they translate explicit
                  binary H2 frames into HTTP/1.1 upstream without stripping injected <code>Transfer-Encoding</code> or
                  mismatched <code>Content-Length</code> headers—or allowing Carriage Return Line Feed (CRLF) header
                  injection.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>James Kettle (Black Hat USA 2019 / 2021):</strong> HTTP Request Smuggling turns a multi-tier
                keep-alive pool into a request-prefix injection primitive. Victim requests arriving on the same backend
                TCP socket can be hijacked (capturing their cookies/Authorization headers), routed to internal admin
                paths bypassing frontend ACLs, or poisoned in shared caches.
              </p>
              <p>
                <strong>RFC 9112 Section 6.3</strong> mandates that a server receiving both{' '}
                <code>Transfer-Encoding</code> and <code>Content-Length</code> MUST reject the message with{' '}
                <code>400 Bad Request</code> (or close the connection) rather than guessing which header wins. Relying
                solely on regex Web Application Firewall (WAF) rules fails both ways: strict pattern rules break valid
                JSON/SQL payloads (false positives) while parser differentials in H2/chunked framing bypass WAF
                inspection entirely.
              </p>
            </div>
          ),
          references: [
            {
              label: 'RFC 9112 — HTTP/1.1 (Message Body Length & Request Smuggling Rules)',
              authors: 'R. Fielding, M. Nottingham, J. Reschke',
              venue: 'IETF',
              year: 2022,
            },
            {
              label: 'HTTP Desync Attacks: Request Smuggling Reborn',
              authors: 'J. Kettle',
              venue: 'Black Hat USA',
              year: 2019,
            },
          ],
        },
        {
          id: 'lab-web-origin-injection',
          title: 'Interactive Lab: CL.TE Smuggling, CORS Reflection & IMDSv1 vs. IMDSv2',
          subtitle: 'Predict the boundary verdict at Step 0, then trace wire framing and metadata gates step by step',
          tag: '5.3 · Interactive POE Lab',
          takeaway:
            'Every web boundary failure—CL.TE desync, permissive CORS reflection, and IMDSv1 SSRF—stems from mismatched parser or authority assumptions between hops.',
          visual: <WebOriginAndInjectionLab />,
          notes: (
            <div>
              <p>
                Use the four scenario presets in order: compare how <code>CL.TE</code> splits a shared backend TCP
                stream, how echoing an untrusted <code>Origin</code> header with{' '}
                <code>Access-Control-Allow-Credentials: true</code> defeats SOP, and how AWS <code>IMDSv2</code>{' '}
                transforms a Capital One-style plain-<code>GET</code> SSRF into a <code>401 Unauthorized</code> block.
              </p>
            </div>
          ),
        },
        {
          id: 'sec-5-3-check',
          title: 'Retrieval Check: Injection ASTs, IMDSv2 & Request Smuggling',
          subtitle: 'Verify why IMDSv2 structurally defeats plain-GET SSRF proxies on cloud instances',
          tag: '5.3 · Check',
          takeaway:
            'IMDSv2 enforces a PUT session-token handshake, custom header requirement, and IP hop-limit 1 that proxied GET SSRF cannot satisfy.',
          visual: (
            <CheckQuestion
              scenario="An EC2 instance runs a web proxy with an unpatched URL-fetch bug that lets external callers trigger arbitrary HTTP GET requests and read back the response body, but cannot issue custom PUT requests with arbitrary headers."
              prompt="How does enforcing AWS IMDSv2 prevent this SSRF flaw from leaking host IAM credentials?"
              options={[
                {
                  id: 'a',
                  label: 'It encrypts responses using the browser Origin header',
                  detail: 'CORS Origin headers are browser-only controls and do not govern backend link-local calls.',
                },
                {
                  id: 'b',
                  label: 'It replaces SQL query parameters with placeholders',
                  detail: 'SQL AST separation protects databases and does not mediate outbound HTTP metadata requests.',
                },
                {
                  id: 'c',
                  label: 'It forces HTTP/1.1 proxies to reject chunked headers',
                  detail: 'Framing header validation stops CL.TE desync rather than link-local metadata SSRF calls.',
                },
                {
                  id: 'd',
                  label: 'It requires a PUT session token and IP hop-limit 1',
                  detail: 'GET requires X-aws-ec2-metadata-token from a local PUT, blocking plain-GET SSRF proxies.',
                },
              ]}
              correctId="d"
              explanation="IMDSv2 replaces IMDSv1's unauthenticated GET trust with a two-step session protocol: callers must first mint a token via PUT /latest/api/token, pass it in X-aws-ec2-metadata-token on subsequent GETs, and remain within an IP TTL hop limit of 1."
            />
          ),
          notes: (
            <div>
              <p>
                Defense-in-depth still matters: even with <code>IMDSv2</code> enabled, fix the SSRF URL validation bug
                so attackers cannot probe other internal VPC services, and scope the EC2 IAM role using Least Privilege.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
