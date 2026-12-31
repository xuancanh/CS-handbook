import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function LrcVsClaySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Azure Local Reconstruction Codes LRC(12,2,2) reading 6 chunks in one local group versus Clay Coupled-Layer MSR code reading 1/4 sub-chunks across 13 helpers"
    >
      {/* Left: Azure LRC(12, 2, 2) */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Azure LRC(12, 2, 2) — Non-MDS Local Repair
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        16 total chunks (1.33×) · 1-node repair reads ONLY 6 chunks!
      </text>

      {/* Group 0 */}
      <rect x="24" y="58" width="174" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="111" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--teal)">
        Local Group 0 (L0 = D0⊕…⊕D5)
      </text>
      <text x="111" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        [D0: DEAD] D1 D2 D3 D4 D5 + L0
      </text>
      <text x="111" y="114" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Reads 6 chunks locally → 50% traffic!
      </text>

      {/* Group 1 */}
      <rect x="210" y="58" width="178" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="299" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)">
        Local Group 1 (Idle!)
      </text>
      <text x="299" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        D6 D7 D8 D9 D10 D11 + L1
      </text>
      <text x="299" y="114" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        0 reads from Group 1 or P0, P1!
      </text>

      <rect x="24" y="140" width="364" height="54" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="206" y="158" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--teal)">
        Global Parities: P0, P1 (over all 12 data chunks)
      </text>
      <text x="206" y="176" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Tolerates ALL 3-node failures + most 4-node failures (fails if 4 die in Group 0).
      </text>

      {/* Right: Clay MSR */}
      <rect x="418" y="10" width="390" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="613" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Clay(14, 10, d=13) — Coupled-Layer MSR Code
      </text>
      <text x="613" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Full MDS (4 faults, 1.40×) + Minimal 3.25× repair bandwidth!
      </text>

      <rect x="432" y="58" width="362" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="613" y="75" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Sub-Packetized into t = 4ᵐ = 256 Layers (Pairwise Coupled)
      </text>
      <text x="613" y="94" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Chunk D0 DEAD → Contact d = 13 helpers, read ONLY 1/4 of each!
      </text>
      <text x="613" y="114" textAnchor="middle" fontSize="7.7" fill="var(--ok)">
        13 × 0.25 = 3.25× chunk bytes (67.5% less than RS(10,4) 10×!)
      </text>

      <rect x="432" y="140" width="362" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="158" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Hits Dimakis Cut-Set MSR Bound (Both Network &amp; Disk Read!)
      </text>
      <text x="613" y="176" textAnchor="middle" fontSize="7.7" fill="var(--warn)">
        Trade-off: 256 sub-chunks per stripe → best for large MiB objects (Ceph RGW).
      </text>
    </svg>
  );
}

