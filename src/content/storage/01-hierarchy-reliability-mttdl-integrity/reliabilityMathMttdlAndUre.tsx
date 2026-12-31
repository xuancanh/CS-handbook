import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function BathtubCurveSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Drive hazard rate bathtub curve showing infant mortality, constant useful-life hazard rate, and mechanical/wear-out end-of-life spike"
    >
      <defs>
        <marker id="bathArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Regions */}
      <rect x="65" y="24" width="145" height="162" fill="var(--warn-soft)" fillOpacity="0.55" />
      <rect x="210" y="24" width="350" height="162" fill="var(--ok-soft)" fillOpacity="0.45" />
      <rect x="560" y="24" width="160" height="162" fill="var(--danger-soft)" fillOpacity="0.55" />

      {/* Axes */}
      <line x1="65" y1="186" x2="735" y2="186" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#bathArr)" />
      <line x1="65" y1="186" x2="65" y2="20" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#bathArr)" />

      {/* Bathtub curve */}
      <path
        d="M 76 46 C 100 112, 145 144, 215 148 L 545 146 C 605 142, 650 115, 705 34"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
      />

      {/* Phase Labels */}
      <text x="137" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        1. Infant Mortality
      </text>
      <text x="137" y="55" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        (0–90 days burn-in)
      </text>

      <text x="385" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        2. Useful Life (Constant Hazard λ ≈ AFR / 8760h)
      </text>
      <text x="385" y="56" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Exponential memoryless assumption holds here (~0.5%–2.5% AFR)
      </text>

      <text x="640" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        3. Wear-Out
      </text>
      <text x="640" y="55" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        (Year 4–6+ spike)
      </text>

      {/* Dashed baseline */}
      <line x1="65" y1="147" x2="555" y2="147" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="385" y="165" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Backblaze Empirical Fleet Midlife: ~0.5%–2.0% AFR (vs. 0.35% datasheet MTBF)
      </text>

      {/* Axis Labels */}
      <text x="400" y="210" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">
        Drive Age (Years in Service) →
      </text>
      <text x="22" y="105" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)" transform="rotate(-90 22 105)">
        Hazard Rate λ(t)
      </text>
    </svg>
  );
}

function MarkovChainMttdlSvg() {
  return (
    <svg
      viewBox="0 0 800 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Continuous-Time Markov Chain state diagram for RAID-5 and RAID-6 showing failure transitions n*lambda and rebuild transitions mu"
    >
      <defs>
        <marker id="mkRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mkGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Title band */}
      <text x="400" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-secondary)">
        Continuous-Time Markov Chain (CTMC) for RAID-6 (2-Fault Tolerant; RAID-5 stops at State 1 → DL)
      </text>

      {/* State 0 */}
      <rect x="24" y="54" width="142" height="90" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="95" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        State S₀
      </text>
      <text x="95" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text)">
        n drives healthy
      </text>
      <text x="95" y="118" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 degraded
      </text>

      {/* Forward 0->1 */}
      <path d="M 166 80 L 236 80" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#mkRed)" />
      <text x="201" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        n · λ
      </text>
      {/* Repair 1->0 */}
      <path d="M 236 122 L 166 122" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mkGreen)" />
      <text x="201" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        μ = 1 / T_reb
      </text>

      {/* State 1 */}
      <rect x="242" y="54" width="148" height="90" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="316" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        State S₁
      </text>
      <text x="316" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text)">
        n − 1 healthy
      </text>
      <text x="316" y="118" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Rebuilding (Degraded)
      </text>

      {/* Forward 1->2 */}
      <path d="M 390 80 L 456 80" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#mkRed)" />
      <text x="423" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (n−1) · λ
      </text>
      {/* Repair 2->1 */}
      <path d="M 456 122 L 390 122" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mkGreen)" />
      <text x="423" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        μ (or 2μ)
      </text>

      {/* State 2 */}
      <rect x="462" y="54" width="148" height="90" rx="12" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="536" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        State S₂
      </text>
      <text x="536" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text)">
        n − 2 healthy
      </text>
      <text x="536" y="118" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        0 parity left!
      </text>

      {/* Forward 2->DL */}
      <path d="M 610 99 L 664 99" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#mkRed)" />
      <text x="637" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (n−2) · λ
      </text>

      {/* Absorbing Data Loss */}
      <rect x="670" y="54" width="114" height="90" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="727" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        S_DL
      </text>
      <text x="727" y="106" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        DATA LOSS
      </text>
      <text x="727" y="122" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        (Absorbing)
      </text>

      {/* Bottom exposure note */}
      <rect x="24" y="160" width="760" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="404" y="177" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Note: RAID-5 enters S_DL directly from S₁ at rate (n−1)λ + P(URE during rebuild) · μ!
      </text>
      <text x="404" y="193" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Because μ ≫ λ, shortening exposure window T_rebuild (1/μ) quadratically/cubically boosts MTTDL.
      </text>
    </svg>
  );
}

