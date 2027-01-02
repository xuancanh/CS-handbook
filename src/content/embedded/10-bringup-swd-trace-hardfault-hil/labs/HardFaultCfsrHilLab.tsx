import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Bug, CheckCircle2, RotateCcw, Terminal } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface FaultPreset {
  id: string;
  title: string;
  hfsr: string;
  cfsr: string;
  mmfar: string;
  bfar: string;
  pc: string;
  lr: string;
  xpsr: string;
  bits: Array<{ reg: string; bit: string; meaning: string }>;
  rootCause: string;
  fix: string;
}

const PRESETS: FaultPreset[] = [
  {
    id: 'null_deref',
    title: 'DMA Callback NULL Pointer Write',
    hfsr: '0x40000000',
    cfsr: '0x00008200',
    mmfar: '0xE000EDF8',
    bfar: '0x00000014',
    pc: '0x08004A2C',
    lr: '0x080049F1',
    xpsr: '0x6100001C',
    bits: [
      { reg: 'HFSR', bit: 'FORCED (bit 30)', meaning: 'Configurable fault escalated to HardFault because BusFault handler disabled.' },
      { reg: 'CFSR.BFSR', bit: 'PRECISERR (bit 9)', meaning: 'Precise data bus error: stacked PC points right at the offending STR instruction.' },
      { reg: 'CFSR.BFSR', bit: 'BFARVALID (bit 15)', meaning: 'BFAR holds the exact faulting address (struct base NULL + offset 0x14).' },
    ],
    rootCause: 'DMA RX complete ISR dereferenced ctx->ring_buf before driver init registered ctx (0x0 + 0x14 = 0x14).',
    fix: 'Gate IRQ enable after descriptor initialization, or enable MPU NULL-guard region at 0x0000_0000.',
  },
  {
    id: 'stack_overflow',
    title: 'MPU Stack Guard Trip (DACCVIOL)',
    hfsr: '0x40000000',
    cfsr: '0x00000082',
    mmfar: '0x20001FFC',
    bfar: '0xE000EDF8',
    pc: '0x08006118',
    lr: '0x08005E73',
    xpsr: '0x21000000',
    bits: [
      { reg: 'HFSR', bit: 'FORCED (bit 30)', meaning: 'MemManage fault escalated to HardFault.' },
      { reg: 'CFSR.MMFSR', bit: 'DACCVIOL (bit 1)', meaning: 'Data access violation against an MPU-protected region.' },
      { reg: 'CFSR.MMFSR', bit: 'MMARVALID (bit 7)', meaning: 'MMFAR (0x20001FFC) is valid — hits the 32-byte NO-ACCESS guard below task stack.' },
    ],
    rootCause: 'Recursive JSON parser or large stack-local char buf[512] pushed SP across the MPU guard boundary.',
    fix: 'Increase static task stack, move large buffers to static pool, and monitor high-watermarks in HIL CI.',
  },
  {
    id: 'unaligned',
    title: 'Unaligned 64-bit / LDM Access (UNALIGNED)',
    hfsr: '0x40000000',
    cfsr: '0x01000000',
    mmfar: '0xE000EDF8',
    bfar: '0xE000EDF8',
    pc: '0x0800349A',
    lr: '0x08003455',
    xpsr: '0x01000000',
    bits: [
      { reg: 'HFSR', bit: 'FORCED (bit 30)', meaning: 'UsageFault escalated to HardFault.' },
      { reg: 'CFSR.UFSR', bit: 'UNALIGNED (bit 24)', meaning: 'Unaligned memory access with CCR.UNALIGN_TRP=1 (or LDM/STRD to odd offset).' },
    ],
    rootCause: 'Packet parser cast an arbitrary wire-buffer offset &rx[3] directly to uint32_t* or struct __packed*.',
    fix: 'Use memcpy() into an aligned local variable — GCC/LLVM compiles fixed-size memcpy cleanly.',
  },
  {
    id: 'div_zero',
    title: 'Sensor Calibration Divide-by-Zero',
    hfsr: '0x40000000',
    cfsr: '0x02000000',
    mmfar: '0xE000EDF8',
    bfar: '0xE000EDF8',
    pc: '0x08007B02',
    lr: '0x08007AD9',
    xpsr: '0x41000000',
    bits: [
      { reg: 'HFSR', bit: 'FORCED (bit 30)', meaning: 'UsageFault escalated because UsageFault handler not enabled.' },
      { reg: 'CFSR.UFSR', bit: 'DIVBYZERO (bit 25)', meaning: 'SDIV/UDIV instruction executed with divisor r1 == 0 (CCR.DIV_0_TRP=1).' },
    ],
    rootCause: 'Two uncalibrated ADC endpoints produced raw_max == raw_min, yielding span = 0.',
    fix: 'Clamp/validate denominator in calibration loader and keep CCR.DIV_0_TRP enabled in debug & HIL builds.',
  },
];

