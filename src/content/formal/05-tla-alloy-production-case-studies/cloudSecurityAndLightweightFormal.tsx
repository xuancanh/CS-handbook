import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { FormalProductionCaseLab } from './labs/FormalProductionCaseLab';

function AlloyIamGraphSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Alloy relational graph finding a 3-hop AssumeRole privilege cycle and cross-tenant Access Control List leak within scope 5"
    >
      <defs>
        <marker id="al-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="al-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Alloy Relational Check: 3-Hop AssumeRole Cycle &amp; Cross-Tenant Access Control List (ACL) Leak
      </text>

      {/* Tenant A Boundary */}
      <rect x="26" y="46" width="490" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeDasharray="4 3" />
      <text x="38" y="63" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Tenant A Trust Boundary
      </text>

      {/* Principal U_A */}
      <rect x="40" y="82" width="110" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="95" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        User_A
      </text>
      <text x="95" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        tenant = TenantA
      </text>

      <line x1="150" y1="106" x2="188" y2="106" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#al-arr)" />
      <text x="169" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        holds
      </text>

      {/* Role DevRole */}
      <rect x="194" y="82" width="120" height="48" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="254" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        DevRole
      </text>
      <text x="254" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        assume -&gt; Audit
      </text>

      <line x1="314" y1="106" x2="352" y2="106" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#al-arr)" />
      <text x="333" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        assume
      </text>

      {/* Role AuditRole */}
      <rect x="358" y="82" width="136" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="426" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AuditRole
      </text>
      <text x="426" y="118" textAnchor="middle" fontSize="8.6" fill="var(--warn)">
        cycle or cross-trust!
      </text>

      {/* Cross-tenant leak edge */}
      <line x1="494" y1="106" x2="548" y2="106" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#al-err)" />
      <text x="521" y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ^assume
      </text>

      {/* Tenant B Boundary */}
      <rect x="554" y="46" width="236" height="104" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="568" y="63" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Tenant B (Unintended Target!)
      </text>
      <rect x="572" y="80" width="200" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="672" y="101" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        TenantB_AdminRole -&gt; BucketB
      </text>
      <text x="672" y="119" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        SAT counterexample found in scope 5
      </text>

      {/* Alloy Assertion Box */}
      <rect x="26" y="162" width="764" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="181" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        assert NoCyclesOrCrossTenant {'{'} no (iden &amp; ^assume) and all u: User, b: Bucket | b in u.holds.*assume.acl =&gt; u.tenant = b.owner {'}'}
      </text>
      <text x="40" y="197" fontSize="8.8" fill="var(--text-muted)">
        Alloy compiles transitive closure (^assume) + set inclusion into Boolean Satisfiability (SAT) and prints this 4-atom witness.
      </text>
    </svg>
  );
}

function AwsFormalRoiSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Production Formal Methods spectrum comparing Design-Level TLA+ and Alloy, SMT Policy Verification in Zelkova, and Implementation-Level P, Ivy, and Rust Stateright"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Production Verification Landscape: Matching Formal Tool to Engineering Return on Investment (ROI)
      </text>

      {/* Column 1: Design Level */}
      <rect x="26" y="46" width="244" height="152" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="148" y="67" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Protocol &amp; Architecture Core
      </text>
      <text x="148" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        TLA+ / TLC  &amp;  Alloy
      </text>
      <text x="148" y="106" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Target: 200-line consensus, locks,
      </text>
      <text x="148" y="120" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        failover, and IAM graph topologies
      </text>
      <rect x="38" y="136" width="220" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="148" y="155" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        AWS CACM 2015 Proof Point:
      </text>
      <text x="148" y="171" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Caught deep S3, DynamoDB &amp; EBS bugs
      </text>

      {/* Column 2: Policy & Config SMT */}
      <rect x="288" y="46" width="244" height="152" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="410" y="67" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        2. Push-Button Config &amp; Security
      </text>
      <text x="410" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AWS Zelkova (Z3 / CVC4 SMT)
      </text>
      <text x="410" y="106" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Target: JSON IAM policies, S3 ACLs,
      </text>
      <text x="410" y="120" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        VPC routing &amp; network reachability
      </text>
      <rect x="300" y="136" width="220" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="410" y="155" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Zero Annotation Burden:
      </text>
      <text x="410" y="171" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        1B+ daily checks via Continuous CI
      </text>

      {/* Column 3: Implementation Level */}
      <rect x="550" y="46" width="244" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="672" y="67" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Code-Integrated Verification
      </text>
      <text x="672" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P  ·  Ivy  ·  Stateright (Rust)
      </text>
      <text x="672" y="106" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Target: Production state machines,
      </text>
      <text x="672" y="120" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        shard managers &amp; storage nodes
      </text>
      <rect x="562" y="136" width="220" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="672" y="155" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Eliminates Spec-Code Drift:
      </text>
      <text x="672" y="171" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Verify actual runnable Actor code!
      </text>
    </svg>
  );
}

