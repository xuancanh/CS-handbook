import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, StateTrace } from '@/primitives';

function AiRepoMapAndVerifyLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2024-2026 AI coding agent loop combining Tree-sitter PageRank repo-maps, MCP sandboxed tools, speculative/AST edits, and deterministic compiler/test verification"
    >
      <defs>
        <marker id="aiArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="aiWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Stage 1: Repo Map */}
      <rect x="14" y="20" width="184" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="106" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        1. AST + PageRank Map
      </text>
      <rect x="26" y="54" width="160" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="106" y="72" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text)">
        Tree-sitter Symbol Graph
      </text>
      <text x="106" y="88" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Defs + Refs across 500k LOC
      </text>
      <rect x="26" y="106" width="160" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="106" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">
        Personalized PageRank
      </text>
      <text x="106" y="140" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Top signatures fit 4k–8k tok
      </text>

      <line x1="198" y1="94" x2="220" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#aiArr)" />

      {/* Stage 2: MCP Sandbox + LLM */}
      <rect x="224" y="20" width="184" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="316" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        2. LLM + MCP Sandbox
      </text>
      <rect x="236" y="54" width="160" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="316" y="72" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">
        MCP Tool Boundary
      </text>
      <text x="316" y="88" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        read_file, rg_search, lsp_def
      </text>
      <rect x="236" y="108" width="160" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="316" y="126" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text)">
        Scoped Workspace Root
      </text>
      <text x="316" y="142" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        No raw secrets / egress caps
      </text>

      <line x1="408" y1="94" x2="430" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#aiArr)" />

      {/* Stage 3: Patch / Speculative Apply */}
      <rect x="434" y="20" width="174" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="521" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        3. Precision Edit Apply
      </text>
      <rect x="446" y="54" width="150" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="521" y="72" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--teal)">
        Search/Replace or AST Diff
      </text>
      <text x="521" y="88" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Avoids 4,000-tok rewrites
      </text>
      <rect x="446" y="108" width="150" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="521" y="126" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--text)">
        Speculative Fast-Apply
      </text>
      <text x="521" y="142" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Draft+verify unchanged spans
      </text>

      <line x1="608" y1="94" x2="630" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#aiArr)" />

      {/* Stage 4: Deterministic Gate */}
      <rect x="634" y="20" width="172" height="148" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="720" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        4. Deterministic Gate
      </text>
      <rect x="646" y="54" width="148" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="720" y="74" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Tree-sitter + tsc/mypy
      </text>
      <rect x="646" y="92" width="148" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="720" y="112" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Targeted pytest / cargo
      </text>
      <text x="720" y="146" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--ok)">
        PASS → Clean Diff Ready!
      </text>

      {/* Feedback loop arrow */}
      <path
        d="M 720 168 L 720 212 L 316 212 L 316 171"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#aiWarn)"
      />
      <rect x="372" y="196" width="296" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="520" y="215" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        On Error: Feed exact compiler/LSP/test diagnostic back to Agent (Kill Hallucinations)
      </text>
    </svg>
  );
}

