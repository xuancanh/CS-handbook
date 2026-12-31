import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Terminal, ShieldAlert, ArrowRightLeft, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'quoting' | 'fd-subshell' | 'pipefail-xargs';

interface QuotingCase {
  id: string;
  label: string;
  varName: string;
  varValue: string;
  commandTemplate: (quoted: boolean) => string;
  unquotedArgv: string[];
  quotedArgv: string[];
  unquotedOutcome: string;
  quotedOutcome: string;
  unquotedBad: boolean;
}

const QUOTING_CASES: QuotingCase[] = [
  {
    id: 'spaces',
    label: 'Spaces in filename',
    varName: 'FILE',
    varValue: 'q4 report.pdf',
    commandTemplate: (q) => (q ? 'ls -l "$FILE"' : 'ls -l $FILE'),
    unquotedArgv: ['ls', '-l', 'q4', 'report.pdf'],
    quotedArgv: ['ls', '-l', 'q4 report.pdf'],
    unquotedOutcome: 'ENOENT: ls tries to stat "q4" and "report.pdf" separately (exit 2).',
    quotedOutcome: 'OK: execve() receives 3 args; "q4 report.pdf" stays intact as argv[2].',
    unquotedBad: true,
  },
  {
    id: 'glob',
    label: 'Glob chars (* / ?)',
    varName: 'PAT',
    varValue: '*.log',
    commandTemplate: (q) => (q ? 'printf "%s\\n" "$PAT"' : 'printf "%s\\n" $PAT'),
    unquotedArgv: ['printf', '%s\\n', 'app.log', 'err.log', 'sys.log'],
    quotedArgv: ['printf', '%s\\n', '*.log'],
    unquotedOutcome: 'Pathname expansion triggers AFTER $PAT expansion, leaking directory filenames!',
    quotedOutcome: 'OK: Double quotes suppress both word splitting and pathname globbing.',
    unquotedBad: true,
  },
  {
    id: 'empty-rm',
    label: 'Empty var + glob',
    varName: 'SUB',
    varValue: '',
    commandTemplate: (q) => (q ? 'ls -d "./${SUB:?empty}"/*' : 'ls -d ./$SUB/*'),
    unquotedArgv: ['ls', '-d', './/bin', './/etc', './/usr'],
    quotedArgv: ['bash: SUB: empty (aborted before execve)'],
    unquotedOutcome: 'CATASTROPHIC: Empty $SUB collapses to .//* (or /* if rooted at /$SUB/*)!',
    quotedOutcome: 'SAFE: Parameter guard ${VAR:?msg} aborts immediately with exit 127/1 before globbing.',
    unquotedBad: true,
  },
];

interface FdScenario {
  id: string;
  label: string;
  cmd: string;
  steps: { op: string; fd1: string; fd2: string; note: string }[];
  finalStdout: string;
  finalStderr: string;
  isBug: boolean;
}

const FD_SCENARIOS: FdScenario[] = [
  {
    id: 'wrong-order',
    label: '2>&1 >/dev/null (Broken)',
    cmd: 'cmd 2>&1 >/dev/null',
    steps: [
      { op: 'Initial fork()', fd1: 'tty0 (/dev/pts/3)', fd2: 'tty0 (/dev/pts/3)', note: 'Both stdout & stderr point to terminal.' },
      { op: '2>&1 (dup2(1, 2))', fd1: 'tty0 (/dev/pts/3)', fd2: 'tty0 (/dev/pts/3)', note: 'fd 2 copies fd 1’s CURRENT target: tty0!' },
      { op: '>/dev/null (open + dup2)', fd1: '/dev/null', fd2: 'tty0 (/dev/pts/3)', note: 'Only fd 1 moves to /dev/null; fd 2 still points to tty0!' },
    ],
    finalStdout: 'Discarded (/dev/null)',
    finalStderr: 'Still prints to terminal tty0!',
    isBug: true,
  },
  {
    id: 'right-order',
    label: '>/dev/null 2>&1 (Correct)',
    cmd: 'cmd >/dev/null 2>&1',
    steps: [
      { op: 'Initial fork()', fd1: 'tty0 (/dev/pts/3)', fd2: 'tty0 (/dev/pts/3)', note: 'Both stdout & stderr point to terminal.' },
      { op: '>/dev/null (open + dup2)', fd1: '/dev/null', fd2: 'tty0 (/dev/pts/3)', note: 'fd 1 is redirected to /dev/null first.' },
      { op: '2>&1 (dup2(1, 2))', fd1: '/dev/null', fd2: '/dev/null', note: 'fd 2 copies fd 1’s updated target: /dev/null.' },
    ],
    finalStdout: 'Discarded (/dev/null)',
    finalStderr: 'Discarded (/dev/null)',
    isBug: false,
  },
];

