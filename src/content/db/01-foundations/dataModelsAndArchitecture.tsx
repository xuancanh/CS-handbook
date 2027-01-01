import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function RelationalSchemaSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Relational schema showing users table with Primary Key user_id referenced by Foreign Key orders.user_id via a clean bottom routing path"
    >
      {/* Users Table */}
      <rect x="18" y="14" width="320" height="148" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="18" y="14" width="320" height="32" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="32" y="35" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Table: users (Relation)
      </text>

      {/* Column headers */}
      <rect x="19" y="47" width="318" height="26" fill="var(--bg-subtle)" />
      <text x="30" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        user_id [PK]
      </text>
      <text x="128" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        name
      </text>
      <text x="206" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        email
      </text>

      {/* Users Rows */}
      <line x1="19" y1="73" x2="337" y2="73" stroke="var(--border)" />
      <rect x="20" y="74" width="316" height="28" fill="var(--ok-soft)" />
      <rect x="26" y="78" width="44" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="48" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        42
      </text>
      <text x="128" y="92" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        Alice
      </text>
      <text x="206" y="92" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        alice@acme.io
      </text>

      <line x1="19" y1="102" x2="337" y2="102" stroke="var(--border)" />
      <text x="48" y="121" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        43
      </text>
      <text x="128" y="121" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        Bob
      </text>
      <text x="206" y="121" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bob@acme.io
      </text>

      <line x1="19" y1="131" x2="337" y2="131" stroke="var(--border)" />
      <text x="48" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        44
      </text>
      <text x="128" y="150" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        Maya
      </text>
      <text x="206" y="150" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        maya@acme.io
      </text>

      {/* Orders Table */}
      <rect x="442" y="14" width="320" height="148" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <rect x="442" y="14" width="320" height="32" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="456" y="35" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Table: orders (Relation)
      </text>

      {/* Column headers */}
      <rect x="443" y="47" width="318" height="26" fill="var(--bg-subtle)" />
      <text x="452" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        order_id [PK]
      </text>
      <text x="548" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        user_id [FK]
      </text>
      <text x="646" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        total
      </text>
      <text x="704" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        status
      </text>

      {/* Orders Rows */}
      <line x1="443" y1="73" x2="761" y2="73" stroke="var(--border)" />
      <rect x="444" y="74" width="316" height="28" fill="var(--purple-soft)" />
      <text x="452" y="92" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        9001
      </text>
      <rect x="556" y="78" width="44" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="578" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        42
      </text>
      <text x="646" y="92" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        $85
      </text>
      <text x="704" y="92" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        paid
      </text>

      <line x1="443" y1="102" x2="761" y2="102" stroke="var(--border)" />
      <text x="452" y="121" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        9002
      </text>
      <text x="578" y="121" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        42
      </text>
      <text x="646" y="121" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        $29
      </text>
      <text x="704" y="121" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        shipped
      </text>

      <line x1="443" y1="131" x2="761" y2="131" stroke="var(--border)" />
      <text x="452" y="150" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        9003
      </text>
      <text x="578" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        43
      </text>
      <text x="646" y="150" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        $140
      </text>
      <text x="704" y="150" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        paid
      </text>

      {/* Clean FK -> PK Routing Corridor BELOW both tables (orders.user_id -> users.user_id) */}
      <circle cx="578" cy="162" r="4" fill="var(--purple)" />
      <path
        d="M 578 166 L 578 188 Q 578 194 572 194 L 54 194 Q 48 194 48 188 L 48 171"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />
      <polygon points="43,173 48,163 53,173" fill="var(--purple)" />
      <rect x="180" y="182" width="268" height="22" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="314" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        orders.user_id [FK] → users.user_id [PK]
      </text>

      {/* Bottom 4-Pill Legend */}
      <rect x="18" y="216" width="176" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="106" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Row (Tuple)
      </text>
      <text x="106" y="247" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        One entity (e.g., Alice)
      </text>

      <rect x="206" y="216" width="176" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="294" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Column (Attribute)
      </text>
      <text x="294" y="247" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        One typed field (e.g., email)
      </text>

      <rect x="394" y="216" width="178" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="483" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Primary Key (PK)
      </text>
      <text x="483" y="247" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Unique, non-empty row ID
      </text>

      <rect x="584" y="216" width="178" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="673" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Foreign Key (FK)
      </text>
      <text x="673" y="247" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Checked link to another PK
      </text>
    </svg>
  );
}

function ManyToManyAndSnapshotSvg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Many-to-Many Join Table resolving products and categories alongside the intentional denormalization rule for live facts versus immutable historical snapshots"
    >
      {/* Left Section: Many-to-Many Join Table */}
      <rect x="8" y="6" width="474" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="22" y="25" fontSize="11" fontWeight="700" fill="var(--accent)">
        Many-to-Many (M:N) Modeling: Use a Join / Junction Table
      </text>
      <text x="22" y="40" fontSize="9.2" fill="var(--text-muted)">
        Products ↔ categories is M:N — never pack CSV lists into one cell (1NF).
      </text>

      {/* products table */}
      <rect x="20" y="54" width="122" height="84" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="20" y="54" width="122" height="22" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="81" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        products
      </text>
      <text x="28" y="91" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        product_id [PK]
      </text>
      <text x="28" y="109" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        7 | Keyboard
      </text>
      <text x="28" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        8 | Monitor
      </text>

      {/* product_categories join table */}
      <rect x="166" y="54" width="162" height="84" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="166" y="54" width="162" height="22" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="247" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        product_categories
      </text>
      <text x="174" y="91" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        (prod_id FK, cat_id FK)
      </text>
      <text x="174" y="109" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        (7, 1) · (7, 2)
      </text>
      <text x="174" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        (8, 1)
      </text>

      {/* categories table */}
      <rect x="352" y="54" width="118" height="84" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="352" y="54" width="118" height="22" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="411" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        categories
      </text>
      <text x="360" y="91" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        cat_id [PK]
      </text>
      <text x="360" y="109" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        1 | Hardware
      </text>
      <text x="360" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        2 | Office
      </text>

      {/* Join arrows */}
      <line x1="166" y1="96" x2="148" y2="96" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="150,92 142,96 150,100" fill="var(--purple)" />
      <line x1="328" y1="96" x2="346" y2="96" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="344,92 352,96 344,100" fill="var(--purple)" />

      <text x="245" y="162" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="var(--text-secondary)">
        Composite PK (prod_id, cat_id) enforces uniqueness, checked FKs &amp; fast indexed joins.
      </text>

      {/* Right Section: Intentional Denormalization Rule */}
      <rect x="494" y="6" width="278" height="172" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="508" y="25" fontSize="11" fontWeight="700" fill="var(--warn)">
        Intentional Denormalization Rule
      </text>

      <rect x="506" y="38" width="254" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="516" y="55" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Live Mutable Facts → NORMALIZE
      </text>
      <text x="516" y="71" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        customers.default_address · products.name
      </text>
      <text x="516" y="86" fontSize="9.3" fill="var(--text-secondary)">
        1 source of truth — edits update 1 row everywhere.
      </text>

      <rect x="506" y="106" width="254" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="516" y="123" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. Historical Snapshots → COPY AT WRITE
      </text>
      <text x="516" y="139" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        orders.shipping_address_snapshot, price
      </text>
      <text x="516" y="155" fontSize="9.3" fill="var(--text-secondary)">
        Frozen at checkout — future moves never alter old bills.
      </text>
    </svg>
  );
}

