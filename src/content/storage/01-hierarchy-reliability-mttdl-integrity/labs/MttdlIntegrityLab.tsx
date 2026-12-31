import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Scheme = 'raid5' | 'raid6' | 'mirror3';
type UreTier = '1e-14' | '1e-15' | '1e-16';
type FaultKind = 'clean' | 'bitrot' | 'misdirected' | 'torn' | 'phantom';

const URE_LABELS: Record<UreTier, { rate: number; label: string }> = {
  '1e-14': { rate: 1e-14, label: '10⁻¹⁴ (Consumer SATA)' },
  '1e-15': { rate: 1e-15, label: '10⁻¹⁵ (Enterprise SAS/HDD)' },
  '1e-16': { rate: 1e-16, label: '10⁻¹⁶ (Enterprise NVMe)' },
};

function formatYears(years: number): string {
  if (!Number.isFinite(years) || years > 1e12) return '> 10¹² yr';
  if (years >= 1e9) return `${(years / 1e9).toFixed(2)}B yr`;
  if (years >= 1e6) return `${(years / 1e6).toFixed(2)}M yr`;
  if (years >= 1e3) return `${(years / 1e3).toFixed(1)}K yr`;
  if (years >= 10) return `${years.toFixed(1)} yr`;
  return `${years.toFixed(2)} yr`;
}

interface PiCheckState {
  fault: FaultKind;
  expectedLba: string;
  actualLbaOnMedia: string;
  payloadSummary: string;
  storedGuard: string;
  computedGuard: string;
  storedRef: string;
  parentBlockPtrHash: string;
  actualPayloadHash: string;
  guardPass: boolean;
  refPass: boolean;
  parentMerklePass: boolean;
  diagnosis: string;
  tone: 'ok' | 'warn' | 'danger';
}

function buildPiState(fault: FaultKind): PiCheckState {
  const expectedLba = '0x0004_102A';
  switch (fault) {
    case 'clean':
      return {
        fault,
        expectedLba,
        actualLbaOnMedia: '0x0004_102A',
        payloadSummary: '4096 B (gen=84, tx=9021)',
        storedGuard: '0x9C4F',
        computedGuard: '0x9C4F',
        storedRef: '0x0004_102A',
        parentBlockPtrHash: '0x7E3A_19B0',
        actualPayloadHash: '0x7E3A_19B0',
        guardPass: true,
        refPass: true,
        parentMerklePass: true,
        diagnosis:
          'All three integrity layers agree: Guard CRC matches payload, Reference Tag matches target LBA, and parent block-pointer hash matches.',
        tone: 'ok',
      };
    case 'bitrot':
      return {
        fault,
        expectedLba,
        actualLbaOnMedia: '0x0004_102A',
        payloadSummary: '4096 B (1 bit flipped at byte 1842)',
        storedGuard: '0x9C4F',
        computedGuard: '0x2B18',
        storedRef: '0x0004_102A',
        parentBlockPtrHash: '0x7E3A_19B0',
        actualPayloadHash: '0xD411_804C',
        guardPass: false,
        refPass: true,
        parentMerklePass: false,
        diagnosis:
          'CAUGHT BY T10-PI GUARD TAG: Media bit-rot flipped a bit after the PI tag was generated. HBA/kernel rejects read with EILSEQ before corrupted bytes reach app RAM.',
        tone: 'warn',
      };
    case 'misdirected':
      return {
        fault,
        expectedLba,
        actualLbaOnMedia: '0x0004_1099 (wrong LBA!)',
        payloadSummary: '4096 B (valid bytes belonging to LBA 0x0004_1099)',
        storedGuard: '0x5A02',
        computedGuard: '0x5A02',
        storedRef: '0x0004_1099',
        parentBlockPtrHash: '0x7E3A_19B0',
        actualPayloadHash: '0x1102_AA3E',
        guardPass: true,
        refPass: false,
        parentMerklePass: false,
        diagnosis:
          'GUARD CRC ALONE WOULD MISS THIS! Payload + Guard are internally consistent for LBA 0x0004_1099, but Reference Tag (0x0004_1099 ≠ 0x0004_102A) exposes the misdirected write.',
        tone: 'warn',
      };
    case 'torn':
      return {
        fault,
        expectedLba,
        actualLbaOnMedia: '0x0004_102A',
        payloadSummary: '2048 B new (tx=9022) + 2048 B old (tx=9021)',
        storedGuard: '0xE811',
        computedGuard: '0x4F7C',
        storedRef: '0x0004_102A',
        parentBlockPtrHash: '0x99F0_221D',
        actualPayloadHash: '0x00BC_77E2',
        guardPass: false,
        refPass: true,
        parentMerklePass: false,
        diagnosis:
          'CAUGHT BY T10-PI GUARD TAG: Power loss tore a 4KiB write mid-sector on 512e media. New Guard CRC does not match mixed old/new half-sectors.',
        tone: 'warn',
      };
    case 'phantom':
      return {
        fault,
        expectedLba,
        actualLbaOnMedia: '0x0004_102A',
        payloadSummary: '4096 B STALE (gen=83, tx=9020) — write silently dropped!',
        storedGuard: '0x31D4',
        computedGuard: '0x31D4',
        storedRef: '0x0004_102A',
        parentBlockPtrHash: '0x7E3A_19B0 (expects gen=84)',
        actualPayloadHash: '0x448E_019F (gen=83)',
        guardPass: true,
        refPass: true,
        parentMerklePass: false,
        diagnosis:
          'T10-PI BLIND SPOT — CAUGHT ONLY BY PARENT MERKLE CHECKSUM! Drive silently dropped the write of gen=84, leaving old gen=83 with its valid Guard & Ref Tag intact. Only a parent-stored hash (ZFS/Btrfs) detects the phantom write.',
        tone: 'danger',
      };
  }
}

