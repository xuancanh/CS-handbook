import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Play, RotateCcw, Square } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(Flip, useGSAP);

type AccessMode = 'user-read' | 'user-write' | 'user-exec' | 'kernel-read' | 'kernel-write';

interface FaultFlags {
  leafNotPresent: boolean;
  pdNotPresent: boolean;
  readOnly: boolean;
  supervisorOnly: boolean;
  noExecute: boolean;
  hugePage2M: boolean;
}

const PRESET_ADDRS = [
  { label: 'Heap buffer', hex: '0x00005555557a4320' },
  { label: 'User stack', hex: '0x00007fffffffe188' },
  { label: 'Shared lib (.text)', hex: '0x00007f4a21c03840' },
];

const TABLE_BASES = {
  cr3: 0x00000001_2040_0000n,
  pdpt: 0x00000001_2041_0000n,
  pd: 0x00000001_2042_0000n,
  pt: 0x00000001_2043_0000n,
  frame4k: 0x00000002_8a10_7000n,
  frame2m: 0x00000002_8a20_0000n,
};

function fmtHex(val: bigint, digits = 12): string {
  return '0x' + val.toString(16).padStart(digits, '0');
}

function fmtBin(val: number, width: number): string {
  return val.toString(2).padStart(width, '0');
}

interface WalkLevelResult {
  level: 'PML4' | 'PDPT' | 'PD' | 'PT';
  index: number;
  tableBase: bigint;
  entryPhysAddr: bigint;
  nextBase: bigint;
  bits: { P: 0 | 1; RW: 0 | 1; US: 0 | 1; PS: 0 | 1; NX: 0 | 1 };
  status: 'pass' | 'leaf' | 'fault';
  faultReason?: string;
  pfErrorCode?: number;
}

