import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Bug, GitBranch, RotateCcw, Search, Terminal } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type TriageMode = 'bisect' | 'incident';
type IncidentId = 'asan' | 'emfile' | 'retry';

const TOTAL_COMMITS = 16;
const FIRST_BAD_COMMIT = 11; // 1-indexed

const INCIDENTS: Record<
  IncidentId,
  {
    title: string;
    symptom: string;
    cmds: { cmd: string; output: string; reveals: string }[];
    rootCause: string;
    fix: string;
  }
> = {
  asan: {
    title: 'Memory Leak (RSS +400 MB/h)',
    symptom: 'Worker pod restarts with OOMKilled (exit 137) every 5 hours under steady traffic.',
    cmds: [
      {
        cmd: 'ASAN_OPTIONS=detect_leaks=1 ./worker --smoke',
        output: 'ERROR: LeakSanitizer: detected memory leaks\nDirect leak of 4096 byte(s) in 1 object(s) allocated from:\n  #0 malloc  (libasan.so)\n  #1 parse_frame (src/proto.c:88)\n  #2 handle_conn (src/server.c:142)',
        reveals: 'LeakSanitizer pinpoints exact allocation stack frame at proto.c:88.',
      },
      {
        cmd: 'sed -n "86,98p" src/proto.c',
        output: 'uint8_t *buf = malloc(4096);\nif (hdr.version != 2) return -EINVAL; // <-- forgot free(buf)\nprocess(buf); free(buf); return 0;',
        reveals: 'Early error return bypassed free(buf) on malformed client packets.',
      },
    ],
    rootCause: 'Early return on hdr.version != 2 skips free(buf), leaking 4 KiB per invalid frame.',
    fix: 'Validate header before malloc(), or route all exits through cleanup label / RAII Drop guard.',
  },
  emfile: {
    title: 'FD Exhaustion (EMFILE)',
    symptom: 'Service refuses new TCP connections after 10 minutes with "Too many open files".',
    cmds: [
      {
        cmd: 'lsof -p 4122 | wc -l',
        output: '1024',
        reveals: 'Process hit soft RLIMIT_NOFILE = 1024 exactly.',
      },
      {
        cmd: 'lsof -p 4122 | grep CLOSE_WAIT | head -n 4',
        output: 'worker 4122 app  19u IPv4 ... TCP -> auth:8080 (CLOSE_WAIT)\nworker 4122 app  20u IPv4 ... TCP -> auth:8080 (CLOSE_WAIT)\nworker 4122 app  21u IPv4 ... TCP -> auth:8080 (CLOSE_WAIT)',
        reveals: 'Hundreds of outbound HTTP sockets stuck in CLOSE_WAIT (peer closed, we never called close()).',
      },
    ],
    rootCause: 'HTTP client failed to close response body when status >= 400, leaking one socket FD per error response.',
    fix: 'Use defer resp.Body.Close() / context manager (with) immediately after err == nil.',
  },
  retry: {
    title: 'Silent Retry Storm',
    symptom: 'p99 latency jumps 15x while CPU is only 22% — logs are unreadable noise.',
    cmds: [
      {
        cmd: 'jq "select(.trace_id==\"tr-9f41\") | {ts, svc, attempt, err}" prod.jsonl',
        output: '{"ts":1001,"svc":"edge","attempt":1,"err":"timeout"}\n{"ts":1006,"svc":"edge","attempt":2,"err":"timeout"}\n{"ts":1011,"svc":"edge","attempt":3,"err":"timeout"}\n... 27 downstream DB queries spawned from 1 user request!',
        reveals: '3 retry layers (edge x3, api x3, db x3) multiplied 1 slow request into 27 concurrent queries.',
      },
      {
        cmd: 'grep -c "backoff" src/client.py',
        output: '0',
        reveals: 'Tight zero-backoff retry loop with no jitter or retry budget.',
      },
    ],
    rootCause: 'Multiplicative retries (3 × 3 × 3 = 27x) with zero backoff turned a brief blip into self-inflicted overload.',
    fix: 'Retry at ONE layer with capped exponential backoff, full jitter, deadline propagation, and a max retry budget.',
  },
};

