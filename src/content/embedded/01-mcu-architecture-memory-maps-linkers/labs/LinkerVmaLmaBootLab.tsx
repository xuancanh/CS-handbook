import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';
import { CustomLab } from '@/primitives';

type BootStepId =
  | 'por'
  | 'vectors'
  | 'copy_data'
  | 'zero_bss'
  | 'mpu'
  | 'main';

type StackLayout = 'classic' | 'fliplink';

interface BootStageMeta {
  id: BootStepId;
  shortLabel: string;
  title: string;
  pc: string;
  detail: string;
}

const BOOT_STAGES: BootStageMeta[] = [
  {
    id: 'por',
    shortLabel: '1. Power-On Reset',
    title: 'Power-On Reset (POR)',
    pc: '0x0000_0000 (hw fetch)',
    detail:
      'Power rails stabilize. Flash retains non-volatile bytes at 0x0800_0000 (aliased to 0x0000_0000). SRAM wakes up filled with unpredictable random bits — zero firmware has executed yet.',
  },
  {
    id: 'vectors',
    shortLabel: '2. Fetch Vector Table',
    title: 'Hardware Loads MSP & Reset_Handler',
    pc: '0x0800_0141 (Thumb)',
    detail:
      'Before running a single instruction, Cortex-M hardware reads word 0 (initial MSP) and word 1 (Reset_Handler address, LSB=1 for Thumb state) from Flash 0x0800_0000.',
  },
  {
    id: 'copy_data',
    shortLabel: '3. Copy .data (LMA->VMA)',
    title: 'crt0 Copies Initialized Globals (.data)',
    pc: '0x0800_0158 (loop)',
    detail:
      'Reset_Handler loops from _sidata (LMA in Flash 0x0800_0400) to _sdata.._edata (VMA in SRAM), seeding mutable globals like g_baud = 115200 and g_mode = 0x0000_0003.',
  },
  {
    id: 'zero_bss',
    shortLabel: '4. Zero .bss',
    title: 'crt0 Zero-Initializes .bss',
    pc: '0x0800_0172 (loop)',
    detail:
      'Reset_Handler writes 0x0000_0000 across _sbss.._ebss in SRAM. Uninitialized static/global buffers occupy 0 bytes of Flash image, only SRAM addresses.',
  },
  {
    id: 'mpu',
    shortLabel: '5. Configure MPU/MSPLIM',
    title: 'Arm Stack Guard (MPU + MSPLIM)',
    pc: '0x0800_0190 (SCS)',
    detail:
      'Startup writes ARMv8-M MSPLIM and configures an MPU no-access guard region (PMSAv8 RBAR/RLAR, 32-byte granularity) at the stack boundary before application code runs.',
  },
  {
    id: 'main',
    shortLabel: '6. Enter main()',
    title: 'Branch to Application main()',
    pc: '0x0800_0201 (main)',
    detail:
      'C/Rust runtime invariants are checked. Application executes with valid stack pointer, initialized .data, zeroed .bss, and optional hardware stack-limit protection.',
  },
];

interface MemCell {
  addr: string;
  symbol: string;
  hex: string;
  note: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent' | 'muted' | 'purple';
}

const FLASH_TOTAL_KB = 256;
const SRAM_TOTAL_KB = 64;

const FLASH_VECTOR_BYTES = 256; // 0x100
const FLASH_TEXT_BYTES = 768; // 0x300 (tiny demo binary scaled clearly)
const FLASH_DATA_LMA_BYTES = 16; // 4 words shown

const SRAM_DATA_BYTES = 16;
const SRAM_GUARD_BYTES = 32; // PMSAv8 minimum region size

function pctBar(used: number, total: number): number {
  return Math.max(4, Math.min(100, (used / total) * 100));
}

