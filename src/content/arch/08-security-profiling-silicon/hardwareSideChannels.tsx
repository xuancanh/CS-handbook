import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function SharedLlcLeakSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 820 260"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Two architecturally isolated cores or VMs sharing an inclusive Last-Level Cache slice, enabling microarchitectural timing side channels"
      >
        <defs>
          <marker id="scArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="scArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Core 0: Victim */}
        <rect x="24" y="14" width="330" height="118" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
        <text x="189" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
          Core 0 — Victim Process / Tenant VM A
        </text>
        <rect x="42" y="45" width="294" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="189" y="65" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
          if (secret_bit == 1) load(addr_X)
        </text>
        <rect x="42" y="86" width="138" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="111" y="107" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
          Private L1i / L1d
        </text>
        <rect x="198" y="86" width="138" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="267" y="107" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
          Private L2 Cache
        </text>

        {/* Isolation Wall */}
        <line x1="410" y1="10" x2="410" y2="140" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="6 4" />
        <rect x="358" y="50" width="104" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
        <text x="410" y="68" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
          ISA / MMU / EPT
        </text>
        <text x="410" y="83" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Byte-Level Wall
        </text>

        {/* Core 1: Attacker */}
        <rect x="466" y="14" width="330" height="118" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="631" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
          Core 1 — Attacker Process / Tenant VM B
        </text>
        <rect x="484" y="45" width="294" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
        <text x="631" y="65" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
          t0 = rdtscp(); load(probe); dt = rdtscp()-t0
        </text>
        <rect x="484" y="86" width="138" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="553" y="107" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
          Private L1i / L1d
        </text>
        <rect x="640" y="86" width="138" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="709" y="107" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-secondary)">
          Private L2 Cache
        </text>

        {/* Shared LLC */}
        <rect x="24" y="158" width="772" height="90" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
        <text x="410" y="180" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--warn)">
          Shared Last-Level Cache (L3 LLC — Ring / Mesh Coherent Slices) — NO Architectural Isolation!
        </text>

        <rect x="48" y="193" width="215" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="155" y="210" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
          Flush+Reload (Shared Line)
        </text>
        <text x="155" y="226" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
          L3 Hit ~40 cyc vs. DRAM ~250 cyc
        </text>

        <rect x="298" y="193" width="224" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="410" y="210" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
          Prime+Probe (Shared Set)
        </text>
        <text x="410" y="226" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
          No shared memory · Eviction sets
        </text>

        <rect x="558" y="193" width="215" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="665" y="210" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
          Spectre / Meltdown Exfil
        </text>
        <text x="665" y="226" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
          Transient load leaves LLC footprint
        </text>

        {/* Bidirectional flow arrows */}
        <path d="M 189 132 L 189 156" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#scArrowBlue)" />
        <path d="M 631 156 L 631 132" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#scArrowRed)" />
      </svg>

      {/* First-principles 4-ingredient threat model + Side vs Covert Channel strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.45rem',
        }}
      >
        {[
          { num: '1', title: 'Shared State', desc: 'LLC, BTB, ports, or DRAM row buffers', tone: 'var(--warn)' },
          { num: '2', title: 'Secret Modulation', desc: 'Victim branch or load depends on key', tone: 'var(--accent)' },
          { num: '3', title: 'Fine Timer', desc: 'rdtscp (~1 cyc) or counting thread', tone: 'var(--danger)' },
          { num: '4', title: 'Usable SNR', desc: '6× L3/DRAM gap beats background noise', tone: 'var(--purple)' },
        ].map((item) => (
          <div
            key={item.num}
            className="panel-box"
            style={{ padding: '0.45rem 0.6rem', borderTop: `2.5px solid ${item.tone}` }}
          >
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: item.tone }}>
              {item.num}. {item.title}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.35 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HugePageLlcMappingVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <Fragment index={0}>
        <BitField
          title="48-Bit Address Breakdown Under a 2 MiB Huge Page (Why Attacker VA Leaks LLC Set Index)"
          wordWidthLabel="48-bit x86-64 address"
          defaultSelectedId="set-index"
          segments={[
            {
              id: 'pfn-tag',
              bits: '47:21',
              name: '2 MiB Page Frame Tag (Translated)',
              value: 'VA ≠ PA',
              widthWeight: 2.3,
              tone: 'danger',
              description:
                'Translated by the MMU page tables and hypervisor EPT/NPT. An unprivileged guest VM cannot read these physical bits (Linux restricted /proc/self/pagemap to CAP_SYS_ADMIN in kernel 4.0).',
              hardwareEffect: 'High physical address bits also participate in the undocumented XOR slice hash.',
            },
            {
              id: 'slice-bits',
              bits: '20:17',
              name: 'Upper Page Offset',
              value: 'VA == PA',
              widthWeight: 1.2,
              tone: 'purple',
              description:
                'Preserved verbatim across VA → PA translation inside any 2 MiB (2²¹ B) huge page! Gives the attacker 4 free physical bits above the LLC set index to vary slice-hash inputs systematically.',
              hardwareEffect: 'Combined with bits [47:21] by hardware XOR logic to pick one LLC slice per core.',
            },
            {
              id: 'set-index',
              bits: '16:6',
              name: 'LLC Set Index (2,048 Sets)',
              value: 'VA == PA',
              widthWeight: 1.8,
              tone: 'ok',
              description:
                'With 4 KiB pages (VA[11:0] == PA[11:0]), bits [16:12] are scrambled by OS page translation. With a 2 MiB huge page, ALL 11 set-index bits [16:6] are identical in virtual and physical space!',
              hardwareEffect: 'Attacker picks addresses spaced by 128 KiB (2¹⁷ B) to guarantee identical LLC Set S.',
            },
            {
              id: 'line-offset',
              bits: '5:0',
              name: 'Cache Line Offset',
              value: '64 B',
              widthWeight: 1.0,
              tone: 'accent',
              description:
                'Selects the byte inside a 64-byte cache line (2⁶ = 64 B). Always identical between virtual and physical addresses regardless of page size.',
              hardwareEffect: 'Fixed 64 B spatial resolution of cache line fills and evictions.',
            },
          ]}
        />
      </Fragment>

      <Fragment index={1}>
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderLeft: '3px solid var(--purple)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--purple)', marginBottom: '0.2rem' }}>
              Why Linked Pointer-Chasing (<code>p = *p</code>)?
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Walking a regular array lets the Out-of-Order core overlap 10+ concurrent loads (Memory-Level Parallelism)
              and triggers the hardware stride prefetcher — washing out the timing signal. Chasing randomized pointers
              creates a strict data dependency so every cache line is timed sequentially!
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderLeft: '3px solid var(--warn)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--warn)', marginBottom: '0.2rem' }}>
              Why Probe in Reverse Order (Avoids Self-Eviction)?
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Suppose Prime loads lines <code>0 → 1 → … → 15</code> and the victim evicts the oldest line (<code>0</code>).
              If Probe walks forward starting at <code>0</code>, reloading <code>0</code> evicts <code>1</code>, reloading{' '}
              <code>1</code> evicts <code>2</code> — causing 16 false misses! Probing backwards (<code>15 → … → 0</code>){' '}
              hits the 15 resident lines first and isolates the single evicted line.
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function IntelCatWayMaskSvg() {
  const ways = Array.from({ length: 12 }, (_, i) => i);
  const rows = [
    {
      clos: 'CLOS 0 (OS / Default)',
      mask: '0xFFF',
      bits: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      tone: 'var(--text-muted)',
      soft: 'var(--bg-subtle)',
    },
    {
      clos: 'CLOS 1 (Crypto / Latency-Critical)',
      mask: '0x00F',
      bits: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      tone: 'var(--ok)',
      soft: 'var(--ok-soft)',
    },
    {
      clos: 'CLOS 2 (Untrusted Tenant VM / Batch)',
      mask: '0xFF0',
      bits: [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
      tone: 'var(--warn)',
      soft: 'var(--warn-soft)',
    },
  ];

  return (
    <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
        <div className="panel-box-title" style={{ margin: 0 }}>
          Intel CAT (Cache Allocation Technology) — 12-Way LLC Way-Bitmask Partitioning
        </div>
        <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          MSR IA32_L3_MASK_n · Linux resctrl (/sys/fs/resctrl)
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="state-trace-table">
          <thead>
            <tr>
              <th>Class of Service (CLOS)</th>
              <th>Bitmask</th>
              {ways.map((w) => (
                <th key={w} style={{ textAlign: 'center', padding: '0.4rem 0.3rem' }}>
                  W{11 - w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.clos}>
                <td style={{ fontWeight: 600, fontSize: '0.8rem' }}>{r.clos}</td>
                <td className="mono" style={{ fontWeight: 700, color: r.tone }}>
                  {r.mask}
                </td>
                {r.bits.map((bit, idx) => (
                  <td
                    key={idx}
                    style={{
                      textAlign: 'center',
                      padding: '0.38rem 0.25rem',
                      background: bit ? r.soft : 'transparent',
                      color: bit ? r.tone : 'var(--text-faint)',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: bit ? 750 : 400,
                      borderLeft: '1px solid var(--border)',
                    }}
                  >
                    {bit}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        <strong>Zero Way Overlap between CLOS 1 (<code>0x00F</code>) and CLOS 2 (<code>0xFF0</code>):</strong>{' '}
        Hardware LLC fill logic restricts every cache line allocated by CLOS 2 strictly to Ways 4–11. An untrusted
        tenant running Prime+Probe or a streaming video encoder cannot evict a single line belonging to CLOS 1 in Ways
        0–3 — simultaneously solving <strong>cross-tenant LLC Prime+Probe</strong> and{' '}
        <strong>noisy-neighbor p99 tail-latency collapse</strong>!
      </div>
    </div>
  );
}

function MicroarchSurfaceAndCiVisual() {
  const channels = [
    {
      scope: 'Same Core (SMT / Hyper-Thread)',
      tone: 'var(--danger)',
      items: [
        { name: 'L1i / L1d / BTB / TAGE', detail: 'Branch-target & L1 timing leaks between sibling threads' },
        { name: 'Execution Port Contention', detail: 'PortSmash: ALU/multiplier port queuing leaks branch paths' },
        { name: 'MDS (Microarch. Data Sampling)', detail: 'ZombieLoad / RIDL leak in-flight LFB/Store-Buffer bytes' },
      ],
    },
    {
      scope: 'Cross-Core / Same Socket',
      tone: 'var(--warn)',
      items: [
        { name: 'L3 LLC & Ring/Mesh Bus', detail: 'Flush+Reload, Prime+Probe, interconnect congestion timing' },
        { name: 'DRAMA (DRAM Row Buffers)', detail: 'Same-bank row-hit (~40 ns) vs. row-conflict (~70 ns) timing' },
        { name: 'Hertzbleed (DVFS Frequency)', detail: 'Data-dependent power draw throttles CPU clock frequency!' },
      ],
    },
    {
      scope: 'Speculative & Hardware Prefetchers',
      tone: 'var(--purple)',
      items: [
        { name: 'Spectre / Meltdown', detail: 'Transient loads encode secrets into LLC state before ROB squash' },
        { name: 'DMP (Augury / GoFetch)', detail: 'Data Memory-Dependent Prefetcher dereferences secret values!' },
        { name: 'Hardware Mitigations', detail: 'ARM PSTATE.DIT & Intel IA32_UARCH_MISC_CTL.DOITM' },
      ],
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <Fragment index={0}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.55rem',
          }}
        >
          {channels.map((col) => (
            <div
              key={col.scope}
              className="panel-box"
              style={{ borderTop: `3px solid ${col.tone}`, padding: '0.6rem 0.7rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 750, color: col.tone }}>{col.scope}</div>
              {col.items.map((it) => (
                <div
                  key={it.name}
                  style={{
                    padding: '0.35rem 0.48rem',
                    borderRadius: 'var(--radius-xs)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text)' }}>{it.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>{it.detail}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Fragment>

      {/* CI Constant-Time Verification Strip */}
      <Fragment index={1}>
        <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.6rem 0.8rem' }}>
          <div style={{ fontSize: '0.79rem', fontWeight: 750, color: 'var(--ok)', marginBottom: '0.3rem' }}>
            How Production Crypto Teams Verify Constant-Time Invariants in CI (BoringSSL / OpenSSL / libsodium)
          </div>
          <div className="lab-grid-2">
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <strong>1. Dynamic Taint Analysis (<code>ctgrind</code> / Valgrind):</strong> Mark secret key buffers with{' '}
              <code>VALGRIND_MAKE_MEM_UNDEFINED</code>. Valgrind immediately aborts CI if <em>any</em> branch condition
              or memory index ever depends on a tainted secret byte — catching compiler-reintroduced branches!
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              <strong>2. Statistical Timing Tests (<code>dudect</code>, Reparaz et al. DATE 2017):</strong> Runs millions
              of interleaved fixed-vs-random secret inputs on target CPUs and computes Welch’s <em>t</em>-statistic; any{' '}
              <code>|t| &gt; 4.5</code> fails CI by flagging real hardware latency leaks (e.g., variable-time{' '}
              <code>idiv</code> or DMP effects).
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

