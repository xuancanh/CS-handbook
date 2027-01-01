import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function InterleavingWindowSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of sequential fast-path execution in unit tests versus interleaved load-add-store race in production"
    >
      {/* Left: Unit Test Fast-Path */}
      <rect x="12" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Typical Unit Test (99.9% Pass — False Confidence)
      </text>
      <text x="28" y="49" fontSize="9.8" fill="var(--text-muted)">
        Thread T1 finishes in ~5 ns before Operating System (OS) wakes T2
      </text>

      <rect x="28" y="66" width="166" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="111" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1: load(0) -&gt; store(1)
      </text>
      <text x="111" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        t = 0..5 ns (uncontended)
      </text>

      <rect x="206" y="66" width="176" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="294" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2: load(1) -&gt; store(2)
      </text>
      <text x="294" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        t = 400 ns (thread spawn done)
      </text>

      <rect x="28" y="128" width="354" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="205" y="151" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        assert_eq!(counter, 2) PASSES 10,000x locally
      </text>
      <text x="205" y="170" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Tiny race window stays hidden behind thread-creation latency
      </text>

      {/* Right: Production Multicore Contention */}
      <rect x="422" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="438" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Multicore Production Contention (Lost Update Race)
      </text>
      <text x="438" y="49" fontSize="9.2" fill="var(--text-muted)">
        Core 0 &amp; Core 1 overlap load-to-store windows simultaneously
      </text>

      <rect x="438" y="64" width="168" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="522" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 (T1): load(0)
      </text>

      <rect x="488" y="96" width="168" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="572" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 (T2): load(0) -&gt; store(1)
      </text>

      <rect x="614" y="64" width="178" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="703" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T1: store(1) [CLOBBER!]
      </text>

      <rect x="438" y="136" width="354" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="615" y="157" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Final counter = 1 (Silent Data Corruption!)
      </text>
      <text x="615" y="174" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        No crash; C/C++/Rust treats data races as Undefined Behavior (UB)
      </text>
    </svg>
  );
}

function TsanShadowMemorySvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ThreadSanitizer mapping an 8-byte application word to four 64-bit shadow cells storing Thread ID, vector-clock epoch, byte mask, and access type"
    >
      <defs>
        <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--text)">
        ThreadSanitizer (TSan) v2/v3 Shadow Mapping &amp; Vector-Clock Comparison
      </text>

      {/* App Memory */}
      <rect x="26" y="48" width="210" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="131" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        App Word (8 Bytes)
      </text>
      <text x="131" y="89" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        addr: 0x7f10_0040
      </text>
      <text x="131" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        e.g., cache.ready @ offset +0
      </text>

      <line x1="236" y1="84" x2="282" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <text x="259" y="74" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MemToShadow
      </text>

      {/* 4 Shadow Cells */}
      <rect x="286" y="42" width="290" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="431" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        4 Shadow Slots (4 × 64-bit = 32B)
      </text>

      <rect x="302" y="72" width="258" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="431" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 0: [Thread ID (TID)=T1 | clk=42 | WRITE]
      </text>

      <rect x="302" y="110" width="258" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="431" y="127" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Slot 1: [TID=T3 | Epoch=19 | 4B | READ]
      </text>

      <rect x="302" y="142" width="258" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="431" y="158" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Slot 2 &amp; 3: [empty / evict random on full]
      </text>

      {/* HB Check */}
      <line x1="576" y1="88" x2="606" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts-arr)" />
      <rect x="610" y="42" width="184" height="136" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="702" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T2 Read @ T2@9 Check
      </text>
      <text x="702" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Is Epoch 42 &lt;= V_T2[T1]?
      </text>
      <text x="702" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        V_T2[T1] = 15 &lt; 42 -&gt; NO!
      </text>
      <text x="702" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Byte ranges overlap &amp; 1 write
      </text>
      <text x="702" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Emit: WARNING data race!
      </text>
    </svg>
  );
}

function TenantMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-tenant security assertion matrix testing Anonymous, Tenant A, and Tenant B callers against IDOR, SSRF, and RBAC endpoints"
    >
      <rect x="10" y="8" width="800" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Security Matrix: Tenant Isolation, IDOR, SSRF &amp; Role-Based Access Control (RBAC)
      </text>

      {/* Column Headers */}
      <text x="115" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Caller Identity
      </text>
      <text x="305" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GET /invoices/A_1
      </text>
      <text x="475" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GET /invoices/B_9 (IDOR)
      </text>
      <text x="645" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        POST /hooks (169.254/SSRF)
      </text>
      <text x="760" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        DELETE /org
      </text>

      {/* Row 1: Anon */}
      <rect x="24" y="64" width="180" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="114" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Anon (No JSON Web Token)</text>
      <rect x="220" y="64" width="170" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="305" y="84" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">Assert 401 Unauth</text>
      <rect x="400" y="64" width="150" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="475" y="84" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">Assert 401 Unauth</text>
      <rect x="560" y="64" width="170" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="645" y="84" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">Assert 401 Unauth</text>
      <rect x="738" y="64" width="58" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="767" y="84" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">401</text>

      {/* Row 2: Tenant A Member */}
      <rect x="24" y="106" width="180" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="114" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Tenant A · Member</text>
      <rect x="220" y="106" width="170" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="305" y="126" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">Assert 200 OK ✓</text>
      <rect x="400" y="106" width="150" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="475" y="126" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Assert 403/404!</text>
      <rect x="560" y="106" width="170" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="645" y="126" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Assert 400 Egress Block</text>
      <rect x="738" y="106" width="58" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="767" y="126" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">403</text>

      {/* Row 3: Tenant A Admin */}
      <rect x="24" y="148" width="180" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="114" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Tenant A · Admin</text>
      <rect x="220" y="148" width="170" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="305" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">Assert 200 OK ✓</text>
      <rect x="400" y="148" width="150" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="475" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Assert 403/404!</text>
      <rect x="560" y="148" width="170" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="645" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Assert 400 Rebind Block</text>
      <rect x="738" y="148" width="58" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="767" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">204</text>
    </svg>
  );
}