const ZELKOVA_PYTHON_CODE = `from z3 import BitVec, BitVecVal, String, PrefixOf, And, Not, Or, Solver, sat

# Request tuple over unbounded strings + 32-bit IPv4 addresses
action   = String("action")
resource = String("resource")
src_ip   = BitVec("src_ip", 32)

def in_cidr(ip, base_u32, prefix_len):
    mask = BitVecVal((0xFFFFFFFF << (32 - prefix_len)) & 0xFFFFFFFF, 32)
    return (ip & mask) == (BitVecVal(base_u32, 32) & mask)

# Reference Policy P_ref: Allow prod-* from 10.0.0.0/16, Deny prod-keys/*
p_ref = And(
    action == "s3:GetObject",
    PrefixOf("arn:aws:s3:::prod-", resource),
    in_cidr(src_ip, 0x0A000000, 16),                  # 10.0.0.0/16
    Not(PrefixOf("arn:aws:s3:::prod-keys/", resource)) # Explicit Deny wins
)

# Refactored Policy P_new: Widened to 10.0.0.0/8 + typo in Deny prefix!
p_new = And(
    action == "s3:GetObject",
    PrefixOf("arn:aws:s3:::prod-", resource),
    in_cidr(src_ip, 0x0A000000, 8),                   # 10.0.0.0/8
    Not(PrefixOf("arn:aws:s3:::prod-logs/", resource))
)

s = Solver()
s.add(And(p_new, Not(p_ref))) # Check if P_new allows any request P_ref denies
if s.check() == sat:
    print("ESCALATION WITNESS:", s.model())`;

const STATERIGHT_RUST_CODE = `use stateright::{actor::*, Model, Property};

#[derive(Clone, Debug, Eq, Hash, PartialEq)]
struct StorageState { last_token: u64, value: u8 }

#[derive(Clone, Debug, Eq, Hash, PartialEq)]
enum Msg { Write { token: u64, val: u8 } }

struct FencedStorage;
impl Actor for FencedStorage {
    type Msg = Msg;
    type State = StorageState;

    fn on_start(&self, _id: Id, _o: &mut Out<Self>) -> Self::State {
        StorageState { last_token: 0, value: 0 }
    }

    fn on_msg(&self, _id: Id, state: &mut Cow<Self::State>, _src: Id, msg: Self::Msg, _o: &mut Out<Self>) {
        if let Msg::Write { token, val } = msg {
            if token > state.last_token { // Monotonic fencing guard
                state.to_mut().last_token = token;
                state.to_mut().value = val;
            }
        }
    }
}
// Property::always("monotonic_token", |_, s| s.history_never_regresses_token())`;