const CONSTANT_TIME_CRYPTO_CODE = `// ─── 1. VULNERABLE: Secret-Indexed Table Lookup (AES T-Table) ───
// T0 = 256 x 4 B = 1,024 B = 16 cache lines (64 B each) -> idx >> 4 leaks top 4 bits!
uint32_t aes_round_vulnerable(uint8_t s0, uint8_t k0, const uint32_t T0[256]) {
    uint8_t idx = s0 ^ k0;       // Secret-dependent index (0..255)
    return T0[idx];              // Cache line (idx >> 4) leaks 4 key bits per lookup!
}

// ─── 2. VULNERABLE: Secret-Dependent Branch (RSA Square-and-Multiply) ───
// Attacker flushes/probes the 'multiply' instruction cache line or BTB entry!
uint64_t modexp_vulnerable(uint64_t base, uint64_t secret_exp, uint64_t mod) {
    uint64_t acc = 1;
    for (int i = 63; i >= 0; i--) {
        acc = mulmod(acc, acc, mod);
        if ((secret_exp >> i) & 1ULL) {    // SECRET BRANCH -> leaks every exponent bit!
            acc = mulmod(acc, base, mod);
        }
    }
    return acc;
}

// ─── 3. CONSTANT-TIME: Branchless Masked Select (Montgomery Ladder) ───
// Invariant at every step: r1 == (r0 * base) mod m
static inline uint64_t ct_select_u64(uint64_t cond_bit, uint64_t a, uint64_t b) {
    // cond_bit in {0, 1} -> mask is 0x0000...0000 or 0xFFFF...FFFF
    uint64_t mask = -(cond_bit & 1ULL);
    // "+r"(mask): mask is read+written in a register -> compiler cannot infer {0, ~0}!
    __asm__ volatile("" : "+r"(mask));
    return (a & mask) | (b & ~mask);
}

uint64_t modexp_constant_time(uint64_t base, uint64_t secret_exp, uint64_t mod) {
    uint64_t r0 = 1, r1 = base % mod;      // Invariant holds: r1 == r0 * base
    for (int i = 63; i >= 0; i--) {
        uint64_t bit = (secret_exp >> i) & 1ULL;
        uint64_t prod = mulmod(r0, r1, mod);
        uint64_t sq0  = mulmod(r0, r0, mod);
        uint64_t sq1  = mulmod(r1, r1, mod);
        r0 = ct_select_u64(bit, prod, sq0); // bit=0: (r0^2, r0*r1) | bit=1: (r0*r1, r1^2)
        r1 = ct_select_u64(bit, sq1,  prod);
    }
    return r0;
}`;

