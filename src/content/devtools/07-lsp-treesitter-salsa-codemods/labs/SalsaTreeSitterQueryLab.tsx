import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Code2, Cpu, GitBranch, RotateCcw, Search, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'incremental' | 'utf16' | 'codemod';

interface EditScenario {
  id: string;
  label: string;
  description: string;
  codeBefore: string;
  codeAfter: string;
  editRange: string;
  treeSitterReusedPct: number;
  treeSitterTimeUs: number;
  batchParseTimeMs: number;
  glrRecovery: string;
  salsaNodes: Array<{
    name: string;
    durability: 'LOW' | 'HIGH';
    verifiedAt: number;
    changedAt: number;
    status: 'reused' | 'early-cutoff' | 'recomputed' | 'error-recovered';
    note: string;
  }>;
}

const EDIT_SCENARIOS: EditScenario[] = [
  {
    id: 'whitespace',
    label: '1. Comment / Whitespace Edit',
    description: 'Insert a doc comment inside fn compute_tax() without changing any AST tokens.',
    codeBefore: 'fn compute_tax(cents: u64) -> u64 {\n  cents * 8 / 100\n}',
    codeAfter: 'fn compute_tax(cents: u64) -> u64 {\n  // round down integer cents\n  cents * 8 / 100\n}',
    editRange: 'line 1 col 2 -> +29 bytes',
    treeSitterReusedPct: 96,
    treeSitterTimeUs: 110,
    batchParseTimeMs: 42,
    glrRecovery: 'No syntax error; only token trivia + parent block span shifted.',
    salsaNodes: [
      {
        name: 'file_text(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Input text updated to Rev 42',
      },
      {
        name: 'parse_cst(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Tree-sitter reused 96% of Green CST nodes',
      },
      {
        name: 'item_tree(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 19,
        status: 'early-cutoff',
        note: 'Early cutoff! Signature hash unchanged -> changed_at stays 19',
      },
      {
        name: 'body_hir(compute_tax)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 19,
        status: 'early-cutoff',
        note: 'Trivia stripped -> HIR identical -> changed_at stays 19',
      },
      {
        name: 'crate_typeck(caller.rs)',
        durability: 'HIGH',
        verifiedAt: 42,
        changedAt: 12,
        status: 'reused',
        note: 'Skipped! Dep item_tree changed_at (19) <= verified_at (41)',
      },
    ],
  },
  {
    id: 'body-edit',
    label: '2. Function Body Edit',
    description: 'Change tax rate 8 -> 9 inside fn compute_tax() body; signature (u64) -> u64 stays identical.',
    codeBefore: 'fn compute_tax(cents: u64) -> u64 {\n  cents * 8 / 100\n}',
    codeAfter: 'fn compute_tax(cents: u64) -> u64 {\n  cents * 9 / 100\n}',
    editRange: 'line 1 col 10 -> 1 byte replaced',
    treeSitterReusedPct: 91,
    treeSitterTimeUs: 165,
    batchParseTimeMs: 44,
    glrRecovery: 'Only integer_literal("9") + binary_expression parent re-allocated.',
    salsaNodes: [
      {
        name: 'file_text(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Input text updated to Rev 42',
      },
      {
        name: 'parse_cst(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Rowan Green tree shares sibling fn & struct subtrees',
      },
      {
        name: 'item_tree(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 19,
        status: 'early-cutoff',
        note: 'Early cutoff! Signature (cents: u64) -> u64 unchanged -> changed_at=19',
      },
      {
        name: 'body_hir(compute_tax)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Local body re-lowered & typechecked in 0.8 ms',
      },
      {
        name: 'crate_typeck(caller.rs)',
        durability: 'HIGH',
        verifiedAt: 42,
        changedAt: 12,
        status: 'reused',
        note: 'Early cutoff saved 480 callers from re-typechecking!',
      },
    ],
  },
  {
    id: 'sig-edit',
    label: '3. Signature Return-Type Edit',
    description: 'Change return type u64 -> i64 on fn compute_tax(); breaks early cutoff for callers.',
    codeBefore: 'fn compute_tax(cents: u64) -> u64 {\n  cents * 8 / 100\n}',
    codeAfter: 'fn compute_tax(cents: u64) -> i64 {\n  (cents * 8 / 100) as i64\n}',
    editRange: 'line 0 col 30 -> return type changed',
    treeSitterReusedPct: 78,
    treeSitterTimeUs: 240,
    batchParseTimeMs: 44,
    glrRecovery: 'Signature subtree & body block re-parsed; other files untouched.',
    salsaNodes: [
      {
        name: 'file_text(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Input text updated to Rev 42',
      },
      {
        name: 'parse_cst(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'New CST signature node created',
      },
      {
        name: 'item_tree(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Signature hash changed! changed_at advances to 42',
      },
      {
        name: 'body_hir(compute_tax)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Re-typechecked against new i64 return type',
      },
      {
        name: 'crate_typeck(caller.rs)',
        durability: 'HIGH',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Only callers referencing compute_tax() are invalidated & re-checked',
      },
    ],
  },
  {
    id: 'syntax-error',
    label: '4. Mid-Typing Incomplete Syntax',
    description: 'Engineer types "let total = cart." mid-autocomplete without a semicolon or closing brace.',
    codeBefore: 'fn checkout(cart: &Cart) -> u64 {\n  cart.sum()\n}',
    codeAfter: 'fn checkout(cart: &Cart) -> u64 {\n  let total = cart.\n}',
    editRange: 'line 1 col 19 -> incomplete member access',
    treeSitterReusedPct: 84,
    treeSitterTimeUs: 310,
    batchParseTimeMs: 41,
    glrRecovery: 'GLR parser injects MISSING identifier + MISSING ";" inside ERROR node so autocomplete still knows cart: &Cart!',
    salsaNodes: [
      {
        name: 'file_text(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'recomputed',
        note: 'Incomplete buffer text at Rev 42',
      },
      {
        name: 'parse_cst(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'error-recovered',
        note: 'GLR produces valid CST with localized ERROR/MISSING node',
      },
      {
        name: 'item_tree(lib.rs)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 19,
        status: 'early-cutoff',
        note: 'Outer fn signature intact -> sibling symbols preserved!',
      },
      {
        name: 'body_hir(checkout)',
        durability: 'LOW',
        verifiedAt: 42,
        changedAt: 42,
        status: 'error-recovered',
        note: 'FieldExpr(cart, <missing>) preserves type &Cart for dot-completion',
      },
      {
        name: 'crate_typeck(caller.rs)',
        durability: 'HIGH',
        verifiedAt: 42,
        changedAt: 12,
        status: 'reused',
        note: 'Rest of workspace unaffected by incomplete typing!',
      },
    ],
  },
];

