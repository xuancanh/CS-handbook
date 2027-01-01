import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function S3TierSpectrumSvg() {
  const tiers = [
    {
      name: 'Express One Zone',
      media: 'Single-AZ NVMe',
      ttfb: '~2–5 ms',
      cost: '~$0.11/GB-mo',
      note: '1 AZ domain',
      x: 16,
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
    {
      name: 'S3 Standard',
      media: '≥3 AZs SSD/HDD',
      ttfb: '~25–60 ms',
      cost: '$0.023/GB-mo',
      note: 'Hot multi-AZ',
      x: 150,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'Intelligent-Tier',
      media: 'Auto Freq→Arch',
      ttfb: 'ms (instant)',
      cost: '$0.023→$0.004',
      note: '≥128 KiB only',
      x: 284,
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'Glacier Instant',
      media: '≥3 AZs Cold Disk',
      ttfb: '~40–60 ms',
      cost: '$0.004/GB-mo',
      note: '90d / 128KiB min',
      x: 418,
      tone: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'Glacier Flexible',
      media: '≥3 AZs Spindown',
      ttfb: '1 min–12 h',
      cost: '$0.0036/GB-mo',
      note: '90d + 40KB meta',
      x: 552,
      tone: 'var(--warn)',
      bg: 'var(--warn-soft)',
    },
    {
      name: 'Deep Archive',
      media: 'Robotic Tape',
      ttfb: '12–48 hours',
      cost: '$0.00099/GB',
      note: '180d + 40KB meta',
      x: 686,
      tone: 'var(--danger)',
      bg: 'var(--danger-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 824 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 824, margin: '0 auto' }}
      role="img"
      aria-label="S3 storage tier spectrum from Express One Zone single-AZ NVMe to S3 Standard, Intelligent-Tiering, and Glacier Deep Archive"
    >
      <defs>
        <marker id="s3TierArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <line x1="18" y1="22" x2="804" y2="22" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#s3TierArr)" />
      <text x="18" y="14" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Sub-10 ms NVMe / Higher $/GB
      </text>
      <text x="804" y="14" textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        10⁷× Slower First Byte / 100× Cheaper $/GB
      </text>

      {tiers.map((t) => (
        <g key={t.name}>
          <rect x={t.x} y="34" width="122" height="154" rx="8" fill={t.bg} stroke={t.tone} strokeWidth="1.5" />
          <text x={t.x + 61} y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={t.tone}>
            {t.name}
          </text>
          <line x1={t.x + 10} y1="62" x2={t.x + 112} y2="62" stroke={t.tone} strokeOpacity="0.35" />
          <text x={t.x + 61} y="79" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
            {t.media}
          </text>
          <text x={t.x + 11} y="101" fontSize="7.4" fill="var(--text-muted)">TTFB:</text>
          <text x={t.x + 11} y="114" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {t.ttfb}
          </text>
          <text x={t.x + 11} y="135" fontSize="7.4" fill="var(--text-muted)">Storage:</text>
          <text x={t.x + 11} y="148" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill={t.tone}>
            {t.cost}
          </text>
          <text x={t.x + 61} y="176" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {t.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AiCheckpointFanInSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Synchronized 1,024-GPU LLM checkpoint burst colliding with storage limits versus async CPU-pinned offloading"
    >
      {/* Left: Cluster Burst Timeline */}
      <rect x="12" y="10" width="496" height="188" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="260" y="31" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. Synchronized 1,024-GPU Checkpoint Fan-In vs. Async Staging
      </text>

      {/* Synchronous stall track */}
      <text x="28" y="54" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Synchronous Blocking Checkpoint (Stalls GPU FLOPs!):
      </text>
      <rect x="28" y="61" width="160" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="108" y="79" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        Train Steps 1..500
      </text>
      <rect x="192" y="61" width="176" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="280" y="79" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--danger)">
        6 TiB Burst → 503 Stall (Idle!)
      </text>
      <rect x="372" y="61" width="120" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="432" y="79" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        Resume Step 501
      </text>

      {/* Async track */}
      <text x="28" y="114" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Async CPU-Pinned Offload (Hides S3 Upload Behind Compute):
      </text>
      <rect x="28" y="121" width="160" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="108" y="139" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        Train Steps 1..500
      </text>
      <rect x="192" y="121" width="38" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="211" y="139" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="var(--warn)">
        D2H
      </text>
      <rect x="234" y="121" width="258" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="363" y="139" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        Train Steps 501..1000 (GPUs 100% Busy!)
      </text>

      <rect x="234" y="156" width="196" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="332" y="173" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--accent)">
        BG CPU Threads → S3 (64 MiB Multipart)
      </text>

      {/* Right: Checkpoint Byte Composition */}
      <rect x="520" y="10" width="288" height="188" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="664" y="31" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        2. Why LLM State Is ~16 Bytes / Param
      </text>

      <rect x="536" y="46" width="256" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="548" y="65" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        BF16 Weights + Grads:   4 B / param
      </text>
      <text x="548" y="83" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        FP32 Master Weights:    4 B / param
      </text>
      <text x="548" y="101" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        AdamW Momentum (m, v):  8 B / param
      </text>
      <text x="548" y="120" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Total ≈ 16 B/param (+ RNG/FSDP)
      </text>

      <rect x="536" y="144" width="256" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="664" y="161" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--purple)">
        70B LLM ≈ 1.1 TB · 405B LLM ≈ 6.0 TiB
      </text>
      <text x="664" y="177" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        All ranks flush at once → extreme fan-in!
      </text>
    </svg>
  );
}

export const storageTiersAndAiCheckpointsTopic: Topic = {
  id: 'storage-tiers-and-ai-checkpoint-bursts',
  number: '10.2',
  title: 'S3 Tier Economics (Express One Zone to Glacier) & AI Checkpoint Bursts',
  summary:
    'Navigate the latency-vs-cost Pareto spectrum from single-AZ NVMe S3 Express One Zone through Intelligent-Tiering to Glacier Deep Archive, calculate the 100M tiny-object TCO trap by hand, and engineer 100+ GiB/s AI training checkpoint bursts without 503 throttling.',
  status: 'ready',
  sections: [
    {
      id: 's3-tier-economics',
      number: '10.2.1',
      title: 'S3 Storage Tier Economics: Express One Zone, Intelligent-Tiering & Glacier',
      depth: 'mechanism',
      summary:
        'Map S3 storage classes onto NVMe, multi-AZ disk, and robotic tape hardware; evaluate the Pareto trade-off across $/GB-mo, TTFB, and request fees; and compute why tiny 4 KiB objects cost 8× more in Glacier Deep Archive than S3 Standard.',
      terms: [
        'S3 Express One Zone',
        'directory bucket',
        'S3 Intelligent-Tiering',
        'Glacier Deep Archive',
        'metadata overhead',
        'minimum billable duration',
      ],
      slides: [
        {
          id: 's3-tier-spectrum-primer',
          title: 'The S3 Storage Tier Spectrum: From Sub-10 ms NVMe to Tape Vaults',
          subtitle: 'Mapping Express One Zone, S3 Standard, Intelligent-Tiering, and the three Glacier tiers onto physical media.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'S3 tiers span 7 orders of magnitude in first-byte latency—from co-located single-AZ NVMe (Express One Zone) through multi-AZ erasure-coded disks (Standard) down to 12–48h robotic tape vaults (Deep Archive).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <S3TierSpectrumSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hot &amp; Automated Tiers (Sub-10 ms to 60 ms)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>S3 Express One Zone:</strong> Co-located in one AZ on NVMe using{' '}
                        <strong>directory buckets</strong> and cached <span className="mono">CreateSession</span> auth
                        tokens (skipping per-request IAM/SigV4 round-trips) for ~2–5 ms TTFB. <em>Trade-off:</em>{' '}
                        single-AZ failure domain (99.95% availability).
                      </li>
                      <li>
                        <strong>S3 Standard:</strong> Default multi-AZ tier spreading erasure-coded shards across ≥3
                        AZs for 99.99% availability and 11 nines durability.
                      </li>
                      <li>
                        <strong>S3 Intelligent-Tiering:</strong> Monitors access patterns per object and moves cold
                        objects (≥128 KiB) seamlessly between Frequent, Infrequent, and Archive Instant tiers with zero
                        retrieval fees.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Cold &amp; Archival Glacier Tiers (Instant to 48 h)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Glacier Instant Retrieval:</strong> Cold multi-AZ spinning-disk tier with millisecond
                        TTFB (~40–60 ms) for rarely accessed medical/media archives, but 10× higher per-GET fees and a
                        90-day / 128 KiB floor.
                      </li>
                      <li>
                        <strong>Glacier Flexible Retrieval:</strong> Asynchronous restore in 1–5 min (Expedited), 3–5 h
                        (Standard), or 5–12 h (Bulk) for backups.
                      </li>
                      <li>
                        <strong>Glacier Deep Archive:</strong> Lowest cost (~$0.99/TB/mo) on spun-down / robotic tape
                        vaults—12–48 h restore time and 180-day minimum billing.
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
                Read the 6-tier spectrum from left to right. Every jump right trades away either{' '}
                <strong>access latency</strong> or <strong>minimum commitment flexibility</strong> in exchange for a
                dramatically lower monthly storage rate.
              </p>
              <p>
                Notice why <strong>S3 Express One Zone</strong> breaks the usual ~30–50 ms S3 barrier: (1) compute and
                storage sit in the same Availability Zone, eliminating cross-AZ optical fiber round-trips; (2) data
                resides on all-NVMe drives instead of high-capacity HDDs; and (3) clients open a lightweight{' '}
                <code>CreateSession</code> token instead of paying full IAM policy evaluation on every single HTTP
                request. Just remember that losing that single AZ loses Express One Zone availability—so use it for
                ephemeral shuffle, caching, or intermediate checkpoints backed up asynchronously.
              </p>
            </>
          ),
        },
        {
          id: 's3-tiers-pareto-comparison',
          title: 'Pareto Comparison: Cost ($/GB-mo), TTFB Latency, Durability & Hidden Fees',
          subtitle: 'Evaluating the full S3 pricing matrix—including minimum billable size, minimum days, and per-1,000 request taxes.',
          tag: 'Economics & Pareto',
          fragments: 1,
          takeaway:
            'Storage $/GB-mo is only one axis of the Pareto curve: cold tiers impose 90–180 day minimum commitments, 128 KiB billable floors, per-GB retrieval fees, and 10× higher PUT/transition fees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical First-Byte Read Latency Across S3 Tiers (Log₁₀ Scale, ms)"
                defaultScale="log"
                items={[
                  {
                    label: 'S3 Express One Zone (NVMe Directory Bucket)',
                    sublabel: 'Single-AZ · CreateSession auth · ~2–5 ms',
                    value: 3,
                    displayValue: '~3 ms TTFB',
                    tone: 'ok',
                  },
                  {
                    label: 'S3 Standard / Intelligent-Tiering (Freq)',
                    sublabel: 'Multi-AZ EC (≥3 AZs) · ~25–60 ms',
                    value: 40,
                    displayValue: '~40 ms TTFB',
                    tone: 'accent',
                  },
                  {
                    label: 'S3 Glacier Instant Retrieval',
                    sublabel: 'Multi-AZ · 90-day min · higher per-GET fee',
                    value: 55,
                    displayValue: '~55 ms TTFB',
                    tone: 'purple',
                  },
                  {
                    label: 'Glacier Deep Archive (Tape / Cold Vault)',
                    sublabel: '12–48 h async restore · $0.00099/GB-mo',
                    value: 43200000,
                    displayValue: '12–48 hours',
                    tone: 'danger',
                  },
                ]}
                footnote="12 hours = 43,200,000 ms plotted on log scale to visualize the 7-order-of-magnitude latency gap between single-AZ NVMe and Deep Archive tape."
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">
                    S3 Storage Class Pareto Matrix (Illustrative us-east-1 Reference Rates)
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.4rem 0.45rem' }}>Tier</th>
                        <th style={{ padding: '0.4rem 0.45rem' }}>$/GB-mo</th>
                        <th style={{ padding: '0.4rem 0.45rem' }}>TTFB</th>
                        <th style={{ padding: '0.4rem 0.45rem' }}>Fault Domain</th>
                        <th style={{ padding: '0.4rem 0.45rem' }}>Min Days / Size</th>
                        <th style={{ padding: '0.4rem 0.45rem' }}>PUT / Retrieval Fee</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}><strong>Express One Zone</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~$0.11</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~2–5 ms</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>1 AZ (99.95%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>None / None</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~$0.0011/1K PUT · $0 ret</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--accent)' }}><strong>S3 Standard</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.023</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~25–60 ms</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>≥3 AZs (99.99%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>None / None</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.005/1K PUT · $0 ret</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--teal)' }}><strong>Intelligent-Tiering</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.023→$0.004</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~25–60 ms</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>≥3 AZs (99.9%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>None / ≥128 KiB</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.0025/1K objs/mo · $0 ret</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--purple)' }}><strong>Glacier Instant</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.004</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~40–60 ms</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>≥3 AZs (99.9%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>90d / 128 KiB min</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.02/1K PUT · $0.03/GB ret</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--warn)' }}><strong>Glacier Flexible</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.0036</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">1 min–12 h</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>≥3 AZs (99.99%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>90d / +40 KB meta</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.03/1K PUT · $0.01/GB ret</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.4rem 0.45rem', color: 'var(--danger)' }}><strong>Deep Archive</strong></td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.00099</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">12–48 h</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>≥3 AZs (99.99%)</td>
                        <td style={{ padding: '0.4rem 0.45rem' }}>180d / +40 KB meta</td>
                        <td style={{ padding: '0.4rem 0.45rem' }} className="mono">$0.05/1K PUT · $0.02/GB ret</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Study the last two columns of the Pareto table carefully—this is where production storage budgets
                succeed or blow up:
              </p>
              <ul>
                <li>
                  <strong>Express One Zone is cheaper per request than Standard:</strong> Even though its{' '}
                  <code>$/GB-mo</code> (~$0.11) is ~5× higher than S3 Standard ($0.023), its per-request PUT/GET fees
                  are significantly lower. If your workload churns millions of short-lived shuffle files per hour and
                  deletes them within minutes, Express One Zone can actually cost <em>less</em> than Standard!
                </li>
                <li>
                  <strong>Intelligent-Tiering’s 128 KiB cliff:</strong> Objects under <code>128 KiB</code> are never
                  auto-tiered below Frequent Access (and incur no monitoring fee), while objects ≥128 KiB avoid retrieval
                  fees entirely.
                </li>
                <li>
                  <strong>Glacier’s minimum duration &amp; metadata overhead:</strong> Deleting a Deep Archive object on
                  day 10 still charges all remaining 170 days, and every object carries <strong>40 KB</strong> of
                  metadata overhead!
                </li>
              </ul>
              <Callout kind="research" title="2024–2025 SOTA: Express One Zone Atomic Append">
                S3 Express One Zone directory buckets now support native atomic append writes onto open objects, making
                single-AZ NVMe buckets practical for streaming telemetry logs and incremental checkpoint tails without
                rewriting whole objects.
              </Callout>
            </>
          ),
        },
        {
          id: 's3-tiny-object-tco-trap',
          title: 'Worked TCO Trap: Why 100 Million 4 KiB Files Cost More in Glacier Deep Archive',
          subtitle: 'Hand-calculating the 40 KB metadata tax, PUT/transition fees, and early-deletion bills on small objects.',
          tag: 'Worked TCO Math',
          fragments: 2,
          takeaway:
            'Storing 100M tiny 4 KiB files (400 GB raw) in Glacier Deep Archive bills 3.2 TB of S3 Standard metadata ($73.60/mo) + $5,000 transition fees—costing 8× MORE per month than S3 Standard ($9.20/mo) unless compacted first!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Worked TCO Trap: 100,000,000 × 4 KB Files (400 GB Raw) — Standard vs. Deep Archive"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Baseline S3 Standard monthly storage + ingest cost',
                    tex: '\\text{Payload} = 10^8 \\times 4\\text{ KB} = 400\\text{ GB} \\implies \\text{Storage} = 400 \\times \\$0.023 = \\$9.20\\text{/mo},\\quad \\text{PUTs} = \\frac{10^8}{1,000} \\times \\$0.005 = \\$500',
                    note: 'In S3 Standard, there is no extra per-object metadata tax beyond your 400 GB payload.',
                  },
                  {
                    label: '2. Glacier Deep Archive 40 KB/object metadata tax (32 KB Standard + 8 KB Glacier)',
                    tex: '\\text{Meta}_{\\text{Std}} = 10^8 \\times 32\\text{ KB} = 3,200\\text{ GB} \\times \\$0.023 = \\$73.60\\text{/mo}; \\quad \\text{Deep} = 10^8 \\times (4+8)\\text{ KB} = 1,200\\text{ GB} \\times \\$0.00099 = \\$1.19\\text{/mo}',
                    note: 'AWS bills 32 KB of index metadata per archived object at S3 Standard rates ($73.60/mo) plus 8 KB at Deep Archive rates ($1.19/mo) = $74.79/mo — 8.1× MORE expensive than S3 Standard!',
                  },
                  {
                    label: '3. Lifecycle transition / PUT fee shock (10× Standard)',
                    tex: '\\text{Transition Fee} = \\frac{10^8\\text{ objects}}{1,000} \\times \\$0.05 = \\$5,000\\text{ one-time (vs. } \\$500\\text{ in Standard!)}',
                    note: 'Moving 100M tiny objects via Lifecycle costs $5,000 upfront—requiring ~500 months of hypothetical savings that never even happen because storage itself jumped 8.1×!',
                  },
                  {
                    label: '4. The Compaction Fix: Bundle into 64 MB Parquet / Tar Archives',
                    tex: 'N_{\\text{bundles}} = \\frac{400\\text{ GB}}{64\\text{ MB}} = 6,250\\text{ objects} \\implies \\text{Deep Storage} \\approx \\$0.40\\text{/mo},\\quad \\text{PUT Fee} = \\$0.31',
                    note: 'Compacting tiny files 16,000:1 collapses metadata overhead to 250 MB and cuts Deep Archive transition cost from $5,000 to 31 cents!',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why the 40 KB Metadata Tax Exists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Tape cartridges cannot do random key lookups! To keep{' '}
                      <span className="mono">LIST</span>, key names, ETags, restore states, and vault cartridge offsets
                      instantly queryable on hot SSD/disk while the payload sits offline, S3 stores{' '}
                      <strong>32 KB</strong> in S3 Standard metadata + <strong>8 KB</strong> in Glacier metadata per
                      object.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Production Rule: Compact Before Tiering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Never attach a blind lifecycle rule transitioning raw 4 KiB IoT/log JSONs into Glacier. Always
                      batch or compact small records into <strong>≥64–128 MiB</strong> Parquet, ORC, or indexed tar
                      bundles first—or filter lifecycle rules with{' '}
                      <span className="mono">ObjectSizeGreaterThan: 131072</span> (128 KiB).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through every line of the derivation above—this is one of the most expensive real-world AWS billing
                mistakes in production data engineering. Using decimal GB/KB for billing clarity (<code>400 GB</code>{' '}
                raw payload across <code>100 million</code> tiny <code>4 KB</code> objects):
              </p>
              <ul>
                <li>
                  <strong>S3 Standard:</strong> <code>400 GB × $0.023 = $9.20/mo</code>.
                </li>
                <li>
                  <strong>Glacier Deep Archive:</strong> Each object adds <code>32 KB</code> billed at S3 Standard
                  (<code>3,200 GB × $0.023 = $73.60/mo</code>) plus <code>8 KB</code> billed at Deep Archive
                  (<code>$74.79/mo</code> total)—<em>more than 8× the monthly bill of S3 Standard</em>, plus a{' '}
                  <code>$5,000</code> lifecycle transition charge!
                </li>
                <li>
                  <strong>Same trap in Glacier Instant Retrieval:</strong> Its <code>128 KiB</code> minimum billable
                  object size means a 4 KiB object is billed as 128 KiB (<code>32×</code> inflation!).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'ai-checkpoint-burst-sizing',
      number: '10.2.2',
      title: 'Sizing AI/ML Distributed Checkpoint Bursts (100+ GiB/s Fan-In)',
      depth: 'sota',
      summary:
        'Understand synchronized GPU checkpoint fan-in bursts, calculate exact 100+ GiB/s checkpoint bandwidth, multipart part size, prefix fan-out, and VIP pooling, and hide S3 upload latency via async CPU-pinned staging.',
      prerequisites: ['Section 10.2.1 (S3 Tiers)'],
      terms: ['AI checkpoint burst', 'CRT', 'aws-c-s3', 'Multipart Upload', 'prefix fan-out', 'DNS VIP pooling'],
      slides: [
        {
          id: 'ai-checkpoint-burst-primer',
          title: 'The Synchronized AI Checkpoint Fan-In Problem',
          subtitle: 'Why 1,024+ GPUs dumping terabytes of model and optimizer state at barrier sync can stall expensive FLOPs.',
          tag: 'Problem Primer',
          fragments: 2,
          takeaway:
            'Mixed-precision LLM training writes ~16 bytes/parameter of weights plus optimizer state simultaneously across all ranks at checkpoint barriers—creating extreme burst fan-in that stalls GPU goodput unless storage sustains 100+ GiB/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AiCheckpointFanInSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why LLM Checkpoints Are Multi-Terabyte
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Not just inference weights:</strong> To resume training bit-accurately after a GPU/NVLink
                        crash, you must save FP32 master weights (4 B), BF16 weights/grads (2–4 B), and AdamW{' '}
                        <span className="mono">m, v</span> moments (8 B) ≈ <strong>12–16 bytes/parameter</strong>!
                      </li>
                      <li>
                        <strong>Scale examples:</strong> A <strong>70B</strong> model checkpoint is{' '}
                        <strong>~1.0–1.1 TB</strong>; a <strong>405B</strong> frontier model is{' '}
                        <strong>~6.0 TiB</strong> (plus RNG states and FSDP sharding metadata).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Burst-Bound Economics (GPU Goodput Loss)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Synchronized fan-in:</strong> Unlike web logs that trickle in smoothly, all 1,024 GPUs
                        hit a barrier every 15–30 minutes and fire writes simultaneously.
                      </li>
                      <li>
                        <strong>Why storage speed = compute budget:</strong> If a 1,024-GPU cluster stalls for 5
                        minutes every 20 minutes waiting on S3 <span className="mono">503 SlowDown</span>, you lose{' '}
                        <strong>20% of your entire GPU cluster budget</strong> to idle waiting!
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
                In large-scale AI pretraining, hardware failures (HBM ECC errors, NVLink resets, PSU trips) occur daily on
                clusters of 1,024–16,384 GPUs. Clusters therefore checkpoint frequently—every 15 to 30 minutes—so a crash
                never wastes hours of compute.
              </p>
              <p>
                Look at the top vs. bottom tracks in the diagram: if GPUs block synchronously while streaming 6 TiB to S3
                and hit <code>503 SlowDown</code> or single-TCP bottlenecks, every stalled minute burns thousands of
                dollars of H100/B200 time. Our goal is either a <strong>&lt;30 s burst</strong> or{' '}
                <strong>async CPU-pinned staging</strong> that reduces GPU pause time to ~1–2 seconds!
              </p>
            </>
          ),
        },
        {
          id: 'ai-checkpoint-burst-math',
          title: 'Step-by-Step Sizing: 100+ GiB/s Checkpoint Math Without 503 SlowDown',
          subtitle: 'Computing required GiB/s, multipart part size, PUT/s rate, parallel prefix count, and AWS CRT VIP pooling.',
          tag: 'Capacity Math',
          fragments: 2,
          takeaway:
            'To flush a 6.0 TiB 405B checkpoint in 30 s (204.8 GiB/s), size 64 MiB Multipart parts (3,277 PUT/s), fan keys across ≥64 hash prefixes, and pool dozens of TLS sockets across distinct S3 front-end VIPs via AWS CRT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Checkpoint Burst Sizing Equations</div>
                <MathFormula
                  tex="B_{\text{ckpt}} = \frac{S_{\text{ckpt}}}{T_{\text{window}}}, \qquad R_{\text{PUT}} = \frac{B_{\text{ckpt}}}{S_{\text{part}}}, \qquad N_{\text{prefixes}} \ge \left\lceil \frac{R_{\text{PUT}}}{3,500} \times \text{Margin} \right\rceil"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  <strong>Variables:</strong> <span className="mono">S_ckpt</span> = total checkpoint size;{' '}
                  <span className="mono">T_window</span> = target flush duration; <span className="mono">S_part</span>{' '}
                  = S3 Multipart part size; <span className="mono">Margin</span> = 3×–4× skew/burst safety margin.
                </div>
              </div>

              <Derivation
                title="Worked Sizing: 405B Model Checkpoint (6.0 TiB) in 30 Seconds on 128 × 8-GPU Nodes"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Target aggregate ingress bandwidth (and per-node NIC share)',
                    tex: 'B_{\\text{ckpt}} = \\frac{6.0\\text{ TiB} \\times 1,024\\text{ GiB/TiB}}{30\\text{ s}} = 204.8\\text{ GiB/s} \\;(\\approx 1.76\\text{ Tbps total} \\implies 1.6\\text{ GiB/s per node})',
                    note: 'Note: A 70B model (~1.05 TiB) in a tighter 10 s window similarly demands 107.5 GiB/s (~924 Gbps).',
                  },
                  {
                    label: '2. Concurrent Multipart PUT rate (compare 16 MiB vs. 64 MiB parts)',
                    tex: 'R_{\\text{PUT}}(64\\text{ MiB}) = \\frac{204.8 \\times 1,024\\text{ MiB/s}}{64\\text{ MiB}} = 3,277\\text{ PUT/s} \\quad \\Big(\\text{vs. } 13,107\\text{ PUT/s at } 16\\text{ MiB!}\\Big)',
                    note: 'Choosing 64 MiB parts cuts metadata Quorum commits 4× while keeping per-rank staging buffers tiny (64 MiB × pipeline depth).',
                  },
                  {
                    label: '3. Parallel prefix shard fan-out (with 4× instant-burst margin)',
                    tex: 'N_{\\text{prefixes}} \\ge \\left\\lceil \\frac{3,277}{3,500} \\times 4 \\right\\rceil = 4 \\;(\\text{at } 64\\text{ MiB}),\\; \\text{Use } 64\\text{–}256\\text{ hash prefixes } (\\texttt{xx/ckpt\_step/rank\_r})',
                    note: 'With 256 2-hex prefixes, even a burst at 16 MiB parts (13,107 PUT/s) puts only ~51 PUT/s on each shard—zero 503 SlowDown!',
                  },
                  {
                    label: '4. S3 DNS VIP pooling for multi-100Gbps per-node NICs',
                    tex: '\\text{1 TLS socket} \\approx 10\\text{–}25\\text{ Gbps} \\implies \\text{Need } \\ge 16\\text{–}64\\text{ sockets across distinct S3 DNS VIPs per node}',
                    note: 'AWS CRT (aws-c-s3) resolves multiple S3 A-records so traffic never bottlenecks on a single S3 front-end load-balancer IP.',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Multipart Part-Size Sweet Spot (64–128 MiB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Parts smaller than 16 MiB flood the S3 metadata Witness Quorum with needless PUTs. Parts larger
                      than 256 MiB inflate tail-retry cost if one socket resets. <strong>64–128 MiB</strong> maximizes
                      TCP window saturation and minimizes metadata QPS.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Express One Zone + Async Tiering Pattern
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Many frontier training stacks burst high-frequency checkpoints onto{' '}
                      <strong>S3 Express One Zone</strong> (NVMe, ultra-low tail latency) for rapid 5-minute restarts,
                      while copying every 10th milestone checkpoint asynchronously to multi-AZ <strong>S3 Standard</strong>{' '}
                      for AZ-level durability.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four sizing steps cleanly. Notice how every layer of the stack must match:
              </p>
              <ol>
                <li>
                  <strong>Bandwidth math:</strong> <code>6.0 TiB / 30 s = 204.8 GiB/s</code>. Across 128 nodes (each
                  with 8 GPUs and e.g. 400–800 Gbps NICs), each node only needs <code>1.6 GiB/s (~12.8 Gbps)</code>,
                  which easily fits inside modern datacenter fabrics if connections are balanced.
                </li>
                <li>
                  <strong>Metadata QPS math:</strong> Dividing <code>204.8 GiB/s</code> by <code>64 MiB</code> parts
                  yields <code>3,277 PUT/s</code>—right near a single shard’s <code>3,500 PUT/s</code> cliff! Because a
                  new checkpoint step creates brand-new keys, prepending a 2-hex hash splits that load 256 ways from
                  second zero.
                </li>
                <li>
                  <strong>TCP/VIP math:</strong> Standard single-endpoint SDK clients often reuse one DNS A-record,
                  pinning all sockets onto a single S3 front-end VIP (~10–25 Gbps cap). Using{' '}
                  <strong>AWS CRT (<code>aws-c-s3</code>)</strong> stripes Multipart PUTs across many DNS VIPs and
                  handles out-of-order upload retries in C.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'async-checkpointing-and-check',
          title: 'Async Non-Blocking Checkpointing, Conditional Commit & Retrieval Check',
          subtitle: 'Hiding S3 upload latency behind CPU-pinned staging buffers, atomic manifest barriers, and verifying burst sizing.',
          tag: 'SOTA & Retrieval Check',
          fragments: 1,
          takeaway:
            'Copying checkpoint tensors from GPU VRAM to pinned host DRAM (~1–2 s) lets GPUs resume training immediately while background CRT threads stream hashed-prefix Multipart uploads and commit an atomic If-None-Match manifest.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Async CPU-Pinned Staging, Hash Prefixing & Atomic Manifest Commit"
                filename="async-s3-ckpt.py"
                language="python"
                code={`import hashlib, boto3
from botocore.config import Config

# 1. Prepend 2-hex hash prefix BEFORE step_xxxxxx to distribute across 256 warm shards
def ckpt_key(step: int, rank: int) -> str:
    h = hashlib.blake2b(f"{step}:{rank}".encode(), digest_size=1).hexdigest()
    return f"{h}/checkpoints/step_{step:06d}/rank_{rank:04d}.safetensors"

# 2. Async 2-stage offload: GPU VRAM -> CPU pinned DRAM (~1.5s), then GPUs resume step+1!
#    Background host threads stream 64 MiB Multipart PUTs via AWS CRT across many S3 VIPs
s3 = boto3.client("s3", config=Config(max_pool_connections=128, retries={"mode": "adaptive"}))

# 3. Rank 0 writes atomic completion barrier ONLY after all 1,024 ranks upload cleanly
s3.put_object(
    Bucket="ml-checkpoints",
    Key=f"manifests/step_{50000:06d}.done",
    Body=b'{"ranks": 1024, "status": "complete"}',
    IfNoneMatch="*",   # Atomic CAS: fails 412 PreconditionFailed if already committed!
)`}
                steps={[
                  {
                    title: 'Hash Prefix Before Step ID',
                    lines: [5, 6, 7],
                    tag: 'Zero 503 SlowDown',
                    explanation:
                      'Placing the 2-hex hash BEFORE step_050000 fans every checkpoint step across 256 independent lexicographic shards immediately instead of slamming one fresh step prefix.',
                  },
                  {
                    title: 'CPU-Pinned Async Offload + High Pool',
                    lines: [9, 10, 11],
                    tag: 'Zero GPU Stall',
                    explanation:
                      'Copying tensors over PCIe Gen5 to pinned CPU memory takes ~1–2 s; GPUs immediately resume training while background CRT threads stream 64 MiB parts across multiple S3 VIPs.',
                  },
                  {
                    title: 'Atomic Barrier via IfNoneMatch="*"',
                    lines: [14, 15, 16, 17, 18],
                    tag: '2024+ S3 CAS',
                    explanation:
                      'Rank 0 commits the completion marker with IfNoneMatch="*"—preventing split-brain training restarts from clobbering or partially overwriting the step manifest.',
                  },
                ]}
              />

              <Fragment index={1}>
                <CheckQuestion
                  scenario="A 1,024-GPU job dumps 8 TiB checkpoints every 20 minutes under s3://bucket/run42/step_001/rank_0000..1023 using 16 MiB multipart parts (~25,000 PUT/s burst), and immediately hits HTTP 503 SlowDown despite S3 supporting dynamic auto-splitting."
                  prompt="Why does the job still suffer 503 SlowDown, and what fixes it?"
                  options={[
                    {
                      id: 'a',
                      label: 'S3 Express One Zone caps buckets at 1,000 total objects.',
                      detail: 'Buckets must stay under 1,000 keys to avoid throttling.',
                    },
                    {
                      id: 'b',
                      label: 'Strong Read-After-Write Consistency limits every bucket to 100 PUT/s.',
                      detail: 'Witness Quorums serialize all bucket writes globally.',
                    },
                    {
                      id: 'c',
                      label: 'Every new step writes 25,000 PUT/s into a brand-new cold prefix (/run42/step_001/) hitting a single 3,500 PUT/s shard before reactive auto-splitting can divide it; leading with a 2-hex hash prefix and raising part size to 64–128 MiB fixes it.',
                      detail: 'Hash prefixing fans load across 256 shards from second zero, and 64–128 MiB parts cut PUT/s by 4×–8×.',
                    },
                    {
                      id: 'd',
                      label: 'S3 Multipart Upload requires each part to be at least 5 GiB.',
                      detail: 'Smaller parts trigger 503 SlowDown errors.',
                    },
                  ]}
                  correctId="c"
                  explanation="Dynamic auto-splitting is reactive over tens of seconds to minutes; suddenly bursting 25,000 PUT/s into a brand-new lexicographic prefix (/run42/step_001/) overwhelms a single 3,500 PUT/s index shard immediately. Leading with a 2-hex hash prefix fans the burst across 256 partitions (~98 PUT/s each), and increasing Multipart part size from 16 MiB to 64–128 MiB cuts PUT/s 4×–8×."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice one vital sizing constraint for <strong>async CPU-pinned checkpointing</strong>: your background
              upload window must finish <em>before the next checkpoint interval starts</em> (and your host must have
              enough spare DRAM—e.g. <code>6.0 TiB / 128 nodes = 48 GiB</code> per node—to stage one checkpoint in pinned
              memory while training continues). If S3 upload speed lags behind checkpoint frequency, backpressure will
              eventually force GPUs to wait for the previous upload to drain!
            </p>
          ),
        },
      ],
    },
  ],
};
