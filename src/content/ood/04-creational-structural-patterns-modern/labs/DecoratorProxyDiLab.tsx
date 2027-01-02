import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Play, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface TraceStep {
  layer: string;
  role: string;
  detail: string;
  latencyMs: number;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

export function DecoratorProxyDiLab() {
  const { reducedMotion } = useSlidePlayback();
  const [enableAuth, setEnableAuth] = useState(true);
  const [enableCache, setEnableCache] = useState(true);
  const [enableRetry, setEnableRetry] = useState(true);
  const [order, setOrder] = useState<'auth-first' | 'cache-first'>('auth-first');
  const [callerAuthorized, setCallerAuthorized] = useState(false);
  const [cacheWarm, setCacheWarm] = useState(true);
  const [originFlaky, setOriginFlaky] = useState(false);
  const [trace, setTrace] = useState<TraceStep[]>([]);
  const [totalMs, setTotalMs] = useState<number | null>(null);
  const [leaked, setLeaked] = useState(false);
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outRef.current || reducedMotion || trace.length === 0) return;
    gsap.fromTo(
      outRef.current,
      { opacity: 0.4, y: 5 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [trace, reducedMotion]);

  const simulate = () => {
    const steps: TraceStep[] = [];
    let ms = 0;
    let dataLeaked = false;
    let halted = false;

    const layers: Array<'auth' | 'cache'> =
      order === 'auth-first' ? ['auth', 'cache'] : ['cache', 'auth'];

    for (const layer of layers) {
      if (halted) break;
      if (layer === 'auth' && enableAuth) {
        ms += 2;
        if (!callerAuthorized) {
          steps.push({
            layer: 'AuthProxy',
            role: 'Proxy (access control)',
            detail: '403 Forbidden — rejected unauthorized token BEFORE reaching inner layers.',
            latencyMs: 2,
            tone: 'ok',
          });
          halted = true;
        } else {
          steps.push({
            layer: 'AuthProxy',
            role: 'Proxy (access control)',
            detail: 'Token verified (tenant=acme, scope=read:invoice). Forwarding request.',
            latencyMs: 2,
            tone: 'accent',
          });
        }
      }
      if (layer === 'cache' && enableCache && !halted) {
        ms += 3;
        if (cacheWarm) {
          if (!callerAuthorized && enableAuth && order === 'cache-first') {
            dataLeaked = true;
            steps.push({
              layer: 'CacheDecorator',
              role: 'Decorator (memoization)',
              detail: 'CACHE HIT — returned sensitive invoice BEFORE AuthProxy ever ran!',
              latencyMs: 3,
              tone: 'danger',
            });
          } else {
            steps.push({
              layer: 'CacheDecorator',
              role: 'Decorator (memoization)',
              detail: 'CACHE HIT — returned memoized response in 3 ms without hitting origin.',
              latencyMs: 3,
              tone: 'ok',
            });
          }
          halted = true;
        } else {
          steps.push({
            layer: 'CacheDecorator',
            role: 'Decorator (memoization)',
            detail: 'CACHE MISS — delegating inward to next component.',
            latencyMs: 3,
            tone: 'warn',
          });
        }
      }
    }

    if (!halted) {
      if (enableRetry && originFlaky) {
        ms += 45;
        steps.push({
          layer: 'RetryDecorator',
          role: 'Decorator (resilience)',
          detail: 'Attempt #1 timed out (503). Exponential backoff 20 ms -> Attempt #2 succeeded!',
          latencyMs: 45,
          tone: 'warn',
        });
      } else if (!enableRetry && originFlaky) {
        ms += 25;
        steps.push({
          layer: 'BillingClient (Real)',
          role: 'Injected Leaf Dependency',
          detail: 'Origin returned transient 503 error — no RetryDecorator wrapped, request failed.',
          latencyMs: 25,
          tone: 'danger',
        });
      } else {
        ms += 18;
        steps.push({
          layer: 'BillingClient (Real)',
          role: 'Injected Leaf Dependency',
          detail: '200 OK — fetched fresh payload from upstream service.',
          latencyMs: 18,
          tone: 'ok',
        });
      }
    }

    setTrace(steps);
    setTotalMs(ms);
    setLeaked(dataLeaked);
  };

  const reset = () => {
    setEnableAuth(true);
    setEnableCache(true);
    setEnableRetry(true);
    setOrder('auth-first');
    setCallerAuthorized(false);
    setCacheWarm(true);
    setOriginFlaky(false);
    setTrace([]);
    setTotalMs(null);
    setLeaked(false);
  };

  return (
    <CustomLab
      title="DI Composition Root & Decorator / Proxy Pipeline Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">1. Wire the Dependency Pipeline</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.83rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className={`step-btn ${order === 'auth-first' ? 'active' : ''}`}
                onClick={() => setOrder('auth-first')}
              >
                AuthProxy -&gt; CacheDecorator (Safe)
              </button>
              <button
                type="button"
                className={`step-btn ${order === 'cache-first' ? 'danger-active' : ''}`}
                onClick={() => setOrder('cache-first')}
              >
                CacheDecorator -&gt; AuthProxy (Bug!)
              </button>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={enableAuth} onChange={(e) => setEnableAuth(e.target.checked)} />
              Wrap with <code>AuthProxy</code> (access check)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={enableCache} onChange={(e) => setEnableCache(e.target.checked)} />
              Wrap with <code>CacheDecorator</code> (3 ms lookup)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={enableRetry} onChange={(e) => setEnableRetry(e.target.checked)} />
              Wrap with <code>RetryDecorator</code> (handles transient 503)
            </label>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>Incoming Request Conditions</div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <input
                  type="checkbox"
                  checked={callerAuthorized}
                  onChange={(e) => setCallerAuthorized(e.target.checked)}
                />
                Caller has valid auth token
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <input type="checkbox" checked={cacheWarm} onChange={(e) => setCacheWarm(e.target.checked)} />
                Cache already holds tenant invoice (warm)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <input type="checkbox" checked={originFlaky} onChange={(e) => setOriginFlaky(e.target.checked)} />
                Origin drops first request with 503
              </label>
            </div>

            <button type="button" className="step-btn primary" onClick={simulate} style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}>
              <Play size={13} /> Dispatch Request
            </button>
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }} ref={outRef}>
          <div className="panel-box-title">
            2. Live Request Trace {totalMs !== null ? `(${totalMs} ms total)` : ''}
          </div>
          {trace.length === 0 ? (
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Switch between <strong>Auth -&gt; Cache</strong> and <strong>Cache -&gt; Auth</strong> with an unauthorized caller and warm cache, then click <strong>Dispatch Request</strong>.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {trace.map((step, idx) => (
                <div key={`${step.layer}-${idx}`}>
                  <div
                    style={{
                      padding: '0.48rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${
                        step.tone === 'danger'
                          ? 'var(--danger-border)'
                          : step.tone === 'warn'
                          ? 'var(--warn-border)'
                          : step.tone === 'ok'
                          ? 'var(--ok-border)'
                          : 'var(--accent-border)'
                      }`,
                      background:
                        step.tone === 'danger'
                          ? 'var(--danger-soft)'
                          : step.tone === 'warn'
                          ? 'var(--warn-soft)'
                          : step.tone === 'ok'
                          ? 'var(--ok-soft)'
                          : 'var(--accent-soft)',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <strong className="mono">{step.layer}</strong>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        +{step.latencyMs} ms · {step.role}
                      </span>
                    </div>
                    <div style={{ marginTop: '0.15rem', color: 'var(--text-secondary)' }}>{step.detail}</div>
                  </div>
                  {idx < trace.length - 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '0.12rem 0' }}>
                      <ArrowDown size={13} style={{ color: 'var(--text-faint)' }} />
                    </div>
                  )}
                </div>
              ))}

              <div className={`lab-banner ${leaked ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ marginTop: '0.4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem' }}>
                  {leaked ? (
                    <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  ) : (
                    <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                  )}
                  <span>
                    {leaked
                      ? 'SECURITY INCIDENT (CVE-class bug): CacheDecorator outside AuthProxy bypassed authorization and leaked cached tenant data.'
                      : 'Pipeline ordering preserved: authorization ran before cache lookup (or cache is cold/disabled).'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
