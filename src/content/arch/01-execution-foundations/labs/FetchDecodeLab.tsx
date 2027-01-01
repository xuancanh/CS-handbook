import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Cpu, FastForward, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type Phase = 'FETCH' | 'DECODE' | 'EXECUTE';
type HighlightTarget = 'pc' | 'ir' | 'r1' | 'r2' | 'alu' | 'ram100' | 'ram104';

interface ProgramInstr {
  addr: string;
  asm: string;
  hex: string;
  meaning: string;
}

const PROGRAM: ProgramInstr[] = [
  { addr: '0x00', asm: 'LOAD R1, [0x100]', hex: '0x10010100', meaning: 'Read 4-byte RAM[0x100] into R1' },
  { addr: '0x04', asm: 'ADD R2, R1, #5', hex: '0x20210005', meaning: 'Add literal 5 to R1, write R2' },
  { addr: '0x08', asm: 'STORE [0x104], R2', hex: '0x30020104', meaning: 'Write R2 to 4-byte RAM[0x104]' },
  { addr: '0x0C', asm: 'JMP 0x00', hex: '0x40000000', meaning: 'Set PC back to 0x00' },
];

interface CpuSnapshot {
  instrIdx: number;
  phase: Phase;
  pc: string;
  ir: string;
  irHex: string;
  r1: number;
  r2: number;
  aluText: string;
  ram100: number;
  ram104: number;
  highlights: HighlightTarget[];
  changed: HighlightTarget[];
  busActivity: string;
  explanation: string;
}

