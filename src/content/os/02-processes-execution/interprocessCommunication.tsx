import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, StateTrace } from '@/primitives';
import { SpscRingBufferLab } from './labs/SpscRingBufferLab';

function IpcParadigmsSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Message Passing via Kernel Buffer (two copies) versus Zero-Copy Shared Memory (direct RAM mapping)"
    >
      <defs>
        <marker id="ipcBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ipcGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Message Passing */}
      <rect x="12" y="10" width="384" height="225" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="204" y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        1. Message Passing (Pipes, AF_UNIX)
      </text>

      <rect x="28" y="50" width="140" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="98" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Process A</text>
      <text x="98" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">write(fd, buf, n)</text>

      <rect x="240" y="50" width="140" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="310" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Process B</text>
      <text x="310" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">read(fd, buf, n)</text>

      {/* Kernel boundary */}
      <line x1="22" y1="126" x2="386" y2="126" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="204" y="120" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-faint)">
        USER / KERNEL BOUNDARY (2 syscalls + 2 data copies)
      </text>

      <rect x="92" y="146" width="224" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="204" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Kernel Pipe / Socket Buffer
      </text>
      <text x="204" y="188" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Kernel enforces synchronization &amp; backpressure
      </text>

      <path d="M 98 102 L 150 144" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ipcBlue)" />
      <path d="M 258 144 L 310 104" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ipcBlue)" />

      {/* Right: Shared Memory */}
      <rect x="424" y="10" width="384" height="225" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="616" y="33" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        2. Shared Memory (shm_open / memfd)
      </text>

      <rect x="440" y="50" width="140" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="510" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Process A</text>
      <text x="510" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">ring-&gt;slot[h] = msg</text>

      <rect x="652" y="50" width="140" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="722" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Process B</text>
      <text x="722" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">msg = ring-&gt;slot[t]</text>

      {/* Zero-syscall path */}
      <line x1="434" y1="126" x2="798" y2="126" stroke="var(--ok-border)" strokeDasharray="5 3" />
      <text x="616" y="120" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--ok)">
        ZERO SYSCALLS ON DATA PATH (Direct User-Space Loads/Stores)
      </text>

      <rect x="504" y="146" width="224" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="616" y="170" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Shared Physical RAM Pages
      </text>
      <text x="616" y="188" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Mapped into both A &amp; B via mmap(MAP_SHARED)
      </text>

      <path d="M 510 102 L 562 144" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ipcGreen)" />
      <path d="M 670 144 L 722 104" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ipcGreen)" />
    </svg>
  );
}

function PipeWiringEofSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pipe lifecycle: pipe2 creates read end fd[0] and write end fd[1], fork duplicates both into parent and child, closing unused ends ensures EOF when parent finishes writing"
    >
      <defs>
        <marker id="pwBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pwGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Step 1: pipe2 + fork */}
      <rect x="14" y="12" width="232" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="130" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. pipe2(fds, O_CLOEXEC) + fork()
      </text>
      <rect x="28" y="44" width="204" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="130" y="61" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Parent (Writer)</text>
      <text x="130" y="77" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">fds[0] (read) · fds[1] (write)</text>
      <text x="130" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">close(fds[0]); // unused!</text>

      <rect x="28" y="112" width="204" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="130" y="129" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Child (Reader)</text>
      <text x="130" y="145" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">fds[0] (read) · fds[1] (write)</text>
      <text x="130" y="162" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">close(fds[1]); // MUST close!</text>

      {/* Arrow */}
      <line x1="246" y1="99" x2="278" y2="99" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#pwBlue)" />

      {/* Step 2: Clean Data Flow & EOF */}
      <rect x="282" y="12" width="268" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="416" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Clean Flow &amp; EOF Signal
      </text>
      <rect x="298" y="46" width="236" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="416" y="62" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Parent: write(fds[1]) → close(fds[1])
      </text>
      <text x="416" y="75" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Write-end f_count drops 1 → 0!
      </text>

      <line x1="416" y1="82" x2="416" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pwGreen)" />
      <text x="468" y="101" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">64 KiB kernel ring</text>

      <rect x="298" y="116" width="236" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="416" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Child: read(fds[0]) → returns 0 (EOF)
      </text>
      <text x="416" y="152" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Child finishes draining &amp; exits cleanly!
      </text>

      {/* Step 3: Classic EOF Hang Bug */}
      <rect x="564" y="12" width="242" height="174" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="685" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Classic EOF Hang Bug!
      </text>
      <text x="685" y="58" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Suppose Child forgets
      </text>
      <text x="685" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        close(fds[1])
      </text>
      <text x="685" y="98" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Parent exits → write-end
      </text>
      <text x="685" y="114" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f_count = 1 (still open in Child!)
      </text>
      <rect x="580" y="128" width="210" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="685" y="146" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        Child’s read(fds[0]) BLOCKS FOREVER!
      </text>
      <text x="685" y="162" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Waiting for itself to write data!
      </text>
    </svg>
  );
}

function MountNsVsNetNsSocketSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Filesystem AF_UNIX sockets isolated by mount namespace and chmod ACLs versus Abstract Namespace AF_UNIX sockets scoped strictly to network namespace and reachable via Kubernetes hostNetwork true"
    >
      <defs>
        <marker id="nsDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Filesystem Socket */}
      <rect x="12" y="10" width="388" height="185" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Filesystem Socket (/run/app.sock) — Isolated by Mount NS
      </text>
      <rect x="28" y="44" width="160" height="134" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="108" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Host Mount NS</text>
      <rect x="40" y="76" width="136" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="108" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">/run/app.sock</text>
      <text x="108" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">dir 0700 · sock 0660</text>
      <text x="108" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Protected by Unix</text>
      <text x="108" y="156" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">file &amp; dir permissions</text>

      {/* Barrier */}
      <line x1="206" y1="46" x2="206" y2="176" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="4 3" />
      <text x="206" y="189" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">BLOCKED (no hostPath)</text>

      <rect x="224" y="44" width="160" height="134" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="304" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Container Mount NS</text>
      <text x="304" y="96" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Separate rootfs</text>
      <text x="304" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">Cannot see /run/app.sock</text>
      <text x="304" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Safe even if Pod sets</text>
      <text x="304" y="160" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">hostNetwork: true</text>

      {/* Right: Abstract Socket */}
      <rect x="420" y="10" width="388" height="185" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        2. Abstract Socket (\0node-agent) — Scoped to Network NS!
      </text>
      <rect x="436" y="44" width="356" height="134" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 2" />
      <text x="614" y="62" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        SHARED HOST NETWORK NAMESPACE (hostNetwork: true)
      </text>

      <rect x="450" y="74" width="146" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="523" y="94" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Host Daemon</text>
      <text x="523" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">@node-agent</text>
      <text x="523" y="130" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">No inode on disk!</text>
      <text x="523" y="146" textAnchor="middle" fontSize="8.2" fill="var(--danger)">ZERO chmod ACLs!</text>

      <rect x="632" y="74" width="146" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="705" y="94" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">Compromised Pod</text>
      <text x="705" y="112" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Isolated mount-ns</text>
      <text x="705" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Non-root UID 1000</text>
      <text x="705" y="146" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">connect(&quot;\0node-agent&quot;)</text>

      {/* Escape Arrow */}
      <line x1="632" y1="118" x2="600" y2="118" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#nsDanger)" />
    </svg>
  );
}

function CacheLineFalseSharingSvg() {
  return (
    <svg
      viewBox="0 0 820 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="64-byte hardware cache line comparison: unpadded head and tail colliding inside Cache Line 0 causing MESI Read-For-Ownership ping-pong versus alignas(64) giving Core 0 and Core 1 separate cache lines"
    >
      {/* Left: Unpadded */}
      <rect x="12" y="10" width="388" height="165" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="206" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Unpadded Struct → False Sharing (MESI RFO Ping-Pong)
      </text>
      <rect x="28" y="42" width="356" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="206" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ONE 64-Byte Hardware Cache Line (Bytes 0..63)
      </text>
      <rect x="38" y="64" width="110" height="23" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="93" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">head (0..7 B)</text>
      <rect x="154" y="64" width="110" height="23" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="209" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">tail (8..15 B)</text>
      <rect x="270" y="64" width="104" height="23" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="322" y="79" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">16..63 B</text>

      <text x="206" y="116" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Core 0 writes head ↔ Core 1 writes tail
      </text>
      <text x="206" y="134" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Every cross-core write sends a hardware MESI RFO
      </text>
      <text x="206" y="150" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        (Read-For-Ownership) invalidating the other core’s L1!
      </text>

      {/* Right: Padded */}
      <rect x="420" y="10" width="388" height="165" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        alignas(64) Padded → Independent L1 Ownership
      </text>
      <rect x="436" y="42" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="448" y="59" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Cache Line #0 (Bytes 0..63) — Core 0 Private L1
      </text>
      <text x="448" y="76" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        head (8 B) + cached_tail (8 B) + [48 B padding]
      </text>

      <rect x="436" y="94" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="448" y="111" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Cache Line #1 (Bytes 64..127) — Core 1 Private L1
      </text>
      <text x="448" y="128" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        tail (8 B) + cached_head (8 B) + [48 B padding]
      </text>

      <text x="614" y="158" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Zero false sharing — 5–10× higher throughput!
      </text>
    </svg>
  );
}

function PipeSpliceKernelSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux kernel 64 KiB circular pipe buffer showing 16 page slots, PIPE_BUF 4096-byte atomic writes, and splice zero-copy page pointer handoff"
    >
      <defs>
        <marker id="pipeBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pipeGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: User Space */}
      <rect x="16" y="10" width="196" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="114" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Writer(s) — fd[1]</text>
      <text x="114" y="49" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">write ≤ PIPE_BUF (4096 B)</text>
      <text x="114" y="61" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Atomic · no interleaving</text>

      <rect x="608" y="10" width="196" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="706" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Reader — fd[0]</text>
      <text x="706" y="49" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">read() / splice()</text>
      <text x="706" y="61" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">EOF when all fd[1] close</text>

      {/* Boundary */}
      <line x1="14" y1="84" x2="806" y2="84" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="410" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-faint)">
        USER SPACE ↑  ·  KERNEL SPACE ↓ (pipe_inode_info)
      </text>

      {/* Kernel Pipe Ring Box */}
      <rect x="24" y="96" width="772" height="128" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="116" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Kernel Pipe Buffer Ring: 16 × 4 KiB Pages = 64 KiB Default (F_SETPIPE_SZ tunable)
      </text>

      {/* 8 visible slots representing 16 pages */}
      {[
        { label: 'P0', state: 'used', x: 56 },
        { label: 'P1', state: 'used', x: 142 },
        { label: 'P2', state: 'used', x: 228 },
        { label: 'P3', state: 'used', x: 314 },
        { label: 'P4', state: 'free', x: 400 },
        { label: 'P5', state: 'free', x: 486 },
        { label: '···', state: 'free', x: 572 },
        { label: 'P15', state: 'free', x: 658 },
      ].map((slot) => (
        <g key={slot.label}>
          <rect
            x={slot.x}
            y="128"
            width="76"
            height="36"
            rx="6"
            fill={slot.state === 'used' ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={slot.state === 'used' ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth={slot.state === 'used' ? '1.6' : '1.1'}
          />
          <text
            x={slot.x + 38}
            y="145"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={slot.state === 'used' ? 'var(--accent)' : 'var(--text-muted)'}
          >
            {slot.label}
          </text>
          <text x={slot.x + 38} y="158" textAnchor="middle" fontSize="8.5" fill="var(--text-faint)">
            {slot.state === 'used' ? 'struct page*' : 'empty 4 KiB'}
          </text>
        </g>
      ))}

      {/* Arrows into and out of ring */}
      <path d="M 114 68 L 114 96" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pipeBlue)" />
      <path d="M 706 96 L 706 70" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pipeGreen)" />

      {/* Splice zero-copy path */}
      <rect x="56" y="176" width="678" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="395" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Zero-Copy splice(file_fd → pipe_fd) &amp; splice(pipe_fd → sock_fd)
      </text>
      <text x="395" y="206" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Moves struct page* references (refcount++) directly between Page Cache, Pipe Ring, and NIC Socket — 0 bytes copied to User RAM!
      </text>
    </svg>
  );
}

