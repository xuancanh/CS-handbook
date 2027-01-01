import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function ErToRelationalSvg() {
  return (
    <svg
      viewBox="0 0 780 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="ER diagram mapping strong entities Customer and Order plus weak entity OrderItem into relational tables with composite primary key (order_id, line_no)"
    >
      {/* Top Row: Conceptual ER Diagram */}
      <rect x="14" y="8" width="752" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="26" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        CONCEPTUAL ER MODEL (CHEN / CROW&apos;S-FOOT INVARIANTS)
      </text>

      {/* Customer Entity */}
      <rect x="28" y="42" width="126" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="91" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Customer
      </text>
      <text x="91" y="83" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PK: cust_id
      </text>

      {/* 1:N Edge Customer -> Order */}
      <line x1="154" y1="71" x2="294" y2="71" stroke="var(--accent)" strokeWidth="2" />
      <rect x="166" y="57" width="116" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="224" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1 : N (places)
      </text>

      {/* Order Entity */}
      <rect x="294" y="42" width="136" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="362" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Order
      </text>
      <text x="362" y="83" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PK: order_id
      </text>

      {/* Identifying 1:N Edge Order -> Weak Entity OrderItem */}
      <line x1="430" y1="71" x2="574" y2="71" stroke="var(--purple)" strokeWidth="3.2" />
      <line x1="430" y1="71" x2="574" y2="71" stroke="var(--bg-elevated)" strokeWidth="1" />
      <rect x="438" y="54" width="128" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="502" y="68" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        1 : N Identifying
      </text>
      <text x="502" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        total participation
      </text>

      {/* Weak Entity OrderItem (double border) */}
      <rect x="574" y="38" width="176" height="66" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <rect x="579" y="43" width="166" height="56" rx="5" fill="none" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="662" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        OrderItem (Weak)
      </text>
      <text x="662" y="81" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Discriminator: line_no
      </text>

      {/* Mapping Arrows Down */}
      <line x1="91" y1="122" x2="91" y2="144" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="86,142 91,150 96,142" fill="var(--accent)" />
      <line x1="362" y1="122" x2="362" y2="144" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="357,142 362,150 367,142" fill="var(--ok)" />
      <line x1="662" y1="122" x2="662" y2="144" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="657,142 662,150 667,142" fill="var(--purple)" />

      {/* Bottom Row: Relational DDL Output */}
      <rect x="18" y="152" width="214" height="94" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="172" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        customers
      </text>
      <text x="30" y="191" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        cust_id BIGINT [PK]
      </text>
      <text x="30" y="208" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        email TEXT NOT NULL UNIQUE
      </text>
      <text x="30" y="232" fontSize="9.3" fill="var(--text-muted)">
        Strong entity → standalone PK
      </text>

      <rect x="248" y="152" width="234" height="94" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="260" y="172" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        orders
      </text>
      <text x="260" y="191" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        order_id BIGINT [PK]
      </text>
      <text x="260" y="208" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        cust_id BIGINT NOT NULL [FK]
      </text>
      <text x="260" y="232" fontSize="9.3" fill="var(--text-muted)">
        1:N FK lives on the N-side table
      </text>

      <rect x="498" y="152" width="264" height="94" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="510" y="172" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        order_items
      </text>
      <text x="510" y="191" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        PK (order_id, line_no)
      </text>
      <text x="510" y="208" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        order_id [FK → orders ON DELETE CASCADE]
      </text>
      <text x="510" y="232" fontSize="9.3" fill="var(--text-muted)">
        Weak entity PK = owner FK + partial key
      </text>
    </svg>
  );
}

function EerSubtypeSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three relational mapping strategies for EER supertype Account and subtypes CheckingAccount and SavingsAccount: Single Table Inheritance, Class Table Inheritance, and Concrete Table Inheritance"
    >
      {/* Strategy 1: STI */}
      <rect x="12" y="10" width="242" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <rect x="12" y="10" width="242" height="30" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="133" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Single Table (STI)
      </text>
      <text x="24" y="58" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        accounts(id, kind, balance,
      </text>
      <text x="24" y="73" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        overdraft_limit, apy_bps)
      </text>
      <rect x="24" y="86" width="218" height="46" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="36" y="103" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 | &apos;CHK&apos; | 500 | 200 | NULL
      </text>
      <text x="36" y="120" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2 | &apos;SAV&apos; | 900 | NULL | 450
      </text>
      <text x="24" y="154" fontSize="9.5" fill="var(--ok)">
        + Zero joins; fast polymorphic reads
      </text>
      <text x="24" y="171" fontSize="9.5" fill="var(--danger)">
        - Sparse NULLs; needs CHECK rules
      </text>
      <text x="24" y="188" fontSize="9.5" fill="var(--text-muted)">
        CHECK (kind=&apos;CHK&apos; → apy IS NULL)
      </text>

      {/* Strategy 2: CTI */}
      <rect x="269" y="10" width="242" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <rect x="269" y="10" width="242" height="30" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="390" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Table-per-Type (CTI)
      </text>
      <rect x="279" y="48" width="222" height="36" rx="5" fill="var(--bg-code)" stroke="var(--accent-border)" />
      <text x="291" y="64" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        accounts(id [PK], kind, balance)
      </text>
      <text x="291" y="77" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        UNIQUE (id, kind) ← enforces disjoint
      </text>

      <rect x="279" y="92" width="108" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="333" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        checking
      </text>
      <text x="333" y="121" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (id, kind=&apos;CHK&apos;)
      </text>
      <text x="333" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        overdraft_limit
      </text>

      <rect x="393" y="92" width="108" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="447" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        savings
      </text>
      <text x="447" y="121" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (id, kind=&apos;SAV&apos;)
      </text>
      <text x="447" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        apy_bps
      </text>

      <text x="281" y="156" fontSize="9.5" fill="var(--ok)">
        + Strict 3NF, zero NULLs, clean FKs
      </text>
      <text x="281" y="173" fontSize="9.5" fill="var(--warn)">
        - Requires JOIN to hydrate subtype
      </text>
      <text x="281" y="190" fontSize="9.5" fill="var(--text-muted)">
        Composite FK stops dual-subtype rows
      </text>

      {/* Strategy 3: TPC */}
      <rect x="526" y="10" width="242" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <rect x="526" y="10" width="242" height="30" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="647" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Concrete Class (TPC)
      </text>
      <rect x="538" y="50" width="218" height="38" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="550" y="65" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        checking_accounts
      </text>
      <text x="550" y="79" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (id, balance, overdraft_limit)
      </text>
      <rect x="538" y="96" width="218" height="38" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="550" y="111" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        savings_accounts
      </text>
      <text x="550" y="125" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (id, balance, apy_bps)
      </text>
      <text x="538" y="156" fontSize="9.5" fill="var(--ok)">
        + Fast single-subtype table scans
      </text>
      <text x="538" y="173" fontSize="9.5" fill="var(--danger)">
        - No unified FK target (ledger → ?)
      </text>
      <text x="538" y="190" fontSize="9.5" fill="var(--text-muted)">
        Polymorphic query needs UNION ALL
      </text>
    </svg>
  );
}