function fmtHex32(n: number): string {
  return `0x${(n >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
}

function buildSnapshot(
  stepIdx: number,
  ram100Val: number,
  loadedVal: number,
  prevR1: number,
  prevR2: number,
  prevRam104: number
): CpuSnapshot {
  const sum = loadedVal + 5;
  const snapshots: CpuSnapshot[] = [
    // 0: LOAD - FETCH
    {
      instrIdx: 0,
      phase: 'FETCH',
      pc: '0x04',
      ir: PROGRAM[0].asm,
      irHex: PROGRAM[0].hex,
      r1: prevR1,
      r2: prevR2,
      aluText: 'Idle',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['pc', 'ir'],
      changed: ['pc', 'ir'],
      busActivity: 'RAM[0x00..0x03] → IR',
      explanation: `CPU places PC (0x00) on the address bus, fetches the 4-byte instruction word ${PROGRAM[0].hex} ("LOAD R1, [0x100]") into IR, and advances PC by +4 to 0x04.`,
    },
    // 1: LOAD - DECODE
    {
      instrIdx: 0,
      phase: 'DECODE',
      pc: '0x04',
      ir: PROGRAM[0].asm,
      irHex: PROGRAM[0].hex,
      r1: prevR1,
      r2: prevR2,
      aluText: 'Target addr: 0x100',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['ir'],
      changed: [],
      busActivity: 'Control Unit decoding IR',
      explanation:
        'The Control Unit inspects the opcode (operation code) inside IR: LOAD means read the 4-byte word starting at RAM address 0x100 and route it into register R1.',
    },
    // 2: LOAD - EXECUTE
    {
      instrIdx: 0,
      phase: 'EXECUTE',
      pc: '0x04',
      ir: PROGRAM[0].asm,
      irHex: PROGRAM[0].hex,
      r1: loadedVal,
      r2: prevR2,
      aluText: 'Idle (memory read)',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['ram100', 'r1'],
      changed: ['r1'],
      busActivity: `RAM[0x100] (${loadedVal}) → R1`,
      explanation: `Memory returns ${loadedVal} (${fmtHex32(loadedVal)}) from bytes 0x100..0x103 across the data bus and latches it into R1. Reaching off-chip RAM is slow (~100 ns).`,
    },
    // 3: ADD - FETCH
    {
      instrIdx: 1,
      phase: 'FETCH',
      pc: '0x08',
      ir: PROGRAM[1].asm,
      irHex: PROGRAM[1].hex,
      r1: loadedVal,
      r2: prevR2,
      aluText: 'Idle',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['pc', 'ir'],
      changed: ['pc', 'ir'],
      busActivity: 'RAM[0x04..0x07] → IR',
      explanation: `CPU fetches the 4-byte word ${PROGRAM[1].hex} at PC (0x04) into IR ("ADD R2, R1, #5") and increments PC from 0x04 to 0x08.`,
    },
    // 4: ADD - DECODE
    {
      instrIdx: 1,
      phase: 'DECODE',
      pc: '0x08',
      ir: PROGRAM[1].asm,
      irHex: PROGRAM[1].hex,
      r1: loadedVal,
      r2: prevR2,
      aluText: `Inputs: R1 (${loadedVal}) + #5`,
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['ir', 'r1', 'alu'],
      changed: [],
      busActivity: 'On-chip only (no RAM traffic)',
      explanation: `Control Unit decodes ADD and wires source register R1 (${loadedVal}) plus immediate constant #5 into the ALU, targeting destination register R2.`,
    },
    // 5: ADD - EXECUTE
    {
      instrIdx: 1,
      phase: 'EXECUTE',
      pc: '0x08',
      ir: PROGRAM[1].asm,
      irHex: PROGRAM[1].hex,
      r1: loadedVal,
      r2: sum,
      aluText: `${loadedVal} + 5 = ${sum}`,
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['alu', 'r2'],
      changed: ['alu', 'r2'],
      busActivity: `ALU (${sum}) → R2 (on-chip ~0.3 ns)`,
      explanation: `The ALU computes ${loadedVal} + 5 = ${sum} and writes it into R2 in ~0.3 ns (1 tick) while leaving R1 (${loadedVal}) intact — zero RAM traffic.`,
    },
    // 6: STORE - FETCH
    {
      instrIdx: 2,
      phase: 'FETCH',
      pc: '0x0C',
      ir: PROGRAM[2].asm,
      irHex: PROGRAM[2].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'Idle',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['pc', 'ir'],
      changed: ['pc', 'ir'],
      busActivity: 'RAM[0x08..0x0B] → IR',
      explanation: `CPU fetches the 4-byte word ${PROGRAM[2].hex} at PC (0x08) into IR ("STORE [0x104], R2") and increments PC from 0x08 to 0x0C.`,
    },
    // 7: STORE - DECODE
    {
      instrIdx: 2,
      phase: 'DECODE',
      pc: '0x0C',
      ir: PROGRAM[2].asm,
      irHex: PROGRAM[2].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'Target addr: 0x104',
      ram100: ram100Val,
      ram104: prevRam104,
      highlights: ['ir', 'r2'],
      changed: [],
      busActivity: 'Control Unit decoding STORE',
      explanation: `Control Unit decodes STORE: it prepares to drive destination address 0x104 and register R2 (${sum}) onto the memory bus.`,
    },
    // 8: STORE - EXECUTE
    {
      instrIdx: 2,
      phase: 'EXECUTE',
      pc: '0x0C',
      ir: PROGRAM[2].asm,
      irHex: PROGRAM[2].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'Idle (memory write)',
      ram100: ram100Val,
      ram104: sum,
      highlights: ['r2', 'ram104'],
      changed: ['ram104'],
      busActivity: `R2 (${sum}) → RAM[0x104]`,
      explanation: `CPU writes the 4-byte value in R2 (${sum}, or ${fmtHex32(sum)}) to RAM[0x104..0x107]. Now the computed result is persisted in main memory.`,
    },
    // 9: JMP - FETCH
    {
      instrIdx: 3,
      phase: 'FETCH',
      pc: '0x10',
      ir: PROGRAM[3].asm,
      irHex: PROGRAM[3].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'Idle',
      ram100: ram100Val,
      ram104: sum,
      highlights: ['pc', 'ir'],
      changed: ['pc', 'ir'],
      busActivity: 'RAM[0x0C..0x0F] → IR',
      explanation: `CPU fetches ${PROGRAM[3].hex} ("JMP 0x00") from 0x0C into IR and tentatively advances PC to 0x10 (before decoding reveals it is a jump).`,
    },
    // 10: JMP - DECODE
    {
      instrIdx: 3,
      phase: 'DECODE',
      pc: '0x10',
      ir: PROGRAM[3].asm,
      irHex: PROGRAM[3].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'Jump target: 0x00',
      ram100: ram100Val,
      ram104: sum,
      highlights: ['ir'],
      changed: [],
      busActivity: 'Control Unit decoding JMP',
      explanation:
        'Control Unit decodes an unconditional jump to address 0x00 — instead of doing ALU math or RAM access, this instruction steers control flow.',
    },
    // 11: JMP - EXECUTE
    {
      instrIdx: 3,
      phase: 'EXECUTE',
      pc: '0x00',
      ir: PROGRAM[3].asm,
      irHex: PROGRAM[3].hex,
      r1: loadedVal,
      r2: sum,
      aluText: 'PC ← 0x00',
      ram100: ram100Val,
      ram104: sum,
      highlights: ['pc'],
      changed: ['pc'],
      busActivity: 'Control flow loop → PC = 0x00',
      explanation:
        'JMP overwrites PC with 0x00. On the next step, the CPU loops back to 0x00 and executes a fresh LOAD from RAM[0x100]!',
    },
  ];

  return snapshots[stepIdx] ?? snapshots[0];
}

