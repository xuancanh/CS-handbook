import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

function StarVsSnowflakeSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Kimball Star Schema with denormalized dimension tables and Snowflake Schema with multi-hop normalized sub-dimensions"
    >
      {/* Left: Star Schema */}
      <rect x="14" y="12" width="386" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="207" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Kimball Star Schema (1-Hop Joins)
      </text>

      {/* Center Fact */}
      <rect x="132" y="102" width="150" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="207" y="123" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        fact_sales
      </text>
      <text x="207" y="139" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        date_sk, prod_sk, cust_sk
      </text>
      <text x="207" y="153" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        qty, net_usd (additive)
      </text>

      {/* Dimensions around Star */}
      <rect x="28" y="48" width="124" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="90" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_date</text>
      <text x="90" y="79" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">day, month, fiscal_qtr</text>
      <line x1="115" y1="88" x2="155" y2="102" stroke="var(--accent)" strokeWidth="1.4" />

      <rect x="262" y="48" width="124" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="324" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_product</text>
      <text x="324" y="79" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">sku, brand, category</text>
      <line x1="295" y1="88" x2="255" y2="102" stroke="var(--accent)" strokeWidth="1.4" />

      <rect x="122" y="186" width="170" height="48" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="204" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">dim_customer (Conformed)</text>
      <text x="207" y="218" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">cust_sk, tier, city, region</text>
      <line x1="207" y1="164" x2="207" y2="186" stroke="var(--accent)" strokeWidth="1.4" />

      {/* Right: Snowflake Schema */}
      <rect x="420" y="12" width="386" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="613" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Snowflake Schema (Normalized Hierarchy)
      </text>

      <rect x="440" y="102" width="120" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="500" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        fact_sales
      </text>
      <text x="500" y="140" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        prod_sk, cust_sk
      </text>

      <rect x="590" y="56" width="96" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="638" y="74" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_product</text>
      <text x="638" y="88" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">brand_id (FK)</text>
      <line x1="560" y1="115" x2="590" y2="80" stroke="var(--warn)" strokeWidth="1.4" />

      <rect x="706" y="56" width="88" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="750" y="74" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_brand</text>
      <text x="750" y="88" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">cat_id (FK)</text>
      <line x1="686" y1="77" x2="706" y2="77" stroke="var(--warn)" strokeWidth="1.4" />

      <rect x="590" y="156" width="96" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="638" y="174" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_customer</text>
      <text x="638" y="188" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">city_id (FK)</text>
      <line x1="560" y1="145" x2="590" y2="174" stroke="var(--warn)" strokeWidth="1.4" />

      <rect x="706" y="156" width="88" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="750" y="174" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">dim_city</text>
      <text x="750" y="188" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">region_id (FK)</text>
      <line x1="686" y1="177" x2="706" y2="177" stroke="var(--warn)" strokeWidth="1.4" />

      <text x="613" y="226" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        More joins per query; columnar compression already deduplicates strings!
      </text>
    </svg>
  );
}

