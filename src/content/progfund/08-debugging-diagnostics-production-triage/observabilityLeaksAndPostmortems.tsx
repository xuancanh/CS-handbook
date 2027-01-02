import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';
import { BisectionLeakTriageLab } from './labs/BisectionLeakTriageLab';

function AsanShadowSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="AddressSanitizer redzones and 1:8 shadow memory mapping catching a 1-byte heap buffer overflow immediately"
    >
      <defs>
        <marker id="pf8ShArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <text x="400" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        AddressSanitizer (ASan): Poisoned Redzones + 1:8 Shadow Memory
      </text>

      {/* App Memory */}
      <rect x="40" y="46" width="140" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="110" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Left Redzone</text>
      <text x="110" y="86" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">POISONED</text>

      <rect x="190" y="46" width="420" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="400" y="69" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Valid Allocation (malloc payload)</text>
      <text x="400" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">buf[0 .. N-1] — reads &amp; writes OK</text>

      <rect x="620" y="46" width="140" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="690" y="69" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Right Redzone</text>
      <text x="690" y="86" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">buf[N] TRAPS!</text>

      {/* Shadow mapping */}
      <rect x="190" y="132" width="420" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="400" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Shadow Byte = 0x00 (all 8 bytes valid)</text>
      <text x="400" y="168" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">shadow_addr = (addr &gt;&gt; 3) + Offset</text>

      <rect x="620" y="132" width="140" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="690" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">0xfa (POISON)</text>
      <text x="690" y="168" textAnchor="middle" fontSize="9.5" fill="var(--danger)">Instant ABORT</text>

      <line x1="690" y1="96" x2="690" y2="126" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#pf8ShArrow)" />
    </svg>
  );
}

