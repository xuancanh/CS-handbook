import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { DddAggregateContextMapLab } from './labs/DddAggregateContextMapLab';

function ContextMapSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Strategic DDD Context Map showing Billing, Sales, and Fulfillment Bounded Contexts linked via Open Host Service and Anti-Corruption Layer"
    >
      <defs>
        <marker id="cmArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Sales BC */}
      <rect x="20" y="28" width="210" height="156" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="125" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Sales Context</text>
      <text x="125" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Ubiquitous Language:</text>
      <text x="125" y="96" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Product = Title, Price</text>
      <text x="125" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Customer = Lead / Buyer</text>
      <rect x="44" y="132" width="162" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="125" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">OHS / Published Language</text>

      {/* Billing BC */}
      <rect x="285" y="28" width="210" height="156" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="390" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">Legacy Billing BC</text>
      <text x="390" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Ubiquitous Language:</text>
      <text x="390" y="96" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Account = cust_acct_uid</text>
      <text x="390" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Ledger = minor_units</text>
      <rect x="309" y="132" width="162" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="390" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Upstream (Legacy API)</text>

      {/* Fulfillment BC */}
      <rect x="550" y="28" width="210" height="156" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="655" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Fulfillment Context</text>
      <text x="655" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Ubiquitous Language:</text>
      <text x="655" y="96" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Product = Weight, Bin</text>
      <text x="655" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Shipment = Parcel, Route</text>
      <rect x="574" y="132" width="162" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="655" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">ACL Translator Shield</text>

      {/* Arrows */}
      <line x1="230" y1="149" x2="281" y2="149" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cmArrow)" />
      <text x="256" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">U → D</text>

      <line x1="495" y1="149" x2="546" y2="149" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cmArrow)" />
      <text x="520" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">ACL</text>
    </svg>
  );
}

