import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { BundlerSpeculationLab } from './labs/BundlerSpeculationLab';

function LocalFirstTopologySvg() {
  return (
    <svg
      viewBox="0 0 812 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
      role="img"
      aria-label="Local-First architecture: UI Thread reads and writes SQLite-WASM over OPFS SyncAccessHandle in a Dedicated Worker in under 1 ms while an idempotent Outbox Queue syncs asynchronously with the backend"
    >
      <defs>
        <marker id="lf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect
        x="8"
        y="8"
        width="796"
        height="170"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Local-First Sync Engine: Sub-Millisecond Local Reads/Writes + Asynchronous Background Sync
      </text>

      {/* Box 1: UI */}
      <rect x="20" y="46" width="170" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="105" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Main UI Thread
      </text>
      <text x="105" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reactive View Layer
      </text>
      <rect x="30" y="94" width="150" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="105" y="114" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        0.3–1.2 ms local query
      </text>
      <text x="105" y="132" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Never blocks on RTT!
      </text>

      <line x1="190" y1="103" x2="214" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lf-arr)" />

      {/* Box 2: Worker + OPFS */}
      <rect x="218" y="46" width="192" height="114" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="314" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        2. Worker + SQLite-WASM
      </text>
      <text x="314" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        OPFS SyncAccessHandle
      </text>
      <rect x="228" y="94" width="172" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="314" y="114" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        WAL mode + SAHPool VFS
      </text>
      <text x="314" y="132" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Atomic local TX + outbox
      </text>

      <line x1="410" y1="103" x2="434" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lf-arr)" />

      {/* Box 3: Outbox */}
      <rect x="438" y="46" width="174" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="525" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        3. Outbox / CRDT Log
      </text>
      <text x="525" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Survives Reload &amp; Offline
      </text>
      <rect x="448" y="94" width="154" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="525" y="114" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        clientMutationId (UUID)
      </text>
      <text x="525" y="132" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HLC (pt, lc, nodeId)
      </text>

      <line x1="612" y1="103" x2="636" y2="103" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lf-arr)" />

      {/* Box 4: Sync Server */}
      <rect x="640" y="46" width="152" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="716" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        4. Sync Engine
      </text>
      <text x="716" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Idempotent Rebase / Delta
      </text>
      <rect x="650" y="94" width="132" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="716" y="114" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Push mutations
      </text>
      <text x="716" y="132" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pull cursor deltas
      </text>
    </svg>
  );
}

function ModuleFederationSvg() {
  return (
    <svg
      viewBox="0 0 812 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
      role="img"
      aria-label="Module Federation runtime sharing contract: Host Shell and Remote Checkout negotiate a single shared React singleton inside SharedScope while CSS layers isolate component styling"
    >
      <rect
        x="8"
        y="8"
        width="796"
        height="168"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Micro-Frontend Runtime Sharing Contract (Module Federation SharedScope + ErrorBoundary)
      </text>

      {/* Host */}
      <rect x="22" y="44" width="224" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="134" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Host Shell (app.example)
      </text>
      <rect x="34" y="74" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="94" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Provides react@18.3.1 (eager)
      </text>
      <rect x="34" y="114" width="200" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="136" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &lt;ErrorBoundary fallback=&quot;...&quot;&gt;
      </text>

      {/* SharedScope */}
      <rect x="278" y="44" width="256" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="406" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        __webpack_share_scopes__.default
      </text>
      <rect x="292" y="74" width="228" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="406" y="90" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        react: &#123; singleton: true,
      </text>
      <text x="406" y="103" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        requiredVersion: &quot;^18.3.0&quot; &#125;
      </text>
      <rect x="292" y="116" width="228" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="406" y="137" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        @acme/tokens + CSS @layer contract
      </text>

      {/* Remote */}
      <rect x="566" y="44" width="224" height="118" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="678" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Remote (checkout/mf-manifest)
      </text>
      <rect x="578" y="74" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="678" y="94" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Exposes ./CartWidget
      </text>
      <rect x="578" y="114" width="200" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="678" y="136" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Reuses Host react@18.3.1!
      </text>
    </svg>
  );
}

const SQLITE_OPFS_OUTBOX_CODE = `-- Runs inside Dedicated Worker over SQLite-WASM + OPFS SAHPool VFS
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;

BEGIN IMMEDIATE;
  -- 1. Apply local state immediately (sub-millisecond local read!)
  UPDATE tasks
     SET title = 'Ship Ch5 Local-First', hlc_ts = '1735584000000:0001:tabA'
   WHERE id = 'task_42';

  -- 2. Record idempotent mutation in the persistent Outbox table
  INSERT INTO outbox_mutations (mutation_id, entity_id, op_json, status)
  VALUES ('mut_9f3a1c', 'task_42', '{"title":"Ship Ch5 Local-First"}', 'pending');
COMMIT;`;