export const cloudSecurityAndLightweightFormalTopic: Topic = {
  id: 'cloud-security-lightweight-formal',
  number: '8.2',
  title: 'Cloud Security Policies & Production Lightweight Formal Methods',
  summary:
    'Contrast Alloy relational graph checks for Identity and Access Management (IAM) role cycles against Amazon Web Services (AWS) Zelkova Satisfiability Modulo Theories (SMT) semantic policy diffing, examine real-world Return on Investment (ROI) with TLA+, P, Ivy, and Rust Stateright, and run the interactive FormalProductionCaseLab.',
  status: 'ready',
  sections: [
    {
      id: 'alloy-iam-vs-aws-zelkova',
      number: '8.2.1',
      title: 'IAM Role Cycles in Alloy vs. AWS Zelkova SMT Policy Diffs',
      depth: 'mechanism',
      summary:
        'Use Alloy transitive closure to catch multi-hop Identity and Access Management (IAM) role delegation cycles and cross-tenant Access Control List (ACL) leaks, then contrast with AWS Zelkova SMT semantic Allow/Deny equivalence checking.',
      prerequisites: ['Topic 8.1 (State-Machine Invariants & Counterexamples)'],
      terms: [
        'Identity and Access Management (IAM)',
        'Access Control List (ACL)',
        'Role-Based Access Control (RBAC)',
        'AWS Zelkova',
        'Policy Subsumption',
      ],
      slides: [
        {
          id: 'alloy-iam-cycles-cross-tenant',
          title: 'Alloy Structural Verification: IAM Role Cycles & Cross-Tenant ACL Leaks',
          subtitle:
            'Using relational First-Order Logic and transitive closure (^assume) in Alloy to expose multi-hop privilege escalation paths in Role-Based Access Control (RBAC)',
          tag: 'Basics -> Mechanisms',
          fragments: 2,
          takeaway:
            'Alloy excels at graph-structural invariants over bounded entities—catching 3-hop AssumeRole cycles and cross-tenant Access Control List (ACL) leaks via Boolean Satisfiability (SAT) compilation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AlloyIamGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Graph Traversal Catches What Reviews Miss</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every individual <strong>Identity and Access Management (IAM)</strong> role policy may look
                      harmless in isolation. Yet composing <code>DevRole -&gt; AuditRole -&gt; TenantB_AdminRole</code>{' '}
                      through Alloy&apos;s transitive closure operator (<code>^assume</code>) reveals a hidden
                      cross-tenant <strong>Access Control List (ACL)</strong> bridge in milliseconds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Where Alloy Hits Its Ceiling</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Alloy&apos;s Kodkod engine compiles bounded relations (scope 5–10 atoms) down to{' '}
                      <strong>Boolean Satisfiability (SAT)</strong>. That is ideal for finite trust graphs, but awkward
                      for infinite string wildcards (<code>arn:aws:s3:::prod-*</code>) or 32-bit/128-bit{' '}
                      <strong>Internet Protocol (IP)</strong> subnet masks—which belong to <strong>SMT</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the Alloy diagram above and trace the arrows across both tenant boundaries. Individually,
                every policy statement looks mundane: <code>User_A</code> holds <code>DevRole</code>,{' '}
                <code>DevRole</code> may assume <code>AuditRole</code>, and somewhere else an overly permissive trust
                edge connects <code>AuditRole</code> to <code>TenantB_AdminRole</code> inside Tenant B. Reading any
                single JSON document in a pull request will rarely jump out as dangerous, yet composing those edges
                through Alloy&apos;s transitive closure operator (<code>^assume</code>) exposes the full four-atom path
                to <code>BucketB</code> in milliseconds.
              </p>
              <p>
                Remember that <strong>Alloy</strong> is a relational modeling tool that compiles bounded sets of atoms
                (such as scope 5) into a Boolean Satisfiability (SAT) formula. Under the Small-Scope Hypothesis, most
                structural access-control flaws—cycles, confused-deputy bridges, and missing isolation edges—show up
                with only four to six principals and roles. Once the problem shifts from graph shape to unbounded string
                wildcards or 32-bit IP subnet masks, SAT bit-blasting becomes clunky, which is why the very next slide
                hands those predicates to an SMT solver.
              </p>
              <Callout kind="invariant" title="Checking Role Acyclicity & Confused-Deputy Isolation">
                In Alloy, <code>no (iden &amp; ^assume)</code> forbids any non-empty chain of role assumptions from
                looping back to its starting role, while{' '}
                <code>all u: User, b: Bucket | b in u.holds.*assume.acl =&gt; u.tenant = b.owner</code> enforces strict
                tenant isolation across arbitrary delegation depths.
              </Callout>
            </>
          ),
          terms: [
            'Identity and Access Management (IAM)',
            'Access Control List (ACL)',
            'Role-Based Access Control (RBAC)',
          ],
          references: [
            {
              label: 'Software Abstractions: Logic, Language, and Analysis',
              authors: 'Daniel Jackson',
              venue: 'MIT Press (Revised Edition)',
              year: 2012,
            },
          ],
        },
        {
          id: 'aws-zelkova-smt-semantic-diff',
          title: 'AWS Zelkova: SMT Semantic Policy Diffing (Allow / Deny Equivalence)',
          subtitle:
            'Amazon Web Services (AWS) Zelkova translates JavaScript Object Notation (JSON) IAM and Simple Storage Service (S3) policies into Z3 Satisfiability Modulo Theories (SMT) formulas',
          tag: 'Internals -> SOTA',
          fragments: 2,
          takeaway:
            'Semantic policy equivalence checks both directions: P_new ∧ ¬P_ref is UNSAT (no privilege escalation) AND P_ref ∧ ¬P_new is UNSAT (no accidental breakage), across all regex Amazon Resource Names (ARNs) and CIDR IP masks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Zelkova-Style Z3 Policy Diff: BitVec(32) CIDR Masks + String Prefix ARNs"
                filename="zelkova_diff.py"
                language="python"
                code={ZELKOVA_PYTHON_CODE}
                steps={[
                  {
                    title: 'Symbolic Request Tuple',
                    lines: [4, 5, 6],
                    tag: 'Unbounded',
                    explanation:
                      'Instead of testing 50 sample JSON requests, Z3 declares symbolic variables over ALL strings (action, resource ARN) and ALL 2^32 IPv4 addresses (src_ip).',
                  },
                  {
                    title: 'CIDR Bitmask Encoding',
                    lines: [8, 9, 10],
                    tag: 'QF_BV(32)',
                    explanation:
                      'Classless Inter-Domain Routing (CIDR) blocks like 10.0.0.0/16 compile into exact 32-bit BitVec masks—zero finite-scope approximation.',
                  },
                  {
                    title: 'Explicit Deny Precedence',
                    lines: [13, 14, 15, 16, 17],
                    tag: 'Semantics',
                    explanation:
                      'AWS IAM semantics require Allow AND NOT ExplicitDeny. Zelkova encodes wildcard ARNs using Deterministic Finite Automaton (DFA) / String prefix constraints.',
                  },
                  {
                    title: 'Escalation Query (P_new ∧ ¬P_ref)',
                    lines: [27, 28, 29, 30],
                    tag: 'Z3 Check',
                    explanation:
                      'If Z3 returns UNSAT, P_new grants zero new privileges. Here, SAT yields an exact witness request (10.99.4.12 accessing prod-keys/...).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Text/AST Diffing Fails on Cloud Policies</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Splitting one wildcard statement into two, rewriting <code>NotAction</code> with De Morgan&apos;s
                      laws, or overlapping <strong>Classless Inter-Domain Routing (CIDR)</strong> blocks changes syntax
                      completely while preserving semantics—or silently opens one IP slice. <strong>Zelkova</strong>{' '}
                      diffs <em>meaning</em>, not <strong>JavaScript Object Notation (JSON)</strong> lines.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Portfolio SMT Solving at Cloud Scale</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      As Neha Rungta (CAV 2022) documented, Zelkova processes over a billion <strong>SMT</strong>{' '}
                      queries daily behind AWS IAM Access Analyzer and <strong>Simple Storage Service (S3)</strong>{' '}
                      Block Public Access by running a portfolio of solvers (<strong>Z3</strong>, CVC4, and custom
                      automata solvers) in parallel.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>zelkova_diff.py</code> step by step to see why <strong>SMT</strong> (Satisfiability
                Modulo Theories—automated solvers such as Z3 that decide logical formulas directly over strings,
                bitvectors, and arithmetic rather than finite atom scopes) powers cloud security at AWS scale. Lines 4–6
                declare a single symbolic request tuple covering all possible action names, Amazon Resource Name (ARN)
                strings, and all <MathFormula tex="2^{32}" /> IPv4 addresses. Next, <code>in_cidr</code> converts each
                CIDR block into an exact 32-bit bitmask, while <code>PrefixOf</code> encodes wildcard resource matching
                and <code>Not(PrefixOf(...))</code> captures AWS&apos;s rule that an explicit Deny always overrides Allow.
              </p>
              <p>
                To compare a refactored policy <MathFormula tex="P_{\text{new}}" /> against its baseline{' '}
                <MathFormula tex="P_{\text{ref}}" />, Zelkova runs two complementary solver checks instead of testing
                sample requests. First, proving no privilege escalation (subsumption) requires{' '}
                <MathFormula tex="\text{UNSAT}(P_{\text{new}} \land \neg P_{\text{ref}})" />—meaning no request exists
                that the new policy allows while the old policy denied. Second, proving no accidental breakage requires{' '}
                <MathFormula tex="\text{UNSAT}(P_{\text{ref}} \land \neg P_{\text{new}})" />. In our snippet, Z3
                immediately returns <code>SAT</code> and prints a concrete witness request from{' '}
                <code>10.99.4.12</code> targeting <code>prod-keys/...</code>, catching both the widened{' '}
                <code>/8</code> subnet and the typo in the Deny prefix in one pass.
              </p>
            </>
          ),
          terms: ['AWS Zelkova', 'Policy Subsumption'],
          references: [
            {
              label: 'Semantic-based Automated Reasoning for AWS Access Policies using SMT',
              authors: 'John Backes, Pauline Bolignano, Byron Cook, Catherine Dodge, Andrew Gacek, Kasper Luckow, Neha Rungta, Oksana Tkachuk, Carsten Varming',
              venue: 'FMCAD',
              year: 2018,
            },
            {
              label: 'A Billion SMT Queries a Day',
              authors: 'Neha Rungta',
              venue: 'CAV',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-alloy-vs-zelkova',
          title: 'Diagnostic Check: Choosing Alloy vs. Zelkova SMT',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Use Alloy for bounded relational graph topology (role assumption cycles, cross-tenant trust edges) and Zelkova-style SMT for unbounded string/regex ARNs and BitVec CIDR IP policy equivalence.',
          visual: (
            <CheckQuestion
              scenario="A security architect faces two tasks: (Task 1) verify that no sequence of up to 5 cross-account Role assumptions can bridge Tenant A to Tenant B, and (Task 2) prove that a refactored S3 bucket policy with regex Amazon Resource Names (ARNs) and IPv4 CIDR masks grants zero extra permissions over the old policy."
              prompt="Which pairing of formal verification tools matches each task's underlying logic?"
              options={[
                {
                  id: 'a',
                  label: 'Task 1 -> Alloy (relational transitive closure ^assume); Task 2 -> SMT / Zelkova (String DFA + BitVec32)',
                  detail: 'Alloy handles relational graph reachability natively; SMT handles unbounded strings and 32-bit IP bitmasks without finite-scope truncation.',
                },
                {
                  id: 'b',
                  label: 'Task 1 -> Z3 BitVec(32); Task 2 -> Explicit-state TLA+ BFS with fairness',
                  detail: 'TLA+ is designed for temporal concurrent state transitions, not static regex/CIDR equivalence across 2^32 IPs.',
                },
                {
                  id: 'c',
                  label: 'Task 1 -> Unit tests on 10 sample users; Task 2 -> Alloy scope 4',
                  detail: 'Alloy scope 4 cannot exhaustively represent 2^32 IP addresses or arbitrary ARN strings.',
                },
                {
                  id: 'd',
                  label: 'Both tasks require Crash Hoare Logic (CHL) in Coq',
                  detail: 'Crash Hoare Logic verifies disk persistence across power loss, not IAM delegation graphs or policy diffing.',
                },
              ]}
              correctId="a"
              explanation="Task 1 is a bounded graph-reachability and cycle question over roles and tenants—Alloy expresses transitive closure (^assume) directly and compiles to SAT. Task 2 compares infinite sets of ARN strings and 2^32 IPv4 addresses—AWS Zelkova solves this with SMT String/Automata and BitVec theories."
            />
          ),
          notes: (
            <>
              <p>
                Effective formal engineering always begins by matching the verification engine to the shape of the
                question. Task 1 asks whether a directed graph of role assumptions contains a multi-hop path crossing
                from Tenant A to Tenant B—Alloy expresses transitive closure (<code>^assume</code>) directly and finds a
                minimal witness graph via SAT. Task 2 compares infinite sets of ARN strings and{' '}
                <MathFormula tex="2^{32}" /> IPv4 addresses—a domain where finite-scope Alloy or sample unit tests leave
                massive blind spots, whereas Zelkova-style Z3 SMT handles String automata and 32-bit BitVec masks
                exactly. Meanwhile, TLA+/TLC targets temporal interleavings, and Crash Hoare Logic targets disk-crash
                persistence proofs rather than IAM rules.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'industry-roi-p-ivy-stateright',
      number: '8.2.2',
      title: 'Industry ROI: AWS TLA+ (CACM 2015), P, Ivy & Rust Stateright',
      depth: 'sota',
      summary:
        'Examine real-world Return on Investment (ROI) from Amazon Web Services (AWS) S3/DynamoDB TLA+ adoption and trace 2024-2026 State-of-the-Art (SOTA) tools—P, Ivy, and Rust Stateright—that verify production implementations directly.',
      prerequisites: ['Section 8.2.1 (Formal Tool Selection)'],
      terms: [
        'Return on Investment (ROI)',
        'Spec-to-Code Drift',
        'P State-Machine Language',
        'Ivy Inductive Verification',
        'Stateright (Rust Model Checker)',
        'Deterministic Simulation Testing (DST)',
      ],
      slides: [
        {
          id: 'aws-tla-roi-cacm-2015',
          title: 'Industry ROI: How AWS Verified S3, DynamoDB & EBS with TLA+',
          subtitle:
            'Lessons from Newcombe et al. (Communications of the ACM, 2015) across Simple Storage Service (S3), DynamoDB, and Elastic Block Store (EBS)',
          tag: 'Advanced Trade-Offs -> Staff ROI',
          fragments: 2,
          takeaway:
            'Formal specification pays off not only by catching 35-step replication bugs before production outages, but by letting teams safely ship aggressive performance optimizations with mathematical confidence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AwsFormalRoiSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Finding the Bugs Testing Missed</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Newcombe et al. (CACM 2015), AWS engineers modeled core protocols of <strong>S3</strong>,{' '}
                      <strong>DynamoDB</strong> replication, <strong>Elastic Block Store (EBS)</strong> volume
                      management, and an internal distributed lock manager in <strong>Temporal Logic of Actions Plus (TLA+)</strong>.
                      Model checking caught multi-step race bugs—including a 35-step DynamoDB replication bug—that had
                      survived design reviews and test suites.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Staff Rule: Model the 200-Line Core, Not the Service</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      High <strong>Return on Investment (ROI)</strong> comes from scoping the model strictly to the
                      concurrency/failure state machine (elections, leases, fencing, recovery) and running checks in{' '}
                      <strong>Continuous Integration (CI)</strong>—never from modeling JSON serialization or HTTP
                      boilerplate.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three columns of the landscape diagram from left to right as a maturity ladder for engineering
                return on investment. Column 1 covers protocol and architecture cores—small, 200-line state machines in
                TLA+ or Alloy where AWS engineers famously caught deep multi-step replication bugs in S3, DynamoDB, and
                EBS long before production deployment (Newcombe et al., CACM 2015). Column 2 covers push-button security
                and configuration verification such as AWS Zelkova, which runs over a billion SMT checks a day in CI
                with zero manual proof annotations. Column 3 pushes verification directly into runnable implementation
                code via P, Ivy, and Rust Stateright.
              </p>
              <p>
                A surprising finding from the AWS CACM 2015 report was that formal modeling did not slow teams down—it
                actually <em>accelerated</em> aggressive performance work. Whenever engineers wanted to shrink lock
                scopes or drop a synchronous barrier for lower latency, TLC immediately confirmed whether the shortcut
                preserved safety or generated a concrete counterexample showing why the optimization broke.
              </p>
              <Callout kind="production" title="Overcoming the Spec-to-Code Gap">
                Even a rock-solid TLA+ spec cannot protect production forever if engineers modify the C++, Java, or Rust
                implementation without updating the model. Eliminating that spec-to-code drift is exactly why modern
                teams combine design specs with the code-integrated tools shown on the next slide.
              </Callout>
            </>
          ),
          terms: ['Return on Investment (ROI)', 'Spec-to-Code Drift'],
          references: [
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Chris Newcombe, Tim Rath, Fan Zhang, Bogdan Munteanu, Marc Brooker, Michael Deardeuff',
              venue: 'Communications of the ACM (CACM)',
              year: 2015,
            },
          ],
        },
        {
          id: 'sota-p-ivy-stateright-rust',
          title: 'Closing the Spec-to-Code Gap: P, Ivy & Rust Stateright',
          subtitle:
            '2024–2026 State-of-the-Art (SOTA) systems verify runnable implementation code directly via model checking, inductive invariants, and Deterministic Simulation Testing (DST)',
          tag: '2024-2026 SOTA -> Implementation Verification',
          fragments: 2,
          takeaway:
            'Modern systems eliminate TLA+-to-code translation drift: P compiles verified state machines to C/Java (powering S3 strong consistency), Ivy verifies EPR inductive invariants, and Stateright model-checks production Rust Actors directly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Stateright (Rust): Model-Checking Production Actor Code Against Safety Properties"
                filename="fenced_storage.rs"
                language="rust"
                code={STATERIGHT_RUST_CODE}
                steps={[
                  {
                    title: 'Production Rust State Struct',
                    lines: [3, 4],
                    tag: 'Zero Drift',
                    explanation:
                      'Instead of writing a separate TLA+ model, Stateright inspects the exact Rust struct (last_token, value) that runs in production.',
                  },
                  {
                    title: 'Actor Message Handler',
                    lines: [10, 18, 19, 20, 21, 22, 23, 24],
                    tag: 'Execution',
                    explanation:
                      'Stateright drives the real Rust on_msg() implementation across every message reordering, drop, duplicate, and node crash.',
                  },
                  {
                    title: 'Temporal Property Check',
                    lines: [27],
                    tag: 'Verification',
                    explanation:
                      'Property::always checks safety invariants across the explored state graph and prints the exact failing message sequence if violated.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. P (AWS S3) &amp; Ivy (Inductive Protocol Proofs)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>P</strong> (Desai et al., PLDI 2013) lets engineers write asynchronous event-driven state
                      machines that model-check AND compile to production code—used heavily inside AWS S3 strong
                      consistency and EBS. <strong>Ivy</strong> (Padon et al., PLDI 2016) pairs interactive inductive
                      invariant generalization with decidable SMT to prove protocols for <em>unbounded</em> node counts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. 2024–2026 SOTA: Lightweight Formal + DST</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      As demonstrated by Amazon S3 ShardStore (Bornholt et al., SOSP 2021) and modern Rust storage
                      engines, teams now combine lightweight property-based reference models, <strong>Stateright</strong>{' '}
                      exhaustive small-cluster checks, and <strong>Deterministic Simulation Testing (DST)</strong> (seeded
                      virtual clocks + fault injection) to validate actual production binaries continuously.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look closely at the <code>fenced_storage.rs</code> walkthrough above: there is no second specification
                file that can silently fall out of sync with production. <strong>Stateright</strong> takes the exact
                Rust struct <code>StorageState</code> and calls the real <code>on_msg()</code> actor handler across
                exhaustive message reorderings, drops, duplicates, and node restarts, flagging any violation of{' '}
                <code>Property::always</code> with the shortest failing trace. Alongside it, <strong>P</strong> compiles
                verified asynchronous state machines straight into production code, while <strong>Ivy</strong> uses
                inductive invariants inside a decidable SMT fragment to prove protocol safety for unbounded cluster
                sizes rather than just three or four nodes.
              </p>
              <p>
                Because exhaustive state exploration hits state-space limits on huge systems, 2024–2026 Staff teams
                pair Stateright with <strong>Deterministic Simulation Testing (DST)</strong>—pioneered by FoundationDB
                and TigerBeetle. Stateright exhaustively checks every interleaving in small clusters (for example, three
                Raft nodes and two clients), while DST executes thousands of seeded, reproducible fault-injection runs
                over virtual clocks and simulated disks to uncover deep multi-minute recovery bugs inside the real
                production binary.
              </p>
            </>
          ),
          terms: [
            'P State-Machine Language',
            'Ivy Inductive Verification',
            'Stateright (Rust Model Checker)',
            'Deterministic Simulation Testing (DST)',
          ],
          references: [
            {
              label: 'P: Safe Asynchronous Event-Driven Programming',
              authors: 'Ankush Desai, Vivek Gupta, Ethan Jackson, Shaz Qadeer, Sriram Rajamani, Damien Zufferey',
              venue: 'ACM PLDI',
              year: 2013,
            },
            {
              label: 'Ivy: Safety Verification by Interactive Generalization',
              authors: 'Oded Padon, Kenneth L. McMillan, Aurojit Panda, Mooly Sagiv, Sharon Shoham',
              venue: 'ACM PLDI',
              year: 2016,
            },
            {
              label: 'Using Lightweight Formal Methods to Validate a Key-Value Storage Node in Amazon S3',
              authors: 'James Bornholt, Rajeev Joshi, Vytautas Astrauskas, Brendan Cully, Bernhard Kragl, et al.',
              venue: 'ACM SOSP',
              year: 2021,
            },
          ],
        },
      ],
    },
    {
      id: 'production-case-study-lab',
      number: '8.2.3',
      title: 'Interactive Production Lab & Final Synthesis',
      depth: 'sota',
      summary:
        'Explore all four Staff/Principal production verification traces interactively in FormalProductionCaseLab—Distributed Lock GC pause with/without Fencing Tokens, Raft Leader Read Lease clock-skew overlap, and AWS Zelkova IAM SMT diffs—before completing the final synthesis check.',
      prerequisites: ['Section 8.1.1–8.2.2 (Consensus, Locks, Alloy, Zelkova & Stateright)'],
      terms: ['Predict-Observe-Explain (POE)', 'Fencing Token', 'Leader Read Lease', 'SMT Policy Diff'],
      slides: [
        {
          id: 'interactive-lab-formal-prod-cases',
          title: 'Interactive Lab: Distributed Locks, Raft Leases & IAM SMT Verification',
          subtitle:
            'Predict-Observe-Explain (POE) across 4 Staff/Principal case studies: Lock + GC Pause, Monotonic Fencing Tokens, Raft Leader Lease Clock Skew (epsilon), and AWS Zelkova IAM SMT Diffs',
          tag: 'State of the Art (SOTA) · Interactive Lab',
          fragments: 0,
          takeaway:
            'Formal models unify distributed and cloud security engineering: inject the exact real-world adversary (GC pause, clock skew, or widened CIDR/ARN) and let the checker construct the minimal counterexample.',
          visual: <FormalProductionCaseLab />,
          notes: (
            <>
              <p>
                Work through all four presets of <code>FormalProductionCaseLab</code> in sequence using a disciplined
                Predict-Observe-Explain rhythm: stop at Step 0, commit to a prediction before revealing any fault, and
                then advance one step at a time to watch the minimal counterexample or proof emerge. Start with{' '}
                <strong>1. Lock + GC (No Fence)</strong> to observe how a 12-second stop-the-world pause breaks a
                10-second lease and causes Client C1 to overwrite Client C2&apos;s newer write. Switch to{' '}
                <strong>2. Lock + Fencing Token</strong> and see how the single storage guard{' '}
                <code>tok &gt; lastToken</code> rejects the stale write unconditionally, no matter how long C1 paused.
              </p>
              <p>
                Next, explore <strong>3. Raft Lease vs. Clock Skew</strong>, where differential skew of{' '}
                <MathFormula tex="2\varepsilon = 80\text{ ms}" /> beats a 50 ms lease margin and lets an old leader
                serve stale <code>X = 1</code> locally after a new leader has committed <code>X = 9</code>. Finally,
                inspect <strong>4. IAM Policy SMT Diff</strong> to watch Z3 encode CIDR bitmasks and ARN prefixes and
                emit a concrete escalation witness for <code>P_new &amp;&amp; !P_ref</code>. Notice the unifying
                pattern across every case: model the exact real-world adversary, and the checker constructs the failure
                trace for you.
              </p>
            </>
          ),
        },
        {
          id: 'check-final-prod-synthesis',
          title: 'Diagnostic Check: End-to-End Staff Formal Verification Strategy',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Final Synthesis',
          fragments: 0,
          takeaway:
            'Eliminating spec-to-code drift requires pairing high-level protocol design checks (TLA+/P) with code-level state-machine exploration (Stateright/DST) and continuous SMT checks (Zelkova) for configuration.',
          visual: (
            <CheckQuestion
              scenario="A Principal Engineer leads a new Rust distributed storage engine. The team has: (1) a 250-line Raft + lease replication protocol undergoing design changes, (2) 15,000 lines of async Rust actor code implementing the Raft state machine, and (3) multi-tenant JSON IAM access policies protecting customer buckets."
              prompt="Which verification architecture delivers the highest defect-detection ROI while preventing spec-to-code drift?"
              options={[
                {
                  id: 'a',
                  label: 'Write one monolithic TLA+ model of all 15,000 lines of Rust and JSON policies combined',
                  detail: 'TLC state-space explosion makes modeling 15k lines of Rust + unbounded JSON strings intractable.',
                },
                {
                  id: 'b',
                  label: 'Rely solely on unit tests with mocked clocks because Raft is already proven on paper',
                  detail: 'Paper proofs do not catch implementation bugs, lease skew margins, or policy typos.',
                },
                {
                  id: 'c',
                  label: 'Use TLA+ (or P) on the 250-line protocol core, Stateright + Deterministic Simulation Testing (DST) directly on the Rust Actor implementation, and Zelkova-style Z3 SMT diffing on JSON IAM policies',
                  detail: 'Each layer uses the exact right solver: TLA+/P for design, Stateright+DST to eliminate Rust code drift, and SMT for infinite-domain policies.',
                },
                {
                  id: 'd',
                  label: 'Convert every JSON IAM policy into a 2-phase commit state machine and verify with 3PC',
                  detail: 'Static Allow/Deny authorization policies are stateless predicates, not atomic commit protocols.',
                },
              ]}
              correctId="c"
              explanation="This layered Staff/Principal architecture maximizes ROI: TLA+ rapidly catches protocol-level design flaws in ~250 lines before coding; Stateright and Deterministic Simulation Testing (DST) run the actual Rust Actor code under message reordering, partitions, and clock skew so the implementation cannot drift from the spec; and Z3 SMT policy checking prevents accidental IAM privilege escalations in CI."
            />
          ),
          notes: (
            <>
              <p>
                This final synthesis question captures the core Staff/Principal architecture lesson of Chapter 8.
                Option (c) layers each tool right where its solver shines: a compact 250-line TLA+ (or P) model catches
                protocol-level design flaws before coding begins; Stateright and Deterministic Simulation Testing (DST)
                drive the actual 15,000-line Rust actor code under crashes, message drops, and clock skew so the
                implementation cannot drift away from the design; and Zelkova-style Z3 SMT diffing guards stateless JSON
                IAM policies in CI. In contrast, one monolithic TLA+ spec explodes immediately, paper proofs miss real
                implementation bugs, and 3PC does not apply to static authorization predicates.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