export function HardFaultCfsrHilLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [hilStep, setHilStep] = useState<number>(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const p = PRESETS.find((x) => x.id === presetId) ?? PRESETS[0];

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [presetId, reducedMotion]);

  const hilStages = [
    '1. GitHub CI builds ELF + debug symbols (.map, .sym).',
    '2. Renode loads STM32/nRF52 board script + virtual SPI sensor.',
    '3. Robot/pytest injects malformed packet over virtual UART/RTT.',
    '4. Assertion verifies zero HardFault, CFSR==0, and watchdog clean.',
  ];

  return (
    <CustomLab
      title="ARM Cortex-M HardFault CFSR/HFSR/MMFAR Decoder & HIL Runner"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setPresetId(PRESETS[0].id);
            setHilStep(0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`step-btn ${presetId === item.id ? 'primary' : ''}`}
            onClick={() => setPresetId(item.id)}
          >
            <Bug size={13} /> {item.title}
          </button>
        ))}
      </div>

      <div ref={panelRef}>
        <div className="lab-grid-4" style={{ marginBottom: '0.75rem' }}>
          {[
            ['HFSR', p.hfsr],
            ['CFSR', p.cfsr],
            ['MMFAR', p.mmfar],
            ['BFAR', p.bfar],
          ].map(([name, val]) => (
            <div key={name} className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>{name}</div>
              <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, color: val === '0xE000EDF8' ? 'var(--text-faint)' : 'var(--danger)' }}>
                {val}
              </div>
            </div>
          ))}
        </div>

        <div className="lab-grid-2" style={{ marginBottom: '0.75rem' }}>
          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>Hardware-Stacked Exception Frame</div>
            <div className="mono" style={{ fontSize: '0.8rem', display: 'grid', gap: '0.28rem' }}>
              <div>PC  (offending instr): <strong style={{ color: 'var(--accent)' }}>{p.pc}</strong></div>
              <div>LR  (caller return)  : <strong>{p.lr}</strong></div>
              <div>xPSR (Thumb + IPSR)  : <strong>{p.xpsr}</strong></div>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
              Run <span className="mono">arm-none-eabi-addr2line -e app.elf -f {p.pc}</span> to resolve exact C/Rust line.
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>Decoded Fault Status Bits</div>
            <div style={{ display: 'grid', gap: '0.4rem' }}>
              {p.bits.map((b) => (
                <div key={b.bit} style={{ fontSize: '0.79rem' }}>
                  <span className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                    {b.reg}.{b.bit}
                  </span>
                  : {b.meaning}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lab-banner lab-banner--warn" style={{ marginBottom: '0.75rem', fontSize: '0.83rem' }}>
          <div><strong>Root cause:</strong> {p.rootCause}</div>
          <div style={{ marginTop: 4 }}><strong>Remediation:</strong> {p.fix}</div>
        </div>
      </div>

      {/* Renode / QEMU HIL Pipeline Stepper */}
      <div className="panel-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
          <div className="panel-box-title" style={{ margin: 0, textTransform: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Terminal size={13} /> Automated Regression: Renode / QEMU HIL CI Pipeline
          </div>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setHilStep((s) => (s + 1) % (hilStages.length + 1))}
          >
            {hilStep >= hilStages.length ? 'Restart HIL Run' : 'Advance Stage'}
          </button>
        </div>
        <div style={{ display: 'grid', gap: '0.35rem' }}>
          {hilStages.map((s, idx) => {
            const done = idx < hilStep;
            return (
              <div
                key={s}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8rem',
                  color: done ? 'var(--ok)' : 'var(--text-muted)',
                  fontWeight: done ? 600 : 400,
                }}
              >
                <CheckCircle2 size={14} style={{ opacity: done ? 1 : 0.3 }} />
                <span>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </CustomLab>
  );
}
