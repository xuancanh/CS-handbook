import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { RaidWriteHoleRebuildLab } from './labs/RaidWriteHoleRebuildLab';

function DeclusteredVsTraditionalSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Traditional 1-Hot-Spare RAID rebuild bottlenecked at 200 MB/s on one spindle versus Declustered Parity spreading parity and spare slices across all N drives for O(N) rebuild bandwidth"
    >
      {/* Left: Traditional 1-Spare */}
      <rect x="14" y="10" width="386" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="207" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Traditional RAID + 1 Idle Hot Spare (O(1) Write)
      </text>
      <text x="207" y="46" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        20 TB HDD at 200 MB/s → ~27.8 hours (1.15 days!) exposed
      </text>

      {['D0', 'D1', 'D2', 'DEAD', 'P'].map((lbl, idx) => (
        <g key={lbl}>
          <rect
            x={26 + idx * 54}
            y="62"
            width="46"
            height="58"
            rx="5"
            fill={lbl === 'DEAD' ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
            stroke={lbl === 'DEAD' ? 'var(--danger)' : 'var(--border-strong)'}
          />
          <text
            x={49 + idx * 54}
            y="95"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={lbl === 'DEAD' ? 'var(--danger)' : 'var(--text)'}
          >
            {lbl}
          </text>
        </g>
      ))}
      {/* Hot spare */}
      <rect x="314" y="62" width="72" height="58" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="350" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        1 SPARE
      </text>
      <text x="350" y="102" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        200 MB/s cap
      </text>

      <rect x="26" y="134" width="360" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="206" y="153" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Single-Spindle Rebuild Bottleneck
      </text>
      <text x="206" y="169" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        All surviving disks throttle down to 1 spare&apos;s sequential write rate.
      </text>
      <text x="206" y="185" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Every hour spent rebuilding widens the 2nd-disk + URE death window!
      </text>

      {/* Right: Declustered Parity */}
      <rect x="418" y="10" width="388" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Declustered Parity / dRAID (O(N) Parallel Rebuild)
      </text>
      <text x="612" y="46" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Data, parity &amp; spare slices permuted across N = 60–100+ drives
      </text>

      {[0, 1, 2, 3, 4, 5].map((d) => {
        const isDead = d === 2;
        return (
          <g key={d}>
            <rect
              x={430 + d * 61}
              y="62"
              width="54"
              height="58"
              rx="5"
              fill={isDead ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={isDead ? 'var(--danger)' : 'var(--ok)'}
            />
            <text
              x={457 + d * 61}
              y="84"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isDead ? 'var(--danger)' : 'var(--ok)'}
            >
              {isDead ? 'DEAD' : `Drv ${d}`}
            </text>
            <text x={457 + d * 61} y="100" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {isDead ? '0 MB/s' : 'R+W Spare'}
            </text>
          </g>
        );
      })}

      <rect x="430" y="134" width="364" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="612" y="153" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Spare Pooling: All (N − 1) Drives Read &amp; Write in Parallel
      </text>
      <text x="612" y="169" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        60 drives × ~145 MB/s ≈ 8.5 GB/s aggregate → 20 TB rebuilt in ~39 min!
      </text>
      <text x="612" y="185" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Zero idle spare spindles: distributed spare slices speed normal I/O too.
      </text>
    </svg>
  );
}

