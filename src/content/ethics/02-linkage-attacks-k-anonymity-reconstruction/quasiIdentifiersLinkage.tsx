import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function SweeneyLinkageSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sweeney linkage attack joining stripped medical records with public voter registration via ZIP, Sex, and Date of Birth"
    >
      <defs>
        <marker id="swArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Table: De-identified Hospital Data */}
      <rect x="14" y="18" width="254" height="156" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="141" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        &ldquo;Anonymized&rdquo; Hospital Table
      </text>
      <text x="141" y="54" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (Name &amp; SSN stripped)
      </text>
      <line x1="26" y1="64" x2="256" y2="64" stroke="var(--accent-border)" />
      <text x="30" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ZIP | DOB | Sex | Diagnosis
      </text>
      <text x="30" y="102" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        02138 | 1954-06-12 | M | Cardiac
      </text>
      <text x="30" y="122" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        02139 | 1989-11-03 | F | Asthma
      </text>
      <text x="30" y="142" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        02142 | 1972-02-28 | F | Diabetes
      </text>

      {/* Right Table: Voter Roll */}
      <rect x="552" y="18" width="254" height="156" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="679" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Public Voter Registration List
      </text>
      <text x="679" y="54" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (Purchased for $20 in Cambridge)
      </text>
      <line x1="564" y1="64" x2="794" y2="64" stroke="var(--purple-border)" />
      <text x="568" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Name | ZIP | DOB | Sex
      </text>
      <text x="568" y="102" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Gov. Weld | 02138 | 1954-06-12 | M
      </text>
      <text x="568" y="122" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        A. Chen   | 02141 | 1995-01-19 | F
      </text>
      <text x="568" y="142" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        M. Patel  | 02139 | 1980-08-09 | M
      </text>

      {/* Center Join */}
      <rect x="292" y="48" width="236" height="92" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="410" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Relational Join on QIs
      </text>
      <text x="410" y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{5-digit ZIP, DOB, Sex}'}
      </text>
      <text x="410" y="112" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Uniquely identifies 87% of US
      </text>
      <text x="410" y="126" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        population (Sweeney, 2000)
      </text>

      <line x1="268" y1="98" x2="290" y2="98" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#swArrow)" />
      <line x1="552" y1="98" x2="530" y2="98" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#swArrow)" />

      {/* Bottom Output */}
      <rect x="14" y="188" width="792" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="410" y="208" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Re-Identification Result: Gov. William Weld ↔ Diagnosis: Cardiac (100% Exact Match)
      </text>
      <text x="410" y="224" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Privacy depends on what auxiliary tables an attacker possesses—not on whether you deleted the Name column
      </text>
    </svg>
  );
}

