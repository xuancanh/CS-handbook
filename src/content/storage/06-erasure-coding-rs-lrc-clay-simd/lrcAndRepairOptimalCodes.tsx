import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function LrcGroupWalkthroughSvg() {
  const g0 = ['D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'L0'];
  const g1 = ['D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'L1'];

  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Azure LRC(12, 2, 2) architecture splitting 12 data chunks into two local XOR groups of 6 plus 2 global parities, reading only 6 chunks for a single failure"
    >
      {/* Local Group 0 */}
      <rect x="14" y="12" width="388" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="208" y="31" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Local Group 0 (L0 = D0 ⊕ D1 ⊕ D2 ⊕ D3 ⊕ D4 ⊕ D5)
      </text>
      {g0.map((lbl, idx) => {
        const x = 28 + idx * 52;
        const isDead = idx === 0;
        const isLocal = idx === 6;
        const stroke = isDead ? 'var(--danger)' : isLocal ? 'var(--teal)' : 'var(--warn)';
        const fill = isDead ? 'var(--danger-soft)' : 'var(--warn-soft)';
        return (
          <g key={lbl}>
            <rect x={x} y="44" width="46" height="54" rx="5" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x={x + 23} y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {lbl}
            </text>
            <text x={x + 23} y="84" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill={stroke}>
              {isDead ? 'DEAD' : 'READ'}
            </text>
          </g>
        );
      })}
      <text x="208" y="118" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        D0 = D1 ⊕ D2 ⊕ D3 ⊕ D4 ⊕ D5 ⊕ L0 → Reads ONLY 6 chunks!
      </text>

      {/* Local Group 1 */}
      <rect x="418" y="12" width="388" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="612" y="31" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        Local Group 1 (L1 = D6 ⊕ D7 ⊕ D8 ⊕ D9 ⊕ D10 ⊕ D11)
      </text>
      {g1.map((lbl, idx) => {
        const x = 432 + idx * 52;
        return (
          <g key={lbl}>
            <rect x={x} y="44" width="46" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x={x + 23} y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {lbl}
            </text>
            <text x={x + 23} y="84" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              IDLE
            </text>
          </g>
        );
      })}
      <text x="612" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        0 disk reads, 0 network bytes from Group 1!
      </text>

      {/* Global Parities */}
      <rect x="14" y="146" width="792" height="66" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="410" y="168" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Global RS Parities: P0, P1 (Computed Over All 12 Data Chunks D0…D11) — IDLE on 1-Node Repair
      </text>
      <text x="410" y="187" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Total Chunks = 12 data + 2 local + 2 global = 16 (1.33× overhead). Used only for multi-chunk failures inside a group!
      </text>
      <text x="410" y="202" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Guaranteed: ALL 1-, 2-, and 3-chunk losses recoverable · Non-MDS catch: 4 losses inside ONE group fail.
      </text>
    </svg>
  );
}

function DimakisMsrCutSetSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of standard RS contacting k=10 helpers at 100 percent each versus MSR contacting d=13 helpers at 25 percent each for 3.25x total repair bandwidth"
    >
      {/* Left: Standard RS */}
      <rect x="14" y="12" width="388" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="208" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Standard RS(10, 4): d = k = 10 Helpers
      </text>
      <text x="208" y="50" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Cannot reduce per-helper reads without sub-packetization
      </text>
      <rect x="30" y="64" width="356" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="208" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        10 helpers × 100% of each chunk = 10.0× bytes
      </text>
      <text x="208" y="106" textAnchor="middle" fontSize="8.1" fill="var(--danger)">
        To rebuild 1 chunk (B/k), network moves 10 chunks!
      </text>
      <text x="208" y="150" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Note: d = k gives γ = k / (k − k + 1) = k× chunk size.
      </text>
      <text x="208" y="168" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Remaining 3 surviving nodes sit idle during rebuild.
      </text>

      {/* Right: MSR Bound */}
      <rect x="418" y="12" width="388" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        MSR(14, 10, d=13): Contact MORE, Read LESS!
      </text>
      <text x="612" y="50" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        All d = n − 1 = 13 surviving nodes contribute 1/(d−k+1) = 1/4
      </text>
      <rect x="434" y="64" width="356" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="612" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        13 helpers × 25% (1/4) of each chunk = 3.25× bytes
      </text>
      <text x="612" y="106" textAnchor="middle" fontSize="8.1" fill="var(--text)">
        67.5% LESS network &amp; disk read than RS(10, 4)!
      </text>
      <text x="612" y="150" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Hits Dimakis information-theoretic cut-set lower bound!
      </text>
      <text x="612" y="168" textAnchor="middle" fontSize="8" fill="var(--ok)">
        Full MDS durability: STILL survives ANY 4 node failures!
      </text>
    </svg>
  );
}

function HitchhikerVsClaySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Hitchhiker piggybacking across t=2 sub-stripes versus Clay Coupled-Layer MSR sub-packetizing into t=256 layers"
    >
      {/* Left: Hitchhiker */}
      <rect x="14" y="10" width="388" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="208" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Hitchhiker (SIGCOMM &apos;14) — Piggybacked RS (t = 2)
      </text>
      <text x="208" y="47" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Splits each stripe into just t = 2 sub-stripes: A and B
      </text>

      <rect x="30" y="60" width="356" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="208" y="80" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Sub-stripe A: [ Data A₀…Aₖ₋₁ ] + [ RS Parity P_A ]
      </text>

      <rect x="30" y="100" width="356" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="208" y="116" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Sub-stripe B: [ Data B₀…Bₖ₋₁ ] + [ P_B ⊕ f(A) ]
      </text>
      <text x="208" y="130" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        &ldquo;Piggybacks&rdquo; linear combos of A onto B&apos;s unused parity slots
      </text>

      <text x="208" y="162" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Result: Cuts repair traffic ~25–45% atop standard RS (HDFS),
      </text>
      <text x="208" y="180" textAnchor="middle" fontSize="8" fill="var(--ok)">
        with tiny t = 2 sub-packetization (low IOPS fragmentation).
      </text>

      {/* Right: Clay */}
      <rect x="418" y="10" width="388" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Clay(14, 10, d=13) (FAST &apos;18) — Coupled-Layer MSR
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Sub-packetizes into t = 4ᵐ = 256 layers (Pairwise Coupled)
      </text>

      <rect x="434" y="60" width="356" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="612" y="80" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        2×2 Pairwise Coupling Transform Across Layers
      </text>
      <text x="612" y="99" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        D0 DEAD → Read 64 aligned layers (1/4) from 13 helpers
      </text>
      <text x="612" y="119" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Uncouple pairs → solve scalar ISA-L RS → 3.25× exact MSR!
      </text>

      <text x="612" y="162" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Hits BOTH Dimakis network bound AND contiguous disk read I/O.
      </text>
      <text x="612" y="180" textAnchor="middle" fontSize="8" fill="var(--warn)">
        Trade-off: 256 sub-chunks/stripe → best for ≥MiB objects (Ceph RGW).
      </text>
    </svg>
  );
}

