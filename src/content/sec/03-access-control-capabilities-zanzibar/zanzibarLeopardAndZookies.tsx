import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { ZanzibarAuthzGraphLab } from './labs/ZanzibarAuthzGraphLab';

function ZanzibarZookieSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing the New Enemy stale-cache ACL race leaking a newly written secret when no Zookie is used, versus a Zookie Spanner TrueTime snapshot fence enforcing causal consistency and denying the evicted reader"
    >
      <defs>
        <marker id="zz-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="zz-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="zz-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left Panel: New Enemy Race (No Zookie) */}
      <rect x="12" y="10" width="398" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. New Enemy Problem (Stale ACL Cache, No Zookie)
      </text>
      <text x="28" y="50" fontSize="9.6" fill="var(--text-muted)">
        Bob reads content written AFTER Alice removed him!
      </text>

      <rect x="28" y="64" width="366" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="40" y="82" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        t=102: Alice removes Bob from doc:ma#viewer
      </text>
      <text x="40" y="99" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Committed in Spanner; stale edge cache still at t=100
      </text>

      <line x1="211" y1="108" x2="211" y2="124" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#zz-arr-warn)" />

      <rect x="28" y="126" width="366" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="40" y="144" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        t=105: Alice writes &quot;Q4 M&amp;A Target&quot; to doc:ma
      </text>
      <text x="40" y="161" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        App saves content WITHOUT storing a Zookie token
      </text>

      <line x1="211" y1="170" x2="211" y2="186" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#zz-arr-danger)" />

      <rect x="28" y="188" width="366" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="40" y="207" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        t=106: Check(doc:ma#viewer, bob) [no zookie]
      </text>
      <text x="40" y="223" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hits stale ACL replica at t=100 (pre-eviction!)
      </text>
      <text x="40" y="238" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Returns ALLOW -&gt; Bob reads t=105 M&amp;A secret!
      </text>

      <rect x="28" y="264" width="366" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="285" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Causal Ordering Violation (&quot;New Enemy&quot;)
      </text>
      <text x="211" y="302" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Read observes new data (t=105) paired with old ACL (t=100)
      </text>

      {/* Right Panel: Zookie Snapshot Fence */}
      <rect x="430" y="10" width="398" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="446" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Zookie Consistency Token (Spanner TrueTime Fence)
      </text>
      <text x="446" y="50" fontSize="9.6" fill="var(--text-muted)">
        ACL check guaranteed at least as fresh as content write
      </text>

      <rect x="446" y="64" width="366" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="458" y="82" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t=102: Alice removes Bob from doc:ma#viewer
      </text>
      <text x="458" y="99" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Spanner MVCC commits revocation at TrueTime t=102
      </text>

      <line x1="629" y1="108" x2="629" y2="124" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#zz-arr-ok)" />

      <rect x="446" y="126" width="366" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="458" y="144" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t=105: Content Write requests Zookie z_105
      </text>
      <text x="458" y="161" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        App persists (content, zookie=z_105) atomically
      </text>

      <line x1="629" y1="170" x2="629" y2="186" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#zz-arr-ok)" />

      <rect x="446" y="188" width="366" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="458" y="207" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t=106: Check(doc:ma#viewer, bob, zookie=z_105)
      </text>
      <text x="458" y="223" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stale cache t=100 &lt; 105 skipped; reads t_snap &gt;= 105
      </text>
      <text x="458" y="238" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sees t=102 revocation -&gt; Returns DENY!
      </text>

      <rect x="446" y="264" width="366" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="285" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Snapshot Invariant: t_ACL &gt;= t_content (z_105)
      </text>
      <text x="629" y="302" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Fast cached reads still work whenever cache_ts &gt;= zookie
      </text>
    </svg>
  );
}