export function MttdlIntegrityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'mttdl' | 'pi'>('mttdl');
  const [scheme, setScheme] = useState<Scheme>('raid5');
  const [drives, setDrives] = useState(12);
  const [capacityTb, setCapacityTb] = useState(18);
  const [afrPct, setAfrPct] = useState(1.5);
  const [rebuildMbps, setRebuildMbps] = useState(150);
  const [ureTier, setUreTier] = useState<UreTier>('1e-14');
  const [corrFactor, setCorrFactor] = useState(1);

  const [fault, setFault] = useState<FaultKind>('clean');
  const [rev, setRev] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || rev === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-pi-card]',
        { y: 6, opacity: 0.7 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [rev, reducedMotion]);

  const metrics = useMemo(() => {
    const HOURS_PER_YEAR = 8760;
    const lambdaPerHr = (afrPct / 100) / HOURS_PER_YEAR;
    const capBytes = capacityTb * 1e12;
    const rebuildHours = capBytes / (rebuildMbps * 1e6 * 3600);
    const muPerHr = 1 / Math.max(rebuildHours, 0.01);

    let mttdlHours: number;
    let survivingReadDrives: number;

    if (scheme === 'raid5') {
      survivingReadDrives = Math.max(1, drives - 1);
      mttdlHours = muPerHr / (drives * (drives - 1) * Math.pow(lambdaPerHr, 2) * corrFactor);
    } else if (scheme === 'raid6') {
      survivingReadDrives = Math.max(1, drives - 2);
      mttdlHours =
        Math.pow(muPerHr, 2) /
        (drives * (drives - 1) * (drives - 2) * Math.pow(lambdaPerHr, 3) * corrFactor);
    } else {
      // 3-way mirror (n=3 replicas; needs 3 failures before repair completes)
      survivingReadDrives = 1;
      mttdlHours = Math.pow(muPerHr, 2) / (3 * 2 * 1 * Math.pow(lambdaPerHr, 3) * corrFactor);
    }

    const mttdlYears = mttdlHours / HOURS_PER_YEAR;
    const ureRate = URE_LABELS[ureTier].rate;
    const bitsRead = survivingReadDrives * capBytes * 8;
    // 1 - exp(-bitsRead * ureRate) avoids floating-point underflow near 1 - p
    const pUre = 1 - Math.exp(-bitsRead * ureRate);

    // Fleet 5-year failure probability across 1,000 arrays from Markov DL alone
    const fleet5YrMarkov = 1 - Math.exp((-1000 * 5) / Math.max(mttdlYears, 1e-6));

    // Effective data-loss rate factoring URE during rebuild of degraded array
    // First-drive failure rate across array = drives * lambdaPerHr
    const pUrePerYearPerArray = drives * (afrPct / 100) * pUre;

    return {
      rebuildHours,
      mttdlYears,
      pUre,
      fleet5YrMarkov,
      pUrePerYearPerArray,
      bitsReadTb: (survivingReadDrives * capacityTb),
    };
  }, [scheme, drives, capacityTb, afrPct, rebuildMbps, ureTier, corrFactor]);

  const piState = useMemo(() => buildPiState(fault), [fault]);

  const riskBannerTone =
    metrics.pUre > 0.25 && scheme === 'raid5'
      ? 'lab-banner--danger'
      : metrics.pUre > 0.05 || metrics.mttdlYears < 10000
      ? 'lab-banner--warn'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="Reliability Math (MTTDL + URE) & T10-PI End-to-End Integrity Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'mttdl' ? 'active' : ''}`}
            onClick={() => setTab('mttdl')}
          >
            1. Markov MTTDL &amp; URE
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'pi' ? 'active' : ''}`}
            onClick={() => setTab('pi')}
          >
            2. T10-PI Silent Corruption
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setScheme('raid5');
              setDrives(12);
              setCapacityTb(18);
              setAfrPct(1.5);
              setRebuildMbps(150);
              setUreTier('1e-14');
              setCorrFactor(1);
              setFault('clean');
              setRev((r) => r + 1);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef}>
        {tab === 'mttdl' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Array &amp; Media Parameters</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {(
                      [
                        ['raid5', 'RAID-5 (1 Parity)'],
                        ['raid6', 'RAID-6 (2 Parity)'],
                        ['mirror3', '3-Way Mirror'],
                      ] as [Scheme, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`step-btn ${scheme === id ? 'primary' : ''}`}
                        onClick={() => setScheme(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {scheme !== 'mirror3' && (
                    <label className="slider-control">
                      <span>
                        Array Width (<em>n</em> drives): <strong className="mono">{drives}</strong>
                      </span>
                      <input
                        type="range"
                        min={scheme === 'raid6' ? 4 : 3}
                        max={24}
                        step={1}
                        value={drives}
                        onChange={(e) => setDrives(Number(e.target.value))}
                      />
                    </label>
                  )}

                  <label className="slider-control">
                    <span>
                      Drive Capacity: <strong className="mono">{capacityTb} TB</strong>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={24}
                      step={2}
                      value={capacityTb}
                      onChange={(e) => setCapacityTb(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Annualized Failure Rate (AFR):{' '}
                      <strong className="mono">{afrPct.toFixed(1)}%</strong>
                    </span>
                    <input
                      type="range"
                      min={0.3}
                      max={5.0}
                      step={0.1}
                      value={afrPct}
                      onChange={(e) => setAfrPct(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Rebuild Throughput:{' '}
                      <strong className="mono">{rebuildMbps} MB/s</strong>
                    </span>
                    <input
                      type="range"
                      min={50}
                      max={400}
                      step={25}
                      value={rebuildMbps}
                      onChange={(e) => setRebuildMbps(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">URE &amp; Correlation Stressors</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                      Unrecoverable Read Error (URE) Rate:
                    </div>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {(Object.keys(URE_LABELS) as UreTier[]).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          className={`step-btn ${ureTier === tier ? 'active' : ''}`}
                          onClick={() => setUreTier(tier)}
                        >
                          {URE_LABELS[tier].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                      Correlated Failure Multiplier (<em>α</em>):
                    </div>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {[
                        [1, '1× Independent'],
                        [5, '5× Rack/Batch'],
                        [20, '20× Rebuild Storm'],
                      ].map(([val, lbl]) => (
                        <button
                          key={val}
                          type="button"
                          className={`step-btn ${corrFactor === val ? 'active' : ''}`}
                          onClick={() => setCorrFactor(Number(val))}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    className="kv-list"
                    style={{
                      marginTop: '0.25rem',
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="kv-row">
                      <span>Single-Drive Rebuild Window (T_rebuild)</span>
                      <strong className="mono">{metrics.rebuildHours.toFixed(1)} hr</strong>
                    </div>
                    <div className="kv-row">
                      <span>Markov MTTDL (Complete Drive Deaths)</span>
                      <strong className="mono">{formatYears(metrics.mttdlYears)}</strong>
                    </div>
                    <div className="kv-row">
                      <span>Bits Scanned Per Rebuild ({metrics.bitsReadTb} TB)</span>
                      <strong className="mono">
                        {(metrics.bitsReadTb * 8e12).toExponential(2)} bits
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>P(≥1 URE During Single Rebuild)</span>
                      <strong
                        className="mono"
                        style={{
                          color:
                            metrics.pUre > 0.25
                              ? 'var(--danger)'
                              : metrics.pUre > 0.05
                              ? 'var(--warn)'
                              : 'var(--ok)',
                        }}
                      >
                        {(metrics.pUre * 100).toFixed(1)}%
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>1,000-Array Fleet 5-Yr Markov Loss Prob</span>
                      <strong className="mono">
                        {(metrics.fleet5YrMarkov * 100).toFixed(2)}%
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`lab-banner ${riskBannerTone}`}>
              <div style={{ fontSize: '0.84rem' }}>
                {scheme === 'raid5' && metrics.pUre > 0.25 ? (
                  <>
                    <strong>RAID-5 URE Cliff:</strong> Even though Markov MTTDL looks comforting (
                    {formatYears(metrics.mttdlYears)}), scanning {metrics.bitsReadTb} TB during a{' '}
                    {metrics.rebuildHours.toFixed(1)}-hr rebuild gives a{' '}
                    <strong>{(metrics.pUre * 100).toFixed(1)}%</strong> chance of hitting an
                    unrecoverable sector! Switching to <strong>RAID-6</strong> survives a URE on
                    a second drive while rebuilding.
                  </>
                ) : scheme === 'raid6' ? (
                  <>
                    <strong>Dual-Parity Resilience:</strong> RAID-6 tolerates a full second drive
                    death or a URE encountered mid-rebuild ({metrics.rebuildHours.toFixed(1)} hr
                    exposure window). Notice how correlated failures (<em>α</em>={corrFactor}×)
                    directly divide MTTDL.
                  </>
                ) : (
                  <>
                    <strong>Array Summary:</strong> Rebuild takes{' '}
                    <strong>{metrics.rebuildHours.toFixed(1)} hr</strong>; P(URE) during rebuild is{' '}
                    <strong>{(metrics.pUre * 100).toFixed(2)}%</strong>.
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {(
                [
                  ['clean', 'Clean Sector Read'],
                  ['bitrot', 'Inject Bit-Rot (1-Bit Flip)'],
                  ['misdirected', 'Inject Misdirected Write'],
                  ['torn', 'Inject Torn 4KiB Write'],
                  ['phantom', 'Inject Phantom (Dropped) Write'],
                ] as [FaultKind, string][]
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  className={`step-btn ${
                    fault === id ? (id === 'clean' ? 'primary' : 'danger-active') : ''
                  }`}
                  onClick={() => {
                    setFault(id);
                    setRev((r) => r + 1);
                  }}
                >
                  {id === 'clean' ? <ShieldCheck size={13} /> : <Zap size={13} />}
                  {lbl}
                </button>
              ))}
            </div>

            <div className="lab-grid-3" data-pi-card>
              <div className="panel-box">
                <div className="panel-box-title">1. Media Sector (4096B + 8B PI)</div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>Target LBA</span>
                    <span className="mono">{piState.expectedLba}</span>
                  </div>
                  <div className="kv-row">
                    <span>Media LBA</span>
                    <span className="mono">{piState.actualLbaOnMedia}</span>
                  </div>
                  <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                    <strong>Payload:</strong> {piState.payloadSummary}
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">2. T10-PI (DIF/DIX) Tag Check</div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>Guard Tag (16b CRC)</span>
                    <span
                      className="mono"
                      style={{ color: piState.guardPass ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {piState.storedGuard} vs {piState.computedGuard}{' '}
                      {piState.guardPass ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>Ref Tag (32b LBA)</span>
                    <span
                      className="mono"
                      style={{ color: piState.refPass ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {piState.storedRef} {piState.refPass ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>Drive/HBA Result</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          piState.guardPass && piState.refPass
                            ? 'var(--ok)'
                            : 'var(--danger)',
                      }}
                    >
                      {piState.guardPass && piState.refPass ? 'PI PASS (ACK)' : 'EILSEQ TRAP'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">3. FS Parent Merkle (ZFS/Btrfs)</div>
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span>Parent Ptr Hash</span>
                    <span className="mono">{piState.parentBlockPtrHash}</span>
                  </div>
                  <div className="kv-row">
                    <span>Observed Hash</span>
                    <span className="mono">{piState.actualPayloadHash}</span>
                  </div>
                  <div className="kv-row">
                    <span>End-to-End Verdict</span>
                    <strong
                      className="mono"
                      style={{
                        color: piState.parentMerklePass ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      {piState.parentMerklePass ? 'VERIFIED' : 'CORRUPTION CAUGHT'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className={`lab-banner lab-banner--${piState.tone}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                {piState.tone === 'ok' ? (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle
                    size={17}
                    style={{
                      color: piState.tone === 'danger' ? 'var(--danger)' : 'var(--warn)',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                )}
                <div>{piState.diagnosis}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