export const dataeng01Topic02DimensionalScd: Topic = {
  id: 'dimensional-modeling-and-scd',
  number: '1.2',
  title: 'Kimball Dimensional Modeling & SCD Types 1–6',
  summary:
    'Design Star and Snowflake schemas with conformed dimensions and declared fact grain, then trace exact row-level versioning for Slowly Changing Dimensions (Types 1–6) and late-arriving facts.',
  status: 'ready',
  sections: [
    {
      id: 'kimball-facts-dimensions-grain',
      number: '1.2.1',
      title: 'Kimball Star vs. Snowflake, Grain Declaration & Conformed Dimensions',
      depth: 'concept',
      summary:
        'Master Ralph Kimball’s four-step dimensional design process: process selection, grain declaration, conformed dimensions, and additive vs. non-additive facts.',
      prerequisites: ['Section 1.1.1 (OLTP vs OLAP)'],
      terms: ['Kimball', 'star schema', 'snowflake schema', 'grain', 'conformed dimension', 'additive fact', 'semi-additive fact', 'degenerate dimension', 'junk dimension'],
      slides: [
        {
          id: 'fact-grain-and-additivity',
          title: 'The #1 Modeling Law: Declare Fact Table Grain First',
          subtitle: 'Every row in a fact table must represent one exact, uniform physical event or snapshot level.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Mixing two grains in one fact table (e.g., order headers and line items) causes silent double-counting in SUM() aggregations.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Fact Table Anatomy &amp; Additivity
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Grain:</strong> e.g., <em>1 row per order line item</em> (<code>order_id + line_num</code>), NOT “orders and sometimes shipping fees.”</li>
                    <li><strong>Additive facts:</strong> Can be summed across <em>every</em> dimension (<code>quantity</code>, <code>line_revenue_usd</code>).</li>
                    <li><strong>Semi-additive facts:</strong> Summable across some dimensions (e.g., account balance across customers) but <strong>never across time</strong> (use <code>LAST_VALUE</code>/<code>AVG</code>).</li>
                    <li><strong>Non-additive facts:</strong> Ratios/percentages (<code>unit_price</code>, <code>margin_pct</code>) — store numerator &amp; denominator instead!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Specialized Dimension Types
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Conformed Dimension:</strong> Shared <code>dim_customer</code> / <code>dim_date</code> referenced identically by <code>fact_orders</code>, <code>fact_support_tickets</code>, and <code>fact_billing</code> (Enterprise Bus Matrix).</li>
                    <li><strong>Degenerate Dimension:</strong> High-cardinality transaction key (<code>order_number</code>, <code>invoice_id</code>) kept directly in the fact table with no separate dimension table.</li>
                    <li><strong>Junk Dimension:</strong> Bundles dozens of low-cardinality flags (<code>is_gift</code>, <code>payment_method</code>, <code>promo_applied</code>) into one compact surrogate-keyed table.</li>
                    <li><strong>Role-Playing Dimension:</strong> One <code>dim_date</code> joined multiple times via views/aliases (<code>order_date_sk</code>, <code>ship_date_sk</code>).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['grain', 'additive fact', 'semi-additive fact', 'degenerate dimension', 'junk dimension', 'role-playing dimension'],
          notes: (
            <>
              <p>
                Suppose an order <code>ORD-900</code> has 2 line items ($30 shirt, $20 socks) and a $10 order-level
                shipping fee. If you naively denormalize <code>shipping_fee = 10</code> onto both line-item rows and a BI
                analyst writes <code>SELECT SUM(shipping_fee)</code>, shipping revenue inflates to $20 (100% error!).
                Declaring an explicit <strong>grain</strong> forces you to either allocate shipping proportionally per
                line item or model order-level charges in a separate header-grain fact table.
              </p>
              <Callout kind="invariant" title="Three Fact Table Families">
                Kimball classifies every fact table into: (1) <strong>Transaction</strong> (1 row per event, sparse),
                (2) <strong>Periodic Snapshot</strong> (1 row per entity per day/month for semi-additive balances &amp;
                inventory), and (3) <strong>Accumulating Snapshot</strong> (1 row per multi-stage lifecycle like an
                order moving through <code>ordered_at</code> → <code>packed_at</code> → <code>shipped_at</code> →{' '}
                <code>delivered_at</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'star-vs-snowflake-schema',
          title: 'Star Schema vs. Snowflake Schema (and Why Columnar Engines Prefer Stars)',
          subtitle: 'Denormalizing hierarchies inside dimension tables cuts join hops while RLE/dictionary compression neutralizes disk bloat.',
          tag: 'Schema Design',
          takeaway: 'Use Star schemas by default: dimensions are tiny (<1% of fact bytes) and columnar dictionary encoding stores repeated category strings nearly for free.',
          visual: <StarVsSnowflakeSvg />,
          terms: ['star schema', 'snowflake schema', 'conformed dimension', 'dictionary encoding'],
          notes: (
            <>
              <p>
                In a <strong>Star Schema</strong>, <code>dim_product</code> stores <code>brand_name</code>,{' '}
                <code>category_name</code>, and <code>department_name</code> directly on the product row, even though
                hundreds of SKUs share the same brand. In a <strong>Snowflake Schema</strong>, those hierarchies are
                split into normalized 3NF sub-tables (<code>dim_product → dim_brand → dim_category</code>).
              </p>
              <p>
                Why did Star Schemas win in modern cloud warehouses? Two physical reasons: (1) dimension tables are small
                (kilobytes to tens of megabytes), whereas facts are terabytes, so 3NF normalization saves negligible
                storage; and (2) columnar formats (Parquet/ORC/Snowflake micro-partitions) automatically{' '}
                <strong>dictionary-encode</strong> repeated string columns like <code>category_name</code> into tiny
                integer IDs under the hood — giving you snowflake-level storage density with zero multi-hop join
                shuffles!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'scd-types-1-through-6',
      number: '1.2.2',
      title: 'Slowly Changing Dimensions (SCD Types 1–6) & Schema Evolution Traps',
      depth: 'internals',
      summary:
        'Trace exact row versions for SCD Types 1, 2, 3, 4, 5, and 6, handle late-arriving dimension updates, and avoid schema evolution traps.',
      prerequisites: ['Section 1.2.1 (Star Schema & Surrogate Keys)'],
      terms: ['SCD Type 1', 'SCD Type 2', 'SCD Type 3', 'SCD Type 4', 'SCD Type 5', 'SCD Type 6', 'surrogate key', 'natural key', 'late-arriving fact'],
      slides: [
        {
          id: 'scd-worked-row-versions',
          title: 'Worked Example: SCD Types 1–6 on Customer Tier Upgrades',
          subtitle: 'Customer 42 signs up as Silver (Jan 1), upgrades to Gold (Feb 1), and becomes Platinum (Mar 10). Inspect how each SCD type stores history.',
          tag: 'Row-Level Trace',
          visual: (
            <StateTrace
              title="Exact Dimension Row Representations After 2 Attribute Changes (Silver → Gold → Platinum)"
              columns={['SCD Strategy', 'Stored Rows in Dimension Table(s)', 'Transition']}
              steps={[
                {
                  label: 'Type 1 (Overwrite)',
                  status: 'normal',
                  summary: 'Updates the single row in place. Zero history retained; past orders now appear under Platinum.',
                  state: {
                    'Row Count (cust=42)': '1 row',
                    'dim_customer rows': '(sk=42, cust=42, tier="Platinum")',
                    'Point-in-Time Join': 'IMPOSSIBLE (Jan/Feb history destroyed)',
                    'Best Use Case': 'Typo fixes, email normalization, current-only flags',
                  },
                },
                {
                  label: 'Type 2 (Versioned Rows)',
                  status: 'ok',
                  summary: 'Closes old row (valid_to = change_date, is_current = false) and inserts new row with fresh surrogate key.',
                  state: {
                    'Row Count (cust=42)': '3 rows',
                    'dim_customer rows': '(sk=101, Silver, Jan1–Feb1, false) | (sk=102, Gold, Feb1–Mar10, false) | (sk=103, Platinum, Mar10–9999, true)',
                    'Point-in-Time Join': 'EXACT via fact.cust_sk = dim.sk (or order_ts BETWEEN valid_from AND valid_to)',
                    'Best Use Case': 'Canonical historical attribution & regulatory audit',
                  },
                },
                {
                  label: 'Type 3 (Previous Column)',
                  status: 'normal',
                  summary: 'Fixed columns on 1 row: tier + prev_tier. Tracks ONLY 1 prior transition.',
                  state: {
                    'Row Count (cust=42)': '1 row',
                    'dim_customer rows': '(sk=42, cust=42, tier="Platinum", prev_tier="Gold", eff="2025-03-10")',
                    'Point-in-Time Join': 'PARTIAL — "Silver" from Jan was permanently evicted on 2nd change',
                    'Best Use Case': 'Planned one-time reorganizations (old_territory vs new_territory)',
                  },
                },
                {
                  label: 'Type 4 & 5 (Mini-Dim / History)',
                  status: 'normal',
                  summary: 'Type 4 splits current profile (fast 1-row dim) from dim_customer_history; Type 5 embeds current_profile_sk inside Type 4 mini-dim.',
                  state: {
                    'Row Count (cust=42)': '1 row in dim_customer + 3 rows in dim_customer_history',
                    'dim_customer rows': 'Main: (sk=42, Platinum) · History: 3 Type-2 audit rows (sk=201..203)',
                    'Point-in-Time Join': 'Join fact→history for as-was; fact→dim_customer for as-is (or Type 5 current_sk)',
                    'Best Use Case': '100M-row dimensions where Type 2 explodes row count from rapid churn',
                  },
                },
                {
                  label: 'Type 6 (Hybrid 1+2+3)',
                  status: 'ok',
                  summary: 'Combines Type 2 rows + Type 1 current_tier updated on ALL historical rows + Type 3 prev_tier.',
                  state: {
                    'Row Count (cust=42)': '3 rows (Type 2 grain)',
                    'dim_customer rows': 'All 3 rows keep historical tier (Silver/Gold/Platinum) AND get current_tier="Platinum" overwritten',
                    'Point-in-Time Join': 'BOTH "as-was" (tier) and "as-is" (current_tier) in ONE join without self-joining!',
                    'Best Use Case': 'Finance dashboards slicing last year’s cohorts by today’s segment',
                  },
                },
              ]}
            />
          ),
          terms: ['SCD Type 1', 'SCD Type 2', 'SCD Type 3', 'SCD Type 4', 'SCD Type 5', 'SCD Type 6', 'surrogate key'],
          notes: (
            <>
              <p>
                Notice why <strong>Type 2</strong> requires a <strong>Surrogate Key</strong> (<code>sk</code>, e.g.,{' '}
                <code>101, 102, 103</code> or a deterministic hash <code>MD5(cust_id || valid_from)</code>) separate
                from the operational <strong>Natural / Business Key</strong> (<code>cust_id = 42</code>): the natural key
                appears 3 times in <code>dim_customer</code>! If a fact table joined on <code>cust_id = 42</code> without
                a date range predicate, every order would fan out 3× and triple revenue.
              </p>
              <p>
                <strong>Half-open intervals <code>[valid_from, valid_to)</code>:</strong> Always use half-open time
                intervals (<code>order_ts &gt;= valid_from AND order_ts &lt; valid_to</code>) rather than inclusive{' '}
                <code>BETWEEN</code> with <code>23:59:59</code> hacks. An order arriving at the exact boundary{' '}
                <code>2025-02-01 00:00:00</code> matches <em>exclusively</em> the new Gold row, never both!
              </p>
            </>
          ),
        },
        {
          id: 'scd2-sql-implementation',
          title: 'Deterministic SCD Type 2 via SQL Window Functions (Functional Style)',
          subtitle: 'Compute an entire SCD Type 2 table purely from an immutable CDC/snapshot log — zero stateful MERGE headaches.',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Pure Recomputable SCD Type 2 Using LAG/LEAD"
              filename="build_dim_customer_scd2.sql"
              language="sql"
              code={`WITH deduped_changes AS (
  -- 1. Collapse consecutive identical states (no-op updates)
  SELECT
    customer_id, tier, region, updated_at,
    LAG(tier) OVER (PARTITION BY customer_id ORDER BY updated_at) AS prev_tier
  FROM silver.customer_cdc_events
  WHERE ds <= DATE('{{ ds }}')
),
state_transitions AS (
  SELECT customer_id, tier, region, updated_at
  FROM deduped_changes
  WHERE prev_tier IS DISTINCT FROM tier
)
SELECT
  MD5(CONCAT(customer_id, '|', CAST(updated_at AS STRING))) AS cust_sk,
  customer_id,
  tier,
  updated_at AS valid_from,
  COALESCE(
    LEAD(updated_at) OVER (PARTITION BY customer_id ORDER BY updated_at),
    TIMESTAMP '9999-12-31 00:00:00'
  ) AS valid_to,
  LEAD(updated_at) OVER (PARTITION BY customer_id ORDER BY updated_at) IS NULL AS is_current
FROM state_transitions;`}
              steps={[
                {
                  title: 'Suppress No-Op Updates with IS DISTINCT FROM',
                  lines: [5, 12],
                  tag: 'Compression',
                  explanation:
                    'OLTP tables often touch updated_at on unrelated columns (e.g., last_login_at). Filtering prev_tier IS DISTINCT FROM tier avoids creating redundant Type 2 versions (and safely handles NULLs unlike !=).',
                },
                {
                  title: 'Deterministic Surrogate Key',
                  lines: [15],
                  tag: 'Reproducibility',
                  explanation:
                    'Hashing (natural_key, valid_from) makes cust_sk 100% deterministic across full backfills — unlike auto-increment IDENTITY sequences, which assign different integers on re-runs and break fact foreign keys.',
                },
                {
                  title: 'Half-Open [valid_from, valid_to) Chain',
                  lines: [18, 19, 20, 21, 22, 23],
                  tag: 'Zero Gaps',
                  explanation:
                    'LEAD(updated_at) guarantees contiguous, non-overlapping half-open intervals ending in 9999-12-31 for the active row.',
                },
              ]}
            />
          ),
          terms: ['IS DISTINCT FROM', 'LEAD', 'deterministic surrogate key', 'half-open interval'],
          notes: (
            <>
              <Callout kind="pitfall" title="Late-Arriving Dimensions & Inferred Member Rows">
                Suppose an order arrives in streaming ingestion for <code>customer_id = 99</code> at <code>10:00:05</code>,
                but the slower customer-profile batch won’t deliver row <code>99</code> until midnight. Never{' '}
                <code>INNER JOIN</code> the fact to <code>dim_customer</code> and silently drop the $500 order! Instead:
                (1) insert a placeholder <strong>inferred member row</strong> (<code>cust_sk = hash(99, unknown)</code>,{' '}
                <code>is_inferred = true</code>) or point to a sentinel <code>sk = -1</code> (“Unknown”), and (2)
                recompute/backfill the fact’s foreign key once the dimension arrives.
              </Callout>
            </>
          ),
        },
        {
          id: 'schema-evolution-and-bitemporal',
          title: 'Schema Evolution Traps & Bi-Temporal Modeling',
          subtitle: 'When adding a new column or fixing a historical mistake collides with Type 2 timelines.',
          tag: 'Deep Trade-Offs',
          fragments: 1,
          takeaway: 'Track valid_time (when true in reality) separately from system_time (when ingested into the warehouse) when retroactive corrections matter.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Three Classic Schema Evolution Traps
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Semantic Drift (Same Name, New Unit):</strong> Upstream switches <code>amount</code> from dollars to cents or UTC to local time without renaming — schema checks pass, revenue jumps 100×.</li>
                    <li><strong>Nullable Backfill Ambiguity:</strong> Adding <code>is_enterprise BOOLEAN</code> sets old rows to <code>NULL</code>; queries with <code>WHERE NOT is_enterprise</code> silently drop all pre-launch rows (SQL 3-valued logic)!</li>
                    <li><strong>Type 2 Column Explosion:</strong> Putting high-churn attributes (<code>last_ip</code>, <code>session_count</code>) in a Type 2 table triggers millions of pointless row versions per day (move to Type 1 or Type 4 mini-dim).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Bi-Temporal Modeling (Finance &amp; Compliance)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Valid Time (<code>valid_from</code>, <code>valid_to</code>):</strong> When the business fact was true in the real world (e.g., contract rate effective Jan 1).</li>
                    <li><strong>System / Transaction Time (<code>recorded_at</code>, <code>superseded_at</code>):</strong> When the warehouse learned about it.</li>
                    <li><strong>Why both?</strong> If Accounting fixes a Jan 1 contract rate on Mar 5, bi-temporal tables can answer both <em>“What did we report on Feb 1?”</em> and <em>“What was actually true on Jan 15?”</em></li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['semantic drift', 'bi-temporal', 'valid time', 'system time', 'inferred member'],
          notes: (
            <p>
              In SQL, always guard newly added boolean or categorical columns against 3-valued logic (<code>COALESCE(is_enterprise, false)</code>{' '}
              or explicit <code>IS DISTINCT FROM true</code>), and never mutate unit semantics in place without versioning
              a new column name (<code>amount_cents</code> vs <code>amount_usd</code>).
            </p>
          ),
        },
        {
          id: 'check-scd-and-grain',
          title: 'Retrieval Check: Choosing the Right SCD Type & Key Strategy',
          subtitle: 'Diagnose a broken Type 2 implementation and pick the correct hybrid pattern.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An analytics team rebuilds dim_customer (SCD Type 2) every night using an auto-increment IDENTITY column for cust_sk, while fact_orders stores cust_sk as its foreign key. Meanwhile, Executive Reporting wants to slice 2024 orders BOTH by the customer's tier at order time AND by their tier today."
              prompt="What are the two flaws/requirements here, and how do you solve BOTH cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Switch to SCD Type 1 so cust_sk never changes and join directly on customer_id',
                  detail: 'Type 1 preserves historical tiers automatically',
                },
                {
                  id: 'b',
                  label: 'Replace IDENTITY with a deterministic hash surrogate key MD5(customer_id || valid_from) so full rebuilds never desync fact foreign keys, and adopt SCD Type 6 (or Type 2 + current_tier lookup) to expose both as-was and as-is tiers',
                  detail: 'Deterministic surrogate keys survive idempotent backfills; Type 6 embeds current_tier alongside historical tier',
                },
                {
                  id: 'c',
                  label: 'Use SCD Type 3 with prev_tier so any number of historical upgrades is preserved',
                  detail: 'Type 3 stores unlimited tier history in one row',
                },
                {
                  id: 'd',
                  label: 'Join fact_orders directly to dim_customer on customer_id without date filters',
                  detail: 'SQL deduplicates multiple Type 2 rows automatically during GROUP BY',
                },
              ]}
              correctId="b"
              explanation="Rebuilding a Type 2 table with a non-deterministic IDENTITY sequence assigns fresh integer cust_sk values if rows are reordered or backfilled, silently breaking joins with previously materialized fact_orders rows! Hashing the natural key + valid_from produces a deterministic surrogate key. And to support both historical ('as-was') and current ('as-is') tier slicing cleanly, SCD Type 6 stores historical tier per Type-2 version plus a Type-1-updated current_tier column on every row."
            />
          ),
          terms: ['deterministic surrogate key', 'SCD Type 6', 'SCD Type 2'],
          notes: (
            <p>
              Deterministic hashed surrogate keys are also a cornerstone of <strong>Data Vault 2.0</strong> (Topic 1.3),
              where Hubs and Links can be loaded in parallel without waiting for central sequence generators.
            </p>
          ),
        },
      ],
    },
  ],
};
