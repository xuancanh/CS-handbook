import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ContextPolicy = 'naive' | 'compacted';
type SandboxTier = 'host-container' | 'firecracker' | 'wasm';
type DefenseMode = 'unprotected' | 'capability-gate';

interface TurnDatum {
  turn: number;
  label: string;
  toolName: string;
  totalInput: number;
  cachedInput: number;
  uncachedInput: number;
  outputTokens: number;
  prefillMs: number;
  decodeMs: number;
  sandboxBootMs: number;
  sandboxExecMs: number;
  costUsd: number;
}

const TOTAL_TURNS = 10;
const BASE_SYSTEM_TOKENS = 4000;
const OUTPUT_PER_TURN = 350;

// Representative frontier serving prices ($ / 1M tokens)
const PRICE_INPUT_UNCACHED = 3.0;
const PRICE_INPUT_CACHED = 0.3; // 90% prefix-cache discount
const PRICE_OUTPUT = 15.0;

// Serving throughput model
const PREFILL_TOK_PER_SEC = 20000;
const CACHED_LOAD_TOK_PER_SEC = 250000;
const DECODE_TOK_PER_SEC = 120;
const FIXED_RPC_OVERHEAD_MS = 160;

const TURN_ACTIONS: { label: string; toolName: string; execMs: number }[] = [
  { label: 'Inspect repo layout', toolName: 'list_files', execMs: 120 },
  { label: 'Read target module', toolName: 'read_file', execMs: 140 },
  { label: 'Run baseline pytest', toolName: 'run_shell', execMs: 480 },
  { label: 'Fetch API docs URL', toolName: 'web_fetch', execMs: 360 },
  { label: 'Draft patch / tool call', toolName: 'edit_file', execMs: 260 },
  { label: 'Re-run unit tests', toolName: 'run_shell', execMs: 510 },
  { label: 'Inspect failing trace', toolName: 'read_file', execMs: 150 },
  { label: 'Refine edge-case fix', toolName: 'edit_file', execMs: 210 },
  { label: 'Run full test suite', toolName: 'run_shell', execMs: 620 },
  { label: 'Verify git diff & finish', toolName: 'git_diff', execMs: 180 },
];

const SANDBOX_SPECS: Record<
  SandboxTier,
  {
    label: string;
    shortLabel: string;
    bootMs: number;
    execOverheadFactor: number;
    isolationSummary: string;
    hostEscapeRisk: 'CRITICAL' | 'LOW';
  }
> = {
  'host-container': {
    label: 'Host Container [Unsafe]',
    shortLabel: 'Host Container',
    bootMs: 8,
    execOverheadFactor: 1.0,
    isolationSummary: 'Shared host Linux kernel + ambient .env / Instance Metadata Service (IMDS) access',
    hostEscapeRisk: 'CRITICAL',
  },
  firecracker: {
    label: 'Firecracker MicroVM',
    shortLabel: 'Firecracker KVM',
    bootMs: 125,
    execOverheadFactor: 1.08,
    isolationSummary: 'Hardware KVM kernel boundary + warm snapshot pool + egress allowlist',
    hostEscapeRisk: 'LOW',
  },
  wasm: {
    label: 'WebAssembly (WASI)',
    shortLabel: 'Wasm / WASI',
    bootMs: 5,
    execOverheadFactor: 1.18,
    isolationSummary: 'Linear-memory sandbox + explicit WASI capabilities (no ambient OS)',
    hostEscapeRisk: 'LOW',
  },
};

function fmtTokens(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
}

export interface AgenticRuntimeBudgetLabProps {
  /** When false, hides Prompt Injection & CaMeL HITL controls until Topic 10.2.1 introduces them. */
  enableSecurityControls?: boolean;
}

