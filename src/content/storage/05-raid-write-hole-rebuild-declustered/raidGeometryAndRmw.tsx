import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function RaidTopologySvg() {
  const cards = [
    {
      title: 'RAID 0 (Stripe)',
      sub: '0 fault tol · N× speed',
      x: 10,
      w: 146,
      tone: 'var(--danger)',
      bg: 'var(--danger-soft)',
      rows: [
        ['D0', 'D1', 'D2', 'D3'],
        ['D4', 'D5', 'D6', 'D7'],
      ],
    },
    {
      title: 'RAID 1 (Mirror)',
      sub: '1 fault · 50% cap',
      x: 166,
      w: 108,
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
      rows: [
        ['D0', 'D0'],
        ['D1', 'D1'],
      ],
    },
    {
      title: 'RAID 10 (1+0)',
      sub: '50% cap · fast rebuild',
      x: 284,
      w: 152,
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      rows: [
        ['D0', 'D0', 'D1', 'D1'],
        ['D2', 'D2', 'D3', 'D3'],
      ],
    },
    {
      title: 'RAID 5 (N−1)',
      sub: '1 failure · rotating P',
      x: 446,
      w: 162,
      tone: 'var(--warn)',
      bg: 'var(--warn-soft)',
      rows: [
        ['D0', 'D1', 'D2', 'P0'],
        ['D3', 'D4', 'P1', 'D5'],
      ],
    },
    {
      title: 'RAID 6 (N−2)',
      sub: '2 failures · P + Q',
      x: 618,
      w: 212,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      rows: [
        ['D0', 'D1', 'D2', 'P0', 'Q0'],
        ['D3', 'D4', 'P1', 'Q1', 'D5'],
      ],
    },
  ];

  return (
    <svg
      viewBox="0 0 840 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RAID 0 striping, RAID 1 mirroring, RAID 10 striped mirrors, RAID 5 distributed single XOR parity P, and RAID 6 dual P+Q parity across 2 to 5 drives"
    >
      {cards.map((card) => (
        <g key={card.title}>
          <rect
            x={card.x}
            y="10"
            width={card.w}
            height="204"
            rx="9"
            fill="var(--bg-subtle)"
            stroke={card.tone}
            strokeWidth="1.5"
          />
          <text x={card.x + card.w / 2} y="32" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={card.tone}>
            {card.title}
          </text>
          <text x={card.x + card.w / 2} y="47" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
            {card.sub}
          </text>
          {card.rows.map((row, rIdx) => {
            const cols = row.length;
            const pad = 9;
            const gap = 4;
            const cellW = (card.w - pad * 2 - (cols - 1) * gap) / cols;
            return (
              <g key={rIdx}>
                <text x={card.x + pad} y={74 + rIdx * 64} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Stripe {rIdx}
                </text>
                {row.map((cell, cIdx) => {
                  const isParity = cell.startsWith('P') || cell.startsWith('Q');
                  const cx = card.x + pad + cIdx * (cellW + gap);
                  const cy = 81 + rIdx * 64;
                  return (
                    <g key={cIdx}>
                      <rect
                        x={cx}
                        y={cy}
                        width={cellW}
                        height="36"
                        rx="4"
                        fill={isParity ? card.bg : 'var(--bg-elevated)'}
                        stroke={isParity ? card.tone : 'var(--border-strong)'}
                      />
                      <text
                        x={cx + cellW / 2}
                        y={cy + 22}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isParity ? card.tone : 'var(--text)'}
                      >
                        {cell}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export const raidGeometryAndRmwTopic: Topic = {
  id: 'raid-geometry-and-rmw',
  number: '5.1',
  title: 'Stripe Geometry, Parity Math & The RMW Small-Write Penalty',
  summary:
    'Fault domains and capacity math across RAID 0, 1, 10, 5, and 6, P XOR vs. Q Galois-field dual parity, and why small random writes trigger a 4-I/O Read-Modify-Write penalty.',
  status: 'ready',
  sections: [
    {
      id: 'raid-levels-and-parity-math',
      number: '5.1.1',
      title: 'Stripe Geometry & Fault Domains (RAID 0 / 1 / 10 / 5 / 6)',
      depth: 'concept',
      summary:
        'Plain-English primer on striping, mirroring, stripe width, chunk size, and XOR, stripe-geometry comparison across RAID 0/1/10/5/6, and hand-worked P + GF(2⁸) Q parity math.',
      terms: ['RAID 0', 'RAID 1', 'RAID 10', 'RAID 5', 'RAID 6', 'Stripe Width', 'Chunk Size', 'XOR Parity', 'Q Syndrome'],
      slides: [
        {
          id: 'raid-primer-vocabulary',
          title: 'First Principles: Striping, Mirroring, Parity & RAID Vocabulary',
          subtitle: 'How RAID groups independent disks into one logical volume—and the exact terms behind every topology.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'RAID trades raw capacity for speed (Striping), instant duplicate failover (Mirroring), or algebraic recovery (XOR P and GF(2⁸) Q Parity) across fixed-size chunks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">1. Geometry &amp; Copy-Based Layouts</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Chunk / Stripe Unit Size:</strong> Contiguous run of blocks (typically{' '}
                        <span className="mono">64 KiB–256 KiB</span>) written to one disk before wrapping to the next disk.
                      </li>
                      <li>
                        <strong>Stripe Width:</strong> Total number of disks spanned by one full row (stripe) of chunks
                        (e.g., <span className="mono">k</span> data chunks + <span className="mono">m</span> parity chunks).
                      </li>
                      <li>
                        <strong>Striping (RAID-0):</strong> Splits consecutive chunks across <span className="mono">N</span>{' '}
                        disks for <span className="mono">N×</span> parallel throughput, with <strong>zero</strong> redundancy.
                      </li>
                      <li>
                        <strong>Mirroring (RAID-1):</strong> Writes an identical copy of every block onto 2 disks—surviving
                        1 disk failure at <strong>50% usable capacity</strong>.
                      </li>
                      <li>
                        <strong>RAID-10 (Stripe of Mirrors):</strong> Stripes data across multiple RAID-1 mirror pairs,
                        combining RAID-0 parallelism with instant mirror failover.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">2. Parity Layouts &amp; XOR Algebra</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Parity (RAID-5):</strong> Replaces full mirrors with <strong>1 mathematical check chunk</strong>{' '}
                        (<span className="mono">P</span>) per stripe, rotated across drives. Survives any <strong>1</strong>{' '}
                        disk death using only <span className="mono">1/N</span> capacity overhead.
                      </li>
                      <li>
                        <strong>Dual Parity (RAID-6):</strong> Stores <strong>2 independent check chunks</strong>{' '}
                        (<span className="mono">P</span> and <span className="mono">Q</span>) per stripe, surviving any{' '}
                        <strong>2 simultaneous</strong> disk deaths using <span className="mono">2/N</span> overhead.
                      </li>
                      <li>
                        <strong>XOR (<MathFormula tex="\oplus" /> — Exclusive OR):</strong> Bitwise addition modulo 2: outputs{' '}
                        <span className="mono">1</span> if two bits differ, <span className="mono">0</span> if they match (
                        <span className="mono">1⊕1=0</span>, <span className="mono">1⊕0=1</span>).
                      </li>
                      <li>
                        <strong>Self-Inverting Magic:</strong> Because <MathFormula tex="X \oplus X = 0" />, XORing{' '}
                        <span className="mono">P</span> with all surviving data chunks cancels everything out except the
                        missing disk!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Why Parity Beats Mirroring on Capacity—At a Write Cost">
                Across 10 drives of 10 TB each (100 TB raw), RAID-10 yields <strong>50 TB</strong> usable space, whereas
                8+2 RAID-6 yields <strong>80 TB</strong> usable space and survives <em>any</em> two drives dying—including
                two drives in the same pair that would kill RAID-10! The trade-off is extra parity I/O on small writes.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                A single spinning disk or SSD has fixed throughput and one physical failure domain: if it dies, every
                byte on it vanishes. <strong>RAID (Redundant Array of Independent Disks)</strong> turns a group of{' '}
                <code>N</code> drives into one logical block device using two building blocks: <em>striping</em> for
                speed and <em>redundancy</em> (mirrors or parity) for survival.
              </p>
              <ul>
                <li>
                  <strong>Chunk / Stripe Unit Size vs. Stripe Width:</strong> Suppose your array has <code>4</code> drives
                  and a <code>64 KiB</code> chunk size. Writing a contiguous <code>256 KiB</code> file places bytes{' '}
                  <code>0–64 KiB</code> on Disk 0, <code>64–128 KiB</code> on Disk 1, and so on—one full pass across all{' '}
                  <code>4</code> drives is a <strong>stripe</strong> (stripe width = 4).
                </li>
                <li>
                  <strong>Why XOR (<MathFormula tex="\oplus" />) works:</strong> On each bit position,{' '}
                  <code>P = D0 ⊕ D1 ⊕ D2</code> records whether the count of 1-bits across <code>D0, D1, D2</code> is odd
                  (<code>1</code>) or even (<code>0</code>). If Disk 1 vanishes, every surviving bit position has 2 known
                  data bits plus <code>P</code>, uniquely pinning down the missing bit.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'raid-levels-intuition',
          title: 'Stripe Geometry Compared: Capacity, Random Write IOPS & Fault Tolerance',
          subtitle: 'Walk the disk-by-disk stripe layout across RAID 0, 1, 10, 5, and 6.',
          tag: 'Architecture & Trade-Offs',
          fragments: 2,
          takeaway:
            'RAID 10 pays 50% capacity for zero parity math and 2-I/O random writes; RAID 5/6 save capacity ((N−1)/N and (N−2)/N) and rotate P/Q parity across drives to eliminate single-disk hot spots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RaidTopologySvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Side-by-Side Comparison (N Drives)</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                          <th style={{ padding: '0.3rem 0.35rem' }}>Level</th>
                          <th style={{ padding: '0.3rem 0.35rem' }}>Usable Cap</th>
                          <th style={{ padding: '0.3rem 0.35rem' }}>Dead Disks</th>
                          <th style={{ padding: '0.3rem 0.35rem' }}>4K Write Cost</th>
                        </tr>
                      </thead>
                      <tbody style={{ color: 'var(--text-secondary)' }}>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.3rem 0.35rem' }}><strong>RAID 0</strong></td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">100% (N)</td>
                          <td style={{ padding: '0.3rem 0.35rem', color: 'var(--danger)' }}>0</td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">1 I/O</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.3rem 0.35rem' }}><strong>RAID 1</strong></td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">50% (1 of 2)</td>
                          <td style={{ padding: '0.3rem 0.35rem' }}>1</td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">2 writes</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.3rem 0.35rem' }}><strong>RAID 10</strong></td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">50% (N/2)</td>
                          <td style={{ padding: '0.3rem 0.35rem' }}>1 / pair</td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">2 writes</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.3rem 0.35rem' }}><strong>RAID 5</strong></td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">(N−1)/N</td>
                          <td style={{ padding: '0.3rem 0.35rem' }}>Any 1</td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">4 I/Os (RMW)</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.3rem 0.35rem' }}><strong>RAID 6</strong></td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">(N−2)/N</td>
                          <td style={{ padding: '0.3rem 0.35rem', color: 'var(--ok)' }}>Any 2</td>
                          <td style={{ padding: '0.3rem 0.35rem' }} className="mono">6 I/Os (RMW)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Parity Rotates &amp; Why OLTP Loves RAID-10</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Rotating Parity (Left-Symmetric):</strong> Look at Stripes 0 and 1 in RAID 5/6 above—
                        <code>P0</code> sits on Disk 3, while <code>P1</code> shifts left to Disk 2. Rotating parity avoids
                        turning one dedicated parity spindle into a permanent write bottleneck (unlike retired RAID 4).
                      </li>
                      <li>
                        <strong>Why Databases Pick RAID-10:</strong> On small random 4 KiB updates, RAID-10 writes directly
                        to 2 mirror partners (<strong>2 I/Os</strong>, no pre-reads) and rebuilds by copying sequentially
                        from 1 healthy partner without touching the other pairs.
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
                Walk left-to-right across the five stripe geometry cards above, paying close attention to{' '}
                <strong>Stripe 0</strong> vs. <strong>Stripe 1</strong>:
              </p>
              <ol>
                <li>
                  <strong>RAID 0 (Red card):</strong> Four drives hold <code>D0–D3</code> in Stripe 0 and{' '}
                  <code>D4–D7</code> in Stripe 1. Sequential reads/writes engage all 4 drives at <code>4×</code> speed,
                  but losing even one drive leaves gaps in every file.
                </li>
                <li>
                  <strong>RAID 1 &amp; RAID 10 (Teal &amp; Green cards):</strong> RAID 1 duplicates <code>D0</code> on two
                  drives. RAID 10 stripes across two mirror pairs (<code>D0|D0</code> and <code>D1|D1</code>), giving
                  <code>2×</code> write speed and <code>4×</code> read speed with zero parity math.
                </li>
                <li>
                  <strong>RAID 5 (Amber card):</strong> Four drives store 3 data chunks + 1 parity chunk{' '}
                  <code>P</code> per stripe (75% usable capacity). Notice <code>P0</code> is on Drive 3 while{' '}
                  <code>P1</code> shifts to Drive 2 so every drive shares parity write load equally.
                </li>
                <li>
                  <strong>RAID 6 (Blue card):</strong> Five drives store 3 data chunks + 2 independent parity chunks (
                  <code>P0, Q0</code>). Even if two drives die at once, <code>P</code> and <code>Q</code> provide two
                  equations to solve for two missing chunks.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'raid6-dual-parity-math',
          title: 'Worked Parity Math: Single-Byte XOR (P) & GF(2⁸) Dual Syndrome (Q)',
          subtitle: 'Hand-calculate P and Q on a 4-byte stripe—and invert two simultaneous disk failures.',
          tag: 'Worked Math & Theory',
          fragments: 2,
          takeaway:
            'Two plain XOR parities are linearly dependent (cannot solve 2 unknowns); RAID-6 pairs P = ⊕ D_i with Q = ⊕ g^i · D_i over GF(2⁸) so every 2-drive erasure yields an invertible 2×2 system.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="RAID-5 XOR & RAID-6 GF(2⁸) Dual-Erasure Recovery (Linux raid6_pq / Anvin)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'P and Q Syndrome Definitions (k Data Disks)',
                    tex: 'P = \\bigoplus_{i=0}^{k-1} D_i, \\qquad Q = \\bigoplus_{i=0}^{k-1} g^i \\cdot D_i \\quad \\text{in } \\mathrm{GF}(2^8)',
                    note: 'Variables: D_i = byte on data disk i (0..k−1); ⊕ = bitwise XOR (addition in GF(2⁸)); g = 0x02 is a primitive generator of the 256-element Galois field GF(2⁸) modulo x⁸ + x⁴ + x³ + x² + 1 (0x11d). Each weight g^i is distinct for k ≤ 255.',
                  },
                  {
                    label: 'Case 1 (Single Loss): 1 Data Disk (D_x) Failed — Use P Only',
                    tex: 'D_x = P \\oplus \\bigoplus_{i \\ne x} D_i',
                    note: 'Variables: D_x = lost byte at disk index x. Identical to RAID-5 XOR recovery: Q is untouched (or recomputed if Q was the failed drive).',
                  },
                  {
                    label: 'Case 2 (Dual Loss): Data Disks D_x and D_y Failed Together',
                    tex: 'P_{xy} = P \\oplus \\bigoplus_{i \\notin \\{x,y\\}} D_i = D_x \\oplus D_y, \\qquad Q_{xy} = Q \\oplus \\bigoplus_{i \\notin \\{x,y\\}} g^i D_i = g^x D_x \\oplus g^y D_y',
                    note: 'Variables: x < y = indices of the two dead disks; P_xy, Q_xy = partial syndromes computed from the k−2 surviving data disks plus P and Q.',
                  },
                  {
                    label: 'Closed-Form 2×2 Linear Inversion in GF(2⁸)',
                    tex: 'D_y = (g^{y-x} \\oplus 1)^{-1} \\cdot (g^{-x} Q_{xy} \\oplus P_{xy}), \\qquad D_x = P_{xy} \\oplus D_y',
                    note: 'Variables: (g^{y−x} ⊕ 1)⁻¹ = multiplicative inverse in GF(2⁸). Because x ≠ y and g is primitive, g^{y−x} ≠ 1, guaranteeing the denominator is never zero!',
                  },
                ]}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hand Trace 1: 4-Disk RAID-5 &amp; 4-Data-Disk P + Q</div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.75rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.5,
                      }}
                    >
                      <strong>RAID-5 (3 data + P = 4 disks):</strong><br />
                      D0=0x12, D1=0x44, D2=0x09 → P = 0x12⊕0x44⊕0x09 = <strong>0x5F</strong><br />
                      D1 dies → D1 = 0x5F ⊕ 0x12 ⊕ 0x09 = <strong>0x44</strong>!<br />
                      <strong>Add D3=0x21 for 4-data-disk RAID-6 (P, Q):</strong><br />
                      P = 0x5F ⊕ 0x21 = <strong>0x7E</strong><br />
                      g⁰D0=0x12 | g¹D1=0x02·0x44=0x88 | g²D2=0x04·0x09=0x24<br />
                      g³D3=0x02·0x84 = (0x84≪1)^0x1d = 0x08^0x1d = <strong>0x15</strong><br />
                      Q = 0x12 ⊕ 0x88 ⊕ 0x24 ⊕ 0x15 = <strong>0xAB</strong>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hand Trace 2: D0 &amp; D1 Die Together (x=0, y=1)</div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.75rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.5,
                      }}
                    >
                      Surviving: D2=0x09, D3=0x21, P=0x7E, Q=0xAB<br />
                      P₀₁ = 0x7E ⊕ 0x09 ⊕ 0x21 = <strong>0x56</strong> (= D0⊕D1)<br />
                      Q₀₁ = 0xAB ⊕ 0x24 ⊕ 0x15 = <strong>0x9A</strong> (= D0⊕g·D1)<br />
                      (g¹⊕1)⁻¹ = (0x03)⁻¹ = <strong>0xF4</strong> (check: 0x03·0xF4 = 0x01)<br />
                      D1 = 0xF4 · (0x9A ⊕ 0x56) = 0xF4 · 0xCC = <strong>0x44</strong>!<br />
                      D0 = 0x56 ⊕ 0x44 = <strong>0x12</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="SIMD Acceleration in the Linux Kernel (raid6_algos)">
                Multiplying bytes by <MathFormula tex="g = 0x02" /> in <MathFormula tex="GF(2^8)" /> needs zero lookup
                tables: it is a left shift by 1 XORed with <code>0x1d</code> whenever bit 7 was 1 (exactly how{' '}
                <code>0x02 · 0x84</code> became <code>0x08 ⊕ 0x1d = 0x15</code> above!). Linux&apos;s{' '}
                <code>lib/raid6</code> executes this branchlessly across 64 bytes at once via AVX2/AVX-512/NEON at 20+
                GB/s per core.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t RAID-6 just store two identical XOR parities <code>P</code> and <code>P&apos;</code>?
                Because two identical equations give rank 1: if <code>D0</code> and <code>D1</code> both die, knowing{' '}
                <code>D0 ⊕ D1 = 0x56</code> leaves 256 valid pairs! Multiplying disk <code>i</code> by{' '}
                <code>g^i</code> gives a second, linearly independent equation over the 256-byte finite field{' '}
                <strong>GF(2⁸)</strong> (where addition is XOR and multiplication wraps cleanly inside 8 bits without
                overflowing).
              </p>
              <p>
                Trace the 4-byte hand calculation step by step: notice in <code>g³ · D3 = 0x08 · 0x21</code>, doubling{' '}
                <code>0x21 → 0x42 → 0x84</code> hits the high bit on the third step (<code>0x84</code> has bit 7 = 1), so
                shifting left overflows 8 bits and reduces modulo <code>0x11d</code> by XORing with <code>0x1d</code> to
                yield <code>0x15</code>. H. Peter Anvin&apos;s Linux kernel algorithm evaluates <code>Q</code> via
                Horner&apos;s method: <code>Q = (((D_{'{k-1}'} * g) ^ D_{'{k-2}'}) * g) ^ ... ^ D_0</code>, running in pure
                SIMD registers with zero cache misses.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'rmw-small-write-penalty',
      number: '5.1.2',
      title: 'Read-Modify-Write (RMW) Small-Write Penalty',
      depth: 'mechanism',
      summary:
        'Why small 4 KiB random writes trigger Read-Modify-Write (4 I/Os on RAID-5, 6 I/Os on RAID-6) vs. Reconstruct-Write, worked HDD IOPS budgets, and step-by-step sequence arrows.',
      terms: ['Read-Modify-Write', 'RMW', 'Reconstruct-Write', 'RCW', 'Write Penalty'],
      slides: [
        {
          id: 'rmw-cost-model-primer',
          title: 'Why Small Random Writes Cost 4–6× I/Os: RMW vs. Reconstruct-Write',
          subtitle: 'Updating one 4 KiB block in a parity stripe triggers hidden pre-reads—and crushes raw HDD IOPS.',
          tag: 'Cost Model & Worked Budget',
          fragments: 2,
          takeaway:
            'A random small write (< k/2 chunks) uses Read-Modify-Write (4 physical I/Os on RAID-5, 6 on RAID-6), cutting random write IOPS by 4×–6×; writing > k/2 chunks switches to Reconstruct-Write (RCW) to skip pre-reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Parity Delta Algebra (How RMW Avoids Reading Every Other Disk)</div>
                <MathFormula
                  tex="P_{\text{new}} = P_{\text{old}} \oplus D_{\text{old}} \oplus D_{\text{new}}, \qquad Q_{\text{new}} = Q_{\text{old}} \oplus g^i (D_{\text{old}} \oplus D_{\text{new}})"
                  display
                />
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>Variables:</strong> <span className="mono">D_old</span> = old 4 KiB block currently on disk{' '}
                  <span className="mono">i</span>; <span className="mono">D_new</span> = incoming 4 KiB write;{' '}
                  <span className="mono">P_old, Q_old</span> = current parity blocks; <span className="mono">g^i</span> =
                  disk <span className="mono">i</span>&apos;s <MathFormula tex="GF(2^8)" /> weight. Canceling{' '}
                  <span className="mono">D_old</span> via XOR avoids touching untouched disks!
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">RMW vs. Reconstruct-Write (RCW) Crossover</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Read-Modify-Write (RMW, &lt; k/2 chunks):</strong> To update 1 chunk in an 8+1 RAID-5
                        stripe, read <span className="mono">D_old, P_old</span> (2 reads) + write{' '}
                        <span className="mono">D_new, P_new</span> (2 writes) = <strong>4 I/Os</strong> (<strong>6 I/Os</strong>{' '}
                        in RAID-6 for <span className="mono">D, P, Q</span>).
                      </li>
                      <li>
                        <strong>Reconstruct-Write (RCW, &gt; k/2 chunks):</strong> If overwriting 6 of 8 data chunks,
                        read only the <strong>2 untouched</strong> chunks (<span className="mono">D6, D7</span>), compute{' '}
                        <span className="mono">P</span> fresh, and write all 7 chunks.
                      </li>
                      <li>
                        <strong>Full-Stripe Write (k of k chunks):</strong> Needs <strong>0 pre-reads</strong>! Just
                        compute <span className="mono">P</span> (and <span className="mono">Q</span>) in RAM and stream
                        all chunks once.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Worked IOPS Budget: 8-Disk 7200 RPM HDD Array</div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose each HDD delivers <strong>150 random 4 KiB IOPS</strong> →{' '}
                      <span className="mono">8 × 150 = 1,200</span> total raw physical IOPS:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>RAID 0 (1×):</strong> <span className="mono">1,200 / 1 = 1,200</span> 4 KiB write IOPS</li>
                      <li><strong>RAID 10 (2×):</strong> <span className="mono">1,200 / 2 = 600</span> 4 KiB write IOPS</li>
                      <li><strong>RAID 5 RMW (4×):</strong> <span className="mono">1,200 / 4 = 300</span> 4 KiB write IOPS</li>
                      <li><strong>RAID 6 RMW (6×):</strong> <span className="mono">1,200 / 6 = 200</span> 4 KiB write IOPS (only 25/disk!)</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t a RAID controller simply overwrite <code>D0</code> with <code>D_new</code> and update{' '}
                <code>P</code>? Because <code>P</code> is the XOR of <em>every</em> data block in the stripe, and the
                controller doesn&apos;t keep old data in RAM! To update <code>P</code> without reading all the other{' '}
                <code>k − 1</code> drives, it uses the algebraic delta trick: XORing <code>P_old</code> with{' '}
                <code>D_old</code> cancels the old block out, and XORing <code>D_new</code> folds the new block in.
              </p>
              <p>
                That trick saves reads on wide stripes, yet still turns <strong>1 logical 4 KiB write</strong> into{' '}
                <strong>4 physical disk I/Os</strong> in RAID-5 (2 reads + 2 writes) and <strong>6 physical I/Os</strong>{' '}
                in RAID-6 (3 reads + 3 writes). On an 8-disk 7200 RPM array with 1,200 raw IOPS, RAID-6 RMW collapses
                random 4 KiB write capacity to just <strong>200 IOPS</strong>—one reason OLTP databases avoid parity
                RAID for small random writes unless buffered by NVMe/NVRAM or Copy-on-Write full-stripe batching.
              </p>
            </>
          ),
        },
        {
          id: 'rmw-vs-rcw-sequence',
          title: 'Step-by-Step Sequence: Tracing RMW Arrows vs. Reconstruct-Write',
          subtitle: 'Follow every controller-to-disk I/O in order—and spot the crash window between data and parity.',
          tag: 'Protocol Walkthrough',
          fragments: 1,
          takeaway:
            'RMW issues two pre-reads (D_old, P_old), computes P_new in controller RAM, then writes D_new and P_new—creating a dangerous crash window between Step 4 and Step 5.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="RAID-5 Read-Modify-Write (RMW): 1 Logical 4 KiB Write → 4 Physical Disk I/Os"
                actors={[
                  { id: 'host', label: 'RAID Controller', sublabel: 'md / HBA' },
                  { id: 'd0', label: 'Disk 0 (D0)', sublabel: 'Target Data' },
                  { id: 'd1', label: 'Disk 1..2 (D1, D2)', sublabel: 'Untouched' },
                  { id: 'p', label: 'Disk 3 (P)', sublabel: 'Parity' },
                ]}
                steps={[
                  {
                    from: 'host',
                    to: 'd0',
                    label: '1. Read Old D0 (4 KiB)',
                    detail: 'Fetch existing D0_old before overwriting it so controller can compute the delta D0_old ⊕ D0_new.',
                    cost: 'I/O #1',
                  },
                  {
                    from: 'host',
                    to: 'p',
                    label: '2. Read Old P (4 KiB)',
                    detail: 'Issued in parallel with Read Old D0 to fetch P_old. Notice Disk 1 and Disk 2 are completely untouched.',
                    cost: 'I/O #2',
                  },
                  {
                    from: 'host',
                    to: 'host',
                    label: 'P_new = P_old ⊕ D0_old ⊕ D0_new',
                    detail: 'Algebraically cancels D0_old out of P_old and folds in D0_new in controller RAM—0 disk I/Os.',
                    cost: '0 disk I/O',
                  },
                  {
                    from: 'host',
                    to: 'd0',
                    label: '3. Write New D0 (4 KiB)',
                    detail: 'Persist D0_new to Disk 0.',
                    cost: 'I/O #3',
                  },
                  {
                    from: 'host',
                    to: 'p',
                    label: '4. Write New P (4 KiB)',
                    detail: 'Persist P_new to Disk 3. A power cut BETWEEN step 4 (D0 write) and step 5 (P write) creates the Write Hole!',
                    cost: 'I/O #4 (Trap!)',
                    kind: 'fault',
                  },
                ]}
              />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">RMW Arrow Pattern (Small Update)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Arrows touch <strong>only target D0 and Parity P</strong> (leaving untouched{' '}
                      <span className="mono">D1, D2</span> idle for other clients). Best when modifying{' '}
                      <MathFormula tex="< k/2" /> chunks of a stripe.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">RCW Arrow Pattern (Large Update)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When modifying <MathFormula tex="> k/2" /> chunks (say <span className="mono">D0, D1</span>), RCW
                      arrows <strong>skip reading D0, D1, P</strong>—they read only <span className="mono">D2</span>,
                      compute <span className="mono">P_new = D0_new ⊕ D1_new ⊕ D2</span>, and write{' '}
                      <span className="mono">D0, D1, P</span>!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all 5 steps in the <code>SequenceDiagram</code> above and trace the arrows carefully:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Pre-Read Arrows to Disk 0 and Disk 3):</strong> The controller sends two parallel
                  4 KiB reads—one to <code>Disk 0</code> for <code>D0_old</code> and one to <code>Disk 3</code> for{' '}
                  <code>P_old</code>. Notice that <code>Disk 1..2</code> receive zero arrows!
                </li>
                <li>
                  <strong>Step 3 (Self-Arrow at Controller):</strong> Once both reads return, the controller XORs{' '}
                  <code>P_old ⊕ D0_old ⊕ D0_new</code> in memory in nanoseconds (0 disk I/Os).
                </li>
                <li>
                  <strong>Steps 4–5 (Write Arrows to Disk 0 and Disk 3 — The Crash Trap):</strong> The controller issues
                  two writes: <code>D0_new</code> to Disk 0 and <code>P_new</code> to Disk 3. Even if issued together,
                  two separate physical disks cannot commit atomically—if power drops after Step 4 completes and before
                  Step 5 finishes, the stripe is torn open (the <strong>Write Hole</strong>, dissected in Topic 5.2).
                </li>
              </ol>
              <p>
                Contrast that with <strong>Reconstruct-Write (RCW)</strong>: if you are updating <code>D0</code> and{' '}
                <code>D1</code> out of 3 data disks, RCW sends pre-read arrows <em>only</em> to untouched{' '}
                <code>D2</code> (1 read instead of 3 reads!), recomputes <code>P_new</code> from scratch, and writes{' '}
                <code>D0, D1, P</code> in one sweep.
              </p>
            </>
          ),
        },
        {
          id: 'check-raid-rmw',
          title: 'Retrieval Check: RAID Write Penalty & Parity Choice',
          subtitle: 'Compute physical I/Os for random small writes across RAID topologies.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A transactional database issues 10,000 random 4 KiB writes per second to a 10-drive array (stripe unit = 64 KiB). Compare deploying these 10 drives as RAID 10 (5 mirrored pairs) versus an 8+2 RAID 6 array without a coalescing write-back cache."
              prompt="How many physical disk I/Os per second (read + write) does each configuration generate for those 10,000 logical 4 KiB writes?"
              options={[
                {
                  id: 'a',
                  label: 'RAID 10 generates 20,000 physical write IOPS (2×); RAID 6 RMW generates 60,000 physical IOPS (30K reads + 30K writes = 6×).',
                  detail: 'Each RAID 10 write updates 2 mirrors; each RAID 6 RMW reads Old D, Old P, Old Q and writes New D, New P, New Q.',
                },
                {
                  id: 'b',
                  label: 'RAID 10 generates 40,000 physical IOPS; RAID 6 generates 20,000 physical IOPS because Q is computed asynchronously.',
                  detail: 'Delaying Q updates would expose silent parity corruption on every write.',
                },
                {
                  id: 'c',
                  label: 'Both generate 10,000 physical IOPS because the controller automatically promotes 4 KiB writes to full-stripe writes.',
                  detail: 'Random scattered 4 KiB LBAs land in different stripes and cannot coalesce into a full 512 KiB stripe.',
                },
                {
                  id: 'd',
                  label: 'RAID 6 reads all 8 surviving data disks (80K reads + 20K writes = 100K IOPS) for every 4 KiB RMW.',
                  detail: 'RMW avoids reading untouched data disks by reading old parity instead.',
                },
              ]}
              correctId="a"
              explanation="In RAID 10, each logical write writes to both halves of its mirror pair (2 physical writes, 0 pre-reads → 20,000 IOPS). In RAID 6, a random small write (< half stripe) uses Read-Modify-Write: read Old Data, Old P, Old Q (3 reads) and write New Data, New P, New Q (3 writes) = 6 physical I/Os per logical write (60,000 IOPS total)."
            />
          ),
          terms: ['RAID 10', 'RAID 6', 'RMW', 'Write Penalty'],
          notes: (
            <p>
              Verify both calculations mentally: <code>10,000 × 2 = 20,000</code> write IOPS for RAID 10 vs.{' '}
              <code>10,000 × (3 reads + 3 writes) = 60,000</code> physical IOPS for RAID 6 RMW. In production, controllers
              mitigate RMW with battery/capacitor-backed write-back DRAM caches (when writes can coalesce into full
              stripes) or Copy-on-Write full-stripe batching like ZFS RAID-Z—which simultaneously solves the crash
              Write Hole covered next.
            </p>
          ),
        },
      ],
    },
  ],
};
