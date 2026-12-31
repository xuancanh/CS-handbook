import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function RaidTopologySvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="RAID 0 striping, RAID 1 mirroring, RAID 10 striped mirrors, RAID 5 distributed single XOR parity P, and RAID 6 dual P+Q parity across 4 or 5 drives"
    >
      {[
        {
          title: 'RAID 0 (Stripe)',
          sub: '0 fault tolerance · N× speed',
          x: 12,
          w: 148,
          tone: 'var(--danger)',
          bg: 'var(--danger-soft)',
          rows: [
            ['D0', 'D1', 'D2', 'D3'],
            ['D4', 'D5', 'D6', 'D7'],
          ],
        },
        {
          title: 'RAID 10 (1+0)',
          sub: '50% cap · fast rebuild',
          x: 170,
          w: 148,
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
          x: 328,
          w: 152,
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
          x: 490,
          w: 318,
          tone: 'var(--accent)',
          bg: 'var(--accent-soft)',
          rows: [
            ['D0', 'D1', 'D2', 'P0', 'Q0'],
            ['D3', 'D4', 'P1', 'Q1', 'D5'],
          ],
        },
      ].map((card) => (
        <g key={card.title}>
          <rect
            x={card.x}
            y="12"
            width={card.w}
            height="200"
            rx="9"
            fill="var(--bg-subtle)"
            stroke={card.tone}
            strokeWidth="1.5"
          />
          <text x={card.x + card.w / 2} y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={card.tone}>
            {card.title}
          </text>
          <text x={card.x + card.w / 2} y="49" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {card.sub}
          </text>
          {card.rows.map((row, rIdx) => {
            const cols = row.length;
            const cellW = (card.w - 20 - (cols - 1) * 4) / cols;
            return (
              <g key={rIdx}>
                <text x={card.x + 10} y={76 + rIdx * 62} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Stripe {rIdx}
                </text>
                {row.map((cell, cIdx) => {
                  const isParity = cell.startsWith('P') || cell.startsWith('Q');
                  const cx = card.x + 10 + cIdx * (cellW + 4);
                  const cy = 83 + rIdx * 62;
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
                        fontSize="8.8"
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
        'Striping vs. mirroring vs. parity, worked XOR reconstruction, and dual-equation P+Q math for surviving any two simultaneous disk deaths.',
      terms: ['RAID 0', 'RAID 10', 'RAID 5', 'RAID 6', 'Stripe Unit', 'XOR Parity', 'Q Syndrome'],
      slides: [
        {
          id: 'raid-levels-intuition',
          title: 'Stage 1 — Stripe Geometry, Mirrors & Single-Byte XOR Recovery',
          subtitle: 'How combining disks trades raw capacity for throughput and fault tolerance.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'RAID 10 pays 50% capacity for zero parity math and instant mirror copy rebuilds; RAID 5/6 save capacity (N−1 or N−2) by computing algebraic parity across fixed stripe units.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RaidTopologySvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Hand-Traceable RAID-5 XOR Recovery</div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.77rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.55,
                      }}
                    >
                      D0 = 0x12 (0001_0010)<br />
                      D1 = 0x44 (0100_0100)<br />
                      D2 = 0x09 (0000_1001)<br />
                      P  = D0 ⊕ D1 ⊕ D2 = 0x5F (0101_1111)<br />
                      ── Disk 1 dies! Reconstruct D1: ──<br />
                      D1 = P ⊕ D0 ⊕ D2 = 0x5F ⊕ 0x12 ⊕ 0x09 = 0x44!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Fault Domain Summary (N Drives)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>RAID 0:</strong> <MathFormula tex="100\%" /> capacity, <strong>0</strong> failures tolerated (1 dead disk loses entire array).</li>
                      <li><strong>RAID 10:</strong> <MathFormula tex="50\%" /> capacity, survives 1 disk per mirror pair (up to <MathFormula tex="N/2" /> lucky losses).</li>
                      <li><strong>RAID 5:</strong> <MathFormula tex="(N-1)/N" /> capacity, survives any <strong>1</strong> failure; parity rotated to avoid 1 hot-spot disk.</li>
                      <li><strong>RAID 6:</strong> <MathFormula tex="(N-2)/N" /> capacity, survives any <strong>2</strong> simultaneous failures via <MathFormula tex="P" /> + <MathFormula tex="Q" />.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>stripe unit</strong> (chunk size, typically 64 KiB–256 KiB in <code>mdadm</code> or hardware
                controllers) is the contiguous run of blocks written to one drive before wrapping to the next drive in
                the stripe. Rotating parity blocks across drives (Left-Symmetric layout in Linux <code>md</code>)
                prevents a single parity spindle from saturating under random writes (unlike retired RAID 4).
              </p>
              <p>
                Why does <strong>RAID 10</strong> (striped mirrors) remain popular for OLTP databases despite 50% space
                efficiency? It requires zero parity read-modify-write I/Os on random 4K/8K writes, and rebuilding a failed
                drive copies sequentially from a single healthy partner without touching the rest of the array.
              </p>
            </>
          ),
        },
        {
          id: 'raid6-dual-parity-math',
          title: 'Stage 2 — RAID-6 P + Q Formal Dual-Parity Equations',
          subtitle: 'Why a second simple XOR fails, and how Galois-field weighting recovers two lost disks.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Two identical XOR parities are linearly dependent (rank 1) and cannot solve 2 unknowns; RAID-6 pairs P = Σ D_i with Q = Σ g^i · D_i over GF(2⁸) so every 2-drive failure yields an invertible 2×2 system.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="RAID-6 Dual-Erasure Recovery over GF(2⁸) (Linux raid6_pq / Anvin)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'P and Q Syndrome Definitions',
                    tex: 'P = \\bigoplus_{i=0}^{k-1} D_i, \\qquad Q = \\bigoplus_{i=0}^{k-1} g^i \\cdot D_i \\quad \\text{in } \\mathrm{GF}(2^8)',
                    note: 'g = 0x02 is a generator of GF(2^8) modulo x^8 + x^4 + x^3 + x^2 + 1 (0x11d). Notice every coefficient g^i is distinct for k ≤ 255.',
                  },
                  {
                    label: 'Case 1: 1 Data Disk (D_x) + Q Failed',
                    tex: 'D_x = P \\oplus \\bigoplus_{i \\ne x} D_i',
                    note: 'Degrades gracefully to standard single-XOR recovery using P.',
                  },
                  {
                    label: 'Case 2: Two Data Disks (D_x, D_y) Failed Simultaneously',
                    tex: 'P_{xy} = P \\oplus \\bigoplus_{i \\notin \\{x,y\\}} D_i = D_x \\oplus D_y, \\qquad Q_{xy} = Q \\oplus \\bigoplus_{i \\notin \\{x,y\\}} g^i D_i = g^x D_x \\oplus g^y D_y',
                    note: 'Compute partial syndromes P_xy and Q_xy from the k−2 surviving data disks.',
                  },
                  {
                    label: 'Closed-Form Linear Inversion in GF(2⁸)',
                    tex: 'D_y = (g^{y-x} \\oplus 1)^{-1} \\cdot (g^{-x} Q_{xy} \\oplus P_{xy}), \\qquad D_x = P_{xy} \\oplus D_y',
                    note: 'Because x ≠ y and g is primitive, g^{y−x} ≠ 1, guaranteeing the inverse always exists!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="SIMD Acceleration in the Linux Kernel (raid6_algos)">
                  Multiplying bytes by <MathFormula tex="g = 0x02" /> in <MathFormula tex="GF(2^8)" /> does not need
                  lookup tables: it is just a left shift by 1 XORed with <code>0x1d</code> whenever the MSB was 1
                  (branchless via signed byte shift!). Linux&apos;s <code>lib/raid6</code> executes this across 64 bytes
                  at a time using AVX2/AVX-512/NEON at 20+ GB/s per core.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                H. Peter Anvin&apos;s classic Linux kernel paper (<em>&ldquo;The mathematics of RAID-6&rdquo;</em>)
                popularized computing <MathFormula tex="Q" /> via Horner&apos;s method:{' '}
                <code>Q = (((D_{'{k-1}'} * g) ^ D_{'{k-2}'}) * g) ^ ... ^ D_0</code>, which needs only shift-and-mask
                instructions in SIMD vector registers without touching memory tables.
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
        'Why updating a single 4 KiB block in RAID-5 costs 4 physical I/Os (6 in RAID-6) vs. Reconstruct-Write for large stripes.',
      terms: ['Read-Modify-Write', 'RMW', 'Reconstruct-Write', 'RCW', 'Write Penalty'],
      slides: [
        {
          id: 'rmw-vs-rcw-sequence',
          title: 'Stage 3 — The 4-I/O RAID-5 (6-I/O RAID-6) Small-Write Penalty',
          subtitle: 'Updating one 4 KiB chunk inside a 4-disk stripe cannot compute new parity blindly.',
          tag: 'Cost Model',
          fragments: 1,
          takeaway:
            'A random small write (< 50% of stripe width) uses Read-Modify-Write (4 I/Os in RAID-5, 6 I/Os in RAID-6) because reading old data + old parity beats reading every other data disk.',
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
                    detail: 'Issued in parallel with Read Old D0 to fetch P_old.',
                    cost: 'I/O #2',
                  },
                  {
                    from: 'host',
                    to: 'host',
                    label: 'P_new = P_old ⊕ D0_old ⊕ D0_new',
                    detail: 'Algebraically cancels D0_old out of P_old and folds in D0_new without reading D1 or D2!',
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
                    detail: 'Persist P_new to Disk 3. Notice: a power loss BETWEEN step 3 and step 4 creates the Write Hole!',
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
                    <div className="panel-box-title">When Read-Modify-Write (RMW) Wins</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Updating <MathFormula tex="1" /> chunk in a <MathFormula tex="k=8" /> RAID-5 stripe via RMW reads{' '}
                      <strong>2</strong> chunks (<MathFormula tex="D_{\text{old}}, P_{\text{old}}" />) and writes{' '}
                      <strong>2</strong> (<MathFormula tex="D_{\text{new}}, P_{\text{new}}" />) = <strong>4 I/Os</strong>{' '}
                      (6 in RAID-6). That destroys random write IOPS by <strong>4×–6×</strong> vs. RAID 0!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">When Reconstruct-Write (RCW) Wins</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If writing <MathFormula tex="> k/2" /> chunks of a stripe (e.g., 6 of 8 chunks), reading the{' '}
                      <strong>2 untouched</strong> data chunks (<MathFormula tex="D_6, D_7" />) and recomputing{' '}
                      <MathFormula tex="P" /> from scratch uses fewer reads than RMW—and full-stripe writes need{' '}
                      <strong>0 pre-reads</strong>!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This <strong>4× (RAID-5)</strong> and <strong>6× (RAID-6)</strong> small-write amplification is why
                putting an OLTP database with 4 KiB–8 KiB random updates on wide RAID-5/6 spinning disks yields dismal
                throughput. Notice also how RMW introduces a critical crash-consistency window between Step 3 and Step 4—which
                we dissect next in Topic 5.2!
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
              In practice, storage controllers mitigate RMW using a battery-backed/PLP DRAM write-back cache (coalescing
              sequential writes into full stripes) or log-structured/CoW layouts—both of which also bear directly on the
              RAID Write Hole.
            </p>
          ),
        },
      ],
    },
  ],
};