const UTF16_SAMPLES = [
  {
    id: 'ascii',
    label: 'ASCII only',
    line: 'let price = 42; // ok',
    targetToken: 'price',
  },
  {
    id: 'emoji',
    label: 'Leading Emoji (Non-BMP)',
    line: 'let 🚀 = 1; let price = 42;',
    targetToken: 'price',
  },
  {
    id: 'cjk-emoji',
    label: '2 Emojis + CJK',
    line: '/* 🧪🔥 日本 */ return price;',
    targetToken: 'price',
  },
];

const CODEMOD_SAMPLES = [
  {
    id: 'regex',
    name: 'Naive Regex: s/log\\((.*?)\\)/logger.info($1)/',
    line: 'log(user.id, format("id={}", get_id(a, b)));',
    result: 'logger.info(user.id, format("id={}", get_id(a, b)));',
    nestedCase: 'log(foo(1)) + log(bar(2))',
    nestedResult: 'logger.info(foo(1)) + log(bar(2))   // GREEDY OR LAZY MISMATCH!',
    status: 'danger' as const,
    summary: 'Regex cannot balance nested parentheses: lazy .*? stops at the first ")" inside foo(1), while greedy .* swallows across both calls!',
  },
  {
    id: 'comby',
    name: 'Comby Structural Match: log(:[args]) -> logger.info(:[args])',
    line: 'log(foo(1)) + log(bar(2))',
    result: 'logger.info(foo(1)) + logger.info(bar(2))',
    nestedCase: '/* log(ignored) */ log(foo(1))',
    nestedResult: '/* log(ignored) */ logger.info(foo(1))   // Skips comments & strings!',
    status: 'ok' as const,
    summary: 'Comby tracks balanced delimiters (), [], {} and language string/comment syntax without requiring a full compiler.',
  },
  {
    id: 'ast-grep',
    name: 'ast-grep (Tree-sitter): log($$$ARGS) inside FunctionDeclaration',
    line: 'log(foo(1)) + log(bar(2))',
    result: 'logger.info(foo(1)) + logger.info(bar(2))',
    nestedCase: 'const s = "log(x)"; log(foo(1))',
    nestedResult: 'const s = "log(x)"; logger.info(foo(1))  // Full CST + relational filter!',
    status: 'ok' as const,
    summary: 'ast-grep matches against the Tree-sitter CST with metavariables ($$$ARGS) and relational rules (inside/not-inside), preserving formatting.',
  },
];

function computeOffsets(line: string, token: string) {
  const codeUnitIdx = line.indexOf(token);
  const prefix = line.slice(0, Math.max(0, codeUnitIdx));
  const utf8Bytes = new TextEncoder().encode(prefix).length;
  const codePoints = Array.from(prefix).length;
  const utf16Units = prefix.length;
  const buggyEnd = utf8Bytes + token.length;
  return { utf8Bytes, codePoints, utf16Units, buggyEnd, prefix };
}

export function SalsaTreeSitterQueryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('incremental');
  const [scenarioIdx, setScenarioIdx] = useState(1);
  const [utfSampleIdx, setUtfSampleIdx] = useState(1);
  const [encodingMode, setEncodingMode] = useState<'utf-16' | 'utf-8'>('utf-16');
  const [codemodIdx, setCodemodIdx] = useState(0);
  const [revisionTick, setRevisionTick] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = EDIT_SCENARIOS[scenarioIdx] ?? EDIT_SCENARIOS[0];
  const utfSample = UTF16_SAMPLES[utfSampleIdx] ?? UTF16_SAMPLES[0];
  const offsets = computeOffsets(utfSample.line, utfSample.targetToken);
  const codemod = CODEMOD_SAMPLES[codemodIdx] ?? CODEMOD_SAMPLES[0];

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lab-animate="card"]',
        { opacity: 0.72, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [mode, scenarioIdx, utfSampleIdx, encodingMode, codemodIdx, revisionTick, reducedMotion]);

  return (
    <CustomLab
      title="Interactive Lab: Tree-sitter Incremental CST, Salsa Early-Cutoff & UTF-16/AST Traps"
      badge="Ch 7 Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'incremental' ? 'primary' : ''}`}
            onClick={() => setMode('incremental')}
          >
            <GitBranch size={13} /> Tree-sitter + Salsa
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'utf16' ? 'primary' : ''}`}
            onClick={() => setMode('utf16')}
          >
            <Code2 size={13} /> UTF-16 Offset Trap
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'codemod' ? 'primary' : ''}`}
            onClick={() => setMode('codemod')}
          >
            <Search size={13} /> AST Codemod vs Regex
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setScenarioIdx(1);
              setUtfSampleIdx(1);
              setEncodingMode('utf-16');
              setCodemodIdx(0);
              setRevisionTick((t) => t + 1);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {mode === 'incremental' && (
          <>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {EDIT_SCENARIOS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`step-pill ${idx === scenarioIdx ? 'active' : ''}`}
                  onClick={() => {
                    setScenarioIdx(idx);
                    setRevisionTick((t) => t + 1);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }} data-lab-animate="card">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Incremental Buffer Diff ({scenario.editRange})
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {scenario.description}
                </p>
                <div style={{ display: 'grid', gap: '0.45rem' }}>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      fontSize: '0.74rem',
                      borderRadius: 6,
                      background: 'var(--bg-code)',
                      border: '1px solid var(--border)',
                      overflowX: 'auto',
                    }}
                  >
                    {`// Before (Rev 41)\n${scenario.codeBefore}`}
                  </pre>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      fontSize: '0.74rem',
                      borderRadius: 6,
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                      overflowX: 'auto',
                    }}
                  >
                    {`// After (Rev 42)\n${scenario.codeAfter}`}
                  </pre>
                </div>
                <div
                  style={{
                    marginTop: '0.6rem',
                    padding: '0.5rem 0.65rem',
                    borderRadius: 6,
                    background: 'var(--bg-subtle)',
                    fontSize: '0.76rem',
                    display: 'grid',
                    gap: '0.25rem',
                  }}
                >
                  <div>
                    <strong>Tree-sitter CST Reuse:</strong>{' '}
                    <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      {scenario.treeSitterReusedPct}% subtrees shared
                    </span>{' '}
                    ({scenario.treeSitterTimeUs} us vs {scenario.batchParseTimeMs} ms full batch parse)
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    <strong>GLR / Rowan Status:</strong> {scenario.glrRecovery}
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }} data-lab-animate="card">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Salsa Demand-Driven Query DAG (Revision 41 → 42)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                  {scenario.salsaNodes.map((node) => {
                    const color =
                      node.status === 'early-cutoff'
                        ? 'var(--ok)'
                        : node.status === 'reused'
                        ? 'var(--teal)'
                        : node.status === 'error-recovered'
                        ? 'var(--warn)'
                        : 'var(--accent)';
                    const bg =
                      node.status === 'early-cutoff'
                        ? 'var(--ok-soft)'
                        : node.status === 'reused'
                        ? 'var(--teal-soft)'
                        : node.status === 'error-recovered'
                        ? 'var(--warn-soft)'
                        : 'var(--accent-soft)';
                    return (
                      <div
                        key={node.name}
                        style={{
                          padding: '0.45rem 0.6rem',
                          borderRadius: 6,
                          background: bg,
                          border: `1px solid ${color}`,
                          fontSize: '0.75rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span className="mono" style={{ fontWeight: 700, color }}>
                            {node.name}
                          </span>
                          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            {node.durability} | ver={node.verifiedAt} chg={node.changedAt}
                          </span>
                        </div>
                        <div style={{ marginTop: '0.18rem', color: 'var(--text-secondary)' }}>{node.note}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {mode === 'utf16' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {UTF16_SAMPLES.map((sample, idx) => (
                <button
                  key={sample.id}
                  type="button"
                  className={`step-pill ${idx === utfSampleIdx ? 'active' : ''}`}
                  onClick={() => setUtfSampleIdx(idx)}
                >
                  {sample.label}
                </button>
              ))}
              <button
                type="button"
                className={`step-btn ${encodingMode === 'utf-16' ? 'primary' : ''}`}
                onClick={() => setEncodingMode('utf-16')}
              >
                LSP Default: utf-16
              </button>
              <button
                type="button"
                className={`step-btn ${encodingMode === 'utf-8' ? 'primary' : ''}`}
                onClick={() => setEncodingMode('utf-8')}
              >
                LSP 3.17 Negotiated: utf-8
              </button>
            </div>

            <div className="panel-box" data-lab-animate="card">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Character Column Skew Simulator (Target token: <code>{utfSample.targetToken}</code>)
              </div>
              <pre
                className="mono"
                style={{
                  margin: '0.25rem 0 0.6rem',
                  padding: '0.6rem',
                  borderRadius: 6,
                  background: 'var(--bg-code)',
                  fontSize: '0.84rem',
                  overflowX: 'auto',
                }}
              >
                {utfSample.line}
              </pre>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.55rem',
                  fontSize: '0.78rem',
                }}
              >
                <div style={{ padding: '0.55rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>UTF-8 Byte Offset (Rust/Tree-sitter)</div>
                  <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent)' }}>
                    col = {offsets.utf8Bytes}
                  </div>
                </div>
                <div style={{ padding: '0.55rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>UTF-16 Code Units (LSP Default)</div>
                  <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--purple)' }}>
                    col = {offsets.utf16Units}
                  </div>
                </div>
                <div style={{ padding: '0.55rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Unicode Scalar Code Points (UTF-32)</div>
                  <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--teal)' }}>
                    col = {offsets.codePoints}
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: '0.65rem',
                  padding: '0.6rem 0.75rem',
                  borderRadius: 6,
                  background:
                    encodingMode === 'utf-16' && offsets.utf8Bytes !== offsets.utf16Units
                      ? 'var(--danger-soft)'
                      : 'var(--ok-soft)',
                  border:
                    encodingMode === 'utf-16' && offsets.utf8Bytes !== offsets.utf16Units
                      ? '1px solid var(--danger-border)'
                      : '1px solid var(--ok-border)',
                  fontSize: '0.79rem',
                }}
              >
                {encodingMode === 'utf-16' && offsets.utf8Bytes !== offsets.utf16Units ? (
                  <span>
                    <strong>Diagnostic / TextEdit Drift!</strong> Server computes byte col{' '}
                    <code>{offsets.utf8Bytes}</code> internally, forgets to convert to UTF-16 code units (
                    <code>{offsets.utf16Units}</code>), and sends <code>character: {offsets.utf8Bytes}</code>. Editor
                    highlights <code>&quot;{utfSample.line.slice(offsets.utf16Units - 1, offsets.utf16Units + 4)}&quot;</code>{' '}
                    off by <strong>+{offsets.utf8Bytes - offsets.utf16Units}</strong> columns—corrupting Quick Fix edits!
                  </span>
                ) : (
                  <span>
                    <Sparkles size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
                    <strong>Exact Alignment:</strong>{' '}
                    {encodingMode === 'utf-8'
                      ? `Client and server agreed on positionEncoding: "utf-8" during initialize; both index byte offset ${offsets.utf8Bytes} with zero O(n) line-scanning conversion.`
                      : `ASCII characters are 1 byte = 1 UTF-16 unit = 1 code point (col ${offsets.utf16Units}).`}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {mode === 'codemod' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {CODEMOD_SAMPLES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${idx === codemodIdx ? 'active' : ''}`}
                  onClick={() => setCodemodIdx(idx)}
                >
                  {c.id.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="panel-box" data-lab-animate="card">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                <Cpu size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                {codemod.name}
              </div>
              <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.78rem' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: 3 }}>Edge-case Input (nested parens / comment / string):</div>
                  <pre className="mono" style={{ margin: 0, padding: '0.5rem', borderRadius: 6, background: 'var(--bg-code)' }}>
                    {codemod.nestedCase}
                  </pre>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: 3 }}>Rewrite Output:</div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      borderRadius: 6,
                      background: codemod.status === 'danger' ? 'var(--danger-soft)' : 'var(--ok-soft)',
                      border: `1px solid ${codemod.status === 'danger' ? 'var(--danger-border)' : 'var(--ok-border)'}`,
                    }}
                  >
                    {codemod.nestedResult}
                  </pre>
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>{codemod.summary}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
