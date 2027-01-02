import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, Cpu, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type FaultMode = 'none' | 'sram_sbe' | 'sram_dbe' | 'lockstep_mismatch';

// Tiny (12, 8) Hamming SECDED-like demo over 8 data bits for visual intuition
function computeParityBits(data: number): [number, number, number, number, number] {
  const b = (i: number) => (data >> i) & 1;
  const p1 = b(0) ^ b(1) ^ b(3) ^ b(4) ^ b(6);
  const p2 = b(0) ^ b(2) ^ b(3) ^ b(5) ^ b(6);
  const p4 = b(1) ^ b(2) ^ b(3) ^ b(7);
  const p8 = b(4) ^ b(5) ^ b(6) ^ b(7);
  const overall = (b(0) ^ b(1) ^ b(2) ^ b(3) ^ b(4) ^ b(5) ^ b(6) ^ b(7) ^ p1 ^ p2 ^ p4 ^ p8) & 1;
  return [p1, p2, p4, p8, overall];
}

export function LockstepEccAsilFaultLab() {
  const { reducedMotion } = useSlidePlayback();
  const [asil, setAsil] = useState<'QM' | 'B' | 'C' | 'D'>('D');
  const [eccEnabled, setEccEnabled] = useState(true);
  const [lockstepEnabled, setLockstepEnabled] = useState(true);
  const [scrubIntervalMs, setScrubIntervalMs] = useState(100);
  const [fault, setFault] = useState<FaultMode>('none');
  const [wordByte] = useState(0b10110010); // 0xB2
  const [flipMask, setFlipMask] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  const [p1, p2, p4, p8, pAll] = computeParityBits(wordByte);
  const corrupted = wordByte ^ flipMask;
  const bitFlipCount = flipMask.toString(2).split('').filter((c) => c === '1').length;

  useEffect(() => {
    if (reducedMotion || !bannerRef.current) return;
    gsap.fromTo(
      bannerRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [fault, eccEnabled, lockstepEnabled, asil, flipMask, reducedMotion]);

  const spfm = (lockstepEnabled ? 96.5 : 68.0) + (eccEnabled ? 2.8 : 0);
  const lfm = (eccEnabled ? 72.0 : 40.0) + (scrubIntervalMs <= 100 ? 19.5 : 10.0);
  const spfmTarget = asil === 'D' ? 99 : asil === 'C' ? 97 : asil === 'B' ? 90 : 0;
  const lfmTarget = asil === 'D' ? 90 : asil === 'C' ? 80 : asil === 'B' ? 60 : 0;

  let outcomeTitle = 'Nominal Safe Operation';
  let outcomeTone: 'ok' | 'warn' | 'danger' = 'ok';
  let outcomeDetail =
    'Primary and checker cores agree cycle-by-cycle (2-cycle staggered delay); SRAM ECC syndrome = 0x00.';

  if (fault === 'sram_sbe') {
    if (eccEnabled) {
      outcomeTitle = 'SECDED Corrected Single-Bit Flip in Hardware';
      outcomeTone = 'ok';
      outcomeDetail = `Syndromes located flipped bit; 0x${corrupted.toString(16).toUpperCase()} silently restored to 0x${wordByte.toString(16).toUpperCase()} in 1 cycle. Background scrubber writes corrected word back to SRAM.`;
    } else {
      outcomeTitle = 'Silent Data Corruption (SDC)!';
      outcomeTone = 'danger';
      outcomeDetail = `Without ECC, CPU reads corrupted byte 0x${corrupted.toString(16).toUpperCase()} instead of 0x${wordByte.toString(16).toUpperCase()}. Brake torque calculation may diverge.`;
    }
  } else if (fault === 'sram_dbe') {
    if (eccEnabled) {
      outcomeTitle = 'Double-Bit Error Detected (Uncorrectable) → Safe State';
      outcomeTone = 'warn';
      outcomeDetail = `Overall parity stayed even while syndrome ≠ 0! Hardware raises BusFault/NMI; safety monitor transitions actuator to safe state within FTTI.`;
    } else {
      outcomeTitle = 'Catastrophic Undetected Multi-Bit Corruption!';
      outcomeTone = 'danger';
      outcomeDetail = 'No ECC present: firmware executes with double-corrupted memory word and zero fault alert.';
    }
  } else if (fault === 'lockstep_mismatch') {
    if (lockstepEnabled) {
      outcomeTitle = 'Lockstep Comparator Tripped → Safe Reset (< 10 μs)';
      outcomeTone = 'warn';
      outcomeDetail = 'Primary ALU and 2-cycle-delayed Shadow ALU produced different store addresses/data. FCCU asserts safe-state pin immediately.';
    } else {
      outcomeTitle = 'Single-Core Transient Fault Escaped!';
      outcomeTone = 'danger';
      outcomeDetail = 'Without lockstep duplication, a cosmic-ray SEU inside the ALU propagates silently into CAN brake commands.';
    }
  }

  return (
    <CustomLab
      title="ISO 26262 Lockstep CPU, SECDED ECC & ASIL Coverage Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setFault('none');
            setFlipMask(0);
            setEccEnabled(true);
            setLockstepEnabled(true);
            setAsil('D');
            setScrubIntervalMs(100);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Target ASIL & Hardware Safety Mechanisms</div>
          <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.55rem' }}>
            {(['QM', 'B', 'C', 'D'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`step-btn ${asil === lvl ? 'primary' : ''}`}
                onClick={() => setAsil(lvl)}
              >
                ASIL-{lvl}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gap: '0.35rem', fontSize: '0.8rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={lockstepEnabled} onChange={(e) => setLockstepEnabled(e.target.checked)} />
              <span>Dual-Core Lockstep (delayed shadow core + comparator)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={eccEnabled} onChange={(e) => setEccEnabled(e.target.checked)} />
              <span>SRAM/Flash SECDED ECC (Single-Error Correct, Double-Error Detect)</span>
            </label>
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>Inject Radiation / Hardware Fault</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem' }}>
            <button
              type="button"
              className={`step-btn ${fault === 'none' ? 'primary' : ''}`}
              onClick={() => { setFault('none'); setFlipMask(0); }}
            >
              Clear
            </button>
            <button
              type="button"
              className={`step-btn ${fault === 'sram_sbe' ? 'primary' : ''}`}
              onClick={() => { setFault('sram_sbe'); setFlipMask(0b00001000); }}
            >
              1-Bit SRAM SEU
            </button>
            <button
              type="button"
              className={`step-btn ${fault === 'sram_dbe' ? 'primary' : ''}`}
              onClick={() => { setFault('sram_dbe'); setFlipMask(0b00101000); }}
            >
              2-Bit SRAM MBU
            </button>
            <button
              type="button"
              className={`step-btn ${fault === 'lockstep_mismatch' ? 'primary' : ''}`}
              onClick={() => { setFault('lockstep_mismatch'); setFlipMask(0); }}
            >
              <Cpu size={13} /> ALU Bit-Flip
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.78rem' }}>
            <span>Scrub interval:</span>
            <input
              type="range"
              min={10}
              max={500}
              step={10}
              value={scrubIntervalMs}
              onChange={(e) => setScrubIntervalMs(Number(e.target.value))}
              aria-label="ECC scrubbing interval in milliseconds"
            />
            <span className="mono">{scrubIntervalMs} ms</span>
          </div>
        </div>
      </div>

      {/* Live Byte + Parity Strip */}
      <div className="panel-box" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          SRAM Word 0xB2 ({bitFlipCount} flipped bit{bitFlipCount === 1 ? '' : 's'}) + 5-Bit SECDED Check Bits
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[7, 6, 5, 4, 3, 2, 1, 0].map((idx) => {
            const orig = (wordByte >> idx) & 1;
            const cur = (corrupted >> idx) & 1;
            const flipped = orig !== cur;
            return (
              <div
                key={idx}
                className="mono"
                style={{
                  width: 38,
                  padding: '0.3rem 0',
                  borderRadius: 5,
                  textAlign: 'center',
                  border: `1px solid ${flipped ? 'var(--danger)' : 'var(--border)'}`,
                  background: flipped ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                  fontSize: '0.78rem',
                }}
              >
                <div style={{ fontSize: '0.62rem', color: 'var(--text-faint)' }}>d{idx}</div>
                <strong>{cur}</strong>
              </div>
            );
          })}
          {[
            ['p1', p1],
            ['p2', p2],
            ['p4', p4],
            ['p8', p8],
            ['pAll', pAll],
          ].map(([label, val]) => (
            <div
              key={label as string}
              className="mono"
              style={{
                width: 42,
                padding: '0.3rem 0',
                borderRadius: 5,
                textAlign: 'center',
                border: '1px solid var(--accent-border)',
                background: 'var(--accent-soft)',
                fontSize: '0.78rem',
                color: 'var(--accent)',
              }}
            >
              <div style={{ fontSize: '0.62rem' }}>{label}</div>
              <strong>{val}</strong>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={bannerRef}
        className={`lab-banner lab-banner--${outcomeTone}`}
        style={{ marginBottom: '0.75rem', fontSize: '0.84rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
          {outcomeTone === 'ok' ? <ShieldCheck size={16} /> : <AlertTriangle size={16} />}
          <div>
            <strong>{outcomeTitle}:</strong> {outcomeDetail}
          </div>
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Single-Point Fault Metric (SPFM) vs ASIL-{asil} Target (≥ {spfmTarget}%)
          </div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: spfm >= spfmTarget ? 'var(--ok)' : 'var(--danger)' }}>
            {spfm.toFixed(1)}% {spfm >= spfmTarget ? 'PASS' : 'BELOW TARGET'}
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Latent-Fault Metric (LFM) vs ASIL-{asil} Target (≥ {lfmTarget}%)
          </div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: lfm >= lfmTarget ? 'var(--ok)' : 'var(--danger)' }}>
            {lfm.toFixed(1)}% {lfm >= lfmTarget ? 'PASS' : 'BELOW TARGET'}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