export const zanzibarLeopardAndZookiesTopic: Topic = {
  id: 'zanzibar-leopard-and-zookies',
  number: '3.3',
  title: 'Google Zanzibar Internals, Leopard & Zookies',
  summary:
    'Master Zanzibar Relation Tuples and Userset Rewrite Trees, see how the Leopard reachability index keeps transitive checks under 10 ms at P99, and eliminate the New Enemy problem with Spanner-backed Zookies.',
  status: 'ready',
  sections: [
    {
      id: 'zanzibar-tuples-leopard-zookies',
      number: '3.3.1',
      title: 'Relation Tuples, Leopard Reachability & Zookie Consistency',
      depth: 'sota',
      summary:
        'Deconstruct Google Zanzibar (USENIX ATC 2019): tuple grammar, union/intersection/exclusion rewrites, Leopard M2G/G2G flattening, and Zookie snapshot fences.',
      prerequisites: ['3.2.1'],
      terms: [
        'Relation Tuple',
        'Userset Rewrite Tree',
        'Leopard Index',
        'New Enemy Problem',
        'Zookie',
        '99th-Percentile Latency (P99)',
        'Multi-Version Concurrency Control (MVCC)',
      ],
      slides: [
        {
          id: 'zanzibar-tuples-and-rewrites',
          title: 'Zanzibar Data Model: Relation Tuples & Userset Rewrite Trees',
          subtitle: 'Separating immutable schema rewrite rules from billions of concrete object-user edges',
          tag: 'Mechanism · Zanzibar Core',
          fragments: 1,
          takeaway:
            'Every relationship is a typed tuple object#relation@user, evaluated over union, intersection, and exclusion Userset Rewrite Trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Zanzibar Tuple Grammar & Userset Rewrite Algebra"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Relation Tuple Grammar',
                      tex: '\\langle\\text{tuple}\\rangle ::= \\langle\\text{namespace}\\rangle:\\langle\\text{object\\_id}\\rangle\\#\\langle\\text{relation}\\rangle@\\langle\\text{user}\\rangle',
                      note: 'A <user> can be either a concrete user ID (alice) or a nested userset pointer (group:eng#member). Example: doc:readme#viewer@group:eng#member.',
                    },
                    {
                      label: '2. Userset Rewrite Operators',
                      tex: '\\text{viewer}(d) = \\bigl(\\_\\text{this}(d, \\text{viewer}) \\cup \\text{computed}(d, \\text{editor}) \\cup \\text{parent}(d).\\text{viewer}\\bigr) - \\text{banned}(d)',
                      note: 'Each namespace declares a Userset Rewrite Tree combining _this (direct tuples), computed_userset (same-object inheritance), tuple_to_userset (parent folders), union (∪), intersection (∩), and exclusion (−).',
                    },
                    {
                      label: '3. Evaluating Check(doc:readme, viewer, alice)',
                      tex: '\\text{alice} \\in \\text{group:eng}\\#\\text{member} \\implies \\text{alice} \\in \\text{editor}(\\text{doc:readme}) \\implies \\text{ALLOW}',
                      note: 'Zanzibar dispatches concurrent Remote Procedure Calls (RPCs) down the rewrite tree; union short-circuits on the first true branch, while exclusion (−) must confirm alice ∉ banned.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Pointer Indirection via tuple_to_userset">
                  To inherit folder permissions without duplicating millions of tuples when a file moves, a document stores
                  just ONE edge <code>doc:readme#parent@folder:specs#...</code>, and the rewrite rule follows{' '}
                  <code>tuple_to_userset(parent -&gt; viewer)</code> at check time.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>intersection</code> and <code>exclusion</code> matter in real products: a corporate policy
                might require <code>viewer = (team_member ∩ active_employee) - embargoed_user</code>. Supporting set
                subtraction directly in the Userset Rewrite Tree avoids brittle application-side post-filtering.
              </p>
            </>
          ),
          references: [
            {
              label: 'Zanzibar: Google’s Consistent, Global Authorization System',
              authors: 'Ruiping Pang et al.',
              venue: 'USENIX Annual Technical Conference (USENIX ATC)',
              year: 2019,
            },
          ],
        },
        {
          id: 'leopard-reachability-index',
          title: 'Leopard Reachability Index: Transitive Checks Under 10 ms at P99',
          subtitle: 'Flattening deep group hierarchies into sorted M2G ∩ G2G integer sets',
          tag: 'Internals · Leopard Indexing',
          fragments: 1,
          takeaway:
            'Leopard precomputes Member-to-Group (M2G) and Group-to-Group (G2G) sorted integer sets so deep group checks become one <10 ms P99 intersection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Transitive Group Membership Check Latency: Depth Walk vs. Leopard Index"
                  defaultScale="linear"
                  allowScaleToggle={true}
                  footnote="Illustrative latency scaling showing why multi-hop Remote Procedure Call (RPC) traversal breaches latency objectives while Leopard stays <10 ms at 99th-percentile latency (P99)."
                  items={[
                    {
                      label: '1-Hop Direct Group Tuple',
                      sublabel: 'Single Spanner / cache lookup',
                      value: 2.1,
                      displayValue: '~2.1 ms',
                      tone: 'ok',
                    },
                    {
                      label: '4-Hop Nested Group (Naive BFS)',
                      sublabel: 'Sequential RPC fan-out across shards',
                      value: 19,
                      displayValue: '~19 ms (fan-out)',
                      tone: 'warn',
                    },
                    {
                      label: '10-Hop Org Tree (Naive BFS)',
                      sublabel: 'Tail amplification + exclusion walks',
                      value: 68,
                      displayValue: '~68 ms (SLO breach)',
                      tone: 'danger',
                    },
                    {
                      label: '10-Hop Org Tree (Leopard M2G ∩ G2G)',
                      sublabel: 'Sorted uint64 set intersection in RAM',
                      value: 2.8,
                      displayValue: '< 10 ms at P99',
                      tone: 'accent',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="How Leopard Flattens Group Graphs in Memory">
                  Leopard watches Spanner&apos;s tuple changelog asynchronously to maintain two sorted 64-bit integer
                  indexes in RAM: <strong>Member-to-Group (M2G)</strong> and <strong>Group-to-Group (G2G)</strong>{' '}
                  transitive closures. A 10-hop group check shrinks to a single O(min(|M2G|, |G2G|)) merge scan:{' '}
                  <code>M2G(user) ∩ G2G_descendants(target_group) ≠ ∅</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Leopard builds off-line snapshots periodically and applies incremental Spanner watch-stream deltas in real
                time. Why not flatten every document permission too? Because documents far outnumber groups by orders of
                magnitude—Leopard targets group-membership subgraphs where deep nesting and high fan-out occur, while
                direct document relations stay in Spanner + distributed hot-spot caches (request hedging &amp; lock tables).
              </p>
            </>
          ),
        },
        {
          id: 'new-enemy-and-zookies',
          title: 'The New Enemy Problem & Zookies: Anchoring ACLs to Spanner Snapshots',
          subtitle: 'Why stale authorization caches leak newly written secrets—and how Zookies close the race',
          tag: 'Internals · Distributed Consistency',
          fragments: 1,
          takeaway:
            'A Zookie encodes a Spanner TrueTime timestamp bound so ACL checks never evaluate at a snapshot older than the data write they protect.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <ZanzibarZookieSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Bounded Staleness vs. External Consistency">
                  Applications do NOT pay global write-lock latency on every read: for benign static metadata, apps pass an
                  older Zookie (or none) to hit local caches fast. Whenever sensitive content is{' '}
                  <em>created or updated</em>, the app stores a fresh Zookie alongside the content so any subsequent read
                  enforces <code>t_ACL &gt;= t_content</code> via Spanner Multi-Version Concurrency Control (MVCC).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Pang et al. (2019), the <strong>New Enemy</strong> problem has two faces: (1) an evicted user reads
                newly added secrets because the ACL check hits a pre-revocation cache, and (2) an admin swaps ACL order
                (&ldquo;remove Bob, then add secret&rdquo;) yet a lagging replica observes the secret without the
                removal. Anchoring Zookies to Google Spanner&apos;s globally synchronized <strong>TrueTime</strong>{' '}
                timestamps guarantees external consistency across both databases.
              </p>
            </>
          ),
        },
        {
          id: 'zookie-causal-sequence',
          title: 'End-to-End Zookie Protocol: Write Fence to Consistent Read',
          subtitle: 'Step-by-step message trace across Client, App Server, Zanzibar, and Spanner MVCC',
          tag: 'Internals · Protocol Trace',
          fragments: 1,
          takeaway:
            'Storing the returned Zookie atomically with the updated document binds content visibility to a causal authorization floor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Zookie Causal Consistency Flow (Defeating New Enemy)"
                  actors={[
                    { id: 'alice', label: 'Alice (Owner)', sublabel: 'Revokes & writes secret' },
                    { id: 'app', label: 'Docs App Server', sublabel: 'Stores content + zookie' },
                    { id: 'zanz', label: 'Zanzibar API', sublabel: 'Caches + Leopard' },
                    { id: 'span', label: 'Spanner MVCC', sublabel: 'TrueTime commits' },
                  ]}
                  steps={[
                    {
                      from: 'alice',
                      to: 'zanz',
                      label: '1. Write(DEL doc:ma#viewer@bob)',
                      detail: 'Alice revokes Bob from doc:ma before uploading confidential M&A plans.',
                      cost: '1 RPC',
                    },
                    {
                      from: 'zanz',
                      to: 'span',
                      label: '2. Commit MVCC delete at t=102',
                      detail: 'Spanner assigns globally ordered TrueTime commit timestamp t=102; edge caches lag at t=100.',
                      kind: 'return',
                    },
                    {
                      from: 'alice',
                      to: 'app',
                      label: '3. Save("Q4 M&A Target")',
                      detail: 'Alice writes the new secret into doc:ma after Bob’s revocation succeeded.',
                      kind: 'normal',
                    },
                    {
                      from: 'app',
                      to: 'zanz',
                      label: '4. ContentChange Check(doc:ma) -> z_105',
                      detail: 'Before committing the content save, the app asks Zanzibar for a fresh Zookie via a ContentChange Check (or Write) RPC encoding snapshot t=105 and persists z_105 alongside doc:ma.',
                      kind: 'return',
                    },
                    {
                      from: 'app',
                      to: 'zanz',
                      label: '5. Bob reads: Check(doc:ma, bob, z_105)',
                      detail: 'When Bob tries to read doc:ma at t=106, the app attaches doc:ma’s stored zookie=z_105.',
                      kind: 'normal',
                    },
                    {
                      from: 'zanz',
                      to: 'span',
                      label: '6. Reject t=100 cache; read t>=105 -> DENY',
                      detail: 'Zanzibar sees cache timestamp 100 < 105, fences to Spanner snapshot >= 105, observes t=102 delete, and returns DENY.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="Open-Source Zanzibar Implementations">
                  Production ecosystems outside Google—including <strong>SpiceDB</strong> (AuthZed),{' '}
                  <strong>Ory Keto</strong>, and <strong>OpenFGA</strong>—implement Zanzibar&apos;s tuple schema and
                  ZedToken/consistency tokens backed by PostgreSQL MVCC snapshots or CockroachDB timestamps.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 4: Pang et al. (2019) define five core Zanzibar RPCs (<code>Read</code>, <code>Write</code>,{' '}
                <code>Watch</code>, <code>Check</code>, and <code>Expand</code>); fresh Zookies are returned by{' '}
                <code>Write</code> or acquired via a freshness-scoped <code>ContentChange</code> / <code>Check</code>{' '}
                protocol. The Zookie is stored <em>with the application&apos;s resource metadata</em> (not inside a
                user&apos;s browser cookie!). Storing it on the document row ensures that <strong>every</strong>{' '}
                subsequent reader (including Bob) triggers an ACL check at or after the document&apos;s last sensitive
                mutation timestamp.
              </p>
            </>
          ),
        },
        {
          id: 'lab-zanzibar-authz-graph',
          title: 'Interactive Lab: Zanzibar Graph, Leopard Index & Zookie Fence',
          subtitle: 'Predict → Observe → Explain across rewrites, M2G ∩ G2G, and New Enemy races',
          tag: 'Interactive Lab · POE Simulator',
          takeaway:
            'Userset exclusions veto union grants, Leopard collapses deep group trees to M2G ∩ G2G, and Zookies fence out stale ACL caches.',
          visual: <ZanzibarAuthzGraphLab />,
          notes: (
            <>
              <p>
                Walk through all five presets in order! Pay special attention to Preset 4 versus Preset 5: both share the
                exact same timeline (<code>t=102</code> revocation, <code>t=105</code> secret write, <code>t=100</code>{' '}
                stale cache), yet only Preset 5&apos;s Zookie token forces Zanzibar to skip the stale replica.
              </p>
            </>
          ),
        },
        {
          id: 'check-zanzibar-leopard-zookie',
          title: 'Diagnostic Check: Zanzibar Rewrite Trees, Leopard & Zookies',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.3',
          takeaway:
            'Persisting a Zookie alongside protected content guarantees causal ACL freshness without sacrificing cached read performance.',
          visual: (
            <CheckQuestion
              scenario="An engineering manager removes an intern from doc:launch#viewer at t=500, waits for the confirmation OK, and pastes confidential launch dates into doc:launch at t=505. Two seconds later, the intern loads doc:launch and reads the newly pasted dates."
              prompt="What caused this New Enemy leak, and what Zanzibar mechanism prevents it without disabling read caching?"
              options={[
                {
                  id: 'a',
                  label: 'Check() hit a pre-revocation cache; store a Zookie at t=505 and require snapshot >= zookie',
                  detail: 'Passing the content-bound Zookie skips caches older than t=505 while allowing fresh cached reads.',
                },
                {
                  id: 'b',
                  label: 'Leopard M2G index dropped the exclusion edge; rebuild the entire G2G closure synchronously on read',
                  detail: 'Rebuilding transitive group closures on every Check() guarantees fresh direct document ACLs.',
                },
                {
                  id: 'c',
                  label: 'Userset union short-circuited on _this; switch every document tuple to an AWS Cedar string rule',
                  detail: 'Evaluating string predicates per request removes distributed MVCC timestamp skew across replicas.',
                },
                {
                  id: 'd',
                  label: 'Spanner MVCC rolled back the t=500 delete; store the Zookie inside the intern’s browser session cookie',
                  detail: 'Attaching the consistency token to the reader’s cookie prevents stale replica reads on the client.',
                },
              ]}
              correctId="a"
              explanation="This is the classic New Enemy stale-cache race: Zanzibar evaluated the intern’s read against an ACL snapshot older than t=500 while serving document content written at t=505. Requesting a Zookie when saving the document at t=505 and passing it on every Check() forces Zanzibar to skip any cache older than t=505—while still letting fast caches at t >= 505 serve hits. Storing the token in the intern’s own cookie (Option D) fails because the intern wouldn’t possess the manager’s write token (or could strip it)."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option D is a subtle trap: if consistency tokens lived in the reader&apos;s session rather than
                alongside the protected resource, Bob (an attacker who never wrote the secret) would never hold
                Alice&apos;s <code>z_505</code> token!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
