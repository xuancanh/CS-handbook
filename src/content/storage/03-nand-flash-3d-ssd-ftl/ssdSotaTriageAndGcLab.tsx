import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';
import { NandFtlGcLab } from './labs/NandFtlGcLab';

const NVME_WAF_TRIAGE = `# 1. Inspect NVMe SMART / Health counters & vendor physical NAND writes
nvme smart-log /dev/nvme0n1
# Look for:
#   data_units_written   -> Host 512B * 1000 units written
#   percentage_used      -> Rated P/E endurance consumed (0..100%+)
#   available_spare      -> Remaining reserve erase blocks (drops as bad blocks retire)
#   media_errors         -> Unrecoverable ECC / LDPC failures (>0 = danger!)

# 2. Compute real-world Write Amplification (via OCP / vendor smart-log-add)
nvme ocp smart-add-log /dev/nvme0n1   # Physical Media Units Written / Host Units Written
# If Physical / Host > 3.0 on a database node -> missing TRIM, low OP, or mixed lifetimes!

# 3. Reclaim dead blocks cleanly (or use mount -o discard=async on modern kernels)
fstrim -v /var/lib/postgresql
# Fresh empty drive pre-conditioning / full reclaim (DESTRUCTIVE!):
blkdiscard /dev/nvme0n1`;

function LdpcAndFdpSvg() {
  return (
    <svg
      viewBox="0 0 800 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="LDPC Soft-Decision Read Retry shifting V_ref thresholds vs NVMe Flexible Data Placement (FDP) isolating hot and cold streams"
    >
      <defs>
        <marker id="sotaArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: LDPC Soft-Decision Read */}
      <rect x="14" y="14" width="374" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="201" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        1. LDPC Soft-Decision Read Retries (5×–10× Tail Spike)
      </text>

      {/* Overlapping distributions */}
      <path d="M 70 112 Q 112 52, 154 112" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M 134 112 Q 176 52, 218 112" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="48" y1="112" x2="245" y2="112" stroke="var(--text-muted)" strokeWidth="1" />

      {/* 1 Hard V_ref vs shifted soft V_refs */}
      <line x1="144" y1="54" x2="144" y2="122" stroke="var(--text)" strokeWidth="1.8" />
      <text x="144" y="132" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--text)">
        Hard V_ref
      </text>
      <line x1="128" y1="62" x2="128" y2="115" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="160" y1="62" x2="160" y2="115" stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* Retry flow box */}
      <rect x="254" y="48" width="122" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="315" y="65" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text)">
        Retry Escalation
      </text>
      <text x="315" y="81" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        1. Hard Read fails ECC
      </text>
      <text x="315" y="96" textAnchor="middle" fontSize="7" fill="var(--warn)">
        2. 3–7× shifted V_ref reads
      </text>
      <text x="315" y="111" textAnchor="middle" fontSize="7" fill="var(--ok)">
        3. Compute soft LLRs → OK!
      </text>

      <text x="201" y="164" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Saves worn data (media_errors = 0) at the cost of p99.9 read latency spikes!
      </text>

      {/* Right: Classic FTL vs NVMe FDP */}
      <rect x="412" y="14" width="374" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="599" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        2. NVMe FDP: Isolating Hot vs. Cold Lifetimes
      </text>

      {/* Oblivious FTL */}
      <rect x="426" y="46" width="346" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="436" y="63" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        Oblivious FTL (WAF ~2.5–3×):
      </text>
      <text x="436" y="79" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Blk 0 = [Hot WAL | Cold SSTable | Hot WAL | Cold SSTable] → GC copies Cold!
      </text>

      {/* FDP Isolated */}
      <rect x="426" y="102" width="346" height="48" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="436" y="119" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        NVMe FDP Placement IDs (WAF ~1.05×):
      </text>
      <text x="436" y="133" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text)">
        RUH 0 (Hot): [WAL | WAL | WAL | WAL]   ·   RUH 1 (Cold): [SST | SST | SST | SST]
      </text>

      <text x="599" y="168" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        Hot WALs expire together (0 copies!); keeps normal 4 KiB LBA random reads/writes!
      </text>
    </svg>
  );
}