export const rebuildCliffAndDeclusteredTopic: Topic = {
  id: 'rebuild-cliff-and-declustered',
  number: '5.3',
  title: 'The Multi-TiB Rebuild URE Cliff & Declustered Parity',
  summary:
    'Why RAID-5 fails mathematically on 20+ TB HDDs via Unrecoverable Read Errors (URE), how declustered parity (OpenZFS dRAID / Lustre) scales rebuilds O(N), 2024–2026 production recipes, and the interactive Chapter 5 Lab.',
  status: 'ready',
  sections: [
    {
      id: 'ure-cliff-and-declustered-sota',
      number: '5.3.1',
      title: 'Rebuild URE Math, Declustered Parity & Production Triage',
      depth: 'sota',
      summary:
        'Exact URE rebuild failure derivation, why 20 TB RAID-5 rebuilds hit a URE cliff, O(N) declustered parity & spare pooling architectures, ZFS dRAID & Lustre SOTA, and the interactive Chapter 5 Lab.',
      terms: ['URE', 'Rebuild Window', 'Rebuild Bottleneck', 'Declustered Parity', 'Spare Pooling', 'dRAID', 'ZFS dRAID', 'Lustre'],
      slides: [
        {
          id: 'multi-tib-ure-cliff',
          title: 'The Multi-TiB Rebuild URE Cliff: Why RAID-5 Fails on Large HDDs',
          subtitle: 'Reading 160+ TB of surviving bits during a 28-hour rebuild collides directly with 10⁻¹⁴–10⁻¹⁵ URE physics.',
          tag: 'Failure Cliff',
          fragments: 2,
          takeaway:
            'Rebuilding one 20 TB drive in an 8+1 RAID-5 stripe reads 1.28 × 10¹⁵ bits; at URE = 10⁻¹⁵, hitting ≥1 Unrecoverable Read Error has ~72.2% probability (99.9997% at 10⁻¹⁴), permanently killing the stripe!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Key Definitions Before the Math</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>URE (Unrecoverable Read Error):</strong> A physical sector whose magnetic/ECC bits cannot be
                    decoded even after controller retries—rated at{' '}
                    <span className="mono">10⁻¹⁴</span> (1 bad bit per <span className="mono">10¹⁴</span> bits read ≈ 12.5 TB)
                    on consumer SATA HDDs, and <span className="mono">10⁻¹⁵</span> (≈ 125 TB) on enterprise nearline HDDs.{' '}
                    <strong>Rebuild Window:</strong> Hours spent degraded while reconstructing a dead drive.
                  </p>
                </div>
              </Fragment>
              <Derivation
                title="Exact Probability of Hitting a URE During Single-Disk Rebuild"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Total Bits Read Across (W − 1) Surviving Drives',
                    tex: 'B_{\\text{read}} = (W - 1) \\times C_{\\text{TB}} \\times 8 \\times 10^{12}\\text{ bits}',
                    note: 'Variables: B_read = total bits read to reconstruct 1 dead disk; W = stripe width (total drives in RAID group); C_TB = capacity per drive in terabytes (1 TB = 8×10¹² bits). For W = 9 (8+1 RAID-5) and 20 TB HDDs: 8 × 20 × 8×10¹² = 1.28 × 10¹⁵ bits read.',
                  },
                  {
                    label: 'Binomial / Poisson Survival Model',
                    tex: 'P(\\ge 1\\text{ URE}) = 1 - (1 - \\mathrm{URE})^{B_{\\text{read}}} \\approx 1 - e^{-B_{\\text{read}} \\cdot \\mathrm{URE}}',
                    note: 'Variables: URE = per-bit unrecoverable error probability (10⁻¹⁵ enterprise, 10⁻¹⁴ consumer); e ≈ 2.71828; B_read · URE = expected number of bad sectors hit during rebuild.',
                  },
                  {
                    label: 'Evaluating 20 TB RAID-5 at URE = 10⁻¹⁵ vs. 10⁻¹⁴',
                    tex: '1 - e^{-1.28} \\approx 72.2\\% \\; (10^{-15}), \\qquad 1 - e^{-12.8} \\approx 99.9997\\% \\; (10^{-14})',
                    note: 'In RAID-5, hitting 1 URE during a degraded rebuild leaves 2 missing blocks in that stripe (dead disk + unreadable sector) → permanent data loss!',
                  },
                ]}
              />
              <Fragment index={2}>
                <MetricChart
                  title="Probability of ≥1 URE During Degraded Rebuild (8+1 Width, Enterprise URE = 10⁻¹⁵)"
                  defaultScale="linear"
                  items={[
                    { label: '1 TB HDD (2008 era)', sublabel: '6.4 × 10¹³ bits read', value: 6.2, displayValue: '6.2%', tone: 'ok' },
                    { label: '4 TB HDD', sublabel: '2.56 × 10¹⁴ bits read', value: 22.6, displayValue: '22.6%', tone: 'warn' },
                    { label: '12 TB HDD', sublabel: '7.68 × 10¹⁴ bits read', value: 53.6, displayValue: '53.6%', tone: 'danger' },
                    { label: '20 TB HDD', sublabel: '1.28 × 10¹⁵ bits read', value: 72.2, displayValue: '72.2%', tone: 'danger' },
                    { label: '30 TB HAMR HDD', sublabel: '1.92 × 10¹⁵ bits read', value: 85.3, displayValue: '85.3%', tone: 'danger' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the 5 bars of the <code>MetricChart</code> from top to bottom to see why capacity growth broke
                RAID-5 mathematically. Between 2008 and 2026, HDD capacity jumped <strong>20–30×</strong> (1 TB → 30 TB)
                while sequential transfer speed barely doubled (100 MB/s → ~260 MB/s) and the physical bit-error floor (
                <code>URE</code>) stayed pinned near <MathFormula tex="10^{-14}" /> to <MathFormula tex="10^{-15}" />:
              </p>
              <ul>
                <li>
                  <strong>1 TB (2008 era, green bar):</strong> Rebuilding 8 surviving 1 TB drives reads{' '}
                  <code>6.4 × 10¹³</code> bits—only a <code>6.2%</code> URE chance and a ~2.5-hour rebuild window.
                </li>
                <li>
                  <strong>20–30 TB (modern nearline, red bars):</strong> Reading <code>1.28–1.92 × 10¹⁵</code> bits drives
                  the URE collision chance to <strong>72.2%–85.3%</strong> even on enterprise drives, while stretching the
                  degraded window to <strong>~28+ hours</strong>!
                </li>
              </ul>
              <p>
                In <strong>RAID-6 (P+Q)</strong>, hitting a single URE during rebuild affects only that one 4 KiB sector,
                which dual parity <code>Q</code> recovers cleanly—leaving only the far rarer risk of a second full-disk
                death or dual-URE collision on the exact same stripe.
              </p>
            </>
          ),
        },
        {
          id: 'declustered-parity-architecture',
          title: 'Declustered Parity: Scaling Rebuilds O(N) Across Large Enclosures',
          subtitle: 'Eliminating the 1-spindle hot-spare Rebuild Bottleneck via Spare Pooling across 60–100+ drives.',
          tag: 'Declustered Parity',
          fragments: 2,
          takeaway:
            'Declustered parity replaces fixed k+m groups + 1 idle hot spare with Spare Pooling and permuted stripes across N drives—scaling aggregate rebuild bandwidth O(N) and shrinking per-drive work to O(k/N) so 28-hour rebuilds drop to ~39 minutes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DeclusteredVsTraditionalSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rebuild Bottleneck, Spare Pooling &amp; O(N) vs. O(N/k)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Rebuild Bottleneck:</strong> Traditional RAID writes all 20 TB onto{' '}
                        <strong>1 hot-spare spindle</strong> (~200 MB/s = <MathFormula tex="O(1)" /> write scaling),
                        leaving other vdevs idle.
                      </li>
                      <li>
                        <strong>Declustered Parity &amp; Spare Pooling:</strong> Permutes{' '}
                        <MathFormula tex="k+m" /> parity stripes (data + parity) and <span className="mono">s</span>{' '}
                        drives&apos; worth of <strong>distributed spare slices</strong> evenly across all{' '}
                        <MathFormula tex="N" /> drives in the enclosure.
                      </li>
                      <li>
                        <strong><MathFormula tex="O(N)" /> vs. <MathFormula tex="O(N/k)" /> Scaling:</strong> Aggregate
                        rebuild throughput scales as <MathFormula tex="O(N)" /> across all <span className="mono">N−1</span>{' '}
                        survivors, while <MathFormula tex="O(N/k)" /> independent groups rebuild in parallel—shrinking
                        each drive&apos;s load to <MathFormula tex="O(k/N)" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      ZFS dRAID &amp; Lustre HPC Production Deployments
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>ZFS dRAID (OpenZFS Distributed RAID):</strong> Command{' '}
                        <code>zpool create tank draid2:8d:60c:2s ...</code> builds a dual-parity (<code>draid2</code>)
                        declustered pool with 8 data chunks/group, 60 physical drives, and 2 distributed spares.
                      </li>
                      <li>
                        <strong>Lustre Parallel Filesystem:</strong> Exascale HPC clusters (e.g., Oak Ridge Frontier /
                        LLNL) run <strong>Lustre</strong> OSTs (Object Storage Targets) atop ZFS <code>dRAID</code> or
                        declustered RAID so 100-drive JBODs heal in minutes without stalling GPU compute checkpoints.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Rebuild Time Scaling Equation (Traditional vs. Declustered)</div>
                  <MathFormula
                    tex="T_{\text{trad}} = \frac{C}{B_{\text{spindle}}} \;\; \text{vs.} \;\; T_{\text{dRAID}} \approx \frac{C}{(N - 1) \cdot B_{\text{eff}}}"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    <strong>Variables:</strong> <span className="mono">C</span> = failed drive capacity (20 TB);{' '}
                    <span className="mono">B_spindle</span> = single hot-spare write speed (~200 MB/s →{' '}
                    <strong>27.8 hrs</strong>); <span className="mono">N</span> = enclosure drives (60);{' '}
                    <span className="mono">B_eff</span> = per-drive effective bandwidth sharing client I/O (~145 MB/s →{' '}
                    <strong>~39 min</strong>).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram above to see why traditional hot-sparing hits a wall even with
                RAID-6:
              </p>
              <ol>
                <li>
                  <strong>Left red box (Traditional RAID + 1 Idle Hot Spare):</strong> Imagine a 60-bay JBOD divided
                  into six 8+2 RAID-6 vdevs plus 2 idle hot spares. When <code>DEAD</code> fails in one vdev, only the
                  9 surviving drives in that vdev read data, and <strong>all 20 TB of writes funnel into 1 spare spindle</strong>{' '}
                  capped at 200 MB/s (~27.8 hours), while the other 50 drives sit idle.
                </li>
                <li>
                  <strong>Right green box (Declustered Parity / ZFS dRAID):</strong> Using a deterministic permutation
                  table (originally formalized via Balanced Incomplete Block Designs, BIBD, by Muntz &amp; Lui 1990),
                  every logical stripe spreads its <code>k+m</code> shards across a fresh subset of all 60 drives, and{' '}
                  <strong>Spare Pooling</strong> reserves 1/30th of each drive as distributed spare slices.
                </li>
                <li>
                  <strong>Why O(N) vs. O(N/k) matters:</strong> Across 60 drives with group width <code>k ≈ 10</code>,{' '}
                  <code>N/k ≈ 6</code> stripe groups can reconstruct in parallel without overlapping, while every
                  surviving drive absorbs only <code>1/59th</code> of the reconstructed data—accelerating aggregate
                  rebuild bandwidth <code>O(N)</code> from 200 MB/s to ~8.5 GB/s!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-raid-production-triage',
          title: 'Production Caveats & Staff Triage Recipes (dRAID, Scrubs & SMART)',
          subtitle: 'Avoiding dRAID small-block padding traps, scheduling patrol scrubs, and triaging degraded pools.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway:
            'OpenZFS dRAID trades variable-width RAID-Z stripes for fixed allocation slices (pair 4 KiB workloads with a special NVMe mirror vdev); combine sequential resilvering with weekly scrubs and SMART alerts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    dRAID Trade-Off: Fixed Allocation Padding
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Because <code>dRAID</code> permutes fixed-size group slices across drives, it uses{' '}
                    <strong>fixed-width allocation groups</strong> rather than narrow variable RAID-Z stripes. Writing
                    tiny 4 KiB blocks (e.g., 4K <code>zvol</code> block volumes with <code>ashift=12</code> sector
                    alignment) to a wide <code>draid2:8d</code> wastes parity padding unless you use{' '}
                    <code>recordsize=128K/1M</code> or offload metadata/small blocks to a{' '}
                    <strong>special NVMe mirror vdev</strong> (virtual device)!
                  </p>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Verified Production Diagnostics
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.55,
                      }}
                    >
                      zpool status -x -v<br />
                      zpool scrub tank<br />
                      cat /proc/mdstat<br />
                      mdadm --detail /dev/md0<br />
                      smartctl -a /dev/sda | grep -iE &apos;reallocated|pending|uncorrect&apos;
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Two-Step Resilver + Scrub Rule">
                In OpenZFS <code>dRAID</code>, sequential resilvering quickly copies raw physical group slices into the
                distributed spare space (bringing redundancy back to 100% in minutes), and then optionally runs a{' '}
                <strong>background scrub</strong> to verify end-to-end Merkle checksums. Never delay disk replacement
                after <code>Current_Pending_Sector</code> or <code>Offline_Uncorrectable</code> climbs in{' '}
                <code>smartctl</code> (SMART drive health telemetry)!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two operational panels above as a production SRE checklist:
              </p>
              <ul>
                <li>
                  <strong>Left panel (dRAID Fixed Allocation Padding):</strong> Regular <code>RAID-Z</code> shrinks a
                  stripe dynamically to 1 data + 1 parity sector for a 4 KiB block. <code>dRAID</code> fixes its stripe
                  group width (say <code>8d</code>) so permutation tables stay deterministic—meaning a lone 4 KiB write
                  must pad unused data slots with zeros, hurting space efficiency unless workloads use larger{' '}
                  <code>recordsize</code> or route small blocks/metadata to an NVMe mirror <code>special</code> vdev.
                </li>
                <li>
                  <strong>Right panel (CLI Triage):</strong> Run <code>zpool status -x -v</code> or{' '}
                  <code>cat /proc/mdstat</code> for instant pool health, schedule weekly/bi-weekly{' '}
                  <code>zpool scrub</code> patrol reads to repair latent UREs <em>before</em> a full disk fails, and
                  alert on rising <code>smartctl</code> pending/uncorrectable sectors so drives are swapped proactively.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lab-raid-write-hole-rebuild',
          title: 'Interactive Lab: Write-Hole Tracer & Declustered Rebuild Simulator',
          subtitle: 'Inject mid-stripe power cuts and compare 20–30 TB single-spare vs. dRAID rebuild cliffs.',
          tag: 'Interactive Lab',
          visual: <RaidWriteHoleRebuildLab />,
          terms: ['Write Hole', 'RAID-Z', 'Write-Intent Journal', 'Declustered Parity', 'URE'],
          notes: (
            <>
              <p>
                Run these <strong>3 guided experiments</strong> inside the interactive lab above to lock in all of Chapter
                5:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Trigger the Silent Write Hole (Part A):</strong> Keep{' '}
                  <em>Part A: Crash Write Hole</em> selected with <code>RAID-5 (P)</code> and{' '}
                  <code>Unprotected In-Place</code>. Click <strong>Next Step</strong> from <code>0 → 4</code>. Watch
                  Step 2 leave <code>D0 = 0xFE</code> on disk while <code>P = 0x5F (STALE)</code>, Step 3 fail Disk 1,
                  and Step 4 silently reconstruct <code>0xA8 (CORRUPT!)</code> instead of <code>0x44</code>. Toggle{' '}
                  <code>RAID-6 (P+Q)</code> and repeat to confirm both <code>P</code> and <code>Q</code> go stale!
                </li>
                <li>
                  <strong>Experiment 2 — Close the Hole with Journal vs. CoW (Part A):</strong> Switch protection to{' '}
                  <code>Write-Intent Journal</code> and step <code>0 → 4</code> (the journal replays{' '}
                  <code>P = 0xB3</code> on boot → <code>D1 = 0x44 (EXACT)</code>). Then switch to{' '}
                  <code>RAID-Z CoW TXG</code> and repeat: on crash, old Stripe #42 remains untouched (<code>D0=0x12, P=0x5F</code>)
                  so Disk 1 rebuilds <code>0x44 (EXACT)</code> with zero RMW!
                </li>
                <li>
                  <strong>Experiment 3 — Measure the 20 TB URE Cliff &amp; O(N) dRAID Speedup (Part B):</strong> Switch to{' '}
                  <em>Part B: URE Cliff &amp; Declustered</em>. Select <code>Traditional (1 Hot Spare)</code> +{' '}
                  <code>20 TB</code> + <code>N: 60</code> + <code>RAID-5</code> + <code>URE: 10⁻¹⁴</code> (and toggle{' '}
                  <code>10⁻¹⁵</code>). Observe rebuild stalling at <code>200 MB/s</code> for <code>27.8 hrs</code> with{' '}
                  <code>100.0%</code> (or <code>76.3%</code> at <code>10⁻¹⁵</code>) fatal URE risk. Now click{' '}
                  <code>RAID-6</code> + <code>Declustered Parity (dRAID)</code> and watch rebuild bandwidth jump to{' '}
                  <code>8.50 GB/s</code> (<strong>~39 min</strong>)!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-ure-declustered',
          title: 'Retrieval Check: Rebuild URE Cliff & Declustered Parity',
          subtitle: 'Evaluate why traditional RAID-5 + hot spare collapses on 60-bay 20 TB JBODs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A storage architect is designing a 60-bay 20 TB nearline HDD JBOD (Just a Bunch Of Disks; 200 MB/s per spindle, URE = 10⁻¹⁵). Proposal X uses six 9+1 RAID-5 vdevs (virtual devices) with 2 idle hot spares. Proposal Y uses OpenZFS dRAID2 (dual-parity declustered RAID) across all 60 drives with 2 distributed spares."
              prompt="Why is Proposal X unsafe, and how does Proposal Y solve BOTH bottlenecks?"
              options={[
                {
                  id: 'a',
                  label: 'Proposal X fails because SATA cables cannot carry parity; Proposal Y doubles platter RPM.',
                  detail: 'Physical link bandwidth is not the bottleneck—spindle concurrency and parity count are.',
                },
                {
                  id: 'b',
                  label: 'Proposal X bottlenecks rebuild writes onto 1 hot-spare spindle (~28 hrs) and faces a >70% probability of hitting a fatal URE on RAID-5; Proposal Y (dRAID2) survives a URE via dual parity Q and distributes spare writes across all 59 surviving drives for O(N) multi-GB/s rebuilds.',
                  detail: 'dRAID2 pairs dual parity (P+Q) with pseudo-random permutation across all 60 spindles, shrinking rebuild time from ~28 hours to ~35–45 minutes.',
                },
                {
                  id: 'c',
                  label: 'Proposal X suffers from the PCIe MMIO stall; Proposal Y eliminates parity math completely.',
                  detail: 'dRAID2 still computes P and Q parity over GF(2^8).',
                },
                {
                  id: 'd',
                  label: 'Proposal Y drops capacity overhead to 0% by reusing deleted blocks as parity.',
                  detail: 'Dual parity + 2 distributed spares still reserve parity and spare capacity.',
                },
              ]}
              correctId="b"
              explanation="With 20 TB drives, a 9+1 RAID-5 rebuild must scan ~180 TB (~1.44 × 10¹⁵ bits), giving >76% chance of hitting an unrecoverable read error (URE) at 10⁻¹⁵ (fatal to RAID-5) while bottlenecking writes onto 1 hot spare for ~28 hours. OpenZFS dRAID2 solves both: dual parity (P+Q) survives UREs, and declustering spreads reads and spare writes across all 59 surviving drives in parallel."
            />
          ),
          terms: ['URE', 'RAID-5', 'dRAID2', 'Declustered Parity'],
          notes: (
            <p>
              Always separate the two independent failure mechanisms on multi-TiB nearline HDD enclosures: (1){' '}
              <strong>bit-level URE probability</strong> during massive scans forces dual parity (RAID-6 / RAID-Z2 /{' '}
              <code>dRAID2</code>) or triple parity (<code>dRAID3</code>), and (2) the{' '}
              <strong>single-spindle hot-spare write bottleneck</strong> forces declustered parity / Spare Pooling so
              rebuild windows shrink from days to tens of minutes.
            </p>
          ),
        },
      ],
    },
  ],
};