export function LinkerVmaLmaBootLab() {
  const { reducedMotion } = useSlidePlayback();
  const [stepIdx, setStepIdx] = useState(0);
  const [skipDataCopy, setSkipDataCopy] = useState(false);
  const [skipBssZero, setSkipBssZero] = useState(false);
  const [layout, setLayout] = useState<StackLayout>('classic');
  const [mpuEnabled, setMpuEnabled] = useState(true);
  const [stackOverflow, setStackOverflow] = useState(false);

  const stage = BOOT_STAGES[stepIdx];
  const transitionStyle = reducedMotion
    ? 'none'
    : 'all 0.22s cubic-bezier(0.22, 1, 0.36, 1)';

  // Compute simulated register and memory cell values from current state.
  const sim = useMemo(() => {
    const isPastVectors = stepIdx >= 1;
    const isPastData = stepIdx >= 2;
    const isPastBss = stepIdx >= 3;
    const isPastMpu = stepIdx >= 4;
    const isMain = stepIdx >= 5;

    const classic = layout === 'classic';
    const initialMsp = classic ? '0x2001_0000' : '0x2000_2000';
    const mspLimitVal = classic
      ? '0x2000_E000'
      : '0x2000_0020';

    const sramDataBase = classic ? 0x20000000 : 0x20002000;
    const sramBssBase = sramDataBase + SRAM_DATA_BYTES;
    const fmt = (n: number) =>
      `0x${n.toString(16).toUpperCase().padStart(8, '0').replace(/(.{4})(.{4})/, '$1_$2')}`;

    const guardActive = isPastMpu && mpuEnabled;
    const faultedOverflow = stackOverflow && isMain && guardActive;
    const silentCorruptOverflow = stackOverflow && isMain && !guardActive && classic;
    const busFaultBottomOverflow = stackOverflow && isMain && !guardActive && !classic;

    const mspDisplay = !isPastVectors
      ? '0xDEAD_BEEF'
      : stackOverflow && isMain
      ? classic
        ? guardActive
          ? '0x2000_DFFC'
          : '0x2000_0014'
        : guardActive
        ? '0x2000_001C'
        : '0x1FFF_FFFC'
      : classic
      ? isMain
        ? '0x2000_FF80'
        : '0x2001_0000'
      : isMain
      ? '0x2000_1F80'
      : '0x2000_2000';

    const dataCopied = isPastData && !skipDataCopy;
    const bssZeroed = isPastBss && !skipBssZero;

    const dataCells: MemCell[] = [
      {
        addr: fmt(sramDataBase + 0),
        symbol: 'g_baud',
        hex: silentCorruptOverflow
          ? '0x0800_021D'
          : dataCopied
          ? '0x0001_C200'
          : '0xA73C_19F4',
        note: silentCorruptOverflow
          ? 'Overwritten by stack frame LR!'
          : dataCopied
          ? '115200 (copied from LMA)'
          : isPastData
          ? 'Stale SRAM junk (copy skipped!)'
          : 'Random power-on SRAM',
        tone: silentCorruptOverflow
          ? 'danger'
          : dataCopied
          ? 'ok'
          : isPastData
          ? 'danger'
          : 'muted',
      },
      {
        addr: fmt(sramDataBase + 4),
        symbol: 'g_mode',
        hex: dataCopied ? '0x0000_0003' : '0x5E21_00C9',
        note: dataCopied
          ? 'MODE_RUN (3)'
          : isPastData
          ? 'Wrong mode (copy skipped!)'
          : 'Random power-on SRAM',
        tone: dataCopied ? 'ok' : isPastData ? 'danger' : 'muted',
      },
      {
        addr: fmt(sramDataBase + 8),
        symbol: 'g_gain_q15',
        hex: dataCopied ? '0x0000_4000' : '0xFE82_3B11',
        note: dataCopied
          ? '0.5 in Q15'
          : isPastData
          ? 'Corrupted PID gain!'
          : 'Random power-on SRAM',
        tone: dataCopied ? 'ok' : isPastData ? 'danger' : 'muted',
      },
      {
        addr: fmt(sramDataBase + 12),
        symbol: 'g_magic',
        hex: dataCopied ? '0xCAFE_BABE' : '0x1104_88AA',
        note: dataCopied
          ? 'Valid sentinel'
          : isPastData
          ? 'Sentinel mismatch!'
          : 'Random power-on SRAM',
        tone: dataCopied ? 'ok' : isPastData ? 'danger' : 'muted',
      },
    ];

    const bssCells: MemCell[] = [
      {
        addr: fmt(sramBssBase + 0),
        symbol: 'g_rx_head',
        hex: silentCorruptOverflow
          ? '0x2000_FFE8'
          : bssZeroed
          ? '0x0000_0000'
          : '0x74F0_912B',
        note: silentCorruptOverflow
          ? 'CLOBBERED by saved R7/FP!'
          : bssZeroed
          ? 'Zeroed (0 bytes in Flash)'
          : isPastBss
          ? 'Stale index > buf len!'
          : 'Random power-on SRAM',
        tone: silentCorruptOverflow
          ? 'danger'
          : bssZeroed
          ? 'ok'
          : isPastBss
          ? 'danger'
          : 'muted',
      },
      {
        addr: fmt(sramBssBase + 4),
        symbol: 'g_err_cnt',
        hex: silentCorruptOverflow
          ? '0xDEAD_0042'
          : bssZeroed
          ? '0x0000_0000'
          : '0x0000_03E7',
        note: silentCorruptOverflow
          ? 'CLOBBERED by stack overflow!'
          : bssZeroed
          ? 'Zeroed cleanly'
          : isPastBss
          ? 'Phantom 999 errors at boot!'
          : 'Random power-on SRAM',
        tone: silentCorruptOverflow
          ? 'danger'
          : bssZeroed
          ? 'ok'
          : isPastBss
          ? 'danger'
          : 'muted',
      },
      {
        addr: fmt(sramBssBase + 8),
        symbol: 'g_dma_busy',
        hex: bssZeroed ? '0x0000_0000' : '0xFFFF_FFFF',
        note: bssZeroed
          ? 'false (ready)'
          : isPastBss
          ? 'True at boot — DMA deadlocks!'
          : 'Random power-on SRAM',
        tone: bssZeroed ? 'ok' : isPastBss ? 'danger' : 'muted',
      },
      {
        addr: fmt(sramBssBase + 12),
        symbol: 'g_auth_ok',
        hex: silentCorruptOverflow
          ? '0x0000_0001'
          : bssZeroed
          ? '0x0000_0000'
          : '0x1C80_0001',
        note: silentCorruptOverflow
          ? 'SILENT FLAG FLIP (stack smash!)'
          : bssZeroed
          ? 'false (safe default)'
          : isPastBss
          ? 'Truthy junk bypasses check!'
          : 'Random power-on SRAM',
        tone: silentCorruptOverflow
          ? 'danger'
          : bssZeroed
          ? 'ok'
          : isPastBss
          ? 'danger'
          : 'muted',
      },
    ];

    let bannerTone: 'ok' | 'warn' | 'danger' | '' = '';
    let bannerHeadline = stage.title;
    let bannerBody = stage.detail;

    if (faultedOverflow) {
      bannerTone = 'warn';
      bannerHeadline = classic
        ? 'Hardware Fault Caught: UsageFault (STKOF) / MemManage!'
        : 'Hardware Fault Caught: MemManage / MSPLIM Guard!';
      bannerBody = classic
        ? `Deep recursion pushed MSP to ${mspDisplay}, crossing MSPLIM (${mspLimitVal}) and entering the 32 B MPU no-access guard. .bss and .data remained completely intact — the fault handler gets a clean crash snapshot.`
        : `flip-link placed the stack at the bottom of SRAM. Overflow hit the guarded boundary at 0x2000_0000 before ever touching .data/.bss (${fmt(sramDataBase)}). Immediate deterministic fault instead of silent corruption!`;
    } else if (silentCorruptOverflow) {
      bannerTone = 'danger';
      bannerHeadline = 'SILENT MEMORY CORRUPTION: Stack Clobbered .bss & .data!';
      bannerBody =
        'Classic stack-at-top layout with NO MPU/MSPLIM guard. Deep recursion grew downward right through .bss and .data — g_auth_ok flipped non-zero and g_rx_head now holds a saved frame pointer. The MCU keeps running corrupted logic with no fault!';
    } else if (busFaultBottomOverflow) {
      bannerTone = 'ok';
      bannerHeadline = 'Unmapped SRAM Boundary Fault (flip-link saved .bss!)';
      bannerBody =
        'Even without an MPU region enabled, flip-link placed the stack at 0x2000_2000 growing toward 0x2000_0000. Pushing to 0x1FFF_FFFC hit unmapped address space and raised an immediate HardFault/BusFault while .data/.bss stayed untouched!';
    } else if (isMain && (skipDataCopy || skipBssZero)) {
      bannerTone = 'danger';
      bannerHeadline = 'Broken C Runtime Invariant in main()!';
      bannerBody = [
        skipDataCopy
          ? '.data copy was skipped: g_baud, g_mode, and g_magic hold random power-on SRAM garbage instead of their Flash LMA values.'
          : '',
        skipBssZero
          ? '.bss zeroing was skipped: g_dma_busy is non-zero (deadlock) and g_auth_ok is truthy before authentication ever ran.'
          : '',
      ]
        .filter(Boolean)
        .join(' ');
    } else if (isMain) {
      bannerTone = 'ok';
      bannerHeadline = 'Clean Boot into main() — All Hardware Invariants Hold';
      bannerBody = `MSP=${mspDisplay}, Flash LMA .data copied to SRAM VMA (${fmt(sramDataBase)}), .bss zeroed (${fmt(sramBssBase)}), ${
        guardActive
          ? `MPU + MSPLIM armed at ${mspLimitVal}.`
          : 'WARNING: MPU/MSPLIM disabled — try triggering Stack Overflow.'
      }`;
    } else if ((isPastData && skipDataCopy) || (isPastBss && skipBssZero)) {
      bannerTone = 'warn';
      bannerHeadline = `Bug Injected at ${stage.title}`;
      bannerBody = `${
        skipDataCopy && isPastData ? '.data copy SKIPPED. ' : ''
      }${skipBssZero && isPastBss ? '.bss zero SKIPPED. ' : ''}${stage.detail}`;
    }

    return {
      initialMsp,
      mspLimitVal,
      mspDisplay,
      guardActive,
      faultedOverflow,
      silentCorruptOverflow,
      busFaultBottomOverflow,
      dataCells,
      bssCells,
      sramDataBaseHex: fmt(sramDataBase),
      sramBssBaseHex: fmt(sramBssBase),
      bannerTone,
      bannerHeadline,
      bannerBody,
      isPastVectors,
      isPastData,
      isPastBss,
      isPastMpu,
      isMain,
    };
  }, [stepIdx, skipDataCopy, skipBssZero, layout, mpuEnabled, stackOverflow, stage]);

  const flashCells: MemCell[] = [
    {
      addr: '0x0800_0000',
      symbol: '[0] _estack',
      hex: sim.initialMsp,
      note: 'Initial MSP loaded by HW',
      tone: stepIdx === 1 ? 'accent' : 'purple',
    },
    {
      addr: '0x0800_0004',
      symbol: '[1] Reset_Handler',
      hex: '0x0800_0141',
      note: 'Entry PC (LSB=1 Thumb)',
      tone: stepIdx === 1 ? 'accent' : 'purple',
    },
    {
      addr: '0x0800_0400',
      symbol: '_sidata: g_baud',
      hex: '0x0001_C200',
      note: 'LMA image (115200)',
      tone: stepIdx === 2 && !skipDataCopy ? 'ok' : 'accent',
    },
    {
      addr: '0x0800_0404',
      symbol: '_sidata: g_mode',
      hex: '0x0000_0003',
      note: 'LMA image (MODE_RUN)',
      tone: stepIdx === 2 && !skipDataCopy ? 'ok' : 'accent',
    },
    {
      addr: '0x0800_0408',
      symbol: '_sidata: g_gain_q15',
      hex: '0x0000_4000',
      note: 'LMA image (0.5 Q15)',
      tone: stepIdx === 2 && !skipDataCopy ? 'ok' : 'accent',
    },
    {
      addr: '0x0800_040C',
      symbol: '_sidata: g_magic',
      hex: '0xCAFE_BABE',
      note: 'LMA sentinel word',
      tone: stepIdx === 2 && !skipDataCopy ? 'ok' : 'accent',
    },
  ];

  const toneStyle = (tone: MemCell['tone']) => {
    switch (tone) {
      case 'ok':
        return { bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)' };
      case 'warn':
        return { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' };
      case 'danger':
        return { bg: 'var(--danger-soft)', bd: 'var(--danger-border)', fg: 'var(--danger)' };
      case 'accent':
        return { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' };
      case 'purple':
        return { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' };
      default:
        return { bg: 'var(--bg-subtle)', bd: 'var(--border)', fg: 'var(--text-muted)' };
    }
  };

  // Production-representative display numbers for utilization bars (KB).
  const flashUsedKb = 48; // .isr_vector + .text + .rodata + .data(LMA)
  const sramUsedKb = layout === 'classic' ? 18 : 26; // .data + .bss + reserved stack
  const flashPct = pctBar(flashUsedKb, FLASH_TOTAL_KB);
  const sramPct = pctBar(sramUsedKb + (stackOverflow && sim.isMain ? 14 : 0), SRAM_TOTAL_KB);

  const resetAll = () => {
    setStepIdx(0);
    setSkipDataCopy(false);
    setSkipBssZero(false);
    setStackOverflow(false);
    setMpuEnabled(true);
    setLayout('classic');
  };

  return (
    <CustomLab
      title="Cortex-M Linker VMA/LMA & Cold-Boot Simulator"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      {/* Step-by-step boot buttons */}
      <div className="step-pills" role="group" aria-label="Boot sequence steps">
        {BOOT_STAGES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`step-pill ${idx === stepIdx ? 'active' : ''}`}
            onClick={() => setStepIdx(idx)}
          >
            {s.shortLabel}
          </button>
        ))}
        <button
          type="button"
          className="step-btn primary"
          disabled={stepIdx === BOOT_STAGES.length - 1}
          onClick={() => setStepIdx((i) => Math.min(BOOT_STAGES.length - 1, i + 1))}
        >
          <Zap size={13} /> Next Boot Step
        </button>
      </div>

      {/* Bug-injection & hardening toggles */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.45rem',
          alignItems: 'center',
          padding: '0.55rem 0.75rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
          background: 'var(--bg-subtle)',
        }}
      >
        <span
          className="mono"
          style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginRight: '0.2rem' }}
        >
          FAULTS &amp; HARDENING:
        </span>
        <button
          type="button"
          className={`step-btn ${skipDataCopy ? 'danger-active' : ''}`}
          onClick={() => setSkipDataCopy((v) => !v)}
        >
          {skipDataCopy ? 'Skip .data copy: ON' : 'Skip .data copy'}
        </button>
        <button
          type="button"
          className={`step-btn ${skipBssZero ? 'danger-active' : ''}`}
          onClick={() => setSkipBssZero((v) => !v)}
        >
          {skipBssZero ? 'Skip .bss zero: ON' : 'Skip .bss zero'}
        </button>
        <button
          type="button"
          className={`step-btn ${layout === 'classic' ? 'active' : ''}`}
          onClick={() => setLayout('classic')}
        >
          Classic stack-at-top
        </button>
        <button
          type="button"
          className={`step-btn ${layout === 'fliplink' ? 'active' : ''}`}
          onClick={() => setLayout('fliplink')}
        >
          flip-link stack-at-bottom
        </button>
        <button
          type="button"
          className={`step-btn ${mpuEnabled ? 'active' : ''}`}
          onClick={() => setMpuEnabled((v) => !v)}
        >
          {mpuEnabled ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
          MPU / MSPLIM: {mpuEnabled ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          className={`step-btn ${stackOverflow ? 'danger-active' : ''}`}
          onClick={() => {
            setStackOverflow((v) => !v);
            if (!stackOverflow && stepIdx < 5) {
              setStepIdx(5);
            }
          }}
        >
          <AlertTriangle size={13} />
          {stackOverflow ? 'Stack Overflow: ACTIVE' : 'Trigger Stack Overflow'}
        </button>
      </div>

      {/* Hardware-level status banner */}
      <div
        className={`lab-banner ${
          sim.bannerTone === 'ok'
            ? 'lab-banner--ok'
            : sim.bannerTone === 'warn'
            ? 'lab-banner--warn'
            : sim.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : ''
        }`}
        style={{ transition: transitionStyle }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: '1 1 360px' }}>
          {sim.bannerTone === 'ok' ? (
            <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : sim.bannerTone === 'danger' || sim.bannerTone === 'warn' ? (
            <AlertTriangle
              size={17}
              style={{
                color: sim.bannerTone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                flexShrink: 0,
                marginTop: 2,
              }}
            />
          ) : (
            <Cpu size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
            <strong>{sim.bannerHeadline}:</strong> {sim.bannerBody}
          </div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem',
            fontSize: '0.74rem',
            padding: '0.4rem 0.65rem',
            borderRadius: 'var(--radius-xs)',
            border: '1px solid var(--border)',
            background: 'var(--bg-elevated)',
          }}
        >
          <span>
            <strong>PC</strong> = {stage.pc}
          </span>
          <span>
            <strong>MSP</strong> = {sim.mspDisplay}
          </span>
          <span>
            <strong>MSPLIM</strong> = {sim.guardActive ? sim.mspLimitVal : '0x0000_0000 (off)'}
          </span>
        </div>
      </div>

      {/* Side-by-side Flash (LMA) and SRAM (VMA) */}
      <div className="lab-grid-2">
        {/* FLASH (LMA) */}
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <h4 className="panel-box-title" style={{ margin: 0, textTransform: 'none' }}>
              FLASH (Non-Volatile · LMA) · 0x0800_0000
            </h4>
            <span className="status-pill mono">{FLASH_TOTAL_KB} KB</span>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Retains image with power off. Notice <strong>.bss uses 0 Flash bytes</strong> (only a linker size).
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            {flashCells.map((c) => {
              const s = toneStyle(c.tone);
              return (
                <div
                  key={c.addr}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '98px minmax(0, 1fr) 94px',
                    gap: '0.45rem',
                    alignItems: 'center',
                    padding: '0.32rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${s.bd}`,
                    background: s.bg,
                    fontSize: '0.74rem',
                    transition: transitionStyle,
                  }}
                >
                  <span className="mono" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {c.addr}
                  </span>
                  <span style={{ color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <strong>{c.symbol}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>· {c.note}</span>
                  </span>
                  <span className="mono" style={{ textAlign: 'right', fontWeight: 700, color: s.fg }}>
                    {c.hex}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Flash SVG segment bar */}
          <svg
            viewBox="0 0 380 54"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Flash segment map"
          >
            <rect x="0" y="6" width="66" height="28" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
            <text x="33" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
              .isr_vec
            </text>

            <rect x="70" y="6" width="128" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="134" y="24" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">
              .text + .rodata
            </text>

            <rect
              x="202"
              y="6"
              width="70"
              height="28"
              rx="4"
              fill={stepIdx === 2 && !skipDataCopy ? 'var(--ok-soft)' : 'var(--accent-soft)'}
              stroke={stepIdx === 2 && !skipDataCopy ? 'var(--ok)' : 'var(--accent-border)'}
            />
            <text
              x="237"
              y="24"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={stepIdx === 2 && !skipDataCopy ? 'var(--ok)' : 'var(--accent)'}
            >
              .data LMA
            </text>

            <rect x="276" y="6" width="104" height="28" rx="4" fill="var(--bg-code)" stroke="var(--border)" strokeDasharray="4 3" />
            <text x="328" y="24" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
              Free (0xFF)
            </text>

            <text x="0" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              0x0800_0000
            </text>
            <text x="202" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
              _sidata
            </text>
            <text x="380" y="48" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              0x0803_FFFF
            </text>
          </svg>

          {/* Flash utilization bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              <span>
                Flash used (image: {FLASH_VECTOR_BYTES + FLASH_TEXT_BYTES + FLASH_DATA_LMA_BYTES} B demo · ~{flashUsedKb} KB typical)
              </span>
              <span className="mono" style={{ fontWeight: 600 }}>
                {flashUsedKb} / {FLASH_TOTAL_KB} KB ({Math.round(flashPct)}%)
              </span>
            </div>
            <div className="metric-track" style={{ height: 10 }}>
              <div className="metric-fill" style={{ width: `${flashPct}%`, background: 'var(--purple)' }} />
            </div>
          </div>
        </div>

        {/* SRAM (VMA) */}
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <h4 className="panel-box-title" style={{ margin: 0, textTransform: 'none' }}>
              SRAM (Volatile · VMA) · 0x2000_0000
            </h4>
            <span className="status-pill mono">
              {layout === 'classic' ? 'classic' : 'flip-link'} · {SRAM_TOTAL_KB} KB
            </span>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {layout === 'classic'
              ? 'Stack grows DOWN from 0x2001_0000 toward .bss at 0x2000_0010.'
              : 'flip-link places Stack at 0x2000_0000–0x2000_2000, BELOW .data/.bss.'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
            {sim.dataCells.map((c) => {
              const s = toneStyle(c.tone);
              return (
                <div
                  key={c.addr}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '98px minmax(0, 1fr) 94px',
                    gap: '0.45rem',
                    alignItems: 'center',
                    padding: '0.3rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${s.bd}`,
                    background: s.bg,
                    fontSize: '0.73rem',
                    transition: transitionStyle,
                  }}
                >
                  <span className="mono" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {c.addr}
                  </span>
                  <span style={{ color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <strong>.data {c.symbol}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.69rem' }}>· {c.note}</span>
                  </span>
                  <span className="mono" style={{ textAlign: 'right', fontWeight: 700, color: s.fg }}>
                    {c.hex}
                  </span>
                </div>
              );
            })}
            {sim.bssCells.map((c) => {
              const s = toneStyle(c.tone);
              return (
                <div
                  key={c.addr}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '98px minmax(0, 1fr) 94px',
                    gap: '0.45rem',
                    alignItems: 'center',
                    padding: '0.3rem 0.5rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${s.bd}`,
                    background: s.bg,
                    fontSize: '0.73rem',
                    transition: transitionStyle,
                  }}
                >
                  <span className="mono" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {c.addr}
                  </span>
                  <span style={{ color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <strong>.bss {c.symbol}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.69rem' }}>· {c.note}</span>
                  </span>
                  <span className="mono" style={{ textAlign: 'right', fontWeight: 700, color: s.fg }}>
                    {c.hex}
                  </span>
                </div>
              );
            })}
          </div>

          {/* SRAM SVG layout map showing stack growth & guard */}
          <svg
            viewBox="0 0 380 54"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="SRAM address layout"
          >
            {layout === 'classic' ? (
              <>
                <rect x="0" y="6" width="66" height="28" rx="4" fill={sim.silentCorruptOverflow ? 'var(--danger-soft)' : 'var(--accent-soft)'} stroke={sim.silentCorruptOverflow ? 'var(--danger)' : 'var(--accent-border)'} />
                <text x="33" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={sim.silentCorruptOverflow ? 'var(--danger)' : 'var(--accent)'}>
                  .data
                </text>

                <rect x="70" y="6" width="76" height="28" rx="4" fill={sim.silentCorruptOverflow ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={sim.silentCorruptOverflow ? 'var(--danger)' : 'var(--ok-border)'} />
                <text x="108" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={sim.silentCorruptOverflow ? 'var(--danger)' : 'var(--ok)'}>
                  .bss (0s)
                </text>

                <rect x="150" y="6" width="94" height="28" rx="4" fill="var(--bg-code)" stroke="var(--border)" strokeDasharray="4 3" />
                <text x="197" y="24" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
                  heap / free
                </text>

                {sim.guardActive && (
                  <>
                    <rect x="248" y="6" width="24" height="28" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
                    <text x="260" y="24" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
                      G
                    </text>
                  </>
                )}

                <rect
                  x={sim.guardActive ? (stackOverflow && sim.isMain ? 274 : 276) : stackOverflow && sim.isMain ? 18 : 276}
                  y="6"
                  width={sim.guardActive ? 104 : stackOverflow && sim.isMain ? 362 : 104}
                  height="28"
                  rx="4"
                  fill={stackOverflow && sim.isMain ? 'var(--danger-soft)' : 'var(--purple-soft)'}
                  stroke={stackOverflow && sim.isMain ? 'var(--danger)' : 'var(--purple-border)'}
                />
                <text
                  x={sim.guardActive ? 328 : stackOverflow && sim.isMain ? 199 : 328}
                  y="24"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill={stackOverflow && sim.isMain ? 'var(--danger)' : 'var(--purple)'}
                >
                  {stackOverflow && sim.isMain ? (sim.guardActive ? 'STACK (FAULT!)' : 'OVERFLOW -> CLOBBERS .BSS!') : '← Stack'}
                </text>

                <text x="0" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0x2000_0000
                </text>
                <text x="248" y="48" fontSize="9" fontFamily="var(--font-mono)" fill={sim.guardActive ? 'var(--warn)' : 'var(--text-faint)'}>
                  {sim.guardActive ? `MSPLIM (${SRAM_GUARD_BYTES}B)` : 'no guard'}
                </text>
                <text x="380" y="48" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0x2001_0000
                </text>
              </>
            ) : (
              <>
                <rect x="0" y="6" width="24" height="28" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
                <text x="12" y="24" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--warn)">
                  G
                </text>

                <rect
                  x="28"
                  y="6"
                  width="112"
                  height="28"
                  rx="4"
                  fill={stackOverflow && sim.isMain ? 'var(--danger-soft)' : 'var(--purple-soft)'}
                  stroke={stackOverflow && sim.isMain ? 'var(--danger)' : 'var(--purple-border)'}
                />
                <text
                  x="84"
                  y="24"
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="700"
                  fill={stackOverflow && sim.isMain ? 'var(--danger)' : 'var(--purple)'}
                >
                  {stackOverflow && sim.isMain ? '← FAULT (GUARD)' : '← Stack (8 KB)'}
                </text>

                <rect x="144" y="6" width="66" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="177" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  .data
                </text>

                <rect x="214" y="6" width="76" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="252" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
                  .bss (safe)
                </text>

                <rect x="294" y="6" width="86" height="28" rx="4" fill="var(--bg-code)" stroke="var(--border)" strokeDasharray="4 3" />
                <text x="337" y="24" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
                  heap / free
                </text>

                <text x="0" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
                  0x2000_0000
                </text>
                <text x="144" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
                  0x2000_2000
                </text>
                <text x="380" y="48" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0x2001_0000
                </text>
              </>
            )}
          </svg>

          {/* SRAM utilization bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              <span>SRAM used (.data + .bss + stack reservation)</span>
              <span className="mono" style={{ fontWeight: 600 }}>
                {Math.min(SRAM_TOTAL_KB, sramUsedKb + (stackOverflow && sim.isMain ? 14 : 0))} / {SRAM_TOTAL_KB} KB ({Math.round(sramPct)}%)
              </span>
            </div>
            <div className="metric-track" style={{ height: 10 }}>
              <div
                className="metric-fill"
                style={{
                  width: `${sramPct}%`,
                  background: stackOverflow && sim.isMain ? 'var(--danger)' : 'var(--ok)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tiny relocation legend */}
      <div
        className="mono"
        style={{
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.85rem',
          padding: '0.35rem 0.6rem',
          borderRadius: 'var(--radius-xs)',
          border: '1px solid var(--border)',
          background: 'var(--bg-code)',
        }}
      >
        <span>
          <strong>.data LMA</strong> = 0x0800_0400 (Flash)
        </span>
        <span>
          <strong>.data VMA</strong> = {sim.sramDataBaseHex} (SRAM)
        </span>
        <span>
          <strong>.bss VMA</strong> = {sim.sramBssBaseHex} (0 B Flash)
        </span>
        <span>
          <strong>boot</strong>: {sim.isPastData && !skipDataCopy ? 'LMA→VMA copied' : 'awaiting copy'} ·{' '}
          {sim.isPastBss && !skipBssZero ? '.bss zeroed' : 'awaiting zero'}
        </span>
      </div>
    </CustomLab>
  );
}