export const lrcAndRepairOptimalCodesTopic: Topic = {
  id: 'lrc-and-repair-optimal-codes',
  number: '6.2',
  title: 'Repair-Optimal Codes: LRC, Hitchhiker & Clay (MSR)',
  summary:
    'Why 98%+ of production failures are single-chunk losses where RS(k,m) wastes k× network traffic, how Local Reconstruction Codes (LRC) halve repair I/O, and how MSR/Hitchhiker/Clay hit the Dimakis repair lower bound.',
  status: 'ready',
  sections: [
    {
      id: 'rs-repair-amplifier-and-lrc',
      number: '6.2.1',
      title: 'The RS Repair Amplifier & Local Reconstruction Codes (LRC)',
      depth: 'mechanism',
      summary:
        'Single-node failure dominance, Azure LRC(12,2,2) and HDFS-XOR local groups cutting repair reads by 2×, and the deliberate non-MDS trade-off.',
      terms: ['Repair Amplifier', 'LRC', 'Azure WAS', 'HDFS-XOR', 'Locality', 'Non-MDS'],
      slides: [
        {
          id: 'lrc-halves-repair-traffic',
          title: 'Stage 3/4 — The RS Repair Tax & Local Reconstruction Codes (LRC)',
          subtitle: 'Rebuilding 1 lost chunk in RS(12,4) reads 12× chunks across racks; LRC reads only 6×.',
          tag: 'Locality Optimization',
          fragments: 1,
          takeaway:
            'Because >98% of production disk/node failures are single-chunk losses, Azure LRC(12,2,2) adds 2 cheap local XOR parities so single-node recovery reads only k/2 = 6 chunks at 1.33× overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Single-Chunk Degraded Repair Network & Disk Read Amplification (Multiples of Lost Chunk Size)"
                defaultScale="linear"
                items={[
                  { label: 'RS(12, 4) MDS', sublabel: '1.33× storage · reads all 12 data chunks', value: 12.0, displayValue: '12.0×', tone: 'danger' },
                  { label: 'RS(10, 4) MDS', sublabel: '1.40× storage · reads 10 chunks', value: 10.0, displayValue: '10.0×', tone: 'warn' },
                  { label: 'Azure LRC(12, 2, 2)', sublabel: '1.33× storage · reads 6 in 1 local group', value: 6.0, displayValue: '6.0×', tone: 'accent' },
                  { label: 'Clay(14, 10, d=13) MSR', sublabel: '1.40× storage · reads 1/4 from 13 helpers', value: 3.25, displayValue: '3.25×', tone: 'ok' },
                  { label: '3x Replication', sublabel: '3.00× storage · reads 1 replica', value: 1.0, displayValue: '1.0×', tone: 'teal' },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Production Origin: Windows Azure Storage & HDFS-XOR">
                  In <strong>Windows Azure Storage (Huang et al., USENIX ATC &apos;12)</strong>, 98%+ of repairs recover a
                  single erased fragment. Replacing <code>RS(12, 4)</code> (1.33× overhead, 12 reads/repair) with{' '}
                  <code>LRC(12, 2, 2)</code> keeps the exact same <strong>1.33×</strong> storage factor while cutting
                  degraded-read and single-node rebuild I/O in <strong>half</strong> (6 reads)—significantly reducing
                  cross-rack TOR saturation and speeding up degraded customer GETs!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Standard Reed–Solomon minimizes <strong>storage space</strong>, not <strong>repair I/O</strong>. When
                a single 20 TB HDD dies in a cluster running <code>RS(12, 4)</code>, reconstructing that 20 TB requires
                reading <code>12 × 20 TB = 240 TB</code> across the datacenter network—saturating top-of-rack uplinks
                and hurting latency for every degraded read to the missing chunk!
              </p>
              <p>
                <strong>Local Reconstruction Codes (LRC)</strong> sacrifice strict MDS optimality (specifically, 4
                simultaneous losses inside the same local group are unrecoverable because that group has 1 local + 2
                global = 3 equations for 4 unknowns) in exchange for halving single-node repair cost. In{' '}
                <strong>HDFS-XOR / LRC</strong>, placing each local group inside a single rack or minimizing cross-rack
                transfers yields dramatic network savings.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'msr-hitchhiker-and-clay',
      number: '6.2.2',
      title: 'Dimakis MSR Lower Bound, Hitchhiker & Clay Codes',
      depth: 'internals',
      summary:
        'Information-theoretic repair bandwidth lower bound, sub-packetization across d helper nodes, Hitchhiker piggypacking, and Clay Coupled-Layer codes in Ceph.',
      terms: ['MSR', 'Dimakis Bound', 'Sub-Packetization', 'Hitchhiker', 'Clay Code', 'Pairwise Coupling'],
      slides: [
        {
          id: 'dimakis-msr-bound-and-clay',
          title: 'Stage 4/5 — MSR Codes & Clay: Achieving Both MDS Space AND Minimal Repair I/O',
          subtitle: 'What if you contact MORE helpers (d > k), but read only a tiny fraction from each?',
          tag: 'Information Theory',
          fragments: 1,
          takeaway:
            'Dimakis et al. (2010) proved an MDS code contacting d helpers needs only d / (d − k + 1) × chunk size in repair bandwidth; Clay codes achieve this exact MSR bound by coupling layers of a scalar RS code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LrcVsClaySvg />
              <Fragment index={1}>
                <Derivation
                  title="Dimakis MSR Cut-Set Repair Bandwidth Bound (Minimum Storage Regenerating)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Contact d Helpers (k ≤ d ≤ n − 1)',
                      tex: '\\gamma_{\\text{MSR}}(n, k, d) = \\frac{d}{d - k + 1} \\cdot \\frac{B}{k}',
                      note: 'Here B/k is 1 chunk size. Standard RS sets d = k, giving γ = k · (B/k) = k× chunk size.',
                    },
                    {
                      label: 'Maximizing d = n − 1 (All Surviving Nodes Help)',
                      tex: '\\gamma_{\\text{MSR}}(14, 10, 13) = \\frac{13}{13 - 10 + 1} = \\frac{13}{4} = 3.25\\times \\text{ chunk size}',
                      note: 'Instead of reading 100% from 10 helpers (10×), read 25% from 13 helpers = 3.25× (67.5% network & disk read reduction) while keeping full MDS 4-fault tolerance!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the counterintuitive magic of <strong>Regenerating Codes</strong>: contacting{' '}
                <em>more</em> nodes (<MathFormula tex="d = 13" /> instead of <MathFormula tex="k = 10" />) transfers{' '}
                <em>dramatically fewer total bytes</em>! Why? Because each helper only reads and sends{' '}
                <MathFormula tex="1 / (d - k + 1)" /> of its stored chunk, and the algebraic coupling across{' '}
                sub-packetized layers cancels out the unwanted data terms during repair.
              </p>
              <p>
                Two landmark practical designs brought this theory into production:
              </p>
              <ul>
                <li>
                  <strong>Hitchhiker (Rashmi et al., SIGCOMM &apos;14):</strong> Built atop standard <code>RS(k, m)</code>{' '}
                  in HDFS by splitting stripes into two sub-stripes and &ldquo;piggybacking&rdquo; linear functions of
                  sub-stripe A onto parities of sub-stripe B—cutting repair traffic by ~25–45% with tiny sub-packetization
                  (<MathFormula tex="t = 2" />).
                </li>
                <li>
                  <strong>Clay (Coupled-Layer) Codes (Vajha et al., USENIX FAST &apos;18):</strong> Applies a reversible
                  2×2 <em>Pairwise Coupling Transform</em> across <MathFormula tex="t = (d - k + 1)^{\lceil n / (d-k+1) \rceil}" />{' '}
                  sub-layers of an ordinary scalar MDS code (e.g., <code>ISA-L RS</code>), hitting BOTH the exact MSR
                  network bandwidth bound AND optimal sequential/aligned disk read I/O!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-lrc-vs-clay',
          title: 'Retrieval Check: LRC vs. Clay (MSR) Trade-Offs',
          subtitle: 'Choose the optimal code based on failure tolerance, object size, and repair I/O.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A cloud storage team evaluates Azure LRC(12, 2, 2) versus Ceph Clay(14, 10, d=13) for two workloads: Workload X stores tiny 64 KiB hot objects requiring strict single-failure tolerance with minimal fan-out (touching few nodes on degraded read); Workload Y stores 64 MiB video/checkpoint blobs needing full 4-failure MDS durability at 1.4× overhead and minimal cross-rack repair bandwidth."
              prompt="Which pairing of code to workload (and reason) is correct?"
              options={[
                {
                  id: 'a',
                  label: 'Use Clay for Workload X (64 KiB) because 256 sub-chunks reduce disk seeks, and LRC for Workload Y because LRC is strictly MDS.',
                  detail: 'Sub-packetizing 64 KiB into 256 sub-chunks creates 256 B fragments; LRC is non-MDS.',
                },
                {
                  id: 'b',
                  label: 'Use RS(10, 4) for both because RS touches fewer nodes than LRC and uses less repair bandwidth than Clay.',
                  detail: 'RS(10,4) reads 10 nodes (more than LRC’s 6) and transfers 10× bytes (more than Clay’s 3.25×).',
                },
                {
                  id: 'c',
                  label: 'Use 3x replication for Workload Y because Clay cannot survive 4 simultaneous node failures.',
                  detail: 'Clay(14,10) is a full MDS code and survives any 4 simultaneous failures.',
                },
                {
                  id: 'd',
                  label: 'Use LRC for Workload X (only touches 6 nodes per degraded read, avoiding Clay’s sub-packetization fragmentation on 64 KiB objects) and Clay for Workload Y (full 4-failure MDS durability + 3.25× MSR repair bandwidth cleanly amortized over 64 MiB blobs).',
                  detail: 'Clay’s sub-packetization excels on multi-MiB blobs, while LRC minimizes helper fan-out and latency on smaller objects.',
                },
              ]}
              correctId="d"
              explanation="Clay(14, 10, d=13) achieves full 4-failure MDS durability and cuts single-node repair traffic from 10× to 3.25×, but requires sub-packetizing each stripe into hundreds of layers (t = 4^4 = 256) and contacting 13 helpers—great for 64 MiB blobs, terrible IOPS amplification for 64 KiB objects. LRC(12, 2, 2) touches only 6 helpers in 1 local group without deep sub-packetization, making it ideal for Workload X (though non-MDS for certain 4-loss patterns)."
            />
          ),
          terms: ['LRC', 'Clay', 'MSR', 'Sub-Packetization', 'MDS'],
          notes: (
            <p>
              Understanding sub-packetization fan-out (<MathFormula tex="d = 13" /> helpers × <MathFormula tex="t" />{' '}
              sub-layers) is a hallmark Staff-level storage engineering distinction: asymptotic MSR bandwidth wins only when
              objects are large enough (typically ≥ 4–16 MiB stripes) to keep sub-chunk disk reads contiguous!
            </p>
          ),
        },
      ],
    },
  ],
};
