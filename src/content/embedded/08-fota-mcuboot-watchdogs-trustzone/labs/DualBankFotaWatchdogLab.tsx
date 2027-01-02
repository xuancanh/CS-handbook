import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PowerOff, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type BootState =
  | 'STABLE_V1'
  | 'DOWNLOADING_V2'
  | 'PENDING_TEST_V2'
  | 'BOOTING_V2'
  | 'CRASHED_V2'
  | 'ROLLED_BACK_V1'
  | 'CONFIRMED_V2';

interface BankState {
  version: number;
  secCounter: number;
  sigValid: boolean;
  magic: 'OK' | 'PENDING' | 'INVALID' | 'EMPTY';
}

export function DualBankFotaWatchdogLab() {
  const { reducedMotion } = useSlidePlayback();
  const [slotA, setSlotA] = useState<BankState>({
    version: 1,
    secCounter: 10,
    sigValid: true,
    magic: 'OK',
  });
  const [slotB, setSlotB] = useState<BankState>({
    version: 0,
    secCounter: 0,
    sigValid: false,
    magic: 'EMPTY',
  });
  const [activeSlot, setActiveSlot] = useState<'A' | 'B'>('A');
  const [bootState, setBootState] = useState<BootState>('STABLE_V1');
  const [minSecCounter, setMinSecCounter] = useState(10); // Anti-rollback eFuse counter
  const [watchdogFeed, setWatchdogFeed] = useState(true);
  const [log, setLog] = useState<string[]>([
    'Booted Slot A (v1.0, sec_cnt=10, Ed25519 signature valid). IWDG armed at 4.0 s.',
  ]);
  const statusRef = useRef<HTMLDivElement>(null);

  const pushLog = (msg: string) => setLog((prev) => [msg, ...prev].slice(0, 6));

  useEffect(() => {
    if (reducedMotion || !statusRef.current) return;
    gsap.fromTo(
      statusRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [bootState, slotA, slotB, reducedMotion]);

  const stageUpdate = (ver: number, secCnt: number, validSig: boolean) => {
    if (secCnt < minSecCounter) {
      pushLog(`REJECTED: Candidate v${ver}.0 has sec_cnt=${secCnt} < eFuse floor ${minSecCounter} (anti-rollback!).`);
      return;
    }
    setSlotB({
      version: ver,
      secCounter: secCnt,
      sigValid: validSig,
      magic: validSig ? 'PENDING' : 'INVALID',
    });
    setBootState('PENDING_TEST_V2');
    pushLog(
      validSig
        ? `Staged v${ver}.0 (sec_cnt=${secCnt}) in Slot B with atomic swap flag PENDING.`
        : `Staged tampered image v${ver}.0 in Slot B (signature check will FAIL in MCUboot).`
    );
  };

  const simulatePowerCutDuringDownload = () => {
    setSlotB({ version: 2, secCounter: 11, sigValid: false, magic: 'INVALID' });
    setActiveSlot('A');
    setBootState('STABLE_V1');
    pushLog('POWER LOSS mid-download! Slot B left partial, but Slot A (v1.0) untouched — device boots safely.');
  };

  const rebootIntoMcuboot = () => {
    if (slotB.magic === 'PENDING') {
      if (!slotB.sigValid) {
        setSlotB((b) => ({ ...b, magic: 'INVALID' }));
        setActiveSlot('A');
        setBootState('STABLE_V1');
        pushLog('MCUboot Ed25519 verification FAILED on Slot B. Staying on Slot A (v1.0).');
        return;
      }
      if (slotB.secCounter < minSecCounter) {
        setActiveSlot('A');
        setBootState('STABLE_V1');
        pushLog(`MCUboot ANTI-ROLLBACK triggered: sec_cnt ${slotB.secCounter} < ${minSecCounter}.`);
        return;
      }
      setActiveSlot('B');
      setBootState('BOOTING_V2');
      pushLog('MCUboot swapped Slot B active (image_ok=0 UNCONFIRMED). Watchdog timer armed.');
      return;
    }
    pushLog(`MCUboot verified active Slot ${activeSlot} and jumped to vector table.`);
  };

  const runSelfTestAndBoot = () => {
    if (bootState !== 'BOOTING_V2') return;
    if (!watchdogFeed) {
      // Simulate hang -> IWDG reset -> MCUboot sees image_ok=0 -> reverts to A
      setActiveSlot('A');
      setSlotB((b) => ({ ...b, magic: 'INVALID' }));
      setBootState('ROLLED_BACK_V1');
      pushLog('IWDG RESET! v2.0 hung before setting image_ok=1. MCUboot automatically reverted to Slot A (v1.0).');
      return;
    }
    setSlotB((b) => ({ ...b, magic: 'OK' }));
    setMinSecCounter((m) => Math.max(m, slotB.secCounter));
    setBootState('CONFIRMED_V2');
    pushLog(`Self-test PASSED! App wrote image_ok=1; eFuse anti-rollback floor bumped to ${slotB.secCounter}.`);
  };

  const resetAll = () => {
    setSlotA({ version: 1, secCounter: 10, sigValid: true, magic: 'OK' });
    setSlotB({ version: 0, secCounter: 0, sigValid: false, magic: 'EMPTY' });
    setActiveSlot('A');
    setBootState('STABLE_V1');
    setMinSecCounter(10);
    setWatchdogFeed(true);
    setLog(['Reset to factory Slot A (v1.0, sec_cnt=10).']);
  };

  return (
    <CustomLab
      title="Dual-Bank MCUboot FOTA, Watchdog & Anti-Rollback Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Factory Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box" style={{ borderColor: activeSlot === 'A' ? 'var(--ok)' : undefined }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span className="panel-box-title" style={{ margin: 0, textTransform: 'none' }}>
              Flash Bank 0 — Slot A
            </span>
            {activeSlot === 'A' && <span className="status-pill status-pill--active">ACTIVE</span>}
          </div>
          <div className="mono" style={{ fontSize: '0.84rem' }}>
            v{slotA.version}.0 · sec_cnt={slotA.secCounter} · magic={slotA.magic}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Signature: {slotA.sigValid ? 'VALID (Ed25519)' : 'INVALID'}
          </div>
        </div>

        <div className="panel-box" style={{ borderColor: activeSlot === 'B' ? 'var(--ok)' : undefined }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span className="panel-box-title" style={{ margin: 0, textTransform: 'none' }}>
              Flash Bank 1 — Slot B
            </span>
            {activeSlot === 'B' && <span className="status-pill status-pill--active">ACTIVE</span>}
          </div>
          <div className="mono" style={{ fontSize: '0.84rem' }}>
            {slotB.version === 0
              ? 'EMPTY (erased 0xFF)'
              : `v${slotB.version}.0 · sec_cnt=${slotB.secCounter} · magic=${slotB.magic}`}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
            eFuse min_sec_counter = <strong className="mono">{minSecCounter}</strong>
          </div>
        </div>
      </div>

      <div className="panel-box" style={{ marginBottom: '0.75rem' }}>
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          1. Stage Firmware or Inject Faults
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.55rem' }}>
          <button type="button" className="step-btn primary" onClick={() => stageUpdate(2, 11, true)}>
            <Upload size={13} /> Stage Signed v2.0 (sec=11)
          </button>
          <button type="button" className="step-btn" onClick={() => stageUpdate(2, 11, false)}>
            Stage Tampered v2.0 (Bad Sig)
          </button>
          <button type="button" className="step-btn" onClick={() => stageUpdate(1, 9, true)}>
            Attempt Rollback v1.0 (sec=9)
          </button>
          <button type="button" className="step-btn" onClick={simulatePowerCutDuringDownload}>
            <PowerOff size={13} /> Cut Power Mid-Write
          </button>
        </div>

        <div className="panel-box-title" style={{ textTransform: 'none', marginTop: '0.6rem' }}>
          2. Reboot & Execute Self-Test Under Independent Watchdog (IWDG)
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
          <button type="button" className="step-btn primary" onClick={rebootIntoMcuboot}>
            Reboot → Run MCUboot
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={bootState !== 'BOOTING_V2'}
            onClick={runSelfTestAndBoot}
          >
            <ShieldCheck size={13} /> Run v2.0 Self-Test
          </button>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={watchdogFeed}
              onChange={(e) => setWatchdogFeed(e.target.checked)}
            />
            <span>v2.0 feeds IWDG and calls confirm()</span>
          </label>
        </div>
      </div>

      <div
        ref={statusRef}
        className={`lab-banner ${
          bootState === 'ROLLED_BACK_V1'
            ? 'lab-banner--warn'
            : bootState === 'CONFIRMED_V2' || bootState === 'STABLE_V1'
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ marginBottom: '0.65rem', fontSize: '0.83rem' }}
      >
        <strong>FSM State:</strong> <span className="mono">{bootState}</span> — Active Bank:{' '}
        <strong className="mono">Slot {activeSlot}</strong>
      </div>

      <div className="panel-box">
        <div className="panel-box-title" style={{ textTransform: 'none' }}>Bootloader & Watchdog Event Log</div>
        <div style={{ display: 'grid', gap: '0.28rem' }}>
          {log.map((line, i) => (
            <div
              key={`${line}-${i}`}
              className="mono"
              style={{
                fontSize: '0.75rem',
                color: i === 0 ? 'var(--text)' : 'var(--text-muted)',
                fontWeight: i === 0 ? 600 : 400,
              }}
            >
              {i === 0 ? '▸ ' : '  '}
              {line}
            </div>
          ))}
        </div>
      </div>
    </CustomLab>
  );
}