export const observabilityLeaksAndPostmortemsTopic: Topic = {
  id: 'observability-leaks-and-postmortems',
  number: '8.2',
  title: 'Structured Logs, Leak/FD Triage & Postmortems',
  summary:
    'JSON structured logging with trace IDs, ASan/Valgrind/lsof triage, interactive diagnostic lab, time-to-OOM math, and 2024–2026 SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'structured-logs-sanitizers',
      number: '8.2.1',
      title: 'Structured Logging, ASan, Valgrind & lsof',
      depth: 'mechanism',
      summary: 'Choosing the right observability or sanitizer tool — from 2× overhead ASan in CI to zero-redeploy lsof in production.',
      terms: ['Structured logging', 'Correlation ID', 'ASan', 'Valgrind', 'lsof', 'Shadow memory'],
      slides: [
        {
          id: 'pf8-logs-primer',
          title: 'From Unsearchable printf() to Structured JSON Logs',
          subtitle: 'Logs exist for machines to filter at 3 AM, not just humans reading locally',
          tag: 'Logging Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Unstructured Text (Hard to Query)</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.72rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
{`ERROR user failed after 234ms: timeout
WARN retrying request...
INFO ok`}
                  </pre>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Structured JSON (Queryable at Scale)</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.71rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
{`{"ts":"2027-01-02T10:00:01Z","lvl":"error",
 "trace_id":"tr-9f41","svc":"billing",
 "err":"db_timeout","dur_ms":234,"attempt":2}`}
                  </pre>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Never Log Secrets or PII">
                  Structured logs get shipped to third-party aggregators and retained for months. Always redact <code className="mono">Authorization</code> headers, API keys, passwords, and raw session cookies before serialization. Always include a <strong>correlation / trace ID</strong> so one user request can be reconstructed across services!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>A single <code className="mono">trace_id</code> turns 100,000 interleaved log lines per second into a clean 8-line timeline for one failing request using <code className="mono">jq</code> or OpenTelemetry trace viewers.</p>
          ),
        },
        {
          id: 'pf8-asan-svg',
          title: 'How AddressSanitizer (ASan) Catches Memory Bugs on the First Byte',
          subtitle: 'Every 8 bytes of app memory map to 1 byte of shadow state',
          tag: 'Sanitizer Internals',
          visual: <AsanShadowSvg />,
          notes: (
            <p>On every pointer load/store, ASan checks one shadow byte (<code className="mono">(addr &gt;&gt; 3) + Offset</code>). Surrounding allocations with poisoned <strong>redzones</strong> (and quarantining freed blocks instead of reusing them immediately) lets ASan abort on the exact offending line for buffer overflows, stack-use-after-return, and UAF — complete with allocation and free stack traces!</p>
          ),
        },
        {
          id: 'pf8-tools-chart',
          title: 'Slowdown Overhead: Choosing the Right Diagnostic Tool',
          subtitle: 'Approximate runtime slowdown relative to an uninstrumented native build (1×)',
          tag: 'Tool Comparison',
          visual: (
            <MetricChart
              title="Typical Diagnostic Tool Runtime Slowdown (Lower = Closer to Prod)"
              defaultScale="log"
              items={[
                { label: 'eBPF / perf / lsof (live sampling)', sublabel: 'Safe on live production traffic', value: 1.05, displayValue: '~1.0–1.05×', tone: 'ok' },
                { label: 'AddressSanitizer (ASan + LSan)', sublabel: 'Compile-time -fsanitize=address; CI & staging', value: 2, displayValue: '~2× slower', tone: 'teal' },
                { label: 'ThreadSanitizer (TSan data races)', sublabel: 'Compile-time -fsanitize=thread; CI', value: 8, displayValue: '~5–15× slower', tone: 'warn' },
                { label: 'Valgrind Memcheck (binary JIT)', sublabel: 'No recompile; catches uninitialized reads too', value: 30, displayValue: '~20–50× slower', tone: 'danger' },
              ]}
              footnote="ASan is fast enough for fuzzing and every CI PR; Valgrind needs no recompile and detects uninitialized memory branches."
            />
          ),
          notes: (
            <p>Note the key distinction: ASan requires recompiling with <code className="mono">-fsanitize=address,undefined -g</code> and runs ~2× slower, so run it on <strong>every CI test and fuzz target</strong>. Reach for <code className="mono">lsof</code>, <code className="mono">/proc/&lt;pid&gt;/fd</code>, and <code className="mono">perf</code> when triaging a live production box where you cannot restart.</p>
          ),
        },
      ],
    },
    {
      id: 'postmortems-and-lab',
      number: '8.2.2',
      title: 'CLI/Memory Postmortems, Interactive Lab & SOTA',
      depth: 'internals',
      summary: 'Hands-on bisection and leak/FD triage lab, time-to-OOM math, real postmortem checklist, and 2024–2026 SOTA.',
      terms: ['OOMKilled', 'CLOSE_WAIT', 'Time-to-OOM', 'Blameless postmortem', 'rr', 'HWASan / MTE'],
      slides: [
        {
          id: 'pf8-interactive-lab',
          title: 'Interactive Lab: Bisection & Live Leak/FD Triage',
          subtitle: 'Hunt a hidden regression commit and diagnose 3 realistic production outages',
          tag: 'Hands-On Lab',
          visual: <BisectionLeakTriageLab />,
          notes: (
            <div>
              <p>Work through both modes:</p>
              <ol>
                <li><strong>Bisect Commits:</strong> Click <em>Test Midpoint</em> repeatedly to isolate culprit commit <strong>c11</strong> in at most 4 probes out of 16 commits.</li>
                <li><strong>Leak / FD Triage:</strong> Run every diagnostic command across all three outages — <em>Memory Leak (ASan)</em>, <em>FD Exhaustion (CLOSE_WAIT)</em>, and <em>Silent Retry Storm</em> — to see how structured evidence replaces guesswork.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf8-triage-commands',
          title: 'Code Walkthrough: First-5-Minutes Linux Triage Cheatsheet',
          subtitle: 'Quick non-destructive commands when a CLI or service misbehaves',
          tag: 'Field Commands',
          visual: (
            <CodeWalkthrough
              title="Non-Destructive Production Diagnostics"
              filename="triage.sh"
              language="bash"
              code={`# 1. Check exit code (137 = 128 + 9 SIGKILL / OOMKilled!)
echo $?

# 2. Check open file descriptor count vs soft limit
ls /proc/4122/fd | wc -l
cat /proc/4122/limits | grep "Max open files"

# 3. Spot leaked TCP sockets stuck in CLOSE_WAIT
lsof -p 4122 -nP | grep CLOSE_WAIT | head -n 20

# 4. Run binary with ASan + LeakSanitizer in staging
gcc -g -O1 -fsanitize=address,undefined app.c -o app_asan
ASAN_OPTIONS=detect_leaks=1 ./app_asan`}
              steps={[
                {
                  title: 'Decode Signal Exit Codes',
                  lines: [2],
                  tag: 'SIGNAL',
                  explanation: 'Unix exits with 128 + signal number: 139 = SIGSEGV (segfault), 134 = SIGABRT (assert/panic), 137 = SIGKILL (often Linux OOM killer!).',
                },
                {
                  title: 'Verify FD Headroom Before Restarting',
                  lines: [5, 6],
                  tag: 'EMFILE',
                  explanation: 'Comparing /proc/<pid>/fd count against Max open files tells you instantly if EMFILE is imminent.',
                },
                {
                  title: 'Group Leaked Sockets by State',
                  lines: [9],
                  tag: 'LSOF',
                  explanation: 'Flags -nP skip slow DNS/service name lookups so lsof responds instantly even during an outage. Piles of CLOSE_WAIT mean the remote peer closed while YOUR code forgot close().',
                },
                {
                  title: 'Compile With ASan + UBSan for Exact Stack Traces',
                  lines: [12, 13],
                  tag: 'ASAN',
                  explanation: 'Pairing -fsanitize=address,undefined with -O1 -g keeps debugging fast and line numbers exact.',
                },
              ]}
            />
          ),
          notes: (
            <p>Always pass <code className="mono">-nP</code> to <code className="mono">lsof</code> during an incident — otherwise DNS reverse lookups on hundreds of closed sockets can hang your diagnostic shell for minutes!</p>
          ),
        },
        {
          id: 'pf8-oom-math',
          title: 'Formal Estimate: Leak Time-to-OOM & Bisection Bound',
          subtitle: 'Predicting when a tiny per-request leak pages you at 3 AM',
          tag: 'Capacity Math',
          visual: (
            <Derivation
              title="Time-to-OOM From a Per-Request Memory Leak"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Variables',
                  tex: 'M_{\\text{avail}} = \\text{RAM headroom (B)}, \\quad b = \\text{leaked B/req}, \\quad \\lambda = \\text{req/s}',
                  note: 'Example: M_avail = 4 GiB (4 × 10^9 B), b = 4 KiB per failing request, λ = 50 failing req/s.',
                },
                {
                  label: 'Leak Rate & Time-to-OOM',
                  tex: 'R_{\\text{leak}} = b \\cdot \\lambda, \\qquad T_{\\text{OOM}} = \\frac{M_{\\text{avail}}}{b \\cdot \\lambda}',
                  note: 'R_leak = 4,096 × 50 ≈ 200 KiB/s (720 MB/hour!). T_OOM ≈ 4×10^9 / (2×10^5) ≈ 20,000 s ≈ 5.5 hours.',
                },
                {
                  label: 'Why Low-Traffic Staging Misses It',
                  tex: '\\lambda_{\\text{staging}} = 0.1\\text{ req/s} \\implies T_{\\text{OOM, staging}} \\approx 115\\text{ days!}',
                  note: 'A leak that crashes production twice a day looks completely invisible in staging unless caught by LeakSanitizer/ASan in automated tests.',
                },
              ]}
            />
          ),
          notes: (
            <p>That 500× traffic ratio between production and staging explains why <strong>automated leak detectors in CI</strong> (ASan/LSan, soak tests tracking heap slope) matter far more than waiting to &ldquo;see if staging crashes.&rdquo;</p>
          ),
        },
        {
          id: 'pf8-sota-check',
          title: '2024–2026 SOTA, Blameless Postmortems & Quick Check',
          subtitle: 'Time-travel debugging, hardware tagging, and learning from every outage',
          tag: 'SOTA + Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 State of the Art">
                <strong>Time-travel debugging (<code className="mono">rr</code> on Linux):</strong> records a nondeterministic race once so you can literally step <em>backward</em> in gdb from the crash straight to its root cause. <strong>ARM MTE &amp; HWASan</strong> embed 4-bit pointer tags in hardware for near-production UAF/overflow detection. Pair incidents with a <strong>blameless postmortem</strong> (timeline, root mechanism, detection gap, concrete prevention action — never &ldquo;be more careful next time&rdquo;).
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A container crashes repeatedly with exit code 137 after RSS memory rises smoothly from 400 MB to 4.0 GB over 6 hours. Which diagnosis & next step is BEST?"
                  options={[
                    { id: 'a', label: 'Exit 137 = SIGKILL (128+9), strongly indicating an OOM kill from a steady leak or unbounded cache; profile heap allocations / run LeakSanitizer' },
                    { id: 'b', label: 'Exit 137 = division by zero; replace all integers with floats' },
                    { id: 'c', label: 'Exit 137 = DNS timeout; increase TCP retry count to 10' },
                    { id: 'd', label: 'Exit 137 = syntax error; run a linter' },
                  ]}
                  correctId="a"
                  explanation="Exit code 137 equals 128 + 9 (SIGKILL). Combined with monotonic RSS growth up to the container's 4 GB limit, this is the textbook signature of an OOM kill driven by a memory leak or unbounded in-memory cache."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p><strong>Remember the golden rule of postmortems:</strong> treat every incident as a missing guardrail in the system, not a human mistake. Add the invariant check, regression test, sanitizer job, or resource limit that makes the entire bug class impossible to ship again.</p>
          ),
        },
      ],
    },
  ],
};