export const strategicDddContextsAclTopic: Topic = {
  id: 'strategic-ddd-contexts-acl',
  number: '6.2',
  title: 'Strategic DDD: Bounded Contexts, Context Maps & ACL',
  summary:
    'Preventing giant unified "God Models" across teams by splitting models along linguistic boundaries and protecting core domains with Anti-Corruption Layers.',
  status: 'ready',
  sections: [
    {
      id: 'ubiquitous-language-bounded-contexts',
      number: '6.2.1',
      title: 'Ubiquitous Language, Subdomains & Context Mapping',
      depth: 'mechanism',
      summary:
        'Why the word "Product" means three different things in Sales, Billing, and Fulfillment — and how Context Maps encode team contracts.',
      terms: ['Ubiquitous Language', 'Bounded Context', 'Context Map', 'Anti-Corruption Layer', 'Open Host Service'],
      slides: [
        {
          id: 'bounded-context-primer',
          title: 'The Unified Model Myth: Why One "User" or "Product" Table Fails',
          subtitle: 'Strategic DDD aligns software boundaries with language and team ownership',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Inside one Bounded Context, every word has ONE exact meaning; across contexts, translate explicitly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Core Subdomain</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Your competitive differentiator (e.g., pricing algorithm, fraud engine). Invest best engineers here.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Supporting Subdomain</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Necessary custom logic, not a moat (e.g., internal catalog admin). Keep simple and clean.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Generic Subdomain</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Solved commodity (auth, email, invoicing). Buy SaaS / open source (Stripe, Auth0, Temporal).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Ubiquitous Language Rule">
                  If warehouse staff say <em>Parcel</em> and checkout says <em>CartItem</em>, never force both teams
                  into a 60-column <code>super_product</code> table with 40 nullable columns. Give each team a{' '}
                  <strong>Bounded Context</strong> whose code uses the exact vocabulary domain experts speak.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Conway&rsquo;s Law alignment (Team Topologies, 2020s SOTA):</strong> Map one stream-aligned
                  team to one or a few cohesive Bounded Contexts so teams deploy and evolve without cross-org meeting
                  chains.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Strategic DDD is arguably <strong>more valuable</strong> than Tactical DDD at Staff level because a
                cleanly drawn Bounded Context can save months of cross-team merge conflicts even if the code inside is
                plain CRUD.
              </p>
              <p>
                Start by classifying subdomains into <strong>Core</strong>, <strong>Supporting</strong>, and{' '}
                <strong>Generic</strong>. Too many teams waste a year hand-rolling a generic auth/billing engine while
                starving their Core domain of good design.
              </p>
            </div>
          ),
        },
        {
          id: 'context-map-diagram',
          title: 'Context Map Patterns: OHS, Conformist & Anti-Corruption Layer',
          subtitle: 'Making upstream/downstream power dynamics explicit in architecture',
          tag: 'Diagram',
          visual: <ContextMapSvg />,
          notes: (
            <div>
              <p>
                A <strong>Context Map</strong> documents both the technical contract and the organizational relationship
                between teams:
              </p>
              <ul>
                <li>
                  <strong>Shared Kernel:</strong> Two teams co-own a tiny shared package (high coordination cost — use
                  sparingly).
                </li>
                <li>
                  <strong>Open Host Service (OHS) + Published Language:</strong> Upstream publishes a stable, versioned
                  schema (Protobuf, OpenAPI, AsyncAPI) for many downstream consumers.
                </li>
                <li>
                  <strong>Conformist:</strong> Downstream adopts upstream&rsquo;s model directly (cheap when upstream
                  is clean and standard, e.g., ISO currency codes).
                </li>
                <li>
                  <strong>Anti-Corruption Layer (ACL):</strong> A thin adapter/translator that shields your clean Core
                  domain from a messy legacy or third-party schema. When upstream renames a field, only the ACL changes!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'ddd-lab-slide',
          title: 'Interactive Lab: Aggregate Contention & ACL Translator',
          subtitle: 'Compare giant vs ID-referenced aggregates under load, then toggle upstream v2 renames with ACL ON/OFF',
          tag: 'Lab',
          visual: <DddAggregateContextMapLab />,
          notes: (
            <div>
              <p>
                Try both tabs:
              </p>
              <ol>
                <li>
                  In <strong>Aggregate Boundary</strong>, drag concurrency up to 16 workers and compare the optimistic
                  conflict percentage between a Giant Aggregate and a Small ID-referenced Aggregate + Outbox.
                </li>
                <li>
                  In <strong>Context Map &amp; ACL</strong>, click <em>Upstream Renamed Schema v2</em> and toggle the
                  ACL button OFF vs ON to watch the blast radius jump from <strong>1 file to 14 domain files</strong>.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'strategic-ddd-check',
          title: 'Checkpoint: Context Map Integration Strategy',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your clean Core Fulfillment service must consume events from a 12-year-old ERP billing system that uses cryptic field names (cust_acct_uid, legacy_flag) and breaks schemas frequently. Which Context Map pattern protects your domain?"
              options={[
                { id: 'a', label: 'Shared Kernel — import the ERP database entities directly into Fulfillment.' },
                { id: 'b', label: 'Conformist — rename Fulfillment domain concepts to match legacy_flag.' },
                { id: 'c', label: 'Anti-Corruption Layer (ACL) — isolate translation inside one adapter module.' },
                { id: 'd', label: 'Big Ball of Mud — merge both services into one shared SQL schema.' },
              ]}
              correctId="c"
              explanation="An Anti-Corruption Layer translates the legacy ERP payload into clean Fulfillment Value Objects at the boundary, keeping blast radius confined to a single translator when the ERP changes."
            />
          ),
          notes: (
            <div>
              <p>
                Remember: an ACL is also how you safely adopt third-party SaaS SDKs (Stripe, Twilio, Salesforce). Wrap
                their DTOs at your edge so vendor quirks never leak into core business logic.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
