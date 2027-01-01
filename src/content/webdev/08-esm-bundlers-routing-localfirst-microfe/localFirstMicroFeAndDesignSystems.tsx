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
        'Moving from network-dependent optimistic UI to true Local-First engines backed by Origin Private File System (OPFS) SQLite-WASM, persistent mutation outboxes, Hybrid Logical Clocks (HLC), and Conflict-free Replicated Data Types (CRDTs).',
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
            'In Local-First apps, every user read and write executes against local embedded storage (SQLite-WASM over OPFS), while sync runs asynchronously in the background.',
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
                      In-memory optimistic User Interface (<strong>UI</strong>) caches evaporate on tab reload, cannot
                      run relational filtering, joins, or <strong>SQLite Full-Text Search 5 (FTS5)</strong> across
                      50,000 rows locally, and lose unsent mutations if the laptop closes mid-request. By running{' '}
                      <strong>SQLite compiled to WebAssembly (SQLite-WASM)</strong> inside a Dedicated Worker over the{' '}
                      <strong>Origin Private File System (OPFS)</strong>, every query finishes in{' '}
                      <code>0.3–1.2 ms</code> with zero network <strong>Round-Trip Time (RTT)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Storage Primitives &amp; Outbox Invariants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      OPFS <code>SyncAccessHandle</code> enables SQLite&apos;s{' '}
                      <strong>Write-Ahead Log (WAL)</strong>—an append-only durability log allowing concurrent reads
                      and fast writes—via a <strong>Virtual File System (VFS)</strong> adapter such as{' '}
                      <strong>SyncAccessHandle Pool (SAHPool)</strong>. Each atomic{' '}
                      <strong>Database Transaction (TX)</strong> writes local state plus an Outbox row tagged with a{' '}
                      <strong>Universally Unique Identifier (UUID)</strong>, a{' '}
                      <strong>Hybrid Logical Clock (HLC)</strong>, or a{' '}
                      <strong>Conflict-free Replicated Data Type (CRDT)</strong> log entry.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four stages in <code>LocalFirstTopologySvg</code> from left to right to understand how
                Local-First software eliminates loading spinners. In Stage 1 (<strong>Main UI Thread</strong>), React
                subscribes to local queries that return in <code>0.3–1.2 ms</code> without ever waiting for a network
                Round-Trip Time (RTT). In Stage 2 (<strong>Worker + SQLite-WASM</strong>), a Dedicated Web Worker runs
                SQLite compiled to WebAssembly over the Origin Private File System (OPFS) using{' '}
                <code>SyncAccessHandle</code>, running in Write-Ahead Log (WAL) mode through the <code>SAHPool</code>{' '}
                Virtual File System (VFS) so local database transactions (TX) commit durably on disk.
              </p>
              <p>
                In Stage 3 (<strong>Outbox / CRDT Log</strong>), every edit is saved inside that same transaction with a
                Universally Unique Identifier (<code>clientMutationId</code> UUID) and a Hybrid Logical Clock (HLC)
                timestamp—so closing the browser while offline never drops work. In Stage 4 (
                <strong>Sync Engine</strong>), a background loop pushes queued mutations idempotently and pulls server
                deltas whenever connectivity returns. Compare the two panels below: unlike fragile in-memory caches,
                local SQLite even supports fast FTS5 full-text search across 50,000 rows offline!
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
                    note: 'A Join Semilattice (S_A ⊔ S_B) defines a mathematical merge operator (⊔) that is commutative (order-independent), associative (grouping-independent), and idempotent (duplicate-safe). This guarantees Strong Eventual Consistency (SEC): any replicas receiving the same updates in any order converge to identical state—powering Conflict-free Replicated Data Types (CRDTs) like Last-Write-Wins Registers (LWW-Register), Observed-Remove Sets (OR-Set), and Replicated Growable Arrays (RGA) for collaborative text.',
                  },
                  {
                    label: 'Hybrid Logical Clock (HLC) Total Tie-Breaking Order',
                    tex: String.raw`\text{HLC} = (\text{pt}_{\text{physical}},\, \text{lc}_{\text{logical}},\, \text{nodeId})`,
                    note: 'Wall-clock Date.now() suffers Network Time Protocol (NTP) clock skew across devices. An HLC tracks max(localPhysical, remotePt) and increments a logical counter (lc) on causal ties, appending a unique nodeId so Last-Write-Wins (LWW) ordering is always deterministic.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="When Server-Authoritative Outbox Beats Pure CRDTs">
                  CRDTs cannot enforce cross-row business invariants like &ldquo;prevent double-booking a seat&rdquo; or
                  &ldquo;reject write if user Access Control List (<strong>ACL</strong>) permission was revoked while
                  offline.&rdquo; Production business apps (Linear, Replicache/Zero, PowerSync) therefore pair
                  collaborative documents with a <strong>local Outbox Mutation Queue</strong> keyed by{' '}
                  <code>clientMutationId</code>: edits execute optimistically locally, then replay idempotently on the
                  server, which returns authoritative deltas that roll back or rebase stale optimistic rows!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Open both steps of the <code>Derivation</code> panel above and trace what each mathematical property buys
                you in an unreliable network. Step 1 defines a <strong>Join Semilattice</strong> merge (<code>⊔</code>):
                commutativity (<code>A ⊔ B = B ⊔ A</code>) means packets can arrive out of order; idempotency (
                <code>S ⊔ S = S</code>) means duplicate retries do no harm; and associativity means offline batches can
                be merged in any grouping. Together, those three rules guarantee{' '}
                <strong>Strong Eventual Consistency (SEC)</strong>—whether you use an LWW-Register, an OR-Set, or an
                RGA sequence (used inside collaborative rich-text engines like Yjs and Automerge).
              </p>
              <p>
                Step 2 shows why raw timestamps fail: because <strong>Network Time Protocol (NTP)</strong> clocks drift
                across laptops and phones, a Hybrid Logical Clock (HLC) packs physical time, a causal logical counter,
                and a unique <code>nodeId</code> into a total tie-breaking order. Finally, read the invariant Callout:
                many real products are hybrid—they use CRDTs for collaborative document bodies, and an idempotent Outbox
                Queue + server rebase for billing, seat reservations, and Access Control List (ACL) tables.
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
                      'Inside a Dedicated Web Worker, FileSystemSyncAccessHandle provides synchronous byte-range read/write/flush to the Origin Private File System (OPFS)—letting official sqlite3.wasm run Write-Ahead Log (WAL) mode through the SyncAccessHandle Pool (SAHPool) Virtual File System (VFS) without requiring Cross-Origin-Opener-Policy / Cross-Origin-Embedder-Policy (COOP/COEP) headers for SharedArrayBuffer!',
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
                  whereas OPFS <code>SyncAccessHandle</code> sustains native-speed random <strong>B-tree</strong>{' '}
                  (balanced-tree index/page) reads and writes inside a Worker. Modern sync engines—
                  <strong>ElectricSQL</strong> (streaming <strong>Postgres logical replication</strong> row shapes to
                  local SQLite), <strong>PowerSync</strong>, <strong>Replicache / Rocicorp Zero</strong>, and{' '}
                  <strong>Yjs + y-indexeddb/OPFS</strong>—all layer reactive UI subscriptions over local client stores.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through the two steps of <code>local-sync-worker.sql</code> to see how local persistence avoids
                split-brain bugs. Step 1 (lines 2–3) enables Write-Ahead Log (<code>WAL</code>) mode and{' '}
                <code>synchronous = NORMAL</code> over SQLite&apos;s <code>opfs-sahpool</code> Virtual File System
                (VFS). Unlike older browser hacks that needed strict <code>COOP/COEP</code> HTTP headers to unlock{' '}
                <code>SharedArrayBuffer</code>, <code>SyncAccessHandle</code> runs synchronous byte-range I/O directly
                inside a Dedicated Worker on normal origins.
              </p>
              <p>
                Step 2 (lines 5–14) wraps both the local <code>UPDATE tasks</code> and the{' '}
                <code>INSERT INTO outbox_mutations</code> inside one <code>BEGIN IMMEDIATE ... COMMIT</code>{' '}
                transaction—meaning it is impossible for the UI table to reflect an edit that wasn&apos;t durably queued
                in the outbox (or vice versa) if the tab crashes. Read the ecosystem Callout to contrast IndexedDB
                serialization overhead with OPFS B-tree speed, and keep one vital multi-tab caveat in mind: a single
                OPFS file handle holds an exclusive lock per Worker, so multi-tab apps must elect a single leader with{' '}
                <code>navigator.locks.request()</code> or share a <code>SharedWorker</code> / <code>opfs-sahpool</code>{' '}
                to avoid <code>NoModificationAllowedError</code>.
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
              scenario="An offline-capable project app opens two browser tabs on the same origin. Each tab spawns a Dedicated Worker that calls fileHandle.createSyncAccessHandle() on the same /app.db Origin Private File System (OPFS) file. Tab 2 crashes with NoModificationAllowedError, and meanwhile a flaked mobile sync retries POST /sync twice, duplicating a task."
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
                  label: 'Coordinate tab access via navigator.locks (single leader Worker + BroadcastChannel) or opfs-sahpool Virtual File System (VFS), and attach a deterministic clientMutationId UUID deduplicated by the server outbox',
                  detail: 'Web Locks prevents simultaneous exclusive SyncAccessHandle opens, and idempotent mutation IDs make sync retries safe.',
                },
                {
                  id: 'd',
                  label: 'Switch from Write-Ahead Log (WAL) mode to localStorage so concurrent writes overwrite cleanly',
                  detail: 'localStorage provides transactional SQL joins across 50 MB of data.',
                },
              ]}
              correctId="c"
              explanation="FileSystemSyncAccessHandle takes an exclusive lock on the underlying OPFS file. Multi-tab apps coordinate access with navigator.locks.request() (electing a leader Worker that broadcasts updates via BroadcastChannel) or use SQLite's opfs-sahpool Virtual File System (VFS). On the network side, persisting a unique clientMutationId Universally Unique Identifier (UUID) in the same SQLite transaction and deduplicating it server-side makes sync retries strictly idempotent."
            />
          ),
          notes: (
            <>
              <p>
                Separate the two failure modes in the prompt before evaluating the options. Failure 1 (
                <code>NoModificationAllowedError</code> in Tab 2) happens because <code>createSyncAccessHandle()</code>{' '}
                is exclusive to one Worker at a time—and moving it to the Main UI thread (Option A) is not even allowed
                by the spec (it only exists on Dedicated Workers). Failure 2 (duplicate tasks on retry) happens because
                flaky mobile networks frequently re-send <code>POST /sync</code> after a response drops mid-flight.
              </p>
              <p>
                Option C addresses both root causes cleanly: <code>navigator.locks.request()</code> (or{' '}
                <code>opfs-sahpool</code>) ensures only one Worker touches the OPFS file handle at once while
                broadcasting updates to sibling tabs over <code>BroadcastChannel</code>, and a persisted{' '}
                <code>clientMutationId</code> UUID lets the server safely ignore duplicate retries. Always test
                offline-to-online recovery with 2+ open tabs in Playwright or DevTools before shipping OPFS-backed
                databases.
              </p>
            </>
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
                      monorepo when one deploy pipeline works! Adopt runtime <strong>Micro-Frontends (MFEs)</strong>{' '}
                      (<strong>Module Federation 2.0</strong> / Import Maps) only when organizational scale demands
                      independent team rollouts and blast-radius isolation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. SharedScope &amp; MF 2.0 Manifests
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At boot, the Host Shell and Remotes register candidate dependency versions into{' '}
                      <code>SharedScope</code> (<code>__webpack_share_scopes__.default</code>)—now standardized in
                      Rspack &amp; <code>@module-federation/enhanced</code> with typed <code>mf-manifest.json</code>{' '}
                      plus runtime retry and preload plugins.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read <code>ModuleFederationSvg</code> from left to right to see how independently deployed frontend apps
                compose in the browser without downloading duplicate frameworks. On the left, the{' '}
                <strong>Host Shell</strong> boots first, loads <code>react@18.3.1</code> eagerly, and wraps remote
                slots inside an <code>&lt;ErrorBoundary&gt;</code>. In the center, the shared runtime registry (
                <code>__webpack_share_scopes__.default</code>) enforces a contract:{' '}
                <code>react: &#123; singleton: true, requiredVersion: &quot;^18.3.0&quot; &#125;</code> alongside
                shared Design System tokens and CSS <code>@layer</code> ordering. On the right, the separately deployed{' '}
                <strong>Remote</strong> (<code>checkout/mf-manifest</code>) exposes <code>./CartWidget</code> and
                reuses the Host&apos;s already-loaded React 18.3.1 instead of fetching its own copy.
              </p>
              <p>
                Now contrast the two panels below: Panel 1 states the core architectural trade-off—Micro-Frontends
                (MFEs) sacrifice build-time global tree-shaking and simplicity to gain independent deployment cadences
                across large organizations, so never adopt runtime federation for a single 5-person squad! Panel 2 shows
                how Module Federation 2.0 adds typed <code>mf-manifest.json</code> contracts and retry/preload hooks.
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
                Walk through the three states of <code>MFE_DRIFT_STEPS</code> in the <code>StateTrace</code> widget
                above. In Step 1 (<strong>Host Boots</strong>), the Host places <code>react@18.3.1</code> into{' '}
                <code>SharedScope</code>, and the Hook dispatcher is healthy. In Step 2 (
                <strong>Remote Loads Duplicate React 19</strong>), the Remote was compiled against{' '}
                <code>react@^19.0.0</code> without a strict singleton contract—so Module Federation falls back to
                downloading a <em>second</em> React runtime (+45 KB gzipped). When the Remote renders, its components
                call Hooks against React #2&apos;s empty <code>ReactCurrentDispatcher</code> while React #1 is actively
                rendering, crashing with an Invalid Hook Call!
              </p>
              <p>
                In Step 3 (<strong>Strict Singleton + Semver Pin</strong>), setting <code>singleton: true</code>,{' '}
                <code>requiredVersion: &quot;^18.3.0&quot;</code>, and <code>strictVersion: true</code> catches bad
                deploys before they break production. Read the Callout for three subtle failure modes (Context identity
                splits, Remote 404 outages, and CSS bleed). If two teams genuinely <em>must</em> run incompatible major
                frameworks simultaneously (e.g., migrating Angular 14 to React 19), do not share internals—mount the
                remote inside a <strong>Web Component / Custom Element</strong> with Shadow DOM and communicate via
                primitive props and <code>CustomEvent</code>s.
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
                      Using <strong>World Wide Web Consortium (W3C)</strong> design tokens with{' '}
                      <code>@layer</code> makes layer order take precedence over selector specificity: a remote&apos;s{' '}
                      <code>ds.util</code> class always wins over <code>ds.comp</code> without <code>!important</code>!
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
                Examine both panels side by side to see how a shared Design System scales across 20+ independent teams.
                Panel 1 shows package-level packaging hygiene: declaring <code>&quot;sideEffects&quot;: [&quot;**/*.css&quot;]</code>{' '}
                tells Rollup and Rspack that JavaScript component files are safe to tree-shake while preserving CSS
                imports for components that <em>are</em> used, and subpath <code>exports</code> (like{' '}
                <code>./button</code>) avoid pulling a 300 KB monolithic barrel file.
              </p>
              <p>
                Panel 2 shows CSS Cascade governance: declaring <code>@layer ds.reset, ds.tokens, ds.comp, ds.util;</code>{' '}
                at the very top of every entry stylesheet locks in deterministic precedence regardless of which remote
                bundle loads first over the network—because declared <code>@layer</code> order beats selector
                specificity. Be careful of one CSS Cascade rule: <strong>unlayered CSS always beats layered CSS</strong>!
                So both the Host and every Remote must wrap their resets and component styles inside the agreed layers,
                and follow the Callout below by sharing semantic W3C CSS variables rather than brittle global class
                names.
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
              scenario="After a Remote Team ships billing-widget@2.4.0 via Module Federation, users see Minified React error #321 (Invalid hook call) whenever opening Billing, AND the Host navbar buttons lose their padding because billing-widget imported an unlayered * { padding: 0; } CSS reset."
              prompt="Which fix solves BOTH the Hook crash and the navbar style corruption?"
              options={[
                {
                  id: 'a',
                  label: 'Move billing-widget into a <script type="speculationrules"> prerender rule',
                  detail: 'Speculation rules isolate React hooks across separate renderers.',
                },
                {
                  id: 'b',
                  label: 'Configure React & shared Contexts as singleton: true with strictVersion contracts in SharedScope (enforced in Continuous Integration, CI), wrap the remote in an ErrorBoundary, and wrap all resets and Design System styles in declared CSS @layer order',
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
              explanation="Error #321 (Invalid Hook Call) inside Module Federation happens when a remote loads a second React copy (two dispatchers). Enforcing singleton: true + strictVersion in Continuous Integration (CI) ensures one React instance, ErrorBoundary isolates bad remote deploys, and ordering styles inside @layer ds.reset, ds.tokens, ds.comp, ds.util stops unlayered resets from overriding component styles."
            />
          ),
          notes: (
            <>
              <p>
                Connect both symptoms in the scenario directly to the invariants from Section 5.2.2. First, React error
                #321 (Invalid Hook Call) inside a Module Federation app is the signature of two React module instances
                coexisting in memory—only <code>singleton: true</code> + <code>strictVersion</code> (verified in
                Continuous Integration before deploy) stops a Remote from bundling its own React dispatcher.
              </p>
              <p>
                Second, why did <code>* &#123; padding: 0; &#125;</code> break the Host navbar? Because unlayered rules
                automatically outrank every <code>@layer</code> rule in the CSS Cascade! Wrapping the reset inside{' '}
                <code>@layer ds.reset</code> puts it at the lowest precedence layer where it belongs. Speculation Rules
                (Option A) only prerender full documents, <code>sideEffects: true</code> (Option C) bloats bundles, and{' '}
                <code>!important</code> (Option D) starts a specificity arms race without fixing Hooks. Next, Section
                5.2.3 covers Staff sizing math, DevTools audits, <code>BundlerSpeculationLab</code>, and synthesis.
              </p>
            </>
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
                    note: 'With k = 4 hops on a 75 ms Round-Trip Time (RTT) mobile network, sequential discovery wastes 3 x 75 ms = 225 ms of pure idle network waiting before data fetching even starts—eliminated by <link rel="modulepreload">.',
                  },
                  {
                    label: 'Speculation Hit Ratio & Wasted Origin Bandwidth Bound',
                    tex: String.raw`H_{\text{spec}} = \frac{N_{\text{activated}}}{N_{\text{speculated}}}, \qquad \text{Extra Origin Load} = \left(\frac{1}{H_{\text{spec}}} - 1\right) \times \text{Cost}_{\text{render}}`,
                    note: 'At "eager" on 8 links, H_spec might be 12% (7x wasted Server-Side Rendering, SSR—generating HTML on the server per request, explored in Chapter 6!). At "moderate" (200 ms hover / pointerdown), H_spec typically reaches 55–80% while still delivering ~0 ms activationStart Largest Contentful Paint (LCP).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Mobile RAM & Cellular Saver Guards">
                  Browsers automatically throttle or skip Speculation Rules under Data Saver (<code>Save-Data: on</code>
                  ) or low-memory pressure—and enforce hard <strong>First-In, First-Out (FIFO)</strong> caps (e.g., 2
                  moderate prerenders max). Always measure{' '}
                  <code>PerformanceNavigationTiming.activationStart &gt; 0</code> in{' '}
                  <strong>Real User Monitoring (RUM)</strong> to verify speculative wins in the field!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through both equations in the <code>Derivation</code> widget to see how Staff engineers budget
                bundle waterfalls and speculative origin load. In Step 1, compare the sum over <code>k</code> hops in{' '}
                <code>T_waterfall</code> against <code>T_preload</code>: flattening 4 nested imports into parallel{' '}
                <code>modulepreload</code> links replaces <code>k</code> sequential RTTs with <code>1</code> shared
                RTT and collapses download time to the single slowest file (<code>max_i</code>). On a 75 ms RTT mobile
                connection, that removes 225 ms of pure network stall before API fetching even begins.
              </p>
              <p>
                In Step 2, check the economics of speculation: if your hit ratio <code>H_spec</code> is only 12%
                because you eagerly prerendered 8 links per page, <code>(1 / 0.12) - 1 ≈ 7.3x</code> extra Server-Side
                Rendering (SSR) load hits your origin! Switching to <code>eagerness: &quot;moderate&quot;</code> lifts{' '}
                <code>H_spec</code> to 55–80%, and using <code>prefetch</code> (HTML only, no subresource execution)
                instead of <code>prerender</code> for search results cuts RAM and backend fan-out by ~10x. In Real User
                Monitoring (RUM), check <code>activationStart &gt; 0</code> to prove real-world LCP savings.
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
                      <strong>RUM Ratio:</strong> Correlate server <code>Sec-Purpose: prefetch</code> logs with Real
                      User Monitoring (RUM) <code>navEntry.activationStart &gt; 0</code> and <code>deliveryType</code>.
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
                      lockfile in Continuous Integration (CI) before deploy.
                    </div>
                    <div>
                      <strong>Runtime:</strong> Canary remote URLs by cookie/header, retain previous N chunk hashes on
                      the Content Delivery Network (CDN) to avoid <code>ChunkLoadError</code>, and wrap in{' '}
                      <code>ErrorBoundary</code>.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Preventing Deploy-Time ChunkLoadError Skew">
                  When Team A deploys a new build and deletes old hashed chunks from cloud object storage / CDN, users
                  holding an open SPA tab (or Service Worker shell) fail when lazily importing old chunk hashes!{' '}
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
                Use the three-column production checklist above as your debugging playbook whenever performance or
                rollouts regress. Column 1 (<strong>Chrome DevTools Waterfall Audit</strong>) tells you where to look for
                hidden serial chains: open <em>Network → Initiator</em> to trace which script triggered which chunk, and
                check the <em>Coverage</em> drawer to spot routes shipping &gt; 40% unused JS bytes upfront.
              </p>
              <p>
                Column 2 (<strong>Prefetch &amp; Prerender Telemetry</strong>) verifies Speculation Rules in{' '}
                <em>Application → Speculative loads</em>: confirm auth-sensitive routes like <code>/logout</code> show{' '}
                <em>Not triggered</em>, inspect <code>Clear-Site-Data: &quot;prefetchCache&quot;</code> on logout
                response headers, and pair server <code>Sec-Purpose</code> logs with RUM{' '}
                <code>activationStart &gt; 0</code>. Column 3 and the Callout below address one of the most common
                production incidents in split SPAs and MFEs: deleting old hashed chunks from your CDN right after deploy
                breaks open tabs with <code>ChunkLoadError</code>—so keep old hashes for 7–14 days and gate a single
                recovery reload on <code>vite:preloadError</code>.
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
                Work through all four presets inside <code>BundlerSpeculationLab</code> using the{' '}
                <strong>Predict → Observe → Explain (POE)</strong> loop: at <strong>Step 0</strong>, read the scenario
                question, lock in your prediction button <em>before</em> advancing, and then step through{' '}
                <strong>Step 1 → Step 3</strong> to compare the animated timeline trace and telemetry footer against your
                intuition.
              </p>
              <ol>
                <li>
                  <strong>1. Dynamic Import Waterfall:</strong> Watch <code>entry.js</code> → <code>Dashboard.js</code>{' '}
                  → <code>Chart.js</code> → <code>fetch(/api)</code> stretch to 405 ms, then see{' '}
                  <code>modulepreload</code> collapse discovery to 240 ms in Step 3.
                </li>
                <li>
                  <strong>2. Speculation Rules Prerender:</strong> Contrast the 15 ms instant click swap against the
                  danger of prerendering an unguarded <code>GET /logout</code>, cured by <code>where.not</code> +{' '}
                  <code>Clear-Site-Data</code>.
                </li>
                <li>
                  <strong>3. Local-First OPFS Sync:</strong> Observe sub-millisecond Worker WAL commits and offline
                  Outbox persistence followed by idempotent <code>clientMutationId</code> + HLC merge on reconnect.
                </li>
                <li>
                  <strong>4. Module Federation Drift:</strong> See how a second React copy triggers Invalid Hook Call and
                  CSS overrides, resolved by strict singleton contracts and CSS <code>@layer</code>.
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
              explanation="Option D applies all Chapter 5 principles cleanly: Speculation Rules (moderate + Clear-Site-Data) + Cross-Document View Transitions make docs instant; SQLite-WASM over OPFS (navigator.locks + atomic WAL + clientMutationId outbox) gives sub-millisecond offline SQL queries over 40k records; and Module Federation with singleton: true + ErrorBoundary + @layer Design System tokens allows independent Checkout deploys without Hook crashes or CSS collisions."
            />
          ),
          notes: (
            <>
              <p>
                Use this final scenario to synthesize every subsystem across Chapter 5—verify each of the three product
                surfaces against its failure modes before checking your answer. Marketing/docs (surface 1) shouldn&apos;t
                pay SPA router weight when moderate Speculation Rules + <code>@view-transition</code> deliver ~0 ms
                transitions; the offline 40,000-record workspace (surface 2) needs SQLite-WASM over OPFS guarded by{' '}
                <code>navigator.locks</code> and an idempotent outbox rather than <code>localStorage</code> or unlocked
                handles; and independently deployed Checkout (surface 3) requires strict Module Federation singletons,{' '}
                <code>ErrorBoundary</code> isolation, and CSS <code>@layer</code> tokens.
              </p>
              <p>
                Congratulations on completing Chapter 5! Next, Chapter 6 shifts up to the network and server edge:{' '}
                <strong>HTTP Caching, CDN Origin Shielding, Streaming SSR &amp; Selective Hydration</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
