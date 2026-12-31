import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Bot, Cpu, DollarSign, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type TabMode = 'ci-economics' | 'ai-loop';

interface AgentTraceConfig {
  contextMode: 'full-dump' | 'pagerank-repomap';
  editFormat: 'whole-file' | 'search-replace' | 'ast-fast-apply';
  verifyGate: 'none' | 'typecheck-test';
}

export function CiCacheAiAgentLoopLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<TabMode>('ci-economics');

  // CI Runner & Cache state
  const [isolation, setIsolation] = useState<'firecracker' | 'dind'>('firecracker');
  const [arrivalPerMin, setArrivalPerMin] = useState<number>(18);
  const [warmPool, setWarmPool] = useState<number>(12);
  const [artifactMb, setArtifactMb] = useState<number>(350);
  const [bandwidthMbps, setBandwidthMbps] = useState<number>(400);
  const [compileSec, setCompileSec] = useState<number>(28);

  // AI Agent loop state
  const [agentCfg, setAgentCfg] = useState<AgentTraceConfig>({
    contextMode: 'pagerank-repomap',
    editFormat: 'ast-fast-apply',
    verifyGate: 'typecheck-test',
  });

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-ci-card]',
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [tab, isolation, arrivalPerMin, warmPool, artifactMb, bandwidthMbps, compileSec, agentCfg, reducedMotion]);

  // Queueing & Cache Math
  const coldBootMs = isolation === 'firecracker' ? 125 : 4200;
  const warmAcquireMs = isolation === 'firecracker' ? 28 : 45;
  const meanJobSec = 35;
  const concurrencyNeeded = Math.ceil((arrivalPerMin / 60) * meanJobSec);
  const poolHitRatio = Math.min(1, warmPool / Math.max(1, concurrencyNeeded * 1.15));
  const expectedStartMs = Math.round(poolHitRatio * warmAcquireMs + (1 - poolHitRatio) * coldBootMs);
  const idlePoolMonthlyCost = Math.round(warmPool * (isolation === 'firecracker' ? 14 : 9));

  // Remote Cache Breakeven Math
  const transferSec = (artifactMb * 8) / bandwidthMbps;
  const hashAndRttSec = 0.45;
  const cacheTotalSec = transferSec + hashAndRttSec;
  const timeDeltaSec = compileSec - cacheTotalSec;
  const computeSavedUsdPer1k = (compileSec / 3600) * 0.32 * 1000; // 8-vCPU runner ~$0.32/hr
  const egressCostUsdPer1k = (artifactMb / 1024) * 0.02 * 1000; // $0.02/GB cross-AZ egress
  const netUsdSavedPer1k = computeSavedUsdPer1k - egressCostUsdPer1k;
  const cacheWorthIt = timeDeltaSec > 0 && netUsdSavedPer1k > 0;

  // AI Agent metrics
  const promptTokens = agentCfg.contextMode === 'full-dump' ? 98000 : 6400;
  const outputTokens =
    agentCfg.editFormat === 'whole-file' ? 4200 : agentCfg.editFormat === 'search-replace' ? 380 : 320;
  const editApplyLatencySec =
    agentCfg.editFormat === 'whole-file' ? 48 : agentCfg.editFormat === 'search-replace' ? 5.2 : 1.1;
  const syntaxOrLineFailRate =
    agentCfg.editFormat === 'whole-file' ? 14 : agentCfg.editFormat === 'search-replace' ? 22 : 4;
  const finalPassRate =
    agentCfg.verifyGate === 'none'
      ? Math.max(28, 72 - (agentCfg.contextMode === 'full-dump' ? 18 : 0) - Math.round(syntaxOrLineFailRate * 0.6))
      : Math.min(96, 94 - (agentCfg.contextMode === 'full-dump' ? 11 : 0) - Math.round(syntaxOrLineFailRate * 0.25));

  return (
    <CustomLab
      title="Interactive Lab: CI Warm-Pool / Cache Economics & AI Agent Verification Loop"
      badge="Ch 9 Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'ci-economics' ? 'primary' : ''}`}
            onClick={() => setTab('ci-economics')}
          >
            <DollarSign size={13} /> CI Pool &amp; Cache Math
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'ai-loop' ? 'primary' : ''}`}
            onClick={() => setTab('ai-loop')}
          >
            <Bot size={13} /> AI Coding Agent Loop
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setIsolation('firecracker');
              setArrivalPerMin(18);
              setWarmPool(12);
              setArtifactMb(350);
              setBandwidthMbps(400);
              setCompileSec(28);
              setAgentCfg({
                contextMode: 'pagerank-repomap',
                editFormat: 'ast-fast-apply',
                verifyGate: 'typecheck-test',
              });
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'ci-economics' && (
          <>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-pill ${isolation === 'firecracker' ? 'active' : ''}`}
                onClick={() => setIsolation('firecracker')}
              >
                Firecracker microVM (KVM, ~125 ms cold boot)
              </button>
              <button
                type="button"
                className={`step-pill ${isolation === 'dind' ? 'active' : ''}`}
                onClick={() => setIsolation('dind')}
              >
                DinD Container Pool (Shared kernel, ~4.2 s cold pod)
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.6rem',
                padding: '0.6rem 0.75rem',
                borderRadius: 8,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                fontSize: '0.76rem',
              }}
            >
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span>
                  Burst Arrival Rate (λ): <strong className="mono">{arrivalPerMin} jobs/min</strong>
                </span>
                <input type="range" min={4} max={48} step={2} value={arrivalPerMin} onChange={(e) => setArrivalPerMin(Number(e.target.value))} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span>
                  Warm Runner Pool (P): <strong className="mono">{warmPool} runners</strong>
                </span>
                <input type="range" min={2} max={36} step={2} value={warmPool} onChange={(e) => setWarmPool(Number(e.target.value))} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span>
                  Cached Artifact Size (S): <strong className="mono">{artifactMb} MB</strong>
                </span>
                <input type="range" min={20} max={2500} step={30} value={artifactMb} onChange={(e) => setArtifactMb(Number(e.target.value))} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span>
                  Cache Link Bandwidth (B): <strong className="mono">{bandwidthMbps} Mbps</strong>
                </span>
                <input type="range" min={50} max={2000} step={50} value={bandwidthMbps} onChange={(e) => setBandwidthMbps(Number(e.target.value))} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span>
                  Local Recompile Time: <strong className="mono">{compileSec} s</strong>
                </span>
                <input type="range" min={4} max={90} step={2} value={compileSec} onChange={(e) => setCompileSec(Number(e.target.value))} />
              </label>
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
                Little&apos;s Law Demand <span className="mono" style={{ marginLeft: 5, fontWeight: 700 }}>L = λW = {concurrencyNeeded} active</span>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }} data-ci-card="">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  <Cpu size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                  Ephemeral Runner Pool &amp; Security Boundary
                </div>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.78rem' }}>
                  <div>
                    <strong>Warm Pool Hit Ratio:</strong>{' '}
                    <span className="mono" style={{ fontWeight: 700, color: poolHitRatio >= 0.85 ? 'var(--ok)' : 'var(--warn)' }}>
                      {Math.round(poolHitRatio * 100)}%
                    </span>{' '}
                    (Expected runner boot: <span className="mono">{expectedStartMs} ms</span>)
                  </div>
                  <div>
                    <strong>Idle Warm Standby Overhead:</strong>{' '}
                    <span className="mono">${idlePoolMonthlyCost}/mo</span> for {warmPool} snapshots
                  </div>
                  <div>
                    <strong>Untrusted Fork PR Isolation:</strong>{' '}
                    <span style={{ color: isolation === 'firecracker' ? 'var(--ok)' : 'var(--danger)', fontWeight: 650 }}>
                      {isolation === 'firecracker'
                        ? 'Hardware KVM boundary + separate guest kernel (safe for untrusted PRs & Docker builds)'
                        : 'Shared host kernel + DinD cgroup risk (unsafe for untrusted fork PRs without gVisor/Kata)'}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  minWidth: 0,
                  borderTop: `3px solid ${cacheWorthIt ? 'var(--ok)' : 'var(--danger)'}`,
                }}
                data-ci-card=""
              >
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Distributed Build-Cache Breakeven (Egress vs. Compute)
                </div>
                <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.78rem' }}>
                  <div>
                    <strong>Cache Fetch Time (S/B + RTT):</strong>{' '}
                    <span className="mono">{cacheTotalSec.toFixed(2)} s</span> vs Compile{' '}
                    <span className="mono">{compileSec.toFixed(1)} s</span>
                  </div>
                  <div>
                    <strong>Latency Delta (ΔT):</strong>{' '}
                    <span className="mono" style={{ fontWeight: 700, color: timeDeltaSec > 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {timeDeltaSec >= 0 ? `+${timeDeltaSec.toFixed(2)} s faster` : `${timeDeltaSec.toFixed(2)} s SLOWER`}
                    </span>
                  </div>
                  <div>
                    <strong>Net Cost / 1,000 Cache Hits:</strong>{' '}
                    <span className="mono" style={{ fontWeight: 700, color: netUsdSavedPer1k > 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {netUsdSavedPer1k >= 0 ? `Saves $${netUsdSavedPer1k.toFixed(2)}` : `Loses $${Math.abs(netUsdSavedPer1k).toFixed(2)} on egress!`}
                    </span>
                  </div>
                  <div
                    style={{
                      padding: '0.42rem 0.55rem',
                      borderRadius: 6,
                      background: cacheWorthIt ? 'var(--ok-soft)' : 'var(--danger-soft)',
                      fontSize: '0.75rem',
                    }}
                  >
                    {cacheWorthIt
                      ? 'POSITIVE ROI: Remote cache saves both wall-clock CI time and net cloud spend.'
                      : 'NEGATIVE ROI TRAP: Unsharded artifact transfer / cross-AZ egress costs more than recompiling locally or in-AZ!'}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'ai-loop' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.6rem',
                fontSize: '0.77rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>1. Repo Context Strategy</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.contextMode === 'full-dump' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, contextMode: 'full-dump' }))}
                  >
                    Dump 40 Raw Files (98k tok)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.contextMode === 'pagerank-repomap' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, contextMode: 'pagerank-repomap' }))}
                  >
                    Tree-sitter + PageRank Map (6.4k tok)
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>2. Edit Format &amp; Apply</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.editFormat === 'whole-file' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, editFormat: 'whole-file' }))}
                  >
                    Whole-File Rewrite (slow)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.editFormat === 'search-replace' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, editFormat: 'search-replace' }))}
                  >
                    Search/Replace Diff Blocks
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.editFormat === 'ast-fast-apply' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, editFormat: 'ast-fast-apply' }))}
                  >
                    AST-Anchored + Speculative Apply
                  </button>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>3. Deterministic Grounding</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.verifyGate === 'none' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, verifyGate: 'none' }))}
                  >
                    Single-Shot (No Compiler/Test Loop)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${agentCfg.verifyGate === 'typecheck-test' ? 'active' : ''}`}
                    onClick={() => setAgentCfg((c) => ({ ...c, verifyGate: 'typecheck-test' }))}
                  >
                    MCP Sandboxed LSP + tsc + Unit Test
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box" data-ci-card="">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                <ShieldCheck size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                Simulated Agent Task Outcome (Fix Multi-File Auth Bug in 350k-LOC Repo)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.5rem', fontSize: '0.78rem' }}>
                <div style={{ padding: '0.5rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Prompt Context</div>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    {(promptTokens / 1000).toFixed(1)}k tok
                  </div>
                </div>
                <div style={{ padding: '0.5rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Edit Output / Apply</div>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    {outputTokens} tok ({editApplyLatencySec}s)
                  </div>
                </div>
                <div style={{ padding: '0.5rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Patch Apply Failure</div>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: syntaxOrLineFailRate > 15 ? 'var(--danger)' : 'var(--ok)' }}>
                    {syntaxOrLineFailRate}%
                  </div>
                </div>
                <div style={{ padding: '0.5rem', borderRadius: 6, background: 'var(--bg-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Verified PR Pass Rate</div>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: finalPassRate >= 85 ? 'var(--ok)' : 'var(--warn)' }}>
                    {finalPassRate}%
                  </div>
                </div>
              </div>
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {agentCfg.verifyGate === 'none'
                  ? 'Without deterministic typecheck/LSP/test feedback, hallucinated method signatures and stale imports slip straight into the diff.'
                  : 'Running Tree-sitter syntax checks, LSP diagnostics, and targeted tests inside an MCP workspace sandbox turns compiler errors into grounded observations that self-correct hallucinations in 1-2 iterations.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
