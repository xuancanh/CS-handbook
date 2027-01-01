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
          id: 'mtbf-vs-afr-primer',
          title: 'First Principles: Why "2.5M-Hour MTBF" Does Not Mean 285 Years',
          subtitle: 'Converting vendor MTBF claims into Annualized Failure Rate (AFR) and hourly hazard rate λ.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'MTBF measures the average time between failures across a large running population—not how long one drive survives; AFR ≈ 8,760 / MTBF translates it into yearly fleet replacement rate.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The Core Vocabulary (Defined Plainly)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>MTBF (Mean Time Between Failures):</strong> A population rate metric quoted on datasheets
                      (e.g., <span className="mono">2,500,000 hr</span>). If 2,500 drives run simultaneously for 1,000
                      hours (<span className="mono">2.5M drive-hours</span>), expect ~1 failure during that window.
                    </li>
                    <li>
                      <strong>Hazard Rate (<span className="mono">λ</span>):</strong> Instantaneous probability of
                      failure per hour for a surviving drive (<span className="mono">λ = 1 / MTBF</span> when failure
                      rate is constant).
                    </li>
                    <li>
                      <strong>AFR (Annualized Failure Rate):</strong> Percentage of drives in a fleet expected to die
                      over 1 year (<span className="mono">1 year = 365 × 24 = 8,760 hours</span>).
                    </li>
                    <li>
                      <strong>Memoryless Exponential Assumption:</strong> Modeling midlife failure as a coin flip each
                      hour with rate <span className="mono">λ</span>—ignoring manufacturing defects and aging wear-out.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The Conversion Equation &amp; Intuition</div>
                  <MathFormula tex="\text{AFR} = 1 - e^{-8760 \cdot \lambda} \approx 8760 \cdot \lambda = \frac{8760}{\text{MTBF}}" display />
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Variables:</strong> <span className="mono">8,760</span> = hours in a 365-day year;{' '}
                    <span className="mono">λ</span> = hourly hazard rate (<span className="mono">hr⁻¹</span>);{' '}
                    <span className="mono">MTBF</span> = mean hours between failures. Because{' '}
                    <span className="mono">8760 / MTBF ≪ 1</span>, the Taylor approximation{' '}
                    <span className="mono">1 − e⁻ˣ ≈ x</span> holds tightly.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic beginner mistake is dividing a vendor’s <code>2,500,000 hour</code>{' '}
                <strong>MTBF (Mean Time Between Failures)</strong> by <code>8,760 hours/year</code> and concluding a
                drive will last 285 years! No spinning platter bearing or flash oxide lasts 285 years.
              </p>
              <p>
                Instead, MTBF is simply the reciprocal of the midlife <strong>hazard rate</strong>{' '}
                <code>λ = 1 / 2,500,000 hr⁻¹</code>. Running 1,000 drives for 1 year accumulates{' '}
                <code>8,760,000 drive-hours</code>, so <code>8,760,000 / 2,500,000 ≈ 3.5</code> drives fail per year—an{' '}
                <strong>AFR of 0.35%</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'bathtub-and-afr',
          title: 'The Bathtub Hazard Curve & Empirical Backblaze Telemetry',
          subtitle: 'Why real drives do not obey a flat hazard rate across their whole life—and see 2×–5× higher AFR than datasheets.',
          tag: 'Mental Model',
          fragments: 1,
          takeaway:
            'Drive failure rates follow a U-shaped bathtub curve: high early infant mortality (0–90 days), a flat midlife plateau (~0.5%–2.5% Backblaze AFR), and a steep wear-out climb after year 4–6.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BathtubCurveSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Phase 1: Infant Mortality</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Days 0–90: solder cracks, weak heads, or bad flash dies fail early. Cloud fleets run{' '}
                      <strong>burn-in qualification</strong> before putting drives into tenant pools.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Phase 2: Useful Life Plateau</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Years 1–4: constant random hazard rate <span className="mono">λ</span>. Backblaze’s 250K+ drive
                      dataset reports <strong>0.5%–2.0% AFR</strong>—2×–6× worse than 0.35% datasheets!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Phase 3: Wear-Out Spike</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Years 4–6+: spindle bearing fatigue, lubricant degradation, or NAND oxide wear cause{' '}
                      <span className="mono">λ(t)</span> to climb—breaking memoryless exponential math.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the bathtub SVG from left to right:
              </p>
              <ol>
                <li>
                  <strong>Orange zone (1. Infant Mortality):</strong> Notice the blue curve starts high at{' '}
                  <code>t = 0</code> and drops sharply over the first 90 days. Manufacturing flaws reveal themselves as
                  soon as drives spin under thermal/I/O load.
                </li>
                <li>
                  <strong>Green zone (2. Useful Life):</strong> Between months 3 and year 4–5, the curve flattens into a
                  horizontal shelf. Only inside this flat window is the constant-hazard exponential model valid! Notice
                  the dashed green line: <strong>Backblaze Drive Stats</strong> (covering 250,000+ real HDDs and SSDs)
                  shows midlife AFR sits near <strong>0.5%–2.0%</strong>—and defective models can spike to 5%–10%+.
                </li>
                <li>
                  <strong>Red zone (3. Wear-Out):</strong> Past year 4–6, the curve climbs steeply upward as parts wear
                  out physically. Never keep aging drives in single-parity arrays expecting constant midlife reliability.
                </li>
              </ol>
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
        {
          id: 'fleet-failure-math',
          title: 'Worked Math: From Single-Drive AFR to Daily Fleet Deaths',
          subtitle: 'Hand-calculate daily failures and rebuild network/disk bandwidth across a 100,000-drive cloud fleet.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'At 100,000 drives and 1.5% AFR, 4.11 drives fail every day; with 24 TB drives, replacing dead disks generates ~99 TB/day of continuous rebuild traffic in steady state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Fleet Cadence Equations (Variables Defined Inline)</div>
                <MathFormula
                  tex="\mathbb{E}[\text{Failures/day}] = N_{\text{drives}} \times \frac{\text{AFR}}{365}, \qquad \text{Daily Rebuild Bytes} = \mathbb{E}[\text{Failures/day}] \times C_{\text{drive}}"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>Variables:</strong> <span className="mono">N_drives</span> = total drives in fleet;{' '}
                  <span className="mono">AFR</span> = decimal Annualized Failure Rate (e.g., 0.015 for 1.5%);{' '}
                  <span className="mono">365</span> = days/year; <span className="mono">C_drive</span> = bytes stored per
                  drive.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Step-by-Step Worked Numbers</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>1. Datasheet vs. Reality:</strong>{' '}
                        <span className="mono">8,760 / 2,500,000 = 0.0035 = 0.35% AFR</span> (vendor claim) vs.{' '}
                        <span className="mono">1.5% AFR</span> (realistic Backblaze fleet).
                      </li>
                      <li>
                        <strong>2. Convert 1.5% AFR → hourly λ:</strong>{' '}
                        <span className="mono">λ = 0.015 / 8,760 = 1.71 × 10⁻⁶ hr⁻¹</span>.
                      </li>
                      <li>
                        <strong>3. Daily failures in 100K-drive fleet:</strong>{' '}
                        <span className="mono">100,000 × (0.015 / 365) = 4.11 dead drives/day</span>.
                      </li>
                      <li>
                        <strong>4. Daily rebuild volume (24 TB drives):</strong>{' '}
                        <span className="mono">4.11 × 24 TB = 98.6 TB/day</span> rewritten just to stay steady!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Staff Operational Takeaways</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>Failure is normal state:</strong> At hyperscale, clusters run{' '}
                        <em>permanently degraded</em>—hundreds of drives are rebuilding at any instant.
                      </li>
                      <li>
                        <strong>Model-specific cliffs:</strong> Never buy 100% of a rack from one manufacturing batch
                        or firmware version; a single bad lot at 8% AFR multiplies rebuild traffic &gt;5× overnight.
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
                Notice what this simple calculation proves: at small scale (a 4-drive home NAS at 1.5% AFR), you expect
                only <code>4 × 0.015 = 0.06</code> drive deaths per year (one every ~16 years), so drive failure feels
                like a rare emergency. At cloud scale (100,000 drives), <strong>4+ disks die every single day</strong>{' '}
                and ~99 TB/day of background recovery is baseline steady state!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'markov-mttdl',
      number: '1.2.2',
      title: 'Markov Chain MTTDL Derivation & Correlated Failures',
      depth: 'mechanism',
      summary:
        'Build Continuous-Time Markov Chain intuition from scratch, derive RAID-5 and RAID-6 MTTDL equations, and see why correlated failures shrink real reliability by 100×–1000×.',
      terms: ['MTTDL', 'CTMC', 'Exposure Window', 'Correlated Failure', 'Rebuild Rate'],
      slides: [
        {
          id: 'mttdl-ctmc-primer',
          title: 'First Principles: Modeling Redundancy as a Failure-vs.-Repair Race',
          subtitle: 'What MTTDL and Continuous-Time Markov Chains measure before writing a single equation.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'Data loss happens only when a second (or third) drive dies BEFORE the array finishes rebuilding the first failed drive—a race between failure rate λ and rebuild rate μ.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Redundancy Survives Single Failures</div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose you group <strong><span className="mono">n</span></strong> drives using{' '}
                    <strong>parity</strong> (extra mathematical check blocks computed across the group):
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>RAID-5 (1 parity drive):</strong> Survives <strong>1</strong> drive death. While
                      reconstructing the dead drive onto a spare, the array is <em>degraded</em>—a 2nd failure causes
                      data loss.
                    </li>
                    <li>
                      <strong>RAID-6 (2 parity drives):</strong> Survives <strong>2</strong> simultaneous drive deaths
                      before data loss.
                    </li>
                    <li>
                      <strong>The Race:</strong> Data survives if the <strong>rebuild</strong> finishes before the next
                      disk fails!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">CTMC &amp; MTTDL Vocabulary</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>MTTDL (Mean Time To Data Loss):</strong> Expected years (or hours) until the array loses
                      more drives than its parity can reconstruct.
                    </li>
                    <li>
                      <strong>CTMC (Continuous-Time Markov Chain):</strong> A state diagram where states count how many
                      drives are currently dead (<span className="mono">S₀, S₁, S₂, S_DL</span>), and transitions tick
                      at constant random rates.
                    </li>
                    <li>
                      <strong>Exposure Window (<span className="mono">T_reb</span>) &amp; Rebuild Rate (<span className="mono">μ</span>):</strong>{' '}
                      Hours needed to copy/reconstruct a dead drive (<span className="mono">μ = 1 / T_reb</span>).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the key intuition behind <strong>MTTDL</strong>: an individual disk failing is{' '}
                <em>not</em> data loss! Data loss occurs only when multiple disks fail{' '}
                <strong>within the same rebuild exposure window</strong>. Therefore, anything that makes{' '}
                <code>T_reb</code> longer (bigger 18–24 TB drives, slower rebuild throttling) raises the odds that a
                sibling disk dies mid-rebuild.
              </p>
            </>
          ),
        },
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
                      label: '1. Mean Time in Healthy State S₀',
                      tex: '\\mathbb{E}[T_0] = \\frac{1}{n\\lambda}',
                      note: 'Variables: n = drives in array, λ = per-drive hourly failure rate. With n independent clocks each ticking at rate λ, the first failure occurs at combined rate nλ.',
                    },
                    {
                      label: '2. Degraded State S₁ Race (Repair μ vs. Second Failure)',
                      tex: 'P(S_1 \\to S_{\\text{DL}}) = \\frac{(n-1)\\lambda}{(n-1)\\lambda + \\mu} \\approx \\frac{(n-1)\\lambda}{\\mu}',
                      note: 'Variables: μ = 1/T_reb is rebuild rate (repairs/hr). In S₁, (n−1) surviving drives can fail while 1 rebuild runs. Because μ ≫ (n−1)λ, each S₁ visit loses data with probability ≈ (n−1)λ/μ.',
                    },
                    {
                      label: '3. Expected Visits to S₁ → RAID-5 MTTDL',
                      tex: '\\text{MTTDL}_{\\text{RAID-5}} \\approx \\frac{1}{n\\lambda \\cdot P(S_1 \\to S_{\\text{DL}})} \\approx \\frac{\\mu}{n(n-1)\\lambda^2}',
                      note: 'Notice μ¹ in the numerator and λ² in the denominator: doubling rebuild time (halving μ) cuts RAID-5 MTTDL by 2×, whereas doubling failure rate λ cuts it by 4×!',
                    },
                    {
                      label: '4. Extending One Hop Further → RAID-6 MTTDL',
                      tex: '\\text{MTTDL}_{\\text{RAID-6}} \\approx \\frac{\\mu^2}{n(n-1)(n-2)\\lambda^3}',
                      note: 'Because RAID-6 must lose 3 drives inside the exposure window, μ appears squared (μ²)! Halving rebuild rate μ cuts RAID-6 MTTDL by 2² = 4×, and doubling drive failure rate λ cuts it by 2³ = 8×.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the Markov state diagram above:
              </p>
              <ol>
                <li>
                  <strong>Start at green <code>State S₀</code> (All <code>n</code> drives healthy):</strong> Red arrow
                  points right at rate <code>n·λ</code> because <em>any</em> of the <code>n</code> drives can fail first.
                </li>
                <li>
                  <strong>Enter amber <code>State S₁</code> (1 drive dead, rebuilding):</strong> Now two competing clocks
                  run! The green repair arrow pulls back to <code>S₀</code> at rate <code>μ = 1 / T_reb</code>, while
                  the red failure arrow pushes forward to <code>S₂</code> (or straight to <code>S_DL</code> for RAID-5!)
                  at rate <code>(n−1)·λ</code>.
                </li>
                <li>
                  <strong>Enter purple <code>State S₂</code> (RAID-6 only, 0 parity left):</strong> One more failure among
                  the <code>n−2</code> remaining drives sends the array into the absorbing red state{' '}
                  <code>S_DL (DATA LOSS)</code>.
                </li>
              </ol>
              <p>
                Notice the algebraic beauty: because <code>μ ≫ nλ</code> (rebuilds take hours while failures take
                years), the probability of losing each consecutive race scales by <code>(n−k)λ / μ</code>, giving{' '}
                <code>MTTDL_RAID5 ∝ μ / λ²</code> and <code>MTTDL_RAID6 ∝ μ² / λ³</code>.
              </p>
            </>
          ),
        },
        {
          id: 'mttdl-worked-and-correlation',
          title: 'Worked MTTDL Numbers & Why Correlated Failures Break Naive Math',
          subtitle: 'Compute 12-drive × 18 TB RAID-5 vs. RAID-6 MTTDL on paper—then expose the independence trap.',
          tag: 'Worked Trace & Pitfall',
          fragments: 2,
          takeaway:
            'Independent Markov formulas predict 81,000 years for 12×18 TB RAID-5 and 1.4B years for RAID-6, yet real-world batch defects, rack power/cooling events, and rebuild stress shrink MTTDL by 100×–1000×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hand Calculation: 12 Drives × 18 TB (1.5% AFR)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>1. Failure rate λ:</strong>{' '}
                        <span className="mono">λ = 0.015 / 8,760 = 1.71 × 10⁻⁶ hr⁻¹</span>.
                      </li>
                      <li>
                        <strong>2. Rebuild time T_reb at 150 MB/s:</strong>{' '}
                        <span className="mono">18 TB / (150 MB/s × 3600) = 33.3 hr</span> →{' '}
                        <span className="mono">μ = 1 / 33.3 = 0.030 hr⁻¹</span>.
                      </li>
                      <li>
                        <strong>3. RAID-5 MTTDL (idealized):</strong>{' '}
                        <span className="mono">0.030 / (12 × 11 × (1.71×10⁻⁶)²) ≈ 7.77 × 10⁸ hr ≈ 88,700 yr</span>.
                      </li>
                      <li>
                        <strong>4. RAID-6 MTTDL (idealized):</strong>{' '}
                        <span className="mono">0.030² / (12 × 11 × 10 × (1.71×10⁻⁶)³) ≈ 1.36 × 10¹³ hr ≈ 1.55B yr</span>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Naive MTTDL Overpredicts by 100×–1000×</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>1. Common-cause batches:</strong> All 12 drives in a chassis often share the same factory
                        lot, firmware bug, power rail, and thermal airflow.
                      </li>
                      <li>
                        <strong>2. Rebuild stress amplification:</strong> Rebuilding forces 100% continuous reads on all{' '}
                        <span className="mono">n − 1</span> survivors for 33 hours—raising heat &amp; vibration when
                        parity margin is lowest!
                      </li>
                      <li>
                        <strong>3. Correlation multiplier (<em>α</em>):</strong> If a 1st failure boosts sibling failure
                        rate by <span className="mono">α = 10×</span>, RAID-5 MTTDL drops <span className="mono">10×</span>{' '}
                        and RAID-6 drops <span className="mono">α² = 100×</span>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="And Markov Ignores Latent Sector Errors (UREs) Completely!">
                The 88,700-year RAID-5 number above assumes every surviving sector on all 11 remaining disks reads cleanly
                during the 33-hour rebuild. As the very next section proves, scanning 198 TB of consumer SATA disks hits
                an unreadable sector with &gt;99.9% certainty!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two brittle assumptions baked into classical CTMC MTTDL:
              </p>
              <ul>
                <li>
                  <strong>Assumption 1 — Exponential repair time:</strong> Real disk rebuilds are roughly deterministic
                  (~33 hours at 150 MB/s), not memoryless exponential coin flips, though replacing exponential repair
                  with deterministic time only shifts MTTDL by a small constant factor (~2×).
                </li>
                <li>
                  <strong>Assumption 2 — Statistical independence:</strong> This is the killer assumption! In a 10×
                  correlated failure storm (power brownout, fan failure, or shared manufacturing defect), conditional
                  failure rate in <code>S₁</code> and <code>S₂</code> jumps by <code>α</code>, slashing RAID-6 MTTDL
                  by <code>α²</code> (and ignoring UREs hides the biggest RAID-5 killer of all).
                </li>
              </ul>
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
        'Define URE, LSE, LDPC ECC, and host bus terms, compute URE rebuild failure probabilities across consumer vs. enterprise drives, and classify silent data corruption modes.',
      terms: ['URE', 'Latent Sector Error', 'Bit-Rot', 'Misdirected Write', 'Torn Write', 'Phantom Write'],
      slides: [
        {
          id: 'ure-and-lse-primer',
          title: 'First Principles: Why Drives Fail Single Sectors Silently (URE & LSE)',
          subtitle: 'Drive capacity grew 1,000× while per-bit error rates only improved 10×—turning cold bad sectors into rebuild killers.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'A Latent Sector Error (LSE) hides silently on cold data until a rebuild reads every sector of the array; at 10⁻¹⁴ URE per bit, reading 198 TB hits a URE almost every time.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Media Error Vocabulary (On-Canvas)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>ECC / LDPC (Error-Correcting Code / Low-Density Parity-Check):</strong> Extra math parity
                      bits stored inside every physical sector by the drive itself to fix minor bit noise automatically.
                    </li>
                    <li>
                      <strong>URE (Unrecoverable Read Error):</strong> Datasheet probability per bit read that internal
                      LDPC ECC fails (<span className="mono">10⁻¹⁴</span> on consumer SATA,{' '}
                      <span className="mono">10⁻¹⁵</span> on enterprise SAS, <span className="mono">10⁻¹⁶</span> on
                      enterprise NVMe).
                    </li>
                    <li>
                      <strong>LSE (Latent Sector Error):</strong> A sector whose bits decayed beyond drive ECC while
                      sitting unread—throwing an explicit OS <span className="mono">EIO</span> read error only when
                      finally accessed.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Hardware Stack Terms Used Below</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>HBA (Host Bus Adapter):</strong> The PCIe controller card linking CPU/RAM to SAS/SATA
                      disks.
                    </li>
                    <li>
                      <strong>512e (512-byte emulation):</strong> Physical 4 KiB sectors exposed to legacy software as
                      eight 512-byte sectors—risking half-written &ldquo;torn&rdquo; 4 KiB pages on power loss.
                    </li>
                    <li>
                      <strong>FUA (Force Unit Access):</strong> Write flag asking the drive to bypass volatile DRAM
                      cache and commit straight to non-volatile platter/NAND.
                    </li>
                    <li>
                      <strong>Merkle Tree:</strong> Hash tree where each parent pointer stores the expected checksum of
                      its child block.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1995, a 4 GB hard drive held <code>3.2 × 10¹⁰</code> bits; at a <code>10⁻¹⁴</code> URE rate, reading
                the whole disk only had a <code>0.03%</code> chance of hitting an unreadable bit. Today’s 18 TB drive
                holds <strong>4,500× more bits</strong> (<code>1.44 × 10¹⁴</code> bits), while datasheet URE rates only
                improved by 10×–100×! Worse, an <strong>LSE (Latent Sector Error)</strong> sits invisibly on cold archive
                blocks for months until a degraded RAID-5 rebuild scans every single sector—hitting the bad sector right
                when no redundancy remains.
              </p>
            </>
          ),
        },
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
                      label: '1. Bits Scanned During Full Array Rebuild',
                      tex: 'B = (n - 1) \\times C_{\\text{bytes}} \\times 8',
                      note: 'Variables: n = array drives, C_bytes = bytes per drive, 8 = bits/byte. For 12-drive RAID-5 of 18 TB drives: 11 × 18 TB = 198 TB = 1.584 × 10¹⁵ bits.',
                    },
                    {
                      label: '2. Exact Binomial / Poisson URE Probability',
                      tex: 'P(\\ge 1\\text{ URE}) = 1 - (1 - p_{\\text{bit}})^B \\approx 1 - e^{-B \\cdot p_{\\text{bit}}}',
                      note: 'Variables: p_bit = per-bit URE probability (10⁻¹⁴ consumer SATA; 10⁻¹⁵ enterprise SAS; 10⁻¹⁶ to 10⁻¹⁷ enterprise NVMe).',
                    },
                    {
                      label: '3. Plugging in 198 TB (B = 1.584 × 10¹⁵ bits)',
                      tex: 'p = 10^{-14} \\implies B\\cdot p = 15.84 \\implies P(\\text{URE}) = 1 - e^{-15.84} = 99.99998\\%',
                      note: 'Even at Enterprise SAS p = 10⁻¹⁵, expected UREs = 1.584 → P(≥1 URE) = 79.5%! Single-parity rebuild is Russian roulette at 18 TB.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Latent Sector Error (LSE) vs. Bit-Rot</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An <strong>LSE</strong> occurs when the drive’s own internal LDPC ECC fails on read and the drive
                      returns an explicit <code>MEDIUM ERROR / EIO</code>. LSEs hide quietly on cold sectors for months
                      until a rebuild reads every sector!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why UREs Don’t Always Kill the Whole Volume</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      On RAID-5, hitting one URE during rebuild leaves one 4 KiB stripe unrecoverable (corrupting a file
                      or metadata B-tree). Smart engines (ZFS, Ceph, <code>mdadm</code>) skip the bad block rather than
                      aborting the entire rebuild—or use <strong>RAID-6</strong> so the second parity repairs the URE.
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
                <code>10⁻¹⁵</code>) and empirical field behavior: modern drives use strong <strong>LDPC</strong> internal
                ECC, so actual unrecoverable errors often cluster on physically damaged platters/dies (causing bursts of
                LSEs in a small LBA range) rather than uniform independent single-bit failures. Regardless, Schroeder et
                al. (USENIX FAST 2010) and Bairavasundaram et al. (SIGMETRICS 2007) observed <strong>3%–8% of nearline
                drives developing LSEs</strong> within their first few years—making dual parity (RAID-6 / 3-way
                replication) and periodic background scrubbing mandatory.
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
                    'Drive Response': 'Returns OK with corrupted payload',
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
                Step through all five tabs in the trace above to understand why{' '}
                <strong>drive-internal ECC is never enough</strong>:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (LSE) vs. Steps 2–5 (Silent Corruption):</strong> An LSE is loud—the drive refuses to
                  return bytes and throws <code>EIO</code>. In Steps 2–5, the drive returns <code>0 (Success)</code>{' '}
                  along with wrong bytes!
                </li>
                <li>
                  <strong>Step 3 (Misdirected Write):</strong> Why did drive ECC pass? Because the controller received a
                  valid block B, computed valid ECC for B, and physically wrote both onto LBA A’s platter track!
                </li>
                <li>
                  <strong>Step 4 (Torn 4 KiB Write):</strong> When a <code>512e</code> drive splits an OS 4 KiB page
                  into eight 512 B sectors and power dies halfway, each 512 B sector has valid ECC for its own half,
                  creating a corrupted Franken-page.
                </li>
                <li>
                  <strong>Step 5 (Phantom Write):</strong> The hardest bug in storage! Because the stale block on disk
                  already has valid ECC <em>and</em> the right LBA, any checksum stored <em>inside the block itself</em>{' '}
                  also validates! Only storing the expected hash in the <strong>parent pointer</strong> (Merkle tree,
                  taught in Section 1.3 and Chapter 7) catches a lost write.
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