export const quasiIdentifiersLinkageTopic: Topic = {
  id: 'quasi-identifiers-linkage',
  number: '2.1',
  title: 'Quasi-Identifiers, Linkage Attacks & Reconstruction',
  summary:
    'Understand why stripping direct PII fails, trace Sweeney and Netflix Prize de-anonymization, and prove Dinur–Nissim Fundamental Law of Information Reconstruction.',
  status: 'ready',
  sections: [
    {
      id: 'quasi-identifiers-pii-failure',
      number: '2.1.1',
      title: 'Quasi-Identifiers & Why PII Stripping Fails',
      depth: 'concept',
      summary:
        'Direct identifiers vs. quasi-identifiers, auxiliary data joins, and a concrete 5-row hospital re-identification walkthrough.',
      terms: ['Direct Identifier', 'Quasi-Identifier', 'Auxiliary Data', 'Re-Identification', 'Linkage Attack'],
      slides: [
        {
          id: 'pii-stripping-primer',
          title: 'We Deleted Name and SSN—Why Is This Dataset Still Toxic?',
          subtitle: 'Vocabulary primer for identifiers, quasi-identifiers, and auxiliary knowledge',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'PII is not a fixed list of columns; any combination of innocent attributes that uniquely marks an individual acts as an identifier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Naive Mistake:</strong> A health analytics team prepares a public CSV by
                  dropping <code>full_name</code>, <code>ssn</code>, <code>email</code>, and{' '}
                  <code>phone</code>, leaving only <code>zip_code</code>, <code>birth_date</code>,{' '}
                  <code>sex</code>, and <code>diagnosis</code>. They declare the file &ldquo;anonymous.&rdquo;
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Direct Identifier</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      An attribute that explicitly singles out a person on its own (e.g., full name, SSN,
                      passport number, email address, device IMEI). Dropping these is necessary—but
                      nowhere near sufficient.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Quasi-Identifier (QI)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A column that looks harmless alone (5-digit ZIP, birthday, gender, browser user-agent,
                      top-5 movie ratings) yet becomes <strong>globally unique</strong> when combined with
                      other QIs.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Auxiliary Data (Side Information)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any external dataset an adversary already has—voter rolls, LinkedIn profiles, public
                      reviews, data-broker tables, or personal acquaintance with one target.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Linkage Attack</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Joining the &ldquo;de-identified&rdquo; dataset with auxiliary data on shared
                      quasi-identifiers to re-attach real identities to sensitive attributes.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional compliance checklists (like HIPAA Safe Harbor&apos;s 18-identifier list) treat
                privacy as a syntactic column-deletion problem: scrub names, street addresses, and IDs,
                and call the remaining table safe.
              </p>
              <p>
                That model broke down as soon as digital public records and commercial data brokers made
                <strong> auxiliary data</strong> cheap and ubiquitous. Privacy is a property of the{' '}
                <em>entire release plus what an attacker already knows</em>—never a property of column names
                in isolation.
              </p>
              <Callout kind="invariant" title="No Such Thing as Safe Unperturbed Microdata">
                If you publish individual rows with high-cardinality timestamps, locations, or behavioral
                traces, replacing names with random hashes (`user_hash_9921`) does not anonymize anyone.
              </Callout>
            </>
          ),
        },
        {
          id: 'sweeney-linkage-svg',
          title: 'Anatomy of a Linkage Attack (Sweeney 1997 / 2000)',
          subtitle: 'Joining stripped hospital discharge records with a $20 voter registration file',
          tag: 'Visual Model',
          takeaway:
            '87% of the US population is uniquely identified by just three innocent fields: 5-digit ZIP, full birth date, and sex.',
          visual: <SweeneyLinkageSvg />,
          notes: (
            <>
              <p>
                In 1997, Latanya Sweeney—then a graduate student at MIT—demonstrated this exact join in
                Massachusetts. The Group Insurance Commission (GIC) released &ldquo;anonymous&rdquo; state
                employee hospital records after stripping names and SSNs.
              </p>
              <p>
                Sweeney bought the Cambridge voter registration list for $20, joined it on{' '}
                <code>(ZIP, DOB, Sex)</code>, and mailed Massachusetts Governor William Weld his personal
                medical diagnosis and prescriptions. Later census analysis (Sweeney 2000; Golle 2006)
                confirmed that <strong>87% of US residents</strong> (and 63% in updated 2000 Census counts)
                are uniquely singled out by those three fields alone.
              </p>
            </>
          ),
        },
        {
          id: 'linkage-worked-table',
          title: 'Worked Example: Re-Identifying a Patient in 5 Rows',
          subtitle: 'Step-by-step relational join and uniqueness calculation',
          tag: 'Worked Example',
          takeaway:
            'Even when ZIP+Sex gives multiple candidates, adding Birth Year or Visit Date drops candidate pool size to 1.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Stripped Clinic Export (5 Patients)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Row</th>
                      <th>ZIP</th>
                      <th>DOB</th>
                      <th>Sex</th>
                      <th>Sensitive Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">#1</td>
                      <td className="mono">02138</td>
                      <td className="mono">1984-04-02</td>
                      <td className="mono">F</td>
                      <td>Migraine</td>
                    </tr>
                    <tr>
                      <td className="mono">#2</td>
                      <td className="mono">02138</td>
                      <td className="mono">1984-09-18</td>
                      <td className="mono">F</td>
                      <td>Asthma</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td className="mono">#3</td>
                      <td className="mono">02138</td>
                      <td className="mono">1979-11-21</td>
                      <td className="mono">M</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Bipolar</td>
                    </tr>
                    <tr>
                      <td className="mono">#4</td>
                      <td className="mono">02139</td>
                      <td className="mono">1991-01-10</td>
                      <td className="mono">F</td>
                      <td>Flu</td>
                    </tr>
                    <tr>
                      <td className="mono">#5</td>
                      <td className="mono">02139</td>
                      <td className="mono">1991-01-10</td>
                      <td className="mono">F</td>
                      <td>Checkup</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Attacker Join Walkthrough</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose an employer knows colleague <em>Bob</em> lives in <code>02138</code>, is male,
                  and posted a birthday photo on <code>Nov 21</code> (born 1979):
                  <br />
                  1. Filter by <code>ZIP=02138</code>: 3 rows match (#1, #2, #3).
                  <br />
                  2. Filter by <code>Sex=M</code>: only <strong>Row #3</strong> remains!
                  <br />
                  3. Even without exact DOB, <code>(ZIP, Sex)</code> already narrowed Row #3 to{' '}
                  <strong>1-in-1 (100% certainty)</strong> → Bob&apos;s diagnosis is Bipolar.
                  <br />
                  4. Notice Rows #4 and #5 share identical QIs (<code>k=2</code>), giving each 50% cover.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how little external information the attacker needed: a public ZIP code and a birthday
              greeting on social media were enough to isolate Row #3 with 100% precision. Even replacing
              dates with ages leaves sparse combinations uniquely exposed.
            </p>
          ),
        },
        {
          id: 'pii-linkage-check',
          title: 'Retrieval Check: Pseudonymized Mobility Logs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="A rideshare startup publishes a dataset of 10 million trips with driver/rider names removed and replaced by HMAC-SHA256(user_id, secret_key). Each row retains exact pickup/dropoff lat-long (10m precision) and 1-second timestamps. Why does this release still fail privacy?"
              scenario="Columns: [rider_hmac, pickup_latlon, dropoff_latlon, timestamp_sec, fare]"
              options={[
                {
                  id: 'a',
                  label: 'SHA-256 is reversible in polynomial time by modern GPUs',
                  detail: 'Cryptographic HMAC-SHA256 is not practically reversible without the secret key.',
                },
                {
                  id: 'b',
                  label: 'Exact home/work coordinates and timestamps act as unique behavioral quasi-identifiers that link to public records or single observed rides',
                  detail: '4 spatiotemporal points uniquely identify 95% of individuals (de Montjoye et al. 2013), and knowing one trip reveals all trips sharing that HMAC.',
                },
                {
                  id: 'c',
                  label: 'Fares are floating-point numbers subject to rounding drift',
                  detail: 'Floating-point rounding in fares does not drive identity linkage here.',
                },
                {
                  id: 'd',
                  label: 'HMAC keys expire after 30 days under GDPR',
                  detail: 'Key rotation affects future exports, not an already published static CSV.',
                },
              ]}
              correctId="b"
              explanation="De Montjoye et al. (2013, 2015) showed that just 4 coarse spatiotemporal points uniquely identify 90–95% of people. Moreover, because rider_hmac is deterministic per rider, identifying a single public trip (e.g., paparazzi photo or office address) links every other sensitive trip for that person."
            />
          ),
          notes: (
            <p>
              In fact, this exact flaw happened in 2014 with NYC Taxi &amp; Limousine Commission trip logs
              (where MD5 medallion hashes were both trivially brute-forced and linkable via celebrity
              pickup photos).
            </p>
          ),
        },
      ],
    },
    {
      id: 'netflix-dinur-nissim',
      number: '2.1.2',
      title: 'Netflix Prize De-Anonymization & Dinur–Nissim Reconstruction',
      depth: 'mechanism',
      summary:
        'Why sparse rating vectors collapse anonymity (Narayanan–Shmatikov 2008) and the Fundamental Law of Information Reconstruction (Dinur–Nissim 2003).',
      terms: ['Sparse Vector Linkage', 'Narayanan–Shmatikov', 'Reconstruction Attack', 'Dinur–Nissim Theorem'],
      slides: [
        {
          id: 'netflix-dinur-primer',
          title: 'Beyond Fixed Columns: Sparse Vectors & Reconstruction Laws',
          subtitle: 'Even without demographic columns, ratings and aggregate queries leak secrets',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'High-dimensional behavior is a fingerprint, and too many overly accurate aggregate queries reconstruct the entire database.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Two Landmark Results:</strong> First, Narayanan &amp; Shmatikov (2008) showed you
                  don&apos;t need ZIP or DOB at all—movie ratings alone re-identify users. Second, Dinur
                  &amp; Nissim (2003) proved that <em>even publishing only noisy sums/counts</em> lets an
                  attacker reconstruct the underlying secret bits if noise is too small!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Netflix Prize Attack (2008)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Netflix released 100M ratings across 480,189 subscribers (17,770 movies) with no
                      names—just <code>(user_id, movie_id, stars, date)</code>. Linking just a handful of
                      public IMDb reviews re-identified users with high confidence because niche movie
                      combinations are ultra-sparse.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Reconstruction Attack</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of matching rows directly, an attacker asks many aggregate queries (counts,
                      sums, means) over overlapping subsets and solves a linear/SAT system to recover
                      almost every individual&apos;s secret bit!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Dinur–Nissim Fundamental Law (2003)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    For a database of <span className="mono">n</span> private bits, any query system that
                    answers <span className="mono">O(n)</span> random subset-sum queries with error strictly
                    smaller than <span className="mono">o(√n)</span> allows polynomial-time reconstruction of{' '}
                    <strong>nearly 100%</strong> of the private bits. Noise <strong>must</strong> grow at
                    least as <span className="mono">Ω(√n)</span> for arbitrary linear queries!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many teams try to escape linkage attacks by saying: <em>&ldquo;Fine, we won&apos;t publish
                individual rows at all—we&apos;ll only let analysts query aggregate counts and
                averages!&rdquo;</em>
              </p>
              <p>
                Dinur and Nissim proved mathematically that naive aggregate APIs still fail catastrophically:
                even adding ±1 or ±5 random noise to every count is shattered once an analyst asks enough
                overlapping subset queries and feeds the noisy constraints into a linear program or SAT
                solver.
              </p>
            </>
          ),
        },
        {
          id: 'netflix-sparsity-chart',
          title: 'Why 8 Movie Ratings Isolate 1 Person Out of 480,189',
          subtitle: 'Information-theoretic uniqueness in sparse high-dimensional vectors',
          tag: 'Visual & Metrics',
          takeaway:
            'Each niche rating cuts the candidate set exponentially; 6–8 obscure items + coarse dates uniquely fingerprint a user.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Narayanan–Shmatikov (2008): % of Netflix Users Uniquely Identified by Auxiliary Info"
                defaultScale="linear"
                items={[
                  {
                    label: '2 random ratings (exact movie + ±14d date)',
                    sublabel: 'Even tiny side knowledge narrows millions of possibilities',
                    value: 68,
                    displayValue: '68%',
                    tone: 'warn',
                  },
                  {
                    label: '4 ratings (2 outside top-500 popular films)',
                    sublabel: 'Long-tail preferences have huge entropy',
                    value: 84,
                    displayValue: '84%',
                    tone: 'warn',
                  },
                  {
                    label: '8 ratings (6 known exactly, ±14d date error)',
                    sublabel: 'Tolerates 2 wrong ratings & 2-week date fuzziness',
                    value: 99,
                    displayValue: '99%',
                    tone: 'danger',
                  },
                ]}
                footnote="Source: Narayanan & Shmatikov, IEEE S&P 2008 ('Robust De-anonymization of Large Sparse Datasets')."
              />

              <div className="panel-box">
                <div className="panel-box-title">Quick Entropy Calculation</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Out of <span className="mono">480,189</span> users, uniquely identifying 1 person needs
                  only <span className="mono">log₂(480,189) ≈ 18.9 bits</span> of information. One obscure
                  movie seen by 1-in-500 subscribers already supplies{' '}
                  <span className="mono">log₂(500) ≈ 9.0 bits</span>—so just <strong>3 obscure films</strong>{' '}
                  (~27 bits) exceed the uniqueness threshold!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice why top-10 blockbusters do not identify someone, whereas niche items do: a film
              watched by 50% of subscribers yields only 1 bit of entropy, while an indie documentary
              watched by 0.2% yields 9 bits. Real user preference histories sit deep in the long tail,
              making &ldquo;scrubbed&rdquo; clickstreams, purchase logs, and embeddings trivially linkable.
            </p>
          ),
        },
        {
          id: 'dinur-nissim-worked-lp',
          title: 'Worked Toy Reconstruction: Solving Noisy Subset Sums',
          subtitle: 'Recovering a 4-person secret disease vector from ±0.4 noisy aggregate counts',
          tag: 'Worked Math',
          takeaway:
            'Overlapping subset queries + small perturbation form a system whose nearest integer solution recovers every secret bit.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Setup: 4 Secret Bits x₁, x₂, x₃, x₄ ∈ &#123;0, 1&#125;</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  True private bits: <span className="mono">x = [1, 0, 1, 1]</span>.
                  <br />
                  The server only returns noisy subset sums <span className="mono">yᵢ = Sᵢ(x) + eᵢ</span>{' '}
                  with bounded error <span className="mono">|eᵢ| ≤ 0.4</span>:
                  <br />
                  • <span className="mono">q₁: x₁ + x₂ = 1.2</span> (true 1)
                  <br />
                  • <span className="mono">q₂: x₂ + x₃ = 0.8</span> (true 1)
                  <br />
                  • <span className="mono">q₃: x₃ + x₄ = 2.1</span> (true 2)
                  <br />
                  • <span className="mono">q₄: x₁ + x₄ = 1.9</span> (true 2)
                  <br />
                  • <span className="mono">q₅: x₁ + x₃ + x₄ = 2.8</span> (true 3)
                </p>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">LP / Rounding Reconstruction</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  1. Solve LP minimizing <span className="mono">maxᵢ |Sᵢ(c) − yᵢ|</span> over{' '}
                  <span className="mono">c ∈ [0,1]⁴</span>:
                  <br />
                  • From <span className="mono">q₃ = 2.1</span>, both <span className="mono">c₃, c₄ ≥ 0.7</span>.
                  <br />
                  • From <span className="mono">q₅ − q₃ ≈ 0.7</span>, <span className="mono">c₁ ≥ 0.6</span>.
                  <br />
                  • From <span className="mono">q₁ − c₁ ≈ 0.3</span>, <span className="mono">c₂ ≤ 0.4</span>.
                  <br />
                  2. Round each <span className="mono">cⱼ</span> at <span className="mono">0.5</span>:
                  <br />
                  Recovered: <strong className="mono" style={{ color: 'var(--danger)' }}>ĉ = [1, 0, 1, 1]</strong>{' '}
                  (<strong>100% exact bit recovery!</strong>)
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Even though the server never returned a single individual row and perturbed every answer,
              combining five linear constraints pinned every variable strictly above or below 0.5. Real
              attacks (such as the US Census Bureau&apos;s own simulated reconstruction attack on its 2010
              summary tables) scaled this idea using commercial SAT/MIP solvers across millions of blocks.
            </p>
          ),
        },
        {
          id: 'dinur-nissim-derivation',
          title: 'Formal Law: Dinur–Nissim Information Reconstruction Bound',
          subtitle: 'Why noise must scale as Ω(√n) unless queries are privacy-budgeted',
          tag: 'Formal Theory',
          takeaway:
            'Any system answering O(n) linear queries within o(√n) error cannot preserve privacy—forcing us toward Differential Privacy.',
          visual: (
            <Derivation
              title="Dinur–Nissim Reconstruction Theorem (2003) — Core Scaling"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Database & Query Model',
                  tex: 'x \\in \\{0,1\\}^n, \\quad q_i(x) = \\sum_{j \\in S_i} x_j, \\quad \\tilde{a}_i = q_i(x) + e_i',
                  note: 'x is the n-person binary secret vector; each subset query S_i sums selected bits and adds perturbation e_i with |e_i| <= E.',
                },
                {
                  label: 'Linear Program Relaxation',
                  tex: '\\text{Find } c \\in [0,1]^n \\text{ s.t. } \\forall i \\in [m], \\; |q_i(c) - \\tilde{a}_i| \\le E',
                  note: 'With m = O(n) random subset queries, any feasible fractional vector c cannot differ from true x on many coordinates without violating the noisy constraints.',
                },
                {
                  label: 'Rounding Error Bound',
                  tex: '\\|\\hat{x} - x\\|_1 \\le O(E^2) \\quad \\text{where } \\hat{x}_j = \\mathbf{1}[c_j \\ge 1/2]',
                  note: 'Discrepancy between c and x adds variance ~ k/4 across k mismatched bits; by Hoeffding/anti-concentration over random subsets, k cannot exceed O(E^2).',
                },
                {
                  label: 'Fundamental Lower Bound on Noise',
                  tex: 'E = o(\\sqrt{n}) \\implies \\frac{\\|\\hat{x} - x\\|_1}{n} = o(1) \\quad (\\text{total reconstruction!})',
                  note: 'If error E grows slower than sqrt(n), the fraction of wrongly reconstructed bits vanishes to 0! To prevent reconstruction across unrestricted queries, noise must be Omega(sqrt(n))—or the query count m must be budgeted.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through equations 1–4. Equation 4 is the bridge between Chapter 2 and Chapter 3: if
                an analyst can ask unrestricted linear queries, preventing reconstruction requires noise of
                order <span className="mono">√n</span> (which destroys accuracy on small groups).
              </p>
              <Callout kind="research" title="2010 US Census Motivation">
                In 2019, the US Census Bureau proved Dinur–Nissim is not merely theoretical: using publicly
                released 2010 tabular summaries, internal researchers reconstructed exact block-level
                race/age/sex microdata for 46% of the US population (71% allowing ±1 year), directly
                motivating the 2020 switch to Differential Privacy.
              </Callout>
            </>
          ),
        },
        {
          id: 'dinur-nissim-check',
          title: 'Retrieval Check: Applying Dinur–Nissim to Query APIs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="An analytics API guards a 10,000-user database (n = 10,000) by refusing queries on groups smaller than 50 users and adding uniform noise in [-3, +3] to every returned count, with NO limit on total queries per analyst. Why does Dinur–Nissim say this fails?"
              scenario="Database size n = 10,000 | Minimum group size = 50 | Per-query noise E = 3 | Unlimited queries"
              options={[
                {
                  id: 'a',
                  label: 'Minimum group size 50 blocks all useful SQL JOINs',
                  detail: 'Query utility on large segments is fine, but privacy is the broken invariant.',
                },
                {
                  id: 'b',
                  label: 'Uniform noise [-3, +3] is biased away from zero',
                  detail: 'Symmetric uniform noise on [-3, +3] has mean 0; the problem is unrestricted query accumulation.',
                },
                {
                  id: 'c',
                  label: 'With unlimited subset queries and E = 3 ≪ √n = 100, solving the linear constraints reconstructs individual bits (and differencing large subsets bypasses the 50-row filter)',
                  detail: 'Unbounded queries with o(√n) error trigger exact/near-exact reconstruction.',
                },
                {
                  id: 'd',
                  label: '10,000 users is too small for SHA-256 hashing',
                  detail: 'Hashing does not stop aggregate linear reconstruction.',
                },
              ]}
              correctId="c"
              explanation="Two failures compound: (1) asking Query(All Users) minus Query(All Except Target) bypasses minimum-cell-size rules via differencing; (2) per Dinur–Nissim, answering O(n) overlapping queries with constant noise E=3 (≪ √10000 = 100) allows LP/SAT reconstruction of the private dataset."
            />
          ),
          notes: (
            <p>
              Minimum-cell-size suppression (&ldquo;hide counts &lt; 50&rdquo;) without a formal{' '}
              <strong>privacy budget</strong> is one of the most common security anti-patterns in
              analytics APIs: differencing and Dinur–Nissim reconstruction defeat it routinely.
            </p>
          ),
        },
      ],
    },
  ],
};
