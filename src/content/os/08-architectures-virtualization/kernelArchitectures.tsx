import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { CopyVsRemapLab } from './labs/CopyVsRemapLab';

function KernelArchitectureComparisonSvg() {
  const families = [
    {
      name: 'Monolithic Kernel',
      examples: 'Linux, FreeBSD, XNU* / Windows NT*',
      ring0: ['Scheduler & VM', 'VFS (Virtual File Sys)', 'TCP/IP Stack', 'Device Drivers'],
      ring3: ['User Applications'],
      crossing: 'Direct function calls inside Ring 0 (~2–5 ns)',
      tradeoff: 'Fast internal calls; huge Trusted Computing Base (TCB) — any driver bug owns Ring 0.',
      accent: 'var(--accent)',
    },
    {
      name: 'Microkernel',
      examples: 'seL4, L4, QNX, Fuchsia/Zircon',
      ring0: ['IPC + Capabilities', 'Thread Dispatch', 'Minimal Addr Space'],
      ring3: ['File System Server', 'Network Server', 'Device Drivers', 'Apps'],
      crossing: 'IPC (Inter-Process Comm) across domains (~100–1000+ ns)',
      tradeoff: 'Tiny TCB & crash-isolated drivers; extra IPC / cache overhead.',
      accent: 'var(--ok)',
    },
    {
      name: 'Exokernel / LibOS',
      examples: 'MIT Exokernel, Unikernels',
      ring0: ['Secure Hardware Multiplexer only'],
      ring3: ['App + Custom LibOS (Library OS: FS, TCP, VM)'],
      crossing: 'Hardware access checks; policies live in app LibOS',
      tradeoff: 'Max specialization; harder cross-process sharing & compat.',
      accent: 'var(--warn)',
    },
    {
      name: 'Kernel-Bypass Dataplane',
      examples: 'DPDK, SPDK, IX, Demikernel',
      ring0: ['Control Plane (Setup, IOMMU, Alloc)'],
      ring3: ['App + User TCP/NVMe Poll-Mode Driver'],
      crossing: 'Zero syscalls on fast path (direct MMIO / DMA rings)',
      tradeoff: 'Line-rate µs tail latency; burns dedicated cores & loses OS sharing.',
      accent: 'var(--purple)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div className="lab-grid-4">
        {families.map((f, idx) => (
          <Fragment key={f.name} index={idx} focusMode="highlight">
            <div
              className="panel-box"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.75rem', height: '100%' }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: f.accent }}>{f.name}</div>
                <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                  {f.examples}
                </div>
              </div>

              {/* Ring 3 box */}
              <div
                style={{
                  padding: '0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-faint)', marginBottom: '0.25rem' }}>
                  USER MODE (RING 3)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                  {f.ring3.map((item) => (
                    <div
                      key={item}
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.18rem 0.38rem',
                        borderRadius: 3,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Hardware boundary dashed line */}
              <div
                style={{
                  borderTop: '2px dashed var(--danger)',
                  textAlign: 'center',
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--danger)',
                  paddingTop: '0.12rem',
                }}
              >
                HARDWARE PRIVILEGE BOUNDARY
              </div>

              {/* Ring 0 box */}
              <div
                style={{
                  padding: '0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  border: `1px solid ${f.accent}`,
                  background: 'var(--bg-subtle)',
                }}
              >
                <div className="mono" style={{ fontSize: '0.66rem', color: f.accent, marginBottom: '0.25rem', fontWeight: 600 }}>
                  KERNEL MODE (RING 0)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                  {f.ring0.map((item) => (
                    <div
                      key={item}
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.18rem 0.38rem',
                        borderRadius: 3,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 'auto', fontSize: '0.74rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', paddingTop: '0.35rem' }}>
                <div>
                  <strong>Crossing:</strong> {f.crossing}
                </div>
                <div style={{ marginTop: '0.18rem', color: 'var(--text-muted)' }}>{f.tradeoff}</div>
              </div>
            </div>
          </Fragment>
        ))}
      </div>

      <div
        style={{
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
          padding: '0.4rem 0.65rem',
          borderRadius: 6,
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '0.4rem',
        }}
      >
        <span>
          <strong>*Hybrid kernels</strong> (macOS <strong>XNU</strong>, <strong>Windows NT</strong>): use microkernel-style
          internal messaging (Mach / NT Executive) but run drivers &amp; subsystems inside Ring 0 — so their runtime
          protection domain is monolithic.
        </span>
        <span className="mono" style={{ fontSize: '0.69rem' }}>
          DPDK = Data Plane Dev Kit · SPDK = Storage Perf Dev Kit · IOMMU = I/O Memory Management Unit
        </span>
      </div>
    </div>
  );
}

function DriverCrashMotivationVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div className="lab-grid-2">
        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
            Scenario A: Buggy Audio / FS Driver in Ring 0 (Monolithic)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div className="mono" style={{ padding: '0.45rem 0.6rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.73rem' }}>
              1. App calls write() → VFS → Sound/FS Driver (Ring 0){'\n'}
              2. Driver bug writes 8 bytes past buffer into kernel task_struct
            </div>
            <div style={{ padding: '0.45rem 0.6rem', borderRadius: 6, background: 'var(--danger-soft)', border: '1px solid var(--danger-border)' }}>
              <strong>Blast Radius = Entire Machine:</strong> Because the driver shares Ring 0 page tables, the CPU MMU sees zero boundary violation. Result: immediate kernel panic or full Ring-0 privilege escalation.
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)' }}>
              Fast path: ~2–5 ns function calls inside Ring 0 (no domain switch).
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
            Scenario B: Same Driver Isolated in Ring 3 (Microkernel)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div className="mono" style={{ padding: '0.45rem 0.6rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.73rem' }}>
              1. App sends IPC message → Microkernel → Ring-3 Driver Server{'\n'}
              2. Driver bug overflows local heap → Hardware page fault (SIGSEGV)
            </div>
            <div style={{ padding: '0.45rem 0.6rem', borderRadius: 6, background: 'var(--ok-soft)', border: '1px solid var(--ok-border)' }}>
              <strong>Blast Radius = One User Server:</strong> CPU page tables block writes to kernel/other apps, and the IOMMU blocks rogue DMA. The OS supervisor restarts just that driver while apps keep running!
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--warn)' }}>
              Trade-off: ~100–1000+ ns IPC round-trips &amp; cache misses per request.
            </div>
          </div>
        </div>
      </div>

      <div className="lab-grid-3" style={{ fontSize: '0.76rem' }}>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
          <strong>VFS (Virtual File System):</strong> The kernel’s unified file/filesystem abstraction layer (<code>open</code>, <code>read</code>, <code>write</code>) sitting above concrete filesystems like ext4 or XFS.
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
          <strong>IPC (Inter-Process Communication):</strong> Structured messages or shared buffers passed across isolated address spaces (e.g., client app ↔ user-space driver server).
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--purple)' }}>
          <strong>IOMMU (I/O Memory Management Unit):</strong> Hardware page-table translator between PCIe devices and DRAM so a Ring-3 driver cannot use device DMA to overwrite kernel RAM.
        </div>
      </div>
    </div>
  );
}

