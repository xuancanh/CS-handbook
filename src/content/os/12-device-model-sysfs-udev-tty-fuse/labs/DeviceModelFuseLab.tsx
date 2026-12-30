import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'udev-hotplug' | 'tty-pty' | 'fuse-deadlock' | 'fuse-sota';

interface PredictionOption {
  id: string;
  label: string;
}

interface ScenarioConfig {
  id: ScenarioId;
  tabLabel: string;
  title: string;
  subtitle: string;
  predictQuestion: string;
  options: PredictionOption[];
  correctChoice: string;
  stepLabels: [string, string, string, string];
  stepNotes: [string, string, string, string];
  verdictSummary: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  'udev-hotplug': {
    id: 'udev-hotplug',
    tabLabel: '1. sysfs & udev Hotplug',
    title: 'Bus Discovery, kobject/sysfs, devtmpfs & udev Netlink Race',
    subtitle: 'PCIe/USB Probe → Kernel kobject → devtmpfs Node → NETLINK_KOBJECT_UEVENT → Persistent Symlink',
    predictQuestion:
      'Predict: Two SATA/USB disks finish async probing in reversed order across reboots. Which identifier stays invariant in /etc/fstab?',
    options: [
      { id: 'sdx', label: '/dev/sda1 and /dev/sdb1 assigned sequentially by sd_probe()' },
      { id: 'by-id', label: '/dev/disk/by-uuid/... or /dev/disk/by-id/... created by systemd-udevd' },
      { id: 'major', label: 'Hardcoded major=8, minor=0 in devtmpfs alone' },
    ],
    correctChoice: 'by-id',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Bus Enum & kobject',
      '3. devtmpfs & uevent',
      '4. udev Rules & Symlinks',
    ],
    stepNotes: [
      'During parallel kernel boot or USB/SAN hotplug, async bus probing runs concurrently across host controllers. Kernel block minors (8:0 = sda, 8:16 = sdb) are handed out strictly first-come, first-served.',
      'PCIe ECAM / USB enumeration matches vendor:device IDs to a driver, calls probe(), registers struct device + kobject, and populates /sys/devices/... and /sys/block/sdX/uevent.',
      'devtmpfs immediately creates /dev/sda (major 8, minor 0) with default root:disk permissions, while kobject_uevent() broadcasts an asynchronous NETLINK_KOBJECT_UEVENT datagram (ACTION=add, DEVPATH=..., MAJOR=8, MINOR=0) to userspace.',
      'systemd-udevd receives the netlink event, runs blkid/inquiry probes in userspace, applies /etc/udev/rules.d/ permissions, and creates deterministic symlinks (/dev/disk/by-id/..., /dev/disk/by-uuid/...) so mounts never break when sda/sdb swap!',
    ],
    verdictSummary:
      'devtmpfs assigns transient major:minor names (/dev/sda) in probe order; systemd-udevd consumes NETLINK_KOBJECT_UEVENT to enforce permissions and stable /dev/disk/by-{id,uuid}/ symlinks.',
  },
  'tty-pty': {
    id: 'tty-pty',
    tabLabel: '2. TTY / PTY & Job Control',
    title: 'TTY Line Discipline (n_tty), PTY Master/Slave & Foreground PGID',
    subtitle: 'docker exec -it / SSH → /dev/ptmx ↔ /dev/pts/N → n_tty termios → Signals',
    predictQuestion:
      'Predict: You press Ctrl-C (byte 0x03) inside `docker exec -it` running a foreground pipeline. What turns 0x03 into SIGINT?',
    options: [
      { id: 'bash-reads', label: 'The foreground process reads 0x03 from stdin and calls kill(0, SIGINT)' },
      { id: 'n-tty', label: 'The kernel n_tty line discipline intercepts VINTR (0x03) when ISIG=1 and signals the foreground PGID' },
      { id: 'ptmx-kernel', label: 'The SSH/container client translates 0x03 to SIGKILL over netlink' },
    ],
    correctChoice: 'n-tty',
    stepLabels: [
      '1. Inspect & Predict',
      '2. PTY Pair Allocation',
      '3. n_tty Line Discipline',
      '4. PGID Signal & SIGWINCH',
    ],
    stepNotes: [
      'Interactive shells, SSH, and `docker exec -it` cannot connect a process directly to a physical UART. Instead, the container runtime opens /dev/ptmx (PTY master) and attaches the container stdio to /dev/pts/N (PTY slave).',
      'Every byte written to the PTY master fd flows into the kernel PTY driver and up through the slave’s TTY line discipline (n_tty) before the shell or app ever sees it on fd 0.',
      'In Canonical mode (ICANON | ECHO | ISIG), n_tty buffers line edits (Backspace, Ctrl-U) in-kernel and only wakes read() on newline (\\n). In Raw mode (ssh client, vim, htop), ~ICANON & ~ISIG delivers every raw keystroke immediately.',
      'When ISIG is enabled and 0x03 (Ctrl-C) arrives, n_tty does NOT pass 0x03 to read() — it sends SIGINT to the terminal’s foreground process group (tcgetpgrp / pgrp). Terminal resizes call ioctl(master, TIOCSWINSZ) → kernel sends SIGWINCH.',
    ],
    verdictSummary:
      'PTY pairs (/dev/ptmx ↔ /dev/pts/N) route bytes through kernel n_tty: canonical mode buffers lines and converts 0x03 (VINTR) into SIGINT for the foreground PGID; raw mode forwards bytes unmodified.',
  },
  'fuse-deadlock': {
    id: 'fuse-deadlock',
    tabLabel: '3. FUSE Reclaim Deadlock',
    title: 'FUSE Memory-Reclaim Deadlock Impossibility & BDI_CAP_STRICTLIMIT',
    subtitle: 'Why a Naive Synchronous FUSE Daemon Deadlocks Page Reclaim — and How Linux Bounds Dirty Ratios',
    predictQuestion:
      'Predict: Under global RAM pressure, the kernel tries to clean dirty FUSE page-cache pages by sending FUSE_WRITE to the userspace FUSE daemon. If that daemon triggers a major page fault or blocking allocation, what happens?',
    options: [
      { id: 'oom-skip', label: 'The kernel cancels FUSE_WRITE and swaps the FUSE daemon immediately' },
      { id: 'deadlock', label: 'Cyclic wait (D-state deadlock): reclaim waits on FUSE_WRITE, which waits on FUSE daemon allocation/reclaim' },
      { id: 'async-pass', label: 'FUSE automatically falls back to FOPEN_DIRECT_IO mid-writeback' },
    ],
    correctChoice: 'deadlock',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Dirty Page Writeback',
      '3. FUSE Daemon Allocation',
      '4. Cycle vs. Strictlimit Fix',
    ],
    stepNotes: [
      'With FUSE page-cache / writeback caching enabled, applications dirty pages at RAM speed. Those dirty pages live in the kernel page cache (struct address_space) and can only be cleaned by the userspace FUSE daemon.',
      'Memory runs low: kswapd or direct reclaim (holding PF_MEMALLOC) needs free frames and triggers writeback of dirty FUSE pages → enqueues FUSE_WRITE on /dev/fuse and sleeps uninterruptibly (D-state) waiting for completion.',
      'The userspace FUSE daemon reads /dev/fuse, tries to malloc() a bounce buffer or fault in a page, and enters kernel page allocation—which blocks inside direct reclaim waiting for dirty pages to finish writing back!',
      'To break this impossibility cycle, Linux sets GFP_NOFS / memalloc_nofs_save() for filesystem reclaim paths, pre-allocates bounce pages, and enforces BDI_CAP_STRICTLIMIT (capping FUSE dirty pages to ~1% of dirty threshold via max_ratio) so an untrusted daemon can never exhaust global reclaimable RAM.',
    ],
    verdictSummary:
      'Reclaim → FUSE_WRITE → FUSE daemon page allocation → Reclaim forms a fatal D-state deadlock cycle unless bounded by BDI_CAP_STRICTLIMIT, GFP_NOFS, and locked/pre-allocated daemon buffers.',
  },
  'fuse-sota': {
    id: 'fuse-sota',
    tabLabel: '4. /dev/fuse vs. 6.9+ & 6.14+',
    title: 'Classic /dev/fuse Upcalls vs. Linux 6.9+ FUSE_PASSTHROUGH & 6.14+ io_uring',
    subtitle: 'Eliminating Per-I/O Context-Switch & Cross-CPU Queue Contention in Modern FUSE',
    predictQuestion:
      'Predict: You mount a local-backed container overlay or Android MediaProvider via FUSE and only need policy checks on open(), while read()/write() hit an underlying local file. Which Linux 6.9+ feature eliminates userspace data-plane bounces?',
    options: [
      { id: 'direct-io', label: 'FOPEN_DIRECT_IO (still sends every read/write upcall to userspace)' },
      { id: 'passthrough', label: 'FUSE_PASSTHROUGH (backing fd registered via FUSE_DEV_IOC_BACKING_OPEN)' },
      { id: 'udev-ring', label: 'udev NETLINK_KOBJECT_UEVENT bypass' },
    ],
    correctChoice: 'passthrough',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Classic /dev/fuse Tax',
      '3. 6.9+ FUSE_PASSTHROUGH',
      '4. 6.14+ FUSE-over-io_uring',
    ],
    stepNotes: [
      'Consider a 4 KiB read hitting a FUSE filesystem: in classic FUSE, the app calls read() → VFS → FUSE kernel module → /dev/fuse.',
      'Classic /dev/fuse pays 4 privilege boundary crossings + 2 extra context switches + data copies per uncached I/O, and all CPUs contend on a single fuse_iqueue spinlock on /dev/fuse.',
      'Linux 6.9 merged FUSE_PASSTHROUGH: the FUSE daemon opens the real backing file once, registers a backing_id via ioctl(FUSE_DEV_IOC_BACKING_OPEN), and sets FOPEN_PASSTHROUGH on open(). Subsequent read()/write()/mmap() execute directly on the backing VFS file inside Ring 0—zero userspace data-plane bounces!',
      'When data MUST go to userspace (e.g., distributed cloud FUSE, S3/blob mounts, encryption), Linux 6.14 merged FUSE-over-io_uring: per-CPU shared SQ/CQ io_uring queues replace /dev/fuse read/write syscalls and eliminate global spinlock contention.',
    ],
    verdictSummary:
      'Classic /dev/fuse serializes upcalls across Ring 3/0; Linux 6.9+ FUSE_PASSTHROUGH bypasses userspace on local backing fds, while Linux 6.14+ FUSE-over-io_uring scales remote userspace FUSE across per-CPU rings.',
  },
};

