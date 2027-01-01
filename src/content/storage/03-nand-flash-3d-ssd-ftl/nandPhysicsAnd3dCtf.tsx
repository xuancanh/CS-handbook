import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function PlanarVs3dCtfSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between 2D Planar Floating-Gate NAND hitting the 15 nm crosstalk wall and 3D Charge-Trap Flash (CTF) vertical wordline strings"
    >
      <defs>
        <marker id="xtalkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: 2D Planar Floating-Gate */}
      <rect x="14" y="14" width="366" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="197" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1. 2D Planar Floating-Gate (~15 nm Scaling Wall)
      </text>

      {/* Substrate */}
      <rect x="34" y="152" width="326" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="197" y="172" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Silicon Substrate (Source / Channel / Drain)
      </text>

      {/* Two cramped planar cells */}
      {[84, 224].map((x, idx) => (
        <g key={x}>
          {/* Control gate */}
          <rect x={x} y="62" width="84" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={x + 42} y="76" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
            Control Gate {idx}
          </text>
          {/* Blocking oxide */}
          <rect x={x} y="84" width="84" height="10" fill="var(--border)" />
          {/* Conductive floating gate */}
          <rect x={x} y="94" width="84" height="34" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
          <text x={x + 42} y="109" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--warn)">
            Floating Gate
          </text>
          <text x={x + 42} y="122" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Only ~15–30 e⁻!
          </text>
          {/* Tunnel oxide */}
          <rect x={x} y="128" width="84" height="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />
          <text x={x + 42} y="143" textAnchor="middle" fontSize="7" fill="var(--purple)">
            Tunnel Oxide
          </text>
        </g>
      ))}

      {/* Crosstalk arrows between adjacent floating gates */}
      <line x1="170" y1="111" x2="220" y2="111" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#xtalkArr)" />
      <text x="195" y="102" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--danger)">
        Crosstalk
      </text>
      <text x="197" y="201" textAnchor="middle" fontSize="7.6" fill="var(--danger)">
        Conductive polysilicon gates couple capacitively, corrupting neighbor V_th!
      </text>

      {/* Right: 3D Charge-Trap Flash (CTF) */}
      <rect x="396" y="14" width="390" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="591" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        2. 3D Charge-Trap Flash (CTF) Vertical String
      </text>

      {/* Vertical Polysilicon Channel */}
      <rect x="571" y="54" width="40" height="132" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="591" y="122" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--ok)" transform="rotate(-90 591 122)">
        Polysilicon Channel
      </text>

      {/* Si3N4 Charge Trap layers */}
      <rect x="556" y="54" width="15" height="132" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />
      <rect x="611" y="54" width="15" height="132" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />

      {/* Horizontal Control Gate Wordlines (WL0..WL3) */}
      {[0, 1, 2, 3].map((wl) => {
        const y = 62 + wl * 30;
        return (
          <g key={wl}>
            <rect x="416" y={y} width="136" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
            <rect x="630" y={y} width="136" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="484" y={y + 13} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              WL{wl} (Control Gate)
            </text>
            <text x="698" y={y + 13} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Layer {wl + 1} / 232+
            </text>
          </g>
        );
      })}
      <text x="591" y="201" textAnchor="middle" fontSize="7.6" fill="var(--purple)">
        Insulating Si₃N₄ traps e⁻ locally — zero cell-to-cell leakage, 200+ vertical layers!
      </text>
    </svg>
  );
}

