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
      <text x="207" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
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
        Single-Spindle Bottleneck + Contention
      </text>
      <text x="206" y="169" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        All surviving disks throttle down to 1 spare&apos;s sequential write rate.
      </text>
      <text x="206" y="185" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Every hour spent rebuilding widens the 2nd-disk + URE death window!
      </text>

      {/* Right: Declustered Parity */}
      <rect x="418" y="10" width="388" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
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
        All (N − 1) Drives Read &amp; Write Spare Slices in Parallel
      </text>
      <text x="612" y="169" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        60 drives × ~145 MB/s ≈ 8.5 GB/s aggregate → 20 TB rebuilt in ~39 min!
      </text>
      <text x="612" y="185" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Zero idle spare spindles: distributed spare capacity speeds normal I/O too.
      </text>
    </svg>
  );
}

export const rebuildCliffAndDeclusteredTopic: Topic = {
  id: 'rebuild-cliff-and-declustered',
  number: '5.3',
  title: 'The Multi-TiB Rebuild URE Cliff & Declustered Parity',
  summary:
    'Why RAID-5 fails mathematically on 20+ TB HDDs via Unrecoverable Read Errors (URE), how declustered parity (OpenZFS dRAID / Panasas) scales rebuilds O(N), 2024–2026 production recipes, and the interactive Chapter 5 Lab.',
  status: 'ready',
  sections: [
    {
      id: 'ure-cliff-and-declustered-sota',
      number: '5.3.1',
      title: 'Rebuild URE Math, Declustered Parity & Production Triage',
      depth: 'sota',
      summary:
        'Exact URE rebuild failure derivation, why 20 TB RAID-5 rebuilds hit a URE cliff, O(N) declustered parity permutation architectures, dRAID/mdadm SOTA, and the interactive Chapter 5 Lab.',
      terms: ['URE', 'Rebuild Window', 'RAID-5 Death', 'Declustered Parity', 'dRAID', 'BIBD', 'zpool status'],
      slides: [
        {
          id: 'multi-tib-ure-cliff',
          title: 'Stage 4 — The Multi-TiB Rebuild URE Cliff: Why RAID-5 Is Dead on Large HDDs',
          subtitle: 'Reading 160+ TB of surviving bits during a 28-hour rebuild collides directly with 10⁻¹⁴ URE physics.',
          tag: 'Failure Cliff',
          fragments: 1,
          takeaway:
            'Rebuilding one 20 TB drive in a 9-drive RAID-5 array reads 1.28 × 10¹⁵ bits; at URE = 10⁻¹⁴, probability of hitting an unreadable sector mid-rebuild exceeds 99.9% (and ~72% even at URE = 10⁻¹⁵), fatally killing the stripe!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Exact Probability of Hitting a URE During Single-Disk Rebuild"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Total Bits Read Across (W − 1) Surviving Drives',
                    tex: 'B_{\\text{read}} = (W - 1) \\times C_{\\text{TB}} \\times 8 \\times 10^{12}\\text{ bits}',
                    note: 'For W = 9 (8+1 RAID-5) and 20 TB HDDs: 8 × 20 × 8×10¹² = 1.28 × 10¹⁵ bits read.',
                  },
                  {
                    label: 'Binomial / Poisson Survival Model',
                    tex: 'P(\\ge 1\\text{ URE}) = 1 - (1 - \\mathrm{URE})^{B_{\\text{read}}} \\approx 1 - e^{-B_{\\text{read}} \\cdot \\mathrm{URE}}',
                    note: 'Nearline SAS/SATA HDDs specify URE = 10⁻¹⁵; consumer SATA HDDs specify URE = 10⁻¹⁴.',
                  },
                  {
                    label: 'Evaluating 20 TB RAID-5 at URE = 10⁻¹⁵ vs. 10⁻¹⁴',
                    tex: '1 - e^{-1.28} \\approx 72.2\\% \\; (10^{-15}), \\qquad 1 - e^{-12.8} \\approx 99.9997\\% \\; (10^{-14})',
                    note: 'In RAID-5, a single URE during degraded rebuild leaves 2 missing blocks in that stripe → permanent data loss!',
                  },
                ]}
              />
              <Fragment index={1}>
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
                Notice why capacity growth broke RAID-5 even though drive speeds barely doubled: between 2008 and 2026,
                HDD capacity grew <strong>20–30×</strong> (1 TB → 30 TB) while sequential transfer rate grew only ~2.5×
                (100 MB/s → ~260 MB/s), and the physical bit error floor (<code>URE</code>) stayed roughly fixed at{' '}
                <MathFormula tex="10^{-14}" /> to <MathFormula tex="10^{-15}" />.
              </p>
              <p>
                That means two disasters stack against single-parity RAID-5: the degraded rebuild window ballooned from
                ~2.5 hours to <strong>~28+ hours</strong> (inviting a second mechanical failure), AND the sheer bit count
                scanned makes encountering a latent bad sector overwhelmingly likely. In <strong>RAID-6</strong>, hitting
                one URE affects only that single sector (which <code>Q</code> recovers), leaving only the rare case of a
                second full-disk death or dual-URE collision on the exact same stripe.
              </p>
            </>
          ),
        },
        {
          id: 'declustered-parity-architecture',
          title: 'Stage 5 — Declustered Parity: Scaling Rebuilds O(N) Across Enclosures',
          subtitle: 'Eliminating the 1-spindle hot-spare bottleneck by permuting parity & spare slices across 100+ drives.',
          tag: 'Declustered Parity',
          fragments: 1,
          takeaway:
            'Declustered parity replaces k+m dedicated groups + 1 idle hot spare with pseudo-random permutations across N drives, scaling rebuild bandwidth O(N) from 28 hours down to ~30–40 minutes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DeclusteredVsTraditionalSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      How Declustering Permutes Stripes (BIBD / Permutation Tables)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of locking an 8+2 RAID-6 group to fixed drives <code>0..9</code>, the controller maintains
                      a deterministic permutation table across <strong>N = 60–100+ drives</strong>. Each logical stripe
                      places its <MathFormula tex="k+m" /> shards on a distinct subset of drives, and reserves{' '}
                      <MathFormula tex="s" /> drives&apos; worth of <strong>distributed spare slices</strong> evenly
                      across all <MathFormula tex="N" /> drives.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      OpenZFS dRAID (2021–2026 Production Standard)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Syntax: <code>zpool create tank draid2:8d:60c:2s /dev/sd[a-z]...</code> creates a dual-parity
                      (<code>draid2</code>) declustered pool with 8-wide data groups, 60 physical children, and 2
                      distributed spares. Sequential resilvering reconstructs at <strong>multi-GB/s</strong> across all
                      surviving drives before writing new allocations cleanly!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Even with RAID-6, a traditional 60-bay JBOD carved into six 8+2 RAID-6 vdevs + 2 idle hot spares
                suffers a huge bottleneck when a drive fails: only the 9 surviving drives of the stricken vdev participate
                in reads, and <strong>all 20 TB of reconstructed data funnel into 1 hot-spare spindle</strong> at ~200
                MB/s (~28 hours), starving foreground client I/O on that vdev while leaving the other 50 drives idle!
              </p>
              <p>
                <strong>Declustered Parity</strong> (pioneered by Muntz &amp; Lui 1990, Panasas, IBM GPFS/ESS, and
                mainstreamed in OpenZFS 2.1+ <code>dRAID</code>) spreads the rebuild workload across the entire JBOD:
                every surviving drive contributes ~1/59th of the reads and absorbs ~1/59th of the reconstructed spare
                writes, turning a 28-hour vulnerability window into <strong>~35–45 minutes</strong> and keeping normal
                foreground IOPS smooth.
              </p>
            </>
          ),
        },
        {
          id: 'sota-raid-production-triage',
          title: 'Stage 5/6 — 2024–2026 Production Caveats & Staff Triage Recipes',
          subtitle: 'dRAID fixed allocation padding, scrub scheduling, and NVMe/HDD resilver triage.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway:
            'OpenZFS dRAID trades variable-width RAID-Z stripes for fixed allocation slices (watch ashift/padding on small 4K blocks!); pair dRAID2/3 with ZFS sequential resilvering and weekly scrubs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    dRAID Trade-Off: Fixed Allocation Padding
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Because dRAID permutes fixed-size group slices across drives, it uses{' '}
                    <strong>fixed-width allocation groups</strong> rather than arbitrary narrow variable stripes. Writing
                    tiny unpadded 4 KiB blocks (e.g., 4K zvols) to a wide <code>draid2:8d</code> wastes parity padding
                    unless you use a larger <code>recordsize=128K/1M</code> or a <strong>special metadata/small-block
                    NVMe mirror vdev</strong>!
                  </p>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Verified Production Diagnostics
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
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
                <code>smartctl</code>!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                In production storage fleets, latent UREs sit invisibly on cold sectors until either a periodic{' '}
                <strong>patrol scrub</strong> (which reads every block and repairs silent errors proactively from parity)
                or an emergency rebuild hits them. Weekly/bi-weekly scrubs catch single-sector rot <em>before</em> a full
                disk dies.
              </p>
            </>
          ),
        },
        {
          id: 'lab-raid-write-hole-rebuild',
          title: 'Stage 6 — Interactive Lab: Write-Hole Tracer & Declustered Rebuild',
          subtitle: 'Inject power loss mid-stripe and simulate 20–30 TB rebuild URE cliffs.',
          tag: 'Interactive Lab',
          visual: <RaidWriteHoleRebuildLab />,
          terms: ['Write Hole', 'RAID-Z', 'Write-Intent Journal', 'Declustered Parity', 'URE'],
          notes: (
            <p>
              In <strong>Part A</strong>, walk through Steps 0→4 under <em>Unprotected In-Place</em> to witness Disk 1
              silently reconstructing <code>0xA8</code> instead of <code>0x44</code>, then repeat with{' '}
              <em>Write-Intent Journal</em> and <em>RAID-Z CoW TXG</em>. In <strong>Part B</strong>, toggle 20 TB HDDs
              between <em>Traditional (1 Hot Spare)</em> and <em>Declustered Parity (dRAID)</em> across 60–100 drives.
            </p>
          ),
        },
        {
          id: 'check-ure-declustered',
          title: 'Retrieval Check: Rebuild URE Cliff & Declustered Parity',
          subtitle: 'Evaluate why traditional RAID-5 + hot spare collapses on 60-bay 20 TB JBODs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A storage architect is designing a 60-bay 20 TB nearline HDD JBOD (200 MB/s per spindle, URE = 10⁻¹⁵). Proposal X uses six 9+1 RAID-5 vdevs with 2 idle hot spares. Proposal Y uses OpenZFS dRAID2 across all 60 drives with 2 distributed spares."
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
              explanation="With 20 TB drives, a 9+1 RAID-5 rebuild must scan ~180 TB (~1.44 × 10¹⁵ bits), giving >76% chance of hitting an unrecoverable read error at URE = 10⁻¹⁵ (fatal to RAID-5) while bottlenecking writes onto 1 hot spare for ~28 hours. OpenZFS dRAID2 solves both: dual parity (P+Q) survives UREs, and declustering spreads reads and spare writes across all 59 surviving drives in parallel."
            />
          ),
          terms: ['URE', 'RAID-5', 'dRAID2', 'Declustered Parity'],
          notes: (
            <p>
              For multi-TiB nearline HDD enclosures, dual parity (RAID-6 / RAID-Z2 / dRAID2) or triple parity (dRAID3)
              plus declustering is the modern baseline.
            </p>
          ),
        },
      ],
    },
  ],
};