const MFE_DRIFT_STEPS = [
  {
    label: 'Host Boots (react@18.3.1)',
    summary:
      'Host application initializes React 18.3.1 and places its dispatcher in SharedScope["react"].',
    status: 'normal' as const,
    state: {
      'SharedScope["react"]': '18.3.1 (loaded by Host)',
      'Remote Checkout dep': 'react@^19.0.0 (singleton: false!)',
      'Hook Dispatcher': '1 instance (healthy)',
    },
  },
  {
    label: 'Remote Loads Duplicate React 19',
    summary:
      'Because semver ^19.0.0 mismatches 18.3.1 and strictVersion/singleton contract was misconfigured, Remote downloads its own bundled react@19.0.0!',
    status: 'fault' as const,
    state: {
      'SharedScope["react"]': '18.3.1 (Host) + 19.0.0 (Remote)',
      'Remote Checkout dep': 'Bundle size +45 KB gzipped',
      'Hook Dispatcher': 'Invalid Hook Call! Remote reads null dispatcher',
    },
  },
  {
    label: 'Strict Singleton + Semver Pin',
    summary:
      'Enforcing singleton: true, requiredVersion: "^18.3.0", strictVersion: true blocks incompatible deploys at CI/runtime and shares 1 React instance.',
    status: 'ok' as const,
    state: {
      'SharedScope["react"]': '18.3.1 (singleton: true, strictVersion: true)',
      'Remote Checkout dep': 'Reuses Host 18.3.1 (0 extra bytes)',
      'Hook Dispatcher': '1 instance + Context shared seamlessly',
    },
  },
];

