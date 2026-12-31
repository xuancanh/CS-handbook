import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function NandCellAnd3dSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="2D Floating-Gate vs 3D Charge-Trap Flash (CTF) cylindrical vertical NAND channel and SLC/TLC/QLC voltage threshold distributions"
    >
      {/* Left: 3D CTF Transistor */}
      <rect x="14" y="14" width="356" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="192" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        3D Charge-Trap Flash (CTF) Vertical String
      </text>

      {/* Vertical Channel */}
      <rect x="172" y="54" width="40" height="136" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="192" y="126" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ok)" transform="rotate(-90 192 126)">
        Polysilicon Channel
      </text>

      {/* Tunnel Oxide & Nitride Charge Trap layers */}
      <rect x="158" y="54" width="14" height="136" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />
      <rect x="212" y="54" width="14" height="136" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" />

      {/* Horizontal Control Gate Wordlines (WL0..WL3) */}
      {[0, 1, 2, 3].map((wl) => {
        const y = 64 + wl * 31;
        return (
          <g key={wl}>
            <rect x="34" y={y} width="120" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
            <rect x="230" y={y} width="120" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="94" y={y + 13} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              WL{wl} (Control Gate)
            </text>
            <text x="290" y={y + 13} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Layer {wl + 1} / 232+
            </text>
          </g>
        );
      })}
      <text x="192" y="203" textAnchor="middle" fontSize="7.8" fill="var(--purple)">
        Si₃N₄ Charge Trap holds e⁻ (insulated — no cell-to-cell leakage!)
      </text>

      {/* Right: SLC vs TLC vs QLC V_th distributions */}
      <rect x="386" y="14" width="400" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="586" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        2ᵇ Voltage Threshold (V_th) States: Margin Shrinks Exponentially
      </text>

      {/* SLC (2 states) */}
      <text x="402" y="62" fontSize="8" fontWeight="700" fill="var(--ok)">SLC (1b = 2 states):</text>
      <path d="M 522 70 Q 535 44, 548 70" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <path d="M 712 70 Q 725 44, 738 70" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="515" y1="70" x2="755" y2="70" stroke="var(--text-muted)" strokeWidth="1" />
      <text x="630" y="62" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Huge V_th noise margin (~100K P/E)
      </text>

      {/* TLC (8 states) */}
      <text x="402" y="114" fontSize="8" fontWeight="700" fill="var(--accent)">TLC (3b = 8 states):</text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const cx = 526 + i * 31;
        return (
          <path
            key={i}
            d={`M ${cx - 9} 122 Q ${cx} 96, ${cx + 9} 122`}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
        );
      })}
      <line x1="515" y1="122" x2="755" y2="122" stroke="var(--text-muted)" strokeWidth="1" />

      {/* QLC (16 states) */}
      <text x="402" y="166" fontSize="8" fontWeight="700" fill="var(--danger)">QLC (4b = 16 states):</text>
      {Array.from({ length: 16 }, (_, i) => {
        const cx = 522 + i * 15;
        return (
          <path
            key={i}
            d={`M ${cx - 5.5} 174 Q ${cx} 148, ${cx + 5.5} 174`}
            fill="var(--danger-soft)"
            stroke="var(--danger)"
            strokeWidth="1.2"
          />
        );
      })}
      <line x1="515" y1="174" x2="755" y2="174" stroke="var(--text-muted)" strokeWidth="1" />
      <text x="586" y="198" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        Tiny V_th windows overlap easily under wear, temperature, &amp; read disturb → needs LDPC!
      </text>
    </svg>
  );
}