function NandVoltageLevelsSvg() {
  const rows = [
    { name: 'SLC (1b = 2 states)', count: 2, y: 54, tone: 'var(--ok)', bg: 'var(--ok-soft)', note: '1 V_ref check · huge gap' },
    { name: 'MLC (2b = 4 states)', count: 4, y: 92, tone: 'var(--teal)', bg: 'var(--teal-soft)', note: '3 V_ref checks' },
    { name: 'TLC (3b = 8 states)', count: 8, y: 130, tone: 'var(--accent)', bg: 'var(--accent-soft)', note: '7 V_ref checks' },
    { name: 'QLC (4b = 16 states)', count: 16, y: 168, tone: 'var(--warn)', bg: 'var(--warn-soft)', note: '15 V_ref checks' },
    { name: 'PLC (5b = 32 states)', count: 32, y: 206, tone: 'var(--danger)', bg: 'var(--danger-soft)', note: '31 V_ref checks · razor-thin' },
  ];

  return (
    <svg
      viewBox="0 0 800 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Threshold voltage V_th distributions for SLC, MLC, TLC, QLC, and PLC showing exponential margin shrinkage across a fixed ~4.5 V span"
    >
      <rect x="14" y="10" width="772" height="218" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="400" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        2ᵇ Threshold Voltage (V_th) States Across a Fixed ~4.5 V Programming Window
      </text>

      {/* Axis labels */}
      <text x="200" y="42" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        ← Erased (Low V_th, all 1s)
      </text>
      <text x="615" y="42" textAnchor="end" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Max Trapped e⁻ (High V_th, all 0s) →
      </text>

      {rows.map((row) => {
        const leftX = 204;
        const span = 406;
        const step = span / (row.count - 1);
        const halfW = Math.max(3.5, Math.min(18, step * 0.28));
        return (
          <g key={row.name}>
            <text x="28" y={row.y + 8} fontSize="8.2" fontWeight="700" fill={row.tone}>
              {row.name}
            </text>
            <line x1={leftX - 12} y1={row.y + 14} x2={leftX + span + 12} y2={row.y + 14} stroke="var(--text-muted)" strokeWidth="1" />
            {Array.from({ length: row.count }, (_, i) => {
              const cx = leftX + i * step;
              return (
                <path
                  key={i}
                  d={`M ${cx - halfW} ${row.y + 14} Q ${cx} ${row.y - 11}, ${cx + halfW} ${row.y + 14}`}
                  fill={row.bg}
                  stroke={row.tone}
                  strokeWidth="1.25"
                />
              );
            })}
            {/* Show V_ref divider dashes on SLC and QLC */}
            {row.count === 2 && (
              <line x1={leftX + span / 2} y1={row.y - 8} x2={leftX + span / 2} y2={row.y + 17} stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="3 2" />
            )}
            <text x="634" y={row.y + 8} fontSize="7.5" fontFamily="var(--font-mono)" fill={row.tone}>
              {row.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function NandBlockAsymmetrySvg() {
  return (
    <svg
      viewBox="0 0 800 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Asymmetric NAND granularity: 4 to 16 KiB Page Read and Sequential Page Program vs 4 to 32 MiB Block Erase"
    >
      <defs>
        <marker id="blkArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="blkArrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Erase Block container */}
      <rect x="260" y="16" width="280" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="400" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1 Erase Block (256–2,048 Pages = 4–32 MiB)
      </text>

      {/* Individual Pages inside block */}
      {[
        { label: 'Page 0 (4–16 KiB)', state: 'Programmed (Valid Data)', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { label: 'Page 1 (4–16 KiB)', state: 'Programmed (Stale / Old)', tone: 'var(--warn)', bg: 'var(--warn-soft)' },
        { label: 'Page 2 (4–16 KiB)', state: 'Next Sequential Write Target', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { label: 'Page 3..N (Erased)', state: 'All 1s (Free, Ready for 1→0)', tone: 'var(--text-muted)', bg: 'var(--bg-elevated)' },
      ].map((pg, idx) => {
        const y = 48 + idx * 36;
        return (
          <g key={pg.label}>
            <rect x="278" y={y} width="244" height="28" rx="5" fill={pg.bg} stroke={pg.tone} strokeWidth="1.3" />
            <text x="288" y={y + 13} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={pg.tone}>
              {pg.label}
            </text>
            <text x="288" y={y + 23} fontSize="7" fill="var(--text-secondary)">
              {pg.state}
            </text>
          </g>
        );
      })}

      {/* Left Operations: Page Read & Page Program */}
      <rect x="16" y="28" width="210" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="121" y="47" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        1. Page Read (4–16 KiB)
      </text>
      <text x="121" y="64" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        ~20–80 μs (Random OK)
      </text>
      <text x="121" y="80" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Senses 1 wordline with V_ref
      </text>
      <line x1="226" y1="62" x2="274" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#blkArrAccent)" />

      <rect x="16" y="114" width="210" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="121" y="133" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        2. Page Program (4–16 KiB)
      </text>
      <text x="121" y="149" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        ~200–900 μs (1 → 0 only!)
      </text>
      <text x="121" y="165" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Must write pages in sequential
      </text>
      <text x="121" y="177" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        order inside an open block
      </text>
      <line x1="226" y1="134" x2="274" y2="134" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#blkArrOk)" />

      {/* Right Operation: Block Erase */}
      <rect x="574" y="40" width="212" height="136" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="680" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        3. Block Erase (4–32 MiB)
      </text>
      <text x="680" y="81" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ~2–5 ms (2,000–5,000 μs!)
      </text>
      <text x="680" y="102" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Only way to reset bits 0 → 1!
      </text>
      <text x="680" y="118" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Applies ~20 V substrate pulse
      </text>
      <text x="680" y="134" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        across ALL 256–2,048 pages.
      </text>
      <text x="680" y="156" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        Cannot overwrite Page 1 in place!
      </text>
      <path d="M 544 36 L 560 36 L 560 184 L 544 184" fill="none" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="560" y1="110" x2="574" y2="110" stroke="var(--danger)" strokeWidth="1.8" />
    </svg>
  );
}

export const nandPhysics3dTopic: Topic = {
  id: 'nand-physics-3d-ctf',
  number: '3.1',
  title: 'NAND Transistor Physics, 3D CTF & Asymmetric Granularity',
  summary:
    'Understand how trapped electrons shift V_th in 3D Charge-Trap cells, why SLC through PLC shrinks voltage margin exponentially, and how page vs. block granularity creates wear-out and disturb traps.',
  status: 'ready',
  sections: [
    {
      id: 'floating-gate-3d-ctf',
      number: '3.1.1',
      title: 'Floating-Gate, 3D Charge-Trap Flash (CTF) & 2ᵇ Voltage Levels',
      depth: 'concept',
      summary:
        'Learn how electrons trapped in an insulating nitride layer shift threshold voltage across 2, 4, 8, 16, or 32 discrete states, and compute raw density, margin, endurance, and latency across cell types.',
      terms: ['Floating Gate', '3D Charge-Trap Flash', 'Fowler–Nordheim Tunneling', 'SLC', 'MLC', 'TLC', 'QLC', 'PLC'],
      slides: [
        {
          id: 'nand-ctf-and-levels',
          title: 'How NAND Stores Bits: Trapped Charge, 2D Scaling Wall & 3D CTF',
          subtitle: 'NAND flash encodes bits as trapped electrons shifting transistor threshold voltage; 3D vertical strings broke the 15 nm planar wall.',
          tag: 'Semiconductor Physics',
          fragments: 2,
          takeaway:
            'A NAND transistor stores data by trapping electrons in a non-volatile pocket to raise its threshold voltage V_th; 3D Charge-Trap Flash (CTF) stacks 200+ vertical insulated layers to overcome 2D floating-gate crosstalk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PlanarVs3dCtfSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Plain-English Primer: Charge as Threshold Voltage</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Voltage-Controlled Switch:</strong> A NAND flash cell is a transistor with an isolated
                        charge pocket sitting between its control gate and silicon channel.
                      </li>
                      <li>
                        <strong>Fowler–Nordheim (FN) Tunneling:</strong> Applying a high ~18–20 V pulse forces electrons
                        (<span className="mono">e⁻</span>) across an insulating tunnel oxide into the pocket, where they
                        stay trapped for years even with power off.
                      </li>
                      <li>
                        <strong>Encoding Bits via <MathFormula tex="V_{\text{th}}" />:</strong> Trapped negative charge
                        repels channel carriers, raising the gate voltage (<MathFormula tex="V_{\text{th}}" />) needed
                        to turn the cell ON. Empty pocket = low <MathFormula tex="V_{\text{th}}" /> (<code>1</code>);
                        charged pocket = high <MathFormula tex="V_{\text{th}}" /> (<code>0</code>).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why 2D Planar Hit a Wall &amp; 3D CTF Won</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>The 2D ~15 nm Crosstalk Wall:</strong> Below ~15 nm, a conductive polysilicon floating
                        gate held only ~15–30 electrons. Packing gates closer caused severe{' '}
                        <strong>cell-to-cell capacitive coupling</strong>—programming one cell shifted its neighbor’s{' '}
                        <MathFormula tex="V_{\text{th}}" />!
                      </li>
                      <li>
                        <strong>3D Charge-Trap Flash (CTF):</strong> Instead of shrinking horizontally, manufacturers
                        stack <strong>128–232+ alternating oxide/wordline layers</strong> vertically and drill
                        microscopic cylindrical holes lined with insulating <strong>silicon nitride (Si₃N₄)</strong>.
                      </li>
                      <li>
                        <strong>Why Insulating Nitride Works:</strong> Electrons stay pinned locally inside insulator
                        traps rather than drifting through a conductor, allowing relaxed cell pitch and massive vertical
                        capacity scaling.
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
                Walk through the two halves of the diagram from left to right. On the left, a legacy{' '}
                <strong>2D Planar Floating-Gate</strong> cell stores electrons on an electrically conductive polysilicon
                island. Because that island is conductive, any single defect in the tunnel oxide drains the entire gate,
                and once cells shrank near ~15 nm, adjacent gates acted like closely spaced capacitor plates—every
                write on Cell 0 distorted Cell 1.
              </p>
              <p>
                On the right, <strong>3D Charge-Trap Flash (CTF)</strong> turns the transistor on its side and stands it
                up as a vertical pillar (a <em>NAND string</em>). To read one target wordline (say <code>WL1</code>),
                the controller applies a sensing voltage <MathFormula tex="V_{\text{ref}}" /> to <code>WL1</code> while
                applying a high pass voltage <MathFormula tex="V_{\text{pass}}" /> (~6–7 V) to all <em>other</em>{' '}
                wordlines in the string (<code>WL0, WL2, WL3…</code>) so those sibling cells conduct like closed wires
                regardless of their stored bits. If <code>WL1</code> conducts current, its{' '}
                <MathFormula tex="V_{\text{th}} &lt; V_{\text{ref}}" />; if current is blocked, its{' '}
                <MathFormula tex="V_{\text{th}} &gt; V_{\text{ref}}" />.
              </p>
            </>
          ),
        },
        {
          id: 'slc-mlc-tlc-qlc-plc-levels',
          title: 'Multi-Bit Cells: SLC, MLC, TLC, QLC & PLC Voltage Distributions',
          subtitle: 'Packing b bits into one cell divides a fixed ~4.5 V threshold window into 2ᵇ narrow states, shrinking noise margin exponentially.',
          tag: 'Voltage Margin Physics',
          fragments: 2,
          takeaway:
            'Encoding b bits per cell requires 2ᵇ distinct threshold voltage distributions inside the same ~4.5 V window, multiplying read comparisons (2ᵇ − 1) and forcing slow iterative ISPP programming.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NandVoltageLevelsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Guided Walkthrough: The 2ᵇ Ladder &amp; Read Sensing</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>SLC (Single-Level, 1b = 2 states):</strong> Only <code>1</code> (empty) or <code>0</code>{' '}
                        (charged). Needs just <strong>1</strong> <MathFormula tex="V_{\text{ref}}" /> comparison to read!
                      </li>
                      <li>
                        <strong>MLC (Multi-Level, 2b = 4 states):</strong> Stores <code>11, 10, 00, 01</code> using{' '}
                        <strong>3</strong> reference thresholds.
                      </li>
                      <li>
                        <strong>TLC (Triple-Level, 3b = 8 states):</strong> Mainstream NVMe SSDs; <strong>7</strong>{' '}
                        thresholds separating Lower, Middle, and Upper logical pages.
                      </li>
                      <li>
                        <strong>QLC (Quad-Level, 4b = 16 states) &amp; PLC (Penta-Level, 5b = 32 states):</strong>{' '}
                        Require <strong>15</strong> (QLC) or <strong>31</strong> (PLC) <MathFormula tex="V_{\text{ref}}" />{' '}
                        thresholds inside the exact same physical voltage span—multiplying read sensing steps!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Programming Slows: ISPP &amp; Margin Overlap</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Incremental Step-Pulse Programming (ISPP):</strong> You cannot blast a single 20 V
                        pulse into TLC/QLC cells without overshooting a thin voltage bin. The controller injects a tiny
                        voltage step, runs a verify-read, and repeats (~10–25 steps for QLC!).
                      </li>
                      <li>
                        <strong>Gray Coding:</strong> Adjacent bell curves differ by only <strong>1 bit</strong> (e.g.,{' '}
                        <code>111 → 110 → 100</code>) so a tiny voltage drift flips at most 1 bit per cell for ECC to
                        repair.
                      </li>
                      <li>
                        <strong>Noise Margin Collapse:</strong> Notice in the QLC/PLC rows above how little empty space
                        remains between adjacent peaks—wear, temperature, or disturb easily causes curves to overlap!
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
                Read the 5 rows of the voltage distribution diagram from top to bottom. Every row spans the{' '}
                <strong>exact same physical threshold voltage range</strong> (roughly <code>−1 V</code> erased up to{' '}
                <code>+3.5 V</code> programmed, ~4.5 V total), bounded on the high end by the breakdown voltage of the
                silicon oxide.
              </p>
              <ol>
                <li>
                  <strong>Top row (SLC):</strong> Two wide bell curves separated by a ~2.5 V canyon. Even if half the
                  trapped electrons leak away over years, the cell still sits far on the right side of the single{' '}
                  <MathFormula tex="V_{\text{ref}}" /> line.
                </li>
                <li>
                  <strong>Middle rows (MLC → TLC):</strong> Notice the number of peaks doubles with every extra bit (2 →
                  4 → 8). Reading one TLC cell’s 3 bits requires sensing multiple <MathFormula tex="V_{\text{ref}}" />{' '}
                  thresholds across the wordline (typically 1–2 compares for the Lower page, 2–3 for Middle, and 3–4 for
                  Upper).
                </li>
                <li>
                  <strong>Bottom rows (QLC → PLC):</strong> At 16 or 32 states, each bell curve holds only a handful of
                  electrons more than its neighbor. Programming requires ultra-fine ISPP pulses (slowing writes 4×–10×),
                  and decoding relies heavily on <strong>LDPC error-correction codes</strong>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'nand-density-endurance-worked-math',
          title: 'Worked Comparison: Voltage Window Width, Endurance & Latency',
          subtitle: 'Calculate on paper why moving from SLC to TLC and QLC trades ~4× raw bit density for 100× fewer P/E cycles.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Inside a ~4.5 V window, voltage pitch shrinks as ΔV / (2ᵇ − 1) — dropping from ~4.5 V (SLC) to ~0.64 V (TLC) and ~0.30 V (QLC) — trading 3×–4× raw density for 30×–100× lower P/E endurance and higher latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Hand-Calculated NAND Trade-Off Table (Fixed ~4.5 V Total Window)</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  <MathFormula tex="\text{State Pitch} = \frac{\Delta V_{\text{total}}}{2^b - 1}" /> &nbsp;where{' '}
                  <span className="mono">ΔV_total ≈ 4.5 V</span> is the usable threshold voltage span,{' '}
                  <span className="mono">b</span> is bits stored per cell, and <span className="mono">2ᵇ − 1</span> is
                  the number of inter-state gaps.
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Cell Type</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Raw Density</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Center-to-Center Pitch</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Endurance (P/E Cycles)</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Read / Program Latency</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}><strong>SLC (1b)</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">1×</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4.5 / 1 = 4.50 V</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">50K–100K P/E</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~20–25 μs / ~200 μs</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--teal)' }}><strong>MLC (2b)</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">2×</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4.5 / 3 = 1.50 V</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">10K–30K P/E (eMLC)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~40–50 μs / ~450 μs</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--accent-soft)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--accent)' }}><strong>TLC (3b)</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">3×</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4.5 / 7 ≈ 0.64 V</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">1K–3K P/E</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~45–75 μs / ~650 μs</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--warn)' }}><strong>QLC (4b)</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4×</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4.5 / 15 = 0.30 V</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">500–1K P/E</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~70–120 μs / ~1,500 μs</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--danger)' }}><strong>PLC (5b)</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">5×</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">4.5 / 31 ≈ 0.145 V</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~200–500 P/E</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">~100+ μs / ~2,500+ μs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Rated Endurance Across NAND Levels (Program / Erase Cycles)"
                    defaultScale="log"
                    items={[
                      { label: 'SLC (1 bit/cell)', sublabel: '2 V_th states; ultra-fast cache', value: 100000, displayValue: '50K–100K P/E', tone: 'ok' },
                      { label: 'eMLC (2 bits/cell)', sublabel: '4 V_th states; legacy enterprise', value: 30000, displayValue: '10K–30K P/E', tone: 'teal' },
                      { label: 'TLC (3 bits/cell)', sublabel: '8 V_th states; mainstream NVMe', value: 3000, displayValue: '1K–3K P/E', tone: 'accent' },
                      { label: 'QLC (4 bits/cell)', sublabel: '16 V_th states; read-heavy cold', value: 1000, displayValue: '500–1K P/E', tone: 'warn' },
                      { label: 'PLC (5 bits/cell)', sublabel: '32 V_th states; extreme density', value: 300, displayValue: '~200–500 P/E', tone: 'danger' },
                    ]}
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Diminishing Returns &amp; Workload Fit</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why TLC Dominates Mainstream NVMe:</strong> Moving SLC → TLC triples raw capacity (+200%)
                        while leaving ~0.64 V pitch and 1K–3K P/E—plenty for years of mixed OLTP/OS traffic when paired
                        with wear-leveling and LDPC.
                      </li>
                      <li>
                        <strong>Why QLC Is Read-Tier Only:</strong> Moving TLC → QLC adds only <strong>+33%</strong> raw
                        capacity (3 → 4 bits) yet cuts voltage pitch more than in half (<code>0.64 V → 0.30 V</code>)
                        and drops endurance to 500–1K P/E!
                      </li>
                      <li>
                        <strong>Real Guard Band Is Even Tighter:</strong> Subtracting ~0.18 V per bell curve’s own width
                        from QLC’s 0.30 V pitch leaves only <strong>~0.12 V</strong> of empty guard band between states!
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
                Verify the worked arithmetic by hand: assume a NAND cell’s threshold voltage can safely span{' '}
                <code>ΔV_total ≈ 4.5 V</code>.
              </p>
              <ol>
                <li>
                  <strong>SLC (<MathFormula tex="b = 1" />):</strong> <MathFormula tex="2^1 = 2" /> states have{' '}
                  <MathFormula tex="2^1 - 1 = 1" /> gap → <code>4.5 V / 1 = 4.50 V</code> separation. Each P/E cycle
                  barely scratches that huge margin, yielding <strong>50,000–100,000 P/E cycles</strong>.
                </li>
                <li>
                  <strong>TLC (<MathFormula tex="b = 3" />):</strong> <MathFormula tex="2^3 = 8" /> states have{' '}
                  <MathFormula tex="8 - 1 = 7" /> gaps → <code>4.5 V / 7 ≈ 0.64 V</code> pitch, sustaining{' '}
                  <strong>1,000–3,000 P/E cycles</strong> (and ~45–75 μs reads).
                </li>
                <li>
                  <strong>QLC (<MathFormula tex="b = 4" />):</strong> <MathFormula tex="2^4 = 16" /> states have{' '}
                  <MathFormula tex="16 - 1 = 15" /> gaps → <code>4.5 V / 15 = 0.30 V</code> pitch. Once you account for
                  each state’s natural Gaussian spread (~0.18 V wide), only ~0.12 V of guard band separates neighbors,
                  capping rated endurance at <strong>500–1,000 P/E cycles</strong> and pushing read latency toward
                  ~70–120 μs.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'asymmetric-granularity-disturb',
      number: '3.1.2',
      title: 'Asymmetric Granularity, Wear-Out, Retention & Disturb Traps',
      depth: 'mechanism',
      summary:
        'Master the asymmetry between 4–16 KiB page reads/writes and 4–32 MiB erase blocks, plus P/E oxide wear-out, Arrhenius retention decay, and Read/Program Disturb.',
      terms: ['Page Program', 'Erase Block', 'Erase-Before-Write', 'Retention Decay', 'Read Disturb', 'Program Disturb'],
      slides: [
        {
          id: 'nand-asymmetry-and-disturb',
          title: 'Asymmetric Granularity: 4–16 KiB Pages vs. 4–32 MiB Blocks',
          subtitle: 'You can read and program a single 4–16 KiB page, but you cannot overwrite it in place—resetting 0s back to 1s erases an entire multi-MiB block.',
          tag: 'Media Constraints',
          fragments: 2,
          takeaway:
            'Programming can only flip 1 → 0 inside a 4–16 KiB page (~200–900 μs); resetting 0 → 1 requires erasing an entire 4–32 MiB block (~2–5 ms), making in-place page overwrites physically impossible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NandBlockAsymmetrySvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why In-Place Overwrite Is Impossible</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>One-Way Page Programming (<code>1 → 0</code>):</strong> Writing injects electrons onto a
                        single <strong>4–16 KiB wordline page</strong>. You can turn erased <code>1</code>s into{' '}
                        <code>0</code>s, never <code>0</code>s back to <code>1</code>s!
                      </li>
                      <li>
                        <strong>Bulk Block Erase (<code>0 → 1</code>):</strong> Pulling trapped electrons back out
                        requires applying a reverse ~20 V pulse to the shared silicon well/substrate under{' '}
                        <strong>all 256–2,048 pages in the 4–32 MiB block</strong> simultaneously (~2–5 ms).
                      </li>
                      <li>
                        <strong>Result — Erase-Before-Write:</strong> To update even 1 byte of Page 1, the SSD must
                        write the new version to an empty erased page elsewhere and mark old Page 1 stale!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Open-Block Sequential Order &amp; Wordline Rules</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>No Random Page Order Inside a Block:</strong> Within an open erase block, pages must be
                        programmed sequentially (<code>Page 0 → Page 1 → Page 2…</code>) to prevent capacitive
                        coupling from corrupting unprogrammed neighbor cells.
                      </li>
                      <li>
                        <strong>100× Timing Gap:</strong> Reading 4–16 KiB takes <span className="mono">~20–80 μs</span>;
                        programming takes <span className="mono">~200–900 μs</span> (~10× slower); erasing 4–32 MiB
                        takes <span className="mono">~2–5 ms</span> (~100× slower than read).
                      </li>
                      <li>
                        <strong>1,000× Size Gap:</strong> A 16 KiB page vs. a 16 MiB erase block is a{' '}
                        <strong>1,024× granularity mismatch</strong>—the root cause of SSD Garbage Collection.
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
                Walk through the three numbered operations around the erase block diagram. On a spinning HDD or DRAM
                module, reading and writing happen at the exact same granularity (a 4 KiB sector or 64-byte cache line),
                and overwriting in place is free. NAND flash breaks that symmetry in two dimensions at once:
              </p>
              <ol>
                <li>
                  <strong>Size asymmetry:</strong> Reads and programs operate on a single <strong>4–16 KiB page</strong>,
                  while erases wipe an entire <strong>4–32 MiB block</strong> (hundreds to thousands of pages).
                </li>
                <li>
                  <strong>Direction &amp; speed asymmetry:</strong> Programming takes <code>~200–900 μs</code> and can
                  only push electrons <em>into</em> the trap (<code>1 → 0</code>). Erasing takes <code>~2–5 ms</code>{' '}
                  and clears the whole block back to all <code>1</code>s. Because you cannot selectively erase Page 1
                  without wiping Pages 0, 2, 3…2,047, the SSD controller must redirect updates out-of-place.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'nand-wear-retention-disturb',
          title: 'Physical NAND Failure Cliffs: Wear-Out, Retention & Disturb',
          subtitle: 'High-voltage erase wear, warm unpowered charge leakage, and repeated sibling reads silently shift threshold voltages across narrow bins.',
          tag: 'Failure Physics',
          fragments: 2,
          takeaway:
            'Every ~20 V P/E cycle degrades tunnel oxide, accelerating Arrhenius charge leakage when unpowered at high temperatures, while repeated V_pass reads trigger Read Disturb relocations even on 100% read workloads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. P/E Tunnel-Oxide Wear-Out
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Oxide Trapping Damage:</strong> Every ~20 V Program/Erase cycle slams high-energy
                      electrons through the thin tunnel oxide, breaking atomic bonds and leaving permanent parasitic traps
                      inside the oxide barrier.
                    </li>
                    <li>
                      <strong>Rising Bit Errors (RBER):</strong> As P/E cycles climb toward rated limits, damaged oxide
                      leaks charge faster and widens <MathFormula tex="V_{\text{th}}" /> tails, steadily pushing up the{' '}
                      <strong>Raw Bit Error Rate (RBER)</strong> until ECC fails.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Arrhenius Retention Decay vs. Temperature
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Heat Accelerates Charge Escape:</strong> Electrons thermally tunnel out of worn traps
                      exponentially faster as temperature rises (roughly 2× faster leakage per +10 °C!).
                    </li>
                    <li>
                      <strong>The Unpowered Cliff:</strong> Under <strong>JEDEC JESD218</strong>, an enterprise SSD at
                      100% rated P/E wear is only guaranteed to hold data unpowered for <strong>3 months at 40 °C</strong>{' '}
                      (dropping to mere weeks at 55 °C!). Powered drives avoid this via background refresh reads.
                    </li>
                  </ul>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Read Disturb (<MathFormula tex="V_{\text{pass}}" /> Stress)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Sibling Pages Drift:</strong> Reading Page 0 forces the controller to bias every
                        other wordline in that vertical string with <MathFormula tex="V_{\text{pass}}" /> (~6–7 V) so
                        sibling cells conduct.
                      </li>
                      <li>
                        <strong>100% Read-Only Wear:</strong> After ~100K–1M reads to a hot block, weak{' '}
                        <MathFormula tex="V_{\text{pass}}" /> pulses nudge unprogrammed sibling cells upward in{' '}
                        <MathFormula tex="V_{\text{th}}" />, forcing the FTL to copy and erase the block even with zero
                        host writes!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      4. Program Disturb &amp; Open-Block Power Loss
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Half-Select Stress:</strong> Programming a wordline at ~18–20 V briefly biases unselected
                        cells sharing the same bitlines/wordlines, slightly perturbing neighbor charges.
                      </li>
                      <li>
                        <strong>Open-Block Power Loss:</strong> In 3D TLC/QLC, multiple logical pages share the same
                        physical wordline cells. Cutting power before an open block closes can corrupt already-written
                        sibling pages unless protected by <strong>PLP (Power-Loss Protection)</strong> supercapacitors!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="The Cold-Storage SSD Myth & Read-Disturb Storms">
                Never use SSDs for multi-year unpowered offline cold archives (that is LTO tape’s domain)! As NAND
                approaches its rated P/E cycle limit, unpowered charge leakage accelerates dramatically in warm server
                closets. Meanwhile, in active hot-read workloads (e.g., an ML feature store hammering one 4 KiB index
                page millions of times), <strong>Read Disturb</strong> forces background FTL block relocations even on a
                100% read-only SSD!
              </Callout>
              <p>
                Notice how all four physical cliffs share the same root cause: NAND stores bits as analog voltages in a
                leaky, wear-damaged insulator. Powered enterprise drives stay reliable by continuously monitoring{' '}
                <strong>RBER</strong> and read-disturb counters, rewriting marginal blocks via background patrol reads
                before <MathFormula tex="V_{\text{th}}" /> states cross ECC boundaries.
              </p>
            </>
          ),
        },
        {
          id: 'check-nand-physics',
          title: 'Retrieval Check: QLC Voltage Margins, Retention & Read Disturb',
          subtitle: 'Diagnose silent bit-error surges on hot-read and unpowered high-wear SSDs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineering team shuts down a warehouse server containing 3-year-old enterprise TLC NVMe drives (at 90% rated P/E wear) and stores the drives unpowered in a warm 45 °C closet for 4 months. Upon powering them back up, they see elevated LDPC uncorrectable read errors on cold sectors. Separately, a live read-only ML cache node experiences unexpected background NAND erases while serving 100% reads on a tiny hot keyset."
              prompt="Which physical mechanisms explain BOTH phenomena?"
              options={[
                {
                  id: 'a',
                  label: 'Unpowered drives lost DRAM L2P tables after 4 months; the read-only node triggered TRIM',
                  detail: 'DRAM holds user data; reads issue TRIM automatically',
                },
                {
                  id: 'b',
                  label: '3D CTF traps freeze at 45 °C causing ZBR inner-track shrinkage; reads trigger ISPP erase pulses',
                  detail: 'Heat freezes electrons in place',
                },
                {
                  id: 'c',
                  label: 'Unpowered drives lost FTL firmware checksums; the read-only node hit DM-SMR cache exhaustion',
                  detail: 'SSDs use shingled magnetic tracks',
                },
                {
                  id: 'd',
                  label: 'High P/E wear + 45 °C heat accelerated Arrhenius electron leakage (retention decay) across narrow TLC V_th windows; the read-only node triggered Read Disturb from repeated V_pass stressing sibling wordlines, forcing FTL block relocation',
                  detail: 'Charge leakage accelerates exponentially with temperature & P/E wear; V_pass on sibling cells triggers disturb relocations',
                },
              ]}
              correctId="d"
              explanation="Both effects stem from NAND charge-trap physics: (1) At 90% wear-out, damaged tunnel oxide leaks electrons exponentially faster at 45 °C (Arrhenius retention decay), drifting TLC V_th states out of their narrow bins over 4 months unpowered. (2) Reading a single page repeatedly applies V_pass (~6–7 V) to all sibling wordlines in that erase block; once read-disturb counters cross a threshold, the FTL must proactively copy and erase the entire block even under 100% read traffic."
            />
          ),
          terms: ['Retention Decay', 'Arrhenius', 'Read Disturb', 'V_pass', 'PLP'],
          notes: (
            <>
              <p>
                Review why option <strong>(d)</strong> is the only physically sound answer:
              </p>
              <ul>
                <li>
                  <strong>Why option (a) is wrong:</strong> DRAM inside an SSD only caches the L2P mapping table (which is
                  periodically checkpointed to NAND), never permanent user data—and reads never issue <code>TRIM</code>.
                </li>
                <li>
                  <strong>Why options (b) and (c) are wrong:</strong> ZBR (Zone Bit Recording) and DM-SMR (Device-Managed
                  Shingled Magnetic Recording) are spinning hard-disk concepts from Chapter 2, not NAND flash physics.
                </li>
                <li>
                  <strong>Takeaway:</strong> Powered enterprise SSDs run periodic{' '}
                  <strong>background data refresh / patrol read</strong> loops to detect drifting{' '}
                  <MathFormula tex="V_{\text{th}}" /> cells and rewrite blocks before errors exceed LDPC correction—another
                  reason SSDs thrive powered-on and degrade when shelved warm.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
