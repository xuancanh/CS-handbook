import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GitFork, FilePlus2, BookOpen, Copy, XCircle, RotateCcw, Play, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface FdEntry {
  fd: number;
  ofdId: number;
  cloexec: boolean;
}

interface OpenFileDesc {
  id: number;
  offset: number;
  flags: string;
  refcnt: number;
  inodeId: number;
  tone: 'accent' | 'purple' | 'teal' | 'warn';
  freed?: boolean;
}

interface ProcState {
  pid: number;
  name: string;
  image: string;
  fds: FdEntry[];
}

interface LabSnapshot {
  procs: ProcState[];
  ofds: OpenFileDesc[];
  nextOfdId: number;
  activePid: number;
  selectedFd: number;
  lastEvent: string;
  eventTone: 'default' | 'ok' | 'warn' | 'danger';
  mutatedOfdIds: number[];
  mutatedFdKeys: string[]; // `${pid}:${fd}`
  mutatedInode: boolean;
  revision: number;
}

const TONES: OpenFileDesc['tone'][] = ['accent', 'purple', 'teal', 'warn'];

const TONE_VARS: Record<OpenFileDesc['tone'], { fg: string; bg: string; bd: string }> = {
  accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
  purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
  teal: { fg: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
  warn: { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
};

const FILE_SIZE = 4096;

function createInitialState(): LabSnapshot {
  return {
    procs: [
      {
        pid: 1000,
        name: 'Parent',
        image: 'server',
        fds: [{ fd: 3, ofdId: 1, cloexec: false }],
      },
    ],
    ofds: [
      {
        id: 1,
        offset: 0,
        flags: 'O_RDWR',
        refcnt: 1,
        inodeId: 48291,
        tone: 'accent',
      },
    ],
    nextOfdId: 2,
    activePid: 1000,
    selectedFd: 3,
    lastEvent:
      'Initial state: Parent (PID 1000) opened data.log → fd 3 points to OFD #1 (f_pos = 0, f_count = 1) → Inode #48291.',
    eventTone: 'default',
    mutatedOfdIds: [],
    mutatedFdKeys: [],
    mutatedInode: false,
    revision: 0,
  };
}

function lowestFreeFd(fds: FdEntry[]): number {
  const used = new Set(fds.map((e) => e.fd));
  let candidate = 3;
  while (used.has(candidate)) candidate++;
  return candidate;
}

export function FdTableLab() {
  const { reducedMotion } = useSlidePlayback();
  const [snap, setSnap] = useState<LabSnapshot>(createInitialState);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || snap.revision === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      if (snap.mutatedOfdIds.length > 0) {
        const selectors = snap.mutatedOfdIds.map((id) => `[data-ofd="${id}"]`).join(', ');
        gsap.fromTo(
          selectors,
          { boxShadow: '0 0 0 3px var(--accent)', scale: 1.02 },
          { boxShadow: '0 0 0 0px transparent', scale: 1, duration: 0.55, ease: 'power2.out' }
        );
      }
      if (snap.mutatedFdKeys.length > 0) {
        const selectors = snap.mutatedFdKeys.map((k) => `[data-fd="${k}"]`).join(', ');
        gsap.fromTo(
          selectors,
          { backgroundColor: 'var(--warn-soft)' },
          { backgroundColor: 'transparent', duration: 0.65, ease: 'power2.out' }
        );
      }
      if (snap.mutatedInode) {
        gsap.fromTo(
          '[data-inode="48291"]',
          { boxShadow: '0 0 0 3px var(--ok)' },
          { boxShadow: '0 0 0 0px transparent', duration: 0.55, ease: 'power2.out' }
        );
      }
    }, rootRef);
    return () => ctx.revert();
  }, [snap.revision, snap.mutatedOfdIds, snap.mutatedFdKeys, snap.mutatedInode, reducedMotion]);

  const activeProc = snap.procs.find((p) => p.pid === snap.activePid) ?? snap.procs[0];
  const hasChild = snap.procs.length > 1;
  const activeFdEntry = activeProc.fds.find((f) => f.fd === snap.selectedFd) ?? activeProc.fds[0];
  const activeFd3 = activeProc.fds.find((f) => f.fd === 3);
  const liveOfds = snap.ofds.filter((o) => !o.freed);

  const handleOpen = () => {
    setSnap((prev) => {
      const targetProc = prev.procs.find((p) => p.pid === prev.activePid) ?? prev.procs[0];
      if (targetProc.fds.length >= 5) {
        return {
          ...prev,
          lastEvent: `${targetProc.name} already has 5 open descriptors in this lab — close one or Reset to test more.`,
          eventTone: 'warn',
        };
      }
      const newFd = lowestFreeFd(targetProc.fds);
      const ofdId = prev.nextOfdId;
      const tone = TONES[(ofdId - 1) % TONES.length];
      const newOfd: OpenFileDesc = {
        id: ofdId,
        offset: 0,
        flags: 'O_RDWR',
        refcnt: 1,
        inodeId: 48291,
        tone,
      };
      const procs = prev.procs.map((p) =>
        p.pid === targetProc.pid
          ? {
              ...p,
              fds: [...p.fds, { fd: newFd, ofdId, cloexec: true }].sort((a, b) => a.fd - b.fd),
            }
          : p
      );
      return {
        ...prev,
        procs,
        ofds: [...prev.ofds.filter((o) => !o.freed), newOfd],
        nextOfdId: ofdId + 1,
        selectedFd: newFd,
        lastEvent: `${targetProc.name} called open("data.log", O_RDWR | O_CLOEXEC) → allocated fd=${newFd} pointing to a BRAND-NEW OFD #${ofdId} (f_pos=0, f_count=1). Its offset is independent of existing OFDs!`,
        eventTone: 'ok',
        mutatedOfdIds: [ofdId],
        mutatedFdKeys: [`${targetProc.pid}:${newFd}`],
        mutatedInode: true,
        revision: prev.revision + 1,
      };
    });
  };

  const handleRead = () => {
    setSnap((prev) => {
      const targetProc = prev.procs.find((p) => p.pid === prev.activePid) ?? prev.procs[0];
      const fdEntry = targetProc.fds.find((f) => f.fd === prev.selectedFd) ?? targetProc.fds[0];
      if (!fdEntry) {
        return {
          ...prev,
          lastEvent: `${targetProc.name} has no open FDs to read from. Click open() first!`,
          eventTone: 'danger',
        };
      }
      const targetOfd = prev.ofds.find((o) => o.id === fdEntry.ofdId && !o.freed);
      if (!targetOfd) return prev;
      const nextOffset = Math.min(FILE_SIZE, targetOfd.offset + 100);
      const ofds = prev.ofds.map((o) =>
        o.id === targetOfd.id ? { ...o, offset: nextOffset } : o
      );

      // Find all FDs across all processes sharing this OFD
      const sharingKeys: string[] = [];
      const sharingLabels: string[] = [];
      for (const p of prev.procs) {
        for (const f of p.fds) {
          if (f.ofdId === targetOfd.id) {
            sharingKeys.push(`${p.pid}:${f.fd}`);
            sharingLabels.push(`${p.name} fd=${f.fd}`);
          }
        }
      }

      const sharedNote =
        sharingLabels.length > 1
          ? ` Because ${sharingLabels.join(', ')} all reference OFD #${targetOfd.id}, every one of them immediately sees f_pos=${nextOffset}!`
          : ` Only ${sharingLabels[0]} references OFD #${targetOfd.id}, so no other descriptor’s offset moved.`;

      return {
        ...prev,
        ofds,
        selectedFd: fdEntry.fd,
        lastEvent: `${targetProc.name} called read(fd=${fdEntry.fd}, 100) → OFD #${targetOfd.id}.f_pos advanced ${targetOfd.offset} → ${nextOffset}.${sharedNote}`,
        eventTone: 'ok',
        mutatedOfdIds: [targetOfd.id],
        mutatedFdKeys: sharingKeys,
        mutatedInode: false,
        revision: prev.revision + 1,
      };
    });
  };

  const handleDup2 = () => {
    setSnap((prev) => {
      const targetProc = prev.procs.find((p) => p.pid === prev.activePid) ?? prev.procs[0];
      const src = targetProc.fds.find((f) => f.fd === 3);
      if (!src) {
        return {
          ...prev,
          lastEvent: `dup2(3, 4) failed with EBADF: ${targetProc.name} has no open fd=3! Click open() or Reset.`,
          eventTone: 'danger',
        };
      }
      const existing4 = targetProc.fds.find((f) => f.fd === 4);
      if (existing4 && existing4.ofdId === src.ofdId) {
        return {
          ...prev,
          selectedFd: 4,
          lastEvent: `${targetProc.name} fd=4 already aliases OFD #${src.ofdId} (same as fd=3). Try read(100) to watch both move together!`,
          eventTone: 'default',
        };
      }

      const mutatedOfdIds = [src.ofdId];
      let replacedNote = '';
      const ofds = prev.ofds.map((o) => {
        if (o.id === src.ofdId) {
          return { ...o, refcnt: o.refcnt + 1 };
        }
        if (existing4 && o.id === existing4.ofdId) {
          mutatedOfdIds.push(o.id);
          const nextRef = Math.max(0, o.refcnt - 1);
          replacedNote = ` Old fd=4 (OFD #${o.id}) was atomically closed (f_count → ${nextRef}).`;
          return { ...o, refcnt: nextRef, freed: nextRef === 0 };
        }
        return o;
      });

      const nextFds = [
        ...targetProc.fds.filter((f) => f.fd !== 4),
        { fd: 4, ofdId: src.ofdId, cloexec: false },
      ].sort((a, b) => a.fd - b.fd);

      const procs = prev.procs.map((p) =>
        p.pid === targetProc.pid ? { ...p, fds: nextFds } : p
      );

      const updatedSrc = ofds.find((o) => o.id === src.ofdId)!;
      return {
        ...prev,
        procs,
        ofds,
        selectedFd: 4,
        lastEvent: `${targetProc.name} called dup2(3, 4) → fd=4 now aliases OFD #${src.ofdId} (f_count → ${updatedSrc.refcnt}, FD_CLOEXEC cleared on fd=4).${replacedNote}`,
        eventTone: 'ok',
        mutatedOfdIds,
        mutatedFdKeys: [`${targetProc.pid}:3`, `${targetProc.pid}:4`],
        mutatedInode: false,
        revision: prev.revision + 1,
      };
    });
  };

  const handleFork = () => {
    setSnap((prev) => {
      if (prev.procs.length > 1) return prev;
      const parent = prev.procs[0];
      const childFds: FdEntry[] = parent.fds.map((f) => ({ ...f }));
      const refIncrements = new Map<number, number>();
      for (const f of childFds) {
        refIncrements.set(f.ofdId, (refIncrements.get(f.ofdId) ?? 0) + 1);
      }

      const mutatedOfdIds: number[] = [];
      const ofds = prev.ofds.map((o) => {
        const inc = refIncrements.get(o.id) ?? 0;
        if (inc > 0 && !o.freed) {
          mutatedOfdIds.push(o.id);
          return { ...o, refcnt: o.refcnt + inc };
        }
        return o;
      });

      const child: ProcState = { pid: 1001, name: 'Child', image: parent.image, fds: childFds };
      const mutatedFdKeys = childFds.map((f) => `1001:${f.fd}`);

      return {
        ...prev,
        procs: [parent, child],
        ofds,
        activePid: 1001,
        selectedFd: childFds[0]?.fd ?? 3,
        lastEvent: `fork() created Child (PID 1001) by duplicating Parent’s per-process FD table. Every inherited FD points to the SAME kernel Open File Description — incrementing f_count on ${mutatedOfdIds.length} OFD(s)!`,
        eventTone: 'ok',
        mutatedOfdIds,
        mutatedFdKeys,
        mutatedInode: false,
        revision: prev.revision + 1,
      };
    });
  };

  const handleCloseFd = (pid: number, fdNum: number) => {
    setSnap((prev) => {
      const targetProc = prev.procs.find((p) => p.pid === pid);
      if (!targetProc) return prev;
      const entry = targetProc.fds.find((f) => f.fd === fdNum);
      if (!entry) {
        return {
          ...prev,
          lastEvent: `close(${fdNum}) returned EBADF: ${targetProc.name} does not have fd=${fdNum} open.`,
          eventTone: 'danger',
        };
      }

      let freedNow = false;
      let nextRefCount = 0;
      const ofds = prev.ofds.map((o) => {
        if (o.id === entry.ofdId) {
          nextRefCount = Math.max(0, o.refcnt - 1);
          freedNow = nextRefCount === 0;
          return { ...o, refcnt: nextRefCount, freed: freedNow };
        }
        return o;
      });

      const procs = prev.procs.map((p) =>
        p.pid === pid ? { ...p, fds: p.fds.filter((f) => f.fd !== fdNum) } : p
      );

      const updatedProc = procs.find((p) => p.pid === pid)!;
      const nextSelectedFd =
        prev.activePid === pid && prev.selectedFd === fdNum
          ? updatedProc.fds[0]?.fd ?? 3
          : prev.selectedFd;

      return {
        ...prev,
        procs,
        ofds,
        selectedFd: nextSelectedFd,
        lastEvent: freedNow
          ? `${targetProc.name} called close(${fdNum}) → OFD #${entry.ofdId}.f_count dropped to 0! Kernel frees struct file and decrements Inode #48291 i_count.`
          : `${targetProc.name} called close(${fdNum}) → removed fd=${fdNum} from ${targetProc.name}’s table and decremented OFD #${entry.ofdId}.f_count to ${nextRefCount}. OFD #${entry.ofdId} stays alive for remaining descriptor(s)!`,
        eventTone: freedNow ? 'warn' : 'default',
        mutatedOfdIds: [entry.ofdId],
        mutatedFdKeys: [],
        mutatedInode: freedNow,
        revision: prev.revision + 1,
      };
    });
  };

  const handleExecve = () => {
    setSnap((prev) => {
      const targetProc = prev.procs.find((p) => p.pid === prev.activePid) ?? prev.procs[0];
      const closedFds = targetProc.fds.filter((f) => f.cloexec);
      const survivedFds = targetProc.fds.filter((f) => !f.cloexec);

      const decCounts = new Map<number, number>();
      for (const f of closedFds) {
        decCounts.set(f.ofdId, (decCounts.get(f.ofdId) ?? 0) + 1);
      }

      const mutatedOfdIds: number[] = [];
      let anyFreed = false;
      const ofds = prev.ofds.map((o) => {
        const dec = decCounts.get(o.id) ?? 0;
        if (dec > 0 && !o.freed) {
          mutatedOfdIds.push(o.id);
          const nextRef = Math.max(0, o.refcnt - dec);
          const freed = nextRef === 0;
          if (freed) anyFreed = true;
          return { ...o, refcnt: nextRef, freed };
        }
        return o;
      });

      const procs = prev.procs.map((p) =>
        p.pid === targetProc.pid
          ? { ...p, image: '/bin/worker', fds: survivedFds }
          : p
      );

      const closedSummary =
        closedFds.length > 0
          ? `auto-closed CLOEXEC fd(s) [${closedFds.map((f) => f.fd).join(', ')}]`
          : 'had no CLOEXEC FDs to close';
      const leakSummary =
        survivedFds.length > 0
          ? `LEAKED inherit fd(s) [${survivedFds.map((f) => f.fd).join(', ')}] into /bin/worker!`
          : 'leaked 0 FDs into /bin/worker!';

      return {
        ...prev,
        procs,
        ofds,
        selectedFd: survivedFds[0]?.fd ?? 3,
        lastEvent: `${targetProc.name} (PID ${targetProc.pid}) called execve("/bin/worker") → replaced program image (same PID), ${closedSummary}, and ${leakSummary}`,
        eventTone: survivedFds.length > 0 ? 'warn' : 'ok',
        mutatedOfdIds,
        mutatedFdKeys: survivedFds.map((f) => `${targetProc.pid}:${f.fd}`),
        mutatedInode: anyFreed,
        revision: prev.revision + 1,
      };
    });
  };

  const runGuidedDup2 = () => {
    setSnap((prev) => ({
      procs: [
        {
          pid: 1000,
          name: 'Parent',
          image: 'server',
          fds: [
            { fd: 3, ofdId: 1, cloexec: false },
            { fd: 4, ofdId: 1, cloexec: false },
          ],
        },
      ],
      ofds: [
        {
          id: 1,
          offset: 100,
          flags: 'O_RDWR',
          refcnt: 2,
          inodeId: 48291,
          tone: 'accent',
        },
      ],
      nextOfdId: 2,
      activePid: 1000,
      selectedFd: 4,
      lastEvent:
        'Guided #1 (dup2 shared offset): Ran dup2(3, 4) then read(fd=4, 100). Both fd 3 and fd 4 point to OFD #1 (f_count=2), so f_pos jumped to 100 for BOTH — click read(fd=3, 100) to watch it continue at byte 100!',
      eventTone: 'ok',
      mutatedOfdIds: [1],
      mutatedFdKeys: ['1000:3', '1000:4'],
      mutatedInode: false,
      revision: prev.revision + 1,
    }));
  };

  const runGuidedFork = () => {
    setSnap((prev) => ({
      procs: [
        {
          pid: 1000,
          name: 'Parent',
          image: 'server',
          fds: [{ fd: 3, ofdId: 1, cloexec: false }],
        },
        {
          pid: 1001,
          name: 'Child',
          image: 'server',
          fds: [],
        },
      ],
      ofds: [
        {
          id: 1,
          offset: 100,
          flags: 'O_RDWR',
          refcnt: 1,
          inodeId: 48291,
          tone: 'accent',
        },
      ],
      nextOfdId: 2,
      activePid: 1000,
      selectedFd: 3,
      lastEvent:
        'Guided #2 (fork refcount): Forked Child (f_count→2), Child read(fd=3, 100) moving shared f_pos→100, then Child called close(3). OFD #1 dropped to f_count=1 and stayed alive at f_pos=100 for Parent!',
      eventTone: 'ok',
      mutatedOfdIds: [1],
      mutatedFdKeys: ['1000:3'],
      mutatedInode: false,
      revision: prev.revision + 1,
    }));
  };

  const runGuidedExecveLeak = () => {
    setSnap((prev) => ({
      procs: [
        {
          pid: 1000,
          name: 'Parent',
          image: 'server',
          fds: [
            { fd: 3, ofdId: 1, cloexec: false },
            { fd: 4, ofdId: 2, cloexec: true },
          ],
        },
        {
          pid: 1001,
          name: 'Child',
          image: '/bin/worker',
          fds: [{ fd: 3, ofdId: 1, cloexec: false }],
        },
      ],
      ofds: [
        {
          id: 1,
          offset: 0,
          flags: 'O_RDWR',
          refcnt: 2,
          inodeId: 48291,
          tone: 'accent',
        },
        {
          id: 2,
          offset: 0,
          flags: 'O_RDWR',
          refcnt: 1,
          inodeId: 48291,
          tone: 'purple',
        },
      ],
      nextOfdId: 3,
      activePid: 1001,
      selectedFd: 3,
      lastEvent:
        'Guided #3 (execve leak): Parent opened fd=4 with O_CLOEXEC, forked Child, and Child ran execve("/bin/worker"). Child’s fd=4 (CLOEXEC) closed cleanly (OFD #2 f_count 2→1), while fd=3 (inherit) LEAKED into /bin/worker!',
      eventTone: 'warn',
      mutatedOfdIds: [2],
      mutatedFdKeys: ['1001:3'],
      mutatedInode: false,
      revision: prev.revision + 1,
    }));
  };

  return (
    <CustomLab
      title="3-Level Kernel Descriptor Model: fork() vs. dup2() vs. open()"
      badge="Interactive Kernel Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => setSnap(createInitialState())}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {/* Controls Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button type="button" className="step-btn" onClick={handleOpen}>
              <FilePlus2 size={13} /> open()
            </button>
            <button
              type="button"
              className="step-btn primary"
              onClick={handleRead}
              disabled={!activeFdEntry}
            >
              <BookOpen size={13} /> read(fd={activeFdEntry?.fd ?? '?'}, 100)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={handleDup2}
              disabled={!activeFd3}
            >
              <Copy size={13} /> dup2(3, 4)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={handleFork}
              disabled={hasChild}
            >
              <GitFork size={13} /> fork()
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={handleExecve}
            >
              <Play size={13} /> execve()
            </button>
            <button
              type="button"
              className="step-btn danger-active"
              onClick={() => handleCloseFd(activeProc.pid, 3)}
              disabled={!activeFd3}
            >
              <XCircle size={13} /> close(3)
            </button>
          </div>

          <div className="step-pills">
            {snap.procs.map((p) => (
              <button
                key={p.pid}
                type="button"
                className={`step-pill ${snap.activePid === p.pid ? 'active' : ''}`}
                onClick={() =>
                  setSnap((prev) => ({
                    ...prev,
                    activePid: p.pid,
                    selectedFd: p.fds[0]?.fd ?? 3,
                  }))
                }
              >
                Act as {p.name} (PID {p.pid})
              </button>
            ))}
          </div>
        </div>

        {/* Guided Experiments Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 650 }}>
            <Sparkles size={12} /> Guided:
          </span>
          <button type="button" className="step-pill" onClick={runGuidedDup2}>
            Try: dup2 shared offset
          </button>
          <button type="button" className="step-pill" onClick={runGuidedFork}>
            Try: fork refcount
          </button>
          <button type="button" className="step-pill" onClick={runGuidedExecveLeak}>
            Try: execve leak
          </button>
        </div>

        {/* Narration Banner */}
        <div
          className={`lab-banner ${
            snap.eventTone === 'ok'
              ? 'lab-banner--ok'
              : snap.eventTone === 'warn'
              ? 'lab-banner--warn'
              : snap.eventTone === 'danger'
              ? 'lab-banner--danger'
              : ''
          }`}
          style={{ fontSize: '0.8rem', lineHeight: 1.45 }}
        >
          <span>{snap.lastEvent}</span>
        </div>

        {/* 3-Level Kernel Data Structures */}
        <div className="lab-grid-3">
          {/* Level 1: Per-Process FD Tables */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              1. Per-Process FD Table (files_struct)
            </div>
            {snap.procs.map((proc) => {
              const isAct = proc.pid === activeProc.pid;
              return (
                <div
                  key={proc.pid}
                  style={{
                    border: `1px solid ${isAct ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.5rem 0.6rem',
                    background: isAct ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      marginBottom: '0.35rem',
                    }}
                  >
                    <span>
                      {proc.name} <span className="mono" style={{ opacity: 0.75 }}>PID {proc.pid} · {proc.image}</span>
                    </span>
                    {isAct && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.68rem',
                          color: 'var(--accent)',
                          background: 'var(--accent-soft)',
                          padding: '0.08rem 0.35rem',
                          borderRadius: 4,
                        }}
                      >
                        ACTIVE
                      </span>
                    )}
                  </div>

                  {proc.fds.length === 0 ? (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-faint)', fontStyle: 'italic' }}>
                      No open file descriptors (0..2 std omitted)
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      {proc.fds.map((entry) => {
                        const ofd = snap.ofds.find((o) => o.id === entry.ofdId);
                        const colors = TONE_VARS[ofd?.tone ?? 'accent'];
                        const selected = isAct && activeFdEntry?.fd === entry.fd;
                        return (
                          <div
                            key={entry.fd}
                            data-fd={`${proc.pid}:${entry.fd}`}
                            onClick={() =>
                              setSnap((prev) => ({
                                ...prev,
                                activePid: proc.pid,
                                selectedFd: entry.fd,
                              }))
                            }
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.35rem',
                              padding: '0.28rem 0.45rem',
                              borderRadius: 5,
                              border: `1px solid ${selected ? colors.fg : 'var(--border)'}`,
                              cursor: 'pointer',
                              fontSize: '0.76rem',
                            }}
                          >
                            <span className="mono" style={{ fontWeight: 700 }}>
                              fd {entry.fd}
                            </span>
                            <span
                              className="mono"
                              style={{
                                fontSize: '0.68rem',
                                color: 'var(--text-faint)',
                              }}
                              title="FD_CLOEXEC flag lives on the per-process FD slot, NOT on the Open File Description"
                            >
                              {entry.cloexec ? 'CLOEXEC' : 'inherit'}
                            </span>
                            <span
                              className="mono"
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                color: colors.fg,
                                background: colors.bg,
                                border: `1px solid ${colors.bd}`,
                                padding: '0.05rem 0.35rem',
                                borderRadius: 4,
                              }}
                            >
                              → OFD #{entry.ofdId}
                            </span>
                            <button
                              type="button"
                              aria-label={`Close ${proc.name} fd ${entry.fd}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCloseFd(proc.pid, entry.fd);
                              }}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: 'var(--text-faint)',
                                cursor: 'pointer',
                                fontSize: '0.75rem',
                                padding: '0 0.15rem',
                              }}
                              title={`close(${entry.fd})`}
                            >
                              ×
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {!hasChild && (
              <div
                style={{
                  border: '1px dashed var(--border-strong)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem',
                  fontSize: '0.74rem',
                  color: 'var(--text-faint)',
                  textAlign: 'center',
                }}
              >
                Click <strong>fork()</strong> to clone Parent’s FD table into Child (PID 1001)
              </div>
            )}
          </div>

          {/* Level 2: Kernel Open File Descriptions */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              2. Open File Description (struct file)
            </div>
            {snap.ofds.map((ofd) => {
              const colors = TONE_VARS[ofd.tone];
              return (
                <div
                  key={ofd.id}
                  data-ofd={ofd.id}
                  style={{
                    border: `1.5px solid ${ofd.freed ? 'var(--border)' : colors.bd}`,
                    borderLeft: `4px solid ${ofd.freed ? 'var(--text-faint)' : colors.fg}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.5rem 0.65rem',
                    background: ofd.freed ? 'var(--bg-subtle)' : colors.bg,
                    opacity: ofd.freed ? 0.55 : 1,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.3rem',
                    }}
                  >
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.8rem', color: ofd.freed ? 'var(--text-faint)' : colors.fg }}>
                      OFD #{ofd.id} {ofd.freed ? '(FREED)' : ''}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '0.06rem 0.38rem',
                        borderRadius: 99,
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-strong)',
                        color: ofd.refcnt > 1 ? colors.fg : 'var(--text)',
                      }}
                    >
                      f_count = {ofd.refcnt}
                    </span>
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.75rem', gap: '0.2rem' }}>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>f_pos (offset)</span>
                      <strong className="mono" style={{ color: 'var(--text)' }}>
                        {ofd.offset} B
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>f_flags</span>
                      <span className="mono">{ofd.flags}</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--text-muted)' }}>f_inode</span>
                      <span className="mono">→ Inode #{ofd.inodeId}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Level 3: VFS Inode */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              3. Kernel Inode Table (struct inode)
            </div>
            <div
              data-inode="48291"
              style={{
                border: '1.5px solid var(--ok-border)',
                borderTop: '3px solid var(--ok)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.6rem 0.7rem',
                background: 'var(--bg-subtle)',
              }}
            >
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)', marginBottom: '0.35rem' }}>
                Inode #48291 — data.log
              </div>
              <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.25rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>i_size</span>
                  <span className="mono">{FILE_SIZE} bytes</span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>i_mode</span>
                  <span className="mono">-rw-r--r-- (0644)</span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Live OFDs pointing here</span>
                  <strong className="mono">{liveOfds.length}</strong>
                </div>
              </div>
            </div>

            {/* File offset ruler comparing OFD cursors */}
            <div style={{ marginTop: '0.2rem' }}>
              <div style={{ fontSize: '0.73rem', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Live Cursor Positions in data.log (0 – {FILE_SIZE} B)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {liveOfds.length === 0 ? (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-faint)', fontStyle: 'italic' }}>
                    All Open File Descriptions reclaimed.
                  </div>
                ) : (
                  liveOfds.map((ofd) => {
                    const colors = TONE_VARS[ofd.tone];
                    const pct = Math.min(100, (ofd.offset / FILE_SIZE) * 100);
                    return (
                      <div key={ofd.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                          <span className="mono" style={{ color: colors.fg, fontWeight: 700 }}>
                            OFD #{ofd.id} ({ofd.refcnt} FD{ofd.refcnt === 1 ? '' : 's'})
                          </span>
                          <span className="mono">{ofd.offset} B</span>
                        </div>
                        <div
                          style={{
                            height: 10,
                            borderRadius: 4,
                            background: 'var(--bg-subtle)',
                            border: '1px solid var(--border)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${Math.max(pct, 3)}%`,
                              height: '100%',
                              background: colors.fg,
                              transition: 'width 0.25s ease',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
