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

function EverydayReceiptAppSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Everyday Online Receipt App showing Alice's Browser crossing a Trust Boundary into the Receipt Server and Payments Database, with three attacker goals mapped to Confidentiality, Integrity, and Availability"
    >
      <defs>
        <marker id="er-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="er-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="294" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Tiny Worked Example: Online Receipt App (Alice Requests GET /receipts/42)
      </text>

      {/* Main flow */}
      <rect x="28" y="54" width="174" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="115" y="79" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Alice&apos;s Browser
      </text>
      <text x="115" y="98" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        GET /receipts/42
      </text>
      <text x="115" y="116" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Untrusted caller device
      </text>

      {/* Trust Boundary 1 */}
      <line x1="234" y1="44" x2="234" y2="146" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="180" y="42" width="108" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="234" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        TRUST BOUNDARY
      </text>

      <line x1="202" y1="93" x2="274" y2="93" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#er-arr-acc)" />
      <text x="238" y="84" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        HTTPS
      </text>

      <rect x="278" y="54" width="212" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="384" y="79" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Receipt Server (App)
      </text>
      <text x="384" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Who?  2. Allowed?  3. Log!
      </text>
      <text x="384" y="116" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Enforces AAA on every request
      </text>

      {/* Trust Boundary 2 */}
      <line x1="528" y1="44" x2="528" y2="146" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="474" y="42" width="108" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="528" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        TRUST BOUNDARY
      </text>

      <line x1="490" y1="93" x2="564" y2="93" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#er-arr-acc)" />
      <text x="527" y="84" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Query
      </text>

      <rect x="568" y="54" width="244" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="690" y="79" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Payments Database (Asset)
      </text>
      <text x="690" y="98" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        #42 Alice: $50 | #43 Bob: $900
      </text>
      <text x="690" y="116" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Data worth protecting
      </text>

      {/* Three everyday attacker goals -> CIA */}
      <rect x="28" y="162" width="248" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="42" y="183" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Goal 1: Snooping (Confidentiality)
      </text>
      <text x="42" y="201" fontSize="9.6" fill="var(--text)">
        Adversary edits URL to /receipts/43
      </text>
      <text x="42" y="218" fontSize="9.6" fill="var(--text-secondary)">
        and reads Bob&apos;s private $900 bill.
      </text>
      <text x="42" y="235" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fix: Authz checks owner == Alice
      </text>

      <rect x="296" y="162" width="248" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="310" y="183" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Goal 2: Cheating (Integrity)
      </text>
      <text x="310" y="201" fontSize="9.6" fill="var(--text)">
        Adversary alters request amount from
      </text>
      <text x="310" y="218" fontSize="9.6" fill="var(--text-secondary)">
        $50 to $5 before saving to database.
      </text>
      <text x="310" y="235" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fix: Server recomputes price + logs
      </text>

      <rect x="564" y="162" width="248" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="578" y="183" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Goal 3: Outage (Availability)
      </text>
      <text x="578" y="201" fontSize="9.6" fill="var(--text)">
        Adversary floods 100,000 fake calls/s
      </text>
      <text x="578" y="218" fontSize="9.6" fill="var(--text-secondary)">
        so real shoppers time out at checkout.
      </text>
      <text x="578" y="235" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Fix: Rate limits + timeouts + queues
      </text>

      {/* Bottom takeaway */}
      <rect x="28" y="258" width="784" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="277" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--ok)">
        Core Habit: Every security design starts by drawing what you protect, who can touch it, and every dashed Trust Boundary.
      </text>
    </svg>
  );
}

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
          id: 'everyday-web-app-threat-intro',
          title: 'Start Here: An Everyday Web App & Three Things Attackers Try',
          subtitle: 'Before acronyms or formulas, trace what happens when Alice fetches receipt #42',
          tag: 'Concept · Zero-Jargon On-Ramp',
          fragments: 1,
          takeaway:
            'Security starts with a concrete data flow: name the asset worth protecting, draw dashed trust boundaries where control changes hands, and check what breaks Confidentiality, Integrity, or Availability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EverydayReceiptAppSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Plain-English Vocabulary Primer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>Asset:</strong> Data or service worth protecting (here, receipts in the database).{' '}
                      <strong>Adversary:</strong> Anyone trying to break your rules (a snooping customer, stolen laptop,
                      or botnet). <strong>Trust Boundary:</strong> Any seam where control changes hands (browser to
                      server, or server to database).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      CIA Goals &amp; AAA Checks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>CIA Triad:</strong> Keep data secret (<em>Confidentiality</em>), unaltered (
                      <em>Integrity</em>), and reachable (<em>Availability</em>). <strong>AAA:</strong> Prove who called
                      (<em>Authentication</em>), check what they may do (<em>Authorization</em>), and record who did
                      what (<em>Auditing</em>).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If you are starting Computer Security cold, read the diagram above from left to right. Imagine a tiny
                online receipt app with just three boxes: <strong>Alice&apos;s Browser</strong>, a{' '}
                <strong>Receipt Server</strong>, and a <strong>Payments Database</strong> storing two rows:{' '}
                <code>#42 Alice: $50</code> and <code>#43 Bob: $900</code>.
              </p>
              <p>
                Notice the two red dashed vertical lines labeled <strong>TRUST BOUNDARY</strong>. The server cannot
                blindly trust bytes coming from Alice&apos;s browser because Alice controls that browser—she can edit
                any URL, cookie, or request body. Likewise, the database sits behind a second trust boundary so random
                internet traffic can never query tables directly.
              </p>
              <p>
                Now look at the three colored cards across the bottom. Every everyday attack falls into one of three
                goals known as the <strong>CIA Triad</strong>: (1) reading Bob&apos;s private receipt breaks{' '}
                <strong>Confidentiality</strong>; (2) changing a $50 payment to $5 breaks <strong>Integrity</strong>;
                (3) flooding the server so real customers cannot check out breaks <strong>Availability</strong>. The
                Receipt Server prevents these using three concrete checks called <strong>AAA</strong>: verify who Alice
                is (<strong>Authentication</strong>), check that Alice owns receipt <code>#42</code> and not{' '}
                <code>#43</code> (<strong>Authorization</strong>), and write a tamper-evident log entry (
                <strong>Auditing</strong>).
              </p>
            </>
          ),
        },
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
                Now that you have seen the receipt app diagram on Slide 1, this slide turns that intuition into a
                repeatable formula. Read the three steps inside the derivation box from top to bottom.
              </p>
              <p>
                <strong>Step 1</strong> lists the three guarantees you must state in plain sentences before picking any
                defense: which data stays secret (<strong>Confidentiality</strong>), which records cannot be secretly
                altered (<strong>Integrity</strong>), and what must keep responding (<strong>Availability</strong>).
                <strong>Step 2</strong> asks you to combine Assets, Adversary Capabilities (e.g., an anonymous user on
                the internet vs. a rogue insider with database access), and Trust Boundaries. Asking &ldquo;is this
                encrypted disk secure?&rdquo; is meaningless until you name the adversary: encryption stops a thief who
                steals a powered-off laptop, but does nothing if malware runs inside your unlocked root shell.
              </p>
              <p>
                <strong>Step 3</strong> gives a small worked comparison for Risk. Suppose Bug A has a{' '}
                <strong>1-in-10</strong> yearly chance (<code>0.1</code>) of exposing <strong>1 customer</strong>
                &apos;s receipt (impact <code>$1,000</code>), so its expected risk is <code>0.1 × $1,000 = $100</code>.
                Bug B has a <strong>1-in-100</strong> chance (<code>0.01</code>) of exposing{' '}
                <strong>10,000 customers</strong> (impact <code>$10,000,000</code>), giving{' '}
                <code>0.01 × $10,000,000 = $100,000</code>. Even though Bug B is 10× rarer, its massive{' '}
                <strong>Blast Radius</strong> makes it 1,000× more urgent to fix.
              </p>
              <Callout kind="invariant" title="Don't Confuse Authentication With Authorization">
                A valid login or certificate proves <em>who</em> the caller is (<strong>Authentication</strong>), not{' '}
                <em>what</em> they may modify (<strong>Authorization</strong>). In our receipt app, checking only
                &ldquo;is Alice logged in?&rdquo; without checking &ldquo;does Alice own receipt #43?&rdquo; is how
                real-world object-level data leaks happen.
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
          title: 'Saltzer & Schroeder (1975): Eight Design Principles for Kernels & Clouds',
          subtitle: 'Tracing Fail-Safe Defaults, Complete Mediation, Least Privilege, Separation of Privilege, and more',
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
                    label: 'Separation of Privilege',
                    summary: 'Require multiple independent conditions or keys (e.g., MFA or two-person approval) before unlocking critical actions.',
                    status: 'ok',
                    state: {
                      'Default Posture': 'DENY (allowlist-only)',
                      'Access Mediation': 'Checked on EVERY read/write',
                      'Process Privilege': '2 independent keys required',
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
                Jerome Saltzer and Michael Schroeder published their eight classic protection principles in 1975, and
                almost every modern cloud or kernel breach still violates at least one of them. Walk down the five
                steps in the state trace above to watch how each rule mutates a request lifecycle:
              </p>
              <p>
                Start at <strong>Fail-Safe Defaults</strong>: the policy engine begins at <code>DENY</code>, so any
                unrecognized request or typo fails closed instead of accidentally letting everyone in. At{' '}
                <strong>Complete Mediation</strong>, the system checks current permissions on <em>every</em> read and
                write—not just once at login. (Notice a classic systems trade-off: standard UNIX/POSIX{' '}
                <code>open()</code> checks permissions once when opening a file, so later <code>read()</code> calls on
                that open file handle keep working even after permissions are revoked! Cloud APIs fix that with
                short-lived tokens.)
              </p>
              <p>
                At <strong>Least Privilege</strong>, the worker drops broad administrator rights immediately after
                startup and keeps only <code>read(tenant_A)</code>. At <strong>Separation of Privilege</strong>, high-stakes
                actions require two independent checks—such as Multi-Factor Authentication (MFA, e.g., password plus
                hardware key) or two-person deploy approval. Finally, compare the red <strong>Broken Counterexample</strong>{' '}
                row at the bottom: a blocklist default combined with stale login-time permissions and wildcard{' '}
                <code>*:*</code> rights guarantees a single bug leaks revoked data.
              </p>
              <p>
                The two bottom cards round out the remaining four principles: keep security code small enough to audit
                (<strong>Economy of Mechanism</strong>), avoid sharing mutable state or CPU caches across tenants (
                <strong>Least Common Mechanism</strong>), keep controls usable so engineers do not bypass them (
                <strong>Psychological Acceptability</strong>), and assume attackers know your design so only keys stay
                secret (<strong>Open Design</strong>).
              </p>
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
                Look at the horizontal log-scale bar chart above. Every bar measures the <strong>Trusted Computing Base
                (TCB)</strong> in Source Lines of Code (<code>SLOC</code>)—meaning all the code that <em>must</em> be
                bug-free for your security boundary to hold. Because the chart defaults to a base-10 log scale, each
                step right is a <strong>10× jump</strong> in code you have to trust!
              </p>
              <p>
                At the top, the formally verified <code>seL4</code> microkernel needs only <code>~9,300 SLOC</code> in
                its trusted core, small enough for mathematical proofs. A privilege-separated daemon like OpenSSH
                (splitting complex packet parsing into an unprivileged child process) keeps its privileged monitor around{' '}
                <code>10k–20k SLOC</code>. Rust&apos;s Firecracker microVM monitor sits around <code>~50,000 SLOC</code>.
                By contrast, a monolithic OS kernel puts roughly <code>30 million SLOC</code>—every driver, filesystem,
                and network parser—into the same privileged Ring 0 space, so a single driver bug can compromise the
                entire machine.
              </p>
              <p>
                Keep these three words distinct: the <strong>TCB</strong> is the core you depend on not to fail; the{' '}
                <strong>Attack Surface</strong> is every door where untrusted input can enter (open ports, file parsers,
                system calls); and the <strong>Blast Radius</strong> is how much gets damaged when one layer fails.
                Moving risky parsers outside the TCB protects the core even when an outer parser is exploited.
              </p>
              <Callout kind="production" title="OpenSSH Privilege Separation">
                Provos, Friedl &amp; Honeyman (USENIX Security 2003) split OpenSSH <code>sshd</code> into an
                unprivileged pre-authentication network child (handling complex untrusted packet parsing) and a tiny
                privileged monitor talking over a narrow pipe. Remote memory bugs in the parser cannot steal host keys
                or spawn root shells directly.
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
        'Systematically enumerate threats across Data Flow Diagrams with STRIDE, model attacker economics using AND/OR Attack Trees, and separate Defense-in-Depth from Security by Obscurity.',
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
                Read the <strong>Data Flow Diagram (DFD)</strong> across the middle row from left to right. It is the
                same web-app shape from Slide 1, expanded by one hop: <strong>Browser Client</strong> →{' '}
                <strong>API Gateway</strong> → <strong>Billing Worker</strong> → <strong>Ledger Database</strong>. Notice
                the two red dashed vertical lines: <code>BOUNDARY 1</code> marks untrusted internet traffic entering
                your system, and <code>BOUNDARY 2</code> marks compute processes accessing high-sensitivity financial
                records.
              </p>
              <p>
                Microsoft engineers Praerit Garg and Loren Kohnfelder created <strong>STRIDE</strong> in 1999 so teams
                stop guessing threats from memory and instead inspect <em>every</em> boundary crossing using six
                categories (shown in the top and bottom cards): <strong>S</strong>poofing (pretending to be another user),{' '}
                <strong>T</strong>ampering (modifying bytes in transit or storage), <strong>R</strong>epudiation
                (denying an action because logs are missing), <strong>I</strong>nformation Disclosure (leaking private
                data), <strong>D</strong>enial of Service (overloading resources), and <strong>E</strong>levation of
                Privilege (a worker gaining admin rights).
              </p>
              <p>
                In practice, walk each element systematically: external callers raise <em>Spoofing</em> and{' '}
                <em>Repudiation</em> concerns; network arrows crossing a boundary face <em>Tampering</em>,{' '}
                <em>Information Disclosure</em>, and <em>DoS</em>; databases face <em>Tampering</em>,{' '}
                <em>Disclosure</em>, <em>DoS</em>, and <em>Repudiation</em> if logs are editable; and processes like the
                Billing Worker must be checked against all six letters.
              </p>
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
                Walk through the three-step <strong>Attack Tree</strong> derivation above to see why attackers think
                like bargain hunters. The root goal is stealing the customer ledger. There are two ways to reach it:
                <strong>Branch A</strong> (phishing an admin Virtual Private Network, or VPN, credential for{' '}
                <code>$500</code>) <em>OR</em> <strong>Branch B</strong> (exploiting the public API for{' '}
                <code>$8,000</code> <em>AND</em> pivoting laterally to the database for <code>$7,000</code>).
              </p>
              <p>
                Step 2 evaluates the <strong>AND</strong> branch by <em>adding</em> costs because the attacker must
                defeat both sequential locks: <code>$8,000 + $7,000 = $15,000</code>. If two barriers are truly
                independent with failure probabilities <MathFormula tex="p_1" /> and <MathFormula tex="p_2" />, the
                combined probability also drops sharply to <MathFormula tex="p_1 \cdot p_2" />. (Watch out for shared
                passwords or single points of failure: correlated failures collapse back to{' '}
                <MathFormula tex="P(A \land B) \approx P(A)" />!)
              </p>
              <p>
                Step 3 reveals the punchline: an <strong>OR</strong> root takes the <em>minimum</em> cost across all
                available paths, so <code>min($500, $15,000) = $500</code>. Even if your team spends a quarter raising
                the API exploit cost to <code>$50,000</code>, real attackers still walk through the <code>$500</code>{' '}
                phishing leaf. Always find and eliminate the cheapest OR branch first.
              </p>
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
                Compare the four bars in the linear-scale chart above. Every bar assumes an attacker has already
                landed <em>one</em> initial foothold—a stolen developer token, a buggy plugin, or a leaked URL—and asks
                what percentage of your customer fleet is now exposed.
              </p>
              <p>
                The top two bars both reach <strong>100% fleet compromise</strong>. <em>Security by Obscurity</em>{' '}
                (hiding an unauthenticated <code>/internal-admin-v2</code> URL) fails catastrophically the instant one
                log file or browser history leaks that path, violating Auguste Kerckhoffs&apos;s 1883 principle that a
                system must remain secure even when its design is public. A <em>Single Perimeter Gate</em> (hardened VPN
                edge, flat internal network) looks strong from outside, but once inside, shared database keys expose
                every tenant at once.
              </p>
              <p>
                The third bar adds layered checks (<em>Defense-in-Depth</em>), cutting exposure to ~45%, but a single
                shared database remains a single point of failure. The bottom bar shows <strong>Cell-Based
                Compartmentalization</strong>: splitting customers into 10 independent cells—each with its own compute
                pool, database, and encryption keys—caps even a total cell breach at <strong>10%</strong>. Treat
                blast radius as a hard engineering budget just like latency Service Level Objectives (SLOs).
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