const TSAN_INSTRUMENT_CODE = `// Compiler emits __tsan_write / __tsan_read before every non-atomic access
void publish_flag(struct Cache *c) {
    c->payload = 42;
    __tsan_write4(&c->payload);      // records [T1, clk=V_T1[T1], WRITE]
    c->ready = true;                 // BUG: plain write, no Release!
    __tsan_write1(&c->ready);
}

int read_flag(struct Cache *c) {
    __tsan_read1(&c->ready);         // checks: write_epoch <= V_T2[T1] ?
    if (c->ready) {                  // 42 <= 15 is FALSE -> DATA RACE!
        __tsan_read4(&c->payload);
        return c->payload;
    }
    return -1;
}`;

const LOOM_DPOR_CODE = `use loom::sync::atomic::{AtomicUsize, Ordering::Relaxed};
use loom::sync::Arc;
use loom::thread;

#[test]
fn detects_non_atomic_rmw_lost_update() {
    loom::model(|| {
        let count = Arc::new(AtomicUsize::new(0));
        let threads: Vec<_> = (0..2).map(|_| {
            let c = count.clone();
            thread::spawn(move || {
                let v = c.load(Relaxed);     // Loom yields here!
                c.store(v + 1, Relaxed);     // DPOR explores preemption
            })
        }).collect();
        for t in threads { t.join().unwrap(); }
        assert_eq!(count.load(Relaxed), 2);  // Fails on Schedule #2 (1 != 2)
    });
}`;

const SECURITY_MATRIX_CODE = `import pytest

@pytest.mark.parametrize("caller,target_tenant,expected_status", [
    ("anon", "tenant_a", 401),
    ("tenant_a_member", "tenant_a", 200),
    ("tenant_a_member", "tenant_b", 403),   # INC-2024-1042 (synthetic IDOR regression)
    ("tenant_a_admin",  "tenant_b", 403),   # Cross-tenant admin boundary
])
def test_invoice_download_isolation(api_client, caller, target_tenant, expected_status):
    res = api_client.as_actor(caller).get(f"/v1/invoices/{target_tenant}_inv_99")
    assert res.status_code == expected_status

@pytest.mark.parametrize("blocked_url", [
    "http://169.254.169.254/latest/meta-data/", # AWS/GCP IMDS metadata IP
    "http://127.0.0.1:6379/",                   # Loopback Redis port probe
    "http://[::ffff:169.254.169.254]/",         # IPv4-mapped IPv6 bypass
])
def test_webhook_ssrf_egress_guard(api_client, blocked_url):
    res = api_client.as_actor("tenant_a_admin").post("/v1/webhooks", json={"url": blocked_url})
    assert res.status_code == 400 and "private_ip_blocked" in res.text`;