const PHASES: { id: Phase; label: string; pos: string; tone: string }[] = [
  { id: 'FETCH', label: '1. FETCH', pos: '16.6%', tone: 'var(--accent)' },
  { id: 'DECODE', label: '2. DECODE', pos: '50%', tone: 'var(--purple)' },
  { id: 'EXECUTE', label: '3. EXECUTE', pos: '83.3%', tone: 'var(--ok)' },
];

export function FetchDecodeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [stepIdx, setStepIdx] = useState(0);
  const [iteration, setIteration] = useState(1);
  const [ram100Val, setRam100Val] = useState(10);
  const [loadedVal, setLoadedVal] = useState(10);
  const [carryR1, setCarryR1] = useState(0);
  const [carryR2, setCarryR2] = useState(0);
  const [carryRam104, setCarryRam104] = useState(0);

  const scopeRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const explainRef = useRef<HTMLDivElement>(null);

  const snap = buildSnapshot(stepIdx, ram100Val, loadedVal, carryR1, carryR2, carryRam104);
  const activePhaseMeta = PHASES.find((p) => p.id === snap.phase) ?? PHASES[0];
  const pendingInputChange = stepIdx >= 2 && ram100Val !== loadedVal;

  useGSAP(
    () => {
      if (pillRef.current) {
        gsap.to(pillRef.current, {
          left: activePhaseMeta.pos,
          duration: reducedMotion ? 0 : 0.3,
          ease: 'power2.inOut',
        });
      }
      if (!reducedMotion) {
        const changedNodes = scopeRef.current?.querySelectorAll('[data-changed="true"]');
        if (changedNodes && changedNodes.length > 0) {
          gsap.fromTo(
            changedNodes,
            { scale: 1.035, boxShadow: '0 0 0 3px var(--accent-border)' },
            { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.42, ease: 'power2.out' }
          );
        }
        if (explainRef.current) {
          gsap.fromTo(
            explainRef.current,
            { opacity: 0.65, y: 4 },
            { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
          );
        }
      }
    },
    { scope: scopeRef, dependencies: [stepIdx, iteration, loadedVal, reducedMotion] }
  );

  const handleSetRam100 = (v: number) => {
    setRam100Val(v);
    // Only update loadedVal if LOAD Execute hasn't latched RAM[0x100] yet in this loop
    if (stepIdx < 2) {
      setLoadedVal(v);
    }
  };

  const stepForward = () => {
    if (stepIdx === 11) {
      setCarryR1(loadedVal);
      setCarryR2(loadedVal + 5);
      setCarryRam104(loadedVal + 5);
      setLoadedVal(ram100Val);
      setIteration((it) => it + 1);
      setStepIdx(0);
    } else {
      const next = stepIdx + 1;
      if (next === 2) {
        setLoadedVal(ram100Val);
      }
      setStepIdx(next);
    }
  };

  const stepBackward = () => {
    if (stepIdx > 0) {
      setStepIdx((i) => i - 1);
    }
  };

  const stepNextInstruction = () => {
    const nextInstrStart = (Math.floor(stepIdx / 3) + 1) * 3;
    if (nextInstrStart >= 12) {
      setCarryR1(loadedVal);
      setCarryR2(loadedVal + 5);
      setCarryRam104(loadedVal + 5);
      setLoadedVal(ram100Val);
      setIteration((it) => it + 1);
      setStepIdx(0);
    } else {
      if (stepIdx < 2 && nextInstrStart >= 2) {
        setLoadedVal(ram100Val);
      }
      setStepIdx(nextInstrStart);
    }
  };

  const jumpToInstr = (idx: number) => {
    const targetStep = idx * 3;
    if (targetStep === 0 || (stepIdx < 2 && targetStep >= 2)) {
      setLoadedVal(ram100Val);
    }
    setStepIdx(targetStep);
  };

  const resetAll = () => {
    setStepIdx(0);
    setIteration(1);
    setRam100Val(10);
    setLoadedVal(10);
    setCarryR1(0);
    setCarryR2(0);
    setCarryRam104(0);
  };

  const isHl = (t: HighlightTarget) => snap.highlights.includes(t);
  const isChanged = (t: HighlightTarget) => snap.changed.includes(t);

  const cellStyle = (t: HighlightTarget, accentColor = 'var(--accent)') => ({
    padding: '0.42rem 0.6rem',
    borderRadius: 'var(--radius-sm)',
    border: `1.5px solid ${isHl(t) ? accentColor : 'var(--border)'}`,
    background: isChanged(t)
      ? 'var(--accent-soft)'
      : isHl(t)
      ? 'var(--bg-subtle)'
      : 'var(--bg)',
    transition: 'border-color 0.18s, background 0.18s',
  });

  return (
    <div ref={scopeRef}>
      <CustomLab
        title="Fetch–Decode–Execute CPU Stepper"
        badge={`Loop #${iteration}`}
        actions={
          <>
            <button
              type="button"
              className="step-btn"
              disabled={stepIdx === 0}
              onClick={stepBackward}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="slide-counter">
              {stepIdx + 1} / 12
            </span>
            <button
              type="button"
              className="step-btn primary"
              onClick={stepForward}
            >
              {stepIdx === 11 ? 'Next Loop' : 'Step Phase'} <ChevronRight size={14} />
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={stepNextInstruction}
              title="Jump to next instruction"
            >
              <FastForward size={13} /> Next Instr
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={resetAll}
              title="Reset CPU state"
            >
              <RotateCcw size={13} />
            </button>
          </>
        }
      >
        {/* Phase Rail */}
        <div
          style={{
            position: 'relative',
            height: 34,
            borderRadius: 'var(--radius-full)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '0 16%',
              top: '50%',
              height: 2,
              background: 'var(--border-strong)',
              transform: 'translateY(-50%)',
            }}
          />
          {PHASES.map((p) => (
            <span
              key={p.id}
              className="mono"
              style={{
                position: 'absolute',
                top: '50%',
                left: p.pos,
                transform: 'translate(-50%, -50%)',
                fontSize: '0.7rem',
                fontWeight: 600,
                color: 'var(--text-faint)',
                opacity: snap.phase === p.id ? 0 : 0.85,
              }}
            >
              {p.label}
            </span>
          ))}
          <div
            ref={pillRef}
            style={{
              position: 'absolute',
              top: '50%',
              left: activePhaseMeta.pos,
              transform: 'translate(-50%, -50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.2rem 0.7rem',
              borderRadius: 'var(--radius-full)',
              background: activePhaseMeta.tone,
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              boxShadow: 'var(--shadow-sm)',
              whiteSpace: 'nowrap',
            }}
          >
            <Cpu size={13} />
            <span>{activePhaseMeta.label}</span>
          </div>
        </div>

        {/* Main CPU vs. RAM Grid */}
        <div className="lab-grid-3">
          {/* Column 1: Program in RAM */}
          <div className="panel-box">
            <div className="panel-box-title">Program Code (4-Byte Words, 0x00–0x0F)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {PROGRAM.map((ins, idx) => {
                const isActive = idx === snap.instrIdx;
                return (
                  <button
                    key={ins.addr}
                    type="button"
                    onClick={() => jumpToInstr(idx)}
                    style={{
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.12rem',
                      padding: '0.34rem 0.55rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1.5px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
                      background: isActive ? 'var(--accent-soft)' : 'var(--bg)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', width: '100%' }}>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {ins.addr}
                      </span>
                      <span
                        className="mono"
                        style={{
                          flex: 1,
                          fontSize: '0.75rem',
                          fontWeight: isActive ? 700 : 500,
                          color: 'var(--text)',
                        }}
                      >
                        {ins.asm}
                      </span>
                      {isActive && (
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.64rem',
                            fontWeight: 700,
                            color: activePhaseMeta.tone,
                          }}
                        >
                          {snap.phase}
                        </span>
                      )}
                    </div>
                    <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)', paddingLeft: '2.15rem' }}>
                      bytes: {ins.hex}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Inside the CPU */}
          <div className="panel-box">
            <div className="panel-box-title">CPU Core (Registers &amp; ALU)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div data-changed={isChanged('pc')} style={cellStyle('pc', 'var(--accent)')}>
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                    PC (Program Counter)
                  </span>
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {snap.pc}
                  </span>
                </div>
              </div>

              <div data-changed={isChanged('ir')} style={cellStyle('ir', 'var(--purple)')}>
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                    IR (Instruction Register)
                  </span>
                  <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--purple)' }}>
                    {snap.irHex}
                  </span>
                </div>
                <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--text)', marginTop: '0.1rem' }}>
                  {snap.ir}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.4rem' }}>
                <div data-changed={isChanged('r1')} style={{ ...cellStyle('r1', 'var(--ok)'), minWidth: 0 }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                    R1 (Loaded Input)
                  </div>
                  <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                    {snap.r1}
                  </div>
                  <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                    {fmtHex32(snap.r1)}
                  </div>
                </div>
                <div data-changed={isChanged('r2')} style={cellStyle('r2', 'var(--ok)')}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                    R2 (ALU Result)
                  </div>
                  <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                    {snap.r2}
                  </div>
                  <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                    {fmtHex32(snap.r2)}
                  </div>
                </div>
              </div>

              <div data-changed={isChanged('alu')} style={cellStyle('alu', 'var(--warn)')}>
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                    ALU (Math Unit)
                  </span>
                  <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--warn)' }}>
                    {snap.aluText}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Data RAM */}
          <div className="panel-box">
            <div className="panel-box-title">Data Memory (4-Byte Ints, 0x100–0x107)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div data-changed={isChanged('ram100')} style={cellStyle('ram100', 'var(--teal)')}>
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 650 }}>
                    RAM[0x100]
                  </span>
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal)' }}>
                    {snap.ram100}
                  </span>
                </div>
                <div className="kv-row" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                  <span>Input var (4B: 0x100..03)</span>
                  <span className="mono">{fmtHex32(snap.ram100)}</span>
                </div>
              </div>

              <div data-changed={isChanged('ram104')} style={cellStyle('ram104', 'var(--ok)')}>
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 650 }}>
                    RAM[0x104]
                  </span>
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ok)' }}>
                    {snap.ram104}
                  </span>
                </div>
                <div className="kv-row" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                  <span>Output var (4B: 0x104..07)</span>
                  <span className="mono">{fmtHex32(snap.ram104)}</span>
                </div>
              </div>

              <div
                style={{
                  marginTop: '0.1rem',
                  paddingTop: '0.45rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.28rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    Set RAM[0x100]:
                  </span>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    {[10, 25, 42].map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={`step-pill ${ram100Val === v ? 'active' : ''}`}
                        onClick={() => handleSetRam100(v)}
                        style={{ padding: '0.15rem 0.45rem', fontSize: '0.72rem' }}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: '0.69rem', color: pendingInputChange ? 'var(--warn)' : 'var(--text-faint)' }}>
                  {pendingInputChange
                    ? `R1 already latched ${loadedVal}; ${ram100Val} takes effect on next LOAD.`
                    : 'Takes effect when LOAD executes (step 3).'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live narration banner */}
        <div
          ref={explainRef}
          className={`lab-banner ${
            snap.phase === 'EXECUTE' ? 'lab-banner--ok' : ''
          }`}
        >
          <div style={{ flex: '1 1 380px' }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              {snap.phase} · {PROGRAM[snap.instrIdx].addr}: <span className="mono">{PROGRAM[snap.instrIdx].asm}</span>{' '}
              <span className="mono" style={{ opacity: 0.72 }}>({PROGRAM[snap.instrIdx].hex})</span>
            </div>
            <div style={{ fontSize: '0.86rem', marginTop: '0.2rem' }}>{snap.explanation}</div>
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.76rem',
              padding: '0.3rem 0.6rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              whiteSpace: 'nowrap',
            }}
          >
            Bus: {snap.busActivity}
          </div>
        </div>
      </CustomLab>
    </div>
  );
}
