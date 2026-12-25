import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  Cpu,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'heartbleed' | 'stack-rop';
type StackAttackMode = 'shellcode' | 'rop' | 'leak-rop';

interface Mitigations {
  nx: boolean;
  canary: boolean;
  cetPac: boolean;
  mte: boolean;
  cheri: boolean;
}

interface HeapChunk {
  idx: number;
  addr: string;
  offsetRange: string;
  label: string;
  preview: string;
  mteTag: string;
  sensitive: boolean;
}

interface StackSlot {
  idx: number;
  addr: string;
  offset: string;
  label: string;
  normalVal: string;
  mteTag: string;
  role: 'buf' | 'canary' | 'rbp' | 'rip' | 'rop';
}

interface ExploitResult {
  blocked: boolean;
  trapName: string;
  trapMechanism: string;
  stopIndex: number; // chunk or slot index where hardware/check stops (-1 if full sweep)
  bytesTouched: string;
  summary: string;
  bypassNotes: string[];
}

const HEAP_CHUNKS: HeapChunk[] = [
  {
    idx: 0,
    addr: '0x55a0_1000',
    offsetRange: '+0..+15 B',
    label: 'TLS Heartbeat Buf (1 B valid)',
    preview: '41 [pad × 15 B]',
    mteTag: '0x3',
    sensitive: false,
  },
  {
    idx: 1,
    addr: '0x55a0_1010',
    offsetRange: '+16..+31 B',
    label: 'HTTP Session Cookie',
    preview: 'SID=9f4a_admin77',
    mteTag: '0x7',
    sensitive: true,
  },
  {
    idx: 2,
    addr: '0x55a0_1020',
    offsetRange: '+32..+47 B',
    label: 'User Login Password',
    preview: 'pw=Tr0ub4dor&3!',
    mteTag: '0xB',
    sensitive: true,
  },
  {
    idx: 3,
    addr: '0x55a0_1030',
    offsetRange: '+48..+63 B',
    label: 'TLS Session Key (AES-256)',
    preview: 'k=e81c92a47f01..',
    mteTag: '0x2',
    sensitive: true,
  },
  {
    idx: 4,
    addr: '0x55a0_1040',
    offsetRange: '+64..+79 B',
    label: 'RSA Private Prime p',
    preview: 'p=0xd9e14f7a81c2',
    mteTag: '0x9',
    sensitive: true,
  },
  {
    idx: 5,
    addr: '0x55a0_1050',
    offsetRange: '+80..+65534 B',
    label: 'RSA Private Prime q',
    preview: 'q=0x82b319c455f0',
    mteTag: '0xE',
    sensitive: true,
  },
];

const STACK_SLOTS: StackSlot[] = [
  {
    idx: 0,
    addr: '0x7fff_e000',
    offset: '+0..+7 B',
    label: 'char buf[0..7]',
    normalVal: '0x0000000000000000',
    mteTag: '0x4',
    role: 'buf',
  },
  {
    idx: 1,
    addr: '0x7fff_e008',
    offset: '+8..+15 B',
    label: 'char buf[8..15]',
    normalVal: '0x0000000000000000',
    mteTag: '0x4',
    role: 'buf',
  },
  {
    idx: 2,
    addr: '0x7fff_e010',
    offset: '+16..+23 B',
    label: 'Stack Canary (%fs:0x28)',
    normalVal: '0x00a7f319c4e28b00',
    mteTag: '0xA',
    role: 'canary',
  },
  {
    idx: 3,
    addr: '0x7fff_e018',
    offset: '+24..+31 B',
    label: 'Saved %rbp (Frame Ptr)',
    normalVal: '0x00007fffe0800000',
    mteTag: '0xA',
    role: 'rbp',
  },
  {
    idx: 4,
    addr: '0x7fff_e020',
    offset: '+32..+39 B',
    label: 'Saved %rip (Return Addr)',
    normalVal: '0x00000000004012a4',
    mteTag: '0xA',
    role: 'rip',
  },
  {
    idx: 5,
    addr: '0x7fff_e028',
    offset: '+40..+47 B',
    label: 'Caller Arg / ROP Slot',
    normalVal: '0x0000000000000000',
    mteTag: '0xA',
    role: 'rop',
  },
];