export const ssdSotaLabTopic: Topic = {
  id: 'ssd-sota-triage-and-gc-lab',
  number: '3.3',
  title: '2024–2026 SSD SOTA, LDPC, Production Triage & GC Lab',
  summary:
    'Understand LDPC soft-decision read retries, NVMe FDP/ZNS write-amplification elimination, TBW/DWPD endurance budgets, Staff nvme-cli WAF telemetry auditing, and experiment with live NAND Garbage Collection.',
  status: 'ready',
  sections: [
    {
      id: 'ssd-sota-ldpc-fdp',
      number: '3.3.1',
      title: '2024–2026 SOTA: LDPC Soft-Decision ECC, FDP/ZNS & Staff Triage',
      depth: 'sota',
      summary:
        'See why aging TLC/QLC drives trigger LDPC soft-read latency spikes, how NVMe Flexible Data Placement (FDP) and ZNS drive WAF toward 1.0, and how to audit real SSD WAF, TBW, and DWPD with nvme-cli.',
      terms: ['LDPC Soft-Decision', 'RBER', 'NVMe FDP', 'ZNS', 'TBW', 'DWPD', 'nvme smart-log', 'fstrim'],
      slides: [
        {
          id: 'sota-ldpc-fdp-zns',
          title: 'SOTA SSD Internals: LDPC Soft-Decision & Host Data Placement',
          subtitle: 'As 232–300+ layer QLC/TLC NAND pushes raw bit errors higher, error correction and stream isolation define tail latency.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Modern SSDs survive raw RBER > 10⁻³ via multi-step LDPC soft-decision read retries (causing 5×–10× tail-latency spikes on worn blocks), while NVMe FDP and ZNS segregate hot/cold lifetimes so WAF drops from ~3× toward ~1.05×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LdpcAndFdpSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">LDPC Soft-Decision Decoding &amp; Tail Spikes</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>BCH → LDPC:</strong> Hard-threshold <strong>BCH (Bose–Chaudhuri–Hocquenghem)</strong>{' '}
                        ECC gave way to <strong>LDPC (Low-Density Parity-Check)</strong> codes because TLC/QLC{' '}
                        <strong>RBER (Raw Bit Error Rate)</strong> climbs toward <span className="mono">10⁻³</span> near
                        rated P/E endurance.
                      </li>
                      <li>
                        <strong>Soft-Decision Read Retries:</strong> When a single hard-threshold sense fails LDPC
                        parity checks, the controller re-reads the page <strong>3–7× at shifted <MathFormula tex="V_{\text{ref}}" />{' '}
                        thresholds</strong> to build probabilistic <strong>LLRs (Log-Likelihood Ratios)</strong>—recovering
                        the data cleanly, at the cost of a <strong>5×–10× read latency outlier</strong>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">NVMe FDP (Flexible Data Placement) &amp; ZNS</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Classic FTLs Amplify Writes:</strong> An oblivious FTL packs short-lived WAL logs
                        and long-lived LSM SSTables into the <em>same</em> erase block—forcing GC to copy the cold
                        SSTable repeatedly!
                      </li>
                      <li>
                        <strong>NVMe ZNS (Zoned Namespaces, Ch 4):</strong> Removes device-side L2P/GC almost
                        entirely; the host appends sequentially into explicit NAND zones (zero GC WAF, requires
                        zone-aware software).
                      </li>
                      <li>
                        <strong>NVMe FDP (TP4146):</strong> Keeps normal random 4 KiB LBA reads/writes while letting
                        hosts tag each write with a <strong>Placement ID / RUH (Reclaim Unit Handle)</strong>—isolating
                        hot WALs from cold compacted SSTables in hardware blocks and dropping fleet WAF from ~2.5–3× down
                        to <strong>~1.05×</strong>!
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
                Walk through both halves of the diagram above to see how modern 2024–2026 hyperscale SSDs attack the two
                biggest NAND failure and cost bottlenecks:
              </p>
              <ol>
                <li>
                  <strong>Left diagram (LDPC Soft-Decision Read Retries):</strong> As a block ages or sits warm,
                  adjacent <MathFormula tex="V_{\text{th}}" /> peaks begin to overlap. A fast single{' '}
                  <em>hard read</em> at the default <MathFormula tex="V_{\text{ref}}" /> gives only 0 or 1 per bit—too
                  many flipped bits for parity to solve. By re-sensing the same wordline 3–7 times at slightly shifted{' '}
                  <MathFormula tex="V_{\text{ref}}" /> offsets, the controller learns <em>how confident</em> each cell is
                  (soft <strong>LLRs</strong>) and feeds those probabilities into an iterative LDPC solver. The read
                  succeeds (<code>media_errors = 0</code>), but paying 5–7 NAND reads in a row causes a sudden{' '}
                  <code>p99.9</code> latency spike!
                </li>
                <li>
                  <strong>Right diagram (NVMe FDP vs. ZNS):</strong> Notice why hyperscale fleets (Meta, Google) rapidly
                  adopted <strong>NVMe FDP</strong> in 2023–2025: RocksDB or CacheLib can keep standard LBA filesystems
                  and simply pass a <strong>Reclaim Unit Handle (RUH)</strong> hint on writes so short-lived WALs and
                  long-lived SSTable levels never share an erase block—achieving ZNS-like ~1.05× WAF without rewriting
                  the OS block stack! (Chapter 4 covers NVMe, ZNS, and FDP protocol details.)
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'nvme-triage-walkthrough',
          title: 'Staff Triage Recipe: Auditing SSD WAF, TBW/DWPD & TRIM Health',
          subtitle: 'Measure Physical NAND Writes vs. Host Writes in production and translate datasheet TBW/DWPD specs into remaining drive life.',
          tag: 'Production Ops',
          fragments: 1,
          takeaway:
            'Divide Physical Media Units Written (OCP smart-add-log) by Host Units Written (nvme smart-log) to expose hidden WAF; high WAF burns through rated TBW = Capacity × DWPD × 365 × Years years ahead of schedule.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Auditing NVMe WAF & Health Telemetry (nvme-cli + fstrim)"
                filename="ssd_waf_audit.sh"
                language="bash"
                code={NVME_WAF_TRIAGE}
                steps={[
                  {
                    title: '1. Standard NVMe SMART Health & Media Errors',
                    lines: [2, 3, 4, 5, 6, 7],
                    tag: 'nvme smart-log',
                    explanation:
                      'Inspect percentage_used (rated P/E life consumed), available_spare (drops as bad NAND blocks retire), and media_errors (any non-zero unrecoverable ECC error demands replacement).',
                  },
                  {
                    title: '2. OCP / Vendor Physical-to-Host WAF Ratio',
                    lines: [10, 11],
                    tag: 'Real WAF',
                    explanation:
                      'Divide Physical Media Units Written by Host Data Units Written. Healthy workloads run 1.05–1.5×; seeing WAF > 3× signals missing TRIM, insufficient OP, or hot/cold mixing.',
                  },
                  {
                    title: '3. Safe TRIM / Discard Hygiene',
                    lines: [14, 15, 16],
                    tag: 'fstrim / discard',
                    explanation:
                      'Use periodic fstrim or kernel async discard (discard=async) so deleted extents free NAND blocks without stalling foreground reads; reserve blkdiscard strictly for reprovisioning empty drives.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Datasheet Endurance Decoder: TBW, DWPD &amp; smart-log Counters</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div style={{ minWidth: 0 }}>
                      <MathFormula
                        tex="\text{TBW} = \text{Capacity (TB)} \times \text{DWPD} \times 365 \times \text{Years}"
                        display
                      />
                      <p style={{ margin: '0.3rem 0 0' }}>
                        <strong>Worked Example:</strong> A <strong>3.84 TB</strong> enterprise SSD rated at{' '}
                        <strong>1 DWPD (Drive Writes Per Day)</strong> over a 5-year warranty guarantees{' '}
                        <span className="mono">3.84 × 1 × 365 × 5 ≈ 7,008 TBW</span> (Terabytes Written by the host
                        under the vendor’s reference WAF!).
                      </p>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>TBW (Terabytes Written):</strong> Total cumulative host bytes guaranteed over warranty.
                          If your workload causes <strong>WAF = 3.8×</strong> instead of 1.2×, you burn rated P/E cycles
                          ~3× faster!
                        </li>
                        <li>
                          <strong><code>nvme smart-log</code> vs. <code>ocp smart-add-log</code>:</strong> Standard{' '}
                          <code>smart-log</code> tracks <code>data_units_written</code> (host writes in 512 B × 1,000 =
                          512 KB chunks) and <code>percentage_used</code>; <strong>OCP (Open Compute Project)</strong>{' '}
                          <code>smart-add-log</code> adds raw <em>Physical Media Units Written</em> so you can compute
                          exact field WAF!
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['nvme smart-log', 'OCP Telemetry', 'TBW', 'DWPD', 'fstrim', 'blkdiscard', 'available_spare'],
          notes: (
            <>
              <p>
                Walk through the three <code>nvme-cli</code> triage steps and the endurance decoder panel together:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<code>nvme smart-log</code>):</strong> Always check <code>percentage_used</code>{' '}
                  (0–100%+; can even exceed 100% if drive still has spare blocks), <code>available_spare</code> (starts
                  at 100% and drops toward <code>available_spare_threshold</code> as factory-bad or worn blocks retire),
                  and <code>media_errors</code>.
                </li>
                <li>
                  <strong>Step 2 (<code>nvme ocp smart-add-log</code>):</strong> Standard NVMe SMART only reports what
                  the <em>host</em> sent (<code>data_units_written</code>), hiding internal GC copies. Comparing{' '}
                  <code>Physical Media Units Written / Host Units Written</code> reveals true field WAF and tells you
                  immediately whether missing <code>fstrim</code> or low OP is silently chewing through your{' '}
                  <strong>TBW / DWPD</strong> budget.
                </li>
              </ol>
              <Callout kind="production" title="Watch for 100%+ Percentage Used & Read-Only Lockdown">
                Unlike HDDs that gradually rattle or develop scattered LSEs, enterprise SSDs monitor spare erased blocks
                continuously. If <code>available_spare</code> drops to zero (or a severe FTL metadata failure occurs),
                the controller switches the drive into <strong>permanent Read-Only lockdown mode</strong> (critical
                warning bit <code>0x08</code>) so remaining data can still be evacuated cleanly before replacing the
                drive!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-ldpc-waf-triage',
          title: 'Retrieval Check: LDPC Soft-Read Outliers & Production WAF Audit',
          subtitle: 'Interpret NVMe SMART telemetry and soft-decision ECC latency tails.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On a 2-year-old TLC NVMe database fleet, nvme smart-log shows media_errors = 0, percentage_used = 88%, and ocp smart-add-log reports Physical Media Writes = 4.2 PB vs. Host Writes = 1.1 PB. Meanwhile, p99.9 read latency on cold historical rows has tripled over the past month without any rise in CPU or queue depth."
              prompt="What is the best combined diagnosis and remediation?"
              options={[
                {
                  id: 'a',
                  label: 'WAF = 3.82× (check fstrim/OP/hot-cold isolation to stop burning remaining 12% endurance), AND cold worn cells drifted in V_th, forcing multi-step LDPC soft-decision read retries that triple p99.9 read tail latency before failing completely',
                  detail: '4.2 / 1.1 = 3.82× WAF; LDPC soft-decision read retries succeed (media_errors=0) while spiking read latency',
                },
                {
                  id: 'b',
                  label: 'media_errors = 0 proves the NAND cells have zero bit errors; the p99.9 spike must be ZBR inner-zone seek delay',
                  detail: 'NVMe SSDs have ZBR platters',
                },
                {
                  id: 'c',
                  label: 'WAF = 0.26× (excellent compression), and percentage_used = 88% means 88% of NAND is still healthy',
                  detail: 'percentage_used counts remaining life rather than used life',
                },
                {
                  id: 'd',
                  label: 'The drive ran out of DRAM and silently reverted to HMB; running blkdiscard /dev/nvme0n1 live will restore p99.9',
                  detail: 'blkdiscard optimizes live databases non-destructively',
                },
              ]}
              correctId="a"
              explanation="Physical / Host writes = 4.2 PB / 1.1 PB ≈ 3.82× WAF, rapidly consuming the drive's rated P/E cycles (percentage_used = 88% consumed!). Simultaneously, as worn TLC cells lose charge on cold rows, initial hard-decision reads fail LDPC parity and trigger 3–7× shifted-threshold LDPC soft-decision retries—keeping media_errors at 0 because the ECC still recovers the page, while tripling p99.9 read tail latency! (And never run blkdiscard on a live mounted drive—it destroys data!)"
            />
          ),
          terms: ['LDPC Soft-Decision', 'WAF', 'percentage_used', 'media_errors'],
          notes: (
            <>
              <p>
                Verify every clue in the triage scenario:
              </p>
              <ul>
                <li>
                  <strong>WAF math:</strong> <MathFormula tex="4.2\text{ PB} / 1.1\text{ PB} \approx 3.82\times" />. Note
                  that option (c) inverted the fraction (<MathFormula tex="1.1 / 4.2 = 0.26" />) and misread{' '}
                  <code>percentage_used</code> (which measures wear <em>consumed</em>, meaning only 12% remains!).
                </li>
                <li>
                  <strong>Why <code>media_errors = 0</code> yet <code>p99.9</code> tripled:</strong> LDPC soft-decision
                  read retries successfully recovered the cold worn rows so zero uncorrectable errors occurred—but
                  re-reading at shifted <MathFormula tex="V_{\text{ref}}" /> thresholds multiplied single-read latency
                  5×–10× on those aging blocks.
                </li>
                <li>
                  <strong>Why option (d) is catastrophic:</strong> <code>blkdiscard /dev/nvme0n1</code> immediately
                  deallocates every block on the entire drive, wiping the live database! Tracking{' '}
                  <code>WAF = Physical / Host</code> alongside <code>p99.9</code> read latency gives early warning
                  months before <code>percentage_used</code> crosses 100% or LDPC retries give way to unrecoverable{' '}
                  <code>media_errors</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'nand-ftl-gc-lab-section',
      number: '3.3.2',
      title: 'Interactive Lab: NAND Block Erase, GC & Over-Provisioning WAF',
      depth: 'sota',
      summary:
        'Watch live physical NAND blocks fill with Valid and Invalid pages, compare Greedy vs. Windowed GC under 7% vs. 28% OP, and see TRIM collapse WAF.',
      terms: ['FTL', 'Greedy GC', 'Over-Provisioning', 'WAF', 'TRIM'],
      slides: [
        {
          id: 'nand-ftl-gc-lab-slide',
          title: 'Interactive Lab: NAND Flash FTL & Garbage Collection Visualizer',
          subtitle: 'Compare Random 4K vs. Sequential vs. 80/20 Hot workloads across 7%–50% Over-Provisioning.',
          tag: 'Interactive Lab',
          visual: <NandFtlGcLab />,
          notes: (
            <>
              <p>
                Run this <strong>guided 3-experiment solo walkthrough</strong> on the live 12-block (96-page) FTL
                simulator above—every experiment starts from a pre-filled steady-state drive so you immediately observe
                real Garbage Collection behavior:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — 7% Consumer OP WAF Spike &amp; pSLC Exhaustion Cliff:</strong>
                  <ul>
                    <li>
                      Select <strong>7% OP</strong> (<code>89 user LBAs / 96 physical pages</code>), leave Host Write
                      Workload on <strong>Random 4K</strong> and GC Victim Selection on <strong>Greedy</strong>, then
                      click <strong>Stress +100</strong>.
                    </li>
                    <li>
                      <em>Observe:</em> Watch blocks flash amber as Greedy GC picks victims, copies valid blue pages
                      before erasing, and drives <strong>Measured Write Amplification (WAF)</strong> sharply upward
                      while <strong>pSLC Burst Buffer Fill</strong> hits <code>100% (DIRECT QLC/TLC CLIFF!)</code>.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 2 — 28% Enterprise OP &amp; Hot/Cold Wear-Leveling:</strong>
                  <ul>
                    <li>
                      Click <strong>28% OP</strong> (<code>75 user LBAs / 96 physical pages</code> — resets cleanly),
                      keep <strong>Random 4K</strong> + <strong>Greedy</strong>, and click <strong>Stress +100</strong>.
                      Compare <strong>Measured Write Amplification (WAF)</strong> and <strong>Total Block Erases</strong>{' '}
                      against Experiment 1: extra spare pages slash valid-page copying and block erases dramatically!
                    </li>
                    <li>
                      <em>Bonus test:</em> Switch to <strong>80/20 Hot</strong>, click <strong>Reset</strong>, then run{' '}
                      <strong>Stress +100</strong> under <strong>Greedy</strong> vs. <strong>Windowed (d=3)</strong> vs.{' '}
                      <strong>FIFO</strong> and compare <code>Min / Max P/E</code> wear spread.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 3 — Instant Garbage Creation with TRIM 20%:</strong>
                  <ul>
                    <li>
                      Switch back to <strong>7% OP</strong> (or <strong>14% OP</strong>), run <strong>Burst +16</strong>{' '}
                      twice, then click <strong>TRIM 20%</strong>.
                    </li>
                    <li>
                      <em>Observe:</em> Roughly 20% of blue <strong>Valid</strong> pages immediately turn into amber{' '}
                      <strong>Invalid/Garbage (×)</strong> pages without any GC copying, freeing pSLC headroom and
                      drastically lowering WAF on your next <strong>Stress +100</strong>!
                    </li>
                  </ul>
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