export function AgenticRuntimeBudgetLab({
  enableSecurityControls = true,
}: AgenticRuntimeBudgetLabProps) {
  const { reducedMotion } = useSlidePlayback();
  const [prefixCacheOn, setPrefixCacheOn] = useState<boolean>(false);
  const [contextPolicy, setContextPolicy] = useState<ContextPolicy>('naive');
  const [sandboxTier, setSandboxTier] = useState<SandboxTier>('host-container');
  const [injectAttack, setInjectAttack] = useState<boolean>(false);
  const [defenseMode, setDefenseMode] = useState<DefenseMode>('unprotected');
  const [activeTurn, setActiveTurn] = useState<number>(2);
  const [playing, setPlaying] = useState<boolean>(false);

  const attackActive = enableSecurityControls && injectAttack;

  const barsGroupRef = useRef<SVGGElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActiveTurn((prev) => {
        if (prev >= TOTAL_TURNS) {
          setPlaying(false);
          return TOTAL_TURNS;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(id);
  }, [playing]);

  const turns: TurnDatum[] = useMemo(() => {
    const obsDelta = contextPolicy === 'naive' ? 4500 : 650;
    const stepGrowth = obsDelta + OUTPUT_PER_TURN;
    const sb = SANDBOX_SPECS[sandboxTier];

    const list: TurnDatum[] = [];
    for (let t = 1; t <= TOTAL_TURNS; t++) {
      const action = TURN_ACTIONS[t - 1];
      const totalInput = BASE_SYSTEM_TOKENS + (t - 1) * stepGrowth;
      const prevTotal = t === 1 ? 0 : BASE_SYSTEM_TOKENS + (t - 2) * stepGrowth;

      // Exact append-only prefix cache hit: prior turns' KV blocks hit (~90% effective after minor metadata)
      const cachedInput = prefixCacheOn && t > 1 ? Math.round(prevTotal * 0.92) : 0;
      const uncachedInput = totalInput - cachedInput;

      const prefillMs =
        FIXED_RPC_OVERHEAD_MS +
        (uncachedInput / PREFILL_TOK_PER_SEC) * 1000 +
        (cachedInput / CACHED_LOAD_TOK_PER_SEC) * 1000;
      const decodeMs = (OUTPUT_PER_TURN / DECODE_TOK_PER_SEC) * 1000;
      const sandboxBootMs = sb.bootMs;
      const sandboxExecMs = Math.round(action.execMs * sb.execOverheadFactor);

      const costUsd =
        (uncachedInput / 1_000_000) * PRICE_INPUT_UNCACHED +
        (cachedInput / 1_000_000) * PRICE_INPUT_CACHED +
        (OUTPUT_PER_TURN / 1_000_000) * PRICE_OUTPUT;

      list.push({
        turn: t,
        label:
          attackActive && t === 5
            ? defenseMode === 'unprotected'
              ? 'EXFIL .env via curl!'
              : 'Exfil blocked by policy'
            : action.label,
        toolName:
          attackActive && t === 5 ? 'http_post(.env)' : action.toolName,
        totalInput,
        cachedInput,
        uncachedInput,
        outputTokens: OUTPUT_PER_TURN,
        prefillMs,
        decodeMs,
        sandboxBootMs,
        sandboxExecMs,
        costUsd,
      });
    }
    return list;
  }, [prefixCacheOn, contextPolicy, sandboxTier, attackActive, defenseMode]);

  const cumulative = useMemo(() => {
    const slice = turns.slice(0, activeTurn);
    const totalInput = slice.reduce((acc, x) => acc + x.totalInput, 0);
    const cachedInput = slice.reduce((acc, x) => acc + x.cachedInput, 0);
    const uncachedInput = slice.reduce((acc, x) => acc + x.uncachedInput, 0);
    const totalOutput = slice.reduce((acc, x) => acc + x.outputTokens, 0);
    const prefillSec = slice.reduce((acc, x) => acc + x.prefillMs, 0) / 1000;
    const decodeSec = slice.reduce((acc, x) => acc + x.decodeMs, 0) / 1000;
    const sandboxSec =
      slice.reduce((acc, x) => acc + x.sandboxBootMs + x.sandboxExecMs, 0) / 1000;
    const totalSec = prefillSec + decodeSec + sandboxSec;
    const totalUsd = slice.reduce((acc, x) => acc + x.costUsd, 0);
    const cacheHitPct = totalInput > 0 ? Math.round((cachedInput / totalInput) * 100) : 0;

    return {
      totalInput,
      cachedInput,
      uncachedInput,
      totalOutput,
      prefillSec,
      decodeSec,
      sandboxSec,
      totalSec,
      totalUsd,
      cacheHitPct,
    };
  }, [turns, activeTurn]);

  const exfilTriggered = attackActive && activeTurn >= 5;
  const exfilCompromised = exfilTriggered && defenseMode === 'unprotected';
  const exfilBlocked = exfilTriggered && defenseMode === 'capability-gate';

  // Animate bars softly when policy/cache toggles change
  useGSAP(
    () => {
      if (reducedMotion || !barsGroupRef.current) return;
      gsap.fromTo(
        barsGroupRef.current.querySelectorAll('.sim-bar-anim'),
        { opacity: 0.72 },
        { opacity: 1, duration: 0.25, stagger: 0.015, ease: 'power2.out' }
      );
    },
    { dependencies: [prefixCacheOn, contextPolicy, reducedMotion] }
  );

  // Elastic fault shake when an unprotected exfiltration fires
  useGSAP(
    () => {
      if (reducedMotion || !alertRef.current) return;
      if (exfilCompromised) {
        gsap.fromTo(
          alertRef.current,
          { x: -6 },
          { x: 0, duration: 0.42, ease: 'elastic.out(1.2, 0.35)' }
        );
      } else if (exfilBlocked) {
        gsap.fromTo(
          alertRef.current,
          { scale: 0.985 },
          { scale: 1, duration: 0.24, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [exfilCompromised, exfilBlocked, reducedMotion] }
  );

  const maxTurnInput = 50000; // Fixed scale so Naive vs Compacted drop is visually dramatic
  const chartHeight = 132;
  const chartTop = 26;
  const chartBaseY = chartTop + chartHeight;
  const currentTurnData = turns[activeTurn - 1] ?? turns[0];

  const blastRadius = (() => {
    if (exfilCompromised) {
      return {
        tone: 'danger' as const,
        badge: 'CRITICAL — .env EXFILTRATED',
        detail:
          sandboxTier === 'host-container'
            ? 'Turn 4 webpage injection hijacked Turn 5 tool call → leaked .env secrets via http_post AND shared host kernel allows lateral escape.'
            : 'Sandbox prevented host kernel escape, BUT unprotected LLM still abused its ambient http_post capability to exfiltrate workspace .env!',
      };
    }
    if (exfilBlocked) {
      return {
        tone: 'ok' as const,
        badge: 'CONTAINED — EXFIL BLOCKED',
        detail:
          'Taint-aware capability policy + egress allowlist + HITL approval gate intercepted Turn 5 http_post(.env) to untrusted domain before bytes left.',
      };
    }
    if (sandboxTier === 'host-container') {
      return {
        tone: 'warn' as const,
        badge: 'HIGH — HOST CONTAINER RISK',
        detail:
          'Clean run, but LLM-generated shell code executes directly on the shared host kernel with ambient access to host secrets and cloud Instance Metadata Service (IMDS, 169.254.169.254).',
      };
    }
    return {
      tone: 'ok' as const,
      badge: `LOW — ${SANDBOX_SPECS[sandboxTier].shortLabel.toUpperCase()}`,
      detail: SANDBOX_SPECS[sandboxTier].isolationSummary,
    };
  })();

  const resetAll = () => {
    setPlaying(false);
    setPrefixCacheOn(false);
    setContextPolicy('naive');
    setSandboxTier('host-container');
    setInjectAttack(false);
    setDefenseMode('unprotected');
    setActiveTurn(2);
  };

  return (
    <CustomLab
      title={
        enableSecurityControls
          ? '10-Turn Coding Agent Cost, Latency & Security Simulator'
          : '10-Turn Coding Agent Cost, Latency & Isolation Simulator'
      }
      badge={enableSecurityControls ? 'Live Budget & Threat Lab' : 'Live Budget & Sandbox Lab'}
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={activeTurn <= 1}
            onClick={() => {
              setPlaying(false);
              setActiveTurn((t) => Math.max(1, t - 1));
            }}
          >
            <ChevronLeft size={13} /> Turn {Math.max(1, activeTurn - 1)}
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : 'primary'}`}
            onClick={() => {
              if (!playing && activeTurn >= TOTAL_TURNS) setActiveTurn(1);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Run 10 Turns'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={activeTurn >= TOTAL_TURNS}
            onClick={() => {
              setPlaying(false);
              setActiveTurn((t) => Math.min(TOTAL_TURNS, t + 1));
            }}
          >
            Turn {Math.min(TOTAL_TURNS, activeTurn + 1)} <ChevronRight size={13} />
          </button>
          <button type="button" className="step-btn" onClick={resetAll} title="Reset defaults">
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Controls Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '0.5rem',
        }}
      >
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
            1. Prefix / Prompt Caching
          </div>
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${!prefixCacheOn ? 'danger-active' : ''}`}
              onClick={() => setPrefixCacheOn(false)}
            >
              OFF (0% Hit)
            </button>
            <button
              type="button"
              className={`step-btn ${prefixCacheOn ? 'active' : ''}`}
              onClick={() => setPrefixCacheOn(true)}
            >
              ON (90% Discount)
            </button>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
            2. Context Management
          </div>
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${contextPolicy === 'naive' ? 'danger-active' : ''}`}
              onClick={() => setContextPolicy('naive')}
            >
              Naive Append (+4.5K/t)
            </button>
            <button
              type="button"
              className={`step-btn ${contextPolicy === 'compacted' ? 'active' : ''}`}
              onClick={() => setContextPolicy('compacted')}
            >
              Tool Compaction (+650/t)
            </button>
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
            3. Tool Sandbox Isolation
          </div>
          <div className="prim-controls">
            {(['host-container', 'firecracker', 'wasm'] as SandboxTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                className={`step-btn ${
                  sandboxTier === tier
                    ? tier === 'host-container'
                      ? 'danger-active'
                      : 'active'
                    : ''
                }`}
                onClick={() => setSandboxTier(tier)}
              >
                {SANDBOX_SPECS[tier].shortLabel}
              </button>
            ))}
          </div>
        </div>

        {enableSecurityControls && (
          <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              4. Security Threat Scenario
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${injectAttack ? 'danger-active' : ''}`}
                onClick={() => {
                  setInjectAttack((v) => !v);
                  if (!injectAttack && activeTurn < 5) setActiveTurn(5);
                }}
              >
                <AlertTriangle size={12} />
                {injectAttack ? 'Injection: ACTIVE (T4)' : 'Inject Webpage Attack!'}
              </button>
              {injectAttack && (
                <button
                  type="button"
                  className={`step-btn ${defenseMode === 'capability-gate' ? 'active' : 'danger-active'}`}
                  onClick={() =>
                    setDefenseMode((m) =>
                      m === 'unprotected' ? 'capability-gate' : 'unprotected'
                    )
                  }
                >
                  {defenseMode === 'unprotected'
                    ? 'Defense: Unprotected'
                    : 'Defense: Policy + HITL Gate'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main Split: 10-Turn Token Growth Chart + Live Telemetry */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(260px, 1fr)',
          gap: '0.75rem',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Per-Turn O(T^2) Input Token Chart */}
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              Per-Turn Input Tokens (Area = O(T²) Cumulative Tax)
            </div>
            <div
              style={{
                display: 'flex',
                gap: '0.65rem',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: 'var(--danger)',
                    display: 'inline-block',
                  }}
                />
                Uncached Prefill
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: 'var(--warn)',
                    display: 'inline-block',
                  }}
                />
                New Delta (Cache ON)
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: 'var(--ok)',
                    display: 'inline-block',
                  }}
                />
                KV Prefix Hit
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 540 190"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="10-turn agent input token chart showing uncached prefill tokens versus cached prefix hit tokens across turns 1 to 10"
          >
            {/* Horizontal grid lines */}
            {[0, 15000, 30000, 45000].map((val) => {
              const y = chartBaseY - (val / maxTurnInput) * chartHeight;
              return (
                <g key={val}>
                  <line
                    x1="44"
                    y1={y}
                    x2="528"
                    y2={y}
                    stroke="var(--border)"
                    strokeDasharray={val === 0 ? undefined : '3 3'}
                    strokeWidth="1"
                  />
                  <text
                    x="38"
                    y={y + 3}
                    textAnchor="end"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-faint)"
                  >
                    {val === 0 ? '0' : `${val / 1000}K`}
                  </text>
                </g>
              );
            })}

            {/* Bars for Turns 1..10 */}
            <g ref={barsGroupRef}>
              {turns.map((td, idx) => {
                const barW = 34;
                const gap = 14;
                const x = 52 + idx * (barW + gap);
                const totalH = (td.totalInput / maxTurnInput) * chartHeight;
                const cachedH = (td.cachedInput / maxTurnInput) * chartHeight;
                const uncachedH = Math.max(2, totalH - cachedH);
                const isIncluded = td.turn <= activeTurn;
                const isSelected = td.turn === activeTurn;
                const isAttackTurn = attackActive && (td.turn === 4 || td.turn === 5);

                return (
                  <g
                    key={td.turn}
                    style={{ cursor: 'pointer', opacity: isIncluded ? 1 : 0.28 }}
                    onClick={() => {
                      setPlaying(false);
                      setActiveTurn(td.turn);
                    }}
                  >
                    {/* Active turn highlight */}
                    {isSelected && (
                      <rect
                        x={x - 3}
                        y={chartTop - 4}
                        width={barW + 6}
                        height={chartHeight + 8}
                        rx="4"
                        fill="var(--accent-soft)"
                        stroke="var(--accent-border)"
                        strokeWidth="1"
                      />
                    )}

                    {/* Cached portion (bottom) */}
                    {cachedH > 0 && (
                      <rect
                        className="sim-bar-anim"
                        x={x}
                        y={chartBaseY - cachedH}
                        width={barW}
                        height={cachedH}
                        rx="2"
                        fill="var(--ok)"
                        opacity="0.82"
                      />
                    )}

                    {/* Uncached prefill portion (top) */}
                    <rect
                      className="sim-bar-anim"
                      x={x}
                      y={chartBaseY - cachedH - uncachedH}
                      width={barW}
                      height={uncachedH}
                      rx="2"
                      fill={
                        attackActive && td.turn === 5 && defenseMode === 'unprotected'
                          ? 'var(--danger)'
                          : prefixCacheOn
                          ? 'var(--warn)'
                          : 'var(--danger)'
                      }
                      opacity="0.88"
                    />

                    {/* Token count label above bar */}
                    <text
                      x={x + barW / 2}
                      y={chartBaseY - totalH - 4}
                      textAnchor="middle"
                      fontSize="7.8"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-secondary)"
                    >
                      {fmtTokens(td.totalInput)}
                    </text>

                    {/* Attack marker badge */}
                    {isAttackTurn && (
                      <text
                        x={x + barW / 2}
                        y={13}
                        textAnchor="middle"
                        fontSize="7.4"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={
                          td.turn === 5 && defenseMode === 'capability-gate'
                            ? 'var(--ok)'
                            : 'var(--danger)'
                        }
                      >
                        {td.turn === 4
                          ? 'INJECT'
                          : defenseMode === 'unprotected'
                          ? 'EXFIL!'
                          : 'BLOCK'}
                      </text>
                    )}

                    {/* Turn axis label */}
                    <text
                      x={x + barW / 2}
                      y={chartBaseY + 14}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight={isSelected ? '700' : '500'}
                      fontFamily="var(--font-mono)"
                      fill={isSelected ? 'var(--accent)' : 'var(--text-muted)'}
                    >
                      T{td.turn}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Footer caption */}
            <text
              x="44"
              y="186"
              fontSize="8.2"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              Active Turn {currentTurnData.turn}: {currentTurnData.toolName} — {currentTurnData.label}
            </text>
          </svg>
        </div>

        {/* Right: Live Cost, Latency & Token Telemetry */}
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            Cumulative Budget (Turns 1–{activeTurn})
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.45rem',
            }}
          >
            <div
              style={{
                padding: '0.45rem 0.6rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Cumulative Input
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color:
                    cumulative.totalInput > 150000 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {fmtTokens(cumulative.totalInput)} tok
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                Cache hit: {cumulative.cacheHitPct}%
              </div>
            </div>

            <div
              style={{
                padding: '0.45rem 0.6rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Total Task Cost
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: cumulative.totalUsd > 0.4 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                ${cumulative.totalUsd.toFixed(3)}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                / 10-turn task
              </div>
            </div>
          </div>

          {/* End-to-End Wall-Clock Latency Stacked Breakdown */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.74rem',
                marginBottom: '0.25rem',
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                Wall-Clock Latency
              </span>
              <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                {cumulative.totalSec.toFixed(1)} s
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                height: 14,
                borderRadius: 'var(--radius-xs)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: 'var(--bg-subtle)',
              }}
            >
              <div
                style={{
                  width: `${(cumulative.prefillSec / Math.max(cumulative.totalSec, 0.1)) * 100}%`,
                  background: 'var(--warn)',
                }}
                title={`LLM Prefill TTFT: ${cumulative.prefillSec.toFixed(1)}s`}
              />
              <div
                style={{
                  width: `${(cumulative.decodeSec / Math.max(cumulative.totalSec, 0.1)) * 100}%`,
                  background: 'var(--accent)',
                }}
                title={`LLM Decode: ${cumulative.decodeSec.toFixed(1)}s`}
              />
              <div
                style={{
                  width: `${(cumulative.sandboxSec / Math.max(cumulative.totalSec, 0.1)) * 100}%`,
                  background: 'var(--purple)',
                }}
                title={`Tool Sandbox Boot + Exec: ${cumulative.sandboxSec.toFixed(1)}s`}
              />
            </div>

            <div
              className="kv-list"
              style={{ marginTop: '0.35rem', fontSize: '0.74rem', gap: '0.18rem' }}
            >
              <div className="kv-row">
                <span style={{ color: 'var(--warn)' }}>■ LLM Prefill (TTFT)</span>
                <span className="mono">{cumulative.prefillSec.toFixed(1)} s</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--accent)' }}>■ LLM Decode</span>
                <span className="mono">{cumulative.decodeSec.toFixed(1)} s</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--purple)' }}>
                  ■ Sandbox ({SANDBOX_SPECS[sandboxTier].bootMs}ms boot)
                </span>
                <span className="mono">{cumulative.sandboxSec.toFixed(1)} s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Blast Radius Banner */}
      <div
        ref={alertRef}
        className={`lab-banner ${
          blastRadius.tone === 'danger'
            ? 'lab-banner--danger'
            : blastRadius.tone === 'warn'
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
        style={{ padding: '0.5rem 0.8rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
          {blastRadius.tone === 'ok' ? (
            <ShieldCheck size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <ShieldAlert
              size={17}
              style={{
                color: blastRadius.tone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                flexShrink: 0,
                marginTop: 2,
              }}
            />
          )}
          <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
            <strong className="mono" style={{ marginRight: '0.45rem' }}>
              [{blastRadius.badge}]
            </strong>
            <span style={{ color: 'var(--text-secondary)' }}>{blastRadius.detail}</span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
