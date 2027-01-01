import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, SequenceDiagram, StateTrace } from '@/primitives';

function LspMatrixCollapseSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pre-LSP N times M bespoke editor-language plugins collapsed into N plus M JSON-RPC Language Server Protocol architecture"
    >
      <defs>
        <marker id="lspArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lspRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: N x M */}
      <rect x="14" y="14" width="376" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="202" y="35" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Pre-LSP Era: N × M Bespoke Plugins
      </text>

      {['VS Code', 'Neovim', 'Emacs', 'Sublime'].map((ed, i) => (
        <g key={ed}>
          <rect x="30" y={54 + i * 42} width="96" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="78" y={72 + i * 42} textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--text)">
            {ed}
          </text>
        </g>
      ))}
      {['Rust', 'Python', 'TypeScript', 'Go'].map((lang, j) => (
        <g key={lang}>
          <rect x="274" y={54 + j * 42} width="98" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x="323" y={72 + j * 42} textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--danger)">
            {lang}
          </text>
        </g>
      ))}

      {[0, 1, 2, 3].flatMap((i) =>
        [0, 1, 2, 3].map((j) => (
          <line
            key={`${i}-${j}`}
            x1="126"
            y1={68 + i * 42}
            x2="274"
            y2={68 + j * 42}
            stroke="var(--danger)"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
        ))
      )}

      <text x="202" y="224" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        16 separate AST/completion plugins for 4 editors × 4 languages
      </text>

      {/* Right: N + M */}
      <rect x="412" y="14" width="394" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="609" y="35" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        LSP Architecture: N + M over JSON-RPC 2.0
      </text>

      {['VS Code', 'Neovim', 'Helix', 'Zed'].map((ed, i) => (
        <g key={ed}>
          <rect x="428" y={54 + i * 42} width="84" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x="470" y={72 + i * 42} textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--text)">
            {ed}
          </text>
          <line x1="512" y1={68 + i * 42} x2="558" y2="128" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#lspArr)" />
        </g>
      ))}

      <rect x="562" y="88" width="92" height="80" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="608" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        LSP Spec
      </text>
      <text x="608" y="131" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        JSON-RPC 2.0
      </text>
      <text x="608" y="146" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        stdin/stdout
      </text>
      <text x="608" y="159" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Content-Length
      </text>

      {['rust-analyzer', 'pyright', 'tsserver', 'gopls'].map((srv, j) => (
        <g key={srv}>
          <line x1="654" y1="128" x2="694" y2={68 + j * 42} stroke="var(--ok)" strokeWidth="1.4" />
          <rect x="696" y={54 + j * 42} width="96" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="744" y={72 + j * 42} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--ok)">
            {srv}
          </text>
        </g>
      ))}

      <text x="609" y="224" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Every editor speaks LSP once; every language team maintains 1 server
      </text>
    </svg>
  );
}

function Utf16TrapSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="UTF-8 byte offset vs UTF-16 code unit offset mismatch on non-BMP emoji surrogate pairs in LSP"
    >
      <rect x="14" y="12" width="792" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Line Buffer: &quot;let 🚀 = x;&quot; (Non-BMP U+1F680 Rocket Emoji)
      </text>

      {/* Boxes for characters */}
      {[
        { ch: 'l', u8: '0', u16: '0', x: 40, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text)' },
        { ch: 'e', u8: '1', u16: '1', x: 108, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text)' },
        { ch: 't', u8: '2', u16: '2', x: 176, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text)' },
        { ch: '␣', u8: '3', u16: '3', x: 244, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text-muted)' },
        { ch: '🚀 (U+1F680)', u8: '4..7 (4B)', u16: '4..5 (2 units)', x: 312, w: 158, tone: 'var(--warn-soft)', fg: 'var(--warn)' },
        { ch: '␣', u8: '8', u16: '6', x: 476, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text-muted)' },
        { ch: '=', u8: '9', u16: '7', x: 544, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text)' },
        { ch: '␣', u8: '10', u16: '8', x: 612, w: 62, tone: 'var(--bg-elevated)', fg: 'var(--text-muted)' },
        { ch: 'x', u8: '11', u16: '9', x: 680, w: 96, tone: 'var(--danger-soft)', fg: 'var(--danger)' },
      ].map((b, idx) => (
        <g key={idx}>
          <rect x={b.x} y="52" width={b.w} height="76" rx="6" fill={b.tone} stroke="var(--border-strong)" />
          <text x={b.x + b.w / 2} y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={b.fg}>
            {b.ch}
          </text>
          <text x={b.x + b.w / 2} y="97" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
            UTF-8: {b.u8}
          </text>
          <text x={b.x + b.w / 2} y="114" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
            UTF-16: {b.u16}
          </text>
        </g>
      ))}

      <rect x="40" y="142" width="736" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="408" y="161" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Position Skew Trap: Identifier &quot;x&quot; is UTF-8 byte 11, UTF-16 unit 9, Unicode code point 8!
      </text>
      <text x="408" y="178" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        If a Rust/Go server emits byte col 11 while VS Code expects UTF-16 unit 9, diagnostics &amp; TextEdits land 2 columns past &quot;x&quot; and corrupt code.
      </text>
    </svg>
  );
}