const SCM_RIGHTS_CODE = `/* Send an open file descriptor over an AF_UNIX socket via SCM_RIGHTS */
int send_fd(int unix_sock, int fd_to_send) {
    char dummy = 'F';  /* POSIX requires >= 1 byte of real payload data */
    struct iovec iov = { .iov_base = &dummy, .iov_len = 1 };

    union {
        char buf[CMSG_SPACE(sizeof(int))];
        struct cmsghdr align;  /* Guarantees strict cmsghdr alignment */
    } u = {0};

    struct msghdr msg = {
        .msg_iov        = &iov,
        .msg_iovlen     = 1,
        .msg_control    = u.buf,
        .msg_controllen = sizeof(u.buf),
    };

    struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg);
    cmsg->cmsg_level = SOL_SOCKET;
    cmsg->cmsg_type  = SCM_RIGHTS;
    cmsg->cmsg_len   = CMSG_LEN(sizeof(int));
    memcpy(CMSG_DATA(cmsg), &fd_to_send, sizeof(int));

    return sendmsg(unix_sock, &msg, MSG_NOSIGNAL);
}

int recv_fd(int unix_sock) {
    char dummy;
    struct iovec iov = { .iov_base = &dummy, .iov_len = 1 };
    union { char buf[CMSG_SPACE(sizeof(int))]; struct cmsghdr align; } u;
    struct msghdr msg = {
        .msg_iov = &iov, .msg_iovlen = 1,
        .msg_control = u.buf, .msg_controllen = sizeof(u.buf),
    };

    /* MSG_CMSG_CLOEXEC atomically sets FD_CLOEXEC on the new FD! */
    if (recvmsg(unix_sock, &msg, MSG_CMSG_CLOEXEC) <= 0) return -1;
    struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg);
    if (!cmsg || cmsg->cmsg_level != SOL_SOCKET || cmsg->cmsg_type != SCM_RIGHTS) return -1;

    int new_fd;
    memcpy(&new_fd, CMSG_DATA(cmsg), sizeof(int));
    return new_fd;  /* Different integer, SAME kernel struct file! */
}`;

const VYUKOV_MPMC_CODE = `/* Dmitry Vyukov's Bounded Lock-Free MPMC Ring Buffer (N = power of 2) */
typedef struct {
    _Atomic uint64_t seq;   /* Per-slot turn counter: init cell[i].seq = i */
    uint64_t         data;  /* Payload (or base-relative shm offset) */
} Cell;

typedef struct {
    _Alignas(64) Cell             cells[N];
    _Alignas(64) _Atomic uint64_t enqueue_pos;  /* Shared by producers */
    _Alignas(64) _Atomic uint64_t dequeue_pos;  /* Shared by consumers */
} MpmcRing;

bool mpmc_enqueue(MpmcRing *q, uint64_t val) {
    uint64_t pos = atomic_load_explicit(&q->enqueue_pos, memory_order_relaxed);
    for (;;) {
        Cell *cell = &q->cells[pos & (N - 1)];
        uint64_t seq = atomic_load_explicit(&cell->seq, memory_order_acquire);
        int64_t diff = (int64_t)seq - (int64_t)pos;
        if (diff == 0) {                        /* Slot is ready for THIS turn */
            if (atomic_compare_exchange_weak_explicit(&q->enqueue_pos,
                    &pos, pos + 1, memory_order_relaxed, memory_order_relaxed)) {
                cell->data = val;               /* Exclusive ownership of cell */
                atomic_store_explicit(&cell->seq, pos + 1, memory_order_release);
                return true;
            }
        } else if (diff < 0) {
            return false;                       /* Ring is full */
        } else {
            pos = atomic_load_explicit(&q->enqueue_pos, memory_order_relaxed);
        }
    }
}

bool mpmc_dequeue(MpmcRing *q, uint64_t *out) {
    uint64_t pos = atomic_load_explicit(&q->dequeue_pos, memory_order_relaxed);
    for (;;) {
        Cell *cell = &q->cells[pos & (N - 1)];
        uint64_t seq = atomic_load_explicit(&cell->seq, memory_order_acquire);
        int64_t diff = (int64_t)seq - (int64_t)(pos + 1);
        if (diff == 0) {                        /* Producer finished publishing */
            if (atomic_compare_exchange_weak_explicit(&q->dequeue_pos,
                    &pos, pos + 1, memory_order_relaxed, memory_order_relaxed)) {
                *out = cell->data;
                atomic_store_explicit(&cell->seq, pos + N, memory_order_release);
                return true;
            }
        } else if (diff < 0) {
            return false;                       /* Ring is empty */
        } else {
            pos = atomic_load_explicit(&q->dequeue_pos, memory_order_relaxed);
        }
    }
}`;