type ProbeOrder = 'nvme-first' | 'usb-first';
type TtyMode = 'canonical' | 'raw';
type FuseMode = 'broken' | 'strictlimit';
type FuseEngine = 'classic' | 'passthrough' | 'iouring';

export function DeviceModelFuseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('udev-hotplug');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  const [probeOrder, setProbeOrder] = useState<ProbeOrder>('nvme-first');
  const [ttyMode, setTtyMode] = useState<TtyMode>('canonical');
  const [fuseMode, setFuseMode] = useState<FuseMode>('broken');
  const [fuseEngine, setFuseEngine] = useState<FuseEngine>('classic');

  const panelRef = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[scenarioId];
  const isCorrect = prediction === scenario.correctChoice;

  useGSAP(
    () => {
      if (!panelRef.current || reducedMotion) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.72, y: 6 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [scenarioId, step, probeOrder, ttyMode, fuseMode, fuseEngine] }
  );

  const selectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStep(0);
    setPrediction(null);
  };

  return (
    <CustomLab
      title="OS Device Model, TTY/PTY & FUSE Internals Simulator"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setStep(0);
            setPrediction(null);
          }}
        >
          <RotateCcw size={13} /> Reset Scenario
        </button>
      }
    >
      {/* Scenario Selector Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.65rem' }}>
        {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`step-btn ${scenarioId === id ? 'active' : ''}`}
            onClick={() => selectScenario(id)}
          >
            {SCENARIOS[id].tabLabel}
          </button>
        ))}
      </div>

      {/* Header & Step Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.55rem',
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text)' }}>
            {scenario.title}
          </div>
          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            {scenario.subtitle}
          </div>
        </div>
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Step Pills */}
      <div className="step-pills" style={{ marginBottom: '0.65rem' }}>
        {scenario.stepLabels.map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            className={`step-pill ${step === idx ? 'active' : ''}`}
            onClick={() => setStep(idx)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Predict Box on Step 0 */}
      {step === 0 && (
        <div className="panel-box" style={{ borderColor: 'var(--accent)', marginBottom: '0.7rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 700,
              fontSize: '0.83rem',
              color: 'var(--accent)',
              marginBottom: '0.4rem',
            }}
          >
            <HelpCircle size={15} />
            <span>Step 1 — Predict Before Stepping Through</span>
          </div>
          <div style={{ fontSize: '0.83rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
            {scenario.predictQuestion}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {scenario.options.map((opt) => {
              const chosen = prediction === opt.id;
              const right = opt.id === scenario.correctChoice;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${
                    prediction ? (right ? 'primary' : chosen ? 'active' : '') : ''
                  }`}
                  style={{
                    borderColor:
                      prediction && right
                        ? 'var(--ok)'
                        : prediction && chosen && !right
                        ? 'var(--danger)'
                        : undefined,
                  }}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {prediction && (
            <div
              className={`lab-banner ${isCorrect ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              style={{ marginTop: '0.55rem', fontSize: '0.8rem' }}
            >
              {isCorrect ? (
                <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
              ) : (
                <AlertTriangle size={14} style={{ flexShrink: 0 }} />
              )}
              <span>
                <strong>{isCorrect ? 'Spot on!' : 'Not quite —'}</strong> {scenario.verdictSummary}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Scenario Interactive Body */}
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {scenarioId === 'udev-hotplug' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Boot Probe Race Order:
              </span>
              <button
                type="button"
                className={`step-btn ${probeOrder === 'nvme-first' ? 'active' : ''}`}
                onClick={() => setProbeOrder('nvme-first')}
              >
                Boot A: Internal SATA (8:0) before USB (8:16)
              </button>
              <button
                type="button"
                className={`step-btn ${probeOrder === 'usb-first' ? 'active' : ''}`}
                onClick={() => setProbeOrder('usb-first')}
              >
                Boot B: USB Probes Faster → Flips /dev/sdX!
              </button>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Transient Kernel Names (devtmpfs)
                </div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>/dev/sda (major 8, minor 0)</span>
                    <strong className="mono" style={{ color: probeOrder === 'usb-first' ? 'var(--danger)' : 'var(--ok)' }}>
                      {probeOrder === 'nvme-first' ? 'Internal Root SSD' : 'USB Flash Stick!'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>/dev/sdb (major 8, minor 16)</span>
                    <strong className="mono" style={{ color: probeOrder === 'usb-first' ? 'var(--danger)' : 'var(--accent)' }}>
                      {probeOrder === 'nvme-first' ? 'USB Flash Stick' : 'Internal Root SSD!'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Kernel Path (/sys/block/…)</span>
                    <strong className="mono">
                      {step >= 1 ? 'kobject → uevent ADD' : 'waiting probe()'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Invariant udev Symlinks (/dev/disk/by-*)
                </div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>by-uuid/a4f9-91c2</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      → {probeOrder === 'nvme-first' ? '../../sda1' : '../../sdb1'} (Root SSD)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>by-id/usb-SanDisk_04</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      → {probeOrder === 'nvme-first' ? '../../sdb1' : '../../sda1'} (USB)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>NETLINK_KOBJECT_UEVENT</span>
                    <strong className="mono">
                      {step >= 2 ? 'systemd-udevd matched rule' : 'pending uevent'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {scenarioId === 'tty-pty' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                termios Line Discipline Mode:
              </span>
              <button
                type="button"
                className={`step-btn ${ttyMode === 'canonical' ? 'active' : ''}`}
                onClick={() => setTtyMode('canonical')}
              >
                Canonical (Shell: ICANON | ECHO | ISIG)
              </button>
              <button
                type="button"
                className={`step-btn ${ttyMode === 'raw' ? 'active' : ''}`}
                onClick={() => setTtyMode('raw')}
              >
                Raw (vim / ssh client: ~ICANON &amp; ~ISIG)
              </button>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title">1. PTY Master (/dev/ptmx)</div>
                <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                  <div className="kv-row">
                    <span>Owner</span>
                    <strong className="mono">docker / sshd</strong>
                  </div>
                  <div className="kv-row">
                    <span>Input Bytes</span>
                    <strong className="mono">ls -l ^C (0x03)</strong>
                  </div>
                  <div className="kv-row">
                    <span>Resize ioctl</span>
                    <strong className="mono">TIOCSWINSZ</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  2. Kernel n_tty Discipline
                </div>
                <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                  <div className="kv-row">
                    <span>Buffering</span>
                    <strong className="mono">
                      {ttyMode === 'canonical' ? 'Line-buffered (\\n)' : '0-byte wait (VMIN=1)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Byte 0x03 (Ctrl-C)</span>
                    <strong
                      className="mono"
                      style={{ color: ttyMode === 'canonical' ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {ttyMode === 'canonical' ? '→ SIGINT to fg PGID' : 'Forwarded as 0x03'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Echo</span>
                    <strong className="mono">{ttyMode === 'canonical' ? 'Kernel echoes' : 'App handles'}</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  3. PTY Slave (/dev/pts/3)
                </div>
                <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                  <div className="kv-row">
                    <span>App read(0) sees</span>
                    <strong className="mono">
                      {ttyMode === 'canonical' ? 'EINTR (no 0x03!)' : 'raw 0x03 byte'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Foreground PGID</span>
                    <strong className="mono">tcgetpgrp() = 412</strong>
                  </div>
                  <div className="kv-row">
                    <span>Window Change</span>
                    <strong className="mono">SIGWINCH → PGID</strong>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {scenarioId === 'fuse-deadlock' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                FUSE Memory-Reclaim Guard:
              </span>
              <button
                type="button"
                className={`step-btn ${fuseMode === 'broken' ? 'active' : ''}`}
                onClick={() => setFuseMode('broken')}
              >
                Broken Naive FUSE (No STRICTLIMIT / Blocking Alloc)
              </button>
              <button
                type="button"
                className={`step-btn ${fuseMode === 'strictlimit' ? 'active' : ''}`}
                onClick={() => setFuseMode('strictlimit')}
              >
                Linux Kernel Safe (BDI_CAP_STRICTLIMIT + GFP_NOFS)
              </button>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderTop: `3px solid ${fuseMode === 'broken' && step >= 2 ? 'var(--danger)' : 'var(--accent)'}`,
                }}
              >
                <div className="panel-box-title">Kernel Page Reclaim &amp; Writeback Loop</div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>FUSE Dirty Cap</span>
                    <strong className="mono">
                      {fuseMode === 'broken' ? 'Unbounded (up to vm.dirty_ratio)' : 'Capped ~1% (STRICTLIMIT)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Reclaim Context</span>
                    <strong className="mono">
                      {fuseMode === 'broken' ? 'Wait on FUSE_WRITE' : 'GFP_NOFS skips FUSE recursion'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>VFS / Reclaim State</span>
                    <strong
                      className="mono"
                      style={{ color: fuseMode === 'broken' && step >= 2 ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {fuseMode === 'broken' && step >= 2
                        ? 'DEADLOCK (D-state uninterruptible)'
                        : 'Bounded & reclaimable'}
                    </strong>
                  </div>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  borderTop: `3px solid ${fuseMode === 'broken' && step >= 2 ? 'var(--danger)' : 'var(--ok)'}`,
                }}
              >
                <div className="panel-box-title">Userspace FUSE Daemon (/dev/fuse)</div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>Daemon Memory Path</span>
                    <strong className="mono">
                      {fuseMode === 'broken'
                        ? 'malloc() / page fault → direct reclaim'
                        : 'mlockall() + pre-allocated pool'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>/sys/fs/fuse/…/waiting</span>
                    <strong className="mono">
                      {fuseMode === 'broken' && step >= 2 ? 'stuck > 0 (growing)' : '0–4 (draining)'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Emergency Escape</span>
                    <strong className="mono">echo 1 &gt; …/connections/ID/abort</strong>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {scenarioId === 'fuse-sota' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                FUSE Data-Plane Architecture:
              </span>
              <button
                type="button"
                className={`step-btn ${fuseEngine === 'classic' ? 'active' : ''}`}
                onClick={() => setFuseEngine('classic')}
              >
                Classic /dev/fuse
              </button>
              <button
                type="button"
                className={`step-btn ${fuseEngine === 'passthrough' ? 'active' : ''}`}
                onClick={() => setFuseEngine('passthrough')}
              >
                Linux 6.9+ FUSE_PASSTHROUGH
              </button>
              <button
                type="button"
                className={`step-btn ${fuseEngine === 'iouring' ? 'active' : ''}`}
                onClick={() => setFuseEngine('iouring')}
              >
                Linux 6.14+ FUSE-over-io_uring
              </button>
            </div>

            <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title">Ring 3/0 Transitions / 4 KiB I/O</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {fuseEngine === 'classic'
                    ? '4 crossings + 2 ctx switches'
                    : fuseEngine === 'passthrough'
                    ? '2 crossings (open() only)'
                    : 'Shared SQ/CQ (batched)'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {fuseEngine === 'classic'
                    ? 'App → VFS → /dev/fuse read() → daemon → /dev/fuse write()'
                    : fuseEngine === 'passthrough'
                    ? 'Data read/write/mmap runs directly on backing inode in Ring 0'
                    : 'Per-CPU io_uring queues avoid /dev/fuse read/write syscalls'}
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title">Queue Contention</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--purple)' }}>
                  {fuseEngine === 'classic'
                    ? 'Global fc->lock spinlock'
                    : fuseEngine === 'passthrough'
                    ? 'Bypassed on data path'
                    : 'Per-CPU SQ/CQ rings'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {fuseEngine === 'classic'
                    ? 'Cross-core cacheline bouncing under NVMe concurrency'
                    : fuseEngine === 'passthrough'
                    ? 'Native VFS / ext4 / XFS scaling'
                    : 'CPU-affine worker threads scale linearly'}
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title">Best Workload Fit</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ok)' }}>
                  {fuseEngine === 'classic'
                    ? 'Legacy SSHFS / Metadata-light'
                    : fuseEngine === 'passthrough'
                    ? 'Local backing files / Android'
                    : 'Remote / S3 / Distributed FS'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {fuseEngine === 'classic'
                    ? 'Portable since Linux 2.6.14'
                    : fuseEngine === 'passthrough'
                    ? 'Near-native local SSD IOPS with userspace open policy'
                    : 'High-IOPS userspace storage / cloud object mounts'}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Step Narrative Banner */}
        <div
          className={`state-step-summary ${
            scenarioId === 'fuse-deadlock' && fuseMode === 'broken' && step >= 2
              ? 'lab-banner--danger'
              : step === 3
              ? 'lab-banner--ok'
              : ''
          }`}
          style={{ margin: 0 }}
        >
          <strong>{scenario.stepLabels[step]}:</strong> {scenario.stepNotes[step]}
        </div>
      </div>
    </CustomLab>
  );
}