export const lrcAndRepairOptimalCodesTopic: Topic = {
  id: 'lrc-and-repair-optimal-codes',
  number: '6.2',
  title: 'Repair-Optimal Codes: LRC, Hitchhiker & Clay (MSR)',
  summary:
    'Why >98% of production failures are single-chunk losses where RS(k,m) wastes k× network traffic, how Local Reconstruction Codes (LRC) halve repair I/O, and how MSR/Hitchhiker/Clay hit the Dimakis repair lower bound.',
  status: 'ready',
  sections: [
    {
      id: 'rs-repair-amplifier-and-lrc',
      number: '6.2.1',
      title: 'The RS Repair Amplifier & Local Reconstruction Codes (LRC)',
      depth: 'mechanism',
      summary:
        'Why single-node failures dominate exabyte clusters, guided diagram of LRC(k, l, r), and hand-worked RS(12, 4) vs. Azure LRC(12, 2, 2) comparison.',
      terms: ['Repair Amplifier', 'LRC', 'Azure WAS', 'HDFS-XOR', 'Locality', 'Non-MDS'],
      slides: [
        {
          id: 'rs-repair-amplifier-primer',
          title: 'The Exabyte Pain Point: Why RS(k, m) Amplifies 1-Node Repairs by k×',
          subtitle: '98%+ of storage failures lose just 1 chunk—yet RS(12, 4) reads 12 surviving chunks across racks to rebuild it.',
          tag: 'Problem Primer',
          fragments: 1,
          takeaway:
            'Standard Reed–Solomon optimizes disk capacity (1 + m/k), not repair I/O: rebuilding a single dead 20 TB drive in RS(12, 4) forces 240 TB of cross-rack reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Single-Chunk Repair & Degraded-Read Network Traffic (Multiples of Lost Chunk Size)"
                defaultScale="linear"
                items={[
                  { label: 'RS(12, 4) MDS', sublabel: '1.33× storage · reads all 12 surviving data chunks', value: 12.0, displayValue: '12.0×', tone: 'danger' },
                  { label: 'RS(10, 4) MDS', sublabel: '1.40× storage · reads 10 chunks', value: 10.0, displayValue: '10.0×', tone: 'warn' },
                  { label: 'Azure LRC(12, 2, 2)', sublabel: '1.33× storage · reads 6 chunks in 1 local group', value: 6.0, displayValue: '6.0×', tone: 'accent' },
                  { label: 'Clay(14, 10, d=13) MSR', sublabel: '1.40× storage · reads 1/4 from 13 helpers', value: 3.25, displayValue: '3.25×', tone: 'ok' },
                  { label: '3x Replication', sublabel: '3.00× storage · reads 1 replica', value: 1.0, displayValue: '1.0×', tone: 'teal' },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Single-Chunk Failures Dominate (&gt;98%)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In fleet studies from <strong>Windows Azure Storage</strong> and <strong>Facebook HDFS</strong>,
                      over <strong>98%</strong> of recovery workflows rebuild a <strong>single erased chunk</strong> (one
                      dead HDD, a kernel panic, or a transient node reboot). Simultaneous multi-node failures are rare
                      and mostly exist as safety headroom.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why RS(12, 4) Chokes Cluster Networks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In <code>RS(12, 4)</code>, every lost 20 TB HDD forces the cluster to read{' '}
                      <strong>12 × 20 TB = 240 TB</strong> across Top-of-Rack (ToR) spine links! Worse, any customer GET
                      hitting a rebooting node suffers a <strong>12-node degraded read</strong>—stalling behind the
                      slowest rack and saturating network uplinks.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the top two red/orange bars vs. the blue/green bars below them: <code>RS(12, 4)</code> and{' '}
                <code>RS(10, 4)</code> save huge disk capacity, but pay a <strong>10×–12× repair bandwidth tax</strong>{' '}
                on the 98% common case (single-chunk loss)!
              </p>
              <p>
                This creates two production headaches: (1) background rebuild traffic saturates cross-rack spine
                switches, and (2) foreground degraded reads take 10–12× longer and stall on stragglers. Notice how{' '}
                <code>LRC(12, 2, 2)</code> cuts that <code>12×</code> in half (<code>6×</code>) at the exact same{' '}
                <code>1.33×</code> storage footprint, and <code>Clay(14, 10)</code> cuts <code>10×</code> down to{' '}
                <code>3.25×</code>!
              </p>
            </>
          ),
        },
        {
          id: 'lrc-architecture-walkthrough',
          title: 'How Local Reconstruction Codes LRC(k, l, r) Halve Repair I/O',
          subtitle: 'Split k data chunks into l small local XOR groups, plus r global RS parities for multi-fault durability.',
          tag: 'Locality Design',
          fragments: 2,
          takeaway:
            'LRC(k, l, r) partitions k data blocks into l local groups with 1 local XOR parity each, plus r global parities—cutting single-node repair reads from k down to k / l.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LrcGroupWalkthroughSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">LRC(k, l, r) Parameters &amp; Local XOR Equations</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Variables:</strong> <span className="mono">k</span> = data chunks (<span className="mono">12</span>);{' '}
                    <span className="mono">l</span> = local groups / local parities (<span className="mono">2</span>);{' '}
                    <span className="mono">r</span> = global RS parities (<span className="mono">2</span>);{' '}
                    <span className="mono">n = k + l + r = 16</span> total chunks.
                    <br />
                    <strong>Local Parities:</strong> <MathFormula tex="L_0 = D_0 \oplus \dots \oplus D_5" /> and{' '}
                    <MathFormula tex="L_1 = D_6 \oplus \dots \oplus D_{11}" />. If <MathFormula tex="D_0" /> dies,{' '}
                    <MathFormula tex="D_0 = D_1 \oplus \dots \oplus D_5 \oplus L_0" /> reads only{' '}
                    <span className="mono">k / l = 6</span> chunks—touching zero chunks in Group 1 or{' '}
                    <MathFormula tex="P_0, P_1" />!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Production Origin: Windows Azure Storage & HDFS-XOR / Ceph LRC">
                  In <strong>Windows Azure Storage (Huang et al., USENIX ATC &apos;12)</strong>, replacing{' '}
                  <code>RS(12, 4)</code> with <code>LRC(12, 2, 2)</code> cut single-node repair reads and degraded-read
                  latency in <strong>half</strong> (12 → 6 chunks) at the exact same <strong>1.33×</strong> storage
                  overhead. In <strong>HDFS-XOR / Ceph <code>lrc</code></strong>, placing each local group inside one
                  rack (or minimizing cross-rack spans) eliminates cross-rack spine traffic during single-drive rebuilds.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram from top-left to bottom:
              </p>
              <ol>
                <li>
                  <strong>Top-left box (Local Group 0):</strong> Holds data chunks <code>D0..D5</code> plus 1 simple
                  XOR parity <code>L0</code>. When <code>D0</code> is lost (red), Group 0 repairs it completely using only{' '}
                  <code>D1..D5</code> and <code>L0</code> (6 amber <code>READ</code> boxes)—ordinary single-cycle XOR!
                </li>
                <li>
                  <strong>Top-right box (Local Group 1):</strong> Holds <code>D6..D11</code> and <code>L1</code>. Every
                  single chunk stays <code>IDLE</code> (zero disk reads, zero network traffic).
                </li>
                <li>
                  <strong>Bottom purple bar (Global Parities <code>P0, P1</code>):</strong> Computed over all 12 data
                  chunks. They stay idle during single-node repair, activating only when 2+ chunks fail in the same
                  local group!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lrc-worked-comparison-non-mds',
          title: 'Worked Comparison: RS(12, 4) vs. Azure LRC(12, 2, 2) & The Non-MDS Catch',
          subtitle: 'Exact same 1.33× storage, 50% less repair traffic—at the deliberate cost of a specific 4-failure corner case.',
          tag: 'Worked Math & Trade-Off',
          fragments: 2,
          takeaway:
            'Azure LRC(12, 2, 2) matches RS(12, 4)’s 1.33× storage tax while halving repair reads (6 vs. 12), but sacrifices strict MDS optimality: 4 simultaneous failures inside the same local group are unrecoverable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Side-by-Side Worked Numbers (100 PB Logical Cluster · 20 TB Drives)</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Metric</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>RS(12, 4) (MDS)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Azure LRC(12, 2, 2) (Non-MDS)</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>Total Chunks (n)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">12 data + 4 global = 16</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">12 data + 2 local + 2 global = 16</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>Storage Overhead (100 PB)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">16 / 12 = 1.33× (133.3 PB raw)</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--teal)' }} className="mono">16 / 12 = 1.33× (133.3 PB raw)</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>1-Node Rebuild Read (20 TB)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)' }} className="mono">12 × 20 TB = 240 TB</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }} className="mono">6 × 20 TB = 120 TB (50% less!)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>4-Failure Patterns Survived</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>100% of all 1,820 4-chunk losses</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--warn)' }}>All ≤3-chunk losses + ~86% of 4-chunk losses</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Derivation
                  title="Why LRC(12, 2, 2) Is Non-MDS: Counting Equations in Group 0"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Guaranteed 3-Failure Tolerance (Any Pattern)',
                      tex: '\\text{Max equations touching any 3 chunks} \\ge 3 \\implies d_{\\min} = 4',
                      note: 'Any 3 lost chunks leave at least L0/L1 plus P0, P1 → 3+ independent parity equations, so ALL 1-, 2-, and 3-chunk failures always recover.',
                    },
                    {
                      label: 'The Non-MDS 4-Failure Corner Case (e.g. D0, D1, D2, D3 All Die)',
                      tex: '4 \\text{ unknowns } (D_0..D_3) \\;\\text{vs.}\\; 3 \\text{ equations } (L_0, P_0, P_1) \\implies \\text{Unrecoverable!}',
                      note: 'Local parity L1 covers only Group 1 (D6..D11), so it carries ZERO information about D0..D3! Four losses in one group leave 3 equations for 4 unknowns—yet faster 1-node repair actually INCREASES fleet MTTDL vs. RS(12, 4)!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the key intuition behind why Azure deliberately gave up strict MDS optimality: a storage system&apos;s
                durability (MTTDL) depends exponentially on <strong>how fast you repair single-drive failures</strong>{' '}
                before a 2nd, 3rd, or 4th drive dies!
              </p>
              <p>
                Because <code>LRC(12, 2, 2)</code> cuts single-node repair time and network congestion in half, the
                window of vulnerability shrinks dramatically—yielding higher real-world durability than{' '}
                <code>RS(12, 4)</code> at the exact same <code>1.33×</code> storage footprint, even though a simultaneous
                4-drive failure inside one local group cannot be recovered.
              </p>
            </>
          ),
        },
        {
          id: 'check-lrc-mechanics',
          title: 'Retrieval Check: Azure LRC(12, 2, 2) Locality & Non-MDS Boundary',
          subtitle: 'Verify local repair traffic savings and spot which 4-chunk erasure pattern fails in LRC.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A cluster runs Azure LRC(12, 2, 2) with Group 0 = {D0..D5, L0}, Group 1 = {D6..D11, L1}, and global parities {P0, P1} (16 chunks total)."
              prompt="How many chunks are read when only D2 fails, and which 4-chunk failure pattern is UNRECOVERABLE?"
              options={[
                {
                  id: 'a',
                  label: '12 chunks are read when D2 fails; losing {D0, D1, D6, D7} is unrecoverable.',
                  detail: 'D2 repairs locally inside Group 0 using 6 chunks, and {D0, D1, D6, D7} spans both groups (L0 + L1 + P0 + P1 = 4 equations!).',
                },
                {
                  id: 'b',
                  label: '6 chunks (D0, D1, D3, D4, D5, L0) are read when D2 fails; losing 4 chunks inside Group 0 (e.g., {D0, D1, D2, D3}) is unrecoverable because L1 covers only Group 1, leaving just 3 equations (L0, P0, P1) for 4 unknowns.',
                  detail: 'Local repair cuts traffic by 50% (6 vs. 12), and the 4-in-1-group case is LRC’s exact non-MDS boundary.',
                },
                {
                  id: 'c',
                  label: '6 chunks are read when D2 fails; all 4-chunk failures are recoverable because LRC(12, 2, 2) is an MDS code.',
                  detail: 'LRC trades strict MDS optimality for 2× locality; 4 failures in one group are unrecoverable.',
                },
                {
                  id: 'd',
                  label: '2 chunks (L0, P0) are read when D2 fails; losing {L0, L1, P0, P1} is unrecoverable.',
                  detail: 'Reconstructing D2 via XOR requires all 5 surviving data chunks in Group 0 plus L0 (6 chunks total); losing all 4 parities leaves all 12 data chunks intact!',
                },
              ]}
              correctId="b"
              explanation="When D2 fails alone, Group 0 reconstructs D2 = D0 ⊕ D1 ⊕ D3 ⊕ D4 ⊕ D5 ⊕ L0 by reading only 6 chunks (half of RS(12,4)’s 12 reads). However, LRC(12, 2, 2) is non-MDS: if 4 chunks fail inside Group 0 (such as {D0, D1, D2, D3}), L1 touches only Group 1 (D6..D11), leaving only 3 parity equations (L0, P0, P1) to solve 4 unknowns."
            />
          ),
          terms: ['LRC(12,2,2)', 'Local Group', 'Non-MDS', 'Repair Traffic'],
          notes: (
            <p>
              Notice option (d)&apos;s neat sanity check: losing all 4 parity chunks (<code>L0, L1, P0, P1</code>) is
              harmless because all 12 systematic data chunks (<code>D0..D11</code>) are still alive!
            </p>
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
        'Information-theoretic MSR cut-set repair bandwidth bound with inline variables, Hitchhiker piggybacking, Clay Coupled-Layer sub-packetization in Ceph, and workload selection.',
      terms: ['MSR', 'Dimakis Bound', 'Sub-Packetization', 'Hitchhiker', 'Clay Code', 'Pairwise Coupling'],
      slides: [
        {
          id: 'dimakis-msr-bound',
          title: 'The Dimakis MSR Bound: Full MDS Space AND Minimal Repair Bandwidth',
          subtitle: 'What if you contact MORE helpers (d > k), but read only a tiny fraction from each?',
          tag: 'Information Theory',
          fragments: 1,
          takeaway:
            'Dimakis et al. (2010) proved an MDS code contacting d helpers needs only d / (d − k + 1) × chunk size in repair bandwidth—cutting RS(10, 4)’s 10× traffic down to 3.25× at d = 13.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DimakisMsrCutSetSvg />
              <Fragment index={1}>
                <Derivation
                  title="Dimakis MSR (Minimum Storage Regenerating) Cut-Set Bound"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'MSR Repair Bandwidth Formula (All Variables Defined)',
                      tex: '\\gamma_{\\text{MSR}}(n, k, d) = \\frac{d}{d - k + 1} \\cdot \\frac{B}{k}, \\qquad (k \\le d \\le n - 1)',
                      note: 'Variables: B = total object bytes (so B/k = size of 1 chunk); n = k + m total nodes; k = MDS threshold; d = number of surviving helper nodes contacted during 1-node repair; γ_MSR = minimum total bytes transferred to rebuild 1 chunk without sacrificing MDS storage.',
                    },
                    {
                      label: 'Case 1: Standard RS Sets d = k (No Repair Savings)',
                      tex: '\\gamma_{\\text{RS}}(14, 10, 10) = \\frac{10}{10 - 10 + 1} \\cdot \\frac{B}{k} = 10\\times \\text{ chunk size}',
                      note: 'Because d = k, the denominator (d − k + 1) collapses to 1, forcing each of the 10 helpers to send 100% of its chunk.',
                    },
                    {
                      label: 'Case 2: Maximize Helpers d = n − 1 = 13 (Exact MSR Optimum)',
                      tex: '\\gamma_{\\text{MSR}}(14, 10, 13) = \\frac{13}{13 - 10 + 1} \\cdot \\frac{B}{k} = \\frac{13}{4} = 3.25\\times \\text{ chunk size}',
                      note: 'By contacting all 13 surviving nodes and reading only 1/(d−k+1) = 1/4 from each, total network & disk bytes drop from 10× to 3.25× (67.5% savings!) while keeping FULL 4-failure MDS durability!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the counterintuitive insight shown in the diagram above: in standard Reed–Solomon, contacting{' '}
                <code>10</code> helpers transfers <code>10×</code> bytes. In an <strong>MSR (Minimum Storage Regenerating)</strong>{' '}
                code, contacting <strong>more</strong> nodes (<code>d = 13</code> instead of <code>k = 10</code>)
                transfers <strong>3× fewer total bytes</strong> (<code>3.25×</code> instead of <code>10×</code>)!
              </p>
              <p>
                Why does this work? Because by the information-flow cut-set bound (Dimakis et al., 2010), each helper does
                not need to send its entire chunk—if chunks are split into sub-packets and algebraically coupled, each of
                the <code>d = 13</code> helpers only needs to read and transmit <code>1 / (d - k + 1) = 1/4</code> of
                its data!
              </p>
            </>
          ),
        },
        {
          id: 'hitchhiker-and-clay-subpacketization',
          title: 'Hitchhiker & Clay (Coupled-Layer): Making MSR Practical in HDFS & Ceph',
          subtitle: 'How sub-packetization across layers achieves minimal repair I/O—and why tiny objects still pay a seek tax.',
          tag: 'Coupled-Layer Codes',
          fragments: 2,
          takeaway:
            'Hitchhiker piggybacks across t = 2 sub-stripes for ~25–45% savings; Clay couples t = 256 layers of a scalar RS code via 2×2 transforms to hit the exact 3.25× MSR bound with contiguous disk reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HitchhikerVsClaySvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hitchhiker (SIGCOMM &apos;14): Low Sub-Packetization</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Splits a stripe into just <span className="mono">t = 2</span> sub-stripes (A and B) using standard{' '}
                      <code>RS(k, m)</code>, then &ldquo;piggybacks&rdquo; linear combinations of sub-stripe A onto
                      parities of sub-stripe B. Cuts repair bandwidth by <strong>25–45%</strong> (deployed in Facebook
                      HDFS) without large sub-packetization overhead.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Clay (FAST &apos;18): Exact MSR + Contiguous Reads</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Clay (Coupled-Layer)</strong> stacks{' '}
                      <MathFormula tex="t = (d-k+1)^{\lceil n/(d-k+1) \rceil}" /> layers (for{' '}
                      <code>Clay(14, 10, d=13)</code>: <MathFormula tex="4^4 = 256" /> layers) of an ordinary scalar MDS
                      code (<code>ISA-L RS</code>) and applies a reversible <span className="mono">2×2</span> pairwise
                      coupling transform—hitting BOTH the <strong>3.25× MSR network bound</strong> AND minimal disk reads!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Sub-Packetization Object-Size Trap (Why Clay Targets Multi-MiB Objects)">
                  Splitting a stripe into <code>t = 256</code> sub-layers across <code>d = 13</code> helpers works
                  brilliantly for <strong>4–64 MiB</strong> object-store blobs (Ceph RGW), where each{' '}
                  <code>1/4</code> slice is still megabytes of contiguous sequential I/O. On tiny <strong>64 KiB</strong>{' '}
                  objects, <code>256</code> sub-chunks shrink to ~256-byte fragments across 13 nodes—turning repair into
                  an IOPS/seek disaster where simpler <code>LRC</code> wins!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two architectures in the SVG diagram:
              </p>
              <ul>
                <li>
                  <strong>Left (Hitchhiker):</strong> Minimal invasiveness—keeps <code>t = 2</code> sub-stripes and
                   piggybacks extra cancellation terms into existing parity slots. You don&apos;t hit the full{' '}
                  <code>3.25×</code> Dimakis lower bound, but you get big savings with almost zero fragmentation.
                </li>
                <li>
                  <strong>Right (Clay in Ceph):</strong> Uses a clean modular wrapper around existing{' '}
                  <code>ISA-L</code> scalar Reed–Solomon! By grouping aligned sub-chunks across <code>t = 256</code>{' '}
                  coupled layers, each helper reads one contiguous 1/4 slice of its chunk—avoiding the random-disk-seek
                  curse that plagued earlier theoretical MSR codes—provided objects are multi-MiB blobs.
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