function FifthNormalFormSvg() {
  return (
    <svg
      viewBox="0 0 780 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="5NF Project-Join Normal Form example showing cyclic join dependency across Supplier, Part, and Project where 2-way split is lossy but 3-way binary split is lossless"
    >
      {/* Left: Combined Relation */}
      <rect x="12" y="10" width="276" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--accent)">
        Supply(S, P, J) — Already in 4NF!
      </text>
      <text x="24" y="45" fontSize="9.2" fill="var(--text-muted)">
        All-key relation: PK = (S, P, J), zero FDs/MVDs
      </text>
      <rect x="24" y="55" width="252" height="94" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="36" y="72" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Supplier | Part | Project
      </text>
      <text x="36" y="90" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Acme     | Bolt | Apollo
      </text>
      <text x="36" y="107" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Acme     | Nut  | Gemini
      </text>
      <text x="36" y="124" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Beta     | Bolt | Gemini
      </text>
      <text x="36" y="141" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Acme     | Bolt | Gemini  ← cyclic rule!
      </text>
      <text x="24" y="170" fontSize="9.2" fill="var(--text-secondary)">
        Constraint: S supplies P &amp; P in J &amp; S serves J
      </text>
      <text x="24" y="183" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        ⇒ S must supply P to J (Join Dep *(SP,PJ,SJ))
      </text>

      {/* Arrow */}
      <line x1="292" y1="98" x2="334" y2="98" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="332,93 341,98 332,103" fill="var(--accent)" />

      {/* Middle: 2-way split FAILS */}
      <rect x="344" y="10" width="198" height="182" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="356" y="30" fontSize="11" fontWeight="700" fill="var(--danger)">
        2-Way Split: LOSSY!
      </text>
      <text x="356" y="50" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁(S, P) ⋈ R₂(P, J)
      </text>
      <text x="356" y="72" fontSize="9.4" fill="var(--text-secondary)">
        Joining on P alone invents:
      </text>
      <rect x="356" y="82" width="174" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="443" y="102" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (Beta, Bolt, Apollo) ✗
      </text>
      <text x="356" y="134" fontSize="9.3" fill="var(--text-secondary)">
        Spurious ghost row! Beta
      </text>
      <text x="356" y="149" fontSize="9.3" fill="var(--text-secondary)">
        never serves Apollo.
      </text>
      <text x="356" y="176" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Cannot split into 2 tables!
      </text>

      {/* Right: 3-way binary split SUCCEEDS */}
      <rect x="556" y="10" width="212" height="182" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="568" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
        5NF 3-Way Split: LOSSLESS
      </text>
      <rect x="568" y="42" width="188" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="580" y="63" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CanSupply(S, P)
      </text>
      <rect x="568" y="82" width="188" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="580" y="103" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ProjectNeeds(P, J)
      </text>
      <rect x="568" y="122" width="188" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="580" y="143" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ServesProject(S, J)
      </text>
      <text x="568" y="176" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        R₁ ⋈ R₂ ⋈ R₃ = Supply exactly!
      </text>
    </svg>
  );
}

const DEFERRABLE_DDL_SQL = `-- 1. Cyclic Foreign Keys (Department <-> Head Employee)
CREATE TABLE departments (
  dept_id      BIGINT PRIMARY KEY,
  name         TEXT NOT NULL,
  head_emp_id  BIGINT NOT NULL
);

CREATE TABLE employees (
  emp_id   BIGINT PRIMARY KEY,
  dept_id  BIGINT NOT NULL REFERENCES departments(dept_id)
);

-- Make the back-pointer DEFERRABLE so both rows can insert in 1 txn
ALTER TABLE departments
  ADD CONSTRAINT fk_dept_head
  FOREIGN KEY (head_emp_id) REFERENCES employees(emp_id)
  DEFERRABLE INITIALLY DEFERRED;

-- 2. Swapping Unique Ranks in One UPDATE
CREATE TABLE playlist_tracks (
  playlist_id BIGINT NOT NULL,
  position    INT NOT NULL,
  track_id    BIGINT NOT NULL,
  PRIMARY KEY (playlist_id, track_id),
  CONSTRAINT uq_pos UNIQUE (playlist_id, position)
    DEFERRABLE INITIALLY IMMEDIATE
);

BEGIN;
SET CONSTRAINTS uq_pos DEFERRED;
UPDATE playlist_tracks SET position = 3 - position
 WHERE playlist_id = 7 AND position IN (1, 2);
COMMIT; -- Checked atomically at COMMIT!`;