export const localFirstMicroFeAndDesignSystemsTopic: Topic = {
  id: 'local-first-sync-microfe-design-systems',
  number: '5.2',
  title: 'Local-First Sync Engines, Micro-Frontends & Design Systems at Scale',
  summary:
    'Offline-first and local-first architectures (OPFS + SQLite-WASM + Outbox queues + CRDTs/HLC), Micro-Frontends and Module Federation runtime sharing contracts, duplicate singleton drift, tree-shakable Design Systems with CSS @layer, DevTools waterfall & prefetch hit-ratio auditing, and BundlerSpeculationLab.',
  status: 'ready',
  sections: [
    {
      id: 'offline-local-first-sync-engines',
      number: '5.2.1',
      title: 'Offline-First & Local-First Sync Engines (OPFS, SQLite-WASM & CRDTs)',
      depth: 'mechanism',
      summary:
        'Moving from network-dependent optimistic UI to true Local-First engines backed by OPFS SQLite-WASM, persistent mutation outboxes, Hybrid Logical Clocks (HLC), and Conflict-free Replicated Data Types (CRDTs).',
      prerequisites: [
        'Section 5.1.1 (ESM & Routing)',
        'Web Storage Primitives (IndexedDB vs. OPFS)',
      ],
      terms: [
        'Local-First Software',
        'OPFS SyncAccessHandle',
        'SQLite-WASM',
        'Hybrid Logical Clock (HLC)',
        'CRDT (Strong Eventual Consistency)',
      ],
      slides: [
        {
          id: 'local-first-vs-optimistic-ui',
          title: 'Local-First Architecture vs. Naive Network-First Optimistic UI',
          subtitle:
            'Why keeping an authoritative local database in a Dedicated Worker drops interaction latency to < 1 ms and survives offline sessions',
          tag: 'Concept · Local-First',
          fragments: 2,
          takeaway:
            'In Local-First apps, every user read and write executes synchronously against local embedded storage (SQLite-WASM over OPFS), while sync runs asynchronously in the background.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LocalFirstTopologySvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Naive Optimistic UI Breaks Offline
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In-memory optimistic state (e.g., TanStack Query cache) evaporates on tab reload, cannot run rich
                      relational filtering/joins across 50,000 rows locally, and loses queued mutations if the user closes
                      the laptop before the HTTP request finishes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The 7 Local-First Properties (Kleppmann et al.)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Zero spinners (local read/write), multi-device sync, offline read/write, and long-term data
                      ownership. UI components subscribe to reactive local SQL queries while a background worker drains
                      the persistent mutation outbox whenever connectivity returns.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Local-First elevates client storage from an HTTP cache into a true reactive query engine: UI
                filters, sorting, and full-text search (FTS5) run locally in <code>~0.3–1.2 ms</code> with zero network
                round trips!
              </p>
            </>
          ),
          terms: ['Local-First Software'],
          references: [
            {
              label: 'Local-First Software: You Own Your Data, in spite of the Cloud',
              authors: 'Kleppmann, M., Wiggins, A., van Hardenberg, P., & McGranaghan, M.',
              venue: 'Onward! / ACM SIGPLAN',
              year: 2019,
            },
          ],
        },
        {
          id: 'crdts-hlc-vs-outbox-rebase',
          title: 'Sync Reconciliation: CRDTs + HLC vs. Outbox Mutation Queues',
          subtitle:
            'Choosing between Strong Eventual Consistency (SEC) data structures and server-authoritative transactional rebase queues',
          tag: 'Foundations · Sync Theory',
          fragments: 1,
          takeaway:
            'CRDTs guarantee order-independent convergence without central coordination (ideal for collaborative text/canvas), while idempotent Outbox queues + server rebase enforce relational invariants (permissions, balances).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Hybrid Logical Clocks (HLC) & CRDT Convergence Invariants"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Strong Eventual Consistency (SEC) Join Semilattice',
                    tex: String.raw`S_A \sqcup S_B = S_B \sqcup S_A \;\land\; (S \sqcup S = S) \;\land\; ((S_A \sqcup S_B) \sqcup S_C = S_A \sqcup (S_B \sqcup S_C))`,
                    note: 'State-based CRDTs (LWW-Register, OR-Set, RGA/Yjs text sequence) converge deterministically regardless of packet reordering, duplication, or offline duration because merge is commutative, associative, and idempotent.',
                  },
                  {
                    label: 'Hybrid Logical Clock (HLC) Total Tie-Breaking Order',
                    tex: String.raw`\text{HLC} = (\text{pt}_{\text{physical}},\, \text{lc}_{\text{logical}},\, \text{nodeId})`,
                    note: 'Wall-clock Date.now() suffers NTP skew across clients. HLC tracks max(localPhysical, remotePt) and increments logical counter lc on causal ties, appending unique nodeId so Last-Write-Wins (LWW) never loses determinism.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="When Server-Authoritative Outbox Beats Pure CRDTs">
                  CRDTs cannot enforce cross-row invariants like &ldquo;prevent double-booking a seat&rdquo; or
                  &ldquo;reject write if user role was revoked while offline.&rdquo; Production business apps (Linear,
                  Replicache/Zero, PowerSync) therefore use a <strong>local Outbox Mutation Queue</strong> keyed by{' '}
                  <code>clientMutationId</code>: mutations execute optimistically locally, then replay idempotently on
                  the server, which returns authoritative deltas that roll back or rebase stale optimistic rows!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many systems combine both: collaborative document bodies use <strong>Yjs / Automerge CRDTs</strong>,
                while metadata, billing, and ACL tables use an <strong>Outbox + Server Rebase</strong> sync engine.
              </p>
            </>
          ),
          terms: ['Hybrid Logical Clock (HLC)', 'CRDT (Strong Eventual Consistency)'],
        },
        {
          id: 'sqlite-wasm-opfs-sota',
          title: '2024–2026 SOTA: SQLite-WASM over OPFS & Modern Sync Engines',
          subtitle:
            'Why Origin Private File System (OPFS) SyncAccessHandle unlocks synchronous POSIX-like WAL performance in Web Workers',
          tag: 'SOTA · Local Storage Engines',
          fragments: 1,
          takeaway:
            'Dedicated Workers running sqlite3.wasm over OPFS SyncAccessHandle avoid IndexedDB async transaction overhead and power modern sync engines like ElectricSQL, PowerSync, and Zero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Atomic Local Commit + Persistent Outbox in SQLite-WASM (OPFS Worker)"
                filename="local-sync-worker.sql"
                language="sql"
                code={SQLITE_OPFS_OUTBOX_CODE}
                steps={[
                  {
                    title: 'WAL Mode Over OPFS SAHPool',
                    lines: [2, 3],
                    tag: 'OPFS VFS',
                    explanation:
                      'Inside a Dedicated Web Worker, FileSystemSyncAccessHandle provides synchronous byte-range read/write/flush to the Origin Private File System—letting official sqlite3.wasm run WAL mode without requiring COOP/COEP SharedArrayBuffer!',
                  },
                  {
                    title: 'Single Atomic Local Transaction',
                    lines: [5, 7, 8, 9, 12, 13, 14],
                    tag: 'Zero Split-Brain',
                    explanation:
                      'Updating the local view table AND inserting into outbox_mutations in one SQLite transaction guarantees the mutation queue never diverges from local UI state even if the browser crashes mid-edit.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 Local-First Ecosystem (OPFS + Sync)">
                  <strong>IndexedDB vs. OPFS:</strong> IndexedDB incurs async structured-clone overhead per key/value,
                  whereas OPFS <code>SyncAccessHandle</code> sustains native-speed random B-tree page reads/writes inside
                  a Worker. Modern engines—<strong>ElectricSQL</strong> (Postgres logical replication shapes to local
                  SQLite), <strong>PowerSync</strong>, <strong>Replicache / Rocicorp Zero</strong>, and{' '}
                  <strong>Yjs + y-indexeddb/OPFS</strong>—all layer reactive subscriptions over local client stores.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Operational caveat: a single OPFS file&apos;s <code>createSyncAccessHandle()</code> holds an exclusive
                lock per tab/worker! Multi-tab apps must elect a single leader via <code>navigator.locks.request()</code>{' '}
                or share one <code>SharedWorker</code> / <code>opfs-sahpool</code> lock-free pool so Tab 2 does not throw{' '}
                <code>NoModificationAllowedError</code>.
              </p>
            </>
          ),
          terms: ['OPFS SyncAccessHandle', 'SQLite-WASM'],
          references: [
            {
              label: 'SQLite WebAssembly & Origin Private File System (OPFS) Persistence',
              authors: 'SQLite Consortium',
              venue: 'sqlite.org/wasm/doc/trunk/persistence.md',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-local-first-sync',
          title: 'Diagnostic Check: Local-First OPFS Locking & Outbox Idempotency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Guard OPFS SyncAccessHandle with navigator.locks (or SharedWorker) across tabs, and commit local state + clientMutationId outbox ops in one atomic SQLite transaction.',
          visual: (
            <CheckQuestion
              scenario="An offline-capable project app opens two browser tabs on the same origin. Each tab spawns a Dedicated Worker that calls `fileHandle.createSyncAccessHandle()` on the same `/app.db` OPFS file. Tab 2 crashes with `NoModificationAllowedError`, and meanwhile a flaked mobile sync retries `POST /sync` twice, duplicating a task."
              prompt="Which pair of fixes resolves BOTH the multi-tab OPFS lock failure and the duplicate sync mutation?"
              options={[
                {
                  id: 'a',
                  label: 'Move createSyncAccessHandle() onto the Main UI thread so both tabs share one DOM',
                  detail: 'Main thread DOM sharing removes OPFS locking restrictions.',
                },
                {
                  id: 'b',
                  label: 'Use Math.random() timestamps in IndexedDB without server deduplication',
                  detail: 'IndexedDB retries never duplicate POST requests.',
                },
                {
                  id: 'c',
                  label: 'Coordinate tab access via navigator.locks (single leader Worker + BroadcastChannel) or opfs-sahpool, and attach a deterministic clientMutationId UUID deduplicated by the server outbox',
                  detail: 'Web Locks prevents simultaneous exclusive SyncAccessHandle opens, and idempotent mutation IDs make sync retries safe.',
                },
                {
                  id: 'd',
                  label: 'Switch from WAL mode to localStorage so concurrent writes overwrite cleanly',
                  detail: 'localStorage provides transactional SQL joins across 50 MB of data.',
                },
              ]}
              correctId="c"
              explanation="`FileSystemSyncAccessHandle` takes an exclusive lock on the underlying OPFS file. Multi-tab apps coordinate access with `navigator.locks.request()` (electing a leader Worker that broadcasts updates via `BroadcastChannel`) or use SQLite's `opfs-sahpool` VFS. On the network side, persisting a unique `clientMutationId` in the same SQLite transaction and deduplicating it server-side makes sync retries strictly idempotent."
            />
          ),
          notes: (
            <p>
              Always test offline-to-online recovery with 2+ open tabs in Playwright/DevTools before shipping OPFS-backed
              databases!
            </p>
          ),
        },
      ],
    },
    {
      id: 'micro-frontends-module-federation-design-systems',
      number: '5.2.2',
      title: 'Micro-Frontends, Module Federation & Design Systems at Scale',
      depth: 'internals',
      summary:
        'Runtime sharing contracts in Module Federation, diagnosing duplicate React / singleton version drift, isolating blast radius across independent team deploys, and building tree-shakable Design Systems with W3C tokens and CSS @layer.',
      prerequisites: ['Section 5.1.1 (ESM & Tree-Shaking)', 'Section 5.1.2 (Chunk Splitting)'],
      terms: [
        'Micro-Frontends (MFE)',
        'Module Federation',
        'Singleton Version Drift',
        'Design Tokens',
        'CSS @layer',
      ],
      slides: [
        {
          id: 'module-federation-runtime-contracts',
          title: 'Micro-Frontends & Module Federation Runtime Sharing Contracts',
          subtitle:
            'Independently deployed vertical slices sharing framework runtimes via manifest negotiation and SharedScope',
          tag: 'Internals · Runtime Composition',
          fragments: 2,
          takeaway:
            'Module Federation decouples team deployment cadences by exposing remote entry manifests at runtime, while SharedScope negotiates singletons so frameworks are downloaded once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ModuleFederationSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Build-Time Monorepo vs. Runtime MFE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Build-time npm packages yield optimal global tree-shaking and zero runtime version skew—prefer a
                      monorepo when one deploy pipeline works! Adopt runtime <strong>Micro-Frontends</strong> (Module
                      Federation 2.0 / Import Maps) only when organizational scale demands independent team rollouts
                      and blast-radius isolation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. SharedScope &amp; MF 2.0 Manifests
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At boot, Host and Remotes register candidate dependency versions into{' '}
                      <code>__webpack_share_scopes__.default</code> (now standardized in Rspack &amp;{' '}
                      <code>@module-federation/enhanced</code> with typed <code>mf-manifest.json</code> + runtime
                      retry/preload plugins).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineering heuristic: Micro-Frontends trade <strong>bundle efficiency and simplicity</strong> for{' '}
                <strong>organizational deployment autonomy</strong>. Never introduce runtime federation across two
                components maintained by the same 5-person squad!
              </p>
            </>
          ),
          terms: ['Micro-Frontends (MFE)', 'Module Federation'],
        },
        {
          id: 'singleton-version-drift-and-isolation',
          title: 'Failure Mode: Duplicate React / Singleton Version Drift & Blast Radius',
          subtitle:
            'How mismatched semver contracts split ReactCurrentDispatcher, break Context providers, and leak global CSS',
          tag: 'Internals · Version Drift',
          fragments: 1,
          takeaway:
            'Two loaded copies of React or Router silently split Context and crash Hooks; enforce singleton: true + strictVersion contracts, wrap remotes in ErrorBoundaries, and isolate styles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Module Federation SharedScope Negotiation: Version Drift vs. Strict Contract"
                columns={['Runtime Component', 'SharedScope / Behavior', 'Outcome']}
                steps={MFE_DRIFT_STEPS}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Three Hidden Micro-Frontend Failure Modes">
                  <strong>1. Context Split:</strong> Even when Hooks don&apos;t throw, a duplicate{' '}
                  <code>@acme/auth-context</code> creates two separate <code>React.createContext()</code> symbols—remote
                  components read <code>undefined</code>! Mark all Context/Router/State packages as{' '}
                  <code>singleton: true</code>. <strong>2. Remote 404/Timeout:</strong> Wrap every lazy{' '}
                  <code>RemoteComponent</code> in a React <code>ErrorBoundary</code> + <code>Suspense</code> timeout
                  fallback so a broken checkout deploy never blanks the Host navbar. <strong>3. CSS Bleed:</strong>{' '}
                  Unscoped global selectors or Tailwind v3 resets from Remote A overwrite Host buttons!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If two teams truly <em>must</em> run incompatible major framework versions simultaneously (e.g., migrating
                Angular 14 → React 19), do not share framework internals—mount the remote at a{' '}
                <strong>Web Component / Custom Element</strong> boundary (with Shadow DOM for CSS isolation) and pass
                primitive props + CustomEvents across the boundary!
              </p>
            </>
          ),
          terms: ['Singleton Version Drift'],
        },
        {
          id: 'design-systems-at-scale-tokens-layers',
          title: 'Design Systems at Scale: Tree-Shakable Primitives, Tokens & CSS @layer',
          subtitle:
            'Shipping shared UI libraries across 20+ apps without pulling 300 KB of dead components or triggering CSS specificity wars',
          tag: 'Internals · Design Systems',
          fragments: 2,
          takeaway:
            'Pair sideEffects: ["*.css"] + direct subpath ESM exports with CSS Custom Property design tokens and explicit @layer precedence so consumers never fight specificity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Tree-Shakable Component Packaging
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: '0.2rem 0 0',
                        fontSize: '0.74rem',
                        color: 'var(--text)',
                        whiteSpace: 'pre-wrap',
                      }}
                    >{`// package.json
{
  "sideEffects": ["**/*.css"],
  "exports": {
    "./button": "./dist/button/index.js",
    "./tokens.css": "./dist/tokens.css"
  }
}`}</pre>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Subpath <code>exports</code> + <code>preserveModules: true</code> let bundlers pull only{' '}
                      <code>Button</code> (and its CSS) without parsing DatePicker or RichTextEditor.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. CSS @layer + W3C Design Tokens
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: '0.2rem 0 0',
                        fontSize: '0.74rem',
                        color: 'var(--text)',
                        whiteSpace: 'pre-wrap',
                      }}
                    >{`@layer ds.reset, ds.tokens, ds.comp, ds.util;
@layer ds.tokens {
  :root { --ds-surface: #0f172a; }
}
@layer ds.comp {
  .ds-btn { background: var(--ds-surface); }
}`}</pre>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Recall from Chapter 1: <code>@layer</code> order overrides selector specificity! A remote&apos;s{' '}
                      <code>ds.util</code> class always wins over <code>ds.comp</code> without <code>!important</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Contract Rule for Federated Design Systems">
                Share <strong>semantic CSS tokens</strong> (<code>--ds-bg-danger</code>, <code>--ds-radius-md</code>)
                as a lightweight global contract, and keep component-internal class names hashed (CSS Modules /
                Vanilla Extract / Shadow DOM) so a Remote upgrade can re-theme cleanly without selector collisions.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how unlayered CSS always beats layered CSS in the Cascade! Every MFE host and remote must wrap its
                reset and component styles inside the agreed <code>@layer</code> declaration order at the top of its entry
                CSS.
              </p>
            </>
          ),
          terms: ['Design Tokens', 'CSS @layer'],
        },
        {
          id: 'check-mfe-and-design-system',
          title: 'Diagnostic Check: Module Federation Drift & CSS Cascade Isolation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Mark framework/Context packages as singleton: true with strict semver contracts, isolate failures with ErrorBoundary, and order styles deterministically via CSS @layer.',
          visual: (
            <CheckQuestion
              scenario="After a Remote Team ships `billing-widget@2.4.0` via Module Federation, users see `Minified React error #321 (Invalid hook call)` whenever opening Billing, AND the Host navbar buttons lose their padding because `billing-widget` imported an unlayered `* { padding: 0; }` CSS reset."
              prompt="Which fix solves BOTH the Hook crash and the navbar style corruption?"
              options={[
                {
                  id: 'a',
                  label: 'Move billing-widget into an <script type="speculationrules"> prerender rule',
                  detail: 'Speculation rules isolate React hooks across separate renderers.',
                },
                {
                  id: 'b',
                  label: 'Configure React & shared Contexts as singleton: true with strictVersion contracts in SharedScope (enforced in CI), wrap the remote in an ErrorBoundary, and wrap all resets/DS styles in declared CSS @layer order',
                  detail: 'Eliminates duplicate React dispatchers, bounds remote failures, and ensures unlayered resets cannot clobber Host components.',
                },
                {
                  id: 'c',
                  label: 'Set "sideEffects": true on @acme/design-system so Rollup bundles two copies of React intentionally',
                  detail: 'Two React instances guarantee isolated hook state.',
                },
                {
                  id: 'd',
                  label: 'Add !important to every Host button CSS rule while keeping singleton: false on React',
                  detail: '!important fixes both CSS collisions and React dispatcher mismatches.',
                },
              ]}
              correctId="b"
              explanation="Error #321 (Invalid Hook Call) inside Module Federation happens when a remote loads a second React copy (two dispatchers). Enforcing `singleton: true` + `strictVersion` ensures one React instance, `ErrorBoundary` isolates bad remote deploys, and ordering styles inside `@layer ds.reset, ds.tokens, ds.comp, ds.util` stops unlayered resets from overriding component styles."
            />
          ),
          notes: (
            <p>
              Finally, let&apos;s move to Section 5.2.3: Staff waterfall &amp; prefetch sizing math, DevTools + RUM
              diagnostics, safe MFE rollouts, the interactive <code>BundlerSpeculationLab</code>, and Chapter 5 synthesis!
            </p>
          ),
        },
      ],
    },
    {
      id: 'staff-bundler-diagnostics-lab-synthesis',
      number: '5.2.3',
      title: 'Staff Production Diagnostics, BundlerSpeculationLab & Chapter Synthesis',
      depth: 'sota',
      summary:
        'Quantifying dynamic import waterfall penalties vs. modulepreload, auditing Chrome DevTools chunk waterfalls and Speculation prefetch hit ratios, executing safe zero-downtime MFE contract rollouts, experimenting in BundlerSpeculationLab, and completing the Chapter 5 synthesis check.',
      terms: [
        'Waterfall Critical Path',
        'Prefetch Hit Ratio',
        'activationStart',
        'Canary Remote Manifest',
      ],
      slides: [
        {
          id: 'waterfall-and-speculation-sizing-math',
          title: 'Staff Sizing Math: Waterfall Critical Path & Speculation Efficiency',
          subtitle:
            'Deriving exact RTT inflation from nested dynamic imports and the net bandwidth/LCP ROI of Speculation Rules',
          tag: 'Staff App · Performance Math',
          fragments: 1,
          takeaway:
            'Flattening k nested dynamic imports via modulepreload removes (k-1) RTTs + parse stalls, while Speculation ROI requires tracking activated_prerenders / total_speculated to avoid wasted server CPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Critical-Path Waterfall Latency & Speculation Hit-Ratio Economics"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Nested Dynamic Import Critical Path (Depth k)',
                    tex: String.raw`T_{\text{waterfall}} = \sum_{i=1}^{k} \left(\text{RTT} + T_{\text{dl},i} + T_{\text{parse/eval},i}\right) \;\longrightarrow\; T_{\text{preload}} = \text{RTT} + \max_i(T_{\text{dl},i}) + \sum_{i=1}^{k} T_{\text{parse},i}`,
                    note: 'With k = 4 hops on a 75 ms RTT mobile network, sequential discovery wastes 3 x 75 ms = 225 ms of pure idle network waiting before data fetching even starts—eliminated by <link rel="modulepreload">.',
                  },
                  {
                    label: 'Speculation Hit Ratio & Wasted Origin Bandwidth Bound',
                    tex: String.raw`H_{\text{spec}} = \frac{N_{\text{activated}}}{N_{\text{speculated}}}, \qquad \text{Extra Origin Load} = \left(\frac{1}{H_{\text{spec}}} - 1\right) \times \text{Cost}_{\text{render}}`,
                    note: 'At "eager" on 8 links, H_spec might be 12% (7x wasted SSR renders!). At "moderate" (200 ms hover / pointerdown), H_spec typically reaches 55–80% while still delivering ~0 ms activationStart LCP.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Mobile RAM & Cellular Saver Guards">
                  Browsers automatically throttle or skip Speculation Rules under Data Saver (<code>Save-Data: on</code>
                  ) or low-memory pressure—and enforce hard FIFO caps (e.g., 2 moderate prerenders max). Always measure{' '}
                  <code>PerformanceNavigationTiming.activationStart &gt; 0</code> in Real User Monitoring (RUM) to verify
                  speculative wins in the field!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why prefetch (download HTML only, no JS/subresource execution) costs ~10x less RAM and origin
                subresource traffic than full prerender—making <code>prefetch</code> a great default for search results
                while reserving <code>prerender</code> for high-intent hover/pointerdown targets!
              </p>
            </>
          ),
          terms: ['Waterfall Critical Path', 'Prefetch Hit Ratio', 'activationStart'],
        },
        {
          id: 'devtools-audits-and-safe-mfe-rollouts',
          title: 'Auditing Waterfalls, Prefetch Hit Ratios & Safe Micro-Frontend Rollouts',
          subtitle:
            'Production forensics with Chrome DevTools, RUM telemetry, and canary remote manifest contracts',
          tag: 'Staff App · Diagnostics & Rollouts',
          fragments: 1,
          takeaway:
            'Audit initiator chains in DevTools Network/Performance, compute prefetch hit ratios via Sec-Purpose + activationStart, and roll out MFEs behind signed canary manifests, ErrorBoundaries, and shared semver CI gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Chrome DevTools Waterfall Audit
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Inspect:</strong> <em>Network → Initiator</em> column &amp; <em>Performance → Network</em>{' '}
                      stair-step chains.
                    </div>
                    <div>
                      <strong>Coverage Tab:</strong> Flag &gt; 40% unused JS bytes on initial route; split via dynamic{' '}
                      <code>import()</code> + inject <code>rel=&quot;modulepreload&quot;</code>.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Prefetch &amp; Prerender Telemetry
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>DevTools:</strong> <em>Application → Speculative loads</em> shows rule matches, status,
                      and discard reasons.
                    </div>
                    <div>
                      <strong>RUM Ratio:</strong> Correlate server <code>Sec-Purpose: prefetch</code> logs with client{' '}
                      <code>navEntry.activationStart &gt; 0</code> and <code>deliveryType</code>.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Safe MFE Contract Rollouts
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>CI Gate:</strong> Validate remote <code>mf-manifest.json</code> shared semver against Host
                      lockfile before deploy.
                    </div>
                    <div>
                      <strong>Runtime:</strong> Canary remote URLs by cookie/header, retain previous N chunk hashes on
                      CDN to avoid <code>ChunkLoadError</code>, and wrap in <code>ErrorBoundary</code>.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Preventing Deploy-Time ChunkLoadError Skew">
                  When Team A deploys a new build and deletes old hashed chunks from S3/CDN, users holding an open SPA
                  tab (or Service Worker shell) fail when lazily importing old chunk hashes!{' '}
                  <strong>Invariant:</strong> Retain old content-hashed chunks on object storage for at least{' '}
                  <code>7–14 days</code>, and implement a single guarded reload on <code>ChunkLoadError</code> (or{' '}
                  <code>vite:preloadError</code>) so stale tabs recover automatically.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify <code>Clear-Site-Data: &quot;prefetchCache&quot;</code> in the DevTools Network Response Headers
                panel on logout endpoints, and verify in <em>Application → Speculative loads</em> that auth-sensitive
                links show <em>Not triggered</em>.
              </p>
            </>
          ),
          terms: ['Canary Remote Manifest', 'Prefetch Hit Ratio'],
        },
        {
          id: 'bundler-speculation-interactive-lab',
          title: 'Interactive Lab: Waterfalls, Speculation Rules, OPFS Sync & MFE Drift',
          subtitle:
            'Predict at Step 0 before inspecting nested import() cascades, moderate hover prerendering, SQLite-WASM OPFS outboxes, and Module Federation singleton contracts',
          tag: 'Interactive Lab · Chapter 5',
          fragments: 0,
          takeaway:
            'modulepreload flattens discovery RTTs, moderate Speculation Rules achieve ~15 ms activated LCP safely with href exclusions, OPFS WAL + HLC outboxes power zero-RTT offline edits, and strict MF singletons stop Hook crashes.',
          visual: <BundlerSpeculationLab />,
          notes: (
            <>
              <p>
                Walk through all four Predict → Observe → Explain presets from <strong>Step 0</strong> to{' '}
                <strong>Step 3</strong>:
              </p>
              <ol>
                <li>
                  <strong>Dynamic Import Waterfall:</strong> Measure the 405 ms 4-hop chain vs. 240 ms parallel{' '}
                  <code>modulepreload</code>.
                </li>
                <li>
                  <strong>Speculation Rules Prerender:</strong> Contrast instant hover-activated swap against the{' '}
                  <code>/logout</code> side-effect trap.
                </li>
                <li>
                  <strong>Local-First OPFS Sync:</strong> Trace sub-millisecond Worker WAL commits and idempotent
                  reconnect HLC merges.
                </li>
                <li>
                  <strong>Module Federation Drift:</strong> Diagnose duplicate React Hook crashes and fix them with
                  strict <code>singleton</code> contracts + CSS <code>@layer</code>.
                </li>
              </ol>
            </>
          ),
          terms: [
            'modulepreload',
            'Speculation Rules',
            'OPFS SyncAccessHandle',
            'Singleton Version Drift',
          ],
        },
        {
          id: 'check-final-chapter-5-synthesis',
          title: 'Final Synthesis Check: End-to-End Frontend Architecture & Scale',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Combine Rolldown/Rspack route splitting + modulepreload, moderate Speculation Rules + Clear-Site-Data, OPFS SQLite-WASM + idempotent outbox sync, and strict MF singletons + CSS @layer.',
          visual: (
            <CheckQuestion
              scenario="You are architecting a multi-team SaaS workspace: (1) Content marketing/docs pages need instant MPA transitions; (2) The logged-in app has an offline field-inspection mode requiring fast SQL filtering across 40,000 records; (3) Checkout is deployed independently by a separate squad using React + the company Design System."
              prompt="Which integrated Staff architecture satisfies all three requirements without waterfall, offline, or version-drift failures?"
              options={[
                {
                  id: 'a',
                  label: 'Bundle docs, app, and checkout into one 2.4 MB CommonJS script and store 40,000 records in localStorage',
                  detail: 'One script eliminates MFE boundaries and localStorage provides synchronous queries.',
                },
                {
                  id: 'b',
                  label: 'Enable eager Speculation Rules on all authenticated POST endpoints and let Checkout bundle its own unshared React major version with !important CSS resets',
                  detail: 'Eager speculation warms POST caches and separate React copies prevent hook sharing.',
                },
                {
                  id: 'c',
                  label: 'Remove sideEffects: false from the Design System, load all 40,000 records on every hover via nested import(), and open OPFS SyncAccessHandle concurrently across 4 tabs without locking',
                  detail: 'Disabling tree-shaking ensures every token loads and multi-tab OPFS opens double write throughput.',
                },
                {
                  id: 'd',
                  label: 'Use moderate Speculation Rules (with Clear-Site-Data on logout) + @view-transition on docs; run SQLite-WASM over OPFS SyncAccessHandle (with navigator.locks + idempotent outbox) for offline app state; compose Checkout via Module Federation with singleton React, ErrorBoundary, and CSS @layer tokens',
                  detail: 'Matches each subsystem to its optimal delivery, local storage, and runtime isolation invariants.',
                },
              ]}
              correctId="d"
              explanation="Option D applies all Chapter 5 principles cleanly: Speculation Rules (`moderate` + `Clear-Site-Data`) + Cross-Document View Transitions make docs instant; SQLite-WASM over OPFS (`navigator.locks` + atomic WAL + `clientMutationId` outbox) gives sub-millisecond offline SQL queries over 40k records; and Module Federation with `singleton: true` + `ErrorBoundary` + `@layer` Design System tokens allows independent Checkout deploys without Hook crashes or CSS collisions."
            />
          ),
          notes: (
            <p>
              Congratulations on completing Chapter 5! Next, Chapter 6 shifts up to the network and server edge:{' '}
              <strong>HTTP Caching, CDN Origin Shielding, Streaming SSR &amp; Selective Hydration</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