function IommuIsolationDiagram() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
            Without IOMMU (Broken Microkernel / Userspace Driver Isolation)
          </div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem', background: 'var(--bg-subtle)', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
              User NIC Driver (Ring 3) → programs PCIe DMA descriptor with raw Physical Addr 0x0010_0000 (Kernel Code)
            </div>
            <div style={{ padding: '0.5rem', background: 'var(--danger-soft)', borderRadius: 6, border: '1px solid var(--danger-border)', fontSize: '0.8rem' }}>
              <strong>Result:</strong> NIC bus-master DMA writes directly to physical RAM, bypassing CPU rings and MMU completely. The “isolated” Ring 3 driver owns the entire machine!
            </div>
          </div>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
            With IOMMU (Intel VT-d / AMD-Vi / ARM SMMU)
          </div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem', background: 'var(--bg-subtle)', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
              NIC DMA Request (IOVA) → IOMMU Device Page Table (kernel-owned) → Allowed Buffer Frame only
            </div>
            <div style={{ padding: '0.5rem', background: 'var(--ok-soft)', borderRadius: 6, border: '1px solid var(--ok-border)', fontSize: '0.8rem' }}>
              <strong>Result:</strong> Any DMA write outside the driver’s explicitly mapped I/O Virtual Address (IOVA) buffers is blocked by hardware before hitting RAM, making userspace drivers (Linux VFIO — Virtual Function I/O, seL4, DPDK) genuinely safe.
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function MicrokernelIpcSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
    <svg
      viewBox="0 0 860 300"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of first-generation Mach buffered IPC versus second-generation L4 and seL4 register-based synchronous rendezvous IPC with capability lookup"
    >
      <defs>
        <marker id="ipcDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ipcOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top lane: 1st-Gen Mach IPC */}
      <rect x="14" y="10" width="832" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1st-Gen Microkernel (Mach, 1980s): Buffered Async IPC — ~100 µs (10,000+ cycles)
      </text>

      {/* Mach steps */}
      <rect x="28" y="44" width="142" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="99" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">1. Client (Ring 3)</text>
      <text x="99" y="79" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">mach_msg() trap</text>

      <line x1="170" y1="67" x2="196" y2="67" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ipcDanger)" />

      <rect x="200" y="44" width="190" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="295" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">2. Kernel Port Queue</text>
      <text x="295" y="79" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">malloc + copy-in + lock</text>

      <line x1="390" y1="67" x2="416" y2="67" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ipcDanger)" />

      <rect x="420" y="44" width="194" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="517" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">3. Scheduler + CR3 Switch</text>
      <text x="517" y="79" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">TLB flush + cache miss</text>

      <line x1="614" y1="67" x2="640" y2="67" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ipcDanger)" />

      <rect x="644" y="44" width="186" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="737" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">4. FS Server (Ring 3)</text>
      <text x="737" y="79" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">copy-out + free buffer</text>

      <text x="28" y="114" fontSize="9.2" fill="var(--text-secondary)">
        Bottleneck: 2× memory copies, kernel heap allocation, generic port security parsing, and scheduler round-trip killed L1/L2 locality.
      </text>

      {/* Bottom lane: 2nd-Gen L4 / seL4 Fastpath */}
      <rect x="14" y="148" width="832" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="169" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2nd-Gen Microkernel (L4 / seL4): Synchronous Rendezvous Fastpath — ~100–300 cycles (10–20× faster!)
      </text>

      {/* L4 steps */}
      <rect x="28" y="182" width="174" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="115" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">1. Load 64 B in Regs</text>
      <text x="115" y="215" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">RDI/RSI/RDX/R8..R11</text>
      <text x="115" y="228" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Zero DRAM buffers</text>

      <line x1="202" y1="209" x2="230" y2="209" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ipcOk)" />

      <rect x="234" y="182" width="194" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="331" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">2. O(1) Capability Check</text>
      <text x="331" y="215" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">CSpace[cap_ptr] → Endpoint</text>
      <text x="331" y="228" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Unforgeable kernel token</text>

      <line x1="428" y1="209" x2="456" y2="209" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ipcOk)" />

      <rect x="460" y="182" width="190" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="555" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">3. Direct Handoff (No Queue)</text>
      <text x="555" y="215" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Switch CR3 (PCID/ASID)</text>
      <text x="555" y="228" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Donor timeslice → receiver</text>

      <line x1="650" y1="209" x2="678" y2="209" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ipcOk)" />

      <rect x="682" y="182" width="148" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="756" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">4. Server Resumes</text>
      <text x="756" y="215" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">Args already in regs!</text>
      <text x="756" y="228" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Zero copies · 0 allocs</text>

      <text x="28" y="260" fontSize="9.2" fill="var(--text-secondary)">
        Remaining irreducible cost: even with PCID-tagged TLBs &amp; register-only IPC, switching domains still evicts hot L1/L2 lines and branch
      </text>
      <text x="28" y="275" fontSize="9.2" fill="var(--text-secondary)">
        predictor state — and large payloads (&gt;64 B) must choose between memcpy vs. page-table remapping (next slide).
      </text>
    </svg>
    <div
      className="panel-box"
      style={{
        padding: '0.45rem 0.7rem',
        fontSize: '0.75rem',
        color: 'var(--text-secondary)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.85rem',
      }}
    >
      <span>
        <strong>CR3:</strong> x86-64 hardware control register holding the physical base address of the active process’s page-table root.
      </span>
      <span>
        <strong>PCID / ASID:</strong> Process-Context ID (x86) / Address-Space ID (ARM) hardware TLB tags so switching <code>CR3</code> does not flush cached translations.
      </span>
    </div>
    </div>
  );
}