export const concurrencySanitizersAndSecurityRegressionTopic: Topic = {
  id: 'concurrency-sanitizers-security-regression',
  number: '7.1',
  title: 'Concurrency Testing (TSan / Loom) & Automated Security Regression',
  summary:
    'Why standard unit tests miss 99.9% of data races, ThreadSanitizer (TSan) shadow memory and vector clocks, ASan/UBSan/MSan trade-offs, Loom/CHESS/Shuttle stateless model checking via Dynamic Partial Order Reduction (DPOR), and automated CVE/IDOR/SSRF regression suites with SAST/DAST/SBOM gates.',
  status: 'ready',
  sections: [
    {
      id: 'why-unit-tests-miss-races',
      number: '7.1.1',
      title: 'Why Unit Tests Pass on Data Races & Concurrency Combinatorics',
      depth: 'concept',
      summary:
        'Understand the formal definition of a data race, trace a 2-thread lost update by hand, derive the factorial interleaving explosion bound, and see why uncontended laptop unit tests pass 99.9% of runs.',
      prerequisites: ['testing-02-pbt-fuzzing', 'testing-03-dst-chaos'],
      terms: ['Data Race', 'Happens-Before (HB)', 'Heisenbug', 'Interleaving Explosion'],
      slides: [
        {
          id: 'why-unit-tests-pass-data-races',
          title: 'Why Unit Tests Pass on Data Races 99.9% of the Time',
          subtitle: 'Uncontended fast-paths, Central Processing Unit (CPU) timing windows, and factorial schedule bounds',
          tag: 'Concept · Section 7.1.1',
          fragments: 2,
          takeaway:
            'Standard unit tests sample only 1 uncontended Operating System (OS) schedule out of (n·k)!/(k!)^n possibilities—making data races pass 99.9% of local runs until multicore production load hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <InterleavingWindowSvg />

              <Fragment index={1}>
                <Derivation
                  title="Schedule Explosion Bound for n Threads × k Steps"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Exact Multinomial Interleaving Count',
                      tex: 'S(n, k) = \\frac{(n \\cdot k)!}{(k!)^n}',
                      note: 'Any n threads each executing k sequential memory accesses can interleave in (nk)! / (k!)^n distinct total orders.',
                    },
                    {
                      label: 'Tiny 2-Thread × 5-Step Function',
                      tex: 'S(2, 5) = \\frac{10!}{(5!)^2} = 252\\text{ schedules}',
                      note: 'Even a 5-line function has 252 schedules—yet an uncontended unit test almost always hits schedule #1 (T1 completes before T2 starts).',
                    },
                    {
                      label: 'Realistic 4-Thread × 10-Step Service Handler',
                      tex: 'S(4, 10) = \\frac{40!}{(10!)^4} \\approx 4.7 \\times 10^{21}\\text{ schedules}',
                      note: 'Randomly repeating unit tests cannot brute-force 10^21 interleavings; you need sanitizer Happens-Before checks or Partial Order Reduction.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Formal Data Race Definition (Happens-Before)">
                  A <strong>data race</strong> occurs when two threads access the same memory location concurrently, at
                  least one access is a write, and no <strong>Happens-Before (HB)</strong> synchronization edge (mutex,
                  channel, or atomic Release/Acquire) orders them. In C, C++, and Rust, a single data race triggers{' '}
                  <strong>Undefined Behavior (UB)</strong>—allowing compilers to tear reads or hoist loop checks
                  completely out of a loop.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why unit tests deceive teams on concurrent code: thread creation (`pthread_create` or{' '}
                <code>std::thread::spawn</code>) takes microseconds, whereas the child closure executes in nanoseconds.
                On a quiet laptop, Thread 1 routinely finishes its critical update before Thread 2 even enters user code!
              </p>
              <p>
                Furthermore, on strongly ordered x86-64 processors, hardware store buffers preserve Total Store Order
                (TSO), masking missing Acquire/Release fences that later fail violently on weakly ordered ARM64
                production servers (like AWS Graviton or Apple Silicon).
              </p>
            </>
          ),
          references: [
            {
              label: 'Time, Clocks, and the Ordering of Events in a Distributed System',
              authors: 'Leslie Lamport',
              venue: 'Communications of the ACM (Vol. 21, No. 7)',
              year: 1978,
            },
            {
              label: 'Foundations of the C++ Concurrency Memory Model',
              authors: 'Hans-J. Boehm & Sarita V. Adve',
              venue: 'ACM SIGPLAN PLDI',
              year: 2008,
            },
          ],
        },
        {
          id: 'hand-trace-lost-update',
          title: 'Worked Trace: The 2-Thread Lost Update & Heisenbug Trap',
          subtitle: 'Hand-tracing registers, store overwrites, and why printf() masks concurrency bugs',
          tag: 'Basics · Section 7.1.1',
          fragments: 1,
          takeaway:
            'A non-atomic increment compiles to three separate instructions (load, add, store); preemption between load and store silently clobbers sibling writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Hand Trace: Non-Atomic `counter += 1` Across Thread T1 and Thread T2 (Init = 0)"
                columns={['Register / Memory', 'Value', 'Transition']}
                steps={[
                  {
                    label: '1. Initial State',
                    summary: 'Shared `counter = 0`; both threads enter `increment()`.',
                    status: 'normal',
                    state: { T1_Reg: '—', T2_Reg: '—', Shared_Mem: '0', Note: 'Clean start' },
                  },
                  {
                    label: '2. T1 Load',
                    summary: 'T1 executes `mov eax, [counter]` into private register.',
                    status: 'normal',
                    state: { T1_Reg: '0', T2_Reg: '—', Shared_Mem: '0', Note: 'T1 preempted!' },
                  },
                  {
                    label: '3. T2 Load + Add + Store',
                    summary: 'T2 reads `0`, adds `1`, and writes `1` to `Shared_Mem`.',
                    status: 'normal',
                    state: { T1_Reg: '0 (stale!)', T2_Reg: '1', Shared_Mem: '1', Note: 'T1 still holds 0' },
                  },
                  {
                    label: '4. T1 Add + Store (Clobber)',
                    summary: 'T1 resumes with stale `T1_Reg = 0`, computes `0 + 1 = 1`, overwrites `1`!',
                    status: 'fault',
                    state: { T1_Reg: '1', T2_Reg: '1', Shared_Mem: '1 (LOST!)', Note: 'Expected 2, got 1' },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="The Observer Effect (Heisenbug) of Print Debugging">
                  Inserting <code>printf()</code> or <code>println!()</code> inside <code>increment()</code> acquires an
                  internal <code>stdout</code> mutex and issues an OS <code>write()</code> syscall—acting as an
                  unintended barrier that serializes T1 and T2 and makes the race vanish whenever you try to inspect it.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 4 rows of the <code>StateTrace</code> table above from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Initial State:</strong> Shared memory holds <code>0</code>.
                </li>
                <li>
                  <strong>T1 Load:</strong> Thread 1 loads <code>0</code> into its private CPU register and is
                  immediately preempted by the OS scheduler before storing.
                </li>
                <li>
                  <strong>T2 Load + Add + Store:</strong> Thread 2 reads <code>0</code>, computes <code>1</code>, and
                  writes <code>1</code> back to memory—while <code>T1_Reg</code> still holds stale <code>0</code>!
                </li>
                <li>
                  <strong>T1 Clobber:</strong> Thread 1 resumes, computes <code>0 + 1 = 1</code>, and overwrites
                  memory with <code>1</code> instead of <code>2</code>. Notice why adding <code>printf()</code> hides
                  this bug: printing acquires a <code>stdout</code> mutex that forces T1 and T2 to take turns!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fixing-race-mutex-vs-atomic',
          title: 'Worked Fix: Establishing Happens-Before Edges via Atomics & Mutexes',
          subtitle: 'Hand-tracing how AtomicUsize::fetch_add and Mutex serialize conflicting memory accesses',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Only explicit synchronization primitives (Mutexes or atomic Read-Modify-Write operations) create Happens-Before edges and eliminate hardware load-store tearing.',
          visual: (
            <CodeWalkthrough
              title="Racy Non-Atomic Increment vs. Atomic RMW & Mutex Synchronization"
              filename="counter_fix.rs"
              language="rust"
              code={`use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Mutex;

// BUGGY: two threads calling load + store lose updates & trigger UB!
fn racy_inc(c: &AtomicUsize) {
    let cur = c.load(Ordering::Relaxed);
    c.store(cur + 1, Ordering::Relaxed);   // Interleaves between load & store!
}

// FIX A: single hardware atomic Read-Modify-Write (lock xadd / ldaddal)
fn atomic_inc(c: &AtomicUsize) {
    c.fetch_add(1, Ordering::AcqRel);      // Indivisible + orders adjacent memory!
}

// FIX B: Mutex establishes Happens-Before unlock -> lock edge
fn mutex_inc(m: &Mutex<usize>) {
    let mut guard = m.lock().unwrap();
    *guard += 1;
}`}
              steps={[
                {
                  title: '1. Split Load + Store Leaves a Preemption Window',
                  lines: [5, 6, 7],
                  tag: 'Broken RMW',
                  explanation:
                    'Even using AtomicUsize, splitting load() and store(cur + 1) into two separate calls allows T2 to load the same value before T1 stores.',
                },
                {
                  title: '2. Hardware Atomic Read-Modify-Write (fetch_add)',
                  lines: [11, 12],
                  tag: 'Atomic RMW',
                  explanation:
                    'fetch_add(1, AcqRel) compiles to an indivisible hardware instruction (x86 lock xadd / ARM64 ldaddal) so no thread can observe the intermediate state.',
                },
                {
                  title: '3. Mutex Unlock Happens-Before Next Lock',
                  lines: [16, 17, 18],
                  tag: 'Happens-Before',
                  explanation:
                    'Dropping the MutexGuard at the end of scope creates a strict Happens-Before edge to the next thread acquiring m.lock()—protecting multi-field invariants too.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through lines 5–18 carefully. A common misconception is that wrapping a counter in{' '}
                <code>AtomicUsize</code> automatically eliminates logic races: <code>racy_inc</code> uses atomics yet
                still drops updates because <code>load()</code> and <code>store()</code> are two separate operations!
                <code>fetch_add</code> makes the increment indivisible, while a <code>Mutex</code> creates a{' '}
                <strong>Happens-Before</strong> edge across unlock-to-lock for multi-variable state. Next, Section 7.1.2
                shows how <strong>TSan</strong> and <strong>Loom</strong> verify these synchronization edges automatically.
              </p>
            </>
          ),
        },
        {
          id: 'check-data-race-basics',
          title: 'Diagnostic Check: Why Naive Concurrency Unit Tests Stay Green',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Passing 10,000 uncontended unit runs proves only that one fast-path interleaving works—not that all (nk)!/(k!)^n schedules are race-free.',
          visual: (
            <CheckQuestion
              scenario="A Go backend service maintains a shared map/counter updated by two goroutines without a mutex or atomic primitive. On the developer’s laptop, `go test ./...` passes 10,000 iterations in a row. On an 8 virtual Central Processing Unit (vCPU) production Kubernetes pod, billing totals drift downward by 2%."
              prompt="Why did 10,000 plain unit-test runs pass despite containing a real data race?"
              options={[
                {
                  id: 'a',
                  label: 'Go unit tests automatically lock all package-level variables during `go test`',
                  detail: 'The Go test runner does not inject hidden mutexes around user data structures.',
                },
                {
                  id: 'b',
                  label: 'Uncontended fast-path execution finishes one goroutine’s tiny read-modify-write window before OS scheduling overlaps them, leaving racy schedules unsampled',
                  detail: 'Without `-race` (TSan) or scheduler preemption, fast threads rarely collide in the same nanosecond window.',
                },
                {
                  id: 'c',
                  label: 'Data races only corrupt memory when two threads run on Linux containers, never on macOS',
                  detail: 'Data races exist on every multicore OS; timing differences merely shift hit probability.',
                },
                {
                  id: 'd',
                  label: 'The compiler removes the race entirely unless `-O0` optimization flags are passed',
                  detail: 'Higher optimizations often worsen data races by hoisting loads or tearing accesses.',
                },
              ]}
              correctId="b"
              explanation="Plain unit tests sample a tiny slice of the (n·k)!/(k!)^n interleaving space—usually the uncontended fast path where goroutine 1 finishes before goroutine 2 starts. Running `go test -race` enables ThreadSanitizer vector-clock checking, flagging the missing Happens-Before edge even on a non-overlapping run."
            />
          ),
          notes: (
            <p>
              Remember: concurrency testing must move from &ldquo;did the final assertion fail on this lucky timing?&rdquo;
              to &ldquo;is every shared memory access ordered by a verified Happens-Before edge?&rdquo;
            </p>
          ),
        },
      ],
    },
    {
      id: 'sanitizers-and-stateless-model-checking',
      number: '7.1.2',
      title: 'Dynamic Sanitizers (ASan/UBSan/MSan/TSan) & Loom/DPOR Internals',
      depth: 'internals',
      summary:
        'Examine shadow-memory layouts across ASan, UBSan, MSan, and TSan vector clocks, then explore Stateless Model Checking (Rust Loom, CHESS, AWS Shuttle) via Dynamic Partial Order Reduction (DPOR) and CPU-pinned stress hammers.',
      prerequisites: ['Section 7.1.1 (Data Races & Happens-Before)'],
      terms: [
        'AddressSanitizer (ASan)',
        'UndefinedBehaviorSanitizer (UBSan)',
        'MemorySanitizer (MSan)',
        'ThreadSanitizer (TSan)',
        'Vector Clock',
        'Dynamic Partial Order Reduction (DPOR)',
        'Loom',
      ],
      slides: [
        {
          id: 'sanitizer-suite-comparison',
          title: 'The Dynamic Sanitizer Suite: ASan, UBSan, MSan & TSan',
          subtitle: 'AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), MemorySanitizer (MSan), and ThreadSanitizer (TSan) in Continuous Integration (CI)',
          tag: 'Internals · Section 7.1.2',
          fragments: 1,
          takeaway:
            'Each dynamic sanitizer pairs LLVM compile-time instrumentation with specialized shadow memory: run (ASan + UBSan) in one Continuous Integration (CI) lane and TSan in a dedicated concurrency lane.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="LLVM Dynamic Sanitizer Matrix (Bug Classes, Shadow Encoding & Runtime Cost)"
                columns={['Sanitizer Dimension', 'Mechanism & Cost', 'Transition']}
                steps={[
                  {
                    label: 'AddressSanitizer (ASan)',
                    summary: 'Heap/stack/global Out-of-Bounds (OOB), Use-After-Free (UAF), double free.',
                    status: 'ok',
                    state: {
                      Bug_Class: 'Spatial & temporal memory safety',
                      Shadow_Encoding: '1 shadow byte per 8 app bytes + poisoned redzones',
                      Overhead: '~2x CPU, ~2–3x Random Access Memory (RAM)',
                    },
                  },
                  {
                    label: 'UndefinedBehaviorSanitizer (UBSan)',
                    summary: 'Signed integer overflow, shift >= bitwidth, null deref, misaligned pointer.',
                    status: 'ok',
                    state: {
                      Bug_Class: 'Language Undefined Behavior (UB)',
                      Shadow_Encoding: 'Inline branch checks (no shadow table)',
                      Overhead: '~1.1–1.3x CPU',
                    },
                  },
                  {
                    label: 'MemorySanitizer (MSan)',
                    summary: 'Branching on or outputting uninitialized stack/heap bytes.',
                    status: 'normal',
                    state: {
                      Bug_Class: 'Uninitialized memory reads',
                      Shadow_Encoding: '1:1 bit-level shadow + origin tracking',
                      Overhead: '~3x CPU (needs instrumented libc++)',
                    },
                  },
                  {
                    label: 'ThreadSanitizer (TSan)',
                    summary: 'Unsynchronized concurrent accesses lacking a Happens-Before edge.',
                    status: 'fault',
                    state: {
                      Bug_Class: 'Data races & lock-order inversions',
                      Shadow_Encoding: '4 × 64-bit shadow cells per 8-byte word + vector clocks',
                      Overhead: '~5–15x CPU, ~4x Resident Set Size (RSS) RAM',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="CI Lane Isolation: Why ASan and TSan Cannot Share One Binary">
                  <code>ASan</code>, <code>MSan</code>, and <code>TSan</code> each claim huge fixed virtual-memory shadow
                  regions and incompatible runtime interceptors (`malloc`/`pthread`). Pair{' '}
                  <code>-fsanitize=address,undefined</code> in your memory-safety CI lane and run{' '}
                  <code>-fsanitize=thread</code> (or <code>go test -race</code> / <code>RUSTFLAGS=&quot;-Zsanitizer=thread&quot;</code>)
                  in a separate concurrency lane.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four rows of the LLVM sanitizer matrix top to bottom:
              </p>
              <ul>
                <li>
                  <strong><code>ASan</code> &amp; <code>UBSan</code>:</strong> Pair together in one fast memory-safety CI
                  lane (~2x CPU) to catch Out-of-Bounds writes, Use-After-Free, and signed integer overflow.
                </li>
                <li>
                  <strong><code>MSan</code>:</strong> Uses a 1:1 bit-level shadow map to flag reads from uninitialized
                  memory (~3x CPU, requires an MSan-instrumented standard library).
                </li>
                <li>
                  <strong><code>TSan</code>:</strong> Allocates 4 × 64-bit shadow cells per 8-byte word and tracks
                  vector clocks (~5–15x CPU, ~4x RAM)—so run it in its own dedicated concurrency CI lane rather than
                  combining it with ASan.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'AddressSanitizer: A Fast Address Sanity Checker',
              authors: 'K. Serebryany, D. Bruening, A. Potapenko, D. Vyukov',
              venue: 'USENIX Annual Technical Conference (ATC)',
              year: 2012,
            },
            {
              label: 'MemorySanitizer: Fast Detector of Uninitialized Memory Use in C++',
              authors: 'E. Stepanov & K. Serebryany',
              venue: 'IEEE/ACM CGO',
              year: 2015,
            },
          ],
        },
        {
          id: 'tsan-vector-clocks-internals',
          title: 'ThreadSanitizer (TSan) Internals: Shadow Memory & Vector Clocks',
          subtitle: 'How TSan detects data races in 1 run without waiting for corrupted output',
          tag: 'Internals · Section 7.1.2',
          fragments: 2,
          takeaway:
            'TSan updates per-thread vector clocks on every lock/atomic sync edge and checks whether prior shadow accesses satisfy write_epoch <= V_reader[writer_tid].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TsanShadowMemorySvg />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="TSan Compiler Instrumentation & Vector-Clock Check"
                  filename="tsan_probe.c"
                  language="c"
                  code={TSAN_INSTRUMENT_CODE}
                  steps={[
                    {
                      title: '1. Compiler Instruments Every Memory Access',
                      lines: [3, 4, 5, 6],
                      tag: 'Shadow Write',
                      explanation:
                        'LLVM injects `__tsan_write4` / `__tsan_write1` around plain reads and writes. Writing `c->ready` stamps `[TID=T1, Epoch=V_T1[T1], 1B, WRITE]` into the shadow cell.',
                    },
                    {
                      title: '2. Reader Checks Vector Clock (Not Value!)',
                      lines: [10, 11],
                      tag: 'Happens-Before',
                      explanation:
                        'When Thread T2 calls `__tsan_read1(&c->ready)`, TSan compares the stored writer epoch (42) against `V_T2[T1]` (15). Because `42 > 15`, no Happens-Before edge exists—flagging a data race immediately.',
                    },
                    {
                      title: '3. Fix via Release / Acquire Synchronization',
                      lines: [12, 13],
                      tag: 'Sync Join',
                      explanation:
                        'Making `ready` an atomic with `memory_order_release` (store) and `memory_order_acquire` (load) makes T2 join T1’s vector clock (`V_T2 = max(V_T2, S_ready)`), ordering both `ready` and `payload`.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="FastTrack Epoch Optimization & Zero False Positives">
                  Following Flanagan &amp; Freund&rsquo;s <strong>FastTrack</strong> algorithm, TSan compresses vector
                  clocks into single scalar epochs `(tid, clk)` for exclusive writes and unshared reads, falling back
                  to full vector clocks only on concurrent multi-reader sharing—keeping false positives at zero for
                  standard locks and atomics.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>TsanShadowMemorySvg</code> from left to right alongside <code>tsan_probe.c</code>:
                every 8-byte application word (<code>0x7f10_0040</code>) maps via <code>MemToShadow</code> to four
                64-bit shadow slots recording who last touched each byte slice and at what vector-clock epoch. When T1
                writes <code>c-&gt;ready = true</code>, Slot 0 stamps <code>[TID=T1 | clk=42 | WRITE]</code>. When T2
                later reads <code>c-&gt;ready</code>, TSan checks whether <code>42 &lt;= V_T2[T1]</code>. Because
                T2&apos;s clock for T1 is only <code>15</code> (no Release/Acquire synchronization occurred!), TSan flags
                a data race immediately on that single run—even if no value ever got corrupted! Remember that TSan only
                checks executed paths, so pair it with Fuzzing or Loom for rare error branches.
              </p>
            </>
          ),
          references: [
            {
              label: 'ThreadSanitizer: Data Race Detection in Practice',
              authors: 'K. Serebryany & T. Iskhodzhanov',
              venue: 'Workshop on Binary Instrumentation and Applications (WBIA)',
              year: 2009,
            },
            {
              label: 'FastTrack: Efficient and Precise Dynamic Race Detection',
              authors: 'C. Flanagan & S. N. Freund',
              venue: 'ACM SIGPLAN PLDI',
              year: 2009,
            },
          ],
        },
        {
          id: 'loom-shuttle-dpor-stress',
          title: 'Stateless Model Checking (Loom, CHESS, Shuttle) & Stress Hammers',
          subtitle: 'Dynamic Partial Order Reduction (DPOR) over memory models plus CPU-contention stress loops',
          tag: 'Internals · Section 7.1.2',
          fragments: 2,
          takeaway:
            'Loom, CHESS, and Shuttle prune redundant commuting schedules via DPOR to deterministically hit rare interleavings, while CPU-contention stress loops hammer full services.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Rust Loom: Deterministic DPOR Interleaving Exploration"
                filename="counter_loom_test.rs"
                language="rust"
                code={LOOM_DPOR_CODE}
                steps={[
                  {
                    title: '1. Swap std::sync for Instrumented Loom Primitives',
                    lines: [1, 2, 3],
                    tag: 'Yield Points',
                    explanation:
                      'Loom provides drop-in replacements for `AtomicUsize`, `Mutex`, and `thread::spawn`. Every atomic load/store yields control to Loom’s user-space scheduler.',
                  },
                  {
                    title: '2. DPOR Backtracks Only at Conflicting Accesses',
                    lines: [12, 13],
                    tag: 'DPOR Pruning',
                    explanation:
                      'Instead of testing all permutations blindly, Dynamic Partial Order Reduction (DPOR) tracks read/write dependency edges and injects a preemption between `load(Relaxed)` and `store(Relaxed)`.',
                  },
                  {
                    title: '3. Weak Memory Simulation & Deterministic Failure',
                    lines: [16, 17],
                    tag: 'C11 Memory Model',
                    explanation:
                      'Loom also models store buffers for `Relaxed` / `Acquire` / `Release` loads, catching stale-value reorderings on x86 hosts that would only fail on ARM64 in production.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="research" title="Loom vs. CHESS vs. AWS Shuttle (When to Use Each)">
                  <strong>Loom</strong> (Tokio/Rust) exhaustively explores small primitives (`&lt;= 4` threads) under
                  C11 weak memory rules. <strong>CHESS</strong> (Microsoft) introduced preemptive context-bounding
                  (`k=2` preemptions catch most real bugs). <strong>Shuttle</strong> (Amazon Web Services (`AWS`)
                  Rust) swaps exhaustive DPOR for randomized/stratified schedule search when systems have 10+ threads
                  too large for exhaustive exploration.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Staff CLI Recipe: Stress-Hammer Under CPU Contention">
                  For full-stack integration tests too big for Loom, combine sanitizers with CPU oversubscription and
                  repeated stress loops:{' '}
                  <code>cargo nextest run --stress-count 200</code>,{' '}
                  <code>go test -race -count=100 -cpu=1,2,8 ./...</code>, or{' '}
                  <code>taskset -c 0-1 ./target/release/race_suite</code> to force aggressive OS kernel preemptions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps of <code>counter_loom_test.rs</code>: instead of calling OS threads directly,
                Loom intercepts every <code>load</code>, <code>store</code>, and <code>spawn</code> inside a deterministic
                user-space scheduler. Using <strong>Dynamic Partial Order Reduction (DPOR)</strong>, Loom skips
                redundant permutations of independent operations and backtracks <em>only</em> at conflicting memory
                accesses—forcing a preemption right between T1&apos;s <code>load(Relaxed)</code> and{' '}
                <code>store(Relaxed)</code> and simulating C11 weak-memory store buffers. Because DPOR scales
                exponentially with thread count, keep Loom tests small (<code>2–3</code> threads, <code>2–4</code>{' '}
                ops) and use <strong>Shuttle</strong> or <strong>TSan + stress loops</strong> on full services!
              </p>
            </>
          ),
          references: [
            {
              label: 'Dynamic Partial-Order Reduction for Model Checking Software',
              authors: 'Cormac Flanagan & Patrice Godefroid',
              venue: 'ACM SIGPLAN-SIGACT POPL',
              year: 2005,
            },
            {
              label: 'Finding and Reproducing Heisenbugs in Concurrent Programs (CHESS)',
              authors: 'M. Musuvathi, S. Qadeer, T. Ball, G. Basler, P. A. Nainar, I. Neamtiu',
              venue: 'USENIX OSDI',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-tsan-loom-internals',
          title: 'Diagnostic Check: TSan Vector Clocks vs. Loom DPOR',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'TSan flags missing Happens-Before edges on an observed run; Loom DPOR actively permutes scheduling and weak-memory store buffers across executions.',
          visual: (
            <CheckQuestion
              scenario="A lock-free queue in Rust uses `Acquire`/`Release` atomics, but one rare error path mixes a `Relaxed` load with a `Release` store. Under normal execution on x86-64, T1 and T2 never overlap at that error branch."
              prompt="How do ThreadSanitizer (TSan) and Rust Loom DPOR differ in exposing concurrency bugs?"
              options={[
                {
                  id: 'a',
                  label: 'TSan explores all (n·k)!/(k!)^n thread schedules automatically, while Loom only checks heap buffer overflows',
                  detail: 'TSan inspects a single execution trace; AddressSanitizer checks buffer overflows.',
                },
                {
                  id: 'b',
                  label: 'Loom requires hardware performance counters on ARM64, while TSan only works in Python',
                  detail: 'Loom runs deterministically in user space on any CPU; TSan instruments C/C++/Go/Rust.',
                },
                {
                  id: 'c',
                  label: 'TSan inspects observed accesses in a single run via shadow-memory vector clocks to catch missing Happens-Before edges, whereas Loom deterministically permutes interleavings (and weak-memory store buffers) using DPOR',
                  detail: 'TSan needs a test to reach the racy code path; Loom systematically forces preemptions and reorderings on small primitives.',
                },
                {
                  id: 'd',
                  label: 'Both TSan and Loom must be compiled into the same binary using `-fsanitize=address,thread`',
                  detail: 'ASan and TSan shadow memory layouts conflict and cannot be combined in one binary.',
                },
              ]}
              correctId="c"
              explanation="TSan is a dynamic vector-clock race detector observing the path your test takes: if two threads execute conflicting accesses without a Happens-Before edge, TSan catches it even without a crash—but it cannot force unvisited branches or weak-memory reorderings. Loom replaces atomics/threads with a DPOR model checker that exhaustively permutes schedules and simulates C11 store buffers on compact tests."
            />
          ),
          notes: (
            <p>
              In Staff-level concurrency governance: use <strong>Loom</strong> on core lock-free primitives/ring buffers,{' '}
              <strong>TSan</strong> on every multi-threaded C++/Go/Rust test suite in CI, and{' '}
              <strong>Deterministic Simulation Testing (DST)</strong> for distributed protocols.
            </p>
          ),
        },
      ],
    },
    {
      id: 'security-regression-sast-dast-sbom',
      number: '7.1.3',
      title: 'Security Regression Harnesses, SAST/DAST & SBOM Gates',
      depth: 'mechanism',
      summary:
        'Turn every patched Common Vulnerabilities and Exposures (CVE), auth bypass, IDOR, and SSRF into a permanent CI regression test, verify multi-tenant isolation matrices, and layer SAST (Semgrep), DAST (OWASP ZAP), and SBOM provenance gates.',
      prerequisites: ['Section 7.1.2 (Sanitizers & Model Checking)'],
      terms: [
        'Common Vulnerabilities and Exposures (CVE)',
        'Insecure Direct Object Reference (IDOR)',
        'Server-Side Request Forgery (SSRF)',
        'Static Application Security Testing (SAST)',
        'Dynamic Application Security Testing (DAST)',
        'Software Bill of Materials (SBOM)',
      ],
      slides: [
        {
          id: 'security-regression-harnesses',
          title: 'Security Regression Harnesses & Tenant-Isolation Matrices',
          subtitle: 'Turning Common Vulnerabilities and Exposures (CVE), Insecure Direct Object Reference (IDOR) & Server-Side Request Forgery (SSRF) into permanent Continuous Integration (CI) checks',
          tag: 'Mechanism · Section 7.1.3',
          fragments: 2,
          takeaway:
            'Every security patch must ship with an automated regression test in a tenant-isolation assertion matrix so future refactors cannot silently re-open IDOR, SSRF, or RBAC bypasses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TenantMatrixSvg />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Permanent CVE Regression Harness (IDOR + SSRF)"
                  filename="test_security_regressions.py"
                  language="python"
                  code={SECURITY_MATRIX_CODE}
                  steps={[
                    {
                      title: '1. Cross-Tenant Isolation Matrix (IDOR Defense)',
                      lines: [3, 4, 5, 6, 7, 8, 9, 10, 11],
                      tag: 'CVE Regression',
                      explanation:
                        'Parameterized tests verify every caller role against own-tenant vs foreign-tenant IDs. Even a Tenant A Admin must receive `403` (or `404`) when requesting Tenant B’s invoice.',
                    },
                    {
                      title: '2. SSRF Egress & IPv6-Mapped Bypass Guards',
                      lines: [13, 14, 15, 16, 17, 18, 19, 20],
                      tag: 'SSRF Defense',
                      explanation:
                        'Regression payloads cover not just `169.254.169.254` (cloud metadata) and `127.0.0.1`, but also IPv4-mapped IPv6 (`[::ffff:169.254.169.254]`) and redirect/DNS-rebinding traps.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="The Post-Incident Rule: Failing-Before, Passing-After Security Test">
                  During any security incident or bug-bounty fix, require a pull request check proving the new{' '}
                  <strong>Insecure Direct Object Reference (IDOR)</strong>,{' '}
                  <strong>Server-Side Request Forgery (SSRF)</strong>, or{' '}
                  <strong>Role-Based Access Control (RBAC)</strong> test fails against the parent commit and passes
                  after the fix. Tag tests with the <code>CVE</code> or incident ID so nobody accidentally deletes them.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why unit tests alone miss authorization bugs: a typical unit test mocks{' '}
                <code>current_user = User(id=1)</code> and fetches <code>invoice(id=1)</code>—testing the{' '}
                <em>happy path</em> while never attempting <code>tenant_a</code> reading <code>tenant_b</code>.
              </p>
              <p>
                Building a declarative <strong>tenant-isolation matrix</strong> that automatically iterates every new
                Application Programming Interface (API) route across <code>Anonymous</code>, <code>Tenant A</code>, and{' '}
                <code>Tenant B</code> prevents newly added endpoints from shipping without ownership guards.
              </p>
            </>
          ),
          references: [
            {
              label: 'OWASP API Security Top 10 (API1 Broken Object Level Authorization & API7 SSRF)',
              authors: 'OWASP Foundation',
              venue: 'owasp.org',
              year: 2023,
            },
          ],
        },
        {
          id: 'sast-dast-sbom-gates',
          title: 'Layered CI Security Gates: SAST, DAST & SBOM Policy',
          subtitle: 'Static Application Security Testing (SAST via Semgrep), Dynamic Application Security Testing (DAST via OWASP ZAP), and Software Bill of Materials (SBOM)',
          tag: 'Staff App · Section 7.1.3',
          fragments: 1,
          takeaway:
            'Combine fast Abstract Syntax Tree (AST) SAST taint rules on PRs, ephemeral DAST scans on staging, and CycloneDX/SPDX SBOM CVE gates—curating rules to avoid alert fatigue.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. SAST (Semgrep / CodeQL)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Parses code into an <strong>Abstract Syntax Tree (AST)</strong> and tracks dataflow from untrusted
                    Hypertext Transfer Protocol (HTTP) inputs to dangerous Structured Query Language (SQL), shell, or
                    Uniform Resource Locator (URL) sinks. Runs in seconds per Pull Request (PR) without executing the app.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. DAST (OWASP ZAP / Nuclei)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Uses Open Worldwide Application Security Project (OWASP) Zed Attack Proxy (ZAP) over live HTTP—catching
                    Cross-Origin Resource Sharing (CORS) wildcards, missing <code>HttpOnly</code> cookie flags, auth
                    session bugs, and reverse-proxy path normalization gaps invisible to static inspection.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. SBOM &amp; Dependency Gates
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Generates <code>CycloneDX</code> / System Package Data Exchange (<code>SPDX</code>) Software Bill
                    of Materials (SBOM) manifests (<code>Syft</code>) and gates releases against Open Source
                    Vulnerabilities (OSV) via <code>osv-scanner</code>, <code>cargo-deny</code>, or <code>Grype</code>.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="High False-Positive SAST Rules Create Bypass Culture">
                  Enabling hundreds of un-tuned regex rules in blocking CI mode trains engineers to sprinkle{' '}
                  <code>// nosemgrep</code> everywhere. Gate PRs strictly on high-signal taint rules and custom
                  org invariants (e.g., forbidding raw <code>requests.get(user_url)</code> outside the SSRF-safe HTTP
                  client), and route low-confidence findings to security triage.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three columns above across the software lifecycle: (1) <strong>SAST</strong> (Semgrep/CodeQL)
                parses Abstract Syntax Trees statically on every PR to catch tainted dataflows in seconds; (2)
                <strong>DAST</strong> (OWASP ZAP) probes running staging HTTP endpoints to catch CORS wildcards, missing
                cookie flags, and proxy routing bugs invisible in source code alone; and (3) <strong>SBOM gates</strong>{' '}
                (CycloneDX/SPDX + <code>osv-scanner</code>) block releases containing known vulnerable third-party
                dependencies. Pair all three with the business-logic Tenant-Isolation Matrix from Slide 1 so
                authorization regressions cannot slip through.
              </p>
            </>
          ),
          references: [
            {
              label: 'Finding Security Vulnerabilities in Java Applications with Static Analysis',
              authors: 'V. Benjamin Livshits & Monica S. Lam',
              venue: 'USENIX Security Symposium',
              year: 2005,
            },
            {
              label: 'The Minimum Elements For a Software Bill of Materials (SBOM)',
              authors: 'NTIA / U.S. Department of Commerce',
              venue: 'ntia.gov',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-security-regression-gates',
          title: 'Diagnostic Check: Choosing the Right Security Gate for IDOR',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Generic SAST syntax scanners cannot infer multi-tenant ownership rules; parameterized tenant-isolation regression tests enforce business authorization continuously.',
          visual: (
            <CheckQuestion
              scenario="Six months ago, you patched an Insecure Direct Object Reference (IDOR) in `GET /api/v1/reports/{id}` where Tenant A could fetch Tenant B’s report. Today, an engineer adds a new GraphQL field `report(id: ID!)` that calls the underlying repository directly without checking `caller.org_id == report.org_id`."
              prompt="Which CI mechanism catches this reintroduced cross-tenant authorization bypass reliably on the pull request?"
              options={[
                {
                  id: 'a',
                  label: 'A parameterized tenant-isolation security regression matrix asserting 403/404 when Tenant A queries Tenant B resources across REST and GraphQL resolvers',
                  detail: 'Explicitly exercises caller-vs-target tenant boundaries as an automated CI invariant.',
                },
                {
                  id: 'b',
                  label: 'Running an SBOM vulnerability scan (`osv-scanner`) against `package-lock.json`',
                  detail: 'SBOM scanners detect vulnerable third-party libraries, not missing authorization checks in first-party resolvers.',
                },
                {
                  id: 'c',
                  label: 'Compiling the backend with UndefinedBehaviorSanitizer (`UBSan`)',
                  detail: 'UBSan checks language undefined behavior such as signed integer overflow, not authorization logic.',
                },
                {
                  id: 'd',
                  label: 'Increasing unit-test line coverage by mocking the repository to return a Tenant A report for Tenant A',
                  detail: 'Happy-path tests using only Tenant A data never exercise cross-tenant rejection.',
                },
              ]}
              correctId="a"
              explanation="Authorization flaws like IDOR violate application-specific tenant ownership invariants rather than generic syntax patterns or third-party CVE lists. A parameterized tenant-isolation regression harness automatically attempts cross-tenant access (Tenant A token -> Tenant B ID) across endpoints and GraphQL resolvers, catching the missing ownership check pre-merge."
            />
          ),
          notes: (
            <p>
              With concurrency sanitizers/model checking and security regression harnesses in place, Topic 7.2 scales
              these checks across high-velocity CI merge queues, hermetic Bazel caching, and progressive production
              rollouts.
            </p>
          ),
        },
      ],
    },
  ],
};