export function PageTableWalkerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [hexInput, setHexInput] = useState(PRESET_ADDRS[0].hex);
  const [access, setAccess] = useState<AccessMode>('user-write');
  const [flags, setFlags] = useState<FaultFlags>({
    leafNotPresent: false,
    pdNotPresent: false,
    readOnly: false,
    supervisorOnly: false,
    noExecute: false,
    hugePage2M: false,
  });
  const [walkStep, setWalkStep] = useState(5);
  const [autoWalking, setAutoWalking] = useState(false);

  const labRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const parsedVa = useMemo(() => {
    const cleaned = hexInput.trim().replace(/^0x/i, '');
    if (!/^[0-9a-fA-F]{1,16}$/.test(cleaned)) return 0x00005555557a4320n;
    return BigInt('0x' + cleaned) & 0xffffffffffffffffn;
  }, [hexInput]);

  const slices = useMemo(() => {
    const signExt = Number((parsedVa >> 48n) & 0xffffn);
    const bit47 = Number((parsedVa >> 47n) & 1n);
    const isCanonical = bit47 === 0 ? signExt === 0x0000 : signExt === 0xffff;
    const pml4 = Number((parsedVa >> 39n) & 0x1ffn);
    const pdpt = Number((parsedVa >> 30n) & 0x1ffn);
    const pd = Number((parsedVa >> 21n) & 0x1ffn);
    const pt = Number((parsedVa >> 12n) & 0x1ffn);
    const off12 = Number(parsedVa & 0xfffn);
    const off21 = Number(parsedVa & 0x1fffffn);
    return { signExt, isCanonical, pml4, pdpt, pd, pt, off12, off21 };
  }, [parsedVa]);

  const walk = useMemo(() => {
    const isUser = access.startsWith('user');
    const isWrite = access.endsWith('write');
    const isExec = access === 'user-exec';

    const makePfErr = (present: boolean) => {
      let code = 0;
      if (present) code |= 1 << 0;
      if (isWrite) code |= 1 << 1;
      if (isUser) code |= 1 << 2;
      if (isExec) code |= 1 << 4;
      return code;
    };

    const levels: WalkLevelResult[] = [];
    let faultLevelIdx: number | null = null;
    let finalPhysAddr: bigint | null = null;

    const checkBits = (
      bits: { P: 0 | 1; RW: 0 | 1; US: 0 | 1; PS: 0 | 1; NX: 0 | 1 },
      isLeaf: boolean
    ): { ok: boolean; reason?: string; pfErr?: number } => {
      if (bits.P === 0) {
        return {
          ok: false,
          reason: 'Present bit P=0 (page or page-table not mapped in RAM).',
          pfErr: makePfErr(false),
        };
      }
      if (isUser && bits.US === 0) {
        return {
          ok: false,
          reason: 'Supervisor-only entry (U/S=0) accessed from User Mode (Ring 3).',
          pfErr: makePfErr(true),
        };
      }
      if (isWrite && bits.RW === 0 && isUser) {
        return {
          ok: false,
          reason: 'Write attempted to Read-Only entry (R/W=0).',
          pfErr: makePfErr(true),
        };
      }
      if (isWrite && bits.RW === 0 && !isUser) {
        return {
          ok: false,
          reason: 'Kernel write to R/W=0 page blocked because CR0.WP=1 (Write Protect enabled).',
          pfErr: makePfErr(true),
        };
      }
      if (isExec && bits.NX === 1) {
        return {
          ok: false,
          reason: 'Instruction fetch blocked by No-Execute bit (NX=1 / EFER.NXE=1).',
          pfErr: makePfErr(true),
        };
      }
      return { ok: true, reason: isLeaf ? 'Leaf mapping valid' : undefined };
    };

    const pml4Bits = { P: 1 as const, RW: 1 as const, US: 1 as const, PS: 0 as const, NX: 0 as const };
    levels.push({
      level: 'PML4',
      index: slices.pml4,
      tableBase: TABLE_BASES.cr3,
      entryPhysAddr: TABLE_BASES.cr3 + BigInt(slices.pml4 * 8),
      nextBase: TABLE_BASES.pdpt,
      bits: pml4Bits,
      status: 'pass',
    });

    const pdptBits = { P: 1 as const, RW: 1 as const, US: 1 as const, PS: 0 as const, NX: 0 as const };
    levels.push({
      level: 'PDPT',
      index: slices.pdpt,
      tableBase: TABLE_BASES.pdpt,
      entryPhysAddr: TABLE_BASES.pdpt + BigInt(slices.pdpt * 8),
      nextBase: TABLE_BASES.pd,
      bits: pdptBits,
      status: 'pass',
    });

    const pdIsLeaf = flags.hugePage2M;
    const pdBits = {
      P: (flags.pdNotPresent || (pdIsLeaf && flags.leafNotPresent) ? 0 : 1) as 0 | 1,
      RW: (pdIsLeaf && flags.readOnly ? 0 : 1) as 0 | 1,
      US: (pdIsLeaf && flags.supervisorOnly ? 0 : 1) as 0 | 1,
      PS: (pdIsLeaf ? 1 : 0) as 0 | 1,
      NX: (pdIsLeaf && flags.noExecute ? 1 : 0) as 0 | 1,
    };
    const pdCheck = checkBits(pdBits, pdIsLeaf);
    levels.push({
      level: 'PD',
      index: slices.pd,
      tableBase: TABLE_BASES.pd,
      entryPhysAddr: TABLE_BASES.pd + BigInt(slices.pd * 8),
      nextBase: pdIsLeaf ? TABLE_BASES.frame2m : TABLE_BASES.pt,
      bits: pdBits,
      status: !pdCheck.ok ? 'fault' : pdIsLeaf ? 'leaf' : 'pass',
      faultReason: pdCheck.reason,
      pfErrorCode: pdCheck.pfErr,
    });

    if (!pdCheck.ok) {
      faultLevelIdx = 2;
    } else if (pdIsLeaf) {
      finalPhysAddr = TABLE_BASES.frame2m + BigInt(slices.off21);
    } else {
      const ptBits = {
        P: (flags.leafNotPresent ? 0 : 1) as 0 | 1,
        RW: (flags.readOnly ? 0 : 1) as 0 | 1,
        US: (flags.supervisorOnly ? 0 : 1) as 0 | 1,
        PS: 0 as const,
        NX: (flags.noExecute ? 1 : 0) as 0 | 1,
      };
      const ptCheck = checkBits(ptBits, true);
      levels.push({
        level: 'PT',
        index: slices.pt,
        tableBase: TABLE_BASES.pt,
        entryPhysAddr: TABLE_BASES.pt + BigInt(slices.pt * 8),
        nextBase: TABLE_BASES.frame4k,
        bits: ptBits,
        status: ptCheck.ok ? 'leaf' : 'fault',
        faultReason: ptCheck.reason,
        pfErrorCode: ptCheck.pfErr,
      });
      if (!ptCheck.ok) {
        faultLevelIdx = 3;
      } else {
        finalPhysAddr = TABLE_BASES.frame4k + BigInt(slices.off12);
      }
    }

    return {
      levels,
      faultLevelIdx,
      faultLevel: faultLevelIdx !== null ? levels[faultLevelIdx] : null,
      finalPhysAddr,
      maxStep: levels.length + 1,
    };
  }, [access, flags, slices]);

  const effectiveStep = Math.min(walkStep, walk.maxStep);

  // Auto-Walk interval timer
  useEffect(() => {
    if (!autoWalking) return;
    if (effectiveStep >= walk.maxStep) {
      setAutoWalking(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setWalkStep((s) => Math.min(walk.maxStep, s + 1));
    }, 620);
    return () => window.clearTimeout(timer);
  }, [autoWalking, effectiveStep, walk.maxStep]);

  // GSAP Flip layout morph when toggling 4 KiB <-> 2 MiB Huge Page (or PD fault collapsing PT)
  useLayoutEffect(() => {
    if (!flipStateRef.current || reducedMotion) {
      flipStateRef.current = null;
      return;
    }
    Flip.from(flipStateRef.current, {
      duration: 0.42,
      ease: 'power2.inOut',
      nested: true,
      prune: true,
    });
    flipStateRef.current = null;
  }, [flags.hugePage2M, flags.pdNotPresent, reducedMotion]);

  // GSAP signaling pulse on active walk level & fault shake on #PF
  useGSAP(
    () => {
      if (reducedMotion || !labRef.current) return;
      const activeCard = labRef.current.querySelector('.ptw-card-active');
      if (activeCard) {
        gsap.fromTo(
          activeCard,
          { scale: 0.975, y: 4 },
          { scale: 1, y: 0, duration: 0.28, ease: 'back.out(1.6)' }
        );
      }
      if (effectiveStep >= walk.maxStep && bannerRef.current) {
        if (walk.faultLevel || !slices.isCanonical) {
          gsap.fromTo(
            bannerRef.current,
            { x: -6 },
            { x: 0, duration: 0.34, ease: 'elastic.out(1.2, 0.35)' }
          );
        } else {
          gsap.fromTo(
            bannerRef.current,
            { opacity: 0.5, y: 6 },
            { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' }
          );
        }
      }
    },
    { scope: labRef, dependencies: [effectiveStep, walk.faultLevel?.level, walk.faultLevel?.pfErrorCode, slices.isCanonical] }
  );

  const captureFlip = () => {
    if (!reducedMotion && labRef.current) {
      flipStateRef.current = Flip.getState(labRef.current.querySelectorAll('.ptw-flip'));
    }
  };

  const toggleFlag = (key: keyof FaultFlags) => {
    if (key === 'hugePage2M' || key === 'pdNotPresent') {
      captureFlip();
    }
    setAutoWalking(false);
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
    setWalkStep(5);
  };

  const startAutoWalk = () => {
    if (autoWalking) {
      setAutoWalking(false);
    } else {
      setWalkStep(0);
      setAutoWalking(true);
    }
  };

  const resetAll = () => {
    captureFlip();
    setAutoWalking(false);
    setHexInput(PRESET_ADDRS[0].hex);
    setAccess('user-write');
    setFlags({
      leafNotPresent: false,
      pdNotPresent: false,
      readOnly: false,
      supervisorOnly: false,
      noExecute: false,
      hugePage2M: false,
    });
    setWalkStep(5);
  };

  const activeSliceIndex =
    effectiveStep >= 1 && effectiveStep <= walk.levels.length ? effectiveStep - 1 : -1;

  return (
    <div ref={labRef}>
      <CustomLab
        title="4-Level x86-64 Page-Table Walker"
        badge="MMU Lab"
        actions={
          <>
            <button
              type="button"
              className={`step-btn ${autoWalking ? 'danger-active' : 'active'}`}
              onClick={startAutoWalk}
              title="Animate hardware walk from CR3 to Physical Address"
            >
              {autoWalking ? <Square size={12} /> : <Play size={12} />}
              <span>{autoWalking ? 'Stop' : 'Auto Walk'}</span>
            </button>
            <button
              type="button"
              className="step-btn"
              disabled={effectiveStep === 0}
              onClick={() => {
                setAutoWalking(false);
                setWalkStep(Math.max(0, effectiveStep - 1));
              }}
            >
              <ChevronLeft size={14} /> Back
            </button>
            <span className="slide-counter">
              {effectiveStep} / {walk.maxStep}
            </span>
            <button
              type="button"
              className="step-btn primary"
              disabled={effectiveStep >= walk.maxStep}
              onClick={() => {
                setAutoWalking(false);
                setWalkStep(Math.min(walk.maxStep, effectiveStep + 1));
              }}
            >
              Step <ChevronRight size={14} />
            </button>
            <button type="button" className="step-btn" onClick={resetAll} title="Reset defaults">
              <RotateCcw size={13} />
            </button>
          </>
        }
      >
        {/* Controls Row 1: Virtual Address + Access Mode */}
        <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              1. Virtual Address (64-bit Canonical)
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="text"
                value={hexInput}
                onChange={(e) => setHexInput(e.target.value)}
                aria-label="Virtual address in hex"
                className="mono"
                style={{
                  flex: '1 1 165px',
                  padding: '0.26rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.8rem',
                }}
              />
              {PRESET_ADDRS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className={`step-btn ${hexInput.toLowerCase() === p.hex.toLowerCase() ? 'active' : ''}`}
                  style={{ padding: '0.22rem 0.48rem', fontSize: '0.73rem' }}
                  onClick={() => setHexInput(p.hex)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {!slices.isCanonical && (
              <div style={{ marginTop: '0.3rem', fontSize: '0.74rem', color: 'var(--danger)' }}>
                Non-canonical address! Bits [63:48] do not sign-extend bit 47 → CPU raises #GP before page walk.
              </div>
            )}
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              2. CPU Memory Access Type
            </div>
            <div className="step-pills" style={{ gap: '0.3rem' }}>
              {(
                [
                  ['user-read', 'User Read'],
                  ['user-write', 'User Write'],
                  ['user-exec', 'User Exec (IF)'],
                  ['kernel-read', 'Kernel Read'],
                  ['kernel-write', 'Kernel Write (WP=1)'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${access === id ? 'active' : ''}`}
                  style={{ padding: '0.2rem 0.5rem', fontSize: '0.73rem' }}
                  onClick={() => setAccess(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Controls Row 2: Bit-flip / Fault Injection Toggles */}
        <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
            <span className="panel-box-title" style={{ margin: 0, marginRight: '0.35rem' }}>
              3. Fault / Huge-Page Toggles:
            </span>
            <button
              type="button"
              className={`step-btn ${flags.leafNotPresent ? 'danger-active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('leafNotPresent')}
            >
              Leaf P = {flags.leafNotPresent ? '0 (Unmapped)' : '1'}
            </button>
            <button
              type="button"
              className={`step-btn ${flags.pdNotPresent ? 'danger-active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('pdNotPresent')}
            >
              PD P = {flags.pdNotPresent ? '0 (Missing Dir)' : '1'}
            </button>
            <button
              type="button"
              className={`step-btn ${flags.readOnly ? 'danger-active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('readOnly')}
            >
              Leaf R/W = {flags.readOnly ? '0 (RO / COW)' : '1'}
            </button>
            <button
              type="button"
              className={`step-btn ${flags.supervisorOnly ? 'danger-active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('supervisorOnly')}
            >
              Leaf U/S = {flags.supervisorOnly ? '0 (Kernel)' : '1'}
            </button>
            <button
              type="button"
              className={`step-btn ${flags.noExecute ? 'danger-active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('noExecute')}
            >
              Leaf NX = {flags.noExecute ? '1 (No-Exec)' : '0'}
            </button>
            <button
              type="button"
              className={`step-btn ${flags.hugePage2M ? 'active' : ''}`}
              style={{ padding: '0.22rem 0.5rem', fontSize: '0.74rem' }}
              onClick={() => toggleFlag('hugePage2M')}
            >
              PD PS = {flags.hugePage2M ? '1 (2 MiB Huge!)' : '0 (4 KiB)'}
            </button>
          </div>
        </div>

        {/* Visual Bit-Slice Strip (GSAP Flip Morphs 4 KiB <-> 2 MiB Offset) */}
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
            64-BIT VIRTUAL ADDRESS BIT SLICING ({fmtHex(parsedVa, 16)})
          </div>
          <div className="bitfield-bar">
            <div className="bitfield-seg ptw-flip" data-flip-id="slice-sign" style={{ flex: 1.1, opacity: 0.7 }}>
              <span className="bitfield-bits">[63:48]</span>
              <span className="bitfield-name">Sign Ext</span>
              <span className="bitfield-val">0x{slices.signExt.toString(16).padStart(4, '0')}</span>
            </div>
            <div
              className={`bitfield-seg bitfield-seg--accent ptw-flip ${activeSliceIndex === 0 ? 'selected' : ''}`}
              data-flip-id="slice-pml4"
              style={{ flex: 1 }}
              onClick={() => setWalkStep(1)}
            >
              <span className="bitfield-bits">[47:39] · 9b</span>
              <span className="bitfield-name">PML4 idx</span>
              <span className="bitfield-val">
                {slices.pml4} ({fmtBin(slices.pml4, 9)})
              </span>
            </div>
            <div
              className={`bitfield-seg bitfield-seg--teal ptw-flip ${activeSliceIndex === 1 ? 'selected' : ''}`}
              data-flip-id="slice-pdpt"
              style={{ flex: 1 }}
              onClick={() => setWalkStep(2)}
            >
              <span className="bitfield-bits">[38:30] · 9b</span>
              <span className="bitfield-name">PDPT idx</span>
              <span className="bitfield-val">
                {slices.pdpt} ({fmtBin(slices.pdpt, 9)})
              </span>
            </div>
            <div
              className={`bitfield-seg bitfield-seg--purple ptw-flip ${activeSliceIndex === 2 ? 'selected' : ''}`}
              data-flip-id="slice-pd"
              style={{ flex: 1 }}
              onClick={() => setWalkStep(3)}
            >
              <span className="bitfield-bits">[29:21] · 9b</span>
              <span className="bitfield-name">PD idx</span>
              <span className="bitfield-val">
                {slices.pd} ({fmtBin(slices.pd, 9)})
              </span>
            </div>
            {flags.hugePage2M ? (
              <div
                className={`bitfield-seg bitfield-seg--ok ptw-flip ${effectiveStep >= walk.maxStep ? 'selected' : ''}`}
                data-flip-id="slice-offset"
                style={{ flex: 2.2 }}
                onClick={() => setWalkStep(walk.maxStep)}
              >
                <span className="bitfield-bits">[20:0] · 21 bits (2 MiB Huge Offset)</span>
                <span className="bitfield-name">2 MiB Page Offset (PT skipped!)</span>
                <span className="bitfield-val">0x{slices.off21.toString(16).padStart(6, '0')}</span>
              </div>
            ) : (
              <>
                <div
                  className={`bitfield-seg bitfield-seg--warn ptw-flip ${activeSliceIndex === 3 ? 'selected' : ''}`}
                  data-flip-id="slice-pt"
                  style={{ flex: 1 }}
                  onClick={() => setWalkStep(4)}
                >
                  <span className="bitfield-bits">[20:12] · 9b</span>
                  <span className="bitfield-name">PT idx</span>
                  <span className="bitfield-val">
                    {slices.pt} ({fmtBin(slices.pt, 9)})
                  </span>
                </div>
                <div
                  className={`bitfield-seg bitfield-seg--ok ptw-flip ${effectiveStep >= walk.maxStep ? 'selected' : ''}`}
                  data-flip-id="slice-offset"
                  style={{ flex: 1.2 }}
                  onClick={() => setWalkStep(walk.maxStep)}
                >
                  <span className="bitfield-bits">[11:0] · 12b</span>
                  <span className="bitfield-name">Offset</span>
                  <span className="bitfield-val">0x{slices.off12.toString(16).padStart(3, '0')}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 4-Level Walk Cards (GSAP Flip Morphs 4 <-> 3 Cards) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${walk.levels.length}, minmax(170px, 1fr))`,
            gap: '0.65rem',
          }}
        >
          {walk.levels.map((lvl, idx) => {
            const stepNum = idx + 1;
            const reached = effectiveStep >= stepNum;
            const isCurrent = effectiveStep === stepNum;
            const isFault = lvl.status === 'fault' && reached;
            const isLeafOk = lvl.status === 'leaf' && reached;

            return (
              <div
                key={lvl.level}
                data-flip-id={`card-${lvl.level}`}
                className={`panel-box ptw-flip ${isCurrent ? 'ptw-card-active' : ''}`}
                onClick={() => setWalkStep(stepNum)}
                style={{
                  cursor: 'pointer',
                  padding: '0.7rem 0.75rem',
                  opacity: reached ? 1 : 0.36,
                  borderWidth: isCurrent || isFault ? 2 : 1,
                  borderColor: isFault
                    ? 'var(--danger)'
                    : isLeafOk
                    ? 'var(--ok)'
                    : isCurrent
                    ? 'var(--accent)'
                    : 'var(--border)',
                  background: isFault ? 'var(--danger-soft)' : 'var(--bg-elevated)',
                  transition: 'opacity 0.2s, border-color 0.2s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.32rem' }}>
                  <strong className="mono" style={{ fontSize: '0.84rem' }}>
                    L{stepNum}: {lvl.level}
                  </strong>
                  <span
                    className="status-pill"
                    style={{
                      color: isFault ? 'var(--danger)' : isLeafOk ? 'var(--ok)' : 'var(--accent)',
                      borderColor: isFault ? 'var(--danger-border)' : isLeafOk ? 'var(--ok-border)' : 'var(--accent-border)',
                    }}
                  >
                    {isFault ? '#PF FAULT' : lvl.status === 'leaf' ? 'LEAF' : 'NEXT TBL'}
                  </span>
                </div>

                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.16rem' }}>
                  <div>
                    Base: {idx === 0 ? 'CR3=' : ''}
                    {fmtHex(lvl.tableBase, 10)}
                  </div>
                  <div>
                    Entry[{lvl.index}] @ {fmtHex(lvl.entryPhysAddr, 10)}
                  </div>
                  <div style={{ marginTop: '0.22rem', display: 'flex', flexWrap: 'wrap', gap: '0.22rem' }}>
                    {(
                      [
                        ['P', lvl.bits.P, lvl.bits.P === 0],
                        ['R/W', lvl.bits.RW, lvl.bits.RW === 0 && access.endsWith('write')],
                        ['U/S', lvl.bits.US, lvl.bits.US === 0 && access.startsWith('user')],
                        ['PS', lvl.bits.PS, false],
                        ['NX', lvl.bits.NX, lvl.bits.NX === 1 && access === 'user-exec'],
                      ] as const
                    ).map(([name, val, bad]) => (
                      <span
                        key={name}
                        style={{
                          padding: '0.05rem 0.28rem',
                          borderRadius: 3,
                          fontSize: '0.68rem',
                          fontWeight: 650,
                          background: bad
                            ? 'var(--danger)'
                            : name === 'PS' && val === 1
                            ? 'var(--accent)'
                            : 'var(--bg-subtle)',
                          color: bad || (name === 'PS' && val === 1) ? '#fff' : 'var(--text)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {name}={val}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: '0.22rem', color: 'var(--text-muted)' }}>
                    → {lvl.status === 'leaf' ? 'Frame' : 'Next'}: {fmtHex(lvl.nextBase, 10)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Translation Output or #PF Hardware Error Code */}
        {effectiveStep >= walk.maxStep && (
          <div ref={bannerRef}>
            {!slices.isCanonical ? (
              <div className="lab-banner lab-banner--danger">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <AlertTriangle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  <div>
                    <strong>#GP (General Protection Fault) — Non-Canonical Address</strong>
                    <div style={{ fontSize: '0.84rem' }}>
                      Hardware rejects {fmtHex(parsedVa, 16)} before starting the page walk because bits [63:48] do not equal sign-extension of bit 47.
                    </div>
                  </div>
                </div>
              </div>
            ) : walk.faultLevel ? (
              <div className="lab-banner lab-banner--danger">
                <div style={{ flex: '1 1 360px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', fontWeight: 700, fontSize: '0.88rem' }}>
                    <AlertTriangle size={16} />
                    <span>
                      Walk Aborted at {walk.faultLevel.level} → Hardware Raises #PF (Vector 14)
                    </span>
                  </div>
                  <div style={{ fontSize: '0.83rem', marginTop: '0.2rem' }}>
                    {walk.faultLevel.faultReason}
                  </div>
                </div>
                <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.16rem' }}>
                  <div>
                    <strong>CR2:</strong> {fmtHex(parsedVa, 16)}
                  </div>
                  <div>
                    <strong>#PF Error Code:</strong> 0x
                    {(walk.faultLevel.pfErrorCode ?? 0).toString(16).padStart(2, '0')} (0b
                    {fmtBin(walk.faultLevel.pfErrorCode ?? 0, 5)})
                  </div>
                  <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                    [I/D={(walk.faultLevel.pfErrorCode! >> 4) & 1} RSVD=0 U/S=
                    {(walk.faultLevel.pfErrorCode! >> 2) & 1} W/R=
                    {(walk.faultLevel.pfErrorCode! >> 1) & 1} P={walk.faultLevel.pfErrorCode! & 1}]
                  </div>
                </div>
              </div>
            ) : (
              <div className="lab-banner lab-banner--ok">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                  <div>
                    <strong style={{ color: 'var(--ok)', fontSize: '0.88rem' }}>
                      Translation Succeeded ({flags.hugePage2M ? '2 MiB Huge Page · 3 Memory Reads' : '4 KiB Page · 4 Memory Reads'} on TLB Miss)
                    </strong>
                    <div className="mono" style={{ fontSize: '0.82rem', marginTop: '0.15rem' }}>
                      PA = {fmtHex(flags.hugePage2M ? TABLE_BASES.frame2m : TABLE_BASES.frame4k, 10)} +{' '}
                      0x{(flags.hugePage2M ? slices.off21 : slices.off12).toString(16)} ={' '}
                      <strong>{fmtHex(walk.finalPhysAddr ?? 0n, 12)}</strong>
                    </div>
                  </div>
                </div>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  Cached in TLB for future 0-walk hits
                </div>
              </div>
            )}
          </div>
        )}
      </CustomLab>
    </div>
  );
}