export const nandPhysics3dTopic: Topic = {
  id: 'nand-physics-3d-ctf',
  number: '3.1',
  title: 'NAND Transistor Physics, 3D CTF & Asymmetric Granularity',
  summary:
    'Understand Fowler–Nordheim tunneling in floating-gate vs. 3D Charge-Trap cells, why SLC→QLC→PLC shrinks V_th margins exponentially, and how page vs. block granularity creates wear-out and disturb traps.',
  status: 'ready',
  sections: [
    {
      id: 'floating-gate-3d-ctf',
      number: '3.1.1',
      title: 'Floating-Gate, 3D Charge-Trap Flash (CTF) & 2ᵇ Voltage Levels',
      depth: 'concept',
      summary:
        'See how electrons trapped inside an insulated nitride layer shift transistor threshold voltage V_th across 2, 4, 8, 16, or 32 discrete states.',
      terms: ['Floating Gate', '3D Charge-Trap Flash', 'Fowler–Nordheim Tunneling', 'SLC', 'MLC', 'TLC', 'QLC', 'PLC'],
      slides: [
        {
          id: 'nand-ctf-and-levels',
          title: 'From 2D Floating-Gate to 3D Charge-Trap & Multi-Bit Cells',
          subtitle: '2D planar NAND hit a ~15 nm electron-crosstalk wall; stacking 200+ vertical 3D CTF layers restored scaling.',
          tag: 'Semiconductor Physics',
          fragments: 2,
          takeaway:
            'A NAND cell encodes b bits by trapping discrete electron counts in a Si₃N₄ charge trap to shift threshold voltage V_th across 2ᵇ states; moving from SLC (2) → TLC (8) → QLC (16) → PLC (32) slashes voltage noise margin and endurance exponentially.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NandCellAnd3dSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Typical Rated Endurance (Program / Erase Cycles)"
                    defaultScale="log"
                    items={[
                      { label: 'SLC (1 bit/cell)', sublabel: '2 V_th states; fastest write', value: 100000, displayValue: '50K–100K P/E', tone: 'ok' },
                      { label: 'eMLC (2 bits/cell)', sublabel: '4 V_th states; legacy enterprise', value: 30000, displayValue: '10K–30K P/E', tone: 'teal' },
                      { label: 'TLC (3 bits/cell)', sublabel: '8 V_th states; mainstream NVMe', value: 3000, displayValue: '1.5K–5K P/E', tone: 'accent' },
                      { label: 'QLC (4 bits/cell)', sublabel: '16 V_th states; read-heavy cold', value: 1000, displayValue: '500–1.5K P/E', tone: 'warn' },
                      { label: 'PLC (5 bits/cell)', sublabel: '32 V_th states; extreme density', value: 300, displayValue: '~200–500 P/E', tone: 'danger' },
                    ]}
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why 2D Planar Died &amp; 3D CTF Won</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>2D Floating-Gate Trap:</strong> Below ~15 nm, each conductive polysilicon gate held only
                        dozens of electrons—parasitic capacitive coupling between neighbors corrupted V_th!
                      </li>
                      <li>
                        <strong>3D Charge-Trap Flash (CTF):</strong> Drills microscopic vertical holes through{' '}
                        <strong>128–232+ alternating oxide/wordline layers</strong>, lining each hole with insulating
                        silicon nitride (Si₃N₄). Electrons stay trapped locally in insulator traps, letting manufacturers
                        relax cell pitch while scaling density vertically!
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
                How does reading a NAND cell actually work? The controller applies a series of reference voltages{' '}
                <MathFormula tex="V_{\text{ref}}" /> to the target wordline while applying a high pass voltage{' '}
                <MathFormula tex="V_{\text{pass}}" /> (~6–7 V) to every <em>other</em> wordline in the vertical string
                so all sibling cells conduct regardless of their stored data. If the target cell’s trapped electrons push
                its <MathFormula tex="V_{\text{th}} > V_{\text{ref}}" />, the string blocks current (reads{' '}
                <code>0</code>); otherwise it conducts (reads <code>1</code>).
              </p>
              <p>
                That is why QLC (16 levels) is much slower to read and write than SLC (2 levels): programming QLC uses
                iterative <strong>Incremental Step-Pulse Programming (ISPP)</strong>—injecting tiny charge pulses via{' '}
                <strong>Fowler–Nordheim tunneling</strong> (~18–20 V) and verifying after each step so it doesn’t
                overshoot a razor-thin <MathFormula tex="V_{\text{th}}" /> bin!
              </p>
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
        'Master the asymmetry between 4–16 KiB page reads/writes and MiB-scale erase blocks, plus Arrhenius retention decay and Read/Program Disturb.',
      terms: ['Page Program', 'Erase Block', 'Erase-Before-Write', 'Retention Decay', 'Read Disturb', 'Program Disturb'],
      slides: [
        {
          id: 'nand-asymmetry-and-disturb',
          title: 'Asymmetric Granularity & Physical NAND Failure Cliffs',
          subtitle: 'You read and program 4–16 KiB pages, but you can only erase 4–32 MiB blocks—forcing out-of-place updates.',
          tag: 'Media Constraints',
          fragments: 2,
          takeaway:
            'Programming can only flip 1 → 0 inside a 4–16 KiB page; resetting 0 → 1 requires erasing an entire 4–32 MiB block (~3 ms), degrading tunnel oxide and causing retention decay and read-disturb traps.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The 3-Tier NAND Timing &amp; Size Asymmetry</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Page Read (4–16 KiB):</strong> <span className="mono">~20–80 μs</span> (TLC/QLC multi-level
                      sensing takes longer than SLC).
                    </li>
                    <li>
                      <strong>Page Program (4–16 KiB):</strong> <span className="mono">~200–900 μs</span> (ISPP pulses;
                      strictly sequential page order within an open block; flips <code>1 → 0</code> only).
                    </li>
                    <li>
                      <strong>Block Erase (256–1024+ pages = 4–32 MiB!):</strong> <span className="mono">~2–5 ms</span>{' '}
                      (bulk-erases the whole block back to all <code>1</code>s via reverse ~20 V substrate pulse).
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Wear-Out, Temperature Retention &amp; Disturb</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>P/E Tunnel-Oxide Wear:</strong> Every ~20 V erase pulse damages the tunnel oxide, trapping
                      stray charges and accelerating electron leakage.
                    </li>
                    <li>
                      <strong>Arrhenius Retention Cliff:</strong> Trapped electrons leak faster at high heat! An unpowered
                      worn-out SSD stored at <strong>55 °C</strong> can lose data in weeks vs. years at 25 °C (JEDEC
                      JESD218 enterprise spec requires 3 months unpowered retention at 40 °C at end-of-life!).
                    </li>
                    <li>
                      <strong>Read &amp; Program Disturb:</strong> Reading page A biases sibling wordlines in the same
                      block with <MathFormula tex="V_{\text{pass}}" />; after ~100K–1M reads, weak cells drift upward,
                      forcing the FTL to copy-relocate the entire block!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="The Cold-Storage SSD Myth & Read-Disturb Storms">
                Never use SSDs for multi-year unpowered offline cold archives (that’s LTO tape’s domain)! As NAND
                approaches its rated P/E cycle limit, unpowered charge leakage accelerates dramatically in warm racks.
                Meanwhile, in active hot-read workloads (e.g., an ML feature store hammering one 4 KiB index page millions
                of times), <strong>Read Disturb</strong> forces background FTL block-relocations even on a 100% read-only
                SSD!
              </Callout>
              <p>
                Also beware <strong>Open-Block Power Loss</strong>: in 3D TLC/QLC NAND, wordlines are often programmed
                together across shared upper/lower/extra pages. Losing power before an erase block closes can corrupt
                previously written sibling pages in the same wordline group unless the drive has{' '}
                <strong>PLP (Power-Loss Protection) supercapacitors</strong>!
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
            <p>
              Powered enterprise SSDs run periodic <strong>background data refresh / patrol read</strong> loops to
              detect drifting <MathFormula tex="V_{\text{th}}" /> cells and rewrite blocks before errors exceed LDPC
              correction—another reason SSDs thrive powered-on and degrade when shelved warm!
            </p>
          ),
        },
      ],
    },
  ],
};