function FiveDataModelsSvg() {
  return (
    <svg
      viewBox="0 0 780 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Same e-commerce entity modeled across five data models: Relational, Document JSONB, Key-Value, Wide-Column, and Graph"
    >
      {/* Top Context Banner */}
      <rect x="12" y="6" width="756" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Same Domain Fact (&quot;Alice #42 placed Order #9001 for Keyboard #7 in Electronics&quot;) in Five Shapes
      </text>

      {/* Row 1 Left: 1. Relational */}
      <rect x="12" y="46" width="372" height="122" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="12" y="46" width="372" height="24" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="24" y="62" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Relational (PostgreSQL, MySQL, SQLite)
      </text>
      <rect x="24" y="79" width="160" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="32" y="94" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        users(id=42, &quot;Alice&quot;)
      </text>
      <text x="32" y="109" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        orders(9001, fk=42)
      </text>
      <text x="196" y="102" fontSize="11" fontWeight="700" fill="var(--accent)">
        ⋈
      </text>
      <rect x="212" y="79" width="160" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="220" y="94" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        order_items(9001, 7)
      </text>
      <text x="220" y="109" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        products(7, &quot;Keybd&quot;)
      </text>
      <text x="24" y="135" fontSize="9.6" fill="var(--ok)">
        ✓ Joins match keys across tables; best default for M:N &amp; ad-hoc SQL
      </text>
      <text x="24" y="151" fontSize="9.6" fill="var(--text-muted)">
        ✗ Deep recursive graph hops or wildly varying per-item fields
      </text>

      {/* Row 1 Right: 2. Document */}
      <rect x="396" y="46" width="372" height="122" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="396" y="46" width="372" height="24" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="408" y="62" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Document (MongoDB, PostgreSQL JSONB)
      </text>
      <rect x="408" y="78" width="348" height="42" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="416" y="94" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; &quot;order&quot;: 9001, &quot;user&quot;: &quot;Alice&quot;,
      </text>
      <text x="416" y="110" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        &nbsp;&nbsp;&quot;items&quot;: [&#123;&quot;id&quot;: 7, &quot;name&quot;: &quot;Keyboard&quot;, &quot;qty&quot;: 1&#125;] &#125;
      </text>
      <text x="408" y="136" fontSize="9.6" fill="var(--ok)">
        ✓ Fetch whole nested tree in 1 read (JSONB = binary indexed JSON)
      </text>
      <text x="408" y="152" fontSize="9.6" fill="var(--danger)">
        ✗ Updating duplicated nested facts across M:N entities
      </text>

      {/* Row 2 Left: 3. Key-Value */}
      <rect x="12" y="178" width="244" height="132" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="12" y="178" width="244" height="24" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="22" y="194" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Key-Value (Redis, DynamoDB)
      </text>
      <rect x="22" y="210" width="224" height="36" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="30" y="225" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        &quot;cart:42&quot; → 0x7B226974...
      </text>
      <text x="30" y="239" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        hash(key) → Shard #3 (server)
      </text>
      <text x="22" y="264" fontSize="9.3" fill="var(--ok)">
        ✓ Sub-ms O(1) lookup &amp; easy sharding
      </text>
      <text x="22" y="279" fontSize="9.1" fill="var(--text-muted)">
        (splitting keys across servers by hash)
      </text>
      <text x="22" y="296" fontSize="9.3" fill="var(--danger)">
        ✗ No filtering inside bytes or joins
      </text>

      {/* Row 2 Middle: 4. Wide-Column */}
      <rect x="268" y="178" width="244" height="132" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <rect x="268" y="178" width="244" height="24" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="278" y="194" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        4. Wide-Column (Cassandra, Bigtable)
      </text>
      <rect x="278" y="210" width="224" height="36" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="285" y="225" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        PK(user=42), SK(ts=10:02)
      </text>
      <text x="285" y="239" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        → &#123;order:9001, item:&quot;Keybd&quot;&#125;
      </text>
      <text x="278" y="264" fontSize="9.3" fill="var(--ok)">
        ✓ Partition Key picks server; Sort Key
      </text>
      <text x="278" y="279" fontSize="9.1" fill="var(--text-muted)">
        orders time-series writes on disk
      </text>
      <text x="278" y="296" fontSize="9.3" fill="var(--danger)">
        ✗ Queries must match fixed key prefix
      </text>

      {/* Row 2 Right: 5. Graph */}
      <rect x="524" y="178" width="244" height="132" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="524" y="178" width="244" height="24" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="534" y="194" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        5. Graph (Neo4j, Amazon Neptune)
      </text>
      {/* Mini Nodes & Edges */}
      <circle cx="556" cy="228" r="16" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="556" y="231" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Alice
      </text>
      <line x1="572" y1="228" x2="622" y2="228" stroke="var(--purple)" strokeWidth="1.5" />
      <polygon points="620,224 627,228 620,232" fill="var(--purple)" />
      <text x="597" y="222" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        BOUGHT
      </text>
      <circle cx="645" cy="228" r="16" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="645" y="231" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
        Keybd
      </text>
      <line x1="661" y1="228" x2="711" y2="228" stroke="var(--ok)" strokeWidth="1.5" />
      <polygon points="709,224 716,228 709,232" fill="var(--ok)" />
      <text x="686" y="222" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        IN_CAT
      </text>
      <circle cx="734" cy="228" r="16" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="734" y="231" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Elec.
      </text>

      <text x="534" y="264" fontSize="9.3" fill="var(--ok)">
        ✓ Fast multi-hop traversals (fraud rings,
      </text>
      <text x="534" y="279" fontSize="9.1" fill="var(--text-muted)">
        routing, social &amp; dependency graphs)
      </text>
      <text x="534" y="296" fontSize="9.3" fill="var(--danger)">
        ✗ Slow bulk scans across flat billions
      </text>
    </svg>
  );
}

function DeclarativeSqlSvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an imperative file loop versus declarative SQL compiled into four Relational Algebra operators: Selection, Projection, Join, and Aggregation"
    >
      {/* Left: Imperative Loop */}
      <rect x="12" y="14" width="218" height="222" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <rect x="12" y="14" width="218" height="28" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="121" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Imperative Code (HOW)
      </text>
      <rect x="22" y="52" width="198" height="122" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="30" y="70" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        totals = &#123;&#125;
      </text>
      <text x="30" y="88" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        for o in open(&quot;orders.csv&quot;):
      </text>
      <text x="30" y="106" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;if o.status == &quot;paid&quot;:
      </text>
      <text x="30" y="124" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;&nbsp;&nbsp;u = scan_users(o.uid)
      </text>
      <text x="30" y="142" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;&nbsp;&nbsp;totals[u.region] += o.amt
      </text>
      <text x="30" y="162" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        # Hardcodes file &amp; join order!
      </text>
      <text x="121" y="196" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Adding an index requires
      </text>
      <text x="121" y="212" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        rewriting application loops.
      </text>

      {/* Center: Declarative SQL */}
      <rect x="252" y="14" width="246" height="222" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="252" y="14" width="246" height="28" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="375" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Declarative SQL (WHAT)
      </text>
      <rect x="264" y="52" width="222" height="122" rx="6" fill="var(--bg-code)" stroke="var(--accent-border)" />
      <text x="274" y="72" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        SELECT u.region, SUM(o.amount)
      </text>
      <text x="274" y="92" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        FROM orders o
      </text>
      <text x="274" y="112" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        JOIN users u ON o.user_id = u.id
      </text>
      <text x="274" y="132" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        WHERE o.status = &apos;paid&apos;
      </text>
      <text x="274" y="152" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        GROUP BY u.region;
      </text>
      <text x="375" y="196" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Physical Data Independence:
      </text>
      <text x="375" y="212" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Optimizer picks the fastest plan.
      </text>

      {/* Arrow SQL -> Relational Algebra */}
      <line x1="498" y1="125" x2="520" y2="125" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="518,120 528,125 518,130" fill="var(--accent)" />

      {/* Right: Relational Algebra Operators */}
      <rect x="530" y="14" width="238" height="222" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="530" y="14" width="238" height="28" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="649" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Relational Algebra (Ch 8–9)
      </text>

      {/* Operator 4: Aggregation */}
      <rect x="544" y="52" width="210" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="554" y="67" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        γ Aggregation (GROUP BY, SUM)
      </text>
      <text x="554" y="81" fontSize="9" fill="var(--text-secondary)">
        Group by region &amp; sum amounts
      </text>

      {/* Operator 3: Projection */}
      <rect x="544" y="96" width="210" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="554" y="111" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        π Projection (SELECT cols)
      </text>
      <text x="554" y="125" fontSize="9" fill="var(--text-secondary)">
        Keep only u.region &amp; o.amount
      </text>

      {/* Operator 2: Join */}
      <rect x="544" y="140" width="210" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="554" y="155" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ⋈ Join (orders ⋈ users)
      </text>
      <text x="554" y="169" fontSize="9" fill="var(--text-secondary)">
        Match rows where o.user_id = u.id
      </text>

      {/* Operator 1: Selection */}
      <rect x="544" y="184" width="210" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="554" y="199" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        σ Selection (WHERE filter)
      </text>
      <text x="554" y="213" fontSize="9" fill="var(--text-secondary)">
        Filter paid rows (index or scan)
      </text>
    </svg>
  );
}

function RowVsColumnSvg() {
  return (
    <svg
      viewBox="0 0 780 306"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Row-Oriented versus Column-Oriented disk layout for a 45-column orders table, including columnar Run-Length Encoding compression"
    >
      {/* Top: Logical Table */}
      <rect x="130" y="6" width="520" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="23" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Logical Table: orders (45 columns total — same 3 rows stored two ways on disk)
      </text>
      <text x="390" y="40" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        id | region | amount | notes | … (+ 41 more columns)
      </text>
      <text x="390" y="56" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1, &quot;US&quot;, $50, &quot;rush&quot; · 2, &quot;US&quot;, $80, &quot;gift&quot; · 3, &quot;US&quot;, $25, &quot;std&quot;
      </text>
      <text x="390" y="69" textAnchor="middle" fontSize="9.4" fill="var(--accent)">
        Compare: &quot;Fetch all 45 cols of order #2&quot; (OLTP) vs. &quot;SUM(amount) by region&quot; (OLAP)
      </text>

      {/* Row-Oriented Section */}
      <rect x="16" y="84" width="748" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="102" fontSize="11" fontWeight="700" fill="var(--accent)">
        Row-Oriented Layout (OLTP Engines: PostgreSQL, MySQL, SQLite)
      </text>
      <text x="750" y="102" textAnchor="end" fontSize="9.8" fontWeight="600" fill="var(--ok)">
        ✓ 1 read gets all 45 cols of #2 · ✗ SUM() pulls 44 unused cols
      </text>

      <rect x="30" y="112" width="228" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="144" y="133" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 1 | &quot;US&quot; | $50 | &quot;rush&quot; | …41 ]
      </text>

      <rect x="272" y="112" width="232" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="388" y="133" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [ 2 | &quot;US&quot; | $80 | &quot;gift&quot; | …41 ]
      </text>

      <rect x="518" y="112" width="232" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="634" y="133" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 3 | &quot;US&quot; | $25 | &quot;std&quot; | …41 ]
      </text>

      {/* Column-Oriented Section */}
      <rect x="16" y="166" width="748" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="30" y="184" fontSize="11" fontWeight="700" fill="var(--ok)">
        Column-Oriented Layout (OLAP Engines: DuckDB, ClickHouse · File Format: Apache Parquet)
      </text>
      <text x="750" y="184" textAnchor="end" fontSize="9.8" fontWeight="600" fill="var(--ok)">
        ✓ Reads ONLY 2 cols · ✗ Full row stitches 45 columns
      </text>

      <rect x="30" y="194" width="136" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="98" y="215" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ids: [1, 2, 3]
      </text>

      <rect x="178" y="194" width="184" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="270" y="215" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        region: [&quot;US&quot;,&quot;US&quot;,&quot;US&quot;]
      </text>

      <rect x="374" y="194" width="186" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="467" y="215" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        amount: [$50, $80, $25]
      </text>

      <rect x="572" y="194" width="178" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="661" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        notes + 41 cols (SKIPPED!)
      </text>

      {/* Columnar Compression Beat (Canvas-level visual) */}
      <rect x="16" y="248" width="748" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="30" y="268" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Bonus Win — Columnar Compression (5×–20× smaller I/O):
      </text>
      <text x="30" y="286" fontSize="10" fill="var(--text-secondary)">
        Packing identical types contiguously enables Run-Length Encoding (RLE) &amp; dictionary coding:
      </text>
      <rect x="498" y="258" width="252" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="624" y="277" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        [&quot;US&quot;,&quot;US&quot;,&quot;US&quot;] → (&quot;US&quot;, 3)
      </text>
    </svg>
  );
}

function WritePathArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 780 304"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Four-step crash-safe DBMS write path: lock row in Transaction Manager, mutate Buffer Pool page and stage WAL record in RAM, sequentially fsync WAL before COMMIT ack, and lazily checkpoint dirty pages to data files"
    >
      {/* Top: Client + Txn Manager */}
      <rect x="16" y="10" width="246" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="139" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Client: UPDATE users SET bal = 600
      </text>
      <text x="139" y="48" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        WHERE id = 42; COMMIT;
      </text>

      <line x1="262" y1="37" x2="316" y2="37" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="314,32 324,37 314,42" fill="var(--purple)" />

      <rect x="326" y="10" width="438" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="342" y="30" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        ① Transaction Manager — Coordinate Writers (Ch 6)
      </text>
      <text x="342" y="48" fontSize="9.5" fill="var(--text-secondary)">
        Acquires row lock / MVCC version on #42 to prevent Lost Updates.
      </text>

      {/* Arrow down to RAM zone */}
      <line x1="545" y1="64" x2="545" y2="84" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="540,82 545,90 550,82" fill="var(--accent)" />

      {/* Middle Zone: Volatile RAM */}
      <rect x="16" y="90" width="748" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="108" fontSize="10.2" fontWeight="700" letterSpacing="0.04em" fill="var(--accent)">
        MAIN MEMORY (VOLATILE RAM · ~100 ns) — ② EDIT BUFFER POOL PAGE &amp; STAGE WAL RECORD
      </text>

      {/* Buffer Pool Box */}
      <rect x="30" y="118" width="350" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="42" y="136" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Buffer Pool (8 KiB Page #41,208 · marked DIRTY)
      </text>
      <text x="42" y="153" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Alice: $500 → $600 in RAM (no random SSD write yet!)
      </text>

      {/* WAL Buffer Box */}
      <rect x="400" y="118" width="350" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="412" y="136" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        WAL Buffer (In-RAM Log Tail)
      </text>
      <text x="412" y="153" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Log Seq Num (LSN) 901: [Txn1, p#41208, 500→600]+COMMIT
      </text>

      {/* Arrows from RAM to SSD */}
      {/* Step 4 arrow (Left: Checkpointer) */}
      <line x1="205" y1="174" x2="205" y2="204" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <polygon points="200,202 205,210 210,202" fill="var(--ok)" />
      <rect x="40" y="179" width="154" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="117" y="193" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        ④ Async Background Flush
      </text>

      {/* Step 3 arrow (Right: WAL fsync) */}
      <line x1="575" y1="174" x2="575" y2="204" stroke="var(--danger)" strokeWidth="2.4" />
      <polygon points="570,202 575,210 580,202" fill="var(--danger)" />
      <rect x="586" y="179" width="174" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="673" y="193" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        ③ Sequential fsync() → Ack OK
      </text>

      {/* Bottom Zone: Persistent Storage */}
      <rect x="16" y="210" width="748" height="84" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="30" y="228" fontSize="10.2" fontWeight="700" letterSpacing="0.04em" fill="var(--text-muted)">
        PERSISTENT NVMe SSD (SURVIVES POWER LOSS)
      </text>

      {/* Table & Index Files */}
      <rect x="30" y="238" width="350" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="42" y="256" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        ④ Table &amp; Index Data Files (Checkpointing · Ch 3 &amp; 7)
      </text>
      <text x="42" y="273" fontSize="9.6" fill="var(--text-secondary)">
        Dirty pages batch-flushed lazily to scattered data &amp; index blocks.
      </text>

      {/* Sequential WAL on Disk */}
      <rect x="400" y="238" width="350" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="412" y="256" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        ③ Write-Ahead Log (WAL) on SSD (Ch 7)
      </text>
      <text x="412" y="273" fontSize="9.6" fill="var(--text-secondary)">
        WAL flushed BEFORE COMMIT ack &amp; BEFORE dirty page hits disk.
      </text>
    </svg>
  );
}