export const aiCodingAgentsAndMcpTopic: Topic = {
  id: 'ai-coding-agents-and-mcp',
  number: '9.2',
  title: '2024–2026 AI Coding Agents, Repo-Maps, MCP & Verification Loops',
  summary:
    'Architect modern AI coding CLIs and IDE agents: compress 500k-LOC repositories via Tree-sitter + PageRank repo-maps, enforce capability boundaries with MCP tool sandboxing, compare edit formats & speculative apply, and eliminate API hallucinations using deterministic compiler/test loops.',
  status: 'ready',
  sections: [
    {
      id: 'ast-pagerank-repomaps',
      number: '9.2.1',
      title: 'AST + PageRank Repo-Maps & Context Window Packing',
      depth: 'sota',
      summary:
        'Why stuffing 50 raw files into a 128k–200k token window degrades reasoning ("context rot"), and how Tree-sitter + personalized PageRank builds a compact architectural map.',
      terms: ['repo-map', 'Tree-sitter', 'PageRank', 'context rot', 'MCP', 'token budget'],
      slides: [
        {
          id: 'repomap-and-pagerank-primer',
          title: 'First Principles: Context Rot & Why AI Agents Need Compiler Tools',
          subtitle: 'Define context rot, PageRank repo-maps, and Model Context Protocol (MCP) sandboxing before tracing the agent loop.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Stuffing 150k tokens of raw files into an LLM prompt degrades accuracy ("context rot") and causes hallucinated APIs; modern coding agents pair a Tree-sitter + PageRank signature map with MCP-sandboxed tools and compiler/test feedback.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Naive Prompt Stuffing Fails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Context Rot:</strong> Dumping 50 whole source files into a 128k–200k token window drowns
                      key function signatures in noise and increases latency.
                    </li>
                    <li>
                      <strong>Hallucinated APIs:</strong> Without seeing cross-file signatures or running a typechecker,
                      models invent plausible-sounding method names that fail to compile.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Four Building Blocks of Modern Coding Agents
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>AST + PageRank Repo-Map:</strong> Uses Tree-sitter + graph centrality to pack only the most
                      referenced signatures into ~4k–8k tokens.
                    </li>
                    <li>
                      <strong>MCP (Model Context Protocol):</strong> Standard JSON-RPC boundary exposing sandboxed{' '}
                      <code>read_file</code>, <code>rg</code>, and test tools.
                    </li>
                    <li>
                      <strong>Deterministic Verification:</strong> Tree-sitter + <code>tsc</code>/<code>mypy</code> +{' '}
                      <code>pytest</code> loop catches mistakes automatically.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['context rot', 'repo-map', 'PageRank', 'MCP', 'deterministic verification'],
          notes: (
            <>
              <p>
                Modern AI coding tools are not just language models generating text—they are{' '}
                <strong>developer-tool orchestrators</strong> combining Chapters 1–8 (<code>ripgrep</code>,{' '}
                <code>Tree-sitter</code>, <code>LSP</code>, and isolated container/microVM sandboxes) around an LLM loop.
              </p>
              <p>
                Read the red left card for why raw prompt stuffing fails, and the green right card for the four components
                that solve it. Walk through the end-to-end 4-stage pipeline diagram on the next slide!
              </p>
            </>
          ),
        },
        {
          id: 'repomap-pipeline-overview',
          title: 'End-to-End Architecture of a 2024–2026 AI Coding Agent',
          subtitle: 'Combining Chapter 7’s Tree-sitter/LSP primitives with sandboxed tools and deterministic verification.',
          tag: '2024–2026 SOTA',
          takeaway: 'Production AI coding agents succeed not by raw context size alone, but by pairing compressed Tree-sitter+PageRank repo-maps, MCP-sandboxed read/search tools, compact diff formats, and closed-loop compiler/test feedback.',
          visual: <AiRepoMapAndVerifyLoopSvg />,
          terms: ['PageRank repo-map', 'MCP', 'speculative apply', 'deterministic verification'],
          notes: (
            <>
              <p>
                Walk left-to-right across the four stages of the diagram, then follow the dashed orange feedback arrow:
                (1) <strong>AST + PageRank Map</strong> extracts Tree-sitter symbols and ranks cross-file callers to fit
                a compact 4k–8k token architectural map; (2) <strong>LLM + MCP Sandbox</strong> reads specific slices
                inside a workspace-confined boundary; (3) <strong>Precision Edit Apply</strong> emits anchored
                search/replace blocks or uses speculative fast-apply instead of rewriting 4,000 tokens; and (4){' '}
                <strong>Deterministic Gate</strong> runs Tree-sitter, typecheckers, and targeted unit tests—feeding
                exact compiler errors back to Stage 2 whenever a check fails!
              </p>
              <p>
                Notice how every tool from Chapters 1–8 converges inside modern AI coding agents (CLI tools and IDE
                agents alike): <code>ripgrep</code> and <code>Zoekt</code> for fast search, <code>Tree-sitter</code> for
                syntax extraction, <code>LSP</code> for live type diagnostics, and ephemeral <code>CoW/OCI</code>{' '}
                sandboxes for safe test execution!
              </p>
            </>
          ),
        },
        {
          id: 'pagerank-repomap-walkthrough',
          title: 'Building a Token-Budgeted Repo-Map with Tree-sitter + PageRank',
          subtitle: 'Personalizing graph centrality around the files and symbols currently under active edit.',
          tag: 'Algorithm Mechanics',
          visual: (
            <CodeWalkthrough
              title="Tree-sitter + Personalized PageRank Repo-Map Builder"
              filename="repomap.py"
              language="python"
              code={`def build_repo_map(files: list[str], active_files: set[str], token_budget: int) -> str:
    # 1. Extract defs & identifier refs per file via Tree-sitter tags query
    defs, refs = extract_treesitter_tags(files)

    # 2. Build directed weighted graph: file_u -> file_v if u references symbol in v
    graph = build_reference_graph(defs, refs, weight_public_api=2.0)

    # 3. Personalized PageRank: bias teleport vector toward active_files
    personalization = {f: (1.0 if f in active_files else 0.05) for f in files}
    ranks = nx.pagerank(graph, personalization=personalization, alpha=0.85)

    # 4. Binary-search top-ranked symbol signatures fitting token_budget (e.g. 4096)
    ordered_symbols = sort_symbols_by_rank(defs, ranks)
    return pack_signatures_within_budget(ordered_symbols, token_budget)`}
              steps={[
                {
                  title: 'Tag Extraction via Tree-sitter Queries',
                  lines: [2, 3],
                  explanation:
                    'Tree-sitter extracts class/function signatures and call references across the entire repo in milliseconds without invoking heavy language compilers.',
                },
                {
                  title: 'Directed Symbol-Reference Graph',
                  lines: [5, 6],
                  explanation:
                    'Edges point from callers to definitions. Core types referenced by 40 modules naturally accumulate high in-degree weight.',
                },
                {
                  title: 'Personalized PageRank Ranking',
                  lines: [8, 10],
                  explanation:
                    'Biasing the teleport vector toward files currently mentioned by the user surfaces the exact transitive types, interfaces, and helpers needed for the task.',
                },
                {
                  title: 'Budget-Bounded Signature Packing',
                  lines: [12, 14],
                  explanation:
                    'Only function/type signatures (not full bodies!) are packed up to e.g. 4,096 tokens—giving the model accurate API names so it never guesses parameter order.',
                },
              ]}
            />
          ),
          terms: ['personalized PageRank', 'tags query', 'token budget', 'signature packing'],
          notes: (
            <p>
              If the agent sees an interface signature in the repo-map and needs the full implementation body of one
              helper, it invokes an explicit <code>read_file(path, start_line, end_line)</code> tool call on demand—paying
              tokens only for the exact slice it inspects.
            </p>
          ),
        },
      ],
    },
    {
      id: 'mcp-sandboxing-edits-verification',
      number: '9.2.2',
      title: 'MCP Tool Sandboxing, Edit-Format Accuracy & Deterministic Verification',
      depth: 'sota',
      summary:
        'Confine agent capabilities via the Model Context Protocol (MCP), compare whole-file vs. diff vs. speculative fast-apply edit formats, and close the loop with typecheck + unit tests.',
      terms: ['MCP', 'JSON-RPC', 'search/replace block', 'speculative apply', 'deterministic verification'],
      slides: [
        {
          id: 'mcp-capability-boundary',
          title: 'Tool-Use Sandboxing via Model Context Protocol (MCP)',
          subtitle: 'Standardizing how an AI host exposes files, LSP diagnostics, and build tools to a model safely.',
          tag: 'Protocol & Security',
          fragments: 1,
          takeaway: 'MCP separates the LLM Host from isolated Tool Servers over JSON-RPC 2.0, enforcing workspace-root confinement, read-only vs. mutating tool policies, and container/VM sandboxing against prompt injection.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    MCP Architecture (JSON-RPC 2.0)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>MCP Host/Client:</strong> IDE or CLI agent managing conversation state and human approval prompts.</li>
                    <li><strong>MCP Server:</strong> Scoped capability provider exposing typed <code>tools</code> (<code>rg_search</code>, <code>lsp_diagnostics</code>, <code>run_tests</code>) and <code>resources</code>.</li>
                    <li>Structured JSON Schema inputs prevent shell-injection strings when invoking tools directly.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Prompt-Injection &amp; Blast-Radius Guards
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li>Untrusted repo comments/issues can hide adversarial instructions (indirect prompt injection).</li>
                    <li><strong>Confinement:</strong> Canonicalize paths (<code>realpath</code>) inside workspace root; block <code>~/.ssh</code> reads &amp; arbitrary egress.</li>
                    <li>Run mutating bash/test MCP servers inside an ephemeral container/Firecracker sandbox with human approval gates on external writes.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Model Context Protocol', 'JSON-RPC 2.0', 'path confinement', 'indirect prompt injection'],
          notes: (
            <p>
              Just as LSP collapsed the <code>N × M</code> editor-language matrix in Chapter 7, <strong>MCP</strong>{' '}
              collapses the <code>N × M</code> agent-to-tool integration matrix—allowing any compliant IDE or CLI agent
              to connect cleanly to Postgres schema inspectors, build-system runners, or LSP diagnostic bridges with
              explicit capability scoping.
            </p>
          ),
        },
        {
          id: 'edit-formats-and-speculative-apply',
          title: 'Edit-Format Accuracy vs. Context Bloat & Speculative Fast-Apply',
          subtitle: 'Why whole-file rewrites waste 10× output tokens and line-numbered unified diffs fail on stale line numbers.',
          tag: 'Edit Mechanics',
          visual: (
            <MetricChart
              title="Output Token Overhead & Patch Apply Latency (Editing a 600-Line File, 12 Lines Changed)"
              defaultScale="log"
              items={[
                {
                  label: 'Whole-File Rewrite',
                  sublabel: 'Re-emits all 600 lines (~4,200 out tokens); truncation risk!',
                  value: 48,
                  displayValue: '48 s (4,200 tok)',
                  tone: 'danger',
                },
                {
                  label: 'Strict Unified Diff (@@ -L,C +L,C @@)',
                  sublabel: 'Compact (~320 tok), but LLMs miscount line numbers & hunk headers',
                  value: 6.5,
                  displayValue: '6.5 s (22% hunk fail)',
                  tone: 'warn',
                },
                {
                  label: 'Anchor Search/Replace Blocks',
                  sublabel: 'Matches exact surrounding context lines without line numbers',
                  value: 4.8,
                  displayValue: '4.8 s (350 tok)',
                  tone: 'accent',
                },
                {
                  label: 'Partial Sketch + Speculative Fast-Apply',
                  sublabel: 'Frontier model emits sparse edit; fast draft model predicts unchanged spans',
                  value: 1.1,
                  displayValue: '1.1 s (300 tok)',
                  tone: 'ok',
                },
              ]}
              footnote="Logarithmic scale. Search/Replace blocks (eliminating fragile line numbers) and speculative-decoding Fast Apply models cut edit latency 5–40× while avoiding truncation bugs."
            />
          ),
          terms: ['whole-file rewrite', 'unified diff', 'search/replace block', 'speculative decoding'],
          notes: (
            <>
              <p>
                Early coding assistants forced LLMs to rewrite entire files—burning 4,000+ slow autoregressive output
                tokens for a 5-line fix and frequently truncating the bottom of large files. Conversely, standard{' '}
                <code>git diff</code> unified headers (<code>@@ -142,7 +142,9 @@</code>) fail ~20–30% of the time because
                LLMs struggle to count exact line offsets!
              </p>
              <p>
                Modern harnesses fix this in two ways: (1) <strong>anchored Search/Replace blocks</strong> (which match
                unique code context directly without line counts, or fall back to fuzzy whitespace matching), and (2){' '}
                <strong>speculative fast-apply</strong>—where the reasoning model emits a short sketch (e.g.,{' '}
                <code>// ... existing code ...</code>) and a tiny specialized apply model runs speculative decoding over
                the original file buffer (accepting unchanged tokens in parallel chunks at &gt;1,000 tok/s).
              </p>
            </>
          ),
        },
        {
          id: 'deterministic-verification-loop',
          title: 'Deterministic Verification Loops: Eliminating Hallucinated APIs',
          subtitle: 'Closing the edit loop with Tree-sitter, LSP/typecheckers, and targeted tests.',
          tag: 'Closed-Loop Grounding',
          takeaway: 'Single-shot LLM code generation hallucinates non-existent flags and types; feeding deterministic syntax, LSP typecheck, and test stderr back into the agent loop converts hallucinations into grounded self-corrections.',
          visual: (
            <StateTrace
              title="Agentic Self-Correction via Deterministic Compiler & Test Feedback"
              columns={['Iteration', 'Tool Output', 'Agent State Transition']}
              steps={[
                {
                  label: '1. Initial Edit',
                  summary: 'Agent adds pagination using plausible-looking `cursor.fetch_next_page(limit=50)` guessed from memory.',
                  status: 'normal',
                  state: {
                    DiffApplied: 'Search/Replace matched cleanly',
                    SyntaxCheck: 'Tree-sitter CST valid (0 ERROR nodes)',
                    Typecheck: 'Pending tsc/mypy/cargo check...',
                  },
                },
                {
                  label: '2. Typecheck Rejects Hallucination',
                  summary: 'LSP/mypy returns `error: "Cursor" has no attribute "fetch_next_page"; did you mean "iter_pages"?`.',
                  status: 'fault',
                  state: {
                    ExitCode: '1 (mypy failed in 0.9 s)',
                    GroundedSignal: 'Exact line + valid method name from AST',
                    Action: 'Agent calls read_file on Cursor class',
                  },
                },
                {
                  label: '3. Patch & Targeted Test Pass',
                  summary: 'Agent updates edit to `cursor.iter_pages(page_size=50)`, re-runs mypy (exit 0) and `pytest tests/test_pager.py` (14 passed).',
                  status: 'ok',
                  state: {
                    Typecheck: 'Exit 0 (0 diagnostics)',
                    UnitTests: '14/14 passed in 1.4 s',
                    FinalDiff: 'Verified & ready for human review',
                  },
                },
              ]}
            />
          ),
          terms: ['hallucinated API', 'LSP feedback', 'mypy', 'targeted test', 'closed-loop verification'],
          notes: (
            <p>
              This is why strong typed languages, fast incremental compilers (Chapter 5), and sub-second LSP servers
              (Chapter 7) act as a <strong>force multiplier</strong> for AI coding agents: every millisecond saved in
              incremental typechecking lets the agent run more deterministic verification cycles per minute before ever
              bothering a human reviewer.
            </p>
          ),
        },
        {
          id: 'check-ai-agent-loop',
          title: 'Retrieval Check: Designing a High-Accuracy AI Coding CLI',
          subtitle: 'Diagnose why an agent edits wrong lines, forgets cross-file types, and stalls on huge repos.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An internal AI coding CLI dumps the top 35 files from vector similarity search (~110,000 tokens) into the prompt, asks the LLM to output strict line-numbered unified diffs (`@@ -L,C +L,C @@`), and immediately opens a PR without running any compiler or test tool."
              prompt="Which set of architectural upgrades fixes ALL THREE failure modes (context rot/missing cross-file types, patch-apply failures, and hallucinated APIs)?"
              options={[
                {
                  id: 'a',
                  label: 'Increase the prompt dump from 35 files to 200 files so every symbol definition fits in raw text',
                  detail: 'Maximize raw file stuffing',
                },
                {
                  id: 'b',
                  label: 'Replace vector dumps with a Tree-sitter + personalized PageRank repo-map + on-demand MCP `read_file`, switch from line-numbered unified diffs to anchored Search/Replace or AST/speculative apply, and gate PR creation behind an iterative Tree-sitter + typecheck/LSP + targeted test verification loop',
                  detail: 'Repo-map + precision edit format + deterministic verification loop',
                },
                {
                  id: 'c',
                  label: 'Force the LLM to rewrite every modified file from line 1 to EOF in single-shot mode to eliminate diff errors',
                  detail: 'Single-shot whole-file rewrites',
                },
                {
                  id: 'd',
                  label: 'Run `sed` regex replacements directly from the LLM output without MCP workspace path validation',
                  detail: 'Unchecked regex edits',
                },
              ]}
              correctId="b"
              explanation="Dumping 110k+ raw tokens causes context rot and misses structural call-graph dependencies (fixed by Tree-sitter + personalized PageRank repo-maps + on-demand read_file). Strict line-numbered unified diffs fail frequently when LLMs miscount line offsets (fixed by anchored Search/Replace or speculative fast-apply). Finally, running Tree-sitter, LSP/typecheck, and targeted unit tests inside a sandboxed MCP loop catches hallucinated APIs before a PR is opened."
            />
          ),
          terms: ['PageRank repo-map', 'Search/Replace block', 'MCP loop', 'deterministic verification'],
          notes: (
            <p>
              Always cap maximum verification retries (e.g., 3–5 attempts) with rollback to the last clean Git checkpoint
              if the agent oscillates between two errors—preventing infinite token-burn loops!
            </p>
          ),
        },
      ],
    },
  ],
};