export const lspAndUtf16ProtocolTopic: Topic = {
  id: 'lsp-and-utf16-protocol',
  number: '7.1',
  title: 'Language Server Protocol (LSP) & UTF-16 Offset Traps',
  summary:
    'Trace how JSON-RPC LSP collapsed the N×M editor-language matrix into N+M, inspect Content-Length wire framing and incremental textDocument/didChange patches, and solve the UTF-16 surrogate-pair offset trap.',
  status: 'ready',
  sections: [
    {
      id: 'lsp-matrix-and-jsonrpc',
      number: '7.1.1',
      title: 'Collapsing the N × M Matrix with JSON-RPC 2.0',
      depth: 'concept',
      summary:
        'Why building N editors × M language integrations failed to scale, and how decoupling UI buffers from out-of-process semantic servers over JSON-RPC 2.0 enables N + M tooling.',
      prerequisites: ['Chapters 1–6 (Shells, Git, Build Systems, Debuggers)'],
      terms: ['LSP', 'JSON-RPC 2.0', 'Content-Length', 'out-of-process', 'capability negotiation'],
      slides: [
        {
          id: 'lsp-nxm-collapse',
          title: 'First Principles: Collapsing N × M into N + M',
          subtitle: 'Before 2016, every editor had to re-implement typecheckers and jump-to-definition for every language.',
          tag: 'First Principles',
          takeaway: 'By standardizing IDE capabilities (hover, completion, diagnostics, go-to-definition) behind a language-agnostic JSON-RPC protocol, N editors and M language teams collaborate via N + M implementations.',
          visual: <LspMatrixCollapseSvg />,
          terms: ['N×M matrix', 'LSP', 'rust-analyzer', 'gopls', 'pyright'],
          notes: (
            <>
              <p>
                Walk across the diagram from left to right. On the red left side (<strong>Pre-LSP Era</strong>), supporting
                4 editors (VS Code, Neovim, Emacs, Sublime) across 4 languages (Rust, Python, TypeScript, Go) requires{' '}
                <code>4 × 4 = 16</code> separate plugins—and editors written in Elisp, Lua, or TypeScript cannot embed the
                Go or Rust compiler directly without fragile Foreign Function Interface (FFI) bindings or freezing the UI
                thread.
              </p>
              <p>
                On the green right side (<strong>LSP Architecture</strong>), the <strong>Language Server Protocol (LSP)</strong>{' '}
                collapses the matrix to <code>N + M</code>: the editor <em>client</em> owns buffers and rendering, while the
                language <em>server</em> (<code>gopls</code>, <code>rust-analyzer</code>, <code>clangd</code>,{' '}
                <code>pyright</code>) runs as a separate OS process communicating over <code>stdin/stdout</code> pipes via{' '}
                <strong>JSON-RPC 2.0</strong> (a lightweight JSON request/response messaging format).
              </p>
              <Callout kind="invariant" title="Process Isolation Bonus">
                Running the semantic engine out-of-process prevents an infinite macro expansion or multi-gigabyte
                crate index from freezing editor keystrokes at 60–120 FPS—and lets a single language server crash and
                auto-restart without losing unsaved editor buffers.
              </Callout>
            </>
          ),
        },
        {
          id: 'lsp-wire-framing-lifecycle',
          title: 'Wire Framing, Request Multiplexing & Lifecycle',
          subtitle: 'HTTP-style Content-Length headers frame full-duplex JSON-RPC 2.0 messages across a byte stream.',
          tag: 'Protocol Internals',
          takeaway: 'LSP frames JSON-RPC messages with Content-Length byte headers (like HTTP/1.1) and uses monotonically increasing document versions plus $/cancelRequest to avoid stale diagnostics.',
          visual: (
            <SequenceDiagram
              title="LSP Full-Duplex JSON-RPC Session Lifecycle"
              actors={[
                { id: 'ed', label: 'Editor Client', sublabel: 'VS Code / Neovim' },
                { id: 'srv', label: 'Language Server', sublabel: 'rust-analyzer' },
              ]}
              steps={[
                {
                  from: 'ed',
                  to: 'srv',
                  label: 'initialize (id: 1)',
                  detail: 'Content-Length: 412\\r\\n\\r\\n{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"capabilities":{"general":{"positionEncodings":["utf-8","utf-16"]}}}}',
                  cost: 'Handshake',
                },
                {
                  from: 'srv',
                  to: 'ed',
                  label: 'InitializeResult (id: 1)',
                  detail: 'Returns serverCapabilities: textDocumentSync: 2 (Incremental), positionEncoding: "utf-8" (LSP 3.17) or fallback "utf-16".',
                  kind: 'return',
                  cost: '15 ms',
                },
                {
                  from: 'ed',
                  to: 'srv',
                  label: 'textDocument/didOpen (notification)',
                  detail: 'Sends full initial buffer text and version: 1. Server holds authoritative in-memory VFS copy; never reads dirty disk.',
                },
                {
                  from: 'ed',
                  to: 'srv',
                  label: 'textDocument/didChange (ver: 2) + completion (id: 7)',
                  detail: 'Sends minimal range patch + triggers completion request id: 7 while user keeps typing.',
                  cost: '< 1 ms IPC',
                },
                {
                  from: 'ed',
                  to: 'srv',
                  label: '$/cancelRequest (id: 7) + didChange (ver: 3)',
                  detail: 'User typed another character! Editor cancels stale id: 7 so server drops wasted work and serves ver: 3.',
                  kind: 'fault',
                  cost: 'Cancellation',
                },
                {
                  from: 'srv',
                  to: 'ed',
                  label: 'textDocument/publishDiagnostics (ver: 3)',
                  detail: 'Server pushes asynchronous diagnostics tagged with version: 3 so editor discards out-of-order stale squiggles.',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['Content-Length', 'didOpen', 'didChange', '$/cancelRequest', 'publishDiagnostics'],
          notes: (
            <>
              <p>
                Walk top-to-bottom down the 6-step JSON-RPC session: first the editor sends <code>initialize</code> (Step 1)
                to negotiate capabilities and position encoding, and the server replies with <code>InitializeResult</code>{' '}
                (Step 2). Next, <code>didOpen</code> transfers the initial buffer (Step 3), and incremental{' '}
                <code>didChange</code> patches keep both processes synchronized as you type (Step 4). When a user types
                rapidly, <code>$/cancelRequest</code> aborts stale work (Step 5) so <code>publishDiagnostics</code> only
                delivers fresh squiggles (Step 6).
              </p>
              <p>
                Unlike a simple line-delimited JSON protocol, LSP uses HTTP-like headers:{' '}
                <code>Content-Length: &lt;byte-count&gt;\r\n\r\n</code> followed by the exact UTF-8 byte payload. Why?
                Source buffers contain arbitrary newlines, Unicode escapes, and raw code snippets—framing by byte length
                guarantees unambiguous message boundaries over streaming pipes.
              </p>
              <p>
                Notice also the distinction between <strong>Requests</strong> (have an <code>id</code>, expect a
                response, and can be cancelled with <code>$/cancelRequest</code>) and <strong>Notifications</strong> (no{' '}
                <code>id</code>, fire-and-forget, like <code>textDocument/didChange</code>). Every{' '}
                <code>didChange</code> increments a monotonic integer <code>version</code>; if a server finishes
                computing diagnostics for version <code>12</code> after version <code>13</code> was already typed, the
                client compares versions and discards stale squiggles.
              </p>
            </>
          ),
        },
        {
          id: 'lsp-version-race-worked-trace',
          title: 'Worked Trace: Monotonic Document Versions & Out-of-Order Squiggles',
          subtitle: 'Hand-trace how version tags and $/cancelRequest prevent stale compiler errors from flickering in the editor.',
          tag: 'Worked Trace',
          takeaway: 'Every didChange bumps a monotonic document version; pairing $/cancelRequest with version-tagged publishDiagnostics lets the editor discard slow diagnostics computed for superseded keystrokes.',
          visual: (
            <StateTrace
              title="Rapid Typing Race: Version 12 (Syntax Error) → Version 13 (Valid)"
              columns={['Component', 'Current State', 'Protocol Effect']}
              steps={[
                {
                  label: '1. didChange(v12) + hover(id=7)',
                  summary: 'User types `let x = ` (incomplete) at version 12 and triggers hover/completion id=7.',
                  status: 'normal',
                  state: {
                    'Editor Buffer': 'ver = 12 (`let x = `)',
                    'Server Queue': 'Running diagnostics(v12) + id=7',
                    'Editor Squiggles': 'pending',
                  },
                },
                {
                  label: '2. didChange(v13) + $/cancelRequest(7)',
                  summary: '15 ms later, user types `42;`. Editor bumps version to 13 and cancels request id=7.',
                  status: 'normal',
                  state: {
                    'Editor Buffer': 'ver = 13 (`let x = 42;`)',
                    'Server Queue': 'Drops id=7; starts diagnostics(v13)',
                    'In-Flight': 'Old diagnostics(v12) still arrives late!',
                  },
                },
                {
                  label: '3. Stale v12 vs Fresh v13',
                  summary: 'Editor sees publishDiagnostics(version=12) < current(13) → discards stale red squiggle!',
                  status: 'ok',
                  state: {
                    'Editor Buffer': 'ver = 13',
                    'Received(v12)': 'DROPPED (12 < 13)',
                    'Received(v13)': 'APPLIED (0 errors!)',
                  },
                },
              ]}
            />
          ),
          terms: ['document version', '$/cancelRequest', 'publishDiagnostics', 'stale squiggles'],
          notes: (
            <p>
              Walk down the three steps of this fast-typing race: without monotonic <code>version</code> numbers on{' '}
              <code>didChange</code> and <code>publishDiagnostics</code>, a slow background typecheck from keystroke 12
              could arrive <em>after</em> keystroke 13 and paint phantom red errors across valid code!
            </p>
          ),
        },
      ],
    },
    {
      id: 'incremental-sync-and-utf16',
      number: '7.1.2',
      title: 'Incremental didChange Ranges & UTF-16 Offset Traps',
      depth: 'internals',
      summary:
        'Why full-document sync chokes on multi-megabyte files, how incremental range edits work, and the exact Unicode encoding math behind LSP’s infamous UTF-16 offset bugs.',
      terms: ['TextDocumentSyncKind.Incremental', 'surrogate pair', 'UTF-16 code unit', 'positionEncoding', 'Rope'],
      slides: [
        {
          id: 'incremental-didchange-math',
          title: 'Incremental Sync vs. Full-Buffer Flooding',
          subtitle: 'Typing 1 character in a 2 MB generated TypeScript file should ship 140 bytes, not 2 MB per keystroke.',
          tag: 'Wire Mechanics',
          fragments: 1,
          takeaway: 'Incremental textDocument/didChange sends only (start, end, replacementText) tuples, reducing keystroke IPC from O(N) file copies to O(edit) while letting the server splice a Rope/piece-table buffer.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Full Sync (Kind = 1) — O(N) per Keystroke
                  </div>
                  <pre className="mono" style={{ margin: 0, padding: '0.55rem', fontSize: '0.74rem', background: 'var(--bg-code)', borderRadius: 6, overflowX: 'auto' }}>
{`{
  "method": "textDocument/didChange",
  "params": {
    "textDocument": { "uri": "file:///gen.ts", "version": 88 },
    "contentChanges": [
      { "text": "/* entire 2,000,000 bytes resent! */" }
    ]
  }
}`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    At 10 keystrokes/sec, JSON serialization + pipe copy burns <strong>20 MB/s</strong> and forces the
                    server to diff the entire file just to locate what changed!
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Incremental Sync (Kind = 2) — O(|edit|)
                  </div>
                  <pre className="mono" style={{ margin: 0, padding: '0.55rem', fontSize: '0.74rem', background: 'var(--bg-code)', borderRadius: 6, overflowX: 'auto' }}>
{`{
  "method": "textDocument/didChange",
  "params": {
    "textDocument": { "uri": "file:///gen.ts", "version": 88 },
    "contentChanges": [{
      "range": {
        "start": { "line": 412, "character": 18 },
        "end":   { "line": 412, "character": 18 }
      },
      "text": "."
    }]
  }
}`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Server splices its B-tree <strong>Rope</strong> in <span className="mono">O(log N)</span> and passes
                    the exact byte-range edit directly to Tree-sitter!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['TextDocumentSyncKind', 'contentChanges', 'Rope', 'Tree-sitter edit'],
          notes: (
            <p>
              Note one subtle invariant in LSP: <code>contentChanges</code> is an array applied <strong>sequentially</strong>{' '}
              in order (e.g., multi-cursor edits in VS Code). Each change&apos;s <code>range</code> is relative to the
              document state <em>after</em> all preceding changes in the same notification array—so a server must apply
              them one by one rather than indexing all ranges against the pre-edit snapshot.
            </p>
          ),
        },
        {
          id: 'utf16-surrogate-offset-trap',
          title: 'The UTF-16 Offset Trap & LSP 3.17 Position Encoding',
          subtitle: 'Why historical JavaScript/VS Code internals made UTF-16 the default LSP unit—and how non-BMP emojis break naive UTF-8 servers.',
          tag: 'Formal Encoding Trap',
          takeaway: 'Because LSP defaulted Position.character to UTF-16 code units, any non-BMP character (U+10000..U+10FFFF) takes 2 UTF-16 units vs 4 UTF-8 bytes—requiring explicit offset translation or LSP 3.17 utf-8 negotiation.',
          visual: <Utf16TrapSvg />,
          terms: ['UTF-16', 'surrogate pair', 'BMP', 'positionEncoding', 'LSP 3.17'],
          notes: (
            <>
              <p>
                Walk across the character boxes in the diagram from left to right on the line <code>let 🚀 = x;</code>:
                the first four ASCII characters (<code>l</code>, <code>e</code>, <code>t</code>, space) occupy bytes{' '}
                <code>0..3</code> in UTF-8 and units <code>0..3</code> in UTF-16. Then the rocket emoji{' '}
                <code>🚀</code> (<code>U+1F680</code>, outside the Basic Multilingual Plane) takes{' '}
                <strong>4 bytes</strong> (<code>4..7</code>) in UTF-8 but a <strong>2-unit surrogate pair</strong> (
                <code>4..5</code>) in UTF-16—so the identifier <code>x</code> lands at UTF-8 byte <code>11</code> vs.
                UTF-16 unit <code>9</code>!
              </p>
              <p>
                LSP defaulted to UTF-16 because VS Code (JavaScript) counts <code>String.length</code> in UTF-16 code
                units, whereas Rust, Go, Zig, and Tree-sitter index buffers by UTF-8 byte offsets.
              </p>
              <Callout kind="pitfall" title="Silent Corruption on Code Actions">
                If a server treats <code>Position.character</code> as a UTF-8 byte offset or Unicode scalar count, any
                comment containing an emoji earlier on that line shifts every <code>TextEdit</code> on the line by 1–2
                characters—deleting quotes or corrupting variable names during auto-import or rename!
              </Callout>
            </>
          ),
        },
        {
          id: 'utf16-translation-cost-derivation',
          title: 'Formalizing Offset Translation & LSP 3.17 Negotiation',
          subtitle: 'Step-by-step cost of UTF-8 ↔ UTF-16 line-index conversion and how LSP 3.17 eliminates it.',
          tag: 'Formal Analysis',
          takeaway: 'Building a per-line ASCII fast-path or negotiating positionEncoding: "utf-8" in LSP 3.17 drops offset mapping from O(line_len) scanning on every token to O(1) slice indexing.',
          visual: (
            <Derivation
              title="Offset Mapping Math: UTF-8 Bytes vs. UTF-16 Code Units"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. UTF-8 byte length of scalar c',
                  tex: 'b_8(c) = \\begin{cases} 1 & c \\le \\text{0x7F} \\\\ 2 & c \\le \\text{0x7FF} \\\\ 3 & c \\le \\text{0xFFFF} \\\\ 4 & c \\ge \\text{0x10000} \\end{cases}',
                  note: 'Every non-ASCII character diverges between UTF-8 byte count and code point count.',
                },
                {
                  label: '2. UTF-16 code unit count of scalar c',
                  tex: 'u_{16}(c) = \\begin{cases} 1 & c \\le \\text{0xFFFF} \\; (\\text{BMP}) \\\\ 2 & c \\ge \\text{0x10000} \\; (\\text{Surrogate Pair}) \\end{cases}',
                  note: 'Check UTF-8 leading byte (b & 0xF8) == 0xF0: a 4-byte UTF-8 sequence ALWAYS maps to 2 UTF-16 units.',
                },
                {
                  label: '3. Semantic Tokens Amplification',
                  tex: 'T_{\\text{scan}} = O(K \\cdot \\bar{L}) \\quad\\text{for } K \\text{ tokens/file of avg line length } \\bar{L}',
                  note: 'For textDocument/semanticTokens/full on a 50k-token file, naive UTF-8 -> UTF-16 conversion burns millions of branch checks unless lines store an ASCII-only bitmask.',
                },
                {
                  label: '4. LSP 3.17 PositionEncodingKind',
                  tex: '\\text{Server picks } E \\in \\text{client.positionEncodings} \\cap \\{\\text{"utf-8"}, \\text{"utf-16"}\\}',
                  note: 'When client (Neovim, Helix, Zed, clangd-aware clients) advertises "utf-8", server sets positionEncoding: "utf-8" and uses native byte columns with zero conversion.',
                },
              ]}
            />
          ),
          terms: ['surrogate pair', 'semanticTokens', 'ASCII fast-path', 'PositionEncodingKind'],
          notes: (
            <p>
              Production servers like <code>rust-analyzer</code> maintain a <code>LineIndex</code> per file that marks
              pure-ASCII lines with a boolean flag: on ASCII lines, byte column equals UTF-16 column in <code>O(1)</code>;
              only lines containing multi-byte UTF-8 characters build a sparse offset lookup table.
            </p>
          ),
        },
        {
          id: 'check-lsp-utf16',
          title: 'Retrieval Check: LSP Sync & Position Encoding',
          subtitle: 'Diagnose why a rename refactor corrupted a TypeScript line containing an inline emoji comment.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A custom Rust-based LSP server connects to VS Code (which supports only utf-16 by default) and indexes buffers using Rust string byte offsets. On line 42: `/* ✅ */ const userId = getUser();`, the server sends a TextEdit replacing `userId` at character range [10, 16) (using UTF-8 byte offsets where `✅` U+2705 is 3 UTF-8 bytes)."
              prompt="What happens in VS Code, and what is the root fix?"
              options={[
                {
                  id: 'a',
                  label: 'VS Code corrupts the edit by +2 columns (eating into ` =`) because `✅` (U+2705) is 3 UTF-8 bytes vs 1 UTF-16 code unit; fix by translating server UTF-8 byte offsets via a LineIndex into UTF-16 code units (or negotiating utf-8 if the client supports LSP 3.17)',
                  detail: 'BMP character U+2705: 3 UTF-8 bytes vs 1 UTF-16 code unit',
                },
                {
                  id: 'b',
                  label: 'VS Code ignores the edit because JSON-RPC Content-Length counts UTF-16 code units instead of UTF-8 bytes',
                  detail: 'Content-Length mismatch',
                },
                {
                  id: 'c',
                  label: 'No corruption occurs because U+2705 is inside the Basic Multilingual Plane (BMP), so UTF-8 and UTF-16 have identical widths',
                  detail: 'BMP characters are always 1 byte in UTF-8',
                },
                {
                  id: 'd',
                  label: 'Switching from TextDocumentSyncKind.Incremental (2) to Full (1) automatically fixes character column encoding',
                  detail: 'Full sync bypasses Position encoding',
                },
              ]}
              correctId="a"
              explanation="U+2705 (✅) is in the BMP (<= U+FFFF), so it takes 1 UTF-16 code unit in VS Code, but 3 bytes in UTF-8! A Rust server reporting UTF-8 byte offsets sends column 10 instead of 8—shifting the replacement range 2 characters right and corrupting ` =`. Note that Content-Length in LSP framing always counts raw UTF-8 bytes of the JSON payload, which is unrelated to Position.character encoding inside the JSON."
            />
          ),
          terms: ['U+2705', 'UTF-8 vs UTF-16', 'LineIndex', 'TextEdit'],
          notes: (
            <p>
              Notice the double trap: non-ASCII BMP characters (like <code>✅</code> or accented letters) differ by 1–2
              columns between UTF-8 and UTF-16, while non-BMP characters (like <code>🚀</code>) differ between{' '}
              <em>all three</em> representations (4 UTF-8 bytes, 2 UTF-16 code units, 1 Unicode scalar).
            </p>
          ),
        },
      ],
    },
  ],
};