export function ShellPipelineQuotingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('quoting');

  // Tab 1 state
  const [caseIdx, setCaseIdx] = useState(0);
  const [quoted, setQuoted] = useState(false);

  // Tab 2 state
  const [fdIdx, setFdIdx] = useState(0);
  const [fdStepIdx, setFdStepIdx] = useState(2);
  const [subshellMode, setSubshellMode] = useState<'pipe' | 'procsub' | 'lastpipe'>('pipe');

  // Tab 3 state
  const [trapMode, setTrapMode] = useState<'if-fn' | 'sigpipe' | 'xargs-0'>('if-fn');
  const [safeFix, setSafeFix] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [tab, caseIdx, quoted, fdIdx, fdStepIdx, subshellMode, trapMode, safeFix, reducedMotion]);

  const activeCase = QUOTING_CASES[caseIdx];
  const activeFd = FD_SCENARIOS[fdIdx];
  const activeFdStep = activeFd.steps[Math.min(fdStepIdx, activeFd.steps.length - 1)];

  const resetAll = () => {
    setCaseIdx(0);
    setQuoted(false);
    setFdIdx(0);
    setFdStepIdx(2);
    setSubshellMode('pipe');
    setTrapMode('if-fn');
    setSafeFix(false);
  };

  return (
    <CustomLab
      title="POSIX Shell Expansion, FD Order & Pipeline Trap Simulator"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.85rem' }}>
        {/* Mode tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            className={`step-pill ${tab === 'quoting' ? 'active' : ''}`}
            onClick={() => setTab('quoting')}
          >
            <Terminal size={13} /> 1. Expansion &amp; Quoting
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'fd-subshell' ? 'active' : ''}`}
            onClick={() => setTab('fd-subshell')}
          >
            <ArrowRightLeft size={13} /> 2. FD Order &amp; Subshell Scope
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'pipefail-xargs' ? 'active' : ''}`}
            onClick={() => setTab('pipefail-xargs')}
          >
            <ShieldAlert size={13} /> 3. set -euo pipefail &amp; xargs -0
          </button>
        </div>

        <div ref={cardRef}>
          {tab === 'quoting' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                {QUOTING_CASES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`step-pill ${idx === caseIdx ? 'active' : ''}`}
                    onClick={() => setCaseIdx(idx)}
                  >
                    {c.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`step-btn ${quoted ? 'primary' : ''}`}
                  onClick={() => setQuoted((q) => !q)}
                  style={{ marginLeft: 'auto' }}
                >
                  {quoted ? 'Mode: Double-Quoted ("$VAR")' : 'Mode: Unquoted ($VAR)'}
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Shell Input &amp; Expansion Pipeline</div>
                  <div className="mono" style={{ fontSize: '0.78rem', marginBottom: '0.45rem' }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>env: </span>
                      <span>
                        {activeCase.varName}=&quot;{activeCase.varValue}&quot;
                      </span>
                    </div>
                    <div style={{ marginTop: '0.25rem', color: 'var(--accent)', fontWeight: 700 }}>
                      $ {activeCase.commandTemplate(quoted)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.74rem' }}>
                    <div>1. Parameter Expansion → substitutes raw string</div>
                    <div style={{ color: quoted ? 'var(--ok)' : 'var(--warn)', fontWeight: 600 }}>
                      2. Word Splitting (IFS) → {quoted ? 'SUPPRESSED by "..."' : 'ACTIVE (splits on spaces/tabs/newlines)'}
                    </div>
                    <div style={{ color: quoted ? 'var(--ok)' : 'var(--warn)', fontWeight: 600 }}>
                      3. Pathname Globbing (* ?) → {quoted ? 'SUPPRESSED by "..."' : 'ACTIVE (expands matching paths)'}
                    </div>
                    <div>4. Quote Removal → strips syntactic delimiters</div>
                  </div>
                </div>

                <div
                  className="panel-box"
                  style={{
                    minWidth: 0,
                    borderTop: `3px solid ${quoted ? 'var(--ok)' : 'var(--danger)'}`,
                  }}
                >
                  <div className="panel-box-title">Resulting execve() argv[] Vector</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.55rem' }}>
                    {(quoted ? activeCase.quotedArgv : activeCase.unquotedArgv).map((arg, i) => (
                      <span
                        key={`${arg}-${i}`}
                        className="mono"
                        style={{
                          fontSize: '0.74rem',
                          padding: '0.18rem 0.42rem',
                          borderRadius: 4,
                          background: 'var(--bg-elevated)',
                          border: `1px solid ${quoted ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                        }}
                      >
                        [{i}] {arg}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.4rem',
                      fontSize: '0.76rem',
                      color: quoted ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {quoted ? <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 2 }} /> : <XCircle size={15} style={{ flexShrink: 0, marginTop: 2 }} />}
                    <span>{quoted ? activeCase.quotedOutcome : activeCase.unquotedOutcome}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'fd-subshell' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              {/* Left: FD Redirection Order */}
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Left-to-Right dup2() FD Evaluation</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  {FD_SCENARIOS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`step-pill ${idx === fdIdx ? 'active' : ''}`}
                      onClick={() => {
                        setFdIdx(idx);
                        setFdStepIdx(2);
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '0.55rem' }}>
                  {activeFd.steps.map((st, idx) => (
                    <button
                      key={st.op}
                      type="button"
                      className={`step-btn ${fdStepIdx === idx ? 'primary' : ''}`}
                      style={{ fontSize: '0.7rem', padding: '0.2rem 0.45rem' }}
                      onClick={() => setFdStepIdx(idx)}
                    >
                      Step {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="mono" style={{ fontSize: '0.74rem', marginBottom: '0.35rem', fontWeight: 700 }}>
                  {activeFdStep.op}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  {activeFdStep.note}
                </div>
                <div className="mono" style={{ fontSize: '0.73rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div>fd 1 (stdout) → {activeFdStep.fd1}</div>
                  <div>fd 2 (stderr) → {activeFdStep.fd2}</div>
                </div>
                <div
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.74rem',
                    color: activeFd.isBug ? 'var(--danger)' : 'var(--ok)',
                    fontWeight: 600,
                  }}
                >
                  Final: stdout={activeFd.finalStdout} · stderr={activeFd.finalStderr}
                </div>
              </div>

              {/* Right: Subshell Variable Loss */}
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Pipeline Subshell Scope Simulator</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${subshellMode === 'pipe' ? 'active' : ''}`}
                    onClick={() => setSubshellMode('pipe')}
                  >
                    cmd | while read
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${subshellMode === 'procsub' ? 'active' : ''}`}
                    onClick={() => setSubshellMode('procsub')}
                  >
                    while read &lt; &lt;(cmd)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${subshellMode === 'lastpipe' ? 'active' : ''}`}
                    onClick={() => setSubshellMode('lastpipe')}
                  >
                    shopt -s lastpipe
                  </button>
                </div>

                <div className="mono" style={{ fontSize: '0.73rem', background: 'var(--bg-elevated)', padding: '0.5rem', borderRadius: 6, marginBottom: '0.5rem' }}>
                  {subshellMode === 'pipe' && (
                    <>
                      <div>count=0  # PID 100</div>
                      <div>printf &quot;a\nb\n&quot; | while read x; do ((count++)); done</div>
                      <div style={{ color: 'var(--danger)' }}>echo &quot;$count&quot;  # prints 0! (while ran in child PID 102)</div>
                    </>
                  )}
                  {subshellMode === 'procsub' && (
                    <>
                      <div>count=0  # PID 100</div>
                      <div>while read x; do ((count++)); done &lt; &lt;(printf &quot;a\nb\n&quot;)</div>
                      <div style={{ color: 'var(--ok)' }}>echo &quot;$count&quot;  # prints 2! (while runs in parent PID 100)</div>
                    </>
                  )}
                  {subshellMode === 'lastpipe' && (
                    <>
                      <div>set +m; shopt -s lastpipe; count=0  # Bash 4.2+ non-interactive</div>
                      <div>printf &quot;a\nb\n&quot; | while read x; do ((count++)); done</div>
                      <div style={{ color: 'var(--ok)' }}>echo &quot;$count&quot;  # prints 2! (last pipeline stage stays in PID 100)</div>
                    </>
                  )}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  {subshellMode === 'pipe'
                    ? 'POSIX allows every pipeline stage to execute in a forked child subshell; child memory mutations vanish on exit().'
                    : subshellMode === 'procsub'
                    ? 'Process substitution < <(cmd) runs cmd in a child attached via /dev/fd/N, keeping the while loop in the parent shell.'
                    : 'With job control off (set +m) and shopt -s lastpipe, Bash runs the final pipeline stage in the current shell (Zsh default).'}
                </div>
              </div>
            </div>
          )}

          {tab === 'pipefail-xargs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`step-pill ${trapMode === 'if-fn' ? 'active' : ''}`}
                  onClick={() => setTrapMode('if-fn')}
                >
                  set -e disabled in if/||
                </button>
                <button
                  type="button"
                  className={`step-pill ${trapMode === 'sigpipe' ? 'active' : ''}`}
                  onClick={() => setTrapMode('sigpipe')}
                >
                  pipefail + SIGPIPE (141)
                </button>
                <button
                  type="button"
                  className={`step-pill ${trapMode === 'xargs-0' ? 'active' : ''}`}
                  onClick={() => setTrapMode('xargs-0')}
                >
                  xargs newline/quote injection
                </button>
                <button
                  type="button"
                  className={`step-btn ${safeFix ? 'primary' : ''}`}
                  style={{ marginLeft: 'auto' }}
                  onClick={() => setSafeFix((v) => !v)}
                >
                  {safeFix ? 'Showing: Hardened Production Fix' : 'Showing: Subtle Failure Mode'}
                </button>
              </div>

              <div className="panel-box" style={{ borderTop: `3px solid ${safeFix ? 'var(--ok)' : 'var(--danger)'}` }}>
                <div className="panel-box-title">
                  {trapMode === 'if-fn'
                    ? 'POSIX Rule: set -e is Suppressed Recursively Inside Conditionals'
                    : trapMode === 'sigpipe'
                    ? 'SIGPIPE (Exit 141) Under set -o pipefail'
                    : 'Delimiting Filenames Across Pipe Boundaries'}
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: '0.74rem',
                    whiteSpace: 'pre-wrap',
                    background: 'var(--bg-elevated)',
                    padding: '0.55rem',
                    borderRadius: 6,
                    marginBottom: '0.5rem',
                  }}
                >
                  {trapMode === 'if-fn' &&
                    (!safeFix
                      ? 'set -e\ndeploy() { false; echo "STILL RAN rm -rf!"; }\nif deploy; then echo "ok"; fi'
                      : 'set -e\ndeploy() { false || return 1; echo "unreachable"; }\nif deploy; then echo "ok"; else echo "caught"; fi')}
                  {trapMode === 'sigpipe' &&
                    (!safeFix
                      ? 'set -euo pipefail\nyes | head -n 1   # head closes pipe -> yes gets SIGPIPE (141) -> script aborts!'
                      : 'set -euo pipefail\n# Avoid infinite producer or check specific status; or stream bounded:\nseq 1 10 | head -n 1')}
                  {trapMode === 'xargs-0' &&
                    (!safeFix
                      ? 'find ./logs -name "*.log" | xargs rm -f\n# Fails/splits on "app 1.log" or "foo\'bar.log" (xargs parses quotes & spaces!)'
                      : 'find ./logs -name "*.log" -print0 | xargs -0 -r -P 4 rm -f\n# NUL byte (0x00) is illegal in POSIX filenames -> zero ambiguity')}
                </pre>
                <div style={{ fontSize: '0.76rem', color: safeFix ? 'var(--ok)' : 'var(--danger)' }}>
                  {trapMode === 'if-fn' &&
                    (!safeFix
                      ? 'POSIX mandates that errexit (-e) is disabled throughout ANY compound command tested by if, while, until, &&, or ||—even inside functions called from them!'
                      : 'Explicit || return 1 inside functions ensures failure propagates regardless of caller context.')}
                  {trapMode === 'sigpipe' &&
                    (!safeFix
                      ? 'When head -n 1 exits after 1 line, the pipe read-end closes. The kernel sends SIGPIPE to yes (exit 128+13 = 141), causing pipefail to fail the entire script!'
                      : 'Wait-free or bounded producers, or testing PIPESTATUS explicitly without assuming 141 is an application error, prevent spurious cron alerts.')}
                  {trapMode === 'xargs-0' &&
                    (!safeFix
                      ? 'Standard xargs parses whitespace, newlines, single quotes, and backslashes—an attacker-controlled filename can inject extra arguments!'
                      : '-print0 + xargs -0 uses NUL (0x00) delimiters; -r (--no-run-if-empty) skips invocation if zero matches.')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
