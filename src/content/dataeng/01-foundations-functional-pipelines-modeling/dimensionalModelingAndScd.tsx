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
          id: 'why-facts-and-dimensions-exist',
          title: 'Basics: Facts (Events), Dimensions (Context) & Surrogate Keys',
          subtitle: 'Before designing a Star Schema, separate numeric measurements from descriptive context and understand why integer surrogate keys exist.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Facts record measurable events (amounts, quantities); dimensions describe who/what/where/when; surrogate keys decouple analytics from changing source IDs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Fact vs. Dimension (Plain English)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Fact Table:</strong> Long, narrow table of measurable business events (e.g., 1 row per line item sold, containing <code>qty</code> and <code>usd</code>). Billions of rows.</li>
                    <li><strong>Dimension Table:</strong> Descriptive context used to filter or group facts (Who? <code>dim_customer</code>; What? <code>dim_product</code>; When? <code>dim_date</code>). Thousands to millions of rows.</li>
                    <li><strong>Natural Key vs. Surrogate Key:</strong> The <em>natural key</em> is the app’s ID (<code>cust_id = 42</code>). A <em>surrogate key</em> (<code>cust_sk = 102</code>) is a warehouse-assigned key so multiple historical versions of customer 42 stay uniquely addressable.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Worked 2-Row Example: Why Grain Matters</div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)', background: 'var(--bg-subtle)', padding: '0.5rem', borderRadius: 5 }}>
                    Order ORD-900: Shirt ($30) + Socks ($20) + $10 shipping<br />
                    <span style={{ color: 'var(--danger)' }}>Bad mixed grain:</span><br />
                    (ORD-900, line=1, item_usd=30, ship_usd=10)<br />
                    (ORD-900, line=2, item_usd=20, ship_usd=10)<br />
                    → SUM(ship_usd) = $20 (100% OVERCOUNT!)
                  </div>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Fix: declare 1 exact grain (line-item) and allocate shipping proportionally ($6 + $4) or put shipping in an order-header fact.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['fact table', 'dimension table', 'natural key', 'surrogate key', 'grain'],
          notes: (
            <>
              <p>
                Start on the left card: Ralph Kimball’s dimensional modeling splits every analytical schema into two
                table roles. <strong>Fact tables</strong> hold numbers you sum or average (quantity, revenue, duration),
                while <strong>dimension tables</strong> hold the human attributes you filter and <code>GROUP BY</code>{' '}
                (product category, customer tier, calendar quarter). Notice the distinction between a{' '}
                <strong>natural key</strong> (the ID coming from PostgreSQL or Stripe) and a{' '}
                <strong>surrogate key</strong> (a warehouse-owned key): you need surrogate keys as soon as one customer
                has multiple historical versions over time.
              </p>
              <p>
                Now look at the worked 2-row box on the right: <code>ORD-900</code> has two items and one $10 shipping
                fee. Copying the $10 order-level shipping fee onto both line-item rows mixes two grains in one table,
                causing <code>SUM(ship_usd)</code> to return $20 instead of $10!
              </p>
            </>
          ),
        },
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
                Walk through the left card first: once a fact table’s grain is fixed, classify every numeric column by{' '}
                <strong>additivity</strong>. Additive metrics (<code>quantity</code>, <code>line_revenue_usd</code>) can
                be summed freely in any <code>GROUP BY</code>. Semi-additive metrics like a daily bank balance can be
                summed across all customers on Tuesday, but summing Tuesday’s balance + Wednesday’s balance doubles the
                money! Non-additive ratios like <code>margin_pct</code> cannot be averaged across uneven orders—always
                store raw numerator (<code>gross_margin_usd</code>) and denominator (<code>revenue_usd</code>) and
                divide after summing.
              </p>
              <p>
                Now inspect the right card for the four specialized dimension tools that keep Star Schemas clean without
                creating dozens of tiny 2-column tables.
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
                Compare the left half of the diagram with the right half. In the <strong>Star Schema</strong> (left),
                the central <code>fact_sales</code> table connects directly in <strong>one join hop</strong> to flat
                dimension tables (<code>dim_date</code>, <code>dim_product</code>, <code>dim_customer</code>). Notice
                how <code>dim_product</code> stores <code>sku</code>, <code>brand</code>, and <code>category</code>{' '}
                together on the same row. In the <strong>Snowflake Schema</strong> (right), those hierarchies are split
                across extra normalized tables (<code>dim_product → dim_brand</code> and{' '}
                <code>dim_customer → dim_city</code>), doubling the join hops required per BI query.
              </p>
              <p>
                Why did Star Schemas win in modern cloud warehouses? Two physical reasons: (1) dimension tables are small
                (kilobytes to tens of megabytes), whereas facts are terabytes, so normalizing repeated strings saves
                negligible space; and (2) columnar formats (Parquet/ORC/Snowflake) automatically{' '}
                <strong>dictionary-encode</strong> repeated strings like <code>category</code> into tiny integer codes
                under the hood—giving you snowflake-level storage compactness with zero multi-hop joins!
              </p>
            </>
          ),
        },
        {
          id: 'check-grain-and-additivity',
          title: 'Retrieval Check: Fact Grain & Semi-Additive Traps',
          subtitle: 'Predict how a naive SQL sum fails on a daily inventory snapshot table.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A warehouse stores fact_daily_inventory(ds, warehouse_sk, product_sk, units_on_hand) at the grain of 1 row per warehouse per product per day. For SKU-7 in Warehouse A, units_on_hand is 100 on Monday, 100 on Tuesday, and 100 on Wednesday. A BI dashboard runs SELECT SUM(units_on_hand) FROM fact_daily_inventory WHERE ds BETWEEN '2025-03-01' AND '2025-03-03'."
              prompt="What happens, and what property of units_on_hand explains the mistake?"
              options={[
                {
                  id: 'a',
                  label: 'The query reports 300 units instead of 100 because units_on_hand is a semi-additive snapshot metric that must NOT be summed across the time dimension',
                  detail: 'You can sum inventory across warehouses on a single day, but across days you must take AVG or the latest day (LAST_VALUE / ds = MAX(ds))',
                },
                {
                  id: 'b',
                  label: 'The query returns 100 because SQL SUM() automatically detects Periodic Snapshot tables',
                  detail: 'SQL engines infer fact additivity from table names',
                },
                {
                  id: 'c',
                  label: 'The bug disappears if you normalize dim_product into a Snowflake Schema',
                  detail: 'Snowflake joins deduplicate daily snapshot rows',
                },
                {
                  id: 'd',
                  label: 'units_on_hand should be stored as a degenerate dimension instead of a fact column',
                  detail: 'Moving counts to dimensions turns them into additive metrics',
                },
              ]}
              correctId="a"
              explanation="Inventory and account balances in a Periodic Snapshot fact table are semi-additive: summing across products or warehouses on a single date is valid, but summing across dates counts the same physical stock repeatedly. Semantic layers (dbt MetricFlow, LookML, Cube) tag these metrics with non-additive time aggregation (AVG or latest snapshot)."
            />
          ),
          terms: ['semi-additive fact', 'periodic snapshot', 'grain'],
          notes: (
            <p>
              Semi-additive snapshot bugs are among the most common BI reporting errors in finance and supply-chain
              analytics. Always declare time-aggregation semantics explicitly in your metrics layer when publishing
              snapshot tables.
            </p>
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
              <p>
                Walk down the 3 highlighted steps on the left of the code walkthrough above:
              </p>
              <ol>
                <li>
                  <strong>Lines 5–12:</strong> <code>LAG(tier)</code> looks at the previous row for the same customer.
                  Because operational databases frequently update unrelated columns like <code>last_login_at</code>,
                  comparing <code>prev_tier IS DISTINCT FROM tier</code> collapses duplicate states and handles{' '}
                  <code>NULL</code> safely (whereas <code>NULL != 'Silver'</code> returns <code>UNKNOWN</code> in SQL).
                </li>
                <li>
                  <strong>Line 15:</strong> Hashing <code>customer_id || '|' || updated_at</code> generates a{' '}
                  <strong>deterministic surrogate key</strong>—unlike auto-increment <code>IDENTITY</code> columns, a
                  full historical backfill always emits the exact same key.
                </li>
                <li>
                  <strong>Lines 18–23:</strong> <code>LEAD(updated_at)</code> pairs each change timestamp with the next
                  change timestamp to create gap-free half-open intervals <code>[valid_from, valid_to)</code>.
                </li>
              </ol>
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
            <>
              <p>
                Compare the two cards side by side. On the left are three real-world schema evolution traps that silently
                corrupt metrics without raising a SQL error: semantic unit drift (dollars switched to cents),{' '}
                <strong>SQL 3-valued logic</strong> (where <code>NOT NULL</code> evaluates to <code>UNKNOWN</code>,
                dropping older rows), and putting noisy fields inside an SCD Type 2 dimension.
              </p>
              <p>
                On the right is the fix used in regulated finance and insurance systems: <strong>bi-temporal modeling</strong>.
                By storing <em>valid time</em> (when a contract rate actually took effect in the business) separately from{' '}
                <em>system time</em> (when your pipeline recorded or corrected that fact), auditors can reproduce both
                “what the Feb 1 report showed” and “what was actually true on Jan 15.”
              </p>
            </>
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