function evaluateExploit(
  scenario: ScenarioId,
  stackMode: StackAttackMode,
  mit: Mitigations
): ExploitResult {
  if (scenario === 'heartbleed') {
    if (mit.cheri) {
      return {
        blocked: true,
        trapName: 'CHERI Bounds Fault (SIGPROT)',
        trapMechanism: '129-bit Capability [base=0x55a0_1000, len=1 B] via cheri_bounds_set',
        stopIndex: 0,
        bytesTouched: '1 B valid · trapped on byte +1 (0 B leaked)',
        summary:
          'When OpenSSL narrows the payload slice capability to its true 1-byte length (cheri_bounds_set), hardware checks addr < cap.limit on every load: byte +1 at 0x55a0_1001 traps deterministically with 0% false negatives.',
        bypassNotes: [],
      };
    }
    if (mit.mte) {
      return {
        blocked: true,
        trapName: 'MTE Tag Check Fault (SEGV_MTESERR)',
        trapMechanism: 'Pointer tag 0x3 ≠ adjacent allocation tag 0x7 at 0x55a0_1010',
        stopIndex: 1,
        bytesTouched: '16 B chunk 0 scanned · trapped at adjacent allocation (0 secrets leaked)',
        summary:
          'ARMv8.5 MTE traps when memcpy crosses into an independently tagged adjacent heap allocation (Session Cookie). Each distinct adjacent allocation has 93.75% (15/16) catch odds; crossing dozens of separate heap chunks across 64 KiB gives ~100% detection (granules within one chunk share a single tag).',
        bypassNotes: [
          '15 unused/padding bytes inside the same 16 B granule share tag 0x3 (sub-granule blind spot).',
        ],
      };
    }

    const bypassed: string[] = [];
    if (mit.nx) bypassed.push('NX/DEP idle (no code executed)');
    if (mit.canary) bypassed.push('Stack Canary idle (heap read, not stack write)');
    if (mit.cetPac) bypassed.push('CET/PAC idle (no return address modified)');

    return {
      blocked: false,
      trapName: 'NO HARDWARE TRAP — SILENT 64 KiB HEAP LEAK',
      trapMechanism: 'All adjacent heap chunks sit on valid R/W MMU pages',
      stopIndex: HEAP_CHUNKS.length - 1,
      bytesTouched: '65,535 B copied (65,534 B out-of-bounds secrets)',
      summary:
        'OpenSSL memcpy(bp, pl, 65535) returns Session Cookies, Passwords, AES keys, and RSA private primes p & q with ZERO crash and ZERO log entry.',
      bypassNotes: bypassed,
    };
  }

  // Scenario 2: Stack Buffer Overflow → Shellcode or ROP
  if (mit.cheri) {
    return {
      blocked: true,
      trapName: 'CHERI Bounds Fault (SIGPROT)',
      trapMechanism: '129-bit Capability [base=0x7fff_e000, len=16 B]',
      stopIndex: 2,
      bytesTouched: '16 B written to buf · trapped on byte +16',
      summary:
        'Hardware bounds-check on the buf capability halts strcpy at byte +16 (0x7fff_e010) before Canary, Saved %rbp, or Saved %rip can be touched.',
      bypassNotes: [],
    };
  }

  if (mit.mte) {
    return {
      blocked: true,
      trapName: 'MTE Tag Check Fault (SEGV_MTESERR)',
      trapMechanism: 'buf pointer tag 0x4 ≠ frame metadata tag 0xA at 0x7fff_e010',
      stopIndex: 2,
      bytesTouched: '16 B written to buf · trapped at +16 B boundary',
      summary:
        'Stack MTE assigns distinct 4-bit tags to buf[16] (0x4) and saved frame metadata (0xA). The 17th byte store raises a synchronous Tag Check Fault before Saved %rip is corrupted.',
      bypassNotes: [],
    };
  }

  if (mit.canary && stackMode !== 'leak-rop') {
    return {
      blocked: true,
      trapName: 'SIGABRT — __stack_chk_fail()',
      trapMechanism: 'Canary 0x4141414141414141 ≠ %fs:0x28 (0x00a7f319c4e28b00)',
      stopIndex: 2,
      bytesTouched: '40 B written · caught in epilogue before ret',
      summary:
        'The linear overflow clobbered the 8-byte Stack Canary between buf[16] and Saved %rbp. The epilogue comparison detects the mismatch and aborts before ret executes.',
      bypassNotes: [],
    };
  }

  if (mit.cetPac) {
    return {
      blocked: true,
      trapName: '#CP Control Protection Fault (CET SHSTK / ARM PAC)',
      trapMechanism:
        'Shadow Stack 0x004012a4 ≠ tampered stack %rip (or PAC AUTIASP mismatch)',
      stopIndex: 4,
      bytesTouched: '48 B written · killed in silicon at RET instruction',
      summary:
        stackMode === 'leak-rop'
          ? 'Even after an info-leak bypassed the Stack Canary, Intel CET Shadow Stack (or ARM PAC) detects the tampered Saved %rip in hardware on RET and raises #CP!'
          : 'Intel CET compares the popped stack %rip against the write-protected hardware Shadow Stack (and ARM PAC verifies the cryptographic signature). ROP and shellcode both die at RET.',
      bypassNotes:
        stackMode === 'leak-rop' && mit.canary
          ? ['Stack Canary bypassed via prior info-leak']
          : [],
    };
  }

  if (stackMode === 'shellcode' && mit.nx) {
    return {
      blocked: true,
      trapName: '#PF Page Fault (NX / W^X Violation)',
      trapMechanism: 'PTE Bit 63 (NX=1) on stack page 0x7fff_e000 forbids instruction fetch',
      stopIndex: 4,
      bytesTouched: '40 B written · RET jumped to stack → killed on fetch',
      summary:
        'RET popped the attacker stack address into %rip, but the MMU blocked instruction fetch from a writable non-executable stack page. Switch to ROP Chain to bypass NX!',
      bypassNotes: [],
    };
  }

  const bypassed: string[] = [];
  if (mit.nx && stackMode !== 'shellcode') {
    bypassed.push('NX/DEP bypassed (ROP executes existing .text gadgets)');
  }
  if (mit.canary && stackMode === 'leak-rop') {
    bypassed.push('Stack Canary bypassed (rewrote exact leaked canary value)');
  }

  return {
    blocked: false,
    trapName:
      stackMode === 'shellcode'
        ? 'EXPLOIT SUCCEEDED — STACK SHELLCODE EXECUTED'
        : 'EXPLOIT SUCCEEDED — ROP CHAIN → system("/bin/sh")',
    trapMechanism:
      stackMode === 'shellcode'
        ? 'RET jumped to 0x7fff_e000 on executable stack'
        : 'RET → pop rdi; ret (libc .text) → rdi="/bin/sh" → system()',
    stopIndex: STACK_SLOTS.length - 1,
    bytesTouched:
      stackMode === 'shellcode'
        ? '40 B written · %rip = 0x7fff_e000 (shellcode)'
        : '48 B written · %rip = &[pop rdi; ret] → system("/bin/sh")',
    summary:
      stackMode === 'shellcode'
        ? 'With NX disabled, RET transfers control straight into injected machine code sitting inside buf[16].'
        : 'Every ROP gadget lives inside legitimate executable libc .text pages (NX=0), achieving full arbitrary code execution with zero injected code!',
    bypassNotes: bypassed,
  };
}