export const interprocessCommunicationTopic: Topic = {
  id: 'interprocess-communication',
  number: '2.3',
  title: 'Interprocess Communication (IPC)',
  summary:
    'Cross the process isolation boundary safely and fast: pipes, FIFOs & splice(), deep Unix domain sockets (SOCK_SEQPACKET, abstract namespaces, SCM_RIGHTS, SO_PEERCRED), eventfd/signalfd/timerfd, memfd sealing, and lock-free SPSC/MPMC shared-memory rings.',
  status: 'ready',
  sections: [
    {
      id: 'ipc-paradigms-and-pipes',
      number: '2.3.1',
      title: 'IPC Paradigms, Pipes & FIFOs in Depth, and splice()',
      depth: 'concept',
      summary:
        'Contrast kernel-mediated message passing with zero-copy shared memory, master Linux pipe buffer internals (64 KiB ring, PIPE_BUF atomicity, SIGPIPE/MSG_NOSIGNAL, splice), and compare modern IPC latencies.',
      prerequisites: ['Topic 2.1 (Address Spaces & File Descriptors)', 'Topic 2.2 (Blocking & Context Switching)'],
      terms: ['IPC', 'message passing', 'shared memory', 'pipe2', 'FIFO', 'mkfifo', 'PIPE_BUF', 'SIGPIPE', 'EPIPE', 'MSG_NOSIGNAL', 'splice'],
      slides: [
        {
          id: 'ipc-two-paradigms',
          title: 'Two Paradigms of IPC: Message Passing vs. Shared Memory',
          subtitle: 'Processes are isolated by default — IPC is how the OS builds controlled bridges between them.',
          tag: 'Core Trade-off',
          takeaway: 'Message passing buys automatic synchronization and clean fault isolation at the cost of syscalls and copies; shared memory buys nanosecond zero-copy speed at the cost of explicit user-space synchronization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <IpcParadigmsSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>On-Canvas Term Decoder:</strong>{' '}
                <strong><code>AF_UNIX</code></strong> = Unix Domain Socket (local kernel-only socket addressed by path or
                kernel name); <strong><code>shm_open</code></strong> = POSIX call creating a named shared-memory file in{' '}
                <code>/dev/shm</code>; <strong><code>memfd</code></strong> (<code>memfd_create</code>) = anonymous
                RAM-backed file descriptor with no filesystem path;{' '}
                <strong><code>mmap(MAP_SHARED)</code></strong> = maps the same physical RAM pages into both processes
                so writes are immediately visible across processes.
              </div>
            </div>
          ),
          terms: ['message passing', 'shared memory', 'zero-copy', 'mmap', 'MAP_SHARED'],
          notes: (
            <>
              <p>
                Every IPC mechanism in every modern OS reduces to one of two designs (or a hybrid of both):
              </p>
              <ul>
                <li>
                  <strong>Message Passing (Pipes, FIFOs, Unix Domain Sockets, Message Queues):</strong> The kernel
                  owns the transport buffer and mediates every transfer. You get{' '}
                  <strong>implicit synchronization</strong> (reader blocks automatically when empty; writer blocks
                  when full), clean backpressure, and strong fault isolation (a buggy Process A cannot corrupt
                  Process B’s heap or pointers). The price is entering Kernel Mode and copying bytes twice
                  (User A → Kernel → User B).
                </li>
                <li>
                  <strong>Shared Memory (<code>shm_open</code>, <code>memfd_create</code> + <code>mmap(MAP_SHARED)</code>):</strong>{' '}
                  The kernel is invoked <em>once at setup time</em> to map the exact same physical DRAM pages
                  into both processes’ virtual address spaces (<code>MAP_SHARED</code> ensures writes are visible
                  to every process mapping the region, rather than private Copy-on-Write). After setup, Process A’s
                  store is visible to Process B in <strong>~40–100 nanoseconds</strong> via hardware{' '}
                  <strong>cache coherence</strong> (the CPU’s MESI protocol automatically synchronizing shared lines
                  across cores, explained in Section 2.3.3) — zero syscalls and zero copies! However, <em>you</em>{' '}
                  must synchronize access and defend against a crashing or malicious peer.
                </li>
              </ul>
              <Callout kind="production" title="Real-World Hybrid Pattern: AF_UNIX Control Plane + memfd Data Plane">
                Production systems rarely pick <em>only</em> one paradigm — Wayland, Chromium Mojo, and PipeWire
                combine both: tiny control messages, credentials, and <code>memfd</code> descriptors travel over an{' '}
                <code>AF_UNIX</code> socket, while megabyte frames and audio rings flow lock-free through shared RAM!
              </Callout>
            </>
          ),
        },
        {
          id: 'pipes-and-fifos-basics',
          title: 'Pipes & FIFOs Basics: FD Wiring, EOF Hang Bug & PIPE_BUF',
          subtitle: 'How a shell connects two processes with pipe2() + fork() — and the two rules every engineer must get right.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Always close unused pipe ends after fork() or readers hang forever waiting for EOF; writes ≤ PIPE_BUF (4096 B) are guaranteed atomic across concurrent writers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PipeWiringEofSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PIPE_BUF = 4096 B Atomicity Guarantee
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      POSIX guarantees that any <code>write()</code> of <strong>≤ <code>PIPE_BUF</code></strong>{' '}
                      (4096 B on Linux) into a pipe or FIFO is <strong>atomic</strong> — multiple concurrent writers
                      never interleave mid-message. Writes <code>&gt; 4096 B</code> may split and interleave!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Named Pipes — FIFOs (mkfifo)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Anonymous <code>pipe2()</code> requires a shared ancestor (<code>fork()</code>). A{' '}
                      <strong>FIFO</strong> (<code>mkfifo("/tmp/ingest", 0600)</code>) binds a filesystem path so
                      unrelated processes can rendezvous (<code>open()</code> blocks until both ends arrive) — still
                      backed purely by the 64 KiB kernel RAM ring (zero disk I/O!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['pipe2', 'O_CLOEXEC', 'EOF', 'PIPE_BUF', 'FIFO', 'mkfifo'],
          notes: (
            <>
              <p>
                Under the hood in Linux (<code>fs/pipe.c</code>), both anonymous pipes (<code>pipe2(fds, O_CLOEXEC)</code>)
                and named FIFOs share the exact same kernel structure (<code>struct pipe_inode_info</code>), exposed
                as two File Descriptors: <code>fds[0]</code> (read end) and <code>fds[1]</code> (write end).
              </p>
              <ul>
                <li>
                  <strong>EOF &amp; the Classic Fork Hang Bug:</strong> A reader receives <code>EOF</code>{' '}
                  (<code>read() == 0</code>) <em>only</em> when the open reference count (<code>f_count</code>) of
                  the write end drops to zero across <em>all</em> processes. If a child reader forgets to call{' '}
                  <code>close(fds[1])</code> after <code>fork()</code>, it keeps its own write end alive and hangs
                  forever even after the parent exits!
                </li>
                <li>
                  <strong>Named Pipes — FIFOs (<code>mkfifo</code>):</strong> Anonymous <code>pipe2()</code> only works
                  between related processes after <code>fork()</code>. Calling <code>mkfifo("/tmp/ingest", 0600)</code>{' '}
                  attaches a named directory entry to the same 64 KiB kernel RAM ring so completely unrelated processes
                  can rendezvous by pathname (<code>open()</code> blocks until both reader and writer attach), still with
                  zero disk I/O!
                </li>
                <li>
                  <strong>Why <code>PIPE_BUF</code> matters:</strong> Multi-worker log pipelines often write small
                  structured records (&lt; 4 KiB) to a shared pipe/FIFO without user-space locks because POSIX
                  guarantees those writes will never tear or interleave!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pipes-fifos-and-splice',
          title: 'SIGPIPE, Backpressure & Zero-Copy splice() Internals',
          subtitle: 'Inside Linux’s 64 KiB 16-page kernel pipe ring: handling dead readers, flow control, and zero-copy page handoffs.',
          tag: 'Kernel Pipe Internals',
          fragments: 1,
          takeaway: 'Linux pipes hold 16 × 4 KiB kernel page references: writing with 0 readers raises fatal SIGPIPE (ignore it or pass MSG_NOSIGNAL), full pipes enforce backpressure, and splice() moves pages with 0 user copies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PipeSpliceKernelSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      SIGPIPE / EPIPE &amp; Backpressure (O_NONBLOCK)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Writing to a pipe/socket with <strong>0 open readers</strong> raises fatal{' '}
                      <strong><code>SIGPIPE</code></strong> (servers ignore <code>SIGPIPE</code> or pass{' '}
                      <code>MSG_NOSIGNAL</code> to get recoverable <code>-1 / EPIPE</code>). When all 64 KiB are
                      full, blocking <code>write()</code> sleeps (automatic backpressure) or returns{' '}
                      <code>EAGAIN</code> ("try again") under <code>O_NONBLOCK</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Zero-Copy splice() &amp; tee() via struct page*
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because Linux stores pipe data as 16 <code>struct page *</code> physical-page descriptors,{' '}
                      <code>splice()</code> moves page references directly between the OS{' '}
                      <strong>Page Cache</strong> (cached file RAM, Ch 6), the pipe ring, and a network socket —
                      transferring gigabytes with <strong>zero copies to User RAM</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SIGPIPE', 'EPIPE', 'MSG_NOSIGNAL', 'O_NONBLOCK', 'EAGAIN', 'F_SETPIPE_SZ', 'splice', 'tee', 'struct page'],
          notes: (
            <>
              <p>
                A Linux pipe buffer ring defaults to <strong>16 × 4 KiB = 64 KiB</strong> (resizable via{' '}
                <code>fcntl(fd, F_SETPIPE_SZ, bytes)</code> up to <code>/proc/sys/fs/pipe-max-size</code>).
              </p>
              <ul>
                <li>
                  <strong>Why <code>SIGPIPE</code> exists (and why servers hate it):</strong> In a shell pipeline{' '}
                  <code>yes | head -n 5</code>, <code>head</code> exits after 5 lines and closes the read end;
                  the kernel sends <code>SIGPIPE</code> to cleanly terminate <code>yes</code>. In a long-lived
                  network or IPC server, however, a client disconnecting mid-response must <em>never</em> kill the
                  entire server process — always ignore <code>SIGPIPE</code> at startup (and pass{' '}
                  <code>MSG_NOSIGNAL</code> inside libraries that must not mutate process-wide signal handlers!).
                </li>
                <li>
                  <strong>Zero-Copy <code>splice()</code> &amp; <code>tee()</code>:</strong>{' '}
                  <code>splice(in_fd, ..., pipe_wr, ...)</code> followed by{' '}
                  <code>splice(pipe_rd, ..., sock_fd, ...)</code> increments <code>struct page</code> refcounts
                  inside the kernel without touching User Mode buffers (<code>tee()</code> even duplicates page
                  pointers between two pipes with zero byte copies).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Manual Pages: pipe(7), splice(2), tee(2)',
              authors: 'Michael Kerrisk & Linux man-pages project',
              note: 'Authoritative specification of PIPE_BUF atomicity, pipe capacity tuning, and zero-copy splice().',
            },
          ],
        },
        {
          id: 'ipc-latency-landscape',
          title: 'Modern Linux IPC Latency Landscape',
          subtitle: 'Toggle Log₁₀ vs. Linear scale to see why latency-critical pipelines eliminate syscalls from the hot path.',
          tag: 'Latency Numbers',
          takeaway: 'Avoiding the kernel trap + context switch cuts cross-process communication latency by ~50–100× (from ~4 µs down to ~60 ns).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <MetricChart
                title="One-Way Cross-Process Small-Message Latency (Same-Socket Linux x86-64)"
                defaultScale="log"
                items={[
                  {
                    label: 'Lock-Free SPSC Shared Memory (Busy-Poll)',
                    sublabel: 'Single-Producer Single-Consumer memfd/shm + alignas(64) — 1 L3 cache-to-cache MESI transfer',
                    value: 65,
                    displayValue: '~40–100 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Shared Memory + eventfd / futex Wakeup',
                    sublabel: 'Zero-copy payload + kernel sleep-queue wakeup (futex, Ch 5)',
                    value: 1800,
                    displayValue: '~1.5–3 µs',
                    tone: 'teal',
                  },
                  {
                    label: 'Linux Pipe / AF_UNIX Socket',
                    sublabel: '2 syscalls + 2 buffer copies + scheduler wakeup',
                    value: 4500,
                    displayValue: '~3–6 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'TCP Loopback (127.0.0.1)',
                    sublabel: 'Full IP/TCP stack, sk_buff packet alloc & loopback softirqs',
                    value: 20000,
                    displayValue: '~15–30 µs',
                    tone: 'warn',
                  },
                ]}
                footnote="Measured on isolated cores within a single NUMA socket; cross-socket NUMA transfers add ~50–100 ns to cache-coherent shared memory and several µs to wakeups."
              />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Acronyms Explained:</strong>{' '}
                <strong>SPSC</strong> = Single-Producer, Single-Consumer (1 writer, 1 reader);{' '}
                <strong>MESI</strong> = Modified/Exclusive/Shared/Invalid (CPU hardware cache-coherence protocol);{' '}
                <strong><code>sk_buff</code></strong> = Linux’s kernel network packet buffer struct;{' '}
                <strong><code>softirqs</code></strong> = deferred kernel software-interrupt handlers that process network
                packets outside hardware IRQ context.
              </div>
            </div>
          ),
          terms: ['IPC latency', 'MESI cache transfer', 'busy-poll', 'futex', 'eventfd', 'TCP loopback'],
          notes: (
            <>
              <p>
                Notice the dramatic <strong>~60× cliff</strong> between a Lock-Free Shared Memory SPSC ring
                (~65 ns) and a standard Linux Pipe or Unix Domain Socket (~4.5 µs). The pipe isn’t slow because
                copying 64 bytes is slow — copying 64 bytes takes ~3 nanoseconds! The pipe is slow because of the{' '}
                <strong>syscall boundary + kernel lock acquisition + sleeping/waking the peer thread</strong>.
              </p>
              <p>
                Also notice why local daemons (PostgreSQL, Redis, Docker, Envoy sidecars) strongly prefer{' '}
                <strong><code>AF_UNIX</code></strong> over TCP loopback (<code>127.0.0.1</code>): skipping IP
                routing, TCP congestion control, <code>sk_buff</code> (kernel network packet buffer) allocations,
                and loopback <code>softirqs</code> (deferred kernel network handlers) slashes latency by{' '}
                <strong>~4–5×</strong> while gaining kernel-enforced peer authentication (<code>SO_PEERCRED</code>)
                and FD passing (<code>SCM_RIGHTS</code>).
              </p>
            </>
          ),
        },
        {
          id: 'check-pipe-eof-and-pipe-buf',
          title: 'Retrieval Check: Pipe EOF Fork-Hang Bug & PIPE_BUF Atomicity',
          subtitle: 'Diagnose a stalled parent-child pipeline and verify multi-writer atomicity guarantees.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A parent calls pipe2(fds, O_CLOEXEC) and fork(). Parent writes 200 bytes to fds[1], closes fds[1], and waits for the child. The child reads in a loop 'while (read(fds[0], buf, sizeof(buf)) > 0)' — but the child forgot to call close(fds[1]). Meanwhile, two other workers write 8 KiB log records concurrently into a shared FIFO."
              prompt="What happens in BOTH scenarios?"
              options={[
                {
                  id: 'a',
                  label: 'Child hangs in read() because its unclosed fds[1] blocks EOF; 8 KiB FIFO writes exceed PIPE_BUF and can interleave',
                  detail: 'EOF fires only when ALL write FDs close; POSIX guarantees atomicity only for writes ≤ PIPE_BUF',
                },
                {
                  id: 'b',
                  label: 'Child gets SIGPIPE right after parent closes fds[1]; FIFO writes up to 64 KiB are always atomic on Linux',
                  detail: 'Closing the parent’s write end triggers SIGPIPE on the reader',
                },
                {
                  id: 'c',
                  label: 'Child reads 200 bytes and cleanly sees EOF when parent closes fds[1]; 8 KiB FIFO writes fail with EPIPE',
                  detail: 'Kernel ignores the child’s own inherited write FD when computing EOF',
                },
                {
                  id: 'd',
                  label: 'Parent blocks in write(fds[1]) because 200 bytes overflows the pipe ring; FIFO writes serialize on disk',
                  detail: 'Pipes have a 128-byte buffer and FIFOs flush to disk',
                },
              ]}
              correctId="a"
              explanation="Two foundational pipe invariants apply here: (1) A pipe reader receives EOF (read() == 0) ONLY when the kernel write-end reference count (f_count) drops to 0 across ALL processes — because the child forgot to close its inherited fds[1], f_count remains 1 and read() blocks forever waiting for data that will never come! (2) POSIX guarantees atomic, non-interleaved pipe/FIFO writes ONLY for sizes ≤ PIPE_BUF (4096 bytes on Linux); concurrent 8 KiB writes can split and corrupt each other mid-record."
            />
          ),
          terms: ['pipe2', 'EOF hang bug', 'f_count', 'PIPE_BUF', 'FIFO', 'atomicity'],
          notes: (
            <p>
              A pipe reader only observes <code>EOF</code> (<code>read() == 0</code>) once the kernel’s write-end
              reference count (<code>f_count</code>) hits zero across every process, so forgetting to close inherited{' '}
              <code>fds[1]</code> after <code>fork()</code> causes permanent reader hangs. For concurrent writers, POSIX
              guarantees non-interleaved atomic writes only up to <code>PIPE_BUF</code> (4096 bytes on Linux), so larger
              messages require explicit framing or external synchronization. Always follow the pipe hygiene checklist:
              create pipes with <code>pipe2(fds, O_CLOEXEC)</code>, close unused ends immediately after{' '}
              <code>fork()</code>, and ignore <code>SIGPIPE</code> in long-lived servers.
            </p>
          ),
        },
      ],
    },
    {
      id: 'unix-domain-sockets-and-event-fds',
      number: '2.3.2',
      title: 'Unix Domain Sockets (AF_UNIX) & Event FDs Deep Dive',
      depth: 'mechanism',
      summary:
        'Master SOCK_STREAM vs. SOCK_DGRAM vs. SOCK_SEQPACKET, filesystem vs. Linux abstract namespace sockets (and Kubernetes netns leaks), real C SCM_RIGHTS FD passing, SO_PEERCRED authentication, and eventfd/signalfd/timerfd.',
      prerequisites: ['Section 2.3.1 (IPC Paradigms & Pipes)', 'Topic 2.1.2 (3-Level File Descriptor Table)'],
      terms: ['AF_UNIX', 'SOCK_STREAM', 'SOCK_DGRAM', 'SOCK_SEQPACKET', 'abstract namespace socket', 'SCM_RIGHTS', 'MSG_CMSG_CLOEXEC', 'SO_PEERCRED', 'SCM_CREDENTIALS', 'eventfd', 'signalfd', 'timerfd'],
      slides: [
        {
          id: 'af-unix-types-and-namespaces',
          title: 'AF_UNIX 101 & Socket Types (STREAM / DGRAM / SEQPACKET)',
          subtitle: 'Local-only POSIX sockets addressed by a filesystem path or kernel name instead of IP:port — pick the right framing mode.',
          tag: 'AF_UNIX Primer',
          fragments: 1,
          takeaway: 'AF_UNIX reuses the familiar socket()/bind()/connect()/send()/recv() API purely inside one kernel with zero TCP/IP overhead — and SOCK_SEQPACKET gives you reliable ordered delivery WITH message boundaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>AF_UNIX 101:</strong> Unlike <code>AF_INET</code>{' '}
                network sockets addressed by <code>IP:port</code>, an <code>AF_UNIX</code> socket connects two
                processes on the <em>same host</em> via a path (e.g. <code>/var/run/docker.sock</code>) or anonymous{' '}
                <code>socketpair()</code> — bidirectional, ~4–5× faster than TCP loopback, with kernel auth &amp; FD passing!
              </div>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SOCK_STREAM
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Connection-oriented, reliable, ordered <strong>byte stream</strong>.</li>
                      <li><strong>No message boundaries:</strong> two <code>write()</code>s may coalesce into one <code>read()</code> — requires manual framing (length-prefix / HTTP).</li>
                      <li>Default for Docker, PostgreSQL, NGINX upstream.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      SOCK_DGRAM
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Connectionless, preserves <strong>exact datagram boundaries</strong>.</li>
                      <li>Unlike UDP over IP, local <code>AF_UNIX</code> datagrams on Linux are <strong>reliable and in-order</strong> (blocks/EAGAIN if full rather than silently dropping!).</li>
                      <li>Used by <code>/dev/log</code> (syslog) &amp; <code>systemd-notify</code>.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SOCK_SEQPACKET ★
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Best of both worlds:</strong> connection-oriented (<code>listen</code>/<code>accept</code>, EOF on disconnect), reliable, ordered, <strong>AND preserves message boundaries</strong>!</li>
                      <li>One <code>send()</code> = one <code>recv()</code> — zero custom framing parser needed.</li>
                      <li>Used by <code>systemd</code>, Wayland tooling &amp; RPC brokers.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['AF_UNIX', 'SOCK_STREAM', 'SOCK_DGRAM', 'SOCK_SEQPACKET', 'socketpair'],
          notes: (
            <>
              <p>
                Many engineers learn only <code>SOCK_STREAM</code> and assume Unix domain sockets are just “faster
                local TCP.” In reality, <code>AF_UNIX</code> offers two major advantages beyond speed:
              </p>
              <ul>
                <li>
                  <strong><code>SOCK_SEQPACKET</code> eliminates framing bugs:</strong> With <code>SOCK_STREAM</code>,
                  sending two 100-byte JSON frames can arrive as 137 bytes + 63 bytes on <code>recv()</code>, forcing
                  every server to implement ring-buffer partial-read parsers. With <code>SOCK_SEQPACKET</code>, you
                  still get <code>accept()</code>, peer disconnect detection (<code>EOF</code>/<code>EPOLLHUP</code>),
                  and strict FIFO ordering, <em>plus</em> guaranteed 1-to-1 message framing (truncated cleanly with{' '}
                  <code>MSG_TRUNC</code> if the receiver’s buffer is too small).
                </li>
                <li>
                  <strong><code>socketpair(AF_UNIX, SOCK_SEQPACKET | SOCK_CLOEXEC, 0, sv)</code>:</strong> Creates a
                  pre-connected, anonymous bidirectional socket pair before <code>fork()</code> — no filesystem path,
                  no bind/listen race, and ready for <code>SCM_RIGHTS</code> immediately!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Manual Pages: unix(7) — Sockets for Local Interprocess Communication',
              authors: 'Michael Kerrisk & Linux man-pages project',
              note: 'Details SOCK_SEQPACKET, abstract namespace sockets, netns scoping, and ancillary messages.',
            },
          ],
        },
        {
          id: 'af-unix-filesystem-vs-abstract-namespaces',
          title: 'Filesystem vs. Abstract Namespace Sockets & K8s netns Escape',
          subtitle: 'Which Linux namespace scopes your Unix socket — and how hostNetwork: true bypasses filesystem isolation.',
          tag: 'Container Security',
          fragments: 1,
          takeaway: 'Filesystem AF_UNIX sockets live in the mount namespace with chmod ACLs; Linux abstract sockets (\0name) live in the network namespace (netns) with ZERO filesystem ACLs — exposed by hostNetwork: true!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MountNsVsNetNsSocketSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Filesystem Pathname Socket (<code>/run/app.sock</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Scoped to the <strong>mount namespace</strong> (filesystem view); guarded by directory{' '}
                      <code>0700</code> &amp; file <code>0660</code> <strong>ACLs</strong> (Access Control Lists — Unix
                      owner/group <code>rwx</code> permission bits). Server must <code>unlink()</code> stale socket files
                      after a crash before re-<code>bind()</code> (or use systemd socket activation).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Linux Abstract Socket (<code>sun_path[0] == &apos;\0&apos;</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Keyed by leading NUL byte (<code>@node-agent</code> in <code>ss -xl</code>); auto-vanishes on
                      last close — but carries <strong>zero filesystem ACLs</strong> and is scoped strictly to{' '}
                      <strong><code>netns</code></strong> (network namespace)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['abstract namespace socket', 'mount namespace', 'netns', 'hostNetwork', 'SO_PEERCRED', 'LSM'],
          notes: (
            <>
              <p>
                Compare the two socket addressing modes side by side before deploying Unix sockets inside containers:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 — Filesystem Pathname Socket (<code>/run/app.sock</code>):</strong> Lives inside
                  the host’s <strong>mount namespace</strong>, so a container with a separate rootfs (and no{' '}
                  <code>hostPath</code> mount) cannot even see the path — even if the pod runs with{' '}
                  <code>hostNetwork: true</code>! On the host, Unix directory (<code>0700</code>) and socket file (
                  <code>0660</code>) ACLs restrict which local UIDs/GIDs may connect (just remember to{' '}
                  <code>unlink()</code> stale socket files on restart, or let <code>systemd</code> socket activation
                  manage the socket FD).
                </li>
                <li>
                  <strong>Panel 2 — Abstract Namespace Socket (<code>\0node-agent</code>):</strong> Exists purely in a
                  kernel hash table scoped to the <strong>network namespace (<code>netns</code>)</strong> with no
                  filesystem inode and zero <code>chmod</code> ACLs.
                </li>
              </ul>
              <Callout kind="pitfall" title="Kubernetes Security Trap: hostNetwork: true Leaks Abstract Sockets!">
                Linux containers isolate resources using separate <strong>namespaces</strong>: filesystem views use
                the <em>mount namespace</em>, network interfaces/abstract sockets use the <em>network namespace
                (<code>netns</code>)</em>, and legacy SysV IPC uses the <em>IPC namespace</em>.
                <br />
                Because Linux abstract namespace sockets (<code>sun_path[0] = &apos;\0&apos;</code>) have no inode on
                disk, the kernel cannot enforce <code>chmod</code>/<code>chown</code> or mount-namespace isolation on
                them. In Kubernetes, a pod configured with <code>hostNetwork: true</code> (common for CNI plugins or
                node exporters) shares the host’s <code>netns</code> — allowing an otherwise filesystem-jailed
                container to connect directly to <em>every</em> host abstract socket (causing real host-escape CVEs
                against <code>containerd-shim</code>, X11, and D-Bus!). Always prefer filesystem sockets inside a
                mode-<code>0700</code> directory, or enforce <code>SO_PEERCRED</code> + <strong>LSM/SELinux</strong>{' '}
                (Linux Security Modules mandatory access control) if an abstract socket is unavoidable.
              </Callout>
            </>
          ),
        },
        {
          id: 'scm-rights-code-walkthrough',
          title: 'SCM_RIGHTS Deep Dive: Passing Live File Descriptors in C',
          subtitle: 'Step through msghdr, cmsghdr, sendmsg(), and recvmsg(MSG_CMSG_CLOEXEC) to see how processes hand off live sockets and memfds.',
          tag: 'C Code Walkthrough',
          takeaway: 'SCM_RIGHTS does not send an integer — the kernel clones the sender’s struct file* reference into a brand-new FD slot in the receiver’s files_struct.',
          visual: (
            <CodeWalkthrough
              title="Passing an Open File Descriptor over AF_UNIX via SCM_RIGHTS"
              filename="scm_rights.c"
              language="c"
              code={SCM_RIGHTS_CODE}
              steps={[
                {
                  title: 'Mandatory 1-Byte Regular Payload (struct iovec)',
                  lines: [3, 4],
                  tag: 'POSIX Rule',
                  explanation:
                    'struct iovec describes a normal data buffer {base, len}. On Linux/POSIX AF_UNIX stream sockets, you MUST send at least 1 byte of normal payload alongside out-of-band control metadata (msg_control), or recvmsg() cannot distinguish control data from EOF!',
                },
                {
                  title: 'Aligned Control Buffer via CMSG_SPACE + union',
                  lines: [6, 7, 8, 9],
                  tag: 'Alignment',
                  explanation:
                    'struct cmsghdr is the kernel’s ancillary control-message header. CMSG_SPACE(sizeof(int)) computes total bytes including header + alignment padding; wrapping it in a union with struct cmsghdr guarantees proper CPU alignment.',
                },
                {
                  title: 'Populate msghdr & SCM_RIGHTS Ancillary Header',
                  lines: [11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22],
                  tag: 'Ancillary Data',
                  explanation:
                    'Set cmsg_level = SOL_SOCKET and cmsg_type = SCM_RIGHTS. Notice CMSG_LEN (not CMSG_SPACE!) goes in cmsg_len — omitting trailing padding. Use memcpy() into CMSG_DATA(cmsg) rather than pointer-casting so you obey C’s strict-aliasing rules (avoiding undefined-behavior optimizations).',
                },
                {
                  title: 'sendmsg(..., MSG_NOSIGNAL) Enters Kernel',
                  lines: [24],
                  tag: 'Kernel Handoff',
                  explanation:
                    'Inside unix_scm_to_skb(), the kernel resolves fd_to_send in the sender’s files_struct → struct file *, increments f_count (so the sender can safely close(fd_to_send) immediately!), and attaches the file pointer to the kernel socket packet buffer (sk_buff). MSG_NOSIGNAL avoids SIGPIPE if the receiver died.',
                },
                {
                  title: 'recvmsg(..., MSG_CMSG_CLOEXEC) Installs New FD',
                  lines: [36, 37, 38, 39, 41, 42, 43],
                  tag: 'Receiver Side',
                  explanation:
                    'The kernel allocates the lowest unused FD slot in the receiver’s files_struct pointing to that EXACT same struct file! Passing MSG_CMSG_CLOEXEC atomically sets FD_CLOEXEC so another thread calling execve() cannot accidentally leak the received socket or memfd.',
                },
              ]}
            />
          ),
          terms: ['SCM_RIGHTS', 'msghdr', 'cmsghdr', 'CMSG_FIRSTHDR', 'CMSG_SPACE', 'CMSG_LEN', 'CMSG_DATA', 'sendmsg', 'recvmsg', 'MSG_CMSG_CLOEXEC'],
          notes: (
            <>
              <p>
                Why can’t Process A simply write the integer <code>"7"</code> into a pipe and tell Process B to read
                from FD 7? Because FD numbers are strictly local indices into each process’s private{' '}
                <code>files_struct</code> (Topic 2.1.2). <code>SCM_RIGHTS</code> is the kernel’s capability-passing
                mechanism: Process A’s FD <code>7</code> might arrive in Process B as FD <code>14</code>, yet both
                point to the <strong>exact same Open File Description (<code>struct file</code>)</strong> — sharing
                the underlying TCP connection, file offset, status flags, or <code>memfd</code> pages!
              </p>
              <Callout kind="production" title="Four Iconic Systems Powered by SCM_RIGHTS">
                <ul>
                  <li>
                    <strong>Zero-Downtime Hot Restarts (Envoy, NGINX, HAProxy):</strong> During a binary upgrade, the
                    old master process opens an <code>AF_UNIX</code> channel to the new binary and hands over its live
                    listening TCP socket FDs via <code>SCM_RIGHTS</code>. The kernel accept queue never drops a single
                    SYN packet!
                  </li>
                  <li>
                    <strong>systemd Socket Activation &amp; <code>FDSTORE=1</code>:</strong> <code>systemd</code>{' '}
                    binds privileged port 443 and passes the socket to an unprivileged daemon — and daemons can stash
                    live client FDs back into <code>systemd</code> via <code>SCM_RIGHTS</code> across crashes/restarts.
                  </li>
                  <li>
                    <strong>Wayland &amp; PipeWire:</strong> Clients allocate a <code>memfd</code> or GPU{' '}
                    <code>dmabuf</code> (DMA-accessible GPU memory buffer FD), draw a 4K frame into it, and pass the
                    FD to the compositor over <code>SCM_RIGHTS</code> for zero-copy screen presentation.
                  </li>
                  <li>
                    <strong>Chromium / Firefox Sandboxes:</strong> Untrusted renderer processes run with{' '}
                    <code>seccomp-bpf</code> (a kernel syscall filter blocking <code>open()</code>/<code>socket()</code>{' '}
                    completely); a privileged broker opens only policy-approved files/sockets and delegates individual
                    FDs to the sandbox over <code>SCM_RIGHTS</code>.
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="FD-Cycle Garbage Collection &amp; SCM_MAX_FD">
                Linux limits a single <code>sendmsg()</code> to <code>SCM_MAX_FD</code> (253) FDs. And what if you
                send an <code>AF_UNIX</code> socket’s own FD <em>through itself</em> and close both user-space FDs?
                That creates a reference-count cycle of <code>struct file</code>s! Linux actually includes a dedicated
                in-kernel mark-and-sweep garbage collector (<code>net/unix/garbage.c</code>) specifically to break
                cyclic <code>SCM_RIGHTS</code> socket references!
              </Callout>
            </>
          ),
        },
        {
          id: 'peercred-and-event-fds',
          title: 'Peer Authentication (SO_PEERCRED) & Unified epoll Event FDs',
          subtitle: 'Kernel-stamped credentials for zero-password local auth, plus turning wakeups, signals, and timers into epollable FDs.',
          tag: 'Credentials & Event FDs',
          fragments: 1,
          takeaway: 'SO_PEERCRED lets daemons authenticate local clients unforgeably via kernel cred structs; eventfd, signalfd, and timerfd unify wakeups, signals, and timers inside one epoll loop.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    1. Unforgeable Peer Auth: SO_PEERCRED &amp; SCM_CREDENTIALS
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.71rem',
                      background: 'var(--bg-code)',
                      padding: '0.45rem',
                      borderRadius: 5,
                      marginBottom: '0.5rem',
                      lineHeight: 1.48,
                    }}
                  >
                    struct ucred cred;<br />
                    socklen_t len = sizeof(cred);<br />
                    getsockopt(fd, SOL_SOCKET, SO_PEERCRED, &amp;cred, &amp;len);<br />
                    /* Kernel-verified: cred.pid, cred.uid, cred.gid */<br />
                    /* Linux 6.5+: SO_PEERPIDFD -&gt; race-free pidfd! */
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>How it works:</strong> On <code>connect()</code>, the kernel snapshots the client’s{' '}
                      <code>task_struct-&gt;cred</code> (effective UID/GID + PID). Unprivileged peers cannot spoof it!
                    </li>
                    <li>
                      <strong><code>SCM_CREDENTIALS</code>:</strong> Attaches verified <code>ucred</code> per message
                      (with <code>SO_PASSCRED</code>) — essential for connectionless <code>SOCK_DGRAM</code> servers.
                    </li>
                    <li>
                      <strong>Production users:</strong> Docker daemon (<code>docker</code> group check), D-Bus,
                      Polkit, and PostgreSQL local <code>peer</code> authentication.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Unified epoll FDs: eventfd · signalfd · timerfd
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <div style={{ padding: '0.4rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border-strong)' }}>
                      <strong style={{ color: 'var(--ok)' }}><code>eventfd(0, EFD_NONBLOCK | EFD_CLOEXEC)</code>:</strong>{' '}
                      Single <strong>64-bit atomic kernel counter</strong> (tiny memory footprint vs. 64 KiB pipe!).{' '}
                      <code>write(efd, &amp;val, 8)</code> adds to counter &amp; wakes <code>epoll</code>;{' '}
                      <code>read()</code> drains it to 0 (or decrements 1 with <code>EFD_SEMAPHORE</code>). Ideal
                      wakeup doorbell for lock-free shared-memory rings &amp; <code>io_uring</code>!
                    </div>
                    <div style={{ padding: '0.4rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border-strong)' }}>
                      <strong style={{ color: 'var(--accent)' }}><code>signalfd(-1, &amp;mask, SFD_NONBLOCK | SFD_CLOEXEC)</code>:</strong>{' '}
                      As covered in <strong>Section 2.2.4</strong>, block signals across all threads via{' '}
                      <code>pthread_sigmask(SIG_BLOCK, &amp;mask, NULL)</code> first, then read{' '}
                      <code>signalfd_siginfo</code> synchronously in <code>epoll</code>!
                    </div>
                    <div style={{ padding: '0.4rem 0.5rem', borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border-strong)' }}>
                      <strong style={{ color: 'var(--warn)' }}><code>timerfd_create(CLOCK_MONOTONIC, ...)</code>:</strong>{' '}
                      Fires readable 64-bit expiration counts into <code>epoll</code> — replaces clunky legacy{' '}
                      <code>SIGALRM</code> (process-wide alarm signal) timers.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SO_PEERCRED', 'SO_PEERPIDFD', 'SCM_CREDENTIALS', 'SO_PASSCRED', 'eventfd', 'EFD_SEMAPHORE', 'signalfd', 'timerfd'],
          notes: (
            <>
              <p>
                Notice the unifying Linux design philosophy: <strong>“everything is a file descriptor.”</strong> Before
                <code>eventfd</code>, <code>signalfd</code>, and <code>timerfd</code> existed, event-driven servers
                had to use the notorious <em>self-pipe trick</em> (allocating a 64 KiB kernel pipe just to wake an{' '}
                <code>epoll_wait()</code> loop from a signal handler or another thread!).
              </p>
              <ul>
                <li>
                  <strong>Why <code>eventfd</code> beats a self-pipe for IPC wakeups:</strong> An <code>eventfd</code>{' '}
                  uses just 1 FD slot (instead of 2) and an 8-byte kernel counter (instead of 64 KiB of pipe pages),
                  and never fills up on bursts because multiple <code>write(efd, &amp;one, 8)</code> calls simply
                  coalesce into the 64-bit counter (up to <code>UINT64_MAX - 1</code>).
                </li>
                <li>
                  <strong>Subtlety with <code>SO_PEERCRED</code> vs. <code>SO_PEERPIDFD</code> (Linux 6.5+):</strong>{' '}
                  Because <code>cred.pid</code> is a plain numeric PID, inspecting <code>/proc/&lt;cred.pid&gt;</code>{' '}
                  after the client disconnects can hit a PID-reuse TOCTOU race (Topic 2.1.3). Requesting{' '}
                  <code>SO_PEERPIDFD</code> returns a live <code>pidfd</code> pinned to the exact connecting process!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-af-unix-abstract-and-scm',
          title: 'Retrieval Check: Abstract Sockets & Container Boundaries',
          subtitle: 'Diagnose a real-world Kubernetes container-escape vulnerability involving AF_UNIX namespaces.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario={`// Host daemon binds an abstract Unix socket:
addr.sun_family = AF_UNIX;
addr.sun_path[0] = '\\0';
memcpy(addr.sun_path + 1, "node-agent-ctrl", 15);
bind(fd, (struct sockaddr *)&addr, ...);

// Kubernetes Pod spec:
// hostNetwork: true
// hostPID: false, readOnlyRootFilesystem: true, no hostPath volumes`}
              prompt="An attacker compromises the Pod above (which has NO host filesystem mounts). Can it connect to the host daemon’s @node-agent-ctrl socket, and why?"
              options={[
                {
                  id: 'a',
                  label: 'No — the Pod has an isolated mount namespace and no hostPath volume, so it cannot reach host Unix sockets.',
                },
                {
                  id: 'b',
                  label: 'Yes — abstract namespace sockets are scoped to the Linux network namespace (netns), NOT the mount namespace, and have no filesystem ACLs.',
                },
                {
                  id: 'c',
                  label: 'Only if the Pod runs as UID 0 (root), because Linux enforces mode 0600 permissions on abstract sockets.',
                },
                {
                  id: 'd',
                  label: 'No — AF_UNIX sockets require sharing the PID namespace (hostPID: true) to resolve peer addresses.',
                },
              ]}
              correctId="b"
              explanation="Linux abstract namespace sockets (leading '\\0' in sun_path) do not exist in the filesystem at all — they live inside the kernel’s network namespace (netns) and carry zero filesystem permission bits. Setting hostNetwork: true places the Pod inside the host’s netns, allowing even an unprivileged, filesystem-jailed container to connect directly unless the daemon authenticates callers via SO_PEERCRED / LSM or switches to a filesystem pathname socket inside a mode-0700 directory."
            />
          ),
          terms: ['abstract namespace socket', 'netns', 'hostNetwork', 'SO_PEERCRED'],
          notes: (
            <p>
              This exact architectural mismatch caused real-world Kubernetes container escape CVEs (including
              CVE-2020-15257 against <code>containerd-shim</code>!). Always remember which Linux namespace scopes
              which IPC resource: filesystem <code>AF_UNIX</code> sockets → <strong>mount namespace</strong>; abstract{' '}
              <code>AF_UNIX</code> sockets → <strong>network namespace</strong>; System V IPC (<code>shmget</code>) →{' '}
              <strong>IPC namespace</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'shared-memory-and-lock-free-rings',
      number: '2.3.3',
      title: 'Shared Memory Internals, SPSC/MPMC Lock-Free Rings & Hardening',
      depth: 'internals',
      summary:
        'Master memfd_create + F_SEAL_SHRINK SIGBUS defense, ASLR base-relative offsets, interactive cache-line-padded SPSC ring buffers, Vyukov’s bounded MPMC queue with per-slot sequence counters, and peer-crash recovery.',
      prerequisites: ['Section 2.3.1 (IPC Paradigms)', 'Section 2.3.2 (AF_UNIX & SCM_RIGHTS)'],
      terms: ['shm_open', 'memfd_create', 'F_SEAL_SHRINK', 'SIGBUS', 'ASLR', 'SPSC ring buffer', 'alignas(64)', 'false sharing', 'Vyukov MPMC', 'PTHREAD_MUTEX_ROBUST'],
      slides: [
        {
          id: 'memfd-sealing-and-aslr-offsets',
          title: 'Shared Memory Setup: memfd_create, F_SEAL_SHRINK & ASLR Offsets',
          subtitle: 'Two subtle traps that crash naive shared-memory servers: hostile ftruncate SIGBUS and raw pointers across ASLR mappings.',
          tag: 'Shared Memory Internals',
          fragments: 2,
          takeaway: 'Allocate shared memory with memfd_create + F_SEAL_SHRINK (verify F_GET_SEALS before mmap) to defeat SIGBUS crashes, and NEVER store raw virtual pointers inside shared RAM — use base-relative offsets.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. shm_open vs. memfd_create
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>shm_open(&quot;/ring&quot;)</code>:</strong> Creates a named file in{' '}
                      <code>/dev/shm</code> (<code>tmpfs</code> — an in-RAM temporary filesystem). If the creator
                      crashes before <code>shm_unlink()</code>, stale segments leak RAM until reboot!
                    </li>
                    <li>
                      <strong><code>memfd_create(&quot;ring&quot;, MFD_CLOEXEC | MFD_ALLOW_SEALING)</code>:</strong>{' '}
                      Anonymous RAM-backed FD with <em>no filesystem path</em> — auto-freed by kernel when last FD
                      closes. Hand off via <code>SCM_RIGHTS</code>!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Defeating Hostile SIGBUS Attacks
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    If an untrusted peer calls <code>ftruncate(fd, 0)</code> on a shared backing file, your next
                    memory read faults past EOF and kills your server with <strong><code>SIGBUS</code></strong>!
                  </p>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      background: 'var(--bg-code)',
                      padding: '0.4rem',
                      borderRadius: 4,
                      lineHeight: 1.45,
                    }}
                  >
                    ftruncate(fd, RING_BYTES);<br />
                    fcntl(fd, F_ADD_SEALS,<br />
                    &nbsp;&nbsp;F_SEAL_SHRINK | F_SEAL_GROW<br />
                    &nbsp;&nbsp;| F_SEAL_SEAL);<br />
                    /* Receiver MUST verify F_GET_SEALS! */
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. ASLR Breaks Raw Pointers!
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>ASLR</strong> (Address Space Layout Randomization — randomizes <code>mmap</code> base
                    addresses per process) maps the <em>same</em> physical pages at{' '}
                    <strong>different virtual bases</strong>:
                  </p>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.69rem',
                      background: 'var(--bg-code)',
                      padding: '0.38rem',
                      borderRadius: 4,
                      marginBottom: '0.4rem',
                      lineHeight: 1.45,
                    }}
                  >
                    Proc A base: 0x7f1a_0000_0000<br />
                    Proc B base: 0x7f8e_4000_0000<br />
                    // BAD:  node-&gt;next = &amp;pool[4];<br />
                    // GOOD: node-&gt;next_off = 4 * sizeof(Node);
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    Store <strong>base-relative offsets</strong> (<code>uint32_t</code>) or ring indices, never raw
                    C pointers!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['shm_open', 'memfd_create', 'MFD_ALLOW_SEALING', 'F_ADD_SEALS', 'F_GET_SEALS', 'F_SEAL_SHRINK', 'SIGBUS', 'ASLR', 'base-relative offset'],
          notes: (
            <>
              <p>
                Notice the subtle two-sided contract of <strong>file sealing</strong> (introduced by David Herrmann
                for Wayland &amp; kdbus in Linux 3.17):
              </p>
              <ol>
                <li>
                  The creator creates the buffer with <code>MFD_ALLOW_SEALING</code>, sizes it with{' '}
                  <code>ftruncate()</code>, and seals it with <code>F_SEAL_SHRINK | F_SEAL_GROW | F_SEAL_SEAL</code>{' '}
                  (<code>F_SEAL_SEAL</code> prevents adding further seals like <code>F_SEAL_WRITE</code> later).
                </li>
                <li>
                  Before calling <code>mmap()</code>, the <strong>receiver</strong> calls{' '}
                  <code>fcntl(fd, F_GET_SEALS)</code> and verifies <code>(seals &amp; F_SEAL_SHRINK) != 0</code> and{' '}
                  <code>fstat(fd).st_size &gt;= expected</code>. Only then is the receiver mathematically immune to
                  peer-induced <code>SIGBUS</code> truncation!
                </li>
              </ol>
              <p>
                Similarly, why do seasoned systems engineers never pass <code>MAP_FIXED</code> (a dangerous{' '}
                <code>mmap</code> flag that forces an exact virtual address by silently unmapping whatever was
                already there — potentially clobbering <code>libc</code> or a thread stack!) to force identical
                addresses across processes? Storing <strong>base-relative offsets</strong> (<code>base + offset</code>)
                preserves ASLR, is crash-safe, and cuts L1 cache footprint in half (32-bit offsets vs. 64-bit pointers)!
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Manual Pages: memfd_create(2) & fcntl(2) File Sealing (F_ADD_SEALS)',
              authors: 'David Herrmann & Linux man-pages project',
              note: 'Explains how Wayland/D-Bus/Chromium defend against SIGBUS truncation attacks over shared memory.',
            },
          ],
        },
        {
          id: 'ring-buffers-cache-lines-atomics-primer',
          title: 'Ring Buffers, 64-Byte Cache Lines & Acquire/Release Primer',
          subtitle: 'Three foundational hardware & concurrency ideas you need before exploring lock-free shared-memory queues.',
          tag: 'First Principles Bridge',
          fragments: 2,
          takeaway: 'Power-of-2 bitmasks index ring slots in 1 cycle; alignas(64) stops cross-core MESI RFO false sharing; release/acquire atomics guarantee consumers never read half-written payloads (full memory models in Ch 5).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CacheLineFalseSharingSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Power-of-2 Ring Math
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Keep monotonic <code>uint64_t head</code> (writes) and <code>tail</code> (reads) — never reset
                      to 0! Map to array slot via 1-cycle bitmask <code>idx &amp; (N - 1)</code>; occupancy is simply{' '}
                      <code>head - tail</code> (0..N).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. 64 B Cache Lines &amp; MESI RFO
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      CPUs transfer RAM in <strong>64-byte cache lines</strong>. If <code>head</code> and{' '}
                      <code>tail</code> share one line, each core’s write sends a hardware{' '}
                      <strong>RFO (Read-For-Ownership)</strong> invalidating the peer’s L1 — fix with{' '}
                      <code>alignas(64)</code>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Release / Acquire Ordering (Ch 5)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Publish (<code>memory_order_release</code>):</strong> &ldquo;finish writing the slot
                      BEFORE advancing <code>head</code>.&rdquo;{' '}
                      <strong>Observe (<code>memory_order_acquire</code>):</strong> &ldquo;read <code>head</code>{' '}
                      BEFORE reading the slot.&rdquo; (<code>relaxed</code> = atomic value only, no ordering fence.)
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ring buffer', 'power-of-2 mask', '64-byte cache line', 'MESI', 'RFO', 'false sharing', 'alignas(64)', 'memory_order_release', 'memory_order_acquire', 'memory_order_relaxed'],
          notes: (
            <>
              <p>
                Why do lock-free IPC queues care so deeply about <strong>64-byte cache lines</strong> and{' '}
                <strong>acquire/release</strong> atomics?
              </p>
              <ul>
                <li>
                  <strong>Hardware MESI coherence &amp; RFO (<em>Read-For-Ownership</em>):</strong> Modern CPUs keep
                  multiple L1 caches coherent at 64-byte granularity using the MESI protocol (Modified, Exclusive,
                  Shared, Invalid). Before Core 0 can modify any byte in a cache line currently cached by Core 1,
                  Core 0 must broadcast an <strong>RFO</strong> message to invalidate Core 1’s copy and pull exclusive
                  ownership (~40–80 ns stall). Even when Core 0 writes <code>head</code> and Core 1 writes{' '}
                  <code>tail</code> (completely independent variables!), placing them within the same 64 bytes creates{' '}
                  <strong>false sharing</strong>!
                </li>
                <li>
                  <strong>Intuitive Acquire/Release (formal memory models in Chapter 5):</strong> Compilers and
                  out-of-order CPUs freely reorder ordinary memory loads and stores. Pairing a producer’s{' '}
                  <code>store_release(head)</code> with a consumer’s <code>load_acquire(head)</code> builds a
                  happens-before edge so the consumer is mathematically guaranteed to see the complete payload inside{' '}
                  <code>slots[idx]</code> once it observes the updated <code>head</code>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'spsc-ring-buffer-lab',
          title: 'Interactive Lock-Free SPSC Shared-Memory Ring Buffer',
          subtitle: 'Switch between Unpadded and alignas(64) + Shadow Indices, then Enqueue/Dequeue to watch MESI false sharing vanish.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Separating head and tail onto distinct 64-byte cache lines (alignas(64)) and caching peer indices turns per-message MESI cache ping-pong into pure L1 hits.',
          visual: <SpscRingBufferLab />,
          terms: ['SPSC', 'monotonic counter', 'false sharing', 'MESI', 'alignas(64)', 'shadow index', 'store_release', 'load_acquire'],
          notes: (
            <>
              <p>
                Try this experiment in the lab above:
              </p>
              <ol>
                <li>
                  Stay in <strong>Unpadded (False Sharing)</strong> mode and alternate <code>Enqueue (Core 0)</code>{' '}
                  and <code>Dequeue (Core 1)</code> 4 times. Watch <strong>Cross-Core MESI Line Bounces</strong>{' '}
                  climb on <em>every single cross-core handoff</em>! (Notice that consecutive writes on the{' '}
                  <em>same</em> core hit its own L1 in <code>M</code> state, but the instant the other core writes{' '}
                  <code>tail</code>/<code>head</code> inside the same 64-byte line, a hardware MESI RFO invalidation
                  fires — slashing concurrent throughput by <strong>5–10×</strong>!)
                </li>
                <li>
                  Now click <strong><code>alignas(64) + Shadow Indices</code></strong> and click{' '}
                  <code>Burst ×4</code> followed by <code>Drain ×4</code>. Watch MESI bounces stay near{' '}
                  <strong>zero</strong>! Core 0 reads/writes only Cache Line #0 (<code>head</code> +{' '}
                  <code>cached_tail</code>); Core 1 reads/writes only Cache Line #1 (<code>tail</code> +{' '}
                  <code>cached_head</code>). Cross-core cache fetches happen <em>only</em> when a shadow index
                  makes the ring appear full or empty.
                </li>
              </ol>
              <Callout kind="invariant" title="Three Mathematical Tricks Inside Every Production SPSC Ring">
                <ol style={{ marginTop: '0.35rem' }}>
                  <li>
                    <strong>Power-of-2 capacity <code>N</code> + monotonic <code>uint64_t</code> counters:</strong>{' '}
                    Never reset <code>head</code> or <code>tail</code> back to 0! Compute array slot via single-cycle
                    bitwise AND (<code>idx &amp; (N - 1)</code>), occupancy via <code>head - tail</code> (works
                    cleanly across all <code>N</code> slots — zero wasted sentinel slot, even on unsigned
                    overflow!).
                  </li>
                  <li>
                    <strong>Publish / Observe Ordering (Preview of Chapter 5):</strong> Producer writes the
                    payload into <code>slots[head &amp; (N - 1)]</code> <em>before</em> publishing{' '}
                    <code>head + 1</code> with a <strong>release store</strong>. Consumer reads{' '}
                    <code>head</code> with an <strong>acquire load</strong> <em>before</em> reading the payload.
                    This guarantees the consumer never observes a half-written message (Chapter 5 covers formal
                    C++11/hardware memory models in full!).
                  </li>
                  <li>
                    <strong>Zero-lock, single-writer ownership:</strong> Only Core 0 ever writes <code>head</code>;
                    only Core 1 ever writes <code>tail</code> — no expensive atomic read-modify-write (
                    <code>LOCK CMPXCHG</code> Compare-And-Swap) or mutexes needed!
                  </li>
                </ol>
              </Callout>
              <Callout kind="production" title="Real-World Application: HFT Order Pipelines &amp; Linux io_uring">
                <strong>Ultra-low-latency trading (HFT)</strong> architectures split market-data feed handlers,
                pricing/strategy engines, and exchange order-entry gateways into separate isolated processes
                (for crash containment and independent deployment) connected by{' '}
                <strong><code>alignas(64)</code> lock-free SPSC rings in <code>memfd</code> / hugepage</strong>{' '}
                (2 MiB memory pages reducing TLB misses, Ch 4) shared memory — achieving deterministic{' '}
                <strong>~50–90 ns</strong> inter-process handoffs with zero syscalls and zero heap allocations
                (also famous in Aeron IPC and the LMAX Disruptor). Remarkably, Linux’s own{' '}
                <strong><code>io_uring</code></strong> (Chapter 7) uses this exact same lock-free SPSC ring design
                between User Mode and Kernel Mode!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FastForward for Efficient Pipeline Parallelism: A Cache-Optimized Concurrent Lock-Free Queue',
              authors: 'John Giacomoni, Tipp Moseley, Manish Vachharajani',
              venue: 'PPoPP',
              year: 2008,
              note: 'Analyzed cache-line false sharing and temporal slipping in SPSC queues.',
            },
            {
              label: 'Rigtorp SPSCQueue: Correct & Cache-Friendly C++ Lock-Free SPSC Ring Buffer Design',
              authors: 'Erik Rigtorp',
              note: 'Canonical production implementation demonstrating alignas(64) padding and cached shadow indices.',
            },
          ],
        },
        {
          id: 'vyukov-mpmc-worked-trace',
          title: 'Worked Trace: Vyukov MPMC Per-Slot Sequence Counters (N = 4)',
          subtitle: 'Trace cell[0..3].seq across 2 concurrent producers and 1 consumer before reading the C11 implementation.',
          tag: 'Numerical State Trace',
          takeaway: 'Every slot cycles cleanly through seq = pos (free for producer) → pos + 1 (published for consumer) → pos + N (recycled for next revolution), preventing out-of-order reads when a producer stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <StateTrace
                title="Vyukov Bounded MPMC Ring (N = 4) — Tracing cell[0..3].seq (0 → 1 → 4)"
                steps={[
                  {
                    label: '1. Initial Empty Ring',
                    summary: 'Every slot i initializes cell[i].seq = i (meaning "ready for producer turn i"). enqueue_pos = 0, dequeue_pos = 0.',
                    state: {
                      'enqueue_pos / dequeue_pos': '0 / 0',
                      'cell[0] {seq, data}': '{ seq: 0, data: — }',
                      'cell[1] {seq, data}': '{ seq: 1, data: — }',
                      'cell[2] {seq, data}': '{ seq: 2, data: — }',
                      'cell[3] {seq, data}': '{ seq: 3, data: — }',
                      'Invariant': 'Producer checks diff = seq - pos == 0',
                    },
                  },
                  {
                    label: '2. P1 Stalls; P2 Publishes Slot 1',
                    summary: 'P1 wins CAS (LOCK CMPXCHG) on enqueue_pos 0→1 then gets preempted BEFORE writing! P2 wins CAS 1→2, writes "B", stores cell[1].seq = 2.',
                    status: 'fault',
                    state: {
                      'enqueue_pos / dequeue_pos': '2 / 0  (P1 stalled on slot 0!)',
                      'cell[0] {seq, data}': '{ seq: 0, data: (unwritten!) }',
                      'cell[1] {seq, data}': '{ seq: 2, data: "B" }  ← published!',
                      'cell[2] {seq, data}': '{ seq: 2, data: — }',
                      'cell[3] {seq, data}': '{ seq: 3, data: — }',
                      'Invariant': 'A naive shared-head ring would read garbage at slot 0!',
                    },
                  },
                  {
                    label: '3. Consumer C1 Checks Slot 0 (diff < 0)',
                    summary: 'C1 reads pos = 0, loads cell[0].seq = 0, computes diff = seq - (pos + 1) = 0 - 1 = -1 (diff < 0 → NOT ready yet!). C1 safely retries.',
                    state: {
                      'enqueue_pos / dequeue_pos': '2 / 0',
                      'cell[0] {seq, data}': '{ seq: 0, data: (P1 still stalled) }',
                      'cell[1] {seq, data}': '{ seq: 2, data: "B" }',
                      'cell[2] {seq, data}': '{ seq: 2, data: — }',
                      'cell[3] {seq, data}': '{ seq: 3, data: — }',
                      'C1 Check (pos=0)': 'diff = 0 - 1 = -1 (< 0 → empty / wait!)',
                    },
                  },
                  {
                    label: '4. P1 Publishes (seq 0→1); C1 Consumes (seq 1→4)',
                    summary: 'P1 resumes, writes "A", publishes cell[0].seq = 1 (0→1). C1 now sees diff = 1 - 1 = 0, wins CAS on dequeue_pos 0→1, reads "A", sets cell[0].seq = 0 + 4 = 4!',
                    status: 'ok',
                    state: {
                      'enqueue_pos / dequeue_pos': '2 / 1',
                      'cell[0] {seq, data}': '{ seq: 4, data: (recycled!) }  ← 0→1→4',
                      'cell[1] {seq, data}': '{ seq: 2, data: "B" }  ← next for C1!',
                      'cell[2] {seq, data}': '{ seq: 2, data: — }',
                      'cell[3] {seq, data}': '{ seq: 3, data: — }',
                      'C1 Check (pos=0)': 'diff == 0 → consumed "A", set seq = pos + N = 4',
                    },
                  },
                  {
                    label: '5. Full Ring (diff < 0) vs. Lost Race (diff > 0)',
                    summary: 'If producers wrap around to pos = 5 while cell[1].seq is still 2 (unconsumed), diff = 2 - 5 = -3 (< 0 → FULL!). If another producer already bumped cell[0].seq past pos, diff > 0 → reload enqueue_pos!',
                    status: 'ok',
                    state: {
                      'enqueue_pos / dequeue_pos': '5 / 1  (occupancy = 4/4 FULL)',
                      'cell[0] {seq, data}': '{ seq: 5, data: "E" }',
                      'cell[1] {seq, data}': '{ seq: 2, data: "B" }  ← oldest unread',
                      'cell[2] {seq, data}': '{ seq: 3, data: "C" }',
                      'cell[3] {seq, data}': '{ seq: 4, data: "D" }',
                      'Producer diff rules': 'diff==0: claim · diff<0: FULL · diff>0: retry',
                    },
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Queue Terms:</strong>{' '}
                <strong>MPMC</strong> = Multi-Producer, Multi-Consumer (multiple writers &amp; readers sharing one ring);{' '}
                <strong>CAS</strong> = Compare-And-Swap (x86 <code>LOCK CMPXCHG</code>, an indivisible CPU instruction
                that updates a counter only if it still equals the expected value).
              </div>
            </div>
          ),
          terms: ['Vyukov MPMC', 'CAS', 'LOCK CMPXCHG', 'sequence counter', 'ABA problem'],
          notes: (
            <>
              <p>
                Step through all 5 states in the trace above to see why per-slot sequence counters make MPMC safe even
                when a producer gets preempted mid-enqueue:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Initial empty ring):</strong> Each slot <code>i</code> starts with{' '}
                  <code>cell[i].seq = i</code>, signaling it is ready for producer turn <code>i</code>.
                </li>
                <li>
                  <strong>Step 2 (P1 stalls, P2 publishes slot 1):</strong> P1 atomically advances{' '}
                  <code>enqueue_pos</code> <code>0 → 1</code> via CAS, then stalls before writing <code>cell[0]</code>.
                  Meanwhile P2 claims slot 1, writes <code>"B"</code>, and stores <code>cell[1].seq = 2</code>.
                </li>
                <li>
                  <strong>Step 3 (C1 refuses to read unwritten slot 0):</strong> C1 inspects <code>cell[0].seq = 0</code>{' '}
                  and computes <code>diff = seq - (pos + 1) = 0 - 1 = -1</code>. Because <code>diff &lt; 0</code>, C1
                  knows P1 hasn’t published yet and retries instead of reading garbage!
                </li>
                <li>
                  <strong>Step 4 (Publish &amp; recycle <code>0 → 1 → 4</code>):</strong> Once P1 writes <code>"A"</code>{' '}
                  and stores <code>cell[0].seq = 1</code>, C1 sees <code>diff == 0</code>, consumes <code>"A"</code>,
                  and stores <code>cell[0].seq = pos + N = 4</code> — freeing slot 0 for turn 4 one revolution later.
                </li>
                <li>
                  <strong>Step 5 (Wraparound rules):</strong> On wraparound to <code>pos = 5</code>, seeing{' '}
                  <code>cell[1].seq = 2</code> gives <code>diff = 2 - 5 = -3 &lt; 0</code> (ring is full), while{' '}
                  <code>diff &gt; 0</code> means another producer already claimed that turn so the caller reloads{' '}
                  <code>enqueue_pos</code> and retries.
                </li>
              </ol>
              <p>
                Notice also how this defeats the classic <strong>ABA problem</strong> (where a value changes{' '}
                <code>A → B → A</code> and tricks CAS into thinking nothing happened): because every slot’s 64-bit{' '}
                <code>seq</code> turn counter increases monotonically (<code>0 → 1 → 4 → 5 → 8 …</code>), turn numbers
                never repeat!
              </p>
            </>
          ),
        },
        {
          id: 'vyukov-mpmc-ring-buffer',
          title: 'Scaling Beyond SPSC: Vyukov’s Bounded MPMC Ring Buffer',
          subtitle: 'When multiple producers and consumers share one ring, per-slot atomic sequence counters prevent consumers from reading half-written slots.',
          tag: 'C11 Lock-Free Algorithm',
          takeaway: 'In MPMC, claiming enqueue_pos and writing payload are two separate steps — Dmitry Vyukov’s per-slot sequence counter tracks the exact publication turn of every slot lock-free.',
          visual: (
            <CodeWalkthrough
              title="Dmitry Vyukov’s Bounded Lock-Free MPMC Ring Buffer (C11 Atomics)"
              filename="vyukov_mpmc.c"
              language="c"
              code={VYUKOV_MPMC_CODE}
              steps={[
                {
                  title: 'Per-Slot Atomic Sequence Counter & Cache-Line Separation',
                  lines: [2, 3, 4, 5, 7, 8, 9, 10, 11],
                  tag: 'Data Layout',
                  explanation:
                    'Each slot carries its own atomic 64-bit turn counter initialized to cell[i].seq = i (0, 1, …, N-1). enqueue_pos and dequeue_pos sit on separate 64-byte cache lines (_Alignas(64)) so producers and consumers never suffer false sharing.',
                },
                {
                  title: 'Why Plain SPSC Breaks Under Multiple Producers',
                  lines: [14, 16, 17, 18, 19],
                  tag: 'Turn Check',
                  explanation:
                    'If Producer A bumps a shared head from 0→1 and gets preempted BEFORE writing slot 0, while Producer B finishes slot 1, a naive consumer seeing head==2 would read garbage from slot 0! Here, each slot’s seq tells us its exact state: diff == seq - pos == 0 means slot is free for turn pos.',
                },
                {
                  title: 'Producer Claims Slot via CAS, Then Publishes seq = pos + 1',
                  lines: [20, 21, 22, 23, 24],
                  tag: 'Release Publish',
                  explanation:
                    'A single CAS on enqueue_pos grants exclusive ownership of cells[pos & (N-1)]. Even if preempted right before line 22, consumers see seq == pos (not pos + 1) and safely wait. Once cell->data is written, store_release(cell->seq, pos + 1) publishes it atomically!',
                },
                {
                  title: 'Handling Full Ring (diff < 0) vs. Lost Race (diff > 0)',
                  lines: [26, 27, 28, 29],
                  tag: 'Backpressure & Retry',
                  explanation:
                    'If diff < 0, the consumer from N turns ago hasn’t drained this slot yet → the ring is full (return false). If diff > 0, another producer already won and published turn pos → reload enqueue_pos and retry!',
                },
                {
                  title: 'Consumer Observes seq == pos + 1 & Recycles Slot to pos + N',
                  lines: [38, 39, 40, 41, 42, 43, 44],
                  tag: 'Turn Wraparound',
                  explanation:
                    'Consumer checks diff = seq - (pos + 1). When diff == 0, the producer has finished writing! After winning CAS on dequeue_pos and copying cell->data, consumer stores seq = pos + N (release) — unlocking this exact physical slot for the producer one full ring revolution (N turns) later!',
                },
              ]}
            />
          ),
          terms: ['MPMC ring buffer', 'Vyukov queue', 'sequence counter', 'CAS', 'compare_exchange_weak', 'acquire-release'],
          notes: (
            <>
              <p>
                <strong>Dmitry Vyukov’s Bounded MPMC Queue</strong> (2010) is one of the most widely deployed
                lock-free data structures in production systems — powering <strong>Rust’s <code>crossbeam-channel</code></strong>,
                DPDK ring variants, Folly’s <code>MPMCQueue</code>, and Go/C++ high-throughput IPC brokers.
              </p>
              <ul>
                <li>
                  <strong>Zero ABA problem &amp; zero dynamic allocation:</strong> Monotonic 64-bit turn numbers
                  (<code>0, 1, 2, …</code>) never repeat in the lifetime of the universe (at 10⁹ ops/sec, 2⁶⁴ takes
                  &gt; 580 years), and the entire queue lives in one flat, contiguous <code>mmap</code>’d shared-memory
                  region!
                </li>
                <li>
                  <strong>SPSC vs. MPMC cost trade-off:</strong> An SPSC ring uses <em>only</em> plain loads/stores
                  (no <code>LOCK CMPXCHG</code>), costing ~50 ns. An MPMC ring adds one atomic CAS per enqueue and
                  dequeue, costing ~100–300 ns under contention — still <strong>~15–40× faster</strong> than kernel
                  pipes/sockets, though when architectures allow it, N dedicated SPSC rings (sharded per core) beat
                  a single heavily contended MPMC ring.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Bounded MPMC Queue (1024cores Lock-Free Algorithms)',
              authors: 'Dmitry Vyukov',
              year: 2010,
              note: 'Canonical lock-free bounded MPMC ring design using per-slot monotonic sequence counters.',
            },
          ],
        },
        {
          id: 'shared-memory-hardening-and-recovery',
          title: 'Peer-Crash Recovery & Double-Fetch TOCTOU Defense',
          subtitle: 'How to keep shared-memory survivors alive when a peer crashes mid-operation or turns adversarial.',
          tag: 'Production Hardening',
          fragments: 1,
          takeaway: 'Never put a plain mutex in shared memory (it deadlocks on peer crash); validate shared indices into local registers once to defeat double-fetch TOCTOU, and monitor peer liveness with a pidfd or AF_UNIX socket.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Peer-Crash Recovery (No Wedged Locks!)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Mutex hazard:</strong> If a peer crashes (<code>SIGKILL</code>) while holding a
                      process-shared <code>pthread_mutex_t</code>, survivors deadlock forever unless initialized with{' '}
                      <code>PTHREAD_MUTEX_ROBUST</code> (which returns <code>EOWNERDEAD</code> +{' '}
                      <code>pthread_mutex_consistent()</code>).
                    </li>
                    <li>
                      <strong>Lock-free SPSC advantage:</strong> A crashed producer never wedges the ring! Pair the
                      shared memory with a <strong><code>pidfd</code></strong> or <strong><code>AF_UNIX</code></strong>{' '}
                      control channel — on <code>EPOLLHUP</code>, the survivor drains all committed slots up to{' '}
                      <code>head</code> and tears down cleanly.
                    </li>
                    <li>
                      <strong>MPMC caveat:</strong> In Vyukov MPMC, if a producer dies <em>between</em> winning CAS
                      and updating <code>cell-&gt;seq</code>, that single turn stalls consumers — detect via{' '}
                      <code>pidfd</code> and reset the ring epoch on crash!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Double-Fetch TOCTOU &amp; Bounds Hardening
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Across trust boundaries (e.g., Chromium browser ↔ sandboxed renderer), a compromised peer can
                    mutate a shared length field <em>between</em> your bounds check and your <code>memcpy()</code>!
                  </p>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.69rem',
                      background: 'var(--bg-code)',
                      padding: '0.42rem',
                      borderRadius: 5,
                      marginBottom: '0.45rem',
                      lineHeight: 1.45,
                    }}
                  >
                    /* Load ONCE into a local register/stack var */<br />
                    uint32_t len = atomic_load(&amp;hdr-&gt;len);<br />
                    if (len &gt; MAX_MSG_BYTES) return -EINVAL;<br />
                    memcpy(local_buf, shm_payload, len);
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Also validate <code>(h - tail) &lt;= N</code> locally so a corrupt <code>head</code> can never
                    cause out-of-bounds reads or infinite drain loops.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PTHREAD_MUTEX_ROBUST', 'EOWNERDEAD', 'double-fetch TOCTOU', 'pidfd', 'EPOLLHUP'],
          notes: (
            <>
              <p>
                Look at how all of Chapter 2’s process and IPC primitives lock together in a real production service:
              </p>
              <ul>
                <li>
                  <strong>Allocation &amp; Sealing (<code>memfd_create</code> + <code>F_SEAL_SHRINK</code>):</strong>{' '}
                  Create an anonymous RAM ring, lock its size permanently against <code>SIGBUS</code>, and store only
                  base-relative offsets (never raw ASLR pointers).
                </li>
                <li>
                  <strong>Bootstrap &amp; Auth (<code>AF_UNIX</code> + <code>SCM_RIGHTS</code> + <code>SO_PEERCRED</code>):</strong>{' '}
                  Authenticate the peer unforgeably, pass the sealed <code>memfd</code> + an <code>eventfd</code>{' '}
                  doorbell via <code>SCM_RIGHTS</code> (received with <code>MSG_CMSG_CLOEXEC</code>).
                </li>
                <li>
                  <strong>Fast Path &amp; Liveness (<code>alignas(64)</code> Ring + <code>pidfd</code>):</strong>{' '}
                  Stream messages at ~60 ns with zero syscalls, wake sleeping peers via <code>eventfd</code> inside{' '}
                  <code>epoll</code>, and detect crashes race-free via <code>pidfd</code>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-shm-aslr-sigbus',
          title: 'Retrieval Check: Shared-Memory Crash & Security Failure Modes',
          subtitle: 'Spot the fatal architectural bug in a multi-process shared-memory design.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario={`// Process A creates a memfd, maps it at base_a, and passes the FD
// via SCM_RIGHTS to untrusted Process B (without calling fcntl F_ADD_SEALS).
// Process A stores a linked list node inside the shared region:
struct Node { struct Node *next; char payload[64]; };`}
              prompt="Which pair of bugs will break or crash Process A in production?"
              options={[
                {
                  id: 'a',
                  label: 'Raw pointers (next) are invalid in Process B due to ASLR, AND untrusted Process B can call ftruncate(fd, 0) to kill Process A with SIGBUS.',
                },
                {
                  id: 'b',
                  label: 'SCM_RIGHTS copies only the first 4096 bytes of a memfd, AND mmap(MAP_SHARED) forbids atomic instructions.',
                },
                {
                  id: 'c',
                  label: 'ASLR guarantees identical mmap addresses for the same memfd, so only SIGPIPE from Process B disconnecting is a risk.',
                },
                {
                  id: 'd',
                  label: 'Process A will hit EPIPE on pointer dereference unless the memfd is placed inside /dev/shm.',
                },
              ]}
              correctId="a"
              explanation="Two classic shared-memory bugs collide here: (1) Because ASLR maps the same physical pages at different virtual addresses in Process A vs. Process B, storing raw pointers like struct Node *next causes immediate SIGSEGV or silent corruption in Process B — always store base-relative offsets! (2) Without F_SEAL_SHRINK | F_SEAL_GROW | F_SEAL_SEAL, untrusted Process B can call ftruncate(fd, 0), shrinking the backing memfd so Process A’s very next load/store into the mapped region dies with SIGBUS."
            />
          ),
          terms: ['ASLR', 'base-relative offset', 'SIGBUS', 'F_SEAL_SHRINK', 'memfd_create'],
          notes: (
            <p>
              Because ASLR randomizes virtual addresses independently in every process, storing raw pointers inside a
              shared memory region breaks peers immediately — use base-relative offsets (just like PostgreSQL’s dynamic
              shared memory <code>relptr</code>) instead. Likewise, without sealing a received <code>memfd</code> with{' '}
              <code>F_SEAL_SHRINK</code> and verifying <code>F_GET_SEALS</code> before calling <code>mmap()</code>, an
              untrusted peer can shrink the backing file and trigger fatal <code>SIGBUS</code> faults in your server (as
              mandated by Wayland and Chromium). Combining base-relative offsets, sealed <code>memfd</code>s, and{' '}
              <code>alignas(64)</code> lock-free rings gives you shared-memory IPC that is both nanosecond-fast and
              crash-safe across trust boundaries.
            </p>
          ),
        },
      ],
    },
  ],
};