function InKernelSafetySvg() {
  return (
    <svg
      viewBox="0 0 860 282"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Three modern containment strategies: Rust-for-Linux compile-time ownership, eBPF load-time static verifier plus JIT, and seL4 machine-checked formal verification in Isabelle/HOL"
    >
      {/* Column 1: Rust-for-Linux */}
      <rect x="12" y="12" width="268" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="146" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Rust-for-Linux (6.1+)
      </text>
      <text x="146" y="50" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compile-Time Language Safety
      </text>
      <rect x="26" y="64" width="240" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="146" y="83" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">Borrow Checker + Ownership</text>
      <text x="146" y="98" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Blocks Use-After-Free (UAF) &amp; OOB</text>

      <text x="146" y="125" textAnchor="middle" fontSize="12" fill="var(--accent)">↓</text>

      <rect x="26" y="132" width="240" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="146" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">Native Ring 0 Driver (~2 ns calls)</text>
      <text x="146" y="166" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Zero IPC / context-switch penalty</text>

      <text x="26" y="198" fontSize="8.8" fill="var(--text-secondary)">• Ideal for NVMe, GPU &amp; NIC drivers</text>
      <text x="26" y="216" fontSize="8.8" fill="var(--text-secondary)">• Residual risk: unsafe FFI wrappers</text>
      <text x="26" y="234" fontSize="8.8" fill="var(--text-secondary)">  bridging into legacy C kernel APIs</text>
      <text x="26" y="254" fontSize="8.6" fontWeight="650" fill="var(--accent)">Cost: Compile-time only (0 ns runtime)</text>

      {/* Column 2: eBPF Verifier + JIT */}
      <rect x="296" y="12" width="268" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="430" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. eBPF Verifier + JIT
      </text>
      <text x="430" y="50" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Load-Time Sandbox (Full Dive: Ch 11)
      </text>
      <rect x="310" y="64" width="240" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="430" y="83" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">In-Kernel Static Verifier</text>
      <text x="430" y="98" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Proves termination &amp; bounded pointers</text>

      <text x="430" y="125" textAnchor="middle" fontSize="12" fill="var(--purple)">↓</text>

      <rect x="310" y="132" width="240" height="44" rx="5" fill="var(--purple-soft, var(--accent-soft))" stroke="var(--purple)" />
      <text x="430" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">JIT-Compiled Ring 0 Hooks</text>
      <text x="430" y="166" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">XDP packets · sched_ext · tracing</text>

      <text x="310" y="198" fontSize="8.8" fill="var(--text-secondary)">• Safe dynamic extensibility at runtime</text>
      <text x="310" y="216" fontSize="8.8" fill="var(--text-secondary)">• Residual risk: verifier soundness bug</text>
      <text x="310" y="234" fontSize="8.8" fill="var(--text-secondary)">  yields Ring 0 privilege escalation</text>
      <text x="310" y="254" fontSize="8.6" fontWeight="650" fill="var(--purple)">Cost: Load-time proof (~10s ns hook)</text>

      {/* Column 3: seL4 Formal Verification */}
      <rect x="580" y="12" width="268" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="714" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. seL4 Formal Verification
      </text>
      <text x="714" y="50" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Machine-Checked Proofs (Isabelle/HOL)
      </text>
      <rect x="594" y="64" width="240" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="714" y="83" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">Spec ≅ 10k Lines of Code (LoC)</text>
      <text x="714" y="98" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">C refinement proved in Isabelle/HOL</text>

      <text x="714" y="125" textAnchor="middle" fontSize="12" fill="var(--ok)">↓</text>

      <rect x="594" y="132" width="240" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="714" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">Binary Translation Validation</text>
      <text x="714" y="166" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Compiled ARM/RISC-V matches C!</text>

      <text x="594" y="198" fontSize="8.8" fill="var(--text-secondary)">• Proves integrity &amp; confidentiality</text>
      <text x="594" y="216" fontSize="8.8" fill="var(--text-secondary)">• Zero buffer overflows / null derefs</text>
      <text x="594" y="234" fontSize="8.8" fill="var(--text-secondary)">• Trade-off: massive proof effort</text>
      <text x="594" y="254" fontSize="8.6" fontWeight="650" fill="var(--ok)">Cost: Hardware IPC (~100–300 cyc)</text>
    </svg>
  );
}

function ControlDataPlaneSplitSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 212"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Control plane versus data plane split comparing full kernel bypass with DPDK, IX, Caladan and Demikernel against Linux io_uring and AF_XDP shared rings"
      >
        {/* Left: Full Kernel Bypass */}
        <rect x="12" y="10" width="412" height="192" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
        <text x="218" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
          Full Kernel-Bypass Split (DPDK / SPDK / IX / Demikernel)
        </text>

        <rect x="26" y="42" width="170" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="111" y="61" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">Control Plane (Ring 0)</text>
        <text x="111" y="76" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">VFIO / IOMMU mapping</text>
        <text x="111" y="90" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Core allocation (Caladan)</text>

        <rect x="210" y="42" width="200" height="58" rx="5" fill="var(--accent-soft)" stroke="var(--purple)" />
        <text x="310" y="61" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">Data Plane (Ring 3 / Pinned)</text>
        <text x="310" y="76" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Run-to-completion poll loop</text>
        <text x="310" y="90" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Userspace TCP / RDMA / NVMe</text>

        <rect x="26" y="114" width="384" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeDasharray="4 3" />
        <text x="218" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)" fontWeight="650">
          Direct NIC / NVMe DMA Rings (0 syscalls · 0 interrupts · sub-10 µs)
        </text>

        <text x="26" y="170" fontSize="8.5" fill="var(--text-secondary)">
          • <tspan fontWeight="700">IX / Caladan:</tspan> Hardware-isolated dataplane (Intel VT-x) &amp; 10 µs core shift.
        </text>
        <text x="26" y="187" fontSize="8.5" fill="var(--text-secondary)">
          • <tspan fontWeight="700">Demikernel:</tspan> Portable zero-copy LibOS API over DPDK, RDMA &amp; SPDK.
        </text>

        {/* Right: Linux Asynchronous Rings */}
        <rect x="440" y="10" width="408" height="192" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="644" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
          Modern Linux Middle Ground (io_uring + AF_XDP)
        </text>

        <rect x="456" y="42" width="376" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="644" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Userspace App (POSIX + Standard Tooling)</text>
        <text x="644" y="77" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
          SQ/CQ Shared Memory Rings (mmap once · batch N ops)
        </text>

        <rect x="456" y="102" width="376" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="644" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Linux Kernel (Ring 0 Security &amp; Sharing)</text>
        <text x="644" y="137" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
          AF_XDP zero-copy UMEM packet pool · io_uring SQPOLL NVMe/Net
        </text>

        <text x="456" y="170" fontSize="8.7" fill="var(--text-secondary)">
          • Retains cgroups, firewalling, perf/eBPF observability &amp; dynamic core sharing.
        </text>
        <text x="456" y="187" fontSize="8.7" fill="var(--text-secondary)">
          • Captures 70–90% of DPDK/SPDK speed without rewriting the OS stack!
        </text>
      </svg>

      <div className="lab-grid-3" style={{ fontSize: '0.76rem' }}>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderLeft: '3px solid var(--purple)' }}>
          <strong>Run-to-completion &amp; VT-x:</strong> One pinned core runs RX→TCP→app→TX lock-free; <strong>VT-x</strong> is Intel’s hardware virtualization creating isolated guest CPU modes.
        </div>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
          <strong>RDMA &amp; DPDK/SPDK:</strong> <strong>RDMA</strong> lets NICs access remote RAM directly; <strong>DPDK</strong> (NIC) and <strong>SPDK</strong> (NVMe) poll device rings in Ring 3.
        </div>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
          <strong>AF_XDP UMEM &amp; io_uring:</strong> <code>AF_XDP</code> (fast Linux packet socket) maps a zero-copy userspace packet memory pool (<strong>UMEM</strong>); <code>io_uring</code> batches async ops in shared Submission/Completion Queues (SQ/CQ).
        </div>
      </div>
    </div>
  );
}

