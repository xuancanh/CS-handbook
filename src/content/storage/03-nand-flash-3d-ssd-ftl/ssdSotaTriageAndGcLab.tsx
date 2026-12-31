import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { NandFtlGcLab } from './labs/NandFtlGcLab';

const NVME_WAF_TRIAGE = `# 1. Inspect NVMe SMART / Health counters & vendor physical NAND writes
nvme smart-log /dev/nvme0n1
# Look for:
#   data_units_written   -> Host 512B * 1000 units written
#   percentage_used      -> Rated P/E endurance consumed (0..100%+)
#   media_errors         -> Unrecoverable ECC / LDPC failures (>0 = danger!)

# 2. Compute real-world Write Amplification (via OCP / vendor smart-log-add)
nvme ocp smart-add-log /dev/nvme0n1   # Physical Media Units Written / Host Units Written
# If Physical / Host > 3.0 on a database node -> missing TRIM, low OP, or mixed lifetimes!

# 3. Reclaim dead blocks cleanly (or use mount -o discard=async on modern kernels)
fstrim -v /var/lib/postgresql
# Fresh empty drive pre-conditioning / full reclaim (DESTRUCTIVE!):
blkdiscard /dev/nvme0n1`;

export const ssdSotaLabTopic: Topic = {
  id: 'ssd-sota-triage-and-gc-lab',
  number: '3.3',
  title: '2024–2026 SSD SOTA, LDPC, Production Triage & GC Lab',
  summary:
    'Understand LDPC soft-decision read retries, NVMe FDP/ZNS write-amplification elimination, Staff nvme-cli WAF telemetry auditing, and experiment with live NAND Garbage Collection.',
  status: 'ready',
  sections: [
    {
      id: 'ssd-sota-ldpc-fdp',
      number: '3.3.1',
      title: '2024–2026 SOTA: LDPC Soft-Decision ECC, FDP/ZNS & Staff Triage',
      depth: 'sota',
      summary:
        'Why aging TLC/QLC drives trigger LDPC soft-read latency spikes, how NVMe Flexible Data Placement (FDP) drives WAF toward 1.0, and how to audit real SSD WAF with nvme-cli.',
      terms: ['LDPC Soft-Decision', 'RBER', 'NVMe FDP', 'ZNS', 'nvme smart-log', 'fstrim'],
      slides: [
        {
          id: 'sota-ldpc-fdp-zns',
          title: 'SOTA SSD Internals: LDPC Soft-Decision & Host Data Placement',
          subtitle: 'As 232–300+ layer QLC/TLC NAND pushes raw bit errors higher, error correction and stream isolation define tail latency.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Modern SSDs survive raw RBER > 10⁻³ via multi-step LDPC soft-decision read retries (causing tail-latency spikes on worn blocks), while NVMe FDP and ZNS segregate hot/cold lifetimes so WAF drops from ~3× toward ~1.0×.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">LDPC Soft-Decision Decoding &amp; Tail Spikes</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>BCH → LDPC:</strong> Hard-threshold BCH ECC gave way to{' '}
                      <strong>Low-Density Parity-Check (LDPC)</strong> codes because TLC/QLC raw bit error rates (RBER)
                      climb toward <span className="mono">10⁻³</span> near rated P/E endurance.
                    </li>
                    <li>
                      <strong>Soft-Decision Read Retries:</strong> When a single hard sense fails LDPC parity checks, the
                      controller re-reads the page <strong>3–7× at shifted V_ref thresholds</strong> to compute
                      log-likelihood ratios (LLRs)—recovering the data cleanly, at the cost of a{' '}
                      <strong>5×–10× read latency outlier</strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">NVMe FDP (Flexible Data Placement) &amp; ZNS</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Why Classic FTLs Amplify Writes:</strong> An oblivious FTL packs short-lived WAL logs and
                      long-lived SSTables into the <em>same</em> erase block—forcing GC to copy the cold SSTable forever!
                    </li>
                    <li>
                      <strong>NVMe ZNS (Ch 4):</strong> Removes L2P/GC entirely; host appends into explicit zones.
                    </li>
                    <li>
                      <strong>NVMe FDP (TP4146):</strong> Keeps normal LBA reads/writes while letting hosts tag each write
                      with a <strong>Placement ID (Reclaim Unit Handle)</strong>—separating hot WALs from cold compacted
                      data in hardware NAND blocks and dropping fleet WAF from ~2.5–3× down to <strong>~1.05×</strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how <strong>NVMe FDP</strong> (adopted by Meta/Google hyperscale fleets in 2023–2025) bridges
              classic FTLs and ZNS: applications like RocksDB or CacheLib can isolate SSTable compaction levels into
              distinct Reclaim Unit Handles without rewriting the entire Linux block stack around sequential-only ZNS
              zones. (Chapter 4 covers NVMe, ZNS, and FDP protocol internals in full detail!)
            </p>
          ),
        },
        {
          id: 'nvme-triage-walkthrough',
          title: 'Staff Triage Recipe: Auditing SSD WAF, Endurance & TRIM Health',
          subtitle: 'Measure Physical NAND Writes vs. Host Writes in production before wear-out or trim storms bite.',
          tag: 'Production Ops',
          visual: (
            <CodeWalkthrough
              title="Auditing NVMe WAF & Health Telemetry (nvme-cli + fstrim)"
              filename="ssd_waf_audit.sh"
              language="bash"
              code={NVME_WAF_TRIAGE}
              steps={[
                {
                  title: '1. Standard NVMe SMART Health & Media Errors',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'nvme smart-log',
                  explanation:
                    'Inspect percentage_used (endurance consumed), available_spare (drops as bad NAND blocks retire), and media_errors (any non-zero unrecoverable ECC error demands replacement).',
                },
                {
                  title: '2. OCP / Vendor Physical-to-Host WAF Ratio',
                  lines: [9, 10, 11],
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
          ),
          terms: ['nvme smart-log', 'OCP Telemetry', 'fstrim', 'blkdiscard', 'available_spare'],
          notes: (
            <Callout kind="production" title="Watch for 100%+ Percentage Used & Read-Only Lockdown">
              Unlike HDDs that gradually rattle or develop scattered LSEs, enterprise SSDs monitor spare erased blocks
              continuously. If <code>available_spare</code> drops to zero (or a severe FTL metadata failure occurs), the
              controller switches the drive into <strong>permanent Read-Only lockdown mode</strong> (<code>media_errors</code>{' '}
              or critical warning bit <code>0x08</code>) so remaining data can still be evacuated cleanly before
              replacing the drive!
            </Callout>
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
              explanation="Physical / Host writes = 4.2 PB / 1.1 PB ≈ 3.82× WAF, rapidly consuming the drive's rated P/E cycles (percentage_used = 88% consumed!). Simultaneously, as worn TLC cells lose charge on cold rows, initial hard-decision reads fail BCH/LDPC parity and trigger 3–7× shifted-threshold LDPC soft-decision retries—keeping media_errors at 0 because the ECC still recovers the page, while tripling p99.9 read tail latency! (And never run blkdiscard on a live mounted drive—it destroys data!)"
            />
          ),
          terms: ['LDPC Soft-Decision', 'WAF', 'percentage_used', 'media_errors'],
          notes: (
            <p>
              Tracking <code>WAF = Physical / Host</code> alongside <code>p99.9</code> read latency gives early warning
              months before <code>percentage_used</code> crosses 100% or LDPC retries give way to unrecoverable{' '}
              <code>media_errors</code>.
            </p>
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
          subtitle: 'Compare Random 4K vs. Sequential vs. 80/20 Hot/Cold workloads across 7%–50% Over-Provisioning.',
          tag: 'Interactive Lab',
          visual: <NandFtlGcLab />,
          notes: (
            <p>
              Experiment 1: Select <code>7% OP</code> + <code>Random 4K</code> and click <strong>Stress +100</strong>{' '}
              — watch <code>WAF</code> climb sharply as Greedy GC struggles to find blocks with empty invalid pages.
              Experiment 2: Switch to <code>28% OP</code> + <strong>Reset</strong> + <strong>Stress +100</strong> — watch
              how extra spare pages dramatically cut valid-page copying and block erases! Experiment 3: Click{' '}
              <strong>TRIM 20%</strong> to watch live pages turn into free-to-reclaim garbage instantly.
            </p>
          ),
        },
      ],
    },
  ],
};
