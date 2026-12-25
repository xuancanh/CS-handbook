import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ThreatModelBlastRadiusLab } from './labs/ThreatModelBlastRadiusLab';

function TrustBoundaryStrideSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Data Flow Diagram showing Browser Client, API Gateway, Billing Worker, and Ledger Database separated by two dashed Trust Boundaries with STRIDE threat categories mapped to each boundary and data flow"
    >
      <defs>
        <marker id="stride-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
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
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Data Flow Diagram (DFD) With Trust Boundaries &amp; STRIDE Threat Mapping
      </text>

      {/* Top row: S, T/I, D threat cards */}
      <rect x="24" y="46" width="244" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="36" y="65" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        S · Spoofing (Authentication)
      </text>
      <text x="36" y="83" fontSize="9.8" fill="var(--text-secondary)">
        Impersonating client identity or token
      </text>

      <rect x="290" y="46" width="264" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="302" y="65" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        T · Tampering &amp; I · Info Disclosure
      </text>
      <text x="302" y="83" fontSize="9.8" fill="var(--text-secondary)">
        Altering or sniffing data in transit / at rest
      </text>

      <rect x="576" y="46" width="236" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="588" y="65" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        D · Denial of Service (Availability)
      </text>
      <text x="588" y="83" fontSize="9.8" fill="var(--text-secondary)">
        Exhausting CPU, memory, or database pools
      </text>

      {/* Middle row: DFD Entities + Flows + Dashed Trust Boundaries */}
      <rect x="24" y="120" width="146" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="97" y="148" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Browser Client
      </text>
      <text x="97" y="167" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Untrusted External
      </text>

      {/* Trust Boundary 1 */}
      <line x1="192" y1="106" x2="192" y2="202" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="148" y="102" width="88" height="16" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="192" y="113" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BOUNDARY 1
      </text>

      <line x1="170" y1="154" x2="210" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#stride-arr)" />

      <rect x="214" y="120" width="152" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="290" y="148" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        API Gateway
      </text>
      <text x="290" y="167" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Public DMZ Zone
      </text>

      <line x1="366" y1="154" x2="404" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#stride-arr)" />

      <rect x="408" y="120" width="152" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="484" y="148" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Billing Worker
      </text>
      <text x="484" y="167" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        Compute Process
      </text>

      {/* Trust Boundary 2 */}
      <line x1="582" y1="106" x2="582" y2="202" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="538" y="102" width="88" height="16" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="582" y="113" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BOUNDARY 2
      </text>

      <line x1="560" y1="154" x2="600" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#stride-arr)" />

      <rect x="604" y="120" width="208" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="708" y="148" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Ledger Database
      </text>
      <text x="708" y="167" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        High-Sensitivity Asset
      </text>

      {/* Bottom row: R and E threat cards */}
      <rect x="24" y="214" width="374" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="38" y="235" fontSize="10.8" fontWeight="700" fill="var(--text)">
        R · Repudiation (Auditing &amp; Non-Repudiation)
      </text>
      <text x="38" y="253" fontSize="9.8" fill="var(--text-secondary)">
        Missing tamper-evident logs hide who altered a billing record
      </text>

      <rect x="420" y="214" width="392" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="434" y="235" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        E · Elevation of Privilege (Authorization)
      </text>
      <text x="434" y="253" fontSize="9.8" fill="var(--text-secondary)">
        Low-privilege worker gains admin rights across Boundary 2
      </text>

      {/* Synthesis strip */}
      <rect x="24" y="282" width="788" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="418" y="304" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
        Engineering Rule: Prioritize STRIDE checks wherever a data flow crosses a dashed Trust Boundary.
      </text>
    </svg>
  );
}