export function BisectionLeakTriageLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<TriageMode>('bisect');

  // Bisection state
  const [lo, setLo] = useState(1); // known good
  const [hi, setHi] = useState(TOTAL_COMMITS); // known bad
  const [tested, setTested] = useState<Record<number, 'good' | 'bad'>>({
    1: 'good',
    [TOTAL_COMMITS]: 'bad',
  });
  const [probes, setProbes] = useState(0);

  // Incident state
  const [incidentId, setIncidentId] = useState<IncidentId>('asan');
  const [ranCmds, setRanCmds] = useState<number[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.78, y: 4 },
      { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' }
    );
  }, [probes, incidentId, ranCmds.length, mode, reducedMotion]);

  const found = hi - lo === 1;
  const midpoint = Math.floor((lo + hi) / 2);

  const testCommit = (c: number) => {
    if (found || c <= lo || c >= hi) return;
    const isBad = c >= FIRST_BAD_COMMIT;
    setTested((prev) => ({ ...prev, [c]: isBad ? 'bad' : 'good' }));
    if (isBad) setHi(c);
    else setLo(c);
    setProbes((p) => p + 1);
  };

  const resetBisect = () => {
    setLo(1);
    setHi(TOTAL_COMMITS);
    setTested({ 1: 'good', [TOTAL_COMMITS]: 'bad' });
    setProbes(0);
  };

  const inc = INCIDENTS[incidentId];

  return (
    <CustomLab
      title="Scientific Bisection & Production Triage Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'bisect' ? 'active' : ''}`}
            onClick={() => setMode('bisect')}
          >
            <GitBranch size={13} /> Bisect Commits
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'incident' ? 'active' : ''}`}
            onClick={() => setMode('incident')}
          >
            <Terminal size={13} /> Leak / FD Triage
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {mode === 'bisect' ? (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '0.7rem' }}>
              <button
                type="button"
                className="step-btn primary"
                disabled={found}
                onClick={() => testCommit(midpoint)}
              >
                <Search size={13} /> Test Midpoint (c{midpoint})
              </button>
              <button type="button" className="step-btn" onClick={resetBisect}>
                <RotateCcw size={13} /> Reset
              </button>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Window: (c{lo}, c{hi}] · Probes: {probes} (optimal ceiling log2(15) = 4)
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                gap: '0.38rem',
                marginBottom: '0.75rem',
              }}
            >
              {Array.from({ length: TOTAL_COMMITS }, (_, i) => {
                const c = i + 1;
                const status = tested[c];
                const inRange = c > lo && c < hi;
                const isCulprit = found && c === hi;
                return (
                  <button
                    key={c}
                    type="button"
                    disabled={!inRange || found}
                    onClick={() => testCommit(c)}
                    style={{
                      padding: '0.48rem 0.25rem',
                      borderRadius: 6,
                      border: `1.5px solid ${
                        isCulprit
                          ? 'var(--danger)'
                          : status === 'good'
                          ? 'var(--ok-border)'
                          : status === 'bad'
                          ? 'var(--danger-border)'
                          : c === midpoint && !found
                          ? 'var(--accent)'
                          : 'var(--border)'
                      }`,
                      background: isCulprit
                        ? 'var(--danger-soft)'
                        : status === 'good'
                        ? 'var(--ok-soft)'
                        : status === 'bad'
                        ? 'var(--danger-soft)'
                        : inRange
                        ? 'var(--bg-elevated)'
                        : 'var(--bg-subtle)',
                      opacity: !inRange && !status ? 0.45 : 1,
                      cursor: inRange && !found ? 'pointer' : 'default',
                      fontSize: '0.74rem',
                      color: 'var(--text)',
                    }}
                  >
                    <div className="mono" style={{ fontWeight: 700 }}>c{c}</div>
                    <div style={{ fontSize: '0.64rem', color: status === 'good' ? 'var(--ok)' : status === 'bad' ? 'var(--danger)' : 'var(--text-faint)' }}>
                      {isCulprit ? 'CULPRIT' : status ?? (c === midpoint ? 'mid' : inRange ? 'test' : 'ruled out')}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className={`lab-banner ${found ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.82rem' }}>
              {found ? (
                <>
                  <Bug size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6, color: 'var(--ok)' }} />
                  Found first bad commit <strong>c{hi}</strong> in <strong>{probes}</strong> probe(s) (vs. linear worst-case {TOTAL_COMMITS - 2}).
                  Every commit &lt; c{hi} passes; every commit ≥ c{hi} fails.
                </>
              ) : (
                'Click any untried commit inside the active suspect window — or press Test Midpoint to halve the search space each run.'
              )}
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.65rem' }}>
              {(Object.keys(INCIDENTS) as IncidentId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-btn ${incidentId === id ? 'active' : ''}`}
                  onClick={() => {
                    setIncidentId(id);
                    setRanCmds([]);
                  }}
                >
                  {INCIDENTS[id].title}
                </button>
              ))}
            </div>

            <div className="panel-box" style={{ marginBottom: '0.65rem' }}>
              <div className="panel-box-title">Production Alert</div>
              <div style={{ fontSize: '0.83rem', color: 'var(--text)' }}>{inc.symptom}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.7rem' }}>
              {inc.cmds.map((entry, idx) => {
                const ran = ranCmds.includes(idx);
                return (
                  <div key={entry.cmd} className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <code className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                        $ {entry.cmd}
                      </code>
                      <button
                        type="button"
                        className="step-btn"
                        disabled={ran}
                        onClick={() => setRanCmds((prev) => [...prev, idx])}
                      >
                        {ran ? 'Executed' : 'Run'}
                      </button>
                    </div>
                    {ran && (
                      <>
                        <pre
                          className="mono"
                          style={{
                            margin: '0.45rem 0 0.35rem',
                            padding: '0.45rem 0.6rem',
                            borderRadius: 6,
                            background: 'var(--bg-code)',
                            border: '1px solid var(--border)',
                            fontSize: '0.71rem',
                            overflowX: 'auto',
                            whiteSpace: 'pre-wrap',
                          }}
                        >
                          {entry.output}
                        </pre>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 550 }}>
                          Finding: {entry.reveals}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {ranCmds.length === inc.cmds.length && (
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
                <strong>Root cause:</strong> {inc.rootCause}
                <br />
                <strong>Fix:</strong> {inc.fix}
              </div>
            )}
          </div>
        )}
      </div>
    </CustomLab>
  );
}