export const kernelArchitecturesTopic: Topic = {
  id: 'kernel-architectures',
  number: '9.1',
  title: 'Kernel Architectures and Protection Domains',
  summary:
    'Separating software modularity from hardware protection boundaries, TCB & IOMMU isolation, L4/seL4 IPC vs. copy/remap crossover math, and modern containment strategies.',
  status: 'ready',
  sections: [
    {
      id: 'architecture-families',
      number: '9.1.1',
      title: 'Protection Domains vs. Modularity: Kernel Families',
      depth: 'mechanism',
      summary:
        'Why monolithic kernels can be modular without hardware isolation, and how Monolithic, Microkernel, Exokernel, and Kernel-Bypass systems place the Ring 0 boundary.',
      prerequisites: ['Chapters 1–8 (Processes, Virtual Memory, File Systems, Hardware I/O, and Device Subsystems)'],
      terms: ['monolithic kernel', 'microkernel', 'exokernel', 'LibOS', 'kernel bypass', 'protection domain'],
      slides: [
        {
          id: 'driver-crash-motivation',
          title: 'Why Protection Boundaries Matter: The Buggy Driver Trade-Off',
          subtitle: 'Before comparing kernel families, trace how one 8-byte driver overflow behaves in Ring 0 versus Ring 3 — and anchor VFS, IPC, and IOMMU.',
          tag: 'Motivating Scenario',
          takeaway: 'Running drivers inside Ring 0 gives ~2–5 ns function calls at the cost of whole-machine crash blast radius; moving them to Ring 3 contains crashes via CPU page tables and an IOMMU, at the cost of IPC round-trips.',
          visual: <DriverCrashMotivationVisual />,
          terms: ['Ring 0', 'Ring 3', 'VFS', 'IPC', 'IOMMU', 'blast radius'],
          notes: (
            <>
              <p>
                Every OS architecture answers one core engineering dilemma: <strong>where should a buggy device
                driver or filesystem run?</strong> Suppose an audio or filesystem driver contains a classic 8-byte
                out-of-bounds buffer write:
              </p>
              <ul>
                <li>
                  <strong>In a monolithic kernel (Scenario A):</strong> Calls from the <strong>VFS</strong> (Virtual
                  File System) into the driver are ordinary ~2–5 ns function calls, but because the driver shares
                  Ring 0 page tables with the core scheduler and credential structures, that 8-byte corruption panics
                  or compromises the entire machine.
                </li>
                <li>
                  <strong>In a microkernel (Scenario B):</strong> The driver runs as an unprivileged Ring-3 server
                  process. Its bug triggers a localized page fault (<code>SIGSEGV</code>) inside its own address space
                  while an <strong>IOMMU</strong> (I/O Memory Management Unit) prevents its hardware device from using
                  DMA to touch kernel RAM. You pay <strong>IPC</strong> (Inter-Process Communication) round-trips on
                  normal requests, in exchange for surviving driver crashes cleanly.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'modularity-vs-protection',
          title: 'Software Modularity Is Not Hardware Protection',
          subtitle: 'Two completely orthogonal design axes explain why Linux is modular in source code yet monolithic at runtime.',
          tag: 'Mental Model',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title">Software Modularity (Code Organization)</div>
                <div className="kv-list" style={{ fontSize: '0.83rem' }}>
                  <div><strong>Boundary:</strong> Clean C/Rust interfaces (<code>struct file_operations</code>, VFS [Virtual File System] ops, pluggable schedulers, loadable <code>.ko</code> modules).</div>
                  <div><strong>Crossing cost:</strong> Indirect function call (~2–5 ns).</div>
                  <div><strong>Fault containment:</strong> <strong>None!</strong> All modules share one kernel virtual address space and Ring 0 privilege.</div>
                </div>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title">Hardware Protection Domain (Runtime Isolation)</div>
                <div className="kv-list" style={{ fontSize: '0.83rem' }}>
                  <div><strong>Boundary:</strong> Distinct page tables, CPU privilege rings, capability tables, or IOMMU (I/O Memory Management Unit) domains.</div>
                  <div><strong>Crossing cost:</strong> Trap / IPC / address-space switch (~100 ns – several µs + cache warmth).</div>
                  <div><strong>Fault containment:</strong> <strong>Enforced by silicon!</strong> A crashed driver cannot corrupt kernel memory.</div>
                </div>
              </div>
            </div>
          ),
          terms: ['protection domain', 'modularity', 'blast radius', 'Ring 0'],
          notes: (
            <>
              <p>
                A frequent misconception is that “monolithic” means “unstructured spaghetti code.” Linux is
                highly modular in software (pluggable VFS, filesystems, schedulers, loadable kernel modules),
                yet it is <strong>monolithic in protection</strong>: every subsystem and device driver runs in
                a single shared Ring 0 address space with unrestricted hardware access.
              </p>
              <p>
                Choosing a kernel architecture means deciding where to pay the hardware boundary crossing cost
                in exchange for smaller fault blast radius and a smaller Trusted Computing Base (TCB).
              </p>
            </>
          ),
        },
        {
          id: 'four-kernel-families',
          title: 'Where Should the Hardware Protection Boundary Sit?',
          subtitle: 'Step through how Monolithic, Microkernel, Exokernel, and Kernel-Bypass systems place the Ring 0 boundary.',
          tag: 'Architecture Taxonomy',
          fragments: 3,
          takeaway: 'Every kernel architecture trades Ring 0 crossing overhead against Trusted Computing Base (TCB) size and fault containment.',
          visual: <KernelArchitectureComparisonSvg />,
          terms: ['monolithic', 'hybrid kernel', 'microkernel', 'exokernel', 'kernel bypass', 'DPDK', 'SPDK'],
          notes: (
            <>
              <p>
                Once you separate <em>source modularity</em> from <em>hardware protection domains</em>, four major
                kernel families emerge along a spectrum from minimum crossing overhead to minimum Trusted Computing
                Base (<strong>TCB</strong> — the software/hardware whose compromise breaks system isolation):
              </p>
              <ul>
                <li>
                  <strong>Monolithic &amp; Hybrid kernels (Linux, FreeBSD, macOS XNU, Windows NT):</strong> Minimize
                  communication cost — VFS calls ext4 which calls the block layer via ordinary ~2 ns C function calls
                  and shared pointers. <strong>Hybrid kernels</strong> (like macOS XNU, which pairs a Mach-derived core
                  with a BSD subsystem, or Windows NT) adopt microkernel-inspired internal interfaces yet still run
                  filesystems and device drivers inside Ring 0 for performance — so they share a monolithic blast
                  radius where a single out-of-bounds write in a driver compromises the entire kernel.
                </li>
                <li>
                  <strong>Microkernels (L4, seL4, QNX, Fuchsia/Zircon):</strong> Minimize Ring 0 according to Liedtke’s
                  minimality principle (SOSP 1995): <em>a concept is tolerated inside the microkernel only if moving it
                  outside would prevent implementing the system’s required functionality</em>. Drivers, filesystems,
                  and network stacks run as isolated user servers communicating via capability-checked IPC.
                </li>
                <li>
                  <strong>Exokernels &amp; LibOSes</strong> (Engler et al., SOSP 1995) separate{' '}
                  <em>protection</em> from <em>abstraction</em>: the kernel safely multiplexes raw hardware
                  (pages, disk blocks, packet filters) while each application links a tailored Library OS (LibOS).
                </li>
                <li>
                  <strong>Kernel-bypass dataplanes:</strong> Systems like <strong>DPDK</strong> (Data Plane Development
                  Kit, for NICs), <strong>SPDK</strong> (Storage Performance Development Kit, for NVMe),{' '}
                  <strong>IX</strong> (Stanford’s protected dataplane OS), and <strong>Demikernel</strong> (Microsoft
                  Research’s datapath LibOS) split the OS into a Ring 0 <em>control plane</em> (device setup, IOMMU
                  mapping, allocation) and a userspace <em>data plane</em> (direct poll-mode hardware queues) to hit
                  sub-10 µs tail latency at 100–400 Gbps.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On μ-Kernel Construction',
              authors: 'Jochen Liedtke',
              venue: 'SOSP',
              year: 1995,
              note: 'Demonstrated that first-generation microkernel slowness (Mach) was an implementation failure, cutting IPC latency by ~10–20× in L4.',
            },
            {
              label: 'Exokernel: An Operating System Architecture for Application-Level Resource Management',
              authors: 'Dawson R. Engler, M. Frans Kaashoek, James O’Toole Jr.',
              venue: 'SOSP',
              year: 1995,
            },
          ],
        },
      ],
    },
    {
      id: 'tcb-iommu-and-crossover',
      number: '9.1.2',
      title: 'TCB Analysis, IOMMU Isolation, Microkernel IPC & Copy vs. Remap Math',
      depth: 'internals',
      summary:
        'Why CPU rings alone cannot isolate DMA-capable devices, how L4/seL4 achieve 10–20× faster IPC than Mach via capabilities and register rendezvous, and the exact payload size where zero-copy beats memcpy.',
      prerequisites: ['Section 9.1.1', 'Chapter 4 (TLB Shootdowns)', 'Chapter 7 (DMA & IOMMU)'],
      terms: ['TCB', 'Trusted Computing Base', 'IOMMU', 'DMA', 'VFIO', 'IPC fastpath', 'capability', 'zero-copy', 'TLB shootdown'],
      slides: [
        {
          id: 'tcb-and-iommu',
          title: 'Trusted Computing Base (TCB) & DMA / IOMMU Isolation',
          subtitle: 'Moving a driver to Ring 3 reduces the CPU TCB, but without an IOMMU, PCIe DMA punches straight through memory protection.',
          tag: 'Isolation Mechanism',
          fragments: 1,
          takeaway: 'CPU rings isolate instructions; only an IOMMU isolates bus-master PCIe DMA.',
          visual: <IommuIsolationDiagram />,
          terms: ['TCB', 'IOMMU', 'VT-d', 'AMD-Vi', 'SMMU', 'DMA', 'VFIO'],
          notes: (
            <>
              <p>
                The <strong>Trusted Computing Base (TCB)</strong> is the set of hardware, firmware, and software
                components whose failure or compromise can violate the system’s security or isolation guarantees.
                A full Linux kernel exceeds 30+ million lines of code (most of it device drivers), whereas the
                seL4 microkernel core is roughly ~10,000 lines of C.
              </p>
              <p>
                However, moving a PCIe network or storage driver out of Ring 0 does <em>not</em> automatically
                remove it from the TCB! High-speed peripherals use <strong>bus-master DMA</strong> (Direct Memory
                Access) to read and write RAM directly over PCIe without going through the CPU’s MMU. If an untrusted
                userspace driver can program arbitrary physical addresses into a NIC’s DMA descriptor ring, it can
                overwrite kernel page tables or credentials directly in DRAM.
              </p>
              <Callout kind="invariant" title="IOMMU Completes the Isolation Perimeter">
                An <strong>IOMMU</strong> (I/O Memory Management Unit: Intel VT-d, AMD-Vi, ARM SMMU) places a hardware
                page-table walker between PCIe devices and physical RAM. The kernel programs per-device I/O Virtual
                Address (<strong>IOVA</strong>) mappings so a device can DMA <em>only</em> into explicitly granted
                memory frames. This is what makes Linux <strong>VFIO</strong> (Virtual Function I/O — Linux’s
                IOMMU-backed userspace driver and VM device-passthrough framework; Chapter 10 unpacks full hypervisor
                passthrough and SR-IOV virtualization internals in §10.2.2), DPDK/SPDK userspace drivers, and seL4
                driver servers genuinely safe.
              </Callout>
            </>
          ),
        },
        {
          id: 'microkernel-ipc-internals',
          title: 'Microkernel IPC Internals: Capabilities, Rendezvous & Why L4 Beat Mach 20×',
          subtitle: 'First-generation microkernels (Mach) suffered 100 µs IPC stalls; L4 and seL4 cut IPC down to ~100–300 CPU cycles.',
          tag: 'IPC Fastpath',
          takeaway: 'L4/seL4 achieve fast IPC via unforgeable capability tables, synchronous register-only rendezvous (~64 B), and direct timeslice handoff — but cross-domain cache misses remain irreducible.',
          visual: <MicrokernelIpcSvg />,
          terms: ['IPC fastpath', 'Mach', 'L4', 'seL4', 'capability', 'CSpace', 'rendezvous IPC', 'PCID'],
          notes: (
            <>
              <p>
                In the late 1980s, first-generation microkernels like <strong>CMU Mach</strong> gained a reputation for
                being inherently slow (~30–60% slower than monolithic UNIX). Jochen Liedtke’s landmark <strong>L4</strong>{' '}
                work (SOSP 1995) proved that Mach’s slowness was an implementation flaw, not a fundamental law of
                microkernels — slashing IPC round-trip times by <strong>10–20×</strong> via three architectural shifts:
              </p>
              <ol>
                <li>
                  <strong>Synchronous Rendezvous (No Kernel Buffering):</strong> Mach allocated heap buffers inside the
                  kernel and copied messages twice (client → kernel port queue → server). L4/seL4 eliminate kernel
                  queues entirely: if the receiver is already waiting on the endpoint, the kernel transfers control
                  immediately with zero heap allocation.
                </li>
                <li>
                  <strong>Register-Only Short Messages (~64 B) &amp; Capability Tokens:</strong> Instead of validating
                  complex port rights and parsing variable-length buffers, seL4 indexes an unforgeable per-process{' '}
                  <strong>capability table (<code>CSpace</code>)</strong> in O(1) to verify invoke rights on an{' '}
                  <code>Endpoint</code>, then leaves the small message payload directly inside CPU registers (
                  <code>RDI</code>, <code>RSI</code>, <code>RDX</code>, <code>R8–R11</code>).
                </li>
                <li>
                  <strong>Direct Timeslice Handoff:</strong> Rather than putting the sender to sleep and running the
                  global scheduler, L4/seL4 switch page tables (<code>CR3</code> — the x86-64 control register holding
                  the active page-table root — while preserving TLB entries via hardware <code>PCID</code>/<code>ASID</code>{' '}
                  address-space tags) and donate the caller’s remaining timeslice straight to the waiting server thread.
                </li>
              </ol>
              <Callout kind="pitfall" title="The Irreducible Microkernel Tax: Cache Footprint">
                Even when the IPC instruction path itself takes only ~100–300 cycles, real applications pay an{' '}
                <strong>indirect cache tax</strong>: jumping from App → VFS Server → Block Driver Server → App
                repeatedly evicts hot L1 instruction/data cache lines and pollutes branch predictors. And whenever a
                payload exceeds ~64 bytes (e.g., a 16 KiB disk block or TCP frame), the OS must decide whether to copy
                bytes or remap virtual pages — explored in the interactive cost model next!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On μ-Kernel Construction',
              authors: 'Jochen Liedtke',
              venue: 'SOSP',
              year: 1995,
            },
            {
              label: 'seL4: Formal Verification of an OS Kernel',
              authors: 'Gerwin Klein, Kevin Elphinstone, Gernot Heiser, et al.',
              venue: 'SOSP',
              year: 2009,
            },
          ],
        },
        {
          id: 'copy-vs-remap-lab',
          title: 'IPC & Dataplane Trade-Off: Memory Copy vs. Page Remapping',
          subtitle: 'Zero-copy is not free — manipulating page tables and firing cross-core TLB shootdowns has a high fixed cost.',
          tag: 'Interactive Cost Model',
          visual: <CopyVsRemapLab />,
          terms: ['zero-copy', 'page remap', 'TLB shootdown', 'memcpy', 'crossover', 'MSG_ZEROCOPY', 'IPC'],
          notes: (
            <>
              <p>
                Microkernels, network stacks, and IPC libraries constantly face a classic systems trade-off when
                moving a buffer across two protection domains: <strong>copy the bytes</strong> or{' '}
                <strong>remap the underlying 4 KiB physical pages</strong> (virtual page flipping / zero-copy)?
              </p>
              <p>
                Experiment with the presets and sliders above. For small messages (e.g., 64 B – 16 KiB), modern CPUs
                copy cached data at ~25 GB/s (~0.65 µs for 16 KiB). By contrast, <strong>cross-domain page
                flipping</strong> requires acquiring page-table locks, mutating PTEs (~45 ns/page), and — if the
                sender’s address space is active on other CPU cores — issuing a synchronous{' '}
                <strong>TLB shootdown IPI</strong> (~2.5 µs) so no core retains stale write access to the donated page,
                pushing the crossover out to <strong>~84 KiB</strong>!
              </p>
              <Callout kind="production" title="Reconciling ~84 KiB (Page Flip) vs. ≥ 10 KiB (Linux MSG_ZEROCOPY)">
                Why does the Linux <code>MSG_ZEROCOPY</code> TCP transmit documentation report a much lower{' '}
                <strong>≥ 10 KiB</strong> crossover than our ~84 KiB cross-domain page-flip default? Click the{' '}
                <em>MSG_ZEROCOPY NIC Pin</em> preset above to see why:
                <ul>
                  <li>
                    <strong>Cross-domain page flipping (~84 KiB):</strong> Transfers ownership between two CPU address
                    spaces, so the kernel <em>must</em> unmap the sender’s PTEs and fire a synchronous{' '}
                    <strong>TLB shootdown IPI</strong> (~2.5 µs fixed cost).
                  </li>
                  <li>
                    <strong>Linux <code>MSG_ZEROCOPY</code> (≥ 10 KiB):</strong> Does <em>not</em> unmap pages or fire
                    TLB shootdowns — it merely increments page refcounts (pinning pages for NIC DMA) and notifies
                    userspace via the socket error queue (~0.3 µs fixed overhead), cutting the crossover by ~8×!
                  </li>
                  <li>
                    <strong>Persistent shared-memory rings (<code>io_uring</code>, DPDK):</strong> Avoid <em>both</em>{' '}
                    per-message copies and per-message page mutations by mapping a ring buffer once at setup time and
                    passing descriptor indices thereafter.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'modern-containment-and-sota',
      number: '9.1.3',
      title: 'Modern Containment, Formal Verification, and User Dataplanes',
      depth: 'sota',
      summary:
        'How production monolithic kernels harden Ring 0 (Rust-for-Linux, eBPF), what seL4 formally proves in Isabelle/HOL, and how modern kernel-bypass systems redesign the control/data-plane split.',
      prerequisites: ['Section 9.1.2 (TCB, Microkernel IPC & Copy vs. Remap Math)'],
      terms: ['Rust for Linux', 'eBPF', 'seL4', 'Isabelle/HOL', 'formal verification', 'DPDK', 'IX', 'Caladan', 'Demikernel', 'AF_XDP'],
      slides: [
        {
          id: 'sota-architectures',
          title: 'In-Kernel Safety & Formal Proofs: Rust-for-Linux, eBPF, seL4 & Framekernels',
          subtitle: 'Modern systems replace expensive hardware traps with compile-time ownership, load-time static verification, or machine-checked proofs.',
          tag: 'Containment SOTA',
          takeaway: 'Rust-for-Linux and eBPF trade hardware context switches for static safety inside Ring 0; seL4 verifies a C microkernel; Theseus, Asterinas Framekernel, and KFlex push intralingual & SFI kernel safety further.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <InKernelSafetySvg />
              <div className="panel-box" style={{ padding: '0.45rem 0.72rem', borderLeft: '3px solid var(--purple)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--purple)' }}>Frontier Intralingual &amp; Software Fault Isolation (SFI) Kernels:</strong>{' '}
                <strong>Theseus</strong> (OSDI 2020) enforces OS state &amp; live cell replacement via Rust lifetimes in one Single-Address-Space OS (<strong>SASOS</strong>) ·{' '}
                <strong>Asterinas Framekernel</strong> (USENIX ATC 2025) isolates all <code>unsafe</code> hardware code in a tiny <code>ostd</code> core (~14% Lines of Code [<strong>LoC</strong>]) while keeping drivers in safe Rust ·{' '}
                <strong>KFlex</strong> (SOSP 2024) pairs lightweight <strong>SFI</strong> (inline bounds/masking checks) with safe heaps for arbitrary Ring-0 extensions beyond eBPF&rsquo;s verifier limits.
              </div>
            </div>
          ),
          terms: ['Rust for Linux', 'eBPF', 'XDP', 'sched_ext', 'seL4', 'Isabelle/HOL', 'formal verification', 'Theseus', 'Asterinas Framekernel', 'KFlex'],
          notes: (
            <>
              <p>
                Historically, OS design looked like a rigid binary choice: <em>fast monolithic</em> vs.{' '}
                <em>safe microkernel</em>. Modern production kernels and formal-methods research blur that boundary
                through complementary containment models:
              </p>
              <ol>
                <li>
                  <strong>Rust-for-Linux (Linux 6.1+):</strong> Uses Rust’s compile-time ownership and borrow checker
                  to eliminate spatial and temporal memory-safety bugs — <strong>UAF</strong> (Use-After-Free),{' '}
                  <strong>OOB</strong> (Out-of-Bounds writes), and data races — in new device drivers while still
                  executing natively in Ring 0 with zero IPC overhead.
                </li>
                <li>
                  <strong>eBPF Verifier + JIT (Chapter 11: eBPF &amp; Observability) &amp; KFlex (SOSP 2024):</strong>{' '}
                  <strong>eBPF</strong> (extended Berkeley Packet Filter, Linux’s in-kernel verified bytecode sandbox
                  covered in full in Chapter 11) safely runs dynamic networking (<strong>XDP</strong>), scheduling (
                  <code>sched_ext</code>), and observability hooks in Ring 0. <strong>KFlex</strong> (Dwivedi et al.,
                  SOSP 2024) relaxes eBPF’s static-loop/verifier straitjacket using lightweight{' '}
                  <strong>Software Fault Isolation (SFI)</strong> and safe heap abstractions so extensions can maintain
                  rich stateful data structures safely.
                </li>
                <li>
                  <strong>Formally Verified Microkernels (seL4, SOSP 2009):</strong> Klein et al. proved functional
                  correctness of seL4’s ~10,000 Lines of Code (<strong>LoC</strong>) C core using{' '}
                  <strong>Isabelle/HOL</strong> from an abstract specification down to C and compiled ARM/RISC-V
                  binary — ruling out null dereferences, buffer overflows, and confidentiality leaks across capability
                  domains.
                </li>
                <li>
                  <strong>Intralingual &amp; Framekernel OSs — Theseus (OSDI 2020) &amp; Asterinas (USENIX ATC 2025):</strong>{' '}
                  <strong>Theseus</strong> uses Rust’s type/lifetime invariants across loosely coupled <em>cells</em> in a{' '}
                  <strong>Single-Address-Space OS (SASOS)</strong> to achieve fault isolation and live kernel upgrades
                  without hardware rings. <strong>Asterinas</strong> formalizes the <strong>Framekernel</strong>{' '}
                  architecture: an <code>unsafe</code>-quarantined minimal OS Framework (<code>ostd</code>) exposes safe
                  abstractions to safe-Rust OS Services (drivers, VFS, net) — achieving monolithic Linux ABI speed with
                  microkernel-sized TCB!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'seL4: Formal Verification of an OS Kernel',
              authors: 'Gerwin Klein, Kevin Elphinstone, Gernot Heiser, et al.',
              venue: 'ACM SOSP',
              year: 2009,
            },
            {
              label: 'Theseus: An Experiment in Operating System Structure and State Management',
              authors: 'Kevin Boos, Namitha Liyanage, Ramla Ijaz, Lin Zhong',
              venue: 'USENIX OSDI',
              year: 2020,
            },
            {
              label: 'KFlex: Flexible Kernel Extensions via Software Fault Isolation',
              authors: 'Kumar Kartikeya Dwivedi, Rishabh Iyer, Sanidhya Kashyap',
              venue: 'ACM SOSP',
              year: 2024,
            },
            {
              label: 'Asterinas: A Memory-Safe Framekernel Operating System',
              authors: 'Hongliang Tian et al.',
              venue: 'USENIX ATC',
              year: 2025,
            },
          ],
        },
        {
          id: 'sota-control-data-plane',
          title: 'Control/Data-Plane Split: DPDK, IX, Caladan, Demikernel vs. io_uring',
          subtitle: 'At 100–400 Gbps and sub-10 µs NVMe latency, systems split hardware setup (Ring 0) from poll-mode packet/block I/O (Ring 3).',
          tag: 'Dataplane SOTA',
          takeaway: 'Never adopt full kernel bypass (DPDK/SPDK) casually: benchmark Linux io_uring + AF_XDP first, and bypass the kernel only when syscall/interrupt overhead genuinely dominates your latency budget.',
          visual: <ControlDataPlaneSplitSvg />,
          terms: ['DPDK', 'SPDK', 'IX', 'Caladan', 'Demikernel', 'RDMA', 'run-to-completion', 'io_uring', 'AF_XDP'],
          notes: (
            <>
              <p>
                At 100–400 Gbps network speeds (~30–120 million packets/sec) and sub-10 µs NVMe SSD latencies, standard
                POSIX syscalls, hardware interrupts, and kernel lock contention can consume more CPU cycles than the
                application itself. Modern systems address this along a spectrum:
              </p>
              <ul>
                <li>
                  <strong>IX (OSDI 2014) &amp; Caladan (OSDI 2020):</strong> IX uses hardware virtualization (Intel{' '}
                  <strong>VT-x</strong> — CPU virtualization extensions that carve out isolated guest execution modes,
                  introduced in §9.2 and unpacked in Chapter 10) to isolate a high-throughput{' '}
                  <strong>run-to-completion</strong> dataplane (processing each packet from NIC RX to app response on
                  one pinned core with zero thread handoffs) from the Linux control plane. Caladan solves DPDK’s
                  wasted-core problem by dynamically reallocating CPU cores between latency-critical and batch
                  workloads at ~10 µs granularity.
                </li>
                <li>
                  <strong>Demikernel (SOSP 2021):</strong> Provides a portable zero-copy LibOS API over heterogeneous
                  kernel-bypass devices — <strong>DPDK</strong> (Data Plane Development Kit), <strong>SPDK</strong>{' '}
                  (Storage Performance Development Kit), and <strong>RDMA</strong> (Remote Direct Memory Access, where
                  NICs read/write remote server RAM directly without involving the remote CPU) — avoiding vendor SDK
                  lock-in.
                </li>
                <li>
                  <strong>Linux <code>io_uring</code> + <code>AF_XDP</code>:</strong> Reclaim 70–90% of kernel-bypass
                  throughput using persistent shared submission/completion memory rings (and a zero-copy userspace packet
                  memory region, <strong>UMEM</strong>, in <code>AF_XDP</code>) while keeping standard Linux security,
                  cgroups, and observability.
                </li>
              </ul>
              <Callout kind="research" title="Key Takeaway for Staff+ Architecture Reviews">
                Never adopt full kernel bypass (DPDK/SPDK) casually: you inherit responsibility for TCP congestion
                control, security patches, observability, core-pinning waste, and crash isolation. Benchmark{' '}
                <code>io_uring</code>, <code>AF_XDP</code>, and batching first — bypass the kernel only when measured
                syscall/interrupt overhead genuinely dominates your end-to-end tail-latency budget.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'IX: A Protected Dataplane Operating System for High Throughput and Low Latency',
              authors: 'Adam Belay, George Prekas, Ana Klimovic, Samuel Grossman, Christos Kozyrakis, Edouard Bugnion',
              venue: 'OSDI',
              year: 2014,
            },
            {
              label: 'Caladan: Mitigating Interference at Microsecond Timescales',
              authors: 'Joshua Fried, Zhenyuan Ruan, Amy Ousterhout, Adam Belay',
              venue: 'OSDI',
              year: 2020,
            },
            {
              label: 'The Demikernel Datapath OS Architecture for Microsecond-scale Datacenter Systems',
              authors: 'Irene Zhang, Amanda Raybuck, Pratyush Patel, et al.',
              venue: 'SOSP',
              year: 2021,
            },
          ],
        },
        {
          id: 'kernel-architectures-check',
          title: 'Diagnostic Check: Userspace Driver TCB & Zero-Copy Crossover',
          subtitle: 'Verify your mental model of hardware protection boundaries, IOMMU isolation, and copy-vs-remap math.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="An engineering team moves a 100 Gbps PCIe NIC driver out of Ring 0 into an unprivileged Ring 3 process (to shrink the kernel TCB) on a server where the IOMMU (Intel VT-d / AMD-Vi) is disabled in BIOS. At the same time, they replace memcpy with cross-domain 4 KiB virtual page flipping for 2 KiB RPC messages across 32 cores — and observe BOTH a critical security audit failure AND a 4× latency regression."
              prompt="Which diagnosis explains BOTH the security failure and the 4× latency regression?"
              options={[
                {
                  id: 'a',
                  label: 'Ring 3 processes cannot execute PCIe MMIO reads, so every packet traps into Ring 0, and 4 KiB page flipping fails because 2 KiB is not page-aligned.',
                  detail: 'MMIO traps explain both the latency spike and the security finding.',
                },
                {
                  id: 'b',
                  label: 'Without an IOMMU, the Ring 3 driver can program raw physical addresses into NIC bus-master DMA descriptors to overwrite Ring 0 kernel RAM (leaving it inside the TCB); and for 2 KiB payloads, page flipping’s ~2.5 µs TLB shootdown IPI far exceeds ~0.08 µs memcpy.',
                  detail: 'CPU rings do not govern PCIe DMA, and cross-domain page remapping only beats memcpy above ~80 KiB.',
                },
                {
                  id: 'c',
                  label: 'Disabling the IOMMU disables CPU Page Table isolation (CR3), while Linux MSG_ZEROCOPY always requires ≥ 1 MiB payloads to beat memcpy.',
                  detail: 'CPU MMU protection depends on IOMMU being enabled.',
                },
                {
                  id: 'd',
                  label: 'Moving a driver to Ring 3 converts the OS into a hybrid kernel like XNU, which forces Mach-style 100 µs buffered IPC on every packet.',
                  detail: 'Only formally verified microkernels like seL4 can run drivers in Ring 3 safely.',
                },
              ]}
              correctId="b"
              explanation="Two foundational OS invariants struck simultaneously: (1) CPU privilege rings and the CPU MMU only restrict CPU instructions — without an IOMMU (VT-d / AMD-Vi / SMMU) enforcing per-device IOVA page tables, a compromised Ring 3 NIC driver can instruct the NIC to DMA directly over Ring 0 kernel code/credentials, so it never actually left the TCB. (2) Cross-domain virtual page flipping requires mutating PTEs and firing a synchronous cross-core TLB shootdown IPI (~2.5+ µs), which is orders of magnitude slower than copying 2 KiB in cache (~80 ns at 25 GB/s)."
            />
          ),
          terms: ['TCB', 'IOMMU', 'bus-master DMA', 'TLB shootdown', 'zero-copy crossover'],
          notes: (
            <>
              <p>
                Always verify <em>both</em> halves of protection and performance when evaluating userspace drivers or
                microkernel designs: (1) is <strong>IOMMU isolation</strong> (Linux VFIO + VT-d/AMD-Vi) active so
                bus-master PCIe devices cannot bypass the CPU MMU? And (2) are payloads below the{' '}
                <strong>copy-vs-remap crossover</strong> using register IPC, direct copy, or persistent pre-mapped
                shared rings (<code>io_uring</code> / DPDK / <code>AF_XDP</code>) instead of per-message page-table
                remapping?
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