export const foundationsAndPrinciplesTopic: Topic = {
  id: 'threat-modeling-and-principles',
  number: '1',
  title: 'Threat Modeling & Security Design Principles',
  summary:
    'Formalize security around assets, adversary capabilities, and trust boundaries; master CIA, AAA, Saltzer & Schroeder (1975) principles, Trusted Computing Base minimization, STRIDE, quantitative Attack Trees, and Blast-Radius engineering.',
  status: 'ready',
  sections: [
    {
      id: 'cia-aaa-saltzer-schroeder-tcb',
      number: '1.1',
      title: 'CIA, AAA, Saltzer & Schroeder Principles & Trusted Computing Base',
      depth: 'concept',
      summary:
        'Define what security protects (Confidentiality, Integrity, Availability) and enforces (Authentication, Authorization, Auditing), derive a first-principles threat model, and apply Saltzer & Schroeder (1975) principles to shrink the Trusted Computing Base (TCB).',
      terms: [
        'CIA Triad',
        'AAA (Authentication, Authorization, Auditing)',
        'Trust Boundary',
        'Saltzer & Schroeder Principles',
        'Trusted Computing Base (TCB)',
        'Blast Radius',
      ],
      slides: [
        {
          id: 'threat-model-cia-aaa',
          title: 'What Are We Protecting? Threat Models, CIA & AAA',
          subtitle: 'Security is meaningless without specifying an Asset, an Adversary, and a Trust Boundary',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'A threat model pairs what must hold (Confidentiality, Integrity, Availability) with how access is enforced (Authentication, Authorization, Auditing) across explicit trust boundaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="First-Principles Threat Model Decomposition"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Identify Assets & Security Properties (CIA)',
                    tex: '\\text{Properties} = \\{\\text{Confidentiality},\\; \\text{Integrity},\\; \\text{Availability}\\}',
                    note: 'State exactly which data must stay secret (Confidentiality), unmodified (Integrity), and reachable under load or attack (Availability).',
                  },
                  {
                    label: '2. Specify Adversary Capabilities & Trust Boundaries',
                    tex: '\\text{Threat Model} = \\text{Assets} \\times \\text{Adversary Capabilities} \\times \\text{Trust Boundaries}',
                    note: 'A trust boundary separates components with different privilege levels or owners (for example, internet client vs. kernel or database).',
                  },
                  {
                    label: '3. Quantify Risk Beyond Probability',
                    tex: '\\text{Risk} = \\text{Likelihood}(\\text{Bypass}) \\times \\text{Blast Radius}(\\text{Compromise})',
                    note: 'Even low-probability bugs become catastrophic when one boundary failure exposes every customer or secret.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      CIA — Security Guarantees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Confidentiality</strong> blocks unauthorized reads; <strong>Integrity</strong> blocks
                      unauthorized writes or tampering; <strong>Availability</strong> ensures authorized users retain
                      timely access despite faults or floods.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      AAA — Enforcement Pipeline
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Authentication</strong> proves identity (who); <strong>Authorization</strong> checks
                      allowed actions (what); <strong>Auditing</strong> records tamper-evident evidence for
                      non-repudiation and forensics.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Asking "is this system secure?" without a threat model is ill-posed. Security is always relative to an{' '}
                <strong>adversary model</strong>: an encrypted disk protects Confidentiality against a stolen laptop,
                but offers zero protection against a compromised root shell while mounted!
              </p>
              <ul>
                <li>
                  <strong>Non-Repudiation:</strong> Often paired with Auditing, non-repudiation ensures an actor cannot
                  plausibly deny performing a recorded operation (typically via cryptographic signatures and append-only
                  logs).
                </li>
                <li>
                  <strong>Adversary Capability Tiers:</strong> Passive network observer (sniffs unencrypted traffic),
                  active network attacker (drops, replays, or injects packets), unprivileged local user, or compromised
                  internal microservice.
                </li>
              </ul>
              <Callout kind="invariant" title="Don't Confuse Authentication With Authorization">
                A valid login or TLS client certificate proves <em>who</em> the caller is (<strong>Authentication</strong>
                ), not <em>what</em> they may modify (<strong>Authorization</strong>). Broken object-level
                authorization happens when a service checks "is the user logged in?" and skips "does this user own
                record #42?".
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Threat Modeling: Designing for Security',
              authors: 'Adam Shostack',
              venue: 'Wiley',
              year: 2014,
              note: 'Four-question threat modeling framework: What are we building? What can go wrong? What are we going to do about it? Did we do a good job?',
            },
          ],
        },
        {
          id: 'saltzer-schroeder-principles',
          title: 'Saltzer & Schroeder (1975): Design Principles That Still Govern Kernels & Clouds',
          subtitle: 'Tracing Fail-Safe Defaults, Complete Mediation, Least Privilege, and Economy of Mechanism',
          tag: 'Concept · Design Principles',
          fragments: 2,
          takeaway:
            'Security failures rarely stem from broken math—they happen when systems default-allow, skip re-checking cached permissions, or grant broad ambient privileges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Enforcing Saltzer & Schroeder (1975) Across a Request Lifecycle"
                columns={['Design Principle', 'System State / Behavior', 'Security Effect']}
                steps={[
                  {
                    label: 'Fail-Safe Defaults',
                    summary: 'Policy evaluator starts with an explicit DENY posture; only explicit allow rules permit access.',
                    status: 'ok',
                    state: {
                      'Default Posture': 'DENY (allowlist-only)',
                      'Access Mediation': 'Pending rule match',
                      'Process Privilege': 'Full startup context',
                      'Code Complexity': 'Small policy engine',
                    },
                  },
                  {
                    label: 'Complete Mediation',
                    summary: 'Every single access—not just initial login—checks current authority so revocations take effect immediately.',
                    status: 'ok',
                    state: {
                      'Default Posture': 'DENY (allowlist-only)',
                      'Access Mediation': 'Checked on EVERY read/write',
                      'Process Privilege': 'Full startup context',
                      'Code Complexity': 'Small policy engine',
                    },
                  },
                  {
                    label: 'Least Privilege',
                    summary: 'Worker drops root/admin rights after binding its port, holding only the minimal read-only scope needed.',
                    status: 'ok',
                    state: {
                      'Default Posture': 'DENY (allowlist-only)',
                      'Access Mediation': 'Checked on EVERY read/write',
                      'Process Privilege': 'Scoped: read(tenant_A) only',
                      'Code Complexity': 'Small policy engine',
                    },
                  },
                  {
                    label: 'Broken Counterexample',
                    summary: 'Caching an initial permission forever (skipping mediation) + blocklist default violates S&S and leaks revoked data.',
                    status: 'fault',
                    state: {
                      'Default Posture': 'ALLOW (blocklist — missed case!)',
                      'Access Mediation': 'Cached at t=0 (stale after revoke)',
                      'Process Privilege': 'Root / wildcard *:*',
                      'Code Complexity': 'Bloated parser in privileged core',
                    },
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Economy of Mechanism &amp; Least Common Mechanism</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Keep security-critical code small enough to audit line-by-line (<strong>Economy of Mechanism</strong>),
                      and avoid sharing mutable state or queues across distrusting tenants (<strong>Least Common Mechanism</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Psychological Acceptability &amp; Open Design
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If security friction is unbearable, engineers disable checks or share static keys. Meanwhile{' '}
                      <strong>Open Design</strong> assumes attackers know the algorithm—only keys stay secret.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Jerome Saltzer and Michael Schroeder published their eight protection principles in 1975 in{' '}
                <em>The Protection of Information in Computer Systems</em>. Five decades later, nearly every critical
                cloud or kernel vulnerability maps directly to violating one of them:
              </p>
              <ul>
                <li>
                  <strong>Fail-Safe Defaults vs. Blocklists:</strong> A firewall or Cross-Origin Resource Sharing rule
                  that permits everything except known bad patterns fails open whenever a new encoding or bypass
                  appears. Default-deny fails closed.
                </li>
                <li>
                  <strong>Complete Mediation in UNIX/POSIX:</strong> Notice that classical POSIX <code>open(2)</code>{' '}
                  violates strict Complete Mediation for performance: permissions are checked at <code>open()</code>,
                  and subsequent <code>read()</code>/<code>write()</code> calls on the open file descriptor succeed even
                  after <code>chmod 000</code>! Modern cloud policies mitigate this with short-lived tokens and active
                  revocation checks.
                </li>
                <li>
                  <strong>Least Common Mechanism:</strong> Shared CPU caches (Spectre/Meltdown side channels), shared
                  multi-tenant databases without row isolation, and shared temporary directories (<code>/tmp</code>{' '}
                  symlink races) all stem from sharing mechanisms across trust boundaries.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Protection of Information in Computer Systems',
              authors: 'Jerome H. Saltzer & Michael D. Schroeder',
              venue: 'Proceedings of the IEEE, Vol. 63, No. 9',
              year: 1975,
            },
          ],
        },
        {
          id: 'tcb-attack-surface-blast-radius',
          title: 'Trusted Computing Base (TCB), Attack Surface & Blast Radius',
          subtitle: 'Why shrinking what MUST be bug-free beats hardening millions of lines of exposed code',
          tag: 'Concept · Architecture',
          fragments: 2,
          takeaway:
            'The Trusted Computing Base (TCB) is every component whose compromise breaks your security policy—minimize TCB size, isolate untrusted parsers outside it, and cap blast radius.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Trusted Computing Base (TCB) Size Across Isolation Architectures"
                defaultScale="log"
                items={[
                  {
                    label: 'seL4 Microkernel',
                    sublabel: 'Formally verified C + asm (Klein et al., SOSP 2009)',
                    value: 9300,
                    displayValue: '~9,300 SLOC',
                    tone: 'ok',
                  },
                  {
                    label: 'Firecracker VMM',
                    sublabel: 'Minimal Rust Virtual Machine Monitor for microVMs',
                    value: 50000,
                    displayValue: '~50,000 SLOC',
                    tone: 'teal',
                  },
                  {
                    label: 'Privilege-Separated Monitor',
                    sublabel: 'Small privileged parent + sandboxed worker (e.g., sshd)',
                    value: 15000,
                    displayValue: '~10k–20k SLOC',
                    tone: 'accent',
                  },
                  {
                    label: 'Monolithic Kernel TCB',
                    sublabel: 'All drivers, filesystems & syscalls share Ring 0',
                    value: 30000000,
                    displayValue: '~30M+ SLOC',
                    tone: 'danger',
                  },
                ]}
                footnote="SLOC = Source Lines of Code. Shrinking the TCB makes formal verification and manual security auditing feasible."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Attack Surface vs. TCB</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Attack Surface</strong> is the set of reachable entry points exposed to untrusted callers
                      (open ports, parsers, system calls). <strong>TCB</strong> is the inner core that must stay
                      uncompromised to uphold security invariants.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Privilege Separation Pattern
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Move complex network and file parsers <em>out</em> of the TCB into unprivileged sandboxes. Even if
                      an attacker compromises the parser, the small privileged monitor never grants unmediated access.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction between three terms that engineers frequently conflate:
              </p>
              <ul>
                <li>
                  <strong>Trusted Computing Base (TCB):</strong> Everything you <em>depend on</em> not to fail. If your
                  policy engine runs inside a 30-million-line monolithic OS kernel with third-party device drivers in the
                  same address space, every driver is part of your TCB!
                </li>
                <li>
                  <strong>Attack Surface:</strong> Every interface where an untrusted principal can supply input.
                  Removing unused endpoints and parsing untrusted bytes inside sandboxed workers shrinks the attack
                  surface touching the TCB.
                </li>
                <li>
                  <strong>Blast Radius:</strong> The maximum damage when a component <em>is</em> compromised (number of
                  tenants, keys, or hosts affected).
                </li>
              </ul>
              <Callout kind="production" title="OpenSSH Privilege Separation">
                Provos, Friedl &amp; Honeyman (USENIX Security 2003) split OpenSSH <code>sshd</code> into an
                unprivileged pre-authentication network child (exposed to complex packet parsing) and a tiny
                privileged monitor over a narrow pipe. Remote memory bugs in the parser cannot directly steal host keys
                or spawn root shells.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'seL4: Formal Verification of an OS Kernel',
              authors: 'Gerwin Klein et al.',
              venue: 'ACM SOSP',
              year: 2009,
              note: '8,700 lines of C and 600 lines of assembly formally proved to satisfy functional correctness and isolation.',
            },
          ],
        },
        {
          id: 'check-1-1-principles-tcb',
          title: 'Diagnostic Check: Principles & TCB Boundaries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1',
          takeaway:
            'Moving complex untrusted parsing out of the privileged process shrinks the Trusted Computing Base, while Complete Mediation requires checking current authorization on every operation.',
          visual: (
            <CheckQuestion
              scenario="A service validates a user's group membership once when opening a WebSocket stream, then lets that connection read billing reports for 12 hours while running the JSON parser as root."
              prompt="Which pair of Saltzer & Schroeder (1975) principles is most directly violated by this design?"
              options={[
                {
                  id: 'a',
                  label: 'Open Design and Psychological Acceptability',
                  detail: 'Hiding protocol specifications and forcing extra login prompts.',
                },
                {
                  id: 'b',
                  label: 'Complete Mediation and Least Privilege',
                  detail: 'Skipping ongoing auth checks and running parsers with root rights.',
                },
                {
                  id: 'c',
                  label: 'Fail-Safe Defaults and Kerckhoffs Principle',
                  detail: 'Using symmetric encryption keys shared across all backend nodes.',
                },
                {
                  id: 'd',
                  label: 'Least Common Mechanism and Availability',
                  detail: 'Serving multiple concurrent tenants from one load-balanced port.',
                },
              ]}
              correctId="b"
              explanation="Checking authorization only at connection setup violates Complete Mediation: if the user is removed from the billing group, the 12-hour stream keeps leaking reports. Running the complex JSON parser as root violates Least Privilege and bloats the Trusted Computing Base."
            />
          ),
          notes: (
            <p>
              To fix both violations: re-verify short-lived authorization tokens (or receive revocation events) on
              sensitive operations, and drop privileges so the parser runs inside an unprivileged sandbox with zero
              direct access to billing secrets.
            </p>
          ),
        },
      ],
    },
    {
      id: 'stride-attack-trees-blast-radius',
      number: '1.2',
      title: 'STRIDE, Attack Trees & Blast-Radius Engineering',
      depth: 'mechanism',
      summary:
        'Systematically enumerate threats across Data Flow Diagrams with STRIDE, model attacker economics using AND/OR Attack Trees, separate Defense-in-Depth from Security by Obscurity, and test trust boundaries in an interactive lab.',
      prerequisites: ['Section 1.1 (CIA, AAA, Saltzer & Schroeder, TCB)'],
      terms: [
        'STRIDE',
        'Data Flow Diagram (DFD)',
        'Attack Tree',
        'Defense-in-Depth',
        'Security by Obscurity',
      ],
      slides: [
        {
          id: 'stride-and-trust-boundaries',
          title: 'STRIDE: Systematic Threat Enumeration Across Trust Boundaries',
          subtitle: 'Map every Data Flow Diagram (DFD) crossing to concrete failure modes',
          tag: 'Mechanism · Threat Enumeration',
          fragments: 2,
          takeaway:
            'STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) turns intuition into a repeatable checklist over every Trust Boundary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TrustBoundaryStrideSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">STRIDE → CIA / AAA Mapping</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>S</strong>poofing breaks <em>Authentication</em>; <strong>T</strong>ampering breaks{' '}
                      <em>Integrity</em>; <strong>R</strong>epudiation breaks <em>Auditing</em>;{' '}
                      <strong>I</strong>nfo Disclosure breaks <em>Confidentiality</em>; <strong>D</strong>oS breaks{' '}
                      <em>Availability</em>; <strong>E</strong>levation breaks <em>Authorization</em>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Trust Boundaries Anchor Review
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Calls <em>within</em> the same memory space share a boundary. Calls crossing from Browser →{' '}
                      <strong>API</strong> (Application Programming Interface) Gateway → Worker → Database cross trust
                      boundaries where validation, Transport Layer Security (TLS), and authorization must hold.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Developed at Microsoft (Praerit Garg &amp; Loren Kohnfelder, 1999) and popularized in Adam Shostack's{' '}
                <em>Threat Modeling</em>, <strong>STRIDE</strong> prevents teams from hyper-focusing on one threat
                (e.g., SQL injection) while forgetting Repudiation or Denial of Service.
              </p>
              <ul>
                <li>
                  <strong>Processes</strong> face all 6 STRIDE threats.
                </li>
                <li>
                  <strong>Data Flows</strong> face Tampering, Information Disclosure, and Denial of Service.
                </li>
                <li>
                  <strong>Data Stores</strong> face Tampering, Information Disclosure, Denial of Service, and often
                  Repudiation (if audit logs are stored unprotected).
                </li>
                <li>
                  <strong>External Interactors</strong> (users, third-party webhooks) face Spoofing and Repudiation.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Threat Modeling: Designing for Security (STRIDE)',
              authors: 'Adam Shostack',
              venue: 'Wiley',
              year: 2014,
            },
          ],
        },
        {
          id: 'attack-trees-or-and',
          title: 'Quantitative Attack Trees: OR / AND Decomposition & Cost Bounds',
          subtitle: 'Attackers optimize for minimum cost along OR branches—your strongest lock does not matter if a cheap side door exists',
          tag: 'Mechanism · Attack Modeling',
          fragments: 1,
          takeaway:
            'In an Attack Tree, OR nodes take the minimum attacker cost (weakest link), while AND nodes sum the costs of mandatory sequential defenses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Attack Tree Evaluation: Goal = Exfiltrate Customer Ledger"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Decompose Root Goal With OR / AND Nodes',
                    tex: 'G_{\\text{root}} = \\text{Branch}_A \\;\\lor\\; \\bigl(\\text{Exploit API} \\;\\land\\; \\text{Lateral Pivot}\\bigr)',
                    note: 'The adversary succeeds if they complete Branch A (OR) OR complete BOTH steps in Branch B (AND).',
                  },
                  {
                    label: '2. Evaluate Conjunctive AND Sub-Tree (Sum Cost)',
                    tex: '\\text{Cost}(\\text{Branch}_B) = \\text{Cost}(\\text{Exploit API}) + \\text{Cost}(\\text{Pivot}) = \\$8{,}000 + \\$7{,}000 = \\$15{,}000',
                    note: 'Independent layered barriers force the adversary to pay the sum of costs (and multiply success probabilities p_1 · p_2).',
                  },
                  {
                    label: '3. Evaluate Disjunctive OR Root (Minimum Cost)',
                    tex: '\\text{Cost}(G_{\\text{root}}) = \\min\\bigl(\\text{Cost}(\\text{Phish Admin VPN}) = \\$500,\\; \\$15{,}000\\bigr) = \\$500',
                    note: 'Upgrading the API to $50,000 leaves overall security stuck at $500 until the cheap OR branch is mitigated!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Defense Engineering Lesson From Attack Trees">
                  Defenders often over-invest in strengthening an already expensive <strong>AND</strong> leaf while
                  leaving a trivial <strong>OR</strong> leaf wide open (such as unrotated static credentials or
                  phishable one-time codes). Always harden the minimum-cost OR path first.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Bruce Schneier introduced Attack Trees (1999) to make threat prioritization quantitative rather than
                speculative:
              </p>
              <ul>
                <li>
                  <strong>Node Attributes:</strong> Leaves can carry estimated monetary cost, time required, skill
                  level, detectability (noise), or success probability.
                </li>
                <li>
                  <strong>Independent AND Probability:</strong> If an attacker needs two independent barriers to fail
                  with probabilities <MathFormula tex="p_1" /> and <MathFormula tex="p_2" />, the AND node probability
                  drops to <MathFormula tex="p_1 \cdot p_2" />. Watch out for <em>correlated</em> failures (shared
                  credentials or shared single points of failure), where <MathFormula tex="P(A \land B) \approx P(A)" />!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Attack Trees: Modeling Security Threats',
              authors: 'Bruce Schneier',
              venue: "Dr. Dobb's Journal",
              year: 1999,
            },
          ],
        },
        {
          id: 'defense-in-depth-vs-obscurity',
          title: 'Defense-in-Depth & Blast Radius vs. Security by Obscurity',
          subtitle: 'Why hidden URLs collapse on first leak, whereas compartmentalized layers bound failure',
          tag: 'Mechanism · Blast-Radius Engineering',
          fragments: 2,
          takeaway:
            'Security by Obscurity relies on keeping the mechanism secret (zero resilience once discovered); Defense-in-Depth stacks independent boundaries and isolates blast radius into small cells.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Blast Radius (% of Fleet Compromised After 1 Initial Breach)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Security by Obscurity',
                    sublabel: 'Unauthenticated /internal-admin-v2 URL; 1 leak exposes all',
                    value: 100,
                    displayValue: '100% fleet',
                    tone: 'danger',
                  },
                  {
                    label: 'Single Perimeter Gate',
                    sublabel: 'Hardened VPN edge, but flat internal network + shared DB key',
                    value: 100,
                    displayValue: '100% fleet',
                    tone: 'warn',
                  },
                  {
                    label: 'Defense-in-Depth (Single DB)',
                    sublabel: 'Layered auth + service ACL, but single shared database key',
                    value: 45,
                    displayValue: '~45% scope',
                    tone: 'accent',
                  },
                  {
                    label: 'Cell Compartmentalization',
                    sublabel: '10 isolated tenant cells + per-cell keys + default-deny',
                    value: 10,
                    displayValue: '10% (1 cell)',
                    tone: 'ok',
                  },
                ]}
                footnote="Effective engineering assumes an edge control will eventually be bypassed and designs cells so impact stays bounded."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Security by Obscurity (Fragile)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hiding an unauthenticated port, secret URL path, or proprietary cipher violates{' '}
                      <strong>Kerckhoffs&apos;s Principle (1883)</strong>: once leaked in logs, source, or traffic,
                      defense drops from apparent safety to zero instantly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Defense-in-Depth + Cells (Resilient)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Stack <em>independent</em> controls across boundaries (edge authentication, per-service
                      authorization, scoped keys) and partition assets into cells so compromising one cell never pivots
                      to neighbors.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Obscurity is acceptable <em>only</em> as minor noise-reduction telemetry (for example, moving SSH off port
                22 to reduce automated scanner log spam) <strong>never</strong> as a replacement for authentication or
                authorization.
              </p>
              <p>
                <strong>Cell-Based Architecture:</strong> Large cloud providers partition control and data planes into
                bounded cells (e.g., 1,000 customers per cell with independent databases, compute pools, and key rings).
                Blast radius is treated as a hard architectural invariant, just like latency SLOs.
              </p>
            </>
          ),
          references: [
            {
              label: 'La cryptographie militaire',
              authors: 'Auguste Kerckhoffs',
              venue: 'Journal des sciences militaires',
              year: 1883,
            },
          ],
        },
        {
          id: 'lab-threat-model-blast-radius',
          title: 'Interactive Lab: Trust Boundaries, Confused Deputy & Blast Radius',
          subtitle: 'Predict → Observe → Explain across OR/AND Attack Trees, Cell Isolation, and Capability Boundaries',
          tag: 'Interactive Lab · Section 1.2',
          takeaway:
            'Predict how attackers exploit minimum-cost OR paths and ambient-authority deputies—and verify how cell isolation and explicit capabilities cap blast radius.',
          visual: <ThreatModelBlastRadiusLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict → Observe → Explain</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Flat Network (OR Path):</strong> Observe how a $500 phishing leaf bypasses a $15,000 hardened
                  API chain and compromises 100% of tenants.
                </li>
                <li>
                  <strong>Cell Compartments:</strong> Observe how separate keys and Fail-Safe Default (DENY) gates cap
                  a compromised credential at 10% (1 cell).
                </li>
                <li>
                  <strong>Confused Deputy &amp; Explicit Capability:</strong> Preview how ambient file authority fails
                  when a caller picks the target path, and how explicit caller tokens eliminate the escalation (examined
                  in depth in Section 1.3).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-1-2-stride-attack-trees',
          title: 'Diagnostic Check: STRIDE, Attack Trees & Blast Radius',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2',
          takeaway:
            'In an OR/AND Attack Tree, security is bounded by the cheapest OR path; hardening an expensive branch leaves overall risk unchanged.',
          visual: (
            <CheckQuestion
              scenario="An Attack Tree for stealing customer records has two OR branches: (A) Exploit Public API ($12k) AND Pivot to DB ($8k); or (B) Guess an unauthenticated internal debug endpoint ($400). The team spends $100k hardening the Public API."
              prompt="After hardening the Public API, what happens to the overall minimum attacker cost and blast radius?"
              options={[
                {
                  id: 'a',
                  label: 'Minimum attacker cost rises sharply because Public API controls now block lateral pivoting',
                  detail: 'Hardening one branch raises costs across every alternative entry point.',
                },
                {
                  id: 'b',
                  label: 'Blast radius drops by half because the AND branch now requires two separate exploits',
                  detail: 'Two sequential steps automatically partition database records by tenant.',
                },
                {
                  id: 'c',
                  label: 'The system achieves Defense-in-Depth because the internal debug endpoint stays hidden',
                  detail: 'Keeping an internal endpoint secret prevents attackers from enumerating it.',
                },
                {
                  id: 'd',
                  label: 'Minimum attacker cost remains $400 because OR nodes take the cheapest unmitigated leaf',
                  detail: 'Security by Obscurity on Branch B still exposes the full asset once discovered.',
                },
              ]}
              correctId="d"
              explanation="OR nodes evaluate as min(Branch A, Branch B). Raising Branch A from $20k to $100k+ does nothing when Branch B costs $400. Moreover, an unauthenticated hidden endpoint is Security by Obscurity, not Defense-in-Depth."
            />
          ),
          notes: (
            <p>
              To raise the root Attack Tree cost, eliminate the cheap OR leaf (authenticate and authorize the internal
              debug endpoint, or remove it from production entirely) and compartmentalize the database so any single
              breach has a bounded blast radius.
            </p>
          ),
        },
      ],
    },
  ],
};