export const dataModelsAndArchitectureTopic: Topic = {
  id: 'data-models-and-architecture',
  number: '1.2',
  title: 'Data Models, Workloads & DBMS Architecture',
  summary:
    'Learn how data is modeled (relational tables, normal forms, M:N join tables, and non-relational shapes), why declarative SQL and OLTP/OLAP workloads drive storage layout, and trace one real read and write across the full 12-chapter DBMS architecture.',
  status: 'ready',
  sections: [
    {
      id: 'data-models-relational-and-beyond',
      number: '1.2.1',
      title: 'Data Models: Relational Foundations & Modern Alternatives',
      depth: 'concept',
      summary:
        'Build the relational model from first principles (tables, keys, 1NF–BCNF, M:N join tables, and intentional snapshot denormalization), compare five production data models visually, and weigh Schema-on-Write vs. Schema-on-Read.',
      prerequisites: ['Topic 1.1 (Why Databases Exist)'],
      terms: [
        'Relational Model',
        'Primary Key',
        'Foreign Key',
        'Normalization',
        'Functional Dependency',
        'Normal Forms (1NF–BCNF)',
        'Join Table',
        'Denormalization',
        'Update Anomaly',
        "Armstrong's Axioms",
        'Attribute Closure',
        'Lossless-Join Decomposition',
        'Dependency Preservation',
        'Multivalued Dependency (4NF)',
        'Document Model',
        'JSONB',
        'Key-Value Store',
        'Sharding',
        'Wide-Column Store',
        'Graph Model',
        'Schema-on-Write',
        'Schema-on-Read',
      ],
      slides: [
        {
          id: 'relational-model-first-principles',
          title: 'The Relational Model: Tables, Rows, Columns & Checked Links',
          subtitle: 'Before storing bytes on disk, you must decide how to structure your application’s entities and relationships.',
          tag: 'First Principles',
          takeaway: 'The relational model stores every entity type in its own structured table and connects tables with database-checked Primary and Foreign Keys.',
          visual: <RelationalSchemaSvg />,
          terms: ['Relational Model', 'Table', 'Row', 'Column', 'Primary Key', 'Foreign Key'],
          notes: (
            <>
              <p>
                In the 1960s, early databases forced programmers to manually chase low-level disk pointers
                between parent and child records. Whenever the business added a new query path, engineers had
                to rewrite storage navigation code across the entire application.
              </p>
              <p>
                In 1970, Edgar F. Codd proposed a radical simplification: represent all data as simple
                two-dimensional <strong>tables</strong> (called <em>relations</em> in math):
              </p>
              <ul>
                <li>
                  <strong>Row (Tuple):</strong> One concrete record (e.g., user <code>42</code>, Alice).
                </li>
                <li>
                  <strong>Column (Attribute):</strong> One named, strictly typed field shared by every row.
                </li>
                <li>
                  <strong>Primary Key (PK):</strong> A column (or combination of columns) that uniquely
                  identifies each row. No two users may share <code>user_id = 42</code>, and it cannot be
                  missing.
                </li>
                <li>
                  <strong>Foreign Key (FK):</strong> A column in one table pointing to a Primary Key in another
                  (<code>orders.user_id → users.user_id</code>). The database automatically rejects an order
                  referencing a nonexistent user <code>99999</code> — a guarantee called{' '}
                  <strong>referential integrity</strong>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Relational Model of Data for Large Shared Data Banks',
              authors: 'E. F. Codd',
              venue: 'Communications of the ACM, Vol. 13, No. 6',
              year: 1970,
            },
          ],
        },
        {
          id: 'normalization-worked-example',
          title: 'Worked Example: Why Repeating Data Causes Update Anomalies',
          subtitle: 'Step through what goes wrong when customer info is duplicated inside every order row — and how Normalization fixes it.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway: 'Normalization stores each mutable fact in one authoritative place so edits cannot leave contradictory copies behind.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.35rem' }}>
                    Before: One Flat Unnormalized Table (orders_flat)
                  </div>
                  <div className="mono" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.35rem', fontSize: '0.76rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>order_id</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>customer</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>customer_email</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)' }}>item</div>

                    <div>9001</div><div>Alice</div><div style={{ color: 'var(--warn)' }}>alice@old.com</div><div>Keyboard</div>
                    <div>9002</div><div>Alice</div><div style={{ color: 'var(--warn)' }}>alice@old.com</div><div>USB-C Hub</div>
                    <div>9003</div><div>Bob</div><div>bob@mail.com</div><div>Monitor</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Update Anomaly</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Alice changes her email to <code>alice@new.com</code>. Updating row 9001 but missing row
                      9002 leaves two contradictory emails for Alice!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Insertion Anomaly</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      You cannot register a brand-new customer Carol until she buys something, because there is
                      no separate <code>customers</code> table!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Deletion Anomaly</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Bob cancels order <code>9003</code> and you delete that row, you accidentally erase
                      Bob’s entire account and email address too!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.83rem' }}>
                    <strong>After Normalization — Split into Two Tables:</strong>{' '}
                    <span className="mono">customers(id, name, email)</span> stores Alice’s email in{' '}
                    <strong>one single row</strong>, and{' '}
                    <span className="mono">orders(order_id, customer_id, item)</span> links to it by Foreign
                    Key. Updating Alice’s email now edits <strong>1 row</strong>, never 10,000!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Normalization', 'Update Anomaly', 'Insertion Anomaly', 'Deletion Anomaly'],
          notes: (
            <>
              <p>
                Walk through the 3-row <code>orders_flat</code> table above to see why duplicating customer attributes
                inside every order causes all three classic database anomalies:
              </p>
              <ul>
                <li>
                  <strong>Update Anomaly:</strong> Alice’s email appears in both row <code>9001</code> and row{' '}
                  <code>9002</code>. Editing one copy without updating every other copy creates contradictory data
                  in the same table.
                </li>
                <li>
                  <strong>Insertion Anomaly:</strong> Because customer columns live inside <code>orders_flat</code>,
                  you have nowhere to store a newly signed-up user Carol until she places her first order.
                </li>
                <li>
                  <strong>Deletion Anomaly:</strong> Bob only placed one order (<code>9003</code>). Deleting that
                  canceled order accidentally deletes Bob’s name and email from your system too.
                </li>
              </ul>
              <p>
                <strong>Normalization</strong> eliminates all three anomalies by separating distinct entities:{' '}
                <code>customers(id, name, email)</code> holds each user’s mutable facts in one authoritative row,
                and <code>orders(order_id, customer_id, item)</code> points to it via a Foreign Key.
              </p>
            </>
          ),
        },
        {
          id: 'normal-forms-and-denormalization',
          title: 'Normal Forms (1NF → BCNF), M:N Join Tables & Intentional Snapshots',
          subtitle: 'Use Functional Dependencies (A → B) to eliminate redundancy, join tables for Many-to-Many links, and snapshots for historical immutability.',
          tag: 'Formal Theory',
          takeaway: 'Normalize live mutable facts to 3NF/BCNF (using join tables for M:N links), and intentionally copy point-in-time snapshots (price, shipping address) into immutable records.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {/* Normal Forms Ladder */}
              <div className="lab-grid-4">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
                    1NF — Atomic Cells
                  </div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    One value per cell — no comma-separated lists like <code>&quot;Hardware,Office&quot;</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', fontSize: '0.8rem' }}>
                    2NF — Full Key Dep.
                  </div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Every non-key column depends on the <em>entire</em> composite PK, not half of it.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem' }}>
                    3NF — No Transitives
                  </div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Kill chains like <code>order_id → cust_id → email</code> by extracting <code>customers</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem' }}>
                    BCNF — Key Only
                  </div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    For every non-trivial dependency <code>A → B</code>, <code>A</code> must be a candidate key.
                  </p>
                </div>
              </div>

              <ManyToManyAndSnapshotSvg />
            </div>
          ),
          terms: ['Functional Dependency', 'Normal Forms (1NF–BCNF)', 'Join Table', 'Denormalization'],
          notes: (
            <>
              <p>
                A <strong>Functional Dependency</strong> <code>A → B</code> means &quot;knowing column{' '}
                <code>A</code> uniquely determines column <code>B</code>.&quot; In our flat table{' '}
                <code>orders_flat(order_id, customer_id, customer_email)</code>, we had a transitive dependency:{' '}
                <code>order_id → customer_id → customer_email</code>. Because <code>customer_email</code>{' '}
                depends on a non-key column (<code>customer_id</code>), the table violated <strong>3NF</strong>{' '}
                (remember the mnemonic: every non-key attribute depends on <em>&quot;the key, the whole key, and
                nothing but the key&quot;</em>).
              </p>
              <p>
                For <strong>Many-to-Many (M:N)</strong> relationships — such as e-commerce products belonging to
                multiple categories while each category contains thousands of products — neither table can cleanly
                hold a single Foreign Key without violating 1NF. Introducing a <strong>Join (Junction)
                Table</strong> <code>product_categories(product_id, category_id)</code> preserves 3NF/BCNF,
                enforces Foreign Key integrity, and allows fast indexed lookups in both directions.
              </p>
              <Callout kind="production" title="When Engineers Intentionally Denormalize">
                Denormalization (deliberately duplicating a column) is a conscious engineering trade-off used in
                two well-defined production scenarios:
                <ol style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Immutable Historical Snapshots:</strong> An invoice must preserve the exact{' '}
                    <code>price_at_purchase</code> and <code>shipping_address_snapshot</code> used at checkout,
                    even if the product price or customer’s default address changes months later.
                  </li>
                  <li>
                    <strong>Read-Heavy Hot Paths:</strong> Avoiding expensive multi-table joins on a critical
                    feed by caching a precomputed counter (e.g., <code>like_count</code>) — accepting extra
                    write-path coordination to keep it synchronized.
                  </li>
                </ol>
              </Callout>
            </>
          ),
        },
        {
          id: 'relational-design-theory-armstrong',
          title: 'Formal Design Theory: Armstrong’s Axioms, Heath’s Theorem & 3NF vs. BCNF',
          subtitle:
            'Deriving all implied Functional Dependencies via X⁺, proving lossless joins, and understanding the BCNF vs. dependency-preservation impossibility.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Every schema admits a lossless BCNF decomposition and a lossless, dependency-preserving 3NF synthesis (Bernstein), but some schemas cannot achieve BCNF and dependency preservation simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="FD Inference, Lossless Joins (Heath) & Normal-Form Decomposition Trade-Off"
                steps={[
                  {
                    label: "Armstrong's Axioms (Sound & Complete for F⁺, 1974)",
                    tex: '\\text{Reflexivity: } Y \\subseteq X \\implies X \\to Y \\quad|\\quad \\text{Augmentation: } X \\to Y \\implies XZ \\to YZ \\quad|\\quad \\text{Transitivity: } X \\to Y \\land Y \\to Z \\implies X \\to Z',
                    note: 'Sound (every derived FD holds in every valid relation) and Complete (derives the entire closure F⁺). Derived rules: Union, Decomposition, Pseudotransitivity.',
                  },
                  {
                    label: 'Attribute Closure X⁺ & Canonical Cover Fc',
                    tex: 'X^+ = \\{ A \\in R \\mid X \\to A \\in F^+ \\} \\quad\\text{(fixed-point loop in } O(|F|\\cdot|R|)\\text{; } X \\text{ is a superkey iff } X^+ = R\\text{)}',
                    note: 'X → Y ∈ F⁺ iff Y ⊆ X⁺. Minimizing extraneous attributes and redundant FDs yields a minimal Canonical Cover Fc for schema synthesis.',
                  },
                  {
                    label: "Heath's Lossless-Join Theorem (1971)",
                    tex: 'R = R_1 \\bowtie R_2 \\text{ is lossless} \\iff (R_1 \\cap R_2) \\to R_1 \\in F^+ \\;\\lor\\; (R_1 \\cap R_2) \\to R_2 \\in F^+',
                    note: 'The shared attributes must form a superkey of at least one fragment; otherwise natural join R₁ ⋈ R₂ invents spurious ghost rows (verified generally by the Chase algorithm).',
                  },
                  {
                    label: 'BCNF vs. 3NF Impossibility Trade-Off',
                    tex: 'R(A,B,C),\\; F = \\{AB \\to C,\\; C \\to B\\} \\implies \\text{BCNF split } R_1(C,B),\\, R_2(A,C) \\text{ loses } AB \\to C!',
                    note: 'Lossless BCNF decomposition always exists, and lossless + dependency-preserving 3NF synthesis (Bernstein 1976) always exists — but BCNF can destroy cross-table FD enforcement.',
                  },
                  {
                    label: '4NF & Multivalued Dependencies (Fagin, TODS 1977)',
                    tex: 'X \\twoheadrightarrow Y \\;\\text{in}\\; R(X,Y,Z) \\iff \\pi_{XY}(R) \\bowtie \\pi_{XZ}(R) = R \\quad (\\text{4NF: every nontrivial MVD has superkey } X)',
                    note: 'Eliminates Cartesian redundancy when an entity has two independent multi-valued attributes (e.g., emp ↠ skill and emp ↠ language): split into R₁(emp, skill) and R₂(emp, language).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                      3NF Definition (Preserves All FDs)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      For every nontrivial <MathFormula tex="X \to A \in F^+" />, either <MathFormula tex="X" /> is a
                      superkey <strong>or</strong> <MathFormula tex="A" /> is a <em>prime attribute</em> (part of some
                      candidate key). Always achievable losslessly + dependency-preservingly via Bernstein synthesis.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                      BCNF Definition (Zero FD Redundancy)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Drops the prime-attribute exception: every nontrivial <MathFormula tex="X \to A" /> requires{' '}
                      <MathFormula tex="X" /> to be a superkey. Eliminates all FD anomalies, at the occasional cost of
                      needing multi-table triggers/assertions to check lost FDs like <MathFormula tex="AB \to C" />.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            "Armstrong's Axioms",
            'Attribute Closure',
            'Lossless-Join Decomposition',
            'Dependency Preservation',
            'Multivalued Dependency (4NF)',
          ],
          notes: (
            <>
              <p>
                Notice how <strong>Heath&apos;s Theorem</strong> formalizes why splitting a flat table haphazardly
                corrupts data: if you decompose <code>R(A, B, C)</code> with <code>A → B</code> into{' '}
                <code>R₁(A, B)</code> and <code>R₂(B, C)</code>, the intersection <code>R₁ ∩ R₂ = {'{B}'}</code> is
                not a key of either table unless <code>B → A</code> or <code>B → C</code> holds — so joining them back
                creates bogus cross-product combinations (a <strong>lossy join</strong>).
              </p>
              <Callout kind="invariant" title="Canonical 3NF vs. BCNF Counterexample: (City, Street, Zip)">
                The classic real-world schema <code>Address(city, street, zip)</code> has dependencies{' '}
                <code>(city, street) → zip</code> and <code>zip → city</code>. It is already in <strong>3NF</strong>{' '}
                (since <code>city</code> is prime, belonging to candidate key <code>(city, street)</code>), but
                violates <strong>BCNF</strong> (<code>zip</code> is not a superkey). Splitting into{' '}
                <code>(zip, city)</code> and <code>(zip, street)</code> achieves BCNF losslessly, yet{' '}
                <code>(city, street) → zip</code> can no longer be enforced by a single-table <code>UNIQUE</code>{' '}
                constraint!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dependency Structures of Data Base Relationships',
              authors: 'William W. Armstrong',
              venue: 'IFIP Congress',
              year: 1974,
            },
            {
              label: 'Unacceptable File Operations in a Relational Data Base',
              authors: 'I. J. Heath',
              venue: 'ACM SIGFIDET Workshop',
              year: 1971,
            },
            {
              label: 'Multivalued Dependencies and a New Normal Form for Relational Databases',
              authors: 'Ronald Fagin',
              venue: 'ACM TODS',
              year: 1977,
            },
          ],
        },
        {
          id: 'beyond-relational-models',
          title: 'Beyond Tables: Same E-Commerce Entity Across Five Data Models',
          subtitle: 'Relational tables are the versatile default, but four specialized shapes shine when access patterns match their physical layout.',
          tag: 'Data Models',
          takeaway: 'Every data model makes certain queries effortless and others painful — choose based on entity relationships (1:N trees vs. M:N joins vs. graph hops) and sharding/write patterns.',
          visual: <FiveDataModelsSvg />,
          terms: ['Document Model', 'JSONB', 'Key-Value Store', 'Sharding', 'Wide-Column Store', 'Graph Model'],
          notes: (
            <>
              <p>
                Notice the key vocabulary shown in the visual comparison:
              </p>
              <ul>
                <li>
                  <strong>Join (⋈):</strong> Combining rows from multiple tables using matching key values
                  (e.g., matching <code>orders.user_id = users.id</code>).
                </li>
                <li>
                  <strong>JSONB:</strong> PostgreSQL’s binary, indexable JSON storage type — letting you mix
                  flexible nested documents alongside strict relational tables in one engine.
                </li>
                <li>
                  <strong>Sharding:</strong> Splitting data horizontally across multiple servers (e.g., routing
                  each Key-Value entry by <code>hash(key) % num_shards</code> — explored in Chapter 10).
                </li>
                <li>
                  <strong>Partition Key + Sort Key:</strong> In Wide-Column engines like Cassandra and Bigtable,
                  the Partition Key determines <em>which machine</em> holds a partition, while the Sort Key
                  orders rows physically inside that partition for fast time-range scans.
                </li>
              </ul>
              <Callout kind="production" title="Kleppmann’s Rule of Thumb for Model Selection">
                If your data is mostly <strong>one-to-many trees</strong> fetched whole (e.g., user profiles or
                CMS pages), a <strong>Document</strong> model fits naturally. If your domain has rich{' '}
                <strong>many-to-many relationships</strong> (orders, products, invoices, permissions),{' '}
                <strong>Relational</strong> remains the safest foundation. If queries constantly follow
                variable-length chains 4–6 hops deep, a <strong>Graph</strong> engine avoids deeply nested
                self-joins.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (DDIA)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Chapter 2 ("Data Models and Query Languages") compares Relational, Document, and Graph models in depth.',
            },
          ],
        },
        {
          id: 'schema-on-write-vs-read',
          title: 'Schema-on-Write vs. Schema-on-Read',
          subtitle: 'Every dataset has a schema — the real choice is whether the database enforces it at write time or every reader parses it at read time.',
          tag: 'Design Trade-off',
          fragments: 1,
          takeaway: 'Schema-on-write catches malformed data once at the door; schema-on-read lets you write fast today but pushes format-handling complexity onto every future reader.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Schema-on-Write (Relational / SQL)
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Like <strong>static type-checking</strong> in TypeScript or Rust: the DBMS validates column
                    types, <code>NOT NULL</code> rules (forbidding missing/unknown values), and Foreign Keys{' '}
                    <em>before</em> accepting a write.
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                    INSERT (balance = &quot;five hundred&quot;) → REJECTED
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong style={{ color: 'var(--ok)' }}>Best when:</strong> Many services share core transactional records and correctness is critical.</div>
                    <div><strong style={{ color: 'var(--warn)' }}>Cost:</strong> Changing column shapes requires explicit schema migrations.</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Schema-on-Read (Document Stores / Raw Event Lakes)
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Like <strong>dynamic typing</strong> in Python or JavaScript: any JSON payload lands in a
                    document store or raw object-storage bucket (e.g., S3 event lake, Ch 11), and reading code
                    interprets fields later.
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                    v1: &#123;name: &quot;Alice&quot;&#125; · v2: &#123;first: &quot;Alice&quot;&#125;
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong style={{ color: 'var(--ok)' }}>Best when:</strong> Ingesting unpredictable third-party webhooks or heterogeneous raw logs.</div>
                    <div><strong style={{ color: 'var(--danger)' }}>Risk:</strong> Readers accumulate defensive <code>if/else</code> branches for 5 legacy formats.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Schema-on-Write', 'Schema-on-Read', 'NOT NULL', 'schema migration'],
          notes: (
            <>
              <p>
                &quot;Schemaless&quot; is one of the most misleading buzzwords in software engineering. Your
                reading code always expects certain field names and types — so an <strong>implicit
                schema</strong> always exists! In SQL, <code>NULL</code> represents an unknown or missing value,
                so marking a column <code>NOT NULL</code> enforces at write time that every row carries a real
                value.
              </p>
              <Callout kind="pitfall" title="The Hidden Cost of Silent Schema Drift">
                With Schema-on-Read, if Service A renames <code>price_cents</code> to <code>priceCents</code>,
                writes keep succeeding silently while downstream billing jobs read <code>undefined</code>{' '}
                (coerced to <code>0</code>). With Schema-on-Write, production teams evolve live schemas without
                downtime using the <strong>expand-and-contract</strong> pattern (add nullable column → dual-write
                &amp; backfill → switch readers → enforce <code>NOT NULL</code> &amp; drop old column).
              </Callout>
            </>
          ),
        },
        {
          id: 'data-models-check',
          title: 'Retrieval Check: Normalization vs. Intentional Snapshot',
          subtitle: 'Apply 1NF–3NF, M:N join tables, and snapshot denormalization to an e-commerce schema review.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are designing an e-commerce database. 500,000 products belong to multiple categories, customers frequently update their default billing address, and every completed order must permanently preserve the exact shipping address used at checkout."
              prompt="Which schema design prevents update anomalies without silently corrupting historical invoices?"
              options={[
                {
                  id: 'a',
                  label: 'Normalize customers, products, and categories (with a product_categories join table), and copy shipping_address_snapshot into each order row at checkout',
                  detail: '3NF single source of truth for live profiles/catalog; immutable snapshot for historical orders',
                },
                {
                  id: 'b',
                  label: 'Enforce strict 3NF everywhere by pointing orders.address_id directly to customers.default_address_id with zero snapshots',
                  detail: 'Editing a customer’s address retroactively rewrites every historical invoice',
                },
                {
                  id: 'c',
                  label: 'Store category_ids as a comma-separated string on products and copy the customer’s live email & name into every order row',
                  detail: 'Violates 1NF (breaks FK checks & indexed category filters) and reintroduces Update Anomalies',
                },
                {
                  id: 'd',
                  label: 'Embed every purchased product’s full catalog metadata inside each customer’s JSON document',
                  detail: 'Massive write amplification whenever any of 500,000 product titles or categories changes',
                },
              ]}
              correctId="a"
              explanation="Live mutable facts (customer profiles, product names, M:N category memberships) belong in normalized 3NF tables connected by a product_categories join table so edits touch one authoritative row. An order's checkout shipping address, however, is an immutable point-in-time historical fact — copying shipping_address_snapshot into the order row is principled denormalization."
            />
          ),
          terms: ['Normalization', 'Join Table', 'Denormalization', 'Update Anomaly'],
          notes: (
            <>
              <p>
                Walk through why option A is the exact normalization boundary while B, C, and D break:
              </p>
              <ul>
                <li>
                  <strong>Why A works:</strong> Live mutable entities (<code>customers</code>, <code>products</code>,{' '}
                  <code>categories</code>) belong in normalized 3NF tables joined by a{' '}
                  <code>product_categories</code> junction table, so editing a customer address or product name
                  updates one row. Meanwhile, <code>orders.shipping_address_snapshot</code> captures an immutable
                  point-in-time fact at checkout.
                </li>
                <li>
                  <strong>Why B, C, and D fail:</strong> Pure 3NF without a snapshot (B) retroactively alters past
                  invoices whenever a user moves; comma-separated lists (C) violate 1NF and break Foreign Key checks;
                  and copying full product catalogs into every customer document (D) creates massive write
                  amplification on every price or title edit.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'workloads-and-dbms-architecture',
      number: '1.2.2',
      title: 'SQL, OLTP vs. OLAP Workloads & The Complete DBMS Map',
      depth: 'mechanism',
      summary:
        'Bridge declarative SQL to Relational Algebra, contrast OLTP vs. OLAP storage layouts, trace a real read and crash-safe WAL write end-to-end across Chapters 2–11, and examine production process models & security boundaries.',
      prerequisites: ['Section 1.2.1 (Relational Model & Data Models)'],
      terms: [
        'Declarative SQL',
        'Relational Algebra',
        'Bag (Multiset) Algebra',
        'Three-Valued Logic (Kleene K3)',
        "Codd's Theorem",
        'OLTP',
        'OLAP',
        'Row Store',
        'Column Store',
        'Run-Length Encoding (RLE)',
        'SQL Parser',
        'System Catalog',
        'Table Statistics',
        'Query Optimizer',
        'Execution Engine',
        'Buffer Pool',
        'Write-Ahead Log (WAL)',
        'Checkpointing',
        'Row-Level Security (RLS)',
        'Parameterized Queries',
      ],
      slides: [
        {
          id: 'declarative-sql-relational-algebra',
          title: 'Declarative SQL & Relational Algebra: Ask What, Not How',
          subtitle: 'SQL lets you declare the result you want; the DBMS compiles it into four composable Relational Algebra operators.',
          tag: 'Query Language',
          takeaway: 'Codd’s Physical Data Independence works because SQL declares WHAT rows you want, freeing the optimizer (Ch 8–9) to choose HOW to execute σ, π, ⋈, and γ.',
          visual: <DeclarativeSqlSvg />,
          terms: ['Declarative SQL', 'Relational Algebra', 'Selection', 'Projection', 'Join', 'Aggregation'],
          notes: (
            <>
              <p>
                Notice how every SQL clause maps directly to a mathematical <strong>Relational Algebra</strong>{' '}
                operator that the Execution Engine (Chapter 8) evaluates as a tree of data streams:
              </p>
              <ul>
                <li>
                  <strong>Selection (<code>σ</code> / <code>WHERE</code>):</strong> Filters rows that satisfy a
                  predicate (e.g., <code>status = &apos;paid&apos;</code>).
                </li>
                <li>
                  <strong>Projection (<code>π</code> / <code>SELECT</code>):</strong> Keeps only the requested
                  columns (e.g., <code>region</code>, <code>amount</code>) and drops the rest.
                </li>
                <li>
                  <strong>Join (<code>⋈</code> / <code>JOIN ... ON</code>):</strong> Combines rows from two
                  tables whose key values match (e.g., Hash Join, Merge Join, or Index Nested-Loop Join in Ch 8).
                </li>
                <li>
                  <strong>Aggregation (<code>γ</code> / <code>GROUP BY</code> + <code>SUM()</code>):</strong>{' '}
                  Groups matching rows into buckets and computes summary functions (<code>SUM</code>,{' '}
                  <code>COUNT</code>, <code>AVG</code>).
                </li>
              </ul>
              <Callout kind="invariant" title="Why Relational Algebra Matters for Performance">
                Because Relational Algebra obeys algebraic equivalence laws (for instance, pushing a{' '}
                <code>WHERE</code> filter <em>below</em> a <code>JOIN</code> produces the exact same answer while
                shrinking intermediate rows by 100×), the Query Optimizer in <strong>Chapter 9</strong> can
                safely rewrite your SQL into dramatically faster physical execution plans without changing
                application code.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Relational Model of Data for Large Shared Data Banks',
              authors: 'E. F. Codd',
              venue: 'Communications of the ACM, Vol. 13, No. 6',
              year: 1970,
              note: 'Defined relational algebra operations and physical data independence.',
            },
          ],
        },
        {
          id: 'bag-algebra-and-kleene-3vl',
          title: 'Formal Semantics: Bag Relational Algebra & Kleene 3-Valued Logic',
          subtitle:
            'Real SQL operates over multisets (bags) and UNKNOWN NULLs — breaking naive set-algebra laws and boolean tautologies.',
          tag: 'Formal Semantics',
          fragments: 1,
          takeaway:
            'SQL is a Bag Algebra (UNION ALL preserves multiplicity; set laws like idempotence break) paired with Kleene K₃ three-valued logic (T, F, U), where WHERE drops UNKNOWN rows.',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
                    1. Set vs. Bag (Multiset) Algebra &amp; Codd&apos;s Limit
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    SQL tables allow duplicates (<code>UNION ALL</code>, <code>SELECT</code> without <code>DISTINCT</code>)
                    because deduplication requires <MathFormula tex="O(N \log N)" /> sort/hash!
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.05rem' }}>
                      <li>
                        <strong>Broken Set Laws:</strong> <MathFormula tex="R \cup_{\text{bag}} R \neq R" />, and{' '}
                        <MathFormula tex="\sigma_{p_1 \lor p_2}(R) \neq \sigma_{p_1}(R) \cup_{\text{bag}} \sigma_{p_2}(R)" />{' '}
                        when rows satisfy both predicates!
                      </li>
                      <li>
                        <strong>Codd&apos;s Completeness (1972):</strong> Pure Set Relational Algebra (RA) <MathFormula tex="\equiv" /> Safe
                        Relational Calculus <MathFormula tex="\equiv" /> First-Order Logic (FO).
                      </li>
                      <li>
                        <strong>Aho–Ullman Limit (1979):</strong> FO/RA cannot express{' '}
                        <strong>Transitive Closure</strong> (reachability of arbitrary depth) — motivating SQL{' '}
                        <code>WITH RECURSIVE</code> and Datalog!
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>
                    2. Kleene 3-Valued Logic (<MathFormula tex="K_3" />) for SQL NULL
                  </div>
                  <table className="mono" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem', textAlign: 'center', marginBottom: '0.4rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1.5px solid var(--border-strong)' }}>
                        <th style={{ padding: '0.22rem' }}>A</th>
                        <th style={{ padding: '0.22rem' }}>B</th>
                        <th style={{ padding: '0.22rem' }}>A AND B</th>
                        <th style={{ padding: '0.22rem' }}>A OR B</th>
                        <th style={{ padding: '0.22rem' }}>NOT A</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { a: 'T', b: 'U', and: 'U', or: 'T', not: 'F' },
                        { a: 'F', b: 'U', and: 'F', or: 'U', not: 'T' },
                        { a: 'U', b: 'U', and: 'U', or: 'U', not: 'U' },
                      ].map((r) => (
                        <tr key={`${r.a}-${r.b}`} style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.22rem', fontWeight: 700 }}>{r.a}</td>
                          <td style={{ padding: '0.22rem', color: 'var(--warn)', fontWeight: 700 }}>{r.b}</td>
                          <td style={{ padding: '0.22rem', fontWeight: 700, color: r.and === 'U' ? 'var(--warn)' : 'var(--text)' }}>{r.and}</td>
                          <td style={{ padding: '0.22rem', fontWeight: 700, color: r.or === 'T' ? 'var(--ok)' : 'var(--warn)' }}>{r.or}</td>
                          <td style={{ padding: '0.22rem', fontWeight: 700 }}>{r.not}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                    <strong style={{ color: 'var(--danger)' }}>Classic SQL Pitfall:</strong> <code>WHERE</code> keeps
                    only <code>TRUE</code> rows (dropping <code>UNKNOWN</code>). Thus{' '}
                    <code>WHERE x NOT IN (1, NULL)</code> expands to <code>x != 1 AND x != NULL</code> →{' '}
                    <code>T AND U = U</code> → returns <strong>0 rows</strong>! (Law of Excluded Middle{' '}
                    <MathFormula tex="P \lor \neg P" /> fails!)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Bag (Multiset) Algebra', 'Three-Valued Logic (Kleene K3)', "Codd's Theorem", 'Transitive Closure'],
          notes: (
            <>
              <p>
                Query optimizers (Chapter 9) must carefully track bag multiplicities and nullable columns: pushing a
                join or rewriting <code>NOT IN (SELECT col FROM t)</code> into an anti-join is{' '}
                <strong>invalid</strong> unless the optimizer proves <code>t.col IS NOT NULL</code> (via{' '}
                <code>NOT NULL</code> constraints in the catalog). Conversely, <code>NOT EXISTS</code> uses two-valued
                existential semantics and handles <code>NULL</code>s safely without returning an empty set!
              </p>
              <Callout kind="invariant" title="Codd's Theorem & Safe Relational Calculus">
                In 1972, E. F. Codd proved that Relational Algebra has the exact same expressive power as{' '}
                <strong>Safe Tuple/Domain Relational Calculus</strong> (first-order logic restricted to domain-independent
                queries so expressions never return infinite relations like <MathFormula tex="\{x \mid \neg R(x)\}" />).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Relational Completeness of Data Base Sublanguages',
              authors: 'E. F. Codd',
              venue: 'Courant Computer Science Symposia 6: Data Base Systems',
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
          id: 'oltp-vs-olap',
          title: 'Two Opposing Workloads: OLTP vs. OLAP',
          subtitle: 'Almost every database workload falls into one of two drastically different access patterns.',
          tag: 'Workloads',
          fragments: 1,
          takeaway: 'OLTP executes thousands of tiny point reads/writes per second for live users; OLAP scans millions of rows across a few columns for analytics.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OLTP — Online Transaction Processing
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Powers live user-facing apps: placing an order, transferring money, logging in.
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.74rem', marginBottom: '0.55rem' }}>
                    SELECT * FROM users WHERE id = 42;
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Rows touched:</strong> 1 to ~20 complete rows per query</div>
                    <div><strong>Traffic:</strong> Thousands of concurrent reads &amp; writes/sec</div>
                    <div><strong>Latency goal:</strong> 1–10 milliseconds</div>
                    <div><strong>Bottleneck:</strong> Random NVMe IOPS, WAL fsync &amp; lock/MVCC contention</div>
                    <div><strong>Engines:</strong> PostgreSQL, MySQL, SQLite</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    OLAP — Online Analytical Processing
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Powers dashboards, ML features, and executive reports over historical data.
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.74rem', marginBottom: '0.55rem' }}>
                    SELECT region, SUM(amount) FROM orders GROUP BY region;
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div><strong>Rows touched:</strong> Millions to billions of rows, only 2–4 columns</div>
                    <div><strong>Traffic:</strong> Tens of heavy read queries + bulk batch loads</div>
                    <div><strong>Latency goal:</strong> Hundreds of milliseconds to seconds</div>
                    <div><strong>Bottleneck:</strong> Sequential scan bandwidth &amp; CPU vector execution</div>
                    <div><strong>Engines:</strong> DuckDB, ClickHouse, Snowflake, BigQuery</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['OLTP', 'OLAP'],
          notes: (
            <>
              <p>
                Running heavy OLAP queries directly on a busy production OLTP database is one of the most
                frequent causes of production outages: one 500-million-row analytics report floods storage
                bandwidth and evicts hot user pages out of the Buffer Pool, causing checkout latencies to spike
                from 5 ms to 5 seconds.
              </p>
              <p>
                That is why most organizations keep live transactions in an OLTP database (like PostgreSQL) and
                stream or ETL data into a separate OLAP warehouse or lakehouse (covered in{' '}
                <strong>Chapter 11</strong>) optimized specifically for wide columnar scans.
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (DDIA)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Chapter 3 contrasts OLTP vs. OLAP workloads and motivates row vs. column-oriented storage.',
            },
          ],
        },
        {
          id: 'row-vs-column-storage',
          title: 'Why Row Stores and Column Stores Both Exist',
          subtitle: 'How bytes are laid out sequentially on disk decides whether point lookups or analytical scans win by 10×–50×.',
          tag: 'Storage Intuition',
          takeaway: 'Row stores keep all 45 fields of one record together (fast OLTP); column stores pack identical fields together so OLAP skips unused columns and compresses 5×–20× tighter.',
          visual: <RowVsColumnSvg />,
          terms: ['Row Store', 'Column Store', 'Run-Length Encoding (RLE)', 'OLTP', 'OLAP'],
          notes: (
            <>
              <p>
                Storage devices always transfer fixed-size multi-kibibyte pages — you pay I/O bandwidth for
                every byte pulled off NVMe SSD or cloud object storage, whether your query uses it or throws it
                away.
              </p>
              <ul>
                <li>
                  <strong>Row Store advantage:</strong> When an OLTP request fetches order <code>#2</code> (all
                  45 columns) or inserts a brand-new order, every byte of that row sits contiguously in one
                  8 KiB disk page. One page read or write handles the entire entity.
                </li>
                <li>
                  <strong>Column Store advantage:</strong> When an OLAP query computes{' '}
                  <code>SUM(amount) GROUP BY region</code> across 100M orders, a column store reads <em>only</em>{' '}
                  the <code>region</code> and <code>amount</code> column segments and skips the other 43 columns
                  completely! Moreover, storing homogeneous values side-by-side enables{' '}
                  <strong>Run-Length Encoding (RLE)</strong>, dictionary encoding, and delta encoding — cutting
                  I/O by 5×–20×.
                </li>
                <li>
                  <strong>Engines vs. Open File Formats:</strong> Note that <strong>Apache Parquet</strong> is
                  an open columnar <em>file format</em> (used in data lakes and Iceberg, Ch 5 &amp; Ch 11),
                  whereas <strong>DuckDB</strong> and <strong>ClickHouse</strong> are full OLAP{' '}
                  <em>query engines</em> that read and execute vectorized analytics over columnar storage.
                </li>
              </ul>
              <Callout kind="invariant" title="Where We Go Deeper">
                In <strong>Chapter 3</strong> we examine exact byte layouts inside 8 KiB slotted pages, in{' '}
                <strong>Chapter 5</strong> we unpack modern columnar engines &amp; Parquet compression, and in{' '}
                <strong>Chapter 11</strong> we scale columnar lakehouses across cloud object storage.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'C-Store: A Column-Oriented DBMS',
              authors: 'Michael Stonebraker, Daniel J. Abadi, Adam Batkin, Xuedong Chen, et al.',
              venue: 'Proceedings of the 31st VLDB Conference',
              year: 2005,
              note: 'Seminal architecture paper establishing modern column-oriented storage, late materialization, and columnar compression.',
            },
          ],
        },
        {
          id: 'single-node-dbms-map',
          title: 'The Big Map: Tracing SELECT name FROM users WHERE id = 42',
          subtitle: 'Step through one real SQL read from client to NVMe SSD and back — every stop maps directly to Chapters 2–12.',
          tag: 'Course Map',
          takeaway: 'Every chapter zooms into one exact stop on this architecture: SQL & Modeling (Ch 2), Storage & Buffer Pool (Ch 3), Indexes (Ch 4–5), Concurrency & WAL (Ch 6–7), Execution & Optimization (Ch 8–9), Distributed NewSQL (Ch 10), Warehouses/Lakehouses/Vector DBs (Ch 11), and Specialized Engines (Ch 12).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="End-to-End Lifecycle of One Read Query Inside a DBMS"
                actors={[
                  { id: 'client', label: 'Client App', sublabel: 'SQL Request' },
                  { id: 'planner', label: 'Parser & Optimizer', sublabel: 'Chapters 2, 8–9' },
                  { id: 'exec', label: 'Execution & Txn Mgr', sublabel: 'Chapters 6–8' },
                  { id: 'cache', label: 'Index & Buffer Pool', sublabel: 'Chapters 3–5' },
                  { id: 'disk', label: 'Disk & WAL Storage', sublabel: 'Chapters 3 & 7' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'planner',
                    label: 'Parse & validate SQL',
                    cost: 'Ch 2, 8–9',
                    detail:
                      'Client sends "SELECT name FROM users WHERE id = 42". The SQL Parser checks grammar (Ch 2) and consults the System Catalog (internal metadata tables storing schemas, column types, and index definitions) to verify users.id and users.name exist.',
                  },
                  {
                    from: 'planner',
                    to: 'planner',
                    label: 'Optimize using table stats',
                    cost: 'Ch 9',
                    detail:
                      'The Query Optimizer reads Table Statistics (row counts, column value histograms, and distinct-value estimates) to compare "full 10M-row table scan" vs. "4-hop primary-key index lookup", picking the cheap index plan.',
                  },
                  {
                    from: 'planner',
                    to: 'exec',
                    label: 'Start snapshot & execute',
                    cost: 'Ch 6 & 8',
                    detail:
                      'The Transaction Manager (Ch 6) assigns a consistent read snapshot so concurrent writers cannot leak uncommitted edits. The Execution Engine (Ch 8) runs the physical operator plan.',
                  },
                  {
                    from: 'exec',
                    to: 'cache',
                    label: 'Index lookup & Buffer Pool',
                    cost: 'Ch 3–5',
                    detail:
                      'The Index Engine (Ch 4–5) maps id = 42 to exact disk Page #41,208 and checks whether that 8 KiB page is already resident in the RAM Buffer Pool (Ch 3).',
                  },
                  {
                    from: 'cache',
                    to: 'disk',
                    label: 'Cache miss → read 8 KiB page',
                    cost: '~50 µs · Ch 3',
                    detail:
                      'Page #41,208 is not in RAM yet, so the Storage Manager issues a single 8 KiB read to the NVMe SSD.',
                  },
                  {
                    from: 'disk',
                    to: 'cache',
                    label: 'Load page into Buffer Pool',
                    cost: 'Ch 3',
                    kind: 'return',
                    detail:
                      'The 8 KiB page lands in a pinned Buffer Pool frame in RAM so future lookups hit memory in ~100 ns without touching disk.',
                  },
                  {
                    from: 'cache',
                    to: 'exec',
                    label: 'Return row 42 from RAM page',
                    cost: '~100 ns',
                    kind: 'return',
                    detail:
                      'The Buffer Pool hands a pinned pointer for Page #41,208 to the Execution Engine, which reads user 42 and unpins the frame.',
                  },
                  {
                    from: 'exec',
                    to: 'client',
                    label: 'Project name = "Alice" & reply',
                    cost: 'Return',
                    kind: 'return',
                    detail:
                      'The Execution Engine applies Projection (π) to keep only the requested "name" column ("Alice") and streams the result row back to the Client App.',
                  },
                ]}
              />

              <div className="lab-grid-2" style={{ gap: '0.5rem' }}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.42rem 0.65rem', fontSize: '0.75rem' }}>
                  <strong style={{ color: 'var(--teal)' }}>Chapter 10 — Distributed DBs &amp; NewSQL:</strong>{' '}
                  Shards &amp; replicates this node across machines with Raft/Paxos &amp; distributed txns (Spanner, CockroachDB, TiDB, FDB, Calvin).
                </div>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)', padding: '0.42rem 0.65rem', fontSize: '0.75rem' }}>
                  <strong style={{ color: 'var(--purple)' }}>Chapters 11–12 — Lakehouses, Vectors &amp; Specialized Engines:</strong>{' '}
                  Cloud OLAP &amp; HNSW vectors (Ch 11), plus TSDB, Graph, Spatial, Embedded SQLite WAL &amp; Redis/Valkey (Ch 12).
                </div>
              </div>
            </div>
          ),
          terms: ['SQL Parser', 'System Catalog', 'Table Statistics', 'Query Optimizer', 'Execution Engine', 'Buffer Pool'],
          notes: (
            <>
              <p>
                Notice how all 12 chapters of this handbook build strictly bottom-up so every layer rests on
                mechanisms you already understand:
              </p>
              <ol>
                <li>
                  <strong>Chapter 2 (Relational Modeling, SQL Mastery, Windows &amp; Temporal):</strong> ER/EER
                  schemas, TRC/DRC &amp; Codd’s Theorem, 4NF/5NF, joins &amp; NULL traps, WindowAgg internals,
                  WITH RECURSIVE, SQL:2011 bitemporal schemas, and production SQL patterns.
                </li>
                <li>
                  <strong>Chapter 3 (Storage &amp; Buffer Pool):</strong> Slotted 8 KiB pages, heap files, OS
                  Page Cache vs. Direct I/O, and LRU-K/Clock Buffer Pool eviction.
                </li>
                <li>
                  <strong>Chapters 4 &amp; 5 (B+Trees, LSM-Trees &amp; Columnar Storage):</strong> High-fanout
                  B+Trees, B-Link latch crabbing, write-optimized LSM-Trees + Bloom filters, and Parquet/DuckDB
                  columnar storage.
                </li>
                <li>
                  <strong>Chapters 6 &amp; 7 (Transactions, Concurrency &amp; Crash Recovery):</strong> 2PL,
                  MVCC, Snapshot Isolation, SSI, Write-Ahead Logging (WAL), ARIES recovery, and cloud storage
                  disaggregation (Aurora/Neon).
                </li>
                <li>
                  <strong>Chapters 8 &amp; 9 (Query Execution &amp; Optimization):</strong> Volcano vs.
                  Vectorized &amp; JIT execution, Hash/Merge joins, System R / Cascades cost-based optimization,
                  and reading production <code>EXPLAIN ANALYZE</code> plans.
                </li>
                <li>
                  <strong>Chapter 10 (Distributed Databases &amp; NewSQL):</strong> Sharding, Raft/Paxos
                  replication, 2PC, TrueTime/HLC, Spanner, CockroachDB, TiDB, FoundationDB, and Calvin.
                </li>
                <li>
                  <strong>Chapter 11 (Data Warehouses, Lakehouses, Big Data &amp; AI Vector Indexes):</strong>{' '}
                  Cloud OLAP (Snowflake/BigQuery), Apache Iceberg/Delta Lake, Spark/Flink streaming, and
                  HNSW/IVF/DiskANN vector search.
                </li>
                <li>
                  <strong>Chapter 12 (Specialized Engines: Time-Series, Graph, Spatial, SQLite &amp; Redis/Valkey):</strong>{' '}
                  Gorilla/Chimp TSDBs, Neo4j/Kùzu &amp; ISO GQL graphs, PostGIS GiST/S2/H3 spatial indexing, SQLite
                  WAL/Litestream/libSQL, and Redis/Valkey epoll &amp; BGSAVE COW mechanics.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Architecture of a Database System',
              authors: 'Joseph M. Hellerstein, Michael Stonebraker, James Hamilton',
              venue: 'Foundations and Trends in Databases, Vol. 1, No. 2',
              year: 2007,
              note: 'End-to-end walkthrough of parser, optimizer, executor, transactional storage, and buffer management.',
            },
          ],
        },
        {
          id: 'write-path-preview',
          title: 'Preview: Why a Crash-Safe Write (UPDATE) Needs a WAL + Buffer Pool',
          subtitle: 'Tracing UPDATE users SET balance = 600 WHERE id = 42 shows how engines achieve fast commits AND crash durability.',
          tag: 'Write Path Preview',
          takeaway: 'Databases lock the row, mutate the 8 KiB Buffer Pool page + stage a WAL record in RAM, fsync() the sequential WAL BEFORE acknowledging COMMIT, and lazily checkpoint dirty pages in the background.',
          visual: <WritePathArchitectureSvg />,
          terms: ['Write-Ahead Log (WAL)', 'Buffer Pool', 'Checkpointing', 'fsync()', 'sequential write', 'random write'],
          notes: (
            <>
              <p>
                Study the exact ordering of Steps ② and ③ — getting this order right is the heart of the{' '}
                <strong>Write-Ahead Logging (WAL)</strong> protocol (built in full in Chapter 7):
              </p>
              <ol>
                <li>
                  <strong>① Coordinate Writers (Ch 6):</strong> Acquire a row lock or create an MVCC version so
                  concurrent transactions cannot interleave and cause a Lost Update.
                </li>
                <li>
                  <strong>② Edit Buffer Pool Page &amp; Stage WAL Record in RAM (Ch 3 &amp; 7):</strong> Update
                  Alice’s row (<code>$500 → $600</code>) inside Page #41,208 in the RAM Buffer Pool (~100 ns),
                  flag the page as <em>dirty</em>, and append the compact undo/redo record to the in-RAM WAL
                  Buffer.
                </li>
                <li>
                  <strong>③ Flush WAL Sequentially (<code>fsync</code>) Before <code>COMMIT</code> Ack (Ch 7):</strong> Append the WAL
                  Buffer sequentially to NVMe SSD (tagged with a monotonically increasing{' '}
                  <strong>Log Sequence Number (LSN)</strong> like <code>901</code>) and call <code>fsync()</code> before replying{' '}
                  <code>COMMIT OK</code>. Because sequential appends are orders of magnitude faster than random
                  in-place overwrites across scattered table &amp; index files, commits stay fast AND survive
                  instant power loss. (And the <em>Write-Ahead</em> invariant guarantees a dirty page is never
                  flushed to table files before its WAL record is already on disk.)
                </li>
                <li>
                  <strong>④ Lazy Background Checkpointing (Ch 3 &amp; 7):</strong> A background checkpointer
                  periodically flushes batches of dirty Buffer Pool pages to the main Table &amp; Index files,
                  keeping crash-recovery replay time bounded.
                </li>
              </ol>
              <p>
                We start building the relational modeling &amp; SQL layer in{' '}
                <strong>Chapter 2: Relational Modeling, SQL Mastery, Windows &amp; Temporal Schemas</strong>, then
                open the storage engine in <strong>Chapter 3: Disk Pages &amp; Buffer Pool Management</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Transaction Concept: Virtues and Limitations',
              authors: 'Jim Gray',
              venue: 'Proceedings of the 7th VLDB Conference',
              year: 1981,
              note: 'Establishes the write-ahead logging invariant linking volatile buffer frames to durable log records.',
            },
          ],
        },
        {
          id: 'deployment-and-trust-boundaries',
          title: 'Production Lenses: Embedded vs. Client-Server & Trust Boundaries',
          subtitle: 'Before diving into storage bytes, understand how real engines run in OS memory — and how the SQL parser defends your data.',
          tag: 'Production Lens',
          fragments: 1,
          takeaway: 'Choose embedded engines (SQLite/DuckDB) for zero-hop local work, pool connections in front of process-per-connection servers (Postgres + PgBouncer), and enforce authorization & parameterized queries at the DBMS trust boundary.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', margin: 0 }}>
                    Deployment &amp; Concurrency Process Models
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--ok)' }}>Embedded In-Process (SQLite, DuckDB):</strong> Linked
                    as a library inside your app process. Zero TCP hop (~100 ns call overhead) — ideal for
                    mobile/edge, local CLI tools, and in-process OLAP.
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--accent)' }}>Process-per-Connection (PostgreSQL):</strong>{' '}
                    Forks one OS backend process per client (~5–10 MiB RAM each). Strong fault isolation, which
                    is why high-fanout production services place <code>PgBouncer</code> connection pooling in
                    front of Postgres.
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--purple)' }}>Thread-per-Connection (MySQL InnoDB):</strong>{' '}
                    Runs lightweight OS threads sharing one address space (and optional thread pools) for lower
                    per-connection memory overhead.
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', margin: 0 }}>
                    The DBMS Security &amp; Trust Boundary
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--accent)' }}>RBAC &amp; Row-Level Security (RLS):</strong>{' '}
                    Role-Based Access Control scopes table/column privileges; <code>RLS</code> policies inject
                    automatic predicates (<code>tenant_id = current_tenant()</code>) inside the engine so an
                    app bug cannot leak cross-tenant rows.
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--danger-soft)', border: '1px solid var(--danger-border)', fontSize: '0.76rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      ✗ String Concatenation → SQL Injection at Parser
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem' }}>
                      &quot;SELECT * FROM users WHERE id = &quot; + &quot;42 OR 1=1&quot;
                    </div>
                  </div>
                  <div style={{ padding: '0.42rem 0.55rem', borderRadius: 6, background: 'var(--ok-soft)', border: '1px solid var(--ok-border)', fontSize: '0.76rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      ✓ Parameterized Queries (Bind Variables)
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem' }}>
                      PREPARE: SELECT * FROM users WHERE id = $1  ·  ARGS: [&quot;42 OR 1=1&quot;]
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Row-Level Security (RLS)', 'Parameterized Queries', 'PgBouncer', 'SQL Parser'],
          notes: (
            <>
              <p>
                Architectural choices outside the storage engine often decide whether a database survives
                production traffic spikes:
              </p>
              <ul>
                <li>
                  <strong>Connection Explosion in PostgreSQL:</strong> Opening 5,000 direct client connections
                  to PostgreSQL spawns 5,000 OS processes — consuming tens of gibibytes of RAM and triggering
                  severe OS context-switching and lock contention. Transaction-mode pooling via{' '}
                  <strong>PgBouncer</strong> multiplexes 5,000 app sockets onto ~100 active Postgres backends.
                </li>
                <li>
                  <strong>Why Parameterized Queries Eliminate SQL Injection:</strong> The wire protocol sends
                  the SQL template (<code>WHERE id = $1</code>) to the <strong>SQL Parser</strong> separately
                  from the bound parameter value. Because the parser builds the Abstract Syntax Tree{' '}
                  <em>before</em> binding values, user data can never alter SQL grammar.
                </li>
              </ul>
              <Callout kind="production" title="Defense in Depth">
                Never rely solely on application-layer checks for multi-tenant isolation or least-privilege
                credentials. Combine per-service DB roles (RBAC), Postgres <code>RLS</code> policies on
                sensitive tenant tables, TLS in transit, and strictly parameterized drivers.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Architecture of a Database System',
              authors: 'Joseph M. Hellerstein, Michael Stonebraker, James Hamilton',
              venue: 'Foundations and Trends in Databases, Vol. 1, No. 2',
              year: 2007,
              note: 'Section 2 compares process-per-worker, thread-per-worker, and process-pool DBMS concurrency architectures.',
            },
          ],
        },
        {
          id: 'workloads-architecture-check',
          title: 'Retrieval Check: Matching Storage Layout to Workload',
          subtitle: 'Evaluate Staff-level storage misconceptions before diving into Chapters 2–3.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An analytics dashboard runs: SELECT region, AVG(latency_ms) FROM request_logs WHERE day = '2026-10-01' GROUP BY region over 500 million rows. Each row has 45 columns totaling ~1.2 KiB (~600 GiB total)."
              prompt="Why is a column-oriented storage engine dramatically faster than a row-oriented engine for this query?"
              options={[
                {
                  id: 'a',
                  label: 'It reads only the 3 referenced columns (day, region, latency_ms) off storage instead of all 45 columns — cutting I/O by >10× and compressing homogeneous values tightly (e.g., RLE)',
                  detail: 'Columnar layout avoids dragging 42 unused columns into RAM and unlocks 5×–20× compression',
                },
                {
                  id: 'b',
                  label: 'Adding an unclustered B-Tree index on (day, region) in a row store avoids table page reads and always beats columnar scans on 500M-row aggregations',
                  detail: 'Fetching latency_ms for 500M rows via a non-covering index causes catastrophic random I/O or falls back to a full 600 GiB scan',
                },
                {
                  id: 'c',
                  label: 'Column stores bypass disk I/O by computing aggregations directly from the sequential Write-Ahead Log (WAL) in RAM',
                  detail: 'WAL is a transactional crash-recovery log, not a columnar analytical scan store',
                },
                {
                  id: 'd',
                  label: 'Row stores must run GROUP BY single-threaded, whereas column stores win solely by running across multiple CPU cores',
                  detail: 'Row stores like PostgreSQL support parallel aggregation yet remain I/O-bound reading all 45 columns',
                },
              ]}
              correctId="a"
              explanation="In a row store, all 45 columns of every ~1.2 KiB row sit adjacent on disk, forcing the engine to scan ~600 GiB just to inspect 3 narrow fields (~20 bytes/row) — even with parallel workers, disk bandwidth is saturated by 42 unused columns, and a non-covering secondary index cannot fetch latency_ms without touching table pages. A column store reads only those 3 column segments (~10 GiB raw, often 1–2 GiB compressed via RLE/dictionary coding), delivering a 10×–50× speedup."
            />
          ),
          terms: ['OLAP', 'Column Store', 'Row Store', 'Run-Length Encoding (RLE)'],
          notes: (
            <>
              <p>
                Option A captures the core storage-layout physics: in a row store, all 45 columns (~1.2 KiB per row)
                live contiguously inside each 8 KiB page, so scanning 500M rows drags ~600 GiB off storage even
                though the query only needs <code>day</code>, <code>region</code>, and <code>latency_ms</code>.
              </p>
              <p>
                Why the distractors fail: (B) a non-covering secondary index on <code>(day, region)</code> still has
                to chase millions of random table-heap pointers to read <code>latency_ms</code>; (C) the
                Write-Ahead Log is a sequential crash-recovery journal, not an analytical scan file; and (D) even
                multi-core parallel workers in PostgreSQL hit the exact same 600 GiB I/O ceiling when reading all 45
                columns. With this foundation in place, you are ready for <strong>Chapter 2</strong> on relational
                modeling, calculi, 4NF/5NF, SQL windows, and temporal schemas.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