export const reliabilityMttdlUreTopic: Topic = {
  id: 'reliability-math-mttdl-ure',
  number: '1.2',
  title: 'Reliability Math: AFR, Markov MTTDL, URE & Silent Corruptions',
  summary:
    'Translate empirical Backblaze AFR and the bathtub curve into Continuous-Time Markov Chain MTTDL equations, then expose why Unrecoverable Read Errors and silent writes defeat naive reliability math.',
  status: 'ready',
  sections: [
    {
      id: 'bathtub-backblaze-afr',
      number: '1.2.1',
      title: 'The Bathtub Curve, Backblaze AFR & Hazard Rates',
      depth: 'concept',
      summary:
        'Why datasheet MTBF misleads, how empirical fleet AFR maps to constant hazard rate λ, and why 100,000-drive fleets fail multiple disks every single day.',
      terms: ['Bathtub Curve', 'AFR', 'MTBF', 'Hazard Rate', 'Backblaze Drive Stats'],
      slides: [
        {
          id: 'bathtub-and-afr',
          title: 'Bathtub Hazard Curve & Empirical Fleet AFR',
          subtitle: 'Datasheet 2.5M-hour MTBF assumes idealized constant conditions; production fleets see 2×–5× higher failure rates.',
          tag: 'Empirical Reliability',
          fragments: 2,
          takeaway:
            'Annualized Failure Rate (AFR) converts directly to hourly hazard rate λ ≈ AFR / 8760; across a 100,000-drive fleet, a modest 1.5% AFR means ~4.1 physical drive deaths every day.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BathtubCurveSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Datasheet MTBF vs. Empirical AFR</div>
                    <MathFormula tex="\text{AFR} \approx 1 - e^{-8760 / \text{MTBF}} \approx \frac{8760}{\text{MTBF}}" display />
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Vendor Claim:</strong> <span className="mono">MTBF = 2,500,000 hr</span> →{' '}
                        <span className="mono">AFR ≈ 0.35%/yr</span>.
                      </li>
                      <li>
                        <strong>Backblaze Empirical Data:</strong> Multi-year fleet averages hover around{' '}
                        <strong>0.5%–2.5% AFR</strong> depending on drive generation, thermal/vibration rack profile, and age.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Fleet Failure Cadence At Scale</div>
                    <MathFormula tex="\mathbb{E}[\text{Failures/day}] = N_{\text{drives}} \times \frac{\text{AFR}}{365}" display />
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        At <span className="mono">N = 100,000</span> drives and <span className="mono">AFR = 1.5%</span>:{' '}
                        <strong>4.11 drives fail every 24 hours</strong>.
                      </li>
                      <li>
                        With <strong>24 TB drives</strong>, repairing 4.11 drives/day consumes ~<strong>99 TB/day</strong> of
                        continuous cluster rebuild traffic just to stay steady!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A hardware vendor’s <strong>MTBF (Mean Time Between Failures)</strong> of 2,500,000 hours (~285 years)
                does <em>not</em> mean a single drive lasts 285 years! It means that in a test population during the
                flat midlife region of the bathtub curve, the constant hazard rate is{' '}
                <code>λ = 1 / 2,500,000 hr⁻¹</code>, or roughly <strong>0.35% AFR</strong>.
              </p>
              <p>
                Large-scale empirical datasets (most famously <strong>Backblaze Drive Stats</strong> covering 250,000+
                spinning drives and Schroeder &amp; Gibson’s Carnegie Mellon/LANL field studies) prove three critical
                operational realities:
              </p>
              <ul>
                <li>
                  <strong>Infant mortality burn-in:</strong> Drives fail at elevated rates during their first 30–90 days
                  due to manufacturing defects; fleets run burn-in qualification before trusting live tenant data.
                </li>
                <li>
                  <strong>Model-specific cliffs:</strong> Certain drive families exhibit 5%–10%+ AFR spikes due to
                  firmware bugs, helium seal leaks, or actuator fatigue, invalidating homogeneous fleet assumptions.
                </li>
                <li>
                  <strong>Wear-out onset:</strong> Beyond years 4–6, mechanical bearings and SSD NAND oxide degrade,
                  making the hazard rate rise sharply—which invalidates memoryless exponential assumptions for aging fleets.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Disk Failures in the Real World: What Does an MTTF of 1,000,000 Hours Mean to You?',
              authors: 'Bianca Schroeder & Garth A. Gibson',
              venue: 'USENIX FAST',
              year: 2007,
            },
            {
              label: 'Backblaze Drive Stats Quarterly & Annualized Failure Rate Reports',
              authors: 'Backblaze Engineering',
              note: 'Longitudinal empirical AFR across 250K+ SATA/SAS HDDs and SSDs.',
            },
          ],
        },
      ],
    },
    {
      id: 'markov-mttdl',
      number: '1.2.2',
      title: 'Markov Chain MTTDL Derivation & Correlated Failures',
      depth: 'mechanism',
      summary:
        'Derive the classic Continuous-Time Markov Chain MTTDL formula for 1- and 2-fault-tolerant arrays, then see why correlated failures break independent models.',
      terms: ['MTTDL', 'CTMC', 'Exposure Window', 'Correlated Failure', 'Rebuild Rate'],
      slides: [
        {
          id: 'ctmc-mttdl-derivation',
          title: 'Continuous-Time Markov Chain (CTMC) MTTDL Derivation',
          subtitle: 'Why MTTDL scales quadratically (RAID-5) or cubically (RAID-6) with rebuild rate μ.',
          tag: 'Formal Derivation',
          fragments: 1,
          takeaway:
            'In the fast-repair regime (μ ≫ nλ), RAID-5 MTTDL ≈ μ / [n(n−1)λ²] and RAID-6 MTTDL ≈ μ² / [n(n−1)(n−2)λ³]; doubling rebuild time quarters RAID-5 MTTDL and cuts RAID-6 MTTDL by 8×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MarkovChainMttdlSvg />
              <Fragment index={1}>
                <Derivation
                  title="Solving Expected Hitting Time E[T_DL] from State S₀"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Mean Time in Healthy State S₀',
                      tex: '\\mathbb{E}[T_0] = \\frac{1}{n\\lambda}',
                      note: 'With n independent drives each failing at rate λ, the minimum of n exponential clocks ticks at rate nλ.',
                    },
                    {
                      label: 'Degraded State S₁ Race (Rebuild μ vs. Second Failure)',
                      tex: 'P(S_1 \\to S_{\\text{DL}}) = \\frac{(n-1)\\lambda}{(n-1)\\lambda + \\mu} \\approx \\frac{(n-1)\\lambda}{\\mu}',
                      note: 'Once in S₁, we either finish rebuilding (rate μ = 1/T_rebuild) or lose a 2nd drive (rate (n−1)λ). Since μ ≫ (n−1)λ, each visit to S₁ loses data with probability ≈ (n−1)λ/μ.',
                    },
                    {
                      label: 'Expected Visits to S₁ → RAID-5 MTTDL',
                      tex: '\\text{MTTDL}_{\\text{RAID-5}} \\approx \\frac{1}{n\\lambda \\cdot P(S_1 \\to S_{\\text{DL}})} \\approx \\frac{\\mu}{n(n-1)\\lambda^2}',
                      note: 'Notice the quadratic dependence on λ and linear dependence on rebuild rate μ = 1/T_rebuild!',
                    },
                    {
                      label: 'Extending One Hop Further → RAID-6 MTTDL',
                      tex: '\\text{MTTDL}_{\\text{RAID-6}} \\approx \\frac{\\mu^2}{n(n-1)(n-2)\\lambda^3}',
                      note: 'Wait—with 18 TB drives (T_rebuild ≈ 33 hr at 150 MB/s) and 1.5% AFR (λ = 1.71×10⁻⁶/hr), 12-drive RAID-5 MTTDL is ~81,000 years, whereas RAID-6 leaps to ~1.4×10⁹ years—IF failures are independent!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle trap in the Markov derivation: every formula rests on two brittle assumptions—
                <strong>exponential repair times</strong> (real rebuilds are roughly deterministic/heavy-tailed, not
                memoryless!) and <strong>strict statistical independence</strong> between drives.
              </p>
              <Callout kind="pitfall" title="Why Independent Markov Models Overpredict Reliability by 100×–1000×">
                In production data centers, failures are strongly <strong>correlated</strong>:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>Common-cause hardware/firmware batches:</strong> All 12 drives in a JBOD came from the same
                    manufacturing lot, share the same firmware bug, and experience the same power rail and cooling airflow.
                  </li>
                  <li>
                    <strong>Rebuild stress amplification:</strong> Rebuilding a dead drive forces 100% continuous reads
                    across all <code>n − 1</code> surviving drives for 24–48 hours—elevating mechanical heat and
                    vibration right when parity margin is lowest!
                  </li>
                  <li>
                    <strong>Double-failure correlation factor (<em>α</em>):</strong> If a first drive failure raises the
                    conditional failure rate of siblings by <code>α = 10×</code> during rebuild,{' '}
                    <code>MTTDL_RAID5</code> drops immediately by <code>10×</code> and{' '}
                    <code>MTTDL_RAID6</code> drops by <code>100×</code>!
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'ure-lse-silent-corruption',
      number: '1.2.3',
      title: 'Unrecoverable Read Errors (URE), LSE & Silent Corruption Taxonomy',
      depth: 'internals',
      summary:
        'Compute URE rebuild failure probabilities across consumer vs. enterprise drives and classify LSE, bit-rot, misdirected writes, torn 4 KiB writes, and phantom writes.',
      terms: ['URE', 'Latent Sector Error', 'Bit-Rot', 'Misdirected Write', 'Torn Write', 'Phantom Write'],
      slides: [
        {
          id: 'ure-rebuild-cliff',
          title: 'Unrecoverable Read Errors (URE): Why RAID-5 Died at Multi-TB Scale',
          subtitle: 'Capacity grew 1,000× while per-bit URE rate only improved 10×–100×.',
          tag: 'Failure Math',
          fragments: 2,
          takeaway:
            'Scanning 198 TB during a 12-drive × 18 TB RAID-5 rebuild reads ~1.58 × 10¹⁵ bits: at 10⁻¹⁴ URE, a rebuild fails with near-certainty (>99.9%) unless dual parity (RAID-6) protects the array.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Probability of Hitting a URE During Single-Parity Rebuild"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Bits Scanned During Full Array Rebuild',
                      tex: 'B = (n - 1) \\times C_{\\text{bytes}} \\times 8',
                      note: 'For a 12-drive RAID-5 of 18 TB drives, rebuilding 1 dead drive reads 11 × 18 TB = 198 TB = 1.584 × 10¹⁵ bits.',
                    },
                    {
                      label: 'Exact Binomial / Poisson URE Probability',
                      tex: 'P(\\ge 1\\text{ URE}) = 1 - (1 - p_{\\text{bit}})^B \\approx 1 - e^{-B \\cdot p_{\\text{bit}}}',
                      note: 'Consumer SATA specs p_bit = 10⁻¹⁴; Enterprise SAS/HDD specs 10⁻¹⁵; Enterprise NVMe typically specs 10⁻¹⁶ to 10⁻¹⁷.',
                    },
                    {
                      label: 'Plugging in 198 TB (1.584 × 10¹⁵ bits)',
                      tex: 'p = 10^{-14} \\implies \\lambda_{\\text{URE}} = 15.84 \\implies P(\\text{URE}) = 1 - e^{-15.84} = 99.99998\\%',
                      note: 'Even at Enterprise SAS p = 10⁻¹⁵, λ_URE = 1.584 → P(URE) = 79.5%! Single-parity rebuild is Russian roulette at 18 TB.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Latent Sector Error (LSE) vs. Bit-Rot</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An <strong>LSE</strong> occurs when the drive’s own internal LDPC/ECC fails on read and the drive
                      returns an explicit <code>MEDIUM ERROR / EIO</code>. LSEs hide quietly on cold sectors for months
                      until a rebuild reads every sector!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why UREs Don’t Always Kill the Whole Volume</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      On RAID-5, hitting one URE during rebuild leaves one 4 KiB stripe unrecoverable (corrupting a file
                      or metadata B-tree). Smart engines (ZFS, Ceph, mdadm) skip the bad block rather than aborting
                      the entire rebuild—or use <strong>RAID-6</strong> so the second parity repairs the URE.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <strong>spec-sheet worst-case URE</strong> (<code>10⁻¹⁴</code> or{' '}
                <code>10⁻¹⁵</code>) and empirical field rates: modern drives use strong <strong>LDPC</strong> internal
                ECC, so actual unrecoverable errors often cluster on physically damaged platters/dies (causing bursts of
                LSEs in a small LBA range) rather than uniform i.i.d. single-bit failures. Regardless, Schroeder et al.
                (USENIX FAST 2010) and Bairavasundaram et al. (SIGMETRICS 2007) observed <strong>3%–8% of nearline drives
                developing LSEs</strong> within their first few years—making dual parity (RAID-6 / 3-way replication)
                and periodic background scrubbing non-negotiable.
              </p>
            </>
          ),
        },
        {
          id: 'silent-corruption-taxonomy',
          title: 'Taxonomy of Silent Data Corruption',
          subtitle: 'Drive-internal ECC only checks the bytes stored on that platter—it cannot detect misdirected, torn, or phantom writes.',
          tag: 'Failure Modes',
          visual: (
            <StateTrace
              title="Why Drive-Local ECC Passes Silent Corruptions (Step Through 5 Failure Modes)"
              columns={['Failure Mechanism', 'What Happened Physically', 'Drive ECC vs. Host Visibility']}
              steps={[
                {
                  label: '1. Latent Sector Error (LSE)',
                  status: 'normal',
                  summary:
                    'Magnetic grain decay or flash charge loss exceeds internal LDPC correction capability on read.',
                  state: {
                    'Media State': 'Corrupted sector; internal ECC syndrome fails',
                    'Drive Response': 'Explicit EIO / SCSI Sense 03/11 (Unrecovered Read Error)',
                    'Silent?': 'NO — loud read failure (but may ruin single-parity rebuild)',
                  },
                },
                {
                  label: '2. Undetected Bit-Rot / Bus Flip',
                  status: 'fault',
                  summary:
                    'Bit flips in controller SRAM, PCIe/SATA cable, or media beyond ECC detection before/after drive ECC.',
                  state: {
                    'Media State': 'Wrong bit(s) delivered with no ECC error flag',
                    'Drive Response': 'Returns 200 OK with corrupted payload',
                    'Silent?': 'YES — undetectable without end-to-end host/PI checksum!',
                  },
                },
                {
                  label: '3. Misdirected Write',
                  status: 'fault',
                  summary:
                    'HBA/drive firmware bug or head off-track writes valid block B (with valid ECC!) onto LBA A.',
                  state: {
                    'Media State': 'LBA A contains LBA B’s valid data + valid drive ECC',
                    'Drive Response': 'Returns LBA B’s bytes cleanly when reading LBA A',
                    'Silent?': 'YES — drive ECC passes 100%! Requires LBA Ref-Tag or parent hash',
                  },
                },
                {
                  label: '4. Torn 4 KiB Sector Write',
                  status: 'fault',
                  summary:
                    '512e HDD or power-loss splits a 4 KiB atomic write: first four 512B sectors are new, last four are old.',
                  state: {
                    'Media State': 'Each 512B physical sector has valid individual drive ECC!',
                    'Drive Response': 'Returns Franken-page (50% new + 50% old) with zero errors',
                    'Silent?': 'YES — tears B-tree/WAL pages unless full-4KiB checksum catches mismatch',
                  },
                },
                {
                  label: '5. Phantom (Lost) Write',
                  status: 'fault',
                  summary:
                    'Drive volatile write-back cache ACKs FUA/write, then loses power before flushing to platter/NAND.',
                  state: {
                    'Media State': 'Old generation data + old valid ECC + old valid LBA Ref-Tag remain!',
                    'Drive Response': 'Returns stale generation data; even T10-PI passes!',
                    'Silent?': 'YES — ONLY a parent Merkle/block-pointer checksum (ZFS/Btrfs) catches this!',
                  },
                },
              ]}
            />
          ),
          terms: ['Silent Data Corruption', 'Misdirected Write', 'Torn Write', 'Phantom Write', '512e'],
          notes: (
            <>
              <p>
                Every storage architect must internalize the distinction between <strong>loud media errors (LSEs)</strong>{' '}
                and <strong>silent data corruptions</strong>:
              </p>
              <ul>
                <li>
                  <strong>Drive-internal ECC is strictly local:</strong> It verifies that the physical bits read back
                  match the bits the drive’s write channel last encoded at that physical track. It has{' '}
                  <em>zero knowledge</em> of which logical block address (LBA) the OS intended to write, whether a 4 KiB
                  OS page was torn across 512B sectors, or whether a volatile DRAM write cache dropped an entire write!
                </li>
                <li>
                  <strong>Phantom writes are the ultimate test:</strong> Because the old block on disk already has
                  valid internal ECC <em>and</em> the right LBA, any checksum stored <em>alongside the block itself</em>{' '}
                  also matches the stale data. Only storing the expected checksum in the <strong>parent pointer</strong>{' '}
                  (Merkle tree, as in ZFS/Btrfs/Ceph BlueStore) catches a phantom write.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'An Analysis of Data Corruption in the Storage Stack',
              authors: 'Lakshmi N. Bairavasundaram et al.',
              venue: 'USENIX FAST',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-ure-silent-corruption',
          title: 'Retrieval Check: URE Math & Phantom Write Detection',
          subtitle: 'Identify why drive-local ECC and block-colocated tags fail on lost writes.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A database server writes an updated 4 KiB B-tree leaf page (generation 42) to LBA 0x8800 on a drive with volatile write-back caching enabled. The drive returns WRITE OK, then power cuts out before the cache flushes. On reboot, LBA 0x8800 still holds generation 41 (along with generation 41's valid drive-internal ECC and valid block-trailer CRC32C)."
              prompt="Which mechanism is GUARANTEED to detect this phantom write when LBA 0x8800 is read after reboot?"
              options={[
                {
                  id: 'a',
                  label: 'The drive’s internal 4096-byte LDPC ECC hardware decoder',
                  detail: 'LDPC verifies physical signal integrity on read',
                },
                {
                  id: 'b',
                  label: 'A block-trailer CRC32C stored in the last 4 bytes of LBA 0x8800 itself',
                  detail: 'Self-verifying checksum colocated inside the 4 KiB page',
                },
                {
                  id: 'c',
                  label: 'A checksum (or LSN/generation) stored separately in the parent pointer / metadata root (Merkle tree)',
                  detail: 'Parent expects generation 42’s hash, exposing stale generation 41',
                },
                {
                  id: 'd',
                  label: 'Switching the drive’s URE rating from 10⁻¹⁴ to 10⁻¹⁶',
                  detail: 'Lower bit-error rate prevents lost cache flushes',
                },
              ]}
              correctId="c"
              explanation="Because the write never reached the platter/NAND, LBA 0x8800 contains an internally consistent, physically clean copy of generation 41. Therefore, both the drive's internal LDPC ECC (A) and any self-contained trailer CRC inside LBA 0x8800 (B) evaluate to valid! Only an out-of-band / parent-stored expectation (such as a ZFS/Btrfs Merkle block-pointer hash or a WAL-verified page LSN expectation) knows that generation 42 was committed and flags generation 41 as stale corruption."
            />
          ),
          terms: ['Phantom Write', 'Merkle Tree', 'Parent Checksum', 'Volatile Write Cache'],
          notes: (
            <p>
              This is why enterprise storage engines either disable volatile drive write-back caches (or enforce{' '}
              <code>FUA</code> / power-loss-protection capacitors) <em>and</em> anchor integrity in parent-stored
              checksums rather than self-contained page footers alone.
            </p>
          ),
        },
      ],
    },
  ],
};