const MITIGATION_META: {
  key: keyof Mitigations;
  label: string;
  shortDesc: string;
}[] = [
  { key: 'nx', label: 'NX / DEP (W^X)', shortDesc: 'Blocks stack exec' },
  { key: 'canary', label: 'Stack Canary', shortDesc: 'Catches linear smash' },
  { key: 'cetPac', label: 'Intel CET / ARM PAC', shortDesc: 'Shadow Stack / Sig' },
  { key: 'mte', label: 'ARM MTE (4-bit Tag)', shortDesc: '16 B granule tags' },
  { key: 'cheri', label: 'CHERI 129-bit Cap', shortDesc: 'Exact [base, limit]' },
];

export function HeartbleedMemorySafetyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<ScenarioId>('heartbleed');
  const [stackMode, setStackMode] = useState<StackAttackMode>('rop');
  const [mitigations, setMitigations] = useState<Mitigations>({
    nx: true,
    canary: false,
    cetPac: false,
    mte: false,
    cheri: false,
  });
  const [runNonce, setRunNonce] = useState(0);
  const [hasExecuted, setHasExecuted] = useState(true);

  const scopeRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const result = evaluateExploit(scenario, stackMode, mitigations);

  const toggleMitigation = (key: keyof Mitigations) => {
    setMitigations((prev) => ({ ...prev, [key]: !prev[key] }));
    setHasExecuted(true);
    setRunNonce((n) => n + 1);
  };

  const triggerRun = () => {
    setHasExecuted(true);
    setRunNonce((n) => n + 1);
  };

  const resetDefaults = () => {
    setMitigations({
      nx: true,
      canary: false,
      cetPac: false,
      mte: false,
      cheri: false,
    });
    setHasExecuted(true);
    setRunNonce((n) => n + 1);
  };

  useGSAP(
    () => {
      if (reducedMotion || !hasExecuted) return;
      const cells = scopeRef.current?.querySelectorAll('[data-anim-cell="active"]');
      if (cells && cells.length > 0) {
        gsap.fromTo(
          cells,
          { opacity: 0.35, x: -6 },
          {
            opacity: 1,
            x: 0,
            duration: 0.24,
            stagger: 0.055,
            ease: 'power2.out',
            overwrite: 'auto',
          }
        );
      }
      const trapNode = scopeRef.current?.querySelector('[data-anim-trap="true"]');
      if (trapNode) {
        gsap.fromTo(
          trapNode,
          { x: -5 },
          {
            x: 0,
            duration: 0.32,
            ease: 'elastic.out(1.2, 0.35)',
            overwrite: 'auto',
          }
        );
      }
      if (bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { opacity: 0.65, y: 4 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    },
    { scope: scopeRef, dependencies: [scenario, stackMode, mitigations, runNonce, reducedMotion] }
  );

  const getStackCorruptedValue = (slot: StackSlot): string => {
    if (slot.role === 'buf') {
      return stackMode === 'shellcode' ? '4831c05048bf2f62' : '4141414141414141';
    }
    if (slot.role === 'canary') {
      return stackMode === 'leak-rop'
        ? '0x00a7f319c4e28b00 (LEAKED)'
        : '0x4141414141414141 (SMASHED)';
    }
    if (slot.role === 'rbp') return '0x4141414141414141';
    if (slot.role === 'rip') {
      return stackMode === 'shellcode'
        ? '0x00007fffe000 (STACK)'
        : '0x7f1a_0420 (pop rdi; ret)';
    }
    return stackMode === 'shellcode'
      ? '0x0000000000000000'
      : '&"/bin/sh" → system()';
  };

  return (
    <div ref={scopeRef}>
      <CustomLab
        title="Interactive Memory-Safety & Hardware-Mitigation Simulator"
        badge="Dual-Scenario Hardware Lab"
        actions={
          <>
            <button type="button" className="step-btn primary" onClick={triggerRun}>
              <Play size={13} /> Replay Exploit
            </button>
            <button type="button" className="step-btn" onClick={resetDefaults}>
              <RotateCcw size={13} /> Reset
            </button>
          </>
        }
      >
        {/* Top Controls: Scenario + Attack Payload */}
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
            <button
              type="button"
              className={`step-btn ${scenario === 'heartbleed' ? 'danger-active' : ''}`}
              onClick={() => {
                setScenario('heartbleed');
                setRunNonce((n) => n + 1);
              }}
            >
              1. Heartbleed (Heap Over-Read)
            </button>
            <button
              type="button"
              className={`step-btn ${scenario === 'stack-rop' ? 'danger-active' : ''}`}
              onClick={() => {
                setScenario('stack-rop');
                setRunNonce((n) => n + 1);
              }}
            >
              2. Stack Overflow → ROP
            </button>
          </div>

          {scenario === 'stack-rop' ? (
            <div className="prim-controls">
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Payload:
              </span>
              {(
                [
                  ['shellcode', 'Stack Shellcode'],
                  ['rop', 'ROP Gadget Chain'],
                  ['leak-rop', 'Info-Leak Canary + ROP'],
                ] as [StackAttackMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${stackMode === id ? 'active' : ''}`}
                  onClick={() => {
                    setStackMode(id);
                    setRunNonce((n) => n + 1);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : (
            <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--danger)' }}>
              Client sends 1 B (&apos;A&apos;) · claims payload_len = 65535 → memcpy(bp, pl, 65535)
            </div>
          )}
        </div>

        {/* Hardware Mitigation Toggles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: '0.45rem',
          }}
        >
          {MITIGATION_META.map((m) => {
            const active = mitigations[m.key];
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => toggleMitigation(m.key)}
                style={{
                  textAlign: 'left',
                  padding: '0.42rem 0.55rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1.5px solid ${active ? 'var(--ok)' : 'var(--border)'}`,
                  background: active ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--ok)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: reducedMotion ? 'none' : 'all 0.14s',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.25rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <span>{m.label}</span>
                  <span className="mono" style={{ fontSize: '0.68rem' }}>
                    {active ? 'ON' : 'OFF'}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: '0.68rem',
                    color: active ? 'var(--text-secondary)' : 'var(--text-muted)',
                    marginTop: '0.12rem',
                  }}
                >
                  {m.shortDesc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split: Live Memory Grid + Hardware Execution Inspector */}
        <div className="lab-grid-2" style={{ gap: '0.75rem', alignItems: 'stretch' }}>
          {/* Left: Memory Grid */}
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.45rem',
              }}
            >
              <div className="panel-box-title" style={{ margin: 0 }}>
                {scenario === 'heartbleed'
                  ? 'OpenSSL Heap Memory (Adjacent 16 B Granules)'
                  : 'x86-64 Stack Frame (Low → High Addresses)'}
              </div>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {mitigations.cheri
                  ? 'CHERI 129b Cap'
                  : mitigations.mte
                  ? 'MTE 4b Tags'
                  : 'Raw 64b Ptr'}
              </span>
            </div>

            {scenario === 'heartbleed' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                {HEAP_CHUNKS.map((chunk) => {
                  const isTrapHere = result.blocked && result.stopIndex === chunk.idx;
                  const isLeaked =
                    !result.blocked
                      ? chunk.idx > 0
                      : false;
                  const isReadNormal = chunk.idx === 0;
                  const isBeyondTrap = result.blocked && chunk.idx > result.stopIndex;

                  let bg = 'var(--bg-subtle)';
                  let border = 'var(--border)';
                  let statusText = 'UNTOUCHED';
                  let statusColor = 'var(--text-faint)';

                  if (isTrapHere) {
                    bg = 'var(--ok-soft)';
                    border = 'var(--ok)';
                    statusText = mitigations.cheri ? 'TRAP @ +1 B' : 'MTE TRAP @ +16 B';
                    statusColor = 'var(--ok)';
                  } else if (isLeaked) {
                    bg = 'var(--danger-soft)';
                    border = 'var(--danger-border)';
                    statusText = 'LEAKED OOB';
                    statusColor = 'var(--danger)';
                  } else if (isReadNormal) {
                    bg = 'var(--accent-soft)';
                    border = 'var(--accent-border)';
                    statusText = '1 B VALID';
                    statusColor = 'var(--accent)';
                  } else if (isBeyondTrap) {
                    statusText = 'PROTECTED';
                    statusColor = 'var(--ok)';
                  }

                  return (
                    <div
                      key={chunk.addr}
                      data-anim-cell={!isBeyondTrap ? 'active' : 'idle'}
                      data-anim-trap={isTrapHere ? 'true' : undefined}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '88px 1fr auto',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.34rem 0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        background: bg,
                        border: `1.5px solid ${border}`,
                        fontSize: '0.75rem',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <div>{chunk.addr}</div>
                        <div style={{ fontSize: '0.65rem', opacity: 0.8 }}>{chunk.offsetRange}</div>
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 650,
                            color: 'var(--text)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span>{chunk.label}</span>
                          {mitigations.mte && (
                            <span
                              className="mono"
                              style={{
                                fontSize: '0.66rem',
                                padding: '0.02rem 0.28rem',
                                borderRadius: 3,
                                background:
                                  chunk.idx === 0 ? 'var(--accent-soft)' : 'var(--purple-soft)',
                                color: chunk.idx === 0 ? 'var(--accent)' : 'var(--purple)',
                                border: '1px solid var(--border)',
                              }}
                            >
                              tag:{chunk.mteTag}
                            </span>
                          )}
                        </div>
                        <div
                          className="mono"
                          style={{
                            fontSize: '0.7rem',
                            color: isLeaked ? 'var(--danger)' : 'var(--text-muted)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {chunk.preview}
                        </div>
                      </div>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.67rem',
                          fontWeight: 700,
                          color: statusColor,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {statusText}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                {STACK_SLOTS.map((slot) => {
                  const isTrapHere = result.blocked && result.stopIndex === slot.idx;
                  const haltedAtWrite =
                    result.blocked && (mitigations.cheri || mitigations.mte);
                  const isWritten = haltedAtWrite ? slot.idx < 2 : true;
                  const isSmashed =
                    isWritten &&
                    slot.role !== 'buf' &&
                    !(slot.role === 'rop' && stackMode === 'shellcode');

                  let bg = 'var(--bg-subtle)';
                  let border = 'var(--border)';
                  let statusText = 'INTACT';
                  let statusColor = 'var(--ok)';

                  if (isTrapHere) {
                    bg = 'var(--ok-soft)';
                    border = 'var(--ok)';
                    statusText = mitigations.cheri
                      ? 'CHERI TRAP'
                      : mitigations.mte
                      ? 'MTE TRAP'
                      : mitigations.canary && stackMode !== 'leak-rop'
                      ? 'CANARY ABORT'
                      : mitigations.cetPac
                      ? '#CP SHADOW TRAP'
                      : '#PF NX TRAP';
                    statusColor = 'var(--ok)';
                  } else if (isSmashed) {
                    bg =
                      slot.role === 'canary' && stackMode === 'leak-rop'
                        ? 'var(--warn-soft)'
                        : 'var(--danger-soft)';
                    border =
                      slot.role === 'canary' && stackMode === 'leak-rop'
                        ? 'var(--warn-border)'
                        : 'var(--danger-border)';
                    statusText =
                      slot.role === 'canary' && stackMode === 'leak-rop'
                        ? 'REWRITTEN (LEAKED)'
                        : slot.role === 'rip'
                        ? 'HIJACKED %rip'
                        : 'OVERWRITTEN';
                    statusColor =
                      slot.role === 'canary' && stackMode === 'leak-rop'
                        ? 'var(--warn)'
                        : 'var(--danger)';
                  } else if (slot.role === 'buf') {
                    bg = 'var(--accent-soft)';
                    border = 'var(--accent-border)';
                    statusText = 'FILLED (16 B)';
                    statusColor = 'var(--accent)';
                  }

                  return (
                    <div
                      key={slot.addr}
                      data-anim-cell={isWritten || isTrapHere ? 'active' : 'idle'}
                      data-anim-trap={isTrapHere ? 'true' : undefined}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '88px 1fr auto',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.34rem 0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        background: bg,
                        border: `1.5px solid ${border}`,
                        fontSize: '0.75rem',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <div>{slot.addr}</div>
                        <div style={{ fontSize: '0.65rem', opacity: 0.8 }}>{slot.offset}</div>
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 650,
                            color: 'var(--text)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span>{slot.label}</span>
                          {mitigations.mte && (
                            <span
                              className="mono"
                              style={{
                                fontSize: '0.66rem',
                                padding: '0.02rem 0.28rem',
                                borderRadius: 3,
                                background:
                                  slot.role === 'buf'
                                    ? 'var(--accent-soft)'
                                    : 'var(--purple-soft)',
                                color:
                                  slot.role === 'buf' ? 'var(--accent)' : 'var(--purple)',
                                border: '1px solid var(--border)',
                              }}
                            >
                              tag:{slot.mteTag}
                            </span>
                          )}
                        </div>
                        <div
                          className="mono"
                          style={{
                            fontSize: '0.7rem',
                            color: isSmashed ? 'var(--danger)' : 'var(--text-muted)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {isWritten ? getStackCorruptedValue(slot) : slot.normalVal}
                        </div>
                      </div>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 700,
                          color: statusColor,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {statusText}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Hardware Architecture & Pointer Metadata Inspector */}
          <div
            className="panel-box"
            style={{
              padding: '0.7rem 0.85rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '0.55rem',
            }}
          >
            <div>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Cpu size={13} />
                <span>Hardware Enforcement State</span>
              </div>

              <div className="kv-list" style={{ gap: '0.4rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Active Pointer</span>
                  <span className="mono" style={{ fontWeight: 650, color: 'var(--accent)' }}>
                    {mitigations.cheri
                      ? scenario === 'heartbleed'
                        ? 'Cap{0x55a0_1000, [0,+1 B], tag=1}'
                        : 'Cap{0x7fff_e000, [0,+16 B], tag=1}'
                      : mitigations.mte
                      ? scenario === 'heartbleed'
                        ? '0x03_0000_55a0_1000 (tag=0x3)'
                        : '0x04_0000_7fff_e000 (tag=0x4)'
                      : scenario === 'heartbleed'
                      ? '0x0000_55a0_1000 (untyped 64b)'
                      : '0x0000_7fff_e000 (untyped 64b)'}
                  </span>
                </div>

                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Bytes Accessed</span>
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                    {result.bytesTouched}
                  </span>
                </div>

                {scenario === 'stack-rop' && (
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Shadow Stack / PAC</span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 650,
                        color: mitigations.cetPac ? 'var(--ok)' : 'var(--text-muted)',
                      }}
                    >
                      {mitigations.cetPac
                        ? 'SHSTK top = 0x004012a4 (read-only HW)'
                        : 'Disabled (CPU blindly trusts stack %rip)'}
                    </span>
                  </div>
                )}

                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>MMU Page Perms</span>
                  <span className="mono" style={{ fontSize: '0.76rem' }}>
                    {scenario === 'heartbleed'
                      ? 'Heap PTE: R=1, W=1, NX=1 (4 KiB page)'
                      : `Stack PTE: R=1, W=1, NX=${mitigations.nx ? '1 (W^X)' : '0 (RWX!)'}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Hardware Verdict Box */}
            <div
              ref={bannerRef}
              className={`lab-banner ${
                result.blocked ? 'lab-banner--ok' : 'lab-banner--danger'
              }`}
              style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.35rem', padding: '0.65rem 0.75rem' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  color: result.blocked ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {result.blocked ? <ShieldCheck size={16} /> : <ShieldAlert size={16} />}
                <span>{result.trapName}</span>
              </div>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text)' }}>
                {result.trapMechanism}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {result.summary}
              </div>
              {result.bypassNotes.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.3rem',
                    marginTop: '0.15rem',
                  }}
                >
                  {result.bypassNotes.map((note) => (
                    <span
                      key={note}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.7rem',
                        padding: '0.12rem 0.42rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--warn-soft)',
                        border: '1px solid var(--warn-border)',
                        color: 'var(--warn)',
                        fontWeight: 600,
                      }}
                    >
                      <AlertTriangle size={11} /> {note}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Guided Insight */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.4rem',
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                background: 'var(--bg-subtle)',
                padding: '0.45rem 0.6rem',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border)',
              }}
            >
              <Zap size={13} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Try this:</strong> In <em>Heartbleed</em>, turn ON NX + Canary + CET — notice
                all 3 fail because no code or return address was touched; only{' '}
                <strong>ARM MTE</strong> or <strong>CHERI</strong> stops it! Then switch to{' '}
                <em>Info-Leak Canary + ROP</em> to watch <strong>CET/PAC</strong> defeat ROP even
                after Canary &amp; NX are bypassed.
              </span>
            </div>
          </div>
        </div>
      </CustomLab>
    </div>
  );
}