export const relationalModelingAndCalculiTopic: Topic = {
  id: 'relational-modeling-and-calculi',
  number: '2.1',
  title: 'Relational Schema Design, Calculi & Higher Normal Forms',
  summary:
    'Bridge domain modeling to rigorous relational theory: translate ER/EER diagrams (weak entities and inheritance hierarchies) into SQL DDL with deferrable constraints, master Tuple & Domain Relational Calculus and Codd’s Completeness Theorem, and analyze 3NF/BCNF, 4NF (MVDs), and 5NF (Join Dependencies).',
  status: 'ready',
  sections: [
    {
      id: 'er-eer-mapping-and-constraints',
      number: '2.1.1',
      title: 'ER/EER-to-Relational Mapping & Deferrable Integrity Constraints',
      depth: 'concept',
      summary:
        'Translate Entity-Relationship and Enhanced-ER inheritance diagrams into normalized SQL schemas, compare STI vs. CTI vs. TPC table hierarchies, and enforce cyclic or multi-row invariants with DEFERRABLE constraints.',
      prerequisites: [
        'Chapter 1 (Relational model, PK/FK, M:N join tables, 1NF–BCNF intuition)',
      ],
      terms: [
        'ER Diagram',
        'Weak Entity',
        'Identifying Relationship',
        'EER Supertype/Subtype',
        'Single Table Inheritance (STI)',
        'Class Table Inheritance (CTI)',
        'Table-per-Concrete-Class (TPC)',
        'DEFERRABLE Constraint',
        'Generated Column',
      ],
      slides: [
        {
          id: 'er-to-relational-foundations',
          title: 'From ER Diagrams to Tables: Strong vs. Weak Entities',
          subtitle:
            'How conceptual entities, participation rules, and weak-entity discriminators map deterministically into SQL keys and foreign keys.',
          tag: 'First Principles',
          takeaway:
            'Strong entities receive standalone Primary Keys; 1:N foreign keys live on the N-side; weak entities derive a composite PK from their owner’s FK plus a local discriminator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>What &amp; Why:</strong> Before writing SQL table definitions (<strong>DDL</strong> — Data
                  Definition Language, such as <code>CREATE TABLE</code>), teams sketch domain objects and links in an{' '}
                  <strong>Entity-Relationship (ER)</strong> diagram so ownership and cardinality rules are clear. Every
                  table uses a <strong>Primary Key (PK)</strong> to uniquely identify each row, and a{' '}
                  <strong>Foreign Key (FK)</strong> column to reference a parent row&apos;s PK.{' '}
                  <strong>Worked Example:</strong> Customer <code>#42</code> places Order <code>#901</code>, which owns
                  line items <code>(901, 1)</code> and <code>(901, 2)</code>.
                </div>
              </div>
              <ErToRelationalSvg />
            </div>
          ),
          terms: ['ER Diagram', 'Weak Entity', 'Identifying Relationship'],
          notes: (
            <>
              <p>
                Before writing <code>CREATE TABLE</code> statements, engineers model domain concepts using{' '}
                <strong>Entity-Relationship (ER)</strong> diagrams (Chen, 1976):
              </p>
              <ul>
                <li>
                  <strong>Strong Entity:</strong> Exists independently with its own natural or surrogate{' '}
                  <strong>Primary Key</strong> (e.g., <code>customers.cust_id</code>, <code>orders.order_id</code>).
                </li>
                <li>
                  <strong>Cardinality &amp; Participation (1:N):</strong> Always place the Foreign Key on the{' '}
                  <strong>many (N)</strong> side (<code>orders.cust_id</code>), adding <code>NOT NULL</code> when
                  participation is <em>total</em> (every order must belong to a customer). For <strong>1:1</strong>,
                  place the FK + <code>UNIQUE</code> on the total-participation side. For <strong>M:N</strong>{' '}
                  (possibly carrying relationship attributes like <code>quantity</code>), emit a junction table whose
                  composite PK is <code>(left_id, right_id)</code>.
                </li>
                <li>
                  <strong>Weak Entity:</strong> An entity like <code>OrderItem</code> that has no globally meaningful
                  identity outside its parent <code>Order</code>. Its <strong>identifying relationship</strong>{' '}
                  propagates <code>order_id</code> into its Primary Key: <code>PRIMARY KEY (order_id, line_no)</code>{' '}
                  with <code>ON DELETE CASCADE</code>.
                </li>
              </ul>
              <Callout kind="production" title="Composite Natural PK vs. Surrogate ID on Weak Entities">
                Giving <code>order_items</code> a clustering/composite PK <code>(order_id, line_no)</code> packs all
                line items of an order onto adjacent index leaf pages (critical for InnoDB clustered B+Trees in Ch 4),
                avoiding random scatter! Only add a separate surrogate <code>item_id</code> if downstream tables
                (e.g., shipment allocations) need a compact single-column FK.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Entity-Relationship Model — Toward a Unified View of Data',
              authors: 'Peter Pin-Shan Chen',
              venue: 'ACM Transactions on Database Systems (TODS), Vol. 1, No. 1',
              year: 1976,
            },
          ],
        },
        {
          id: 'eer-inheritance-strategies',
          title: 'EER Specialization: Mapping Subtypes Without NULL Bloat or Leaks',
          subtitle:
            'Compare Single Table (STI), Table-per-Type (CTI), and Concrete Class (TPC) when modeling Checking vs. Savings accounts.',
          tag: 'Schema Design',
          fragments: 2,
          takeaway:
            'STI maximizes read speed with sparse NULLs; CTI enforces 3NF cleanly using composite (id, kind) FKs to prevent overlapping subtypes; TPC isolates leaf tables at the cost of breaking cross-subtype Foreign Keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>Define-Before-Use:</strong> An <strong>Enhanced ER (EER)</strong> diagram extends ER with
                  supertype/subtype (&quot;is-a&quot;) inheritance (e.g., an <code>Account</code> is either{' '}
                  <code>Checking</code> or <code>Savings</code>). Because SQL tables lack native cross-table
                  polymorphic FKs, engineers choose among three mappings: <strong>Single Table Inheritance (STI)</strong>{' '}
                  (one wide table), <strong>Class Table Inheritance (CTI)</strong> (base table + one table per subtype),
                  or <strong>Table-per-Concrete-Class (TPC)</strong> (separate standalone subtype tables).
                </div>
              </div>
              <EerSubtypeSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.78rem', marginBottom: '0.15rem' }}>
                      Disjointness Invariant in CTI (No Triggers Needed!)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                      checking(id, kind TEXT CHECK (kind=&apos;CHK&apos;), FOREIGN KEY (id, kind) REFERENCES accounts(id, kind))
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.78rem', marginBottom: '0.15rem' }}>
                      When to Pick Each Mapping
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      <strong>STI:</strong> few subtype-only cols, hot polymorphic queries. <strong>CTI:</strong> strict
                      constraints &amp; shared parent FKs. <strong>TPC:</strong> rare parent queries, independent lifecycles.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'EER Supertype/Subtype',
            'Single Table Inheritance (STI)',
            'Class Table Inheritance (CTI)',
            'Table-per-Concrete-Class (TPC)',
          ],
          notes: (
            <>
              <p>
                Enhanced ER (<strong>EER</strong>) diagrams extend ER with <em>supertype/subtype specialization</em>{' '}
                (disjoint vs. overlapping; total vs. partial). Because standard relational SQL lacks table inheritance
                with polymorphic foreign keys, engineers choose among three canonical mappings:
              </p>
              <ol>
                <li>
                  <strong>Single Table Inheritance (STI):</strong> Flattens the entire hierarchy into{' '}
                  <code>accounts</code> with a discriminator <code>kind</code>. Fast, zero-join lookups, but
                  subtype-specific columns must be nullable — requiring explicit table-level{' '}
                  <code>CHECK ((kind = &apos;CHK&apos; AND overdraft_limit IS NOT NULL AND apy_bps IS NULL) OR ...)</code>{' '}
                  so invalid states cannot sneak in.
                </li>
                <li>
                  <strong>Table-per-Type / Class Table Inheritance (CTI):</strong> One base table{' '}
                  <code>accounts(id, kind, balance)</code> plus one child table per subtype sharing the same PK{' '}
                  <code>id</code>. Adding <code>UNIQUE (id, kind)</code> on <code>accounts</code> and pinning{' '}
                  <code>kind GENERATED ALWAYS AS (&apos;CHK&apos;) STORED</code> in <code>checking</code> with a
                  composite FK <code>(id, kind) → accounts(id, kind)</code> guarantees at the schema level that an
                  account can <em>never</em> simultaneously exist in both <code>checking</code> and{' '}
                  <code>savings</code>!
                </li>
                <li>
                  <strong>Table-per-Concrete-Class (TPC):</strong> Eliminates the parent table completely. Other
                  tables (like <code>transactions</code>) can no longer point a single Foreign Key at &quot;any
                  account,&quot; forcing awkward nullable multi-FK columns or application-only checks.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'constraints-and-deferrable',
          title: 'DDL Integrity Rules & DEFERRABLE Constraints',
          subtitle:
            'Standard constraints check every statement immediately — breaking cyclic Foreign Keys and multi-row rank swaps unless deferred to COMMIT.',
          tag: 'SQL Constraints',
          takeaway:
            'IMMEDIATE constraints fail mid-statement on cyclic FKs or row-swapping UPDATEs; DEFERRABLE INITIALLY DEFERRED postpones validation until COMMIT while preserving atomic ACID invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--warn)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                  <strong>Why Defer Validation?</strong> By default, SQL checks every FK and <code>UNIQUE</code> rule{' '}
                  <em>row-by-row during each statement</em> (<code>IMMEDIATE</code>). That breaks when Department{' '}
                  <code>#10</code> needs Head Employee <code>#7</code> before <code>#7</code> exists, or when swapping
                  playlist positions <code>1 ↔ 2</code> momentarily sets both rows to position <code>2</code> mid-update.
                  Marking a constraint <code>DEFERRABLE</code> moves validation to transaction <code>COMMIT</code>.
                </div>
              </div>
              <CodeWalkthrough
                title="Solving Cyclic Foreign Keys & Rank Swaps with DEFERRABLE"
                filename="schema_constraints.sql"
                language="sql"
                code={DEFERRABLE_DDL_SQL}
                steps={[
                  {
                    title: 'Chicken-and-Egg Cyclic Reference',
                    lines: [2, 3, 4, 5, 6, 8, 9, 10, 11],
                    tag: 'Cycle',
                    explanation:
                      'Every department requires a valid head_emp_id, and every employee belongs to a valid dept_id. Under IMMEDIATE checking, neither table can accept the very first INSERT!',
                  },
                  {
                    title: 'Defer FK Validation to COMMIT',
                    lines: [14, 15, 16, 17],
                    tag: 'DEFERRED',
                    explanation:
                      'Marking fk_dept_head DEFERRABLE INITIALLY DEFERRED allows BEGIN → INSERT dept → INSERT emp → COMMIT; the DBMS records pending checks and verifies both rows exist before COMMIT succeeds.',
                  },
                  {
                    title: 'In-Place Swap Trap on UNIQUE',
                    lines: [20, 21, 22, 23, 24, 25, 26],
                    tag: 'Row Swap',
                    explanation:
                      'Even inside one UPDATE statement (SET position = 3 - position), PostgreSQL evaluates IMMEDIATE UNIQUE constraints row-by-row as tuples are written — raising 23505 when row 1 briefly collides with row 2.',
                  },
                  {
                    title: 'Transaction-Scoped SET CONSTRAINTS',
                    lines: [28, 29, 30, 31, 32],
                    tag: 'Atomic Swap',
                    explanation:
                      'DEFERRABLE INITIALLY IMMEDIATE keeps normal writes fail-fast, while SET CONSTRAINTS uq_pos DEFERRED lets a swap transaction check uniqueness once both rows are updated at COMMIT.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['DEFERRABLE Constraint', 'Generated Column', 'UNIQUE', 'FOREIGN KEY'],
          notes: (
            <>
              <Callout kind="pitfall" title="Engine Differences & Performance Overhead of DEFERRABLE">
                <ul>
                  <li>
                    <strong>MySQL / InnoDB:</strong> Does <em>not</em> support standard SQL <code>DEFERRABLE</code>{' '}
                    constraints — all FKs and unique indexes are checked immediately (row-by-row). Engineers work
                    around rank swaps via negative-offset two-step updates or temporary nullable FKs.
                  </li>
                  <li>
                    <strong>PostgreSQL Index Penalty:</strong> A <code>DEFERRABLE</code> unique constraint cannot be
                    used as the target of an <code>ON CONFLICT</code> upsert arbiter, and deferred checks allocate a
                    pending-trigger event queue in backend memory until <code>COMMIT</code>. Use{' '}
                    <code>DEFERRABLE INITIALLY IMMEDIATE</code> rather than <code>DEFERRED</code> globally so normal
                    queries fail immediately without queuing trigger state.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'er-modeling-check',
          title: 'Retrieval Check: Subtype Disjointness & Cyclic Constraints',
          subtitle: 'Verify how relational schemas enforce EER specialization and multi-row uniqueness cleanly.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are designing an EER Class Table Inheritance (CTI) schema where every row in vehicles(id, vin) must be EITHER a car(id, doors) OR a truck(id, axle_count), never both, and an external table registrations(reg_id, vehicle_id) must enforce a Foreign Key to any vehicle."
              prompt="Which relational schema enforces disjoint subtypes AND preserves a single Foreign Key target without custom triggers?"
              options={[
                {
                  id: 'a',
                  label: 'Drop the parent vehicles table (TPC) and add two nullable FKs car_id and truck_id on registrations',
                  detail: 'Loses a unified parent PK and forces CHECK (num_nonnulls(car_id, truck_id) = 1) everywhere',
                },
                {
                  id: 'b',
                  label: 'Keep vehicles(id, vtype) with UNIQUE(id, vtype), pin vtype via GENERATED ALWAYS + CHECK in car/truck, and point composite FK (id, vtype) to vehicles',
                  detail: 'Disjointness enforced declaratively by the parent PK/UNIQUE + child constant discriminator; registrations references vehicles(id)',
                },
                {
                  id: 'c',
                  label: 'Mark FOREIGN KEY (id) REFERENCES vehicles(id) as DEFERRABLE INITIALLY DEFERRED on both car and truck',
                  detail: 'Deferring validation timing does not prevent the same vehicle id from being inserted into both child tables',
                },
                {
                  id: 'd',
                  label: 'Add UNIQUE(id) on car and UNIQUE(id) on truck separately',
                  detail: 'Separate per-table UNIQUE indexes cannot detect if id = 42 exists in both car and truck simultaneously',
                },
              ]}
              correctId="b"
              explanation="Adding a discriminator column vtype to the parent table with UNIQUE(id, vtype), then pinning vtype = 'CAR' in car and vtype = 'TRUCK' in truck via CHECK (or GENERATED ALWAYS AS) and referencing vehicles(id, vtype) via a composite Foreign Key guarantees no vehicle id can exist in both subtype tables simultaneously — while registrations(vehicle_id) keeps a clean single-column FK to vehicles(id)."
            />
          ),
          terms: ['Class Table Inheritance (CTI)', 'EER Supertype/Subtype', 'DEFERRABLE Constraint'],
          notes: (
            <>
              <p>
                Walk through why option <strong>B</strong> is the only schema that satisfies both invariants
                declaratively. In Class Table Inheritance (CTI), a plain <code>FOREIGN KEY (id)</code> from{' '}
                <code>car</code> and <code>truck</code> to <code>vehicles(id)</code> only guarantees that a row&apos;s
                parent exists — it cannot stop the same <code>id = 42</code> from being inserted into both{' '}
                <code>car</code> and <code>truck</code>!
              </p>
              <p>
                By placing a type discriminator <code>vtype</code> on <code>vehicles</code> and declaring{' '}
                <code>UNIQUE (id, vtype)</code>, the parent row locks in a single type (say <code>(42, &apos;CAR&apos;)</code>).
                Meanwhile, <code>car</code> pins <code>vtype</code> to <code>&apos;CAR&apos;</code> via{' '}
                <code>GENERATED ALWAYS AS (&apos;CAR&apos;) STORED</code> (or a <code>CHECK</code> constraint) and points
                its composite FK <code>(id, vtype)</code> at <code>vehicles(id, vtype)</code>. Any attempt to also insert{' '}
                <code>id = 42</code> into <code>truck</code> fails immediately because <code>(42, &apos;TRUCK&apos;)</code>{' '}
                does not exist in <code>vehicles</code>. Option A sacrifices the single-column parent FK on{' '}
                <code>registrations</code>, option C only delays validation without checking cross-table uniqueness, and
                option D&apos;s per-table <code>UNIQUE</code> indexes never see each other.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'relational-calculi-and-higher-nf',
      number: '2.1.2',
      title: 'Relational Calculi (TRC/DRC), Codd’s Theorem & 4NF/5NF',
      depth: 'mechanism',
      summary:
        'Formalize Tuple and Domain Relational Calculus (universal quantification & relational division), prove equivalence to Relational Algebra via Codd’s Completeness Theorem, work through BCNF vs. 3NF dependency-preservation decompositions, and conquer 4NF (MVDs) and 5NF (Join Dependencies).',
      prerequisites: [
        'Section 2.1.1 (ER/EER mapping)',
        "Chapter 1 (Relational Algebra, Armstrong's Axioms, Heath's Theorem)",
      ],
      terms: [
        'Tuple Relational Calculus (TRC)',
        'Domain Relational Calculus (DRC)',
        'Safe Calculus Formula',
        "Codd's Completeness Theorem",
        'Relational Division',
        '3NF Bernstein Synthesis',
        'Chase Algorithm',
        'Multivalued Dependency (4NF)',
        'Join Dependency (5NF)',
      ],
      slides: [
        {
          id: 'trc-and-drc-formalism',
          title: 'Tuple & Domain Relational Calculus: First-Order Logic Over Tables',
          subtitle:
            'While Relational Algebra specifies a sequence of operators (procedural), Relational Calculus specifies the logical predicate every output row must satisfy.',
          tag: 'Formal Logic',
          takeaway:
            'TRC quantifies over tuple variables {t | P(t)} (closer to SQL aliases); DRC quantifies over scalar domain variables {<x,y> | P(x,y)} (basis of QBE & Datalog); universal ∀ queries translate into double-negated NOT EXISTS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                  <strong>Define-Before-Use &amp; Tiny Example:</strong> Unlike procedural Relational Algebra (which
                  chains step-by-step operators), Relational Calculus describes <em>what</em> rows match a logical rule.{' '}
                  <strong>Tuple Relational Calculus (TRC)</strong> quantifies over whole row variables (like{' '}
                  <code>t ∈ Orders</code>, the basis of SQL table aliases), whereas{' '}
                  <strong>Domain Relational Calculus (DRC)</strong> quantifies over scalar column values (like{' '}
                  <code>&lt;o, cid, a, st&gt;</code>). For example, row <code>Orders(o1, cust=42, amt=150, &apos;paid&apos;)</code>{' '}
                  satisfies <code>t.total &gt; 100</code> in TRC and <code>a &gt; 100</code> in DRC.
                </div>
              </div>
              <Derivation
                title="From Tuple Calculus (TRC) & Domain Calculus (DRC) to SQL Relational Division"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Tuple Relational Calculus (TRC) Query Form',
                    tex: '\\{ t \\mid t \\in \\text{Orders} \\land t.\\text{total} > 100 \\land \\exists c \\in \\text{Customers}\\,(c.\\text{id} = t.\\text{cust\\_id} \\land c.\\text{tier} = \\text{\\textquotesingle Pro\\textquotesingle}) \\}',
                    note: 'Tuple variables (t, c) range over rows. SQL directly mirrors TRC: tuple variables become FROM/alias bindings.',
                  },
                  {
                    label: 'Domain Relational Calculus (DRC) Query Form',
                    tex: '\\{ \\langle o, a \\rangle \\mid \\exists cid, st\\,(\\text{Orders}(o, cid, a, st) \\land a > 100 \\land \\exists n\\,\\text{Customers}(cid, n, \\text{\\textquotesingle Pro\\textquotesingle})) \\}',
                    note: 'Variables range over atomic column values (domains). Direct ancestor of Query-By-Example (Zloof 1975) and Datalog.',
                  },
                  {
                    label: 'Universal Quantification (∀) — Relational Division',
                    tex: '\\text{"Customers who bought EVERY product in Books": } \\{ c.\\text{id} \\mid c \\in C \\land \\forall p \\in P\\,(p.\\text{cat}=\\text{\\textquotesingle Books\\textquotesingle} \\implies \\exists o \\in O\\,(o.\\text{cid}=c.\\text{id} \\land o.\\text{pid}=p.\\text{id})) \\}',
                    note: 'SQL has no FOR ALL keyword! Apply De Morgan’s law: ∀p (A → B) ≡ ¬∃p (A ∧ ¬B).',
                  },
                  {
                    label: 'Double-Negated NOT EXISTS in SQL',
                    tex: '\\neg \\exists p \\in \\text{Books}:\\; \\neg \\exists o \\in \\text{Orders}\\,(o.\\text{cid}=c.\\text{id} \\land o.\\text{pid}=p.\\text{id})',
                    note: 'Translates verbatim to: WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.cat=\'Books\' AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.cid=c.id AND o.pid=p.id)).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Tuple Relational Calculus (TRC)', 'Domain Relational Calculus (DRC)', 'Relational Division'],
          notes: (
            <>
              <p>
                Notice the subtle vacuous-truth boundary in relational division: if category <code>&apos;Books&apos;</code>{' '}
                contains <strong>zero</strong> products, then <code>∀p ∈ Books</code> is vacuously true for every
                customer! In production SQL, engineers explicitly guard against empty divisors or compare{' '}
                <code>COUNT(DISTINCT o.pid) = (SELECT COUNT(*) FROM products WHERE cat = &apos;Books&apos;)</code>{' '}
                when both tables are non-empty.
              </p>
              <Callout kind="invariant" title="Algebraic Division Operator (R ÷ S)">
                In Relational Algebra, division <MathFormula tex="R(A, B) \div S(B)" /> equals{' '}
                <MathFormula tex="\pi_A(R) - \pi_A((\pi_A(R) \times S) - R)" /> — literally &quot;all candidates{' '}
                <MathFormula tex="A" /> minus those missing at least one required <MathFormula tex="B" />&quot;,
                which is why double <code>NOT EXISTS</code> is its exact calculus twin.
              </Callout>
            </>
          ),
        },
        {
          id: 'codds-theorem-and-safety',
          title: 'Safe Formulas, Codd’s Completeness Theorem & FO Expressive Limits',
          subtitle:
            'Why unrestricted first-order logic can return infinite tables, how safety restores equivalence to Relational Algebra, and what FO cannot express.',
          tag: 'Canonical Theorem',
          fragments: 2,
          takeaway:
            'Safe (domain-independent) TRC and DRC have identical expressive power to Relational Algebra (Codd’s Theorem, 1972), yet First-Order Logic still cannot express transitive closure or parity (Aho–Ullman 1979).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>
                    The Unsafe Formula Trap (Infinite / Domain-Dependent Output)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Consider <MathFormula tex="\{ t \mid \neg (t \in \text{Users}) \}" /> or{' '}
                    <MathFormula tex="\{ \langle x \rangle \mid \exists y\,(R(x, y) \lor x = 5) \}" />. Over the infinite
                    domain of all integers or strings, <MathFormula tex="\neg R" /> returns infinitely many tuples not
                    present in any table!
                  </div>
                </div>
              </Fragment>

              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem' }}>
                      Safety &amp; Codd&apos;s Theorem (1972)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Restrict every variable&apos;s values to the finite <strong>active domain</strong>{' '}
                      <MathFormula tex="\text{adom}(Q, I)" /> (constants appearing in database <MathFormula tex="I" />{' '}
                      or query <MathFormula tex="Q" />). Then <strong>Relational Algebra (RA)</strong>, Safe TRC, Safe
                      DRC, and <strong>First-Order Logic (FO)</strong> express the exact same queries:
                    </p>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--ok)', fontWeight: 700 }}>
                      Set RA ≡ Safe TRC ≡ Safe DRC ≡ FO
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem' }}>
                      Aho–Ullman Boundary (1979)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      By Ehrenfeucht–Fraïssé games / Gaifman locality, First-Order Logic / Relational Algebra can only
                      inspect fixed-radius neighborhoods and cannot compute{' '}
                      <strong>arbitrary-depth reachability</strong> (<code>ancestors(x, y)</code>) or{' '}
                      <strong>EVEN(|R|)</strong>.
                    </p>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--purple)', fontWeight: 700 }}>
                      Motivation for WITH RECURSIVE &amp; Datalog!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Safe Calculus Formula', "Codd's Completeness Theorem"],
          notes: (
            <>
              <p>
                <strong>Proof Sketch of Codd&apos;s Theorem:</strong>
              </p>
              <ul>
                <li>
                  <strong>RA → Safe TRC:</strong> Structural induction on each RA operator: selection{' '}
                  <MathFormula tex="\sigma_p(E)" /> conjoins predicate <MathFormula tex="p" />; projection{' '}
                  <MathFormula tex="\pi_L(E)" /> binds existential variables for dropped columns; union{' '}
                  <MathFormula tex="E_1 \cup E_2" /> uses <MathFormula tex="\lor" />; difference{' '}
                  <MathFormula tex="E_1 - E_2" /> uses <MathFormula tex="\land \neg" />.
                </li>
                <li>
                  <strong>Safe TRC → RA:</strong> Construct the finite active domain relation{' '}
                  <MathFormula tex="\text{DOM}" /> by projecting &amp; unioning all columns of referenced tables and
                  query constants; translate atomic predicates into selections/joins over Cartesian products of{' '}
                  <MathFormula tex="\text{DOM}" />, <MathFormula tex="\exists" /> into projection{' '}
                  <MathFormula tex="\pi" />, and <MathFormula tex="\neg" /> into set difference against{' '}
                  <MathFormula tex="\text{DOM}^k" />.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Relational Completeness of Data Base Sublanguages',
              authors: 'E. F. Codd',
              venue: 'Courant Computer Science Symposia 6',
              year: 1972,
            },
            {
              label: 'Universality of Data Retrieval Languages',
              authors: 'Alfred V. Aho & Jeffrey D. Ullman',
              venue: 'ACM POPL',
              year: 1979,
            },
          ],
        },
        {
          id: 'bcnf-vs-3nf-preservation-worked',
          title: 'Worked Synthesis: BCNF Loss vs. Bernstein’s 3NF Synthesis',
          subtitle:
            'Trace a real scheduling schema where BCNF breaks cross-column uniqueness, and see how 3NF preserves every functional dependency.',
          tag: 'Worked Decomposition',
          takeaway:
            'When a schema has overlapping candidate keys sharing an attribute (AB → C, C → B), BCNF eliminates all redundancy but splits AB → C across two tables; Bernstein’s 3NF synthesis stays lossless AND dependency-preserving.',
          visual: (
            <Derivation
              title="Worked Example: Teaching(student, course, instructor) — Overlapping Candidate Keys"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Schema & Canonical Functional Dependencies',
                  tex: 'R(S, C, I), \\quad F = \\{ SC \\to I, \\; I \\to C \\} \\quad (\\text{Candidate keys: } SC \\text{ and } SI)',
                  note: 'Each instructor I teaches only one course C (I → C), and each (student S, course C) has one assigned instructor I (SC → I).',
                },
                {
                  label: 'Check 3NF vs. BCNF on R(S, C, I)',
                  tex: 'I \\to C: \\; I \\text{ is NOT a superkey (violates BCNF)}, \\;\\text{but } C \\text{ is prime } \\in SC \\text{ (already 3NF!)}',
                  note: 'Notice the anomaly if we keep R unsplit: an instructor cannot be assigned to a course until at least one student enrolls!',
                },
                {
                  label: 'BCNF Decomposition (Lossless via Heath, Breaks FD)',
                  tex: 'R_1(I, C) \\; [\\text{PK: } I], \\quad R_2(S, I) \\; [\\text{PK: } (S, I)] \\quad\\text{where } R_1 \\cap R_2 = \\{I\\} \\to C',
                  note: 'Heath’s condition holds (I → C), so R₁ ⋈ R₂ is lossless! BUT SC → I cannot be checked on R₁ or R₂ alone — a student could enroll twice in course C with two different instructors!',
                },
                {
                  label: 'Bernstein 3NF Synthesis (Lossless + Preserves All FDs)',
                  tex: 'R_1(S, C, I) \\;\\text{from } SC \\to I, \\quad R_2(I, C) \\;\\text{subsumed, or keep } R(S, C, I) \\text{ + materialized check}',
                  note: 'Bernstein (1976) builds one table per canonical FD group and adds a candidate-key table if none contains a key. Choosing 3NF vs. BCNF is an explicit engineering trade-off.',
                },
              ]}
            />
          ),
          terms: ['3NF Bernstein Synthesis', 'Chase Algorithm'],
          notes: (
            <>
              <p>
                <strong>Practical Rule in Production Postgres/MySQL:</strong> How do teams solve the{' '}
                <code>Teaching(student, course, instructor)</code> dilemma when they want <em>both</em> zero
                redundancy (BCNF) and enforcement of <code>(student, course) → instructor</code>?
              </p>
              <p>
                Store the normalized BCNF tables <code>instructor_courses(instructor_id PK, course_id)</code> and{' '}
                <code>enrollments(student_id, instructor_id)</code>, OR carry redundant <code>course_id</code> into{' '}
                <code>enrollments(student_id, course_id, instructor_id)</code> with a composite FK{' '}
                <code>(instructor_id, course_id) → instructor_courses(instructor_id, course_id)</code> plus{' '}
                <code>UNIQUE (student_id, course_id)</code>! That enforces both FDs purely via declarative keys.
              </p>
            </>
          ),
          references: [
            {
              label: 'Synthesizing Third Normal Form Relations from Functional Dependencies',
              authors: 'Philip A. Bernstein',
              venue: 'ACM Transactions on Database Systems (TODS), Vol. 1, No. 4',
              year: 1976,
            },
          ],
        },
        {
          id: 'fourth-and-fifth-normal-form',
          title: 'Beyond BCNF: 4NF (Multivalued Dependencies) & 5NF (Join Dependencies)',
          subtitle:
            'Even an all-key BCNF table with zero functional dependencies can suffer catastrophic Cartesian redundancy or cyclic decomposition traps.',
          tag: 'Higher Normal Forms',
          fragments: 1,
          takeaway:
            '4NF kills independent multi-valued attributes (A ↠ B | C) that multiply into m × n rows; 5NF (PJNF) decomposes cyclic n-way Join Dependencies *(R₁,…,Rₖ) that cannot be split into just two tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)', padding: '0.48rem 0.7rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.79rem', marginBottom: '0.2rem' }}>
                    4NF Example: CourseMaterials(course, instructor, textbook) — PK = (course, instructor, textbook)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    All-key ⇒ trivially in <strong>BCNF</strong>! Yet if CS101 has 3 instructors and 4 textbooks,
                    storing all combinations requires <span className="mono">3 × 4 = 12</span> rows instead of{' '}
                    <span className="mono">3 + 4 = 7</span> rows in{' '}
                    <code>CourseInstructors(course, instructor)</code> and <code>CourseTexts(course, textbook)</code>.
                    This is a <strong>Multivalued Dependency (MVD)</strong>:{' '}
                    <MathFormula tex="\text{course} \twoheadrightarrow \text{instructor} \mid \text{textbook}" /> — two
                    independent multi-valued attributes attached to the same key. Below, <strong>5NF</strong> resolves
                    a cyclic <strong>Join Dependency (JD)</strong> where only a 3-way split (not a 2-way split)
                    reconstructs the table without ghost rows.
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <FifthNormalFormSvg />
              </Fragment>
            </div>
          ),
          terms: ['Multivalued Dependency (4NF)', 'Join Dependency (5NF)'],
          notes: (
            <>
              <p>
                <strong>Formal Definitions (Fagin 1977 &amp; 1979):</strong>
              </p>
              <ul>
                <li>
                  <strong>4NF (Multivalued Dependency <MathFormula tex="X \twoheadrightarrow Y" />):</strong> Given{' '}
                  <MathFormula tex="R(X, Y, Z)" />, <MathFormula tex="X \twoheadrightarrow Y" /> holds iff the set of{' '}
                  <MathFormula tex="Y" />-values associated with an <MathFormula tex="X" />-value depends only on{' '}
                  <MathFormula tex="X" /> and is independent of <MathFormula tex="Z" /> (equivalently,{' '}
                  <MathFormula tex="R = \pi_{XY}(R) \bowtie \pi_{XZ}(R)" />). A relation is in <strong>4NF</strong> iff
                  for every nontrivial MVD <MathFormula tex="X \twoheadrightarrow Y" />, <MathFormula tex="X" /> is a
                  superkey.
                </li>
                <li>
                  <strong>5NF / Project-Join Normal Form (Join Dependency <MathFormula tex="* (R_1, \dots, R_k)" />):</strong>{' '}
                  Holds iff <MathFormula tex="R = \pi_{R_1}(R) \bowtie \dots \bowtie \pi_{R_k}(R)" />. A relation is in{' '}
                  <strong>5NF</strong> iff every nontrivial join dependency is implied by the candidate keys of{' '}
                  <MathFormula tex="R" />. In the cyclic Supplier–Part–Project example above, splitting into 2 tables
                  fails Heath&apos;s criterion, whereas splitting into 3 binary tables eliminates update anomalies if the
                  cyclic domain rule holds.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Normal Forms and Relational Database Operators',
              authors: 'Ronald Fagin',
              venue: 'ACM SIGMOD',
              year: 1979,
              note: 'Defined Project-Join Normal Form (5NF) and proved its equivalence to join dependencies implied by keys.',
            },
          ],
        },
        {
          id: 'theory-check',
          title: 'Retrieval Check: Relational Calculi, 4NF & 5NF',
          subtitle: 'Diagnose a subtle Cartesian bloat bug and universal quantification translation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A table user_permissions(user_id, role, region) has composite PRIMARY KEY (user_id, role, region). A user's roles and allowed regions are assigned independently (having role 'auditor' and region 'eu-west' implies they hold 'auditor' in every allowed region)."
              prompt="Which normal form is violated, and what is the minimal lossless fix?"
              options={[
                {
                  id: 'a',
                  label: '2NF is violated because role depends only on user_id; keep one table and add a UNIQUE index on (user_id, role)',
                  detail: 'Adding UNIQUE(user_id, role) forbids a user from having multiple regions for one role',
                },
                {
                  id: 'b',
                  label: '3NF is violated due to a transitive dependency user_id → role → region; extract roles(role, region)',
                  detail: 'No functional dependency exists between role and region when they are assigned independently',
                },
                {
                  id: 'c',
                  label: 'BCNF holds (all-key), but 4NF is violated by MVD user_id ↠ role | region; split into user_roles(user_id, role) and user_regions(user_id, region)',
                  detail: 'Eliminates Cartesian m × n tuple duplication and insertion/deletion anomalies losslessly',
                },
                {
                  id: 'd',
                  label: '5NF is violated by a cyclic 3-way join dependency; split into three binary tables including role_regions(role, region)',
                  detail: 'There is no cyclic rule tying role to region independently of user_id — a 2-way split already reconstructs R losslessly',
                },
              ]}
              correctId="c"
              explanation="Because the table is all-key with no nontrivial functional dependencies, it passes 1NF, 2NF, 3NF, and BCNF. However, the independent Multivalued Dependencies user_id ↠ role and user_id ↠ region violate 4NF, multiplying m roles × n regions into redundant rows. Splitting into user_roles(user_id, role) and user_regions(user_id, region) achieves 4NF (and 5NF) losslessly."
            />
          ),
          terms: ['Multivalued Dependency (4NF)', 'Join Dependency (5NF)'],
          notes: (
            <>
              <p>
                Walk systematically up the normal-form ladder on <code>user_permissions(user_id, role, region)</code>:
              </p>
              <ol>
                <li>
                  <strong>1NF–BCNF:</strong> Because the Primary Key spans all three columns{' '}
                  <code>(user_id, role, region)</code>, there are zero non-key attributes and zero nontrivial functional
                  dependencies (<code>role</code> does not determine <code>region</code>, nor vice versa). Thus BCNF
                  already holds trivially.
                </li>
                <li>
                  <strong>4NF (Multivalued Dependencies):</strong> Because roles and regions are assigned independently
                  for a user, the Multivalued Dependency <code>user_id ↠ role | region</code> holds. Storing a user
                  with 4 roles and 5 regions forces <code>4 × 5 = 20</code> Cartesian rows and creates update anomalies
                  (adding one new region requires inserting 4 separate role rows!). Splitting into{' '}
                  <code>user_roles(user_id, role)</code> and <code>user_regions(user_id, region)</code> reduces storage
                  to <code>4 + 5 = 9</code> rows and reaches 4NF losslessly.
                </li>
                <li>
                  <strong>Why not 5NF?</strong> A 5NF 3-way split is only required when a cyclic domain constraint ties{' '}
                  <code>role</code> directly to <code>region</code> independently of <code>user_id</code>; here, a
                  2-way split already reconstructs the original relation via natural join without spurious rows.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
