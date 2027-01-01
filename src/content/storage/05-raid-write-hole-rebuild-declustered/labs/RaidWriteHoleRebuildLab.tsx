import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, HardDrive, Play, RotateCcw, ShieldCheck, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'writehole' | 'rebuild';
type RaidKind = 'raid5' | 'raid6';
type ProtectionKind = 'none' | 'journal' | 'cow';
type StepId = 0 | 1 | 2 | 3 | 4;

interface StripeState {
  d0: string;
  d1: string;
  d2: string;
  p: string;
  q: string;
  d1Failed: boolean;
  reconstructedD1: string | null;
  corrupted: boolean;
  journalSaved: boolean;
  cowOldStripeIntact: boolean;
  banner: string;
  bannerTone: 'default' | 'ok' | 'warn' | 'danger';
}

const INITIAL_STRIPE: StripeState = {
  d0: '0x12',
  d1: '0x44',
  d2: '0x09',
  p: '0x5F', // 0x12 ^ 0x44 ^ 0x09 = 0x5F
  q: '0xBE', // 0x12 ^ (0x02*0x44=0x88) ^ (0x04*0x09=0x24) = 0xBE in GF(2^8) mod 0x11d
  d1Failed: false,
  reconstructedD1: null,
  corrupted: false,
  journalSaved: false,
  cowOldStripeIntact: false,
  banner: 'Healthy Stripe #42: P = D0 ⊕ D1 ⊕ D2 = 0x12 ⊕ 0x44 ⊕ 0x09 = 0x5F. New write wants D0 := 0xFE.',
  bannerTone: 'default',
};

export function RaidWriteHoleRebuildLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('writehole');

  // Tab 1: Write Hole Tracer
  const [raidKind, setRaidKind] = useState<RaidKind>('raid5');
  const [protection, setProtection] = useState<ProtectionKind>('none');
  const [step, setStep] = useState<StepId>(0);
  const [stripe, setStripe] = useState<StripeState>(INITIAL_STRIPE);

  // Tab 2: Rebuild & URE Simulator
  const [driveTb, setDriveTb] = useState<number>(20);
  const [totalDrives, setTotalDrives] = useState<number>(60);
  const [rebuildParity, setRebuildParity] = useState<RaidKind>('raid5');
  const [ureExp, setUreExp] = useState<14 | 15>(14);
  const [arch, setArch] = useState<'single-spare' | 'declustered'>('single-spare');

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-raid-flash="true"]',
        { scale: 0.98, boxShadow: '0 0 0 2px var(--danger)' },
        { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [step, stripe.corrupted, tab, reducedMotion]);

  const resetTracer = (nextRaid = raidKind, nextProt = protection) => {
    setRaidKind(nextRaid);
    setProtection(nextProt);
    setStep(0);
    setStripe(INITIAL_STRIPE);
  };

  const advanceWriteHole = (nextStep: StepId) => {
    setStep(nextStep);
    if (nextStep === 1) {
      setStripe({
        ...INITIAL_STRIPE,
        journalSaved: protection === 'journal',
        cowOldStripeIntact: protection === 'cow',
        banner:
          protection === 'cow'
            ? 'CoW Full-Stripe (RAID-Z): Allocates fresh blocks for D0_new=0xFE, D1=0x44, D2=0x09, P_new=0xB3 (0xFE^0x44^0x09). Old stripe #42 stays untouched!'
            : protection === 'journal'
            ? 'RMW + Journal: Reads old D0 (0x12) & old P (0x5F), writes intent + new parity delta to NVRAM/journal before touching stripe #42.'
            : 'RMW Read Phase: Reads old D0 (0x12) & old P (0x5F). Computes P_new = 0x5F ⊕ 0x12 ⊕ 0xFE = 0xB3.',
        bannerTone: 'default',
      });
    } else if (nextStep === 2) {
      if (protection === 'cow') {
        setStripe({
          ...INITIAL_STRIPE,
          cowOldStripeIntact: true,
          banner:
            'POWER LOSS mid-TXG! New CoW blocks never committed to the uberblock/root pointer. On reboot, array cleanly points to intact Stripe #42 (D0=0x12, P=0x5F)!',
          bannerTone: 'ok',
        });
      } else if (protection === 'journal') {
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0x5F (STALE)',
          journalSaved: true,
          banner:
            'POWER LOSS after D0=0xFE hit disk, BEFORE P=0xB3 flushed! On reboot, write-intent journal replays P_new=0xB3 and closes the write hole!',
          bannerTone: 'warn',
        });
      } else {
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0x5F (STALE)',
          banner:
            'POWER LOSS WRITE HOLE! D0=0xFE persisted to platter, but P remained stale (0x5F)! OS reboots normally with silent parity mismatch.',
          bannerTone: 'danger',
        });
      }
    } else if (nextStep === 3) {
      if (protection === 'cow') {
        setStripe({
          ...INITIAL_STRIPE,
          d1Failed: true,
          cowOldStripeIntact: true,
          banner: 'Reboot complete (old Stripe #42 intact). Now Disk 1 (D1) suffers a total mechanical failure!',
          bannerTone: 'warn',
        });
      } else if (protection === 'journal') {
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0xB3 (REPLAYED)',
          d1Failed: true,
          journalSaved: true,
          banner: 'Journal replayed P=0xB3 on boot. Later, Disk 1 (D1) fails completely!',
          bannerTone: 'warn',
        });
      } else {
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0x5F (STALE)',
          d1Failed: true,
          banner: 'Weeks later, Disk 1 (D1) fails! Array enters degraded mode and starts XOR rebuild from surviving disks...',
          bannerTone: 'danger',
        });
      }
    } else if (nextStep === 4) {
      if (protection === 'cow') {
        setStripe({
          ...INITIAL_STRIPE,
          d1Failed: true,
          reconstructedD1: '0x44 (EXACT)',
          corrupted: false,
          cowOldStripeIntact: true,
          banner: 'Rebuild computes D1 = 0x5F ⊕ 0x12 ⊕ 0x09 = 0x44. Zero silent corruption because CoW never overwrote in place!',
          bannerTone: 'ok',
        });
      } else if (protection === 'journal') {
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0xB3 (REPLAYED)',
          d1Failed: true,
          reconstructedD1: '0x44 (EXACT)',
          corrupted: false,
          journalSaved: true,
          banner: 'Rebuild computes D1 = 0xB3 ⊕ 0xFE ⊕ 0x09 = 0x44. Exact recovery! The journal prevented the write hole.',
          bannerTone: 'ok',
        });
      } else {
        // 0x5F ^ 0xFE ^ 0x09 = 0xA8 != 0x44 !!
        setStripe({
          ...INITIAL_STRIPE,
          d0: '0xFE',
          p: '0x5F (STALE)',
          d1Failed: true,
          reconstructedD1: '0xA8 (CORRUPT!)',
          corrupted: true,
          banner:
            'SILENT DATA CORRUPTION! Rebuild computes D1 = P_stale (0x5F) ⊕ D0_new (0xFE) ⊕ D2 (0x09) = 0xA8 instead of 0x44 — with NO I/O error!',
          bannerTone: 'danger',
        });
      }
    }
  };

  // Tab 2: Rebuild & URE math
  const rebuildStats = useMemo(() => {
    const spindleWriteMBs = 200; // sequential HDD sustain
    const stripeWidth = 10; // e.g. 8+2 or 9+1 representative stripe width
    const totalDataReadTB = arch === 'single-spare' ? (stripeWidth - 1) * driveTb : driveTb;
    // Actually in single-spare RAID-5/6 of width W, you read (W-1)*driveTb and write driveTb to 1 spare at 200 MB/s
    // In declustered parity across N drives, all N-1 survivors share writing driveTb in parallel!
    const writeBandwidthMBs =
      arch === 'single-spare'
        ? spindleWriteMBs
        : Math.min((totalDrives - 1) * spindleWriteMBs * 0.72, (totalDrives - 1) * 145);
    const totalBytesToWrite = driveTb * 1e12;
    const rebuildSeconds = totalBytesToWrite / (writeBandwidthMBs * 1e6);
    const rebuildHours = rebuildSeconds / 3600;

    // Bits read across surviving drives to reconstruct 1 failed drive in a W-wide stripe
    // (W-1) * driveTb TB read = (stripeWidth - 1) * driveTb * 8e12 bits
    const bitsRead = (stripeWidth - 1) * driveTb * 8e12;
    const ureProb = Math.pow(10, -ureExp);
    // P(>=1 URE during rebuild) = 1 - exp(-bitsRead * ureProb)
    const pUrePct = (1 - Math.exp(-bitsRead * ureProb)) * 100;

    // Notice RAID-5 + URE = immediate stripe loss! RAID-6 survives single URE.
    const fatalUreRiskPct = rebuildParity === 'raid5' ? pUrePct : pUrePct * 0.04;

    return {
      writeBandwidthMBs: Math.round(writeBandwidthMBs),
      rebuildHours,
      totalDataReadTB,
      bitsReadSci: `${(bitsRead / 1e15).toFixed(2)} × 10¹⁵`,
      pUrePct,
      fatalUreRiskPct,
    };
  }, [driveTb, totalDrives, rebuildParity, ureExp, arch]);

  return (
    <CustomLab
      title="RAID Write-Hole Crash Tracer & Declustered Rebuild Simulator"
      badge="Consistency + Reliability"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'writehole' ? 'active' : ''}`}
            onClick={() => setTab('writehole')}
          >
            <AlertTriangle size={13} /> Part A: Crash Write Hole
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'rebuild' ? 'active' : ''}`}
            onClick={() => setTab('rebuild')}
          >
            <HardDrive size={13} /> Part B: URE Cliff & Declustered
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'writehole' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${raidKind === 'raid5' ? 'active' : ''}`}
                  onClick={() => resetTracer('raid5', protection)}
                >
                  RAID-5 (P)
                </button>
                <button
                  type="button"
                  className={`step-btn ${raidKind === 'raid6' ? 'active' : ''}`}
                  onClick={() => resetTracer('raid6', protection)}
                >
                  RAID-6 (P+Q)
                </button>
              </div>

              <div className="prim-controls">
                {(
                  [
                    { id: 'none', label: 'Unprotected In-Place' },
                    { id: 'journal', label: 'Write-Intent Journal' },
                    { id: 'cow', label: 'RAID-Z CoW TXG' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`step-btn ${protection === p.id ? 'primary' : ''}`}
                    onClick={() => resetTracer(raidKind, p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="step-pills">
              {[
                { id: 0 as StepId, label: '0. Clean Stripe' },
                { id: 1 as StepId, label: '1. Issue Write (D0:=0xFE)' },
                { id: 2 as StepId, label: '2. Inject Power Crash!' },
                { id: 3 as StepId, label: '3. Reboot & Fail Disk D1' },
                { id: 4 as StepId, label: '4. Reconstruct D1' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`step-pill ${step === s.id ? 'active' : ''}`}
                  onClick={() => advanceWriteHole(s.id)}
                >
                  {s.label}
                </button>
              ))}
              <button
                type="button"
                className="step-btn"
                onClick={() => advanceWriteHole(Math.min(4, step + 1) as StepId)}
                disabled={step === 4}
              >
                <Play size={13} /> Next Step
              </button>
              <button type="button" className="step-btn" onClick={() => resetTracer()}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${raidKind === 'raid6' ? 5 : 4}, minmax(0, 1fr))`,
                gap: '0.6rem',
              }}
            >
              {[
                { name: 'Disk 0 (D0)', val: stripe.d0, changed: stripe.d0 !== '0x12', failed: false },
                {
                  name: 'Disk 1 (D1)',
                  val: stripe.reconstructedD1 ? stripe.reconstructedD1 : stripe.d1Failed ? 'DEAD DISK' : stripe.d1,
                  changed: stripe.corrupted,
                  failed: stripe.d1Failed,
                },
                { name: 'Disk 2 (D2)', val: stripe.d2, changed: false, failed: false },
                { name: 'Parity (P)', val: stripe.p, changed: stripe.p.includes('STALE'), failed: false },
                ...(raidKind === 'raid6'
                  ? [{ name: 'Syndrome (Q)', val: stripe.p.includes('STALE') ? '0xBE (STALE)' : stripe.q, changed: stripe.p.includes('STALE'), failed: false }]
                  : []),
              ].map((disk) => (
                <div
                  key={disk.name}
                  data-raid-flash={disk.failed || disk.changed ? 'true' : 'false'}
                  className="panel-box"
                  style={{
                    minWidth: 0,
                    borderTop: `3px solid ${
                      disk.failed
                        ? stripe.corrupted
                          ? 'var(--danger)'
                          : stripe.reconstructedD1
                          ? 'var(--ok)'
                          : 'var(--warn)'
                        : disk.changed
                        ? 'var(--danger)'
                        : 'var(--accent)'
                    }`,
                  }}
                >
                  <div className="panel-box-title">{disk.name}</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color: disk.changed || (disk.failed && !stripe.reconstructedD1) ? 'var(--danger)' : stripe.reconstructedD1 && disk.failed ? 'var(--ok)' : 'var(--text)',
                    }}
                  >
                    {disk.val}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`lab-banner ${
                stripe.bannerTone === 'danger'
                  ? 'lab-banner--danger'
                  : stripe.bannerTone === 'warn'
                  ? 'lab-banner--warn'
                  : stripe.bannerTone === 'ok'
                  ? 'lab-banner--ok'
                  : ''
              }`}
              style={{ margin: 0 }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.83rem' }}>
                {stripe.bannerTone === 'ok' ? (
                  <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <Zap size={16} style={{ color: stripe.bannerTone === 'danger' ? 'var(--danger)' : 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                )}
                <div>{stripe.banner}</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${arch === 'single-spare' ? 'primary' : ''}`}
                  onClick={() => setArch('single-spare')}
                >
                  Traditional (1 Hot Spare)
                </button>
                <button
                  type="button"
                  className={`step-btn ${arch === 'declustered' ? 'primary' : ''}`}
                  onClick={() => setArch('declustered')}
                >
                  Declustered Parity (dRAID)
                </button>
              </div>

              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>HDD:</span>
                {[4, 12, 20, 30].map((tb) => (
                  <button
                    key={tb}
                    type="button"
                    className={`step-btn ${driveTb === tb ? 'active' : ''}`}
                    onClick={() => setDriveTb(tb)}
                  >
                    {tb} TB
                  </button>
                ))}
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>N:</span>
                {[12, 24, 60, 100].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`step-btn ${totalDrives === n ? 'active' : ''}`}
                    onClick={() => setTotalDrives(n)}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  className={`step-btn ${rebuildParity === 'raid5' ? 'active' : ''}`}
                  onClick={() => setRebuildParity('raid5')}
                >
                  RAID-5
                </button>
                <button
                  type="button"
                  className={`step-btn ${rebuildParity === 'raid6' ? 'active' : ''}`}
                  onClick={() => setRebuildParity('raid6')}
                >
                  RAID-6
                </button>
                <button
                  type="button"
                  className={`step-btn ${ureExp === 14 ? 'active' : ''}`}
                  onClick={() => setUreExp(ureExp === 14 ? 15 : 14)}
                >
                  URE: 10⁻{ureExp}
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Rebuild Write Bandwidth</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: arch === 'declustered' ? 'var(--ok)' : 'var(--danger)' }}>
                  {rebuildStats.writeBandwidthMBs >= 1000
                    ? `${(rebuildStats.writeBandwidthMBs / 1000).toFixed(2)} GB/s`
                    : `${rebuildStats.writeBandwidthMBs} MB/s`}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {arch === 'single-spare' ? 'Bottlenecked by 1 spare spindle' : `Distributed across ${totalDrives - 1} drives`}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Rebuild Time</div>
                <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: rebuildStats.rebuildHours > 8 ? 'var(--danger)' : 'var(--ok)' }}>
                  {rebuildStats.rebuildHours >= 1
                    ? `${rebuildStats.rebuildHours.toFixed(1)} hrs`
                    : `${Math.round(rebuildStats.rebuildHours * 60)} min`}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Vulnerability window
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Bits Read During Rebuild</div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  {rebuildStats.bitsReadSci}
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  P(&ge;1 URE) = {rebuildStats.pUrePct.toFixed(1)}%
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Fatal Rebuild Failure Risk</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: rebuildStats.fatalUreRiskPct > 10 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {rebuildStats.fatalUreRiskPct.toFixed(1)}%
                </div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {rebuildParity === 'raid5' ? '1 URE kills RAID-5 stripe!' : 'RAID-6 Q survives single URE'}
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                rebuildParity === 'raid5' && rebuildStats.fatalUreRiskPct > 20
                  ? 'lab-banner--danger'
                  : arch === 'declustered'
                  ? 'lab-banner--ok'
                  : 'lab-banner--warn'
              }`}
              style={{ margin: 0 }}
            >
              <div style={{ fontSize: '0.82rem' }}>
                <strong>Engineering Verdict:</strong>{' '}
                {arch === 'single-spare'
                  ? `A ${driveTb} TB single-spare rebuild stalls at ${rebuildStats.writeBandwidthMBs} MB/s for ${rebuildStats.rebuildHours.toFixed(
                      1
                    )} hours. `
                  : `Declustered parity spreads spare capacity across all ${totalDrives} drives, scaling rebuild to ${(
                      rebuildStats.writeBandwidthMBs / 1000
                    ).toFixed(2)} GB/s (${(rebuildStats.rebuildHours * 60).toFixed(0)} min). `}
                {rebuildParity === 'raid5'
                  ? `With URE = 10⁻${ureExp}, hitting an unrecoverable sector across ${rebuildStats.bitsReadSci} bits has a ${rebuildStats.pUrePct.toFixed(
                      1
                    )}% chance — fatally corrupting RAID-5!`
                  : `RAID-6 dual parity absorbs a single URE mid-rebuild, while declustered parity shrinks the window where a 2nd/3rd disk could die.`}
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
