import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  ArrowRight,
  Cpu,
  HardDrive,
  Lock,
  Play,
  RotateCcw,
  Scissors,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'zerocopy' | 'spsc';
type DataPathKind = 'read_write' | 'mmap_write' | 'splice_zero';

interface RingSlot {
  idx: number;
  seq: number | null;
  payload: string | null;
}

const RING_CAP = 8; // Power of 2: mask = 7

function initRingSlots(): RingSlot[] {
  return Array.from({ length: RING_CAP }, (_, idx) => ({
    idx,
    seq: null,
    payload: null,
  }));
}

export function MmapZeroCopyRingLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<LabMode>('zerocopy');

  // --- Mode A: Zero-Copy Pipeline & SIGBUS Simulator ---
  const [pathKind, setPathKind] = useState<DataPathKind>('read_write');
  const [filePages, setFilePages] = useState<number>(4); // 4 * 4 KiB = 16 KiB
  const [mappedPages, setMappedPages] = useState<number>(4);
  const [accessPage, setAccessPage] = useState<number>(2);
  const [transferStep, setTransferStep] = useState<number>(0);
  const [sigbusFault, setSigbusFault] = useState<boolean>(false);
  const [zcMessage, setZcMessage] = useState<string>(
    'Select a transfer path and step through the kernel/userspace crossings, or truncate the backing file to observe SIGBUS.'
  );

  // --- Mode B: SPSC Shared-Memory Ring & memfd Sealing ---
  const [slots, setSlots] = useState<RingSlot[]>(initRingSlots);
  const [tail, setTail] = useState<number>(0); // producer monotonic index
  const [head, setHead] = useState<number>(0); // consumer monotonic index
  const [nextSeq, setNextSeq] = useState<number>(1);
  const [cacheLinePadded, setCacheLinePadded] = useState<boolean>(true);
  const [sealShrink, setSealShrink] = useState<boolean>(false);
  const [sealWrite, setSealWrite] = useState<boolean>(false);
  const [ringAnimKey, setRingAnimKey] = useState<number>(0);
  const [ringBanner, setRingBanner] = useState<{
    tone: 'default' | 'ok' | 'warn' | 'danger';
    text: string;
  }>({
    tone: 'default',
    text: 'Producer owns tail (release store); Consumer owns head (acquire load). Power-of-2 capacity (8) lets indices wrap via & 7.',
  });

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-pulse="active"]',
        { boxShadow: '0 0 0 3px var(--accent)', scale: 1.02 },
        { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [transferStep, pathKind, sigbusFault, ringAnimKey, reducedMotion]);

  const pathSpecs: Record<
    DataPathKind,
    {
      label: string;
      syscalls: string;
      cpuCopies: number;
      ctxSwitches: number;
      stages: string[];
    }
  > = {
    read_write: {
      label: 'Traditional read() + write()',
      syscalls: 'read(in_fd, buf, 64K) -> write(out_fd, buf, 64K)',
      cpuCopies: 2,
      ctxSwitches: 4,
      stages: [
        '1. read() traps to Ring 0; DMA/Disk fills Kernel Page Cache.',
        '2. CPU executes copy_to_user(): Kernel Page Cache -> User Heap buf (Copy #1).',
        '3. write() traps to Ring 0; CPU executes copy_from_user(): User buf -> Kernel Socket Buffer (Copy #2).',
        '4. NIC DMA transmits directly from Kernel Socket Buffer to wire.',
      ],
    },
    mmap_write: {
      label: 'mmap() + write()',
      syscalls: 'ptr = mmap(..., PROT_READ, MAP_SHARED, in_fd, 0) -> write(out_fd, ptr, 64K)',
      cpuCopies: 1,
      ctxSwitches: 2,
      stages: [
        '1. mmap() creates VMA; first load triggers minor page fault mapping PTEs directly to Page Cache.',
        '2. write(out_fd, ptr, 64K) enters Ring 0 (zero user-buffer read copy!).',
        '3. Kernel copies Page Cache -> Socket Buffer (Copy #1) unless scatter-gather/sendfile used.',
        '4. NIC DMA transmits from Socket Buffer (beware SIGBUS if in_fd shrinks mid-write!).',
      ],
    },
    splice_zero: {
      label: 'sendfile() / splice() Zero-Copy',
      syscalls: 'splice(in_fd, &off, pipe[1], NULL, 64K, SPLICE_F_MOVE) -> splice(pipe[0], ...)',
      cpuCopies: 0,
      ctxSwitches: 2,
      stages: [
        '1. Kernel pins Page Cache struct page* descriptors and inserts pointers into pipe_inode_info ring.',
        '2. Downstream splice/sendfile hands those exact physical struct page* descriptors to socket sk_buff.',
        '3. ZERO CPU byte copies between kernel and userspace; NIC scatter-gather DMA reads Page Cache directly.',
        '4. Userspace never maps data pages, eliminating TLB shootdowns and SIGBUS exposure.',
      ],
    },
  };

  const spec = pathSpecs[pathKind];

  const handleAdvanceTransfer = () => {
    const next = (transferStep + 1) % (spec.stages.length + 1);
    setTransferStep(next);
    setSigbusFault(false);
    if (next === 0) {
      setZcMessage('Reset pipeline trace. Click "Step Pipeline" to walk through each stage.');
    } else {
      setZcMessage(spec.stages[next - 1]);
    }
  };

  const handleTruncateShrink = () => {
    setFilePages(2);
    if (pathKind === 'mmap_write' && accessPage >= 2) {
      setSigbusFault(true);
      setZcMessage(
        `SIGBUS (BUS_ADRERR)! Backing file shrunk to 8 KiB (2 pages), but process dereferenced mapped page #${accessPage} (offset ${accessPage * 4} KiB >= i_size). Kernel cannot back the faulted PTE.`
      );
    } else {
      setSigbusFault(false);
      setZcMessage(
        pathKind === 'mmap_write'
          ? 'Backing file truncated to 2 pages (8 KiB). Accessing page #0 or #1 still succeeds; accessing page #2 or #3 will raise SIGBUS.'
          : 'Backing file truncated to 2 pages. read()/splice() cleanly returns short read or 0 (EOF) instead of crashing with SIGBUS.'
      );
    }
  };

  const handleAccessMappedPage = (pageIdx: number) => {
    setAccessPage(pageIdx);
    if (pathKind === 'mmap_write' && pageIdx >= filePages) {
      setSigbusFault(true);
      setZcMessage(
        `SIGBUS (BUS_ADRERR) at virtual offset ${pageIdx * 4} KiB! VMA covers ${mappedPages * 4} KiB, but file i_size is only ${filePages * 4} KiB.`
      );
    } else {
      setSigbusFault(false);
      setZcMessage(
        `Page #${pageIdx} (${pageIdx * 4}–${(pageIdx + 1) * 4} KiB) valid: PTE resolves cleanly to kernel Page Cache.`
      );
    }
  };

  const handleResetZc = () => {
    setFilePages(4);
    setMappedPages(4);
    setAccessPage(2);
    setTransferStep(0);
    setSigbusFault(false);
    setZcMessage('Reset: 16 KiB backing file (4 x 4 KiB pages) mapped and ready.');
  };

  // --- Mode B handlers ---
  const count = tail - head;
  const isFull = count >= RING_CAP;
  const isEmpty = count === 0;

  const handleProduce = () => {
    if (sealWrite) {
      setRingBanner({
        tone: 'danger',
        text: 'EPERM! memfd has F_SEAL_WRITE active — producer write_ring() or new writable mmap(PROT_WRITE) is rejected by kernel.',
      });
      setRingAnimKey((k) => k + 1);
      return;
    }
    if (isFull) {
      setRingBanner({
        tone: 'warn',
        text: `Ring FULL (tail - head == ${RING_CAP}). Producer spins or yields; never overwrites unconsumed slot [${tail & (RING_CAP - 1)}].`,
      });
      setRingAnimKey((k) => k + 1);
      return;
    }
    const slotIdx = tail & (RING_CAP - 1);
    const label = `msg#${nextSeq}`;
    setSlots((prev) =>
      prev.map((s) => (s.idx === slotIdx ? { ...s, seq: nextSeq, payload: label } : s))
    );
    setTail((t) => t + 1);
    setNextSeq((n) => n + 1);
    setRingAnimKey((k) => k + 1);
    setRingBanner({
      tone: 'ok',
      text: `Producer wrote "${label}" into slot[${tail} & 7 = ${slotIdx}], then executed atomic_store_explicit(&tail, ${tail + 1}, memory_order_release).`,
    });
  };

  const handleConsume = () => {
    if (isEmpty) {
      setRingBanner({
        tone: 'warn',
        text: `Ring EMPTY (head == tail == ${head}). Consumer sees acquire-loaded tail == head and waits without syscalls.`,
      });
      setRingAnimKey((k) => k + 1);
      return;
    }
    const slotIdx = head & (RING_CAP - 1);
    const item = slots[slotIdx];
    setSlots((prev) =>
      prev.map((s) => (s.idx === slotIdx ? { ...s, seq: null, payload: null } : s))
    );
    setHead((h) => h + 1);
    setRingAnimKey((k) => k + 1);
    setRingBanner({
      tone: 'ok',
      text: `Consumer did acquire load on tail (${tail}), read "${item.payload}" from slot[${head} & 7 = ${slotIdx}], then release-stored head = ${head + 1}.`,
    });
  };

  const handleAttemptUntrustedShrink = () => {
    if (sealShrink) {
      setRingBanner({
        tone: 'ok',
        text: 'Blocked safely (EPERM): F_SEAL_SHRINK prevents the untrusted peer from calling ftruncate() to shrink the memfd and induce SIGBUS in the consumer!',
      });
    } else {
      setRingBanner({
        tone: 'danger',
        text: 'VULNERABILITY: Without F_SEAL_SHRINK, an untrusted producer called ftruncate(fd, 0) — consumer next ring load crashes with SIGBUS!',
      });
    }
    setRingAnimKey((k) => k + 1);
  };

  const handleResetRing = () => {
    setSlots(initRingSlots());
    setTail(0);
    setHead(0);
    setNextSeq(1);
    setSealShrink(false);
    setSealWrite(false);
    setRingAnimKey((k) => k + 1);
    setRingBanner({
      tone: 'default',
      text: 'Reset shared-memory SPSC ring: head = 0, tail = 0, capacity = 8 slots.',
    });
  };

  return (
    <CustomLab
      title="Zero-Copy Data Paths, SIGBUS & Shared-Memory SPSC Ring Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'zerocopy' ? 'active' : ''}`}
            onClick={() => setMode('zerocopy')}
          >
            <Zap size={13} /> Zero-Copy &amp; SIGBUS
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'spsc' ? 'active' : ''}`}
            onClick={() => setMode('spsc')}
          >
            <Cpu size={13} /> SPSC Ring &amp; memfd Seals
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mode === 'zerocopy' ? (
          <>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {(['read_write', 'mmap_write', 'splice_zero'] as DataPathKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`step-pill ${pathKind === k ? 'active' : ''}`}
                  onClick={() => {
                    setPathKind(k);
                    setTransferStep(0);
                    setSigbusFault(false);
                    setZcMessage(`Switched to ${pathSpecs[k].label}. Click "Step Pipeline" to trace copies.`);
                  }}
                >
                  {pathSpecs[k].label}
                </button>
              ))}
            </div>

            <div className={`lab-banner ${sigbusFault ? 'lab-banner--danger' : transferStep > 0 ? 'lab-banner--ok' : ''}`}>
              <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>
                <strong>{sigbusFault ? 'FAULT:' : 'Trace:'}</strong> {zcMessage}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn primary" onClick={handleAdvanceTransfer}>
                  <Play size={13} /> Step Pipeline ({transferStep}/{spec.stages.length})
                </button>
                <button type="button" className="step-btn" onClick={handleTruncateShrink}>
                  <Scissors size={13} /> ftruncate(fd, 8K)
                </button>
                <button type="button" className="step-btn" onClick={handleResetZc}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Syscall &amp; Boundary Cost</div>
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  {spec.syscalls}
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>CPU memory copies:</span>
                    <strong className="mono" style={{ color: spec.cpuCopies === 0 ? 'var(--ok)' : spec.cpuCopies === 1 ? 'var(--warn)' : 'var(--danger)' }}>
                      {spec.cpuCopies}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Mode crossings (User ↔ Kernel):</span>
                    <strong className="mono">{spec.ctxSwitches}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Kernel Page Cache backing:</span>
                    <strong className="mono">{filePages * 4} KiB ({filePages} pages)</strong>
                  </div>
                </div>
                <div style={{ marginTop: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {spec.stages.map((s, i) => {
                    const active = transferStep === i + 1;
                    return (
                      <div
                        key={s}
                        data-pulse={active ? 'active' : undefined}
                        style={{
                          padding: '0.38rem 0.55rem',
                          borderRadius: 'var(--radius-xs)',
                          fontSize: '0.78rem',
                          border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                          background: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                          color: active ? 'var(--text)' : 'var(--text-muted)',
                        }}
                      >
                        {s}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Backing File Pages vs. Mapped VMA (Click Page to Dereference)</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                  VMA maps 4 pages (16 KiB). Shrink file via <code>ftruncate(fd, 8K)</code>, then click Page #2 or #3 under <code>mmap()</code> to trigger <code>SIGBUS</code>.
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.45rem' }}>
                  {Array.from({ length: mappedPages }, (_, idx) => {
                    const backed = idx < filePages;
                    const isSelected = accessPage === idx;
                    const faulted = sigbusFault && isSelected;
                    return (
                      <button
                        key={idx}
                        type="button"
                        data-pulse={faulted ? 'active' : undefined}
                        onClick={() => handleAccessMappedPage(idx)}
                        style={{
                          padding: '0.55rem 0.4rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${
                            faulted
                              ? 'var(--danger)'
                              : backed
                              ? 'var(--ok-border)'
                              : 'var(--warn-border)'
                          }`,
                          background: faulted
                            ? 'var(--danger-soft)'
                            : backed
                            ? 'var(--ok-soft)'
                            : 'var(--warn-soft)',
                          textAlign: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                          Page #{idx}
                        </div>
                        <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                          {idx * 4}–{(idx + 1) * 4}K
                        </div>
                        <div style={{ fontSize: '0.68rem', marginTop: '0.2rem', fontWeight: 600, color: backed ? 'var(--ok)' : 'var(--danger)' }}>
                          {backed ? 'Backed' : 'Truncated!'}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div style={{ marginTop: '0.65rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <HardDrive size={14} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                  <span>
                    {pathKind === 'splice_zero'
                      ? 'splice() passes struct page* pointers inside kernel pipe buffers — no PTEs exposed to userspace.'
                      : pathKind === 'mmap_write'
                      ? 'mmap() aliases PTEs directly to Page Cache; accessing >= round_up(i_size, 4K) raises SIGBUS.'
                      : 'read() copies bytes safely and returns 0 (EOF) at i_size.'}
                  </span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className={`lab-banner ${
                ringBanner.tone === 'danger'
                  ? 'lab-banner--danger'
                  : ringBanner.tone === 'warn'
                  ? 'lab-banner--warn'
                  : ringBanner.tone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.84rem', color: 'var(--text)', flex: '1 1 340px' }}>
                {ringBanner.text}
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button type="button" className="step-btn primary" onClick={handleProduce}>
                  Producer: Enqueue
                </button>
                <button type="button" className="step-btn" onClick={handleConsume}>
                  Consumer: Dequeue
                </button>
                <button type="button" className="step-btn" onClick={handleResetRing}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Cache-Line Layout &amp; memfd Sealing Controls</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={cacheLinePadded}
                      onChange={(e) => setCacheLinePadded(e.target.checked)}
                    />
                    <span>
                      <code>alignas(64)</code> padding between <code>head</code> and <code>tail</code>
                    </span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={sealShrink}
                      onChange={(e) => setSealShrink(e.target.checked)}
                    />
                    <span>
                      <code>F_SEAL_SHRINK</code> on <code>memfd_create()</code>
                    </span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={sealWrite}
                      onChange={(e) => setSealWrite(e.target.checked)}
                    />
                    <span>
                      <code>F_SEAL_WRITE</code> (immutable snapshot)
                    </span>
                  </label>
                </div>

                <div
                  style={{
                    marginTop: '0.6rem',
                    padding: '0.5rem 0.65rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${cacheLinePadded ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                    background: cacheLinePadded ? 'var(--ok-soft)' : 'var(--danger-soft)',
                    fontSize: '0.78rem',
                  }}
                >
                  {cacheLinePadded ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <ShieldCheck size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                      <span>
                        <strong>Isolated Cache Lines:</strong> <code>tail</code> at offset 0 (CL #0),{' '}
                        <code>head</code> at offset 64 (CL #1) — zero MESI RFO bouncing!
                      </span>
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <AlertTriangle size={14} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                      <span>
                        <strong>False Sharing!</strong> <code>head</code> and <code>tail</code> sit in the same
                        64B cache line — every producer/consumer store invalidates the peer core&apos;s L1d line.
                      </span>
                    </span>
                  )}
                </div>

                <div style={{ marginTop: '0.55rem' }}>
                  <button type="button" className="step-btn" onClick={handleAttemptUntrustedShrink}>
                    <Lock size={13} /> Simulate Untrusted Peer <code>ftruncate(fd, 0)</code>
                  </button>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Ring Buffer Slots (Capacity = 8, Mask = 0x7)</div>
                <div className="kv-list" style={{ marginBottom: '0.55rem' }}>
                  <div className="kv-row">
                    <span>Producer monotonic <code>tail</code>:</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {tail} (slot {tail & (RING_CAP - 1)})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Consumer monotonic <code>head</code>:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {head} (slot {head & (RING_CAP - 1)})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Occupancy (<code>tail - head</code>):</span>
                    <strong className="mono">{count} / {RING_CAP}</strong>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.4rem' }}>
                  {slots.map((slot) => {
                    const isHead = (head & (RING_CAP - 1)) === slot.idx;
                    const isTail = (tail & (RING_CAP - 1)) === slot.idx;
                    const occupied = slot.payload !== null;
                    return (
                      <div
                        key={slot.idx}
                        data-pulse={isHead || isTail ? 'active' : undefined}
                        style={{
                          padding: '0.45rem 0.35rem',
                          borderRadius: 'var(--radius-xs)',
                          border: `1.5px solid ${
                            occupied ? 'var(--accent)' : 'var(--border-strong)'
                          }`,
                          background: occupied ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                          textAlign: 'center',
                        }}
                      >
                        <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                          [{slot.idx}]
                        </div>
                        <div className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text)' }}>
                          {slot.payload ?? 'empty'}
                        </div>
                        <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--purple)' }}>
                          {isHead && isTail ? 'H / T' : isHead ? 'HEAD' : isTail ? 'TAIL' : '\u00a0'}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: '0.45rem', fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ArrowRight size={13} />
                  <span>
                    Monotonic unsigned <code>tail - head</code> distinguishes full (8) from empty (0) without wasting a sentinel slot.
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