export const hardwareSideChannelsTopic: Topic = {
  id: 'hardware-side-channels',
  number: '10.1',
  title: 'Microarchitectural Side Channels & Constant-Time Defense',
  summary:
    'Why page tables and hypervisors fail to isolate shared cache timing state, mechanics of Flush+Reload and cross-VM Prime+Probe, Intel CAT hardware partitioning, and constant-time cryptographic engineering.',
  status: 'ready',
  sections: [
    {
      id: 'cache-side-channels-and-constant-time',
      number: '10.1.1',
      title: 'Cache & Microarchitectural Side Channels (Flush+Reload & Prime+Probe)',
      depth: 'internals',
      summary:
        'First-principles side-channel threat model, cycle-accurate Flush+Reload on shared pages, 2 MiB huge-page VA==PA slice mapping, and cross-VM LLC Prime+Probe.',
      prerequisites: [
        'Arch Ch. 4 (Branch Prediction & Speculative Execution)',
        'Arch Ch. 5 (Out-of-Order Execution & ROB)',
        'Arch Ch. 6 (Set-Associative Caches, Inclusive LLCs & Huge Pages)',
        'Arch Ch. 7 (Cache Coherence & MESI)',
      ],
      terms: [
        'side channel',
        'covert channel',
        'Flush+Reload',
        'Prime+Probe',
        'clflush',
        'rdtscp',
        'eviction set',
        'LLC slice',
        '2 MiB huge page',
        'KSM',
      ],
      slides: [
        {
          id: 'microarch-leakage-boundary',
          title: 'The ISA Isolation Illusion: Shared Microarchitectural State',
          subtitle: 'Page tables and hypervisors isolate architectural bytes, but co-resident processes share caches, branch predictors, and execution ports.',
          tag: 'Security Boundary',
          takeaway: 'Architectural isolation prevents reading another tenant’s bytes, but shared cache/BTB timing exposes which addresses and branches they touched.',
          visual: <SharedLlcLeakSvg />,
          terms: ['architectural state', 'microarchitectural state', 'inclusive LLC', 'side channel', 'covert channel'],
          notes: (
            <>
              <p>
                Every modern CPU maintains a strict <strong>ISA contract</strong>: Process A cannot execute a load
                that returns Process B’s private physical RAM — enforced by MMU page tables for processes and by
                second-level hypervisor page tables (Intel <strong>EPT</strong> — Extended Page Tables; AMD{' '}
                <strong>NPT</strong> — Nested Page Tables) for VMs. However, for silicon efficiency, cores share
                extensive <strong>microarchitectural state</strong>:
              </p>
              <ul>
                <li>
                  <strong>Across cores (same socket):</strong> Shared Last-Level Cache (L3 LLC), ring/mesh
                  interconnect, DRAM bank row buffers, and <strong>uncore</strong> resources (all non-core socket
                  logic: L3 slices, memory controllers, and shared voltage/frequency domains).
                </li>
                <li>
                  <strong>Across SMT / Hyper-Threads (same physical core):</strong> Private L1i, L1d, L2, TLBs,
                  Branch Target Buffer (BTB), TAGE direction tables, and execution ports.
                </li>
              </ul>
              <p>
                <strong>Side Channel vs. Covert Channel:</strong> In a <em>side channel</em>, an unwitting victim
                accidentally modulates shared hardware state (e.g., cache lines or branches) based on a secret key,
                and an attacker observes the timing. In a <em>covert channel</em>, a cooperating sender (or a
                speculatively hijacked gadget) intentionally modulates shared state to transmit bits across a
                security boundary to a receiver. Both require the same four ingredients: (1) shared hardware state,
                (2) secret-dependent state modulation, (3) a high-resolution timer, and (4) sufficient signal-to-noise
                ratio (SNR).
              </p>
              <Callout kind="invariant" title="Connection to Speculative Execution (Spectre, Meltdown & MDS)">
                Recall from Chapters 4–5 that an Out-of-Order (OOO) core speculatively executes past mispredicted
                branches or faulting loads and later squashes architectural registers on ROB commit.{' '}
                <strong>Microarchitectural cache fills are NOT rolled back on squash!</strong> Transient execution
                attacks — Spectre v1/v2, Meltdown, and <strong>MDS</strong> (Microarchitectural Data Sampling, such
                as ZombieLoad and RIDL, which leak in-flight Line Fill Buffer / Store Buffer bytes) — rely on the
                exact cache timing channels below (Flush+Reload and Prime+Probe) as their covert exfiltration receiver.
              </Callout>
            </>
          ),
        },
        {
          id: 'flush-and-reload-sequence',
          title: 'Flush+Reload (Yarom & Falkner, USENIX Security 2014)',
          subtitle: 'Sub-cache-line spatial precision across shared read-only pages using unprivileged clflush and serialized rdtscp timing.',
          tag: 'Attack Mechanics',
          takeaway: 'With shared physical memory (libc/libcrypto or Kernel Samepage Merging), clflush + timed reload separates an L3 hit (~40 cyc) from a DRAM miss (~250 cyc) with >99% accuracy.',
          visual: (
            <SequenceDiagram
              title="Flush+Reload Timing Side Channel on a Shared OpenSSL Library Page"
              actors={[
                { id: 'atk', label: 'Attacker (Core 1)', sublabel: 'Maps same libcrypto.so RO' },
                { id: 'llc', label: 'Shared Inclusive L3', sublabel: '64 B Cache Line X' },
                { id: 'vic', label: 'Victim (Core 0)', sublabel: 'Signing with RSA / AES key' },
              ]}
              steps={[
                {
                  from: 'atk',
                  to: 'llc',
                  label: 'Phase 1 (Flush): clflush(addr_X) + mfence',
                  detail:
                    'On x86-64, clflush is unprivileged and works on read-only shared mappings! Because the LLC is inclusive (or directory-tracked), flushing addr_X evicts line X from EVERY core’s L1/L2 as well as the shared L3 back to DRAM.',
                  cost: '~150–250 cyc',
                },
                {
                  from: 'atk',
                  to: 'atk',
                  label: 'Wait window (pause / spin ~2,000 cycles)',
                  detail:
                    'Attacker yields briefly while the victim executes one round of RSA square-and-multiply or a secret-indexed lookup.',
                  cost: '~0.5–1 µs',
                },
                {
                  from: 'vic',
                  to: 'llc',
                  label: 'Victim secret-dependent access: if (secret_bit == 1) load(addr_X)',
                  detail:
                    'If the victim’s secret bit is 1, it fetches instruction or data line X from DRAM into L3 and its local L1/L2. If the secret bit is 0, line X remains absent from the entire cache hierarchy.',
                  cost: 'DRAM fill if bit=1',
                },
                {
                  from: 'atk',
                  to: 'llc',
                  label: 'Phase 3 (Reload): rdtscp; lfence; *addr_X; rdtscp; lfence',
                  detail:
                    'rdtscp waits for all OLDER instructions to retire, but does NOT stop younger loads from starting speculatively before it — so an lfence after rdtscp traps the load strictly inside the timing bracket!',
                  cost: 'Serialized load',
                },
                {
                  from: 'llc',
                  to: 'atk',
                  label: 'dt ≈ 40 cyc (L3 Hit → secret=1) vs. dt ≈ 250 cyc (DRAM Miss → secret=0)',
                  detail:
                    'A massive ~6× latency gap cleanly distinguishes whether the victim touched that exact 64-byte cache line — recovering 96%+ of a 2048-bit GnuPG RSA private key in a single signature!',
                  kind: 'fault',
                  cost: '6× timing signal',
                },
              ]}
            />
          ),
          terms: ['Flush+Reload', 'clflush', 'rdtscp', 'lfence', 'KSM', 'VMware TPS', 'inclusive LLC'],
          notes: (
            <>
              <p>
                <strong>Flush+Reload</strong> (Yarom &amp; Falkner, USENIX Security 2014) is the gold-standard cache
                side channel whenever attacker and victim share physical memory frames. Where does shared memory come
                from between mutually untrusted tenants?
              </p>
              <ol>
                <li>
                  <strong>Shared dynamic libraries / container base layers:</strong> Two processes or containers on
                  the same Linux host using the same <code>libcrypto.so</code> share identical read-only physical
                  code and constant-table pages in the OS page cache.
                </li>
                <li>
                  <strong>Cross-VM Memory Deduplication — Linux KSM (Kernel Samepage Merging) &amp; VMware TPS
                  (Transparent Page Sharing):</strong> Hypervisors historically scanned guest RAM for identical
                  4 KiB pages and merged them into a single Copy-on-Write (COW) physical frame. Because{' '}
                  <code>clflush</code> operates on read-only pages without triggering a COW write fault, a malicious
                  VM could flush a co-resident victim VM’s OpenSSL pages!
                </li>
              </ol>
              <p>
                <strong>Why <code>rdtscp</code> alone is not enough for timing:</strong> <code>rdtscp</code> (Read
                Time-Stamp Counter and Processor ID) is <em>partially</em> serializing — it waits until all{' '}
                <em>older</em> instructions finish before sampling the cycle counter, ensuring the timed load has
                completed before reading <code>t1</code>. However, an OOO core is still allowed to start{' '}
                <em>younger</em> instructions (including the timed load!) <em>before</em> the opening{' '}
                <code>rdtscp</code> executes. Pairing <code>rdtscp</code> with <code>lfence</code> blocks younger
                instructions from issuing early, bracketing the load cleanly.
              </p>
              <Callout kind="production" title="Cloud Mitigation: Why KSM Is Disabled in Multi-Tenant Clouds">
                Major cloud providers (AWS, GCP, Azure) disable cross-VM page deduplication (KSM / TPS) by default
                specifically to sever the shared-memory prerequisite of Flush+Reload. However, disabling KSM does{' '}
                <em>not</em> stop <strong>Prime+Probe</strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FLUSH+RELOAD: A High Resolution, Low Noise, L3 Cache Side-Channel Attack',
              authors: 'Yuval Yarom, Katrina Falkner',
              venue: 'USENIX Security',
              year: 2014,
            },
          ],
        },
        {
          id: 'huge-page-llc-address-mapping',
          title: 'From Virtual Address to LLC Set & Slice: How Huge Pages Enable Prime+Probe',
          subtitle: 'Why an unprivileged guest VM with zero shared memory can still construct exact W-way LLC eviction sets.',
          tag: 'Address Mapping',
          fragments: 1,
          takeaway: 'A 2 MiB huge page preserves VA[20:0] == PA[20:0] verbatim, exposing the entire LLC set index without root access to /proc/self/pagemap.',
          visual: <HugePageLlcMappingVisual />,
          terms: ['2 MiB huge page', 'LLC slice', 'XOR slice hash', '/proc/self/pagemap', 'pointer-chasing', 'reverse probing'],
          notes: (
            <>
              <p>
                To spy on a co-resident VM without shared memory, an attacker must fill all <MathFormula tex="W" />{' '}
                ways of a specific L3 cache set (an <strong>eviction set</strong>). That creates two obstacles for
                an unprivileged process or guest VM:
              </p>
              <ol>
                <li>
                  <strong>Hidden physical addresses:</strong> The LLC is physically indexed and physically tagged.
                  Because Linux restricted <code>/proc/self/pagemap</code> (which maps virtual pages to physical
                  frame numbers) to <code>CAP_SYS_ADMIN</code> in kernel 4.0 to slow Rowhammer and cache attacks,
                  an unprivileged attacker cannot look up physical addresses directly. Allocating a{' '}
                  <strong>2 MiB huge page</strong> (<code>2²¹</code> bytes) bypasses this obstacle: page translation
                  never touches bits <code>[20:0]</code>, so <code>VA[20:0] == PA[20:0]</code> exposes the entire
                  6-bit cache-line offset <code>[5:0]</code> <em>and</em> the entire LLC set index{' '}
                  <code>[16:6]</code>!
                </li>
                <li>
                  <strong>LLC slices &amp; undocumented XOR slice-hashing:</strong> Modern server CPUs split the L3
                  LLC physically into 1 <strong>slice</strong> per core connected by a ring or 2D mesh so all cores
                  can access L3 in parallel. Hardware feeds physical address bits into an undocumented{' '}
                  <strong>XOR hash function</strong> (reverse-engineered by Maurice et al., RAID 2015) to distribute
                  lines uniformly across slices. Two addresses with the same set index <code>[16:6]</code> only
                  evict each other if they also hash to the same slice — which attackers filter empirically via
                  timing conflicts (or algorithmic group-testing in milliseconds, Vila et al. IEEE S&amp;P 2019).
                </li>
              </ol>
              <Callout kind="invariant" title="Defeating OOO Hardware During Probing">
                Even with a valid eviction set, naive sequential array reads fail on modern OOO CPUs because (a) the
                core overlaps 10–16 misses concurrently via Memory-Level Parallelism (MLP), (b) hardware stride
                prefetchers fetch upcoming lines early, and (c) forward-order probing triggers a cascade of LRU
                self-evictions. Attackers defeat all three using a <strong>randomized pointer-chasing linked list</strong>{' '}
                traversed in <strong>reverse order</strong> during Probe!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Reverse Engineering Intel Last-Level Cache Complex Addressing Using Performance Counters',
              authors: 'Clémentine Maurice, Nicolas Le Scouarnec, Christoph Neumann, Olivier Heen, Aurélien Francillon',
              venue: 'RAID',
              year: 2015,
            },
            {
              label: 'Theory and Practice of Finding Eviction Sets',
              authors: 'Pepe Vila, Boris Köpf, José F. Morales',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2019,
            },
          ],
        },
        {
          id: 'prime-and-probe-sequence',
          title: 'Prime+Probe (Liu et al., IEEE S&P 2015): Zero Shared Memory Required',
          subtitle: 'Weaponizing set-associative conflict evictions in the shared Last-Level Cache to spy across fully isolated VMs.',
          tag: 'Cross-VM Internals',
          takeaway: 'Even with zero shared physical pages, a co-resident VM can monitor every LLC cache set by priming and reverse-probing a W-way eviction set.',
          visual: (
            <SequenceDiagram
              title="Cross-VM LLC Prime+Probe Using a W-Way Eviction Set (e.g., W = 16 Ways)"
              actors={[
                { id: 'atk', label: 'Attacker VM (Core 1)', sublabel: 'Owns private 2 MiB huge page' },
                { id: 'set', label: 'Shared LLC Set S (Slice k)', sublabel: '16-way set associative' },
                { id: 'vic', label: 'Victim VM (Core 0)', sublabel: 'Completely disjoint physical RAM' },
              ]}
              steps={[
                {
                  from: 'atk',
                  to: 'set',
                  label: 'Setup: Discover W-way eviction set E_S (16 lines in Slice k, Set S)',
                  detail:
                    'Using VA[20:0] == PA[20:0] from a 2 MiB huge page and empirical timing conflicts, attacker collects W = 16 private addresses hashing to the same LLC slice k and set index S.',
                  cost: 'One-time setup',
                },
                {
                  from: 'atk',
                  to: 'set',
                  label: 'Phase 1 (Prime): Walk pointer-chasing list over all W lines in E_S',
                  detail:
                    'Attacker loads all 16 lines of E_S sequentially (defeating OOO MLP and hardware prefetchers), filling every way of LLC Set S with attacker-owned data.',
                  cost: '~16 × L3 fill',
                },
                {
                  from: 'vic',
                  to: 'set',
                  label: 'Phase 2 (Victim Runs): Secret-dependent access maps to LLC Set S',
                  detail:
                    'If the victim executes a secret-dependent load mapping to Set S, the LLC replacement policy (e.g., Intel Quad-Age LRU, a 2-bit age-based approximate LRU) MUST evict at least one attacker line to DRAM.',
                  cost: '1 line evicted',
                },
                {
                  from: 'atk',
                  to: 'set',
                  label: 'Phase 3 (Probe): Re-traverse E_S in reverse order and measure cycles',
                  detail:
                    'Walking E_S backwards avoids LRU self-eviction cascades. Every line still in L3 takes ~40 cycles; any line evicted by the victim incurs a ~250-cycle DRAM miss!',
                  cost: 'Timed walk',
                },
                {
                  from: 'set',
                  to: 'atk',
                  label: 'Slow probe (+200 cyc spike) → Victim accessed Set S!',
                  detail:
                    'Unlike Flush+Reload (which needs clflush + shared memory), Prime+Probe uses only ordinary load instructions on private memory — working across fully isolated VMs and even from JavaScript/WebAssembly!',
                  kind: 'fault',
                  cost: 'Cross-VM leakage',
                },
              ]}
            />
          ),
          terms: ['Prime+Probe', 'eviction set', 'Quad-Age LRU', 'cross-VM side channel'],
          notes: (
            <>
              <p>
                Historically, L1 Prime+Probe (Osvik, Shamir, Tromer, CT-RSA 2006) required co-location on the{' '}
                <em>same physical core</em> (SMT or time-sharing). In 2015, Liu et al. (IEEE S&amp;P) proved that{' '}
                <strong>cross-core, cross-VM Prime+Probe on the shared L3 LLC is practical</strong> on Intel server
                CPUs despite multi-slice XOR hashing and <strong>Quad-Age LRU</strong> (an approximate LRU policy
                that assigns each way a 2-bit age counter 0–3 to resist streaming thrashing — requiring attackers
                to prime lines in specific patterns so victim fills reliably evict an attacker way).
              </p>
              <div className="lab-grid-2" style={{ marginTop: '0.6rem' }}>
                <div className="panel-box">
                  <div className="panel-box-title">Flush+Reload</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Granularity:</strong> Single 64 B cache line.<br />
                    <strong>Noise:</strong> Very low.<br />
                    <strong>Prerequisite:</strong> Shared physical memory + flush instruction.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Prime+Probe</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Granularity:</strong> Entire cache set (all addresses aliasing set S).<br />
                    <strong>Noise:</strong> Moderate (background traffic in same set).<br />
                    <strong>Prerequisite:</strong> Shared cache level only (NO shared memory!).
                  </div>
                </div>
              </div>
            </>
          ),
          references: [
            {
              label: 'Last-Level Cache Side-Channel Attacks are Practical',
              authors: 'Fangfei Liu, Yuval Yarom, Qian Ge, Gernot Heiser, Ruby B. Lee',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2015,
            },
            {
              label: 'Cache Attacks and Countermeasures: The Case of AES',
              authors: 'Dag Arne Osvik, Adi Shamir, Eran Tromer',
              venue: 'CT-RSA',
              year: 2006,
            },
          ],
        },
      ],
    },
    {
      id: 'hardware-cat-and-constant-time',
      number: '10.1.2',
      title: 'Hardware CAT Partitioning, Constant-Time Crypto & CI Verification',
      depth: 'internals',
      summary:
        'Isolating LLC ways with Intel CAT/resctrl, eliminating secret-dependent branches and table lookups via constant-time & bit-sliced cryptography, and auditing the full microarchitectural attack surface in CI.',
      prerequisites: [
        'Arch Ch. 10.1.1 (Flush+Reload, Prime+Probe & LLC Set/Slice Mapping)',
        'Arch Ch. 6 (Set-Associative Ways & Cache Replacement Policies)',
      ],
      terms: [
        'Intel CAT',
        'Intel MBA',
        'CLOS',
        'resctrl',
        'constant-time cryptography',
        'AES T-table',
        'bit-slicing',
        'AES-NI',
        'Montgomery ladder',
        'dudect',
        'ctgrind',
      ],
      slides: [
        {
          id: 'intel-cat-partitioning',
          title: 'Hardware Defense: Intel CAT (Cache Allocation Technology)',
          subtitle: 'Partitioning LLC ways via Class-of-Service (CLOS) bitmasks for both noisy-neighbor QoS and cross-tenant cache isolation.',
          tag: 'Hardware Partitioning',
          takeaway: 'Disjoint Intel CAT way-bitmasks eliminate cross-tenant LLC eviction interference, trading peak single-tenant cache capacity for deterministic isolation.',
          visual: <IntelCatWayMaskSvg />,
          terms: ['Intel CAT', 'Intel RDT', 'Intel MBA', 'CLOS', 'MSR', 'IA32_L3_MASK', 'resctrl', 'AMD PQoS', 'ARM MPAM'],
          notes: (
            <>
              <p>
                <strong>Intel Cache Allocation Technology (CAT)</strong> — part of Intel Resource Director Technology
                (RDT), mirrored by <strong>AMD PQoS</strong> (Platform Quality of Service) and{' '}
                <strong>ARM MPAM</strong> (Memory System Resource Partitioning and Monitoring) — lets the OS or
                hypervisor assign each hardware thread, cgroup, or VM to a <strong>Class of Service (CLOS)</strong>{' '}
                by writing a <strong>Model-Specific Register (MSR)</strong> named{' '}
                <code>IA32_PQR_ASSOC</code> (Platform QoS Association). Each CLOS owns a way bitmask in MSR{' '}
                <code>IA32_L3_MASK_n</code> controlling which LLC ways that workload may allocate into.
              </p>
              <p>
                <strong>Why Intel hardware requires contiguous 1-bits in the mask:</strong> Masking fill-way
                candidates with a contiguous bit-range (e.g., <code>0x00F</code> or <code>0xFF0</code>, never{' '}
                <code>0xA5A</code>) lets the L3 replacement controller use compact low-latency priority/range logic
                instead of a wide arbitrary-bitmask crossbar on the cache-fill critical path.
              </p>
              <p>In production hyperscale fleets, CAT serves two dual roles:</p>
              <ol>
                <li>
                  <strong>Noisy-Neighbor QoS Isolation:</strong> Co-locating a latency-critical microservice (search
                  serving, HFT) alongside a cache-thrashing batch job (video transcoding, Spark shuffle) normally
                  destroys p99 latency. Pinning batch jobs to 2–4 ways protects the serving job’s working set.
                </li>
                <li>
                  <strong>LLC Side-Channel Mitigation (e.g., CATalyst, Liu et al. HPCA 2016):</strong> Assigning
                  disjoint way masks creates a pseudo-locked LLC partition so an untrusted tenant cannot evict — and
                  therefore cannot Prime+Probe — protected lines.
                </li>
              </ol>
              <Callout kind="production" title="Linux & Kubernetes Production Recipe: resctrl, Intel MBA & Confidential VMs">
                <p style={{ margin: '0 0 0.4rem' }}>
                  On Linux, mount the RDT filesystem (<code>mount -t resctrl resctrl /sys/fs/resctrl</code>), create
                  resource groups (<code>mkdir /sys/fs/resctrl/critical /sys/fs/resctrl/batch</code>), and write
                  non-overlapping masks plus <strong>Intel MBA (Memory Bandwidth Allocation)</strong> throttling:
                </p>
                <pre style={{ margin: '0 0 0.45rem', fontSize: '0.76rem', overflowX: 'auto' }}>
{`echo "L3:0=00f;MB:0=100" > /sys/fs/resctrl/critical/schemata  # Ways 0-3, 100% DRAM BW
echo "L3:0=ff0;MB:0=30"  > /sys/fs/resctrl/batch/schemata     # Ways 4-11, throttled to 30% BW`}
                </pre>
                <p style={{ margin: 0 }}>
                  In Kubernetes, Node Resource Interface (<strong>NRI</strong>) / <strong>CRI-RM</strong> plugins
                  bind pod QoS classes to <code>resctrl</code> groups automatically. For high-assurance multi-tenancy,
                  combine CAT with <code>nosmt</code> (disabling Hyper-Threading to prevent L1/BTB/port sharing) and
                  note that Confidential VMs (<strong>AMD SEV-SNP</strong> / <strong>Intel TDX</strong>) encrypt
                  DRAM against the hypervisor but still rely on constant-time software and core/cache isolation
                  against timing channels.
                </p>
              </Callout>
              <Callout kind="pitfall" title="Why CAT Alone Is Not a Silver Bullet for Security">
                <ul>
                  <li>
                    <strong>Finite CLOS count:</strong> Typical server CPUs offer only 4–16 CLOS classes — far fewer
                    than 100+ multi-tenant containers on a 128-core host.
                  </li>
                  <li>
                    <strong>Doesn’t isolate shared read-only hits or uncore channels:</strong> CAT restricts{' '}
                    <em>allocation</em>, not hits on already-shared pages (<code>clflush</code> still breaks it if
                    pages are shared!), nor does it isolate SMT L1/L2, ring-bus contention, or DRAM bank row-buffer
                    timing conflicts (<strong>DRAMA</strong>, Pessl et al. USENIX Security 2016).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CATalyst: Defeating Last-Level Cache Side Channel Attacks in Cloud Computing',
              authors: 'Fangfei Liu, Qian Ge, Yuval Yarom, Frank Mckeen, Carlos Rozas, Gernot Heiser, Ruby B. Lee',
              venue: 'HPCA',
              year: 2016,
            },
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer’s Manual, Vol. 3B (Ch. 18: Intel RDT)',
              authors: 'Intel Corporation',
              note: 'Specification of CLOS, IA32_PQR_ASSOC, IA32_L3_MASK_n, and MBA MSRs.',
            },
          ],
        },
        {
          id: 'constant-time-crypto-walkthrough',
          title: 'Root-Cause Defense: Constant-Time & Bit-Sliced Cryptography',
          subtitle: 'If a cryptographic routine never executes a secret-dependent branch or secret-dependent memory load, cache & branch side channels observe zero secret bits.',
          tag: 'Code Walkthrough',
          takeaway: 'Constant-time code enforces two strict invariants: control-flow trace and memory-access trace must be mathematically independent of all secret inputs.',
          visual: (
            <CodeWalkthrough
              title="Vulnerable Table/Branch Crypto vs. Constant-Time Branchless Implementation"
              filename="constant_time_crypto.c"
              language="c"
              code={CONSTANT_TIME_CRYPTO_CODE}
              steps={[
                {
                  title: 'Secret-Indexed AES T-Table Lookup (Vulnerable)',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'DATA CACHE LEAK',
                  explanation:
                    'Classic software AES fuses the non-linear byte substitution (S-box) and MixColumns into four 1 KiB T-tables: 256 entries × 4 B = 1,024 B = 16 × 64 B cache lines (16 entries/line). Thus the top 4 bits of idx = s0 ^ k0 (idx >> 4) directly pick which cache line enters L1/L3 — letting Bernstein (2005) and Osvik et al. (2006) recover 128-bit AES keys in milliseconds.',
                },
                {
                  title: 'Secret-Dependent Square-and-Multiply Branch (Vulnerable)',
                  lines: [10, 13, 14, 15, 16],
                  tag: 'ICACHE + BTB LEAK',
                  explanation:
                    'Branching on bit i of the private exponent leaks the key through THREE channels simultaneously: total execution time, L1i/L3 cache occupancy of the multiply block (Yarom & Falkner Flush+Reload), and BTB/branch-predictor state!',
                },
                {
                  title: 'Branchless Masked Selection + Inline ASM "+r" Barrier',
                  lines: [23, 25, 27, 28],
                  tag: 'CONSTANT-TIME PRIMITIVE',
                  explanation:
                    'Two’s-complement negation turns bit ∈ {0,1} into mask ∈ {0x0, ~0x0}. Because Clang/GCC -O3 often "optimize" branchless code back into conditional jumps, __asm__ volatile("" : "+r"(mask)) marks mask as both read and written ("+") in a general register ("r"), forcing the compiler to treat mask as an opaque runtime value.',
                },
                {
                  title: 'Constant-Time Montgomery Ladder (Invariant: r1 = r0 · base)',
                  lines: [31, 32, 34, 35, 36, 37, 38, 39],
                  tag: 'INVARIANT TRACE',
                  explanation:
                    'Loop invariant r1 = r0·base (mod m) holds at every bit: if bit=0, (r0, r1) ← (r0², r0·r1) doubles the exponent e→2e; if bit=1, (r0, r1) ← (r0·r1, r1²) sets e→2e+1 — preserving r1/r0 = base while executing the exact same multiplications and memory trace on every iteration!',
                },
              ]}
            />
          ),
          terms: ['constant-time', 'AES T-table', 'AES S-box', 'Montgomery ladder', 'bit-slicing', 'AES-NI', 'compiler value barrier'],
          notes: (
            <>
              <p>
                Because hardware partitioning (CAT) cannot cover every shared microarchitectural structure, modern
                cryptographic libraries (BoringSSL, OpenSSL 3.x, libsodium, BearSSL) enforce the{' '}
                <strong>Constant-Time Programming Discipline</strong>:
              </p>
              <ol>
                <li>
                  <strong>No secret-dependent branches</strong> (never <code>if (secret)</code> or secret loop
                  bounds).
                </li>
                <li>
                  <strong>No secret-dependent memory indices</strong> (never <code>table[secret]</code>). For AES
                  T-tables, <code>256 × 4 B = 1,024 B = 16 × 64 B</code> cache lines means the top 4 bits of{' '}
                  <code>s0 ^ k0</code> select the cache line on every lookup.
                </li>
                <li>
                  <strong>No variable-latency instructions on secrets:</strong> x86 integer <code>div</code> /{' '}
                  <code>idiv</code> early-terminates on small operands, and IEEE-754{' '}
                  <strong>floating-point subnormals</strong> (tiny near-zero values below normal exponent range)
                  trigger slow ~100-cycle microcode assists on many cores — leaking operand magnitudes via timing!
                </li>
              </ol>
              <h4>Why the Montgomery Ladder Works (Loop Invariant Proof)</h4>
              <p>
                Initialize <MathFormula tex="r_0 = \text{base}^0 = 1" /> and{' '}
                <MathFormula tex="r_1 = \text{base}^1" /> so <MathFormula tex="r_1 \equiv r_0 \cdot \text{base} \pmod m" />.
                Suppose after processing prefix exponent <MathFormula tex="e" />,{' '}
                <MathFormula tex="r_0 = \text{base}^e" /> and <MathFormula tex="r_1 = \text{base}^{e+1}" />.
                On the next bit: if <code>bit == 0</code>, we set{' '}
                <MathFormula tex="(r_0, r_1) \leftarrow (r_0^2, r_0 r_1) = (\text{base}^{2e}, \text{base}^{2e+1})" />;
                if <code>bit == 1</code>, we set{' '}
                <MathFormula tex="(r_0, r_1) \leftarrow (r_0 r_1, r_1^2) = (\text{base}^{2e+1}, \text{base}^{2e+2})" />.
                Both cases preserve <MathFormula tex="r_1 = r_0 \cdot \text{base}" /> while computing the exact same
                products!
              </p>
              <h4>How Do You Implement AES Without Lookup Tables?</h4>
              <ul>
                <li>
                  <strong>Bit-Sliced AES (Käsper &amp; Schwabe, CHES 2009):</strong> Transposes 8–16 AES blocks so
                  bit <MathFormula tex="j" /> of every byte lives in one SIMD register, then evaluates the non-linear
                  AES <strong>S-box</strong> purely with constant-time bitwise logic (<code>AND</code>,{' '}
                  <code>XOR</code>, <code>NOT</code>) — zero memory lookups and zero branches!
                </li>
                <li>
                  <strong>Dedicated Crypto ISA Extensions (AES-NI / ARMv8 Crypto):</strong> Single-instruction{' '}
                  <code>aesenc</code> / <code>aesdeclast</code> executes an entire AES round in dedicated
                  combinational silicon in constant latency (~3–4 cycles) with zero data-cache accesses.
                </li>
              </ul>
              <Callout kind="pitfall" title="Watch Out for Hardware Data-Dependent Prefetchers (DMP)">
                Even strictly constant-time software can leak if a CPU’s{' '}
                <strong>Data Memory-Dependent Prefetcher (DMP)</strong> — demonstrated by <strong>Augury</strong>{' '}
                (Vicarte et al., IEEE S&amp;P 2022) and <strong>GoFetch</strong> (Chen et al., USENIX Security 2024)
                on Apple M-series cores — scans values inside cache lines, mistakes secret data for a pointer, and
                dereferences it! ARMv8.4+ introduced processor flag <code>PSTATE.DIT</code> (Data Independent Timing)
                and Intel added MSR bit <code>IA32_UARCH_MISC_CTL.DOITM</code> (Data Operand Independent Timing Mode)
                so crypto libraries can force constant-time hardware execution.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Faster and Timing-Attack Resistant AES-GCM',
              authors: 'Emilia Käsper, Peter Schwabe',
              venue: 'CHES',
              year: 2009,
            },
            {
              label: 'Cache-timing attacks on AES',
              authors: 'Daniel J. Bernstein',
              year: 2005,
              note: 'Seminal demonstration of remote AES key recovery via cache timing.',
            },
          ],
        },
        {
          id: 'side-channel-surface-and-ct-verification',
          title: 'Beyond Cache Lines: Full Microarchitectural Surface & CI Verification',
          subtitle: 'Mapping SMT port contention, DRAM row buffers, frequency throttling, and DMPs — and catching constant-time regressions automatically in CI.',
          tag: 'Defense-in-Depth & CI',
          fragments: 1,
          takeaway: 'Caches are only one shared resource; production crypto pairs constant-time code with automated Valgrind/ctgrind taint checks and dudect statistical timing CI.',
          visual: <MicroarchSurfaceAndCiVisual />,
          terms: ['PortSmash', 'MDS', 'DRAMA', 'Hertzbleed', 'Augury', 'GoFetch', 'dudect', 'ctgrind'],
          notes: (
            <>
              <p>
                A common Staff-level blind spot is assuming that eliminating L3 cache leaks makes a system immune to
                hardware side channels. In reality, <em>any</em> shared microarchitectural queue, buffer, or power
                domain can leak secrets:
              </p>
              <ul>
                <li>
                  <strong>Execution Port Contention (PortSmash, Aldaya et al. CCS 2019):</strong> On an SMT core,
                  two Hyper-Threads compete for the same execution ports (e.g., Port 0/1/5). Measuring port latency
                  recovers control-flow paths even without touching the cache!
                </li>
                <li>
                  <strong>DRAMA (Pessl et al., USENIX Security 2016):</strong> DRAM banks share a single open{' '}
                  <em>row buffer</em> across cores and VMs. A row-buffer hit takes ~40 ns while a row-buffer conflict
                  forces precharge + activate (~70 ns), leaking cross-VM memory accesses even when caches are
                  partitioned by Intel CAT.
                </li>
                <li>
                  <strong>Hertzbleed (Wang et al., USENIX Security 2022):</strong> Modern CPUs dynamically scale
                  clock frequency (DVFS) under thermal/power budgets. Because Hamming weight of operands subtly
                  changes power draw, even strictly constant-time code can run at measurably different clock speeds
                  for different secrets!
                </li>
              </ul>
              <Callout kind="production" title="Automating Constant-Time Safety in CI">
                Human code review cannot spot every compiler-reintroduced branch (especially across LLVM/GCC
                upgrades). BoringSSL and OpenSSL run <strong>ctgrind / Valgrind memory-taint tests</strong> on every
                PR to catch secret-dependent branches or addresses deterministically, alongside{' '}
                <strong>dudect</strong> (Reparaz et al., DATE 2017) statistical Welch <em>t</em>-tests on target
                hardware to detect microarchitectural timing drift.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dude, is my code constant time?',
              authors: 'Oscar Reparaz, Josep Balasch, Ingrid Verbauwhede',
              venue: 'DATE',
              year: 2017,
            },
            {
              label: 'DRAMA: Exploiting DRAM Addressing for Cross-CPU Attacks',
              authors: 'Peter Pessl, Daniel Gruss, Clémentine Maurice, Michael Schwarz, Stefan Mangard',
              venue: 'USENIX Security',
              year: 2016,
            },
            {
              label: 'Hertzbleed: Turning Power Side-Channel Attacks Into Remote Timing Attacks on x86',
              authors: 'Yingchen Wang, Riccardo Paccagnella, Elizabeth Tang He, Hovav Shacham, Christopher W. Fletcher, David Kohlbrenner',
              venue: 'USENIX Security',
              year: 2022,
            },
            {
              label: 'GoFetch: Breaking Constant-Time Cryptographic Implementations Using Data Memory-Dependent Prefetchers',
              authors: 'Boru Chen, Yingchen Wang, Pradyumna Shome, Christopher W. Fletcher, David Kohlbrenner, Riccardo Paccagnella, Daniel Genkin',
              venue: 'USENIX Security',
              year: 2024,
            },
          ],
        },
        {
          id: 'side-channel-check',
          title: 'Retrieval Check: Cross-VM Threat Model & Mitigation',
          subtitle: 'Apply your knowledge of Flush+Reload, Prime+Probe, Intel CAT, and constant-time crypto to a multi-tenant cloud audit.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant cloud disables KSM (cross-VM memory deduplication) and isolates tenants onto separate physical cores (no SMT sharing), so two co-resident VMs share ZERO physical memory frames — only the same socket’s inclusive L3 LLC. Victim VM runs a custom software AES implementation using 1 KiB T-tables."
              prompt="Which attack can still extract the Victim VM’s AES key, and what is the most fundamental software fix?"
              options={[
                {
                  id: 'a',
                  label: 'Flush+Reload via clflush; fix by disabling huge pages',
                  detail: 'Relies on shared physical mappings between VMs',
                },
                {
                  id: 'b',
                  label: 'Cross-VM LLC Prime+Probe using eviction sets; fix with constant-time bit-sliced AES or AES-NI',
                  detail: 'Exploits shared LLC set conflicts without shared memory, eliminated by removing secret-dependent memory lookups',
                },
                {
                  id: 'c',
                  label: 'Neither attack works once KSM and SMT are disabled',
                  detail: 'Assumes page-table / EPT isolation blocks LLC timing channels',
                },
                {
                  id: 'd',
                  label: 'Prime+Probe on L1d cache; fix by pinning Victim VM to 4 KiB pages',
                  detail: 'Cross-core VMs do not share private L1d caches',
                },
              ]}
              correctId="b"
              explanation="Disabling KSM blocks Flush+Reload (which needs shared physical pages) and disabling SMT blocks L1/L2 sharing, but co-resident VMs on the same socket still share the L3 LLC! Using eviction sets, Prime+Probe (Liu et al., IEEE S&P 2015) detects which LLC sets the Victim’s T-table accesses touch. Eliminating secret-dependent table lookups via bit-sliced AES or hardware AES-NI removes the leakage at the root (Intel CAT can also isolate LLC ways as defense-in-depth)."
            />
          ),
          terms: ['Prime+Probe', 'Flush+Reload', 'KSM', 'AES-NI', 'constant-time'],
          notes: (
            <p>
              Notice the defense-in-depth layering in real clouds: (1) disable KSM to stop Flush+Reload, (2) enforce
              constant-time / hardware-accelerated crypto verified in CI with <code>ctgrind</code>/<code>dudect</code>{' '}
              so secrets never modulate cache or branch state, and (3) use Intel CAT, <code>nosmt</code>, or
              dedicated hosts when strict physical/LLC isolation is required.
            </p>
          ),
        },
      ],
    },
  ],
};
