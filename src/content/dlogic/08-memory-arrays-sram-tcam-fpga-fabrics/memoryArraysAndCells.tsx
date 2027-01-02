import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
} from '@/primitives';

function MemoryBitcellsSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of 6T SRAM cell, 1T1C DRAM cell, and TCAM dual-cell with XNOR match line"
    >
      {/* 6T SRAM */}
      <rect x="12" y="12" width="232" height="196" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="128" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">6T SRAM Cell</text>
      <text x="128" y="50" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Cross-coupled inverters + 2 access nMOS</text>

      <line x1="48" y1="68" x2="208" y2="68" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="128" y="63" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">Word Line (WL)</text>

      <line x1="44" y1="74" x2="44" y2="178" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="212" y1="74" x2="212" y2="178" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="44" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">BL</text>
      <text x="212" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">BLB</text>

      <rect x="82" y="96" width="92" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="128" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Latch (4T)</text>
      <text x="128" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Q ⇄ ~Q</text>

      <line x1="44" y1="127" x2="82" y2="127" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <line x1="174" y1="127" x2="212" y2="127" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <circle cx="63" cy="127" r="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <circle cx="193" cy="127" r="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="128" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Static (no refresh), ~120–150 F²</text>

      {/* 1T1C DRAM */}
      <rect x="264" y="12" width="232" height="196" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="380" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">1T1C DRAM Cell</text>
      <text x="380" y="50" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">1 access transistor + 1 trench/stack cap</text>

      <line x1="300" y1="68" x2="460" y2="68" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="380" y="63" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">Word Line (WL)</text>

      <line x1="320" y1="74" x2="320" y2="178" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="320" y="192" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">BL</text>

      <line x1="320" y1="122" x2="412" y2="122" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <circle cx="358" cy="122" r="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="358" y="108" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">1T</text>

      {/* Capacitor plates */}
      <line x1="412" y1="122" x2="412" y2="136" stroke="var(--teal)" strokeWidth="2" />
      <line x1="396" y1="136" x2="428" y2="136" stroke="var(--teal)" strokeWidth="3" />
      <line x1="396" y1="146" x2="428" y2="146" stroke="var(--teal)" strokeWidth="3" />
      <line x1="412" y1="146" x2="412" y2="162" stroke="var(--text-muted)" strokeWidth="2" />
      <text x="444" y="146" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">C_s</text>
      <text x="380" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Destructive read, 6–8 F², refresh 64ms</text>

      {/* TCAM */}
      <rect x="516" y="12" width="232" height="196" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="632" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">TCAM Cell (~16T)</text>
      <text x="632" y="50" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">2× SRAM bits (0, 1, X) + XNOR compare</text>

      <line x1="546" y1="68" x2="718" y2="68" stroke="var(--ok)" strokeWidth="2" />
      <text x="632" y="63" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">Match Line (ML, precharged=1)</text>

      <rect x="546" y="88" width="76" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="584" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Data (D)</text>
      <text x="584" y="122" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">6T SRAM</text>

      <rect x="642" y="88" width="76" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="680" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Mask (M)</text>
      <text x="680" y="122" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">6T SRAM</text>

      <rect x="562" y="142" width="140" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="632" y="159" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">4T Compare: SL == (D|X)</text>

      <text x="632" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">1-cycle parallel lookup, high power</text>
    </svg>
  );
}

export const memoryArraysAndCellsTopic: Topic = {
  id: 'memory-arrays-and-cells',
  number: '8.1',
  title: 'Memory Arrays: ROM/PLA/PAL, 6T SRAM, 1T1C DRAM & TCAM',
  summary:
    'Understand programmable AND/OR arrays, SRAM static noise margin, DRAM destructive charge-sharing reads, and single-cycle parallel TCAM matching.',
  status: 'ready',
  sections: [
    {
      id: 'rom-pla-pal-primer',
      number: '8.1.1',
      title: 'Structured Logic Arrays: ROM, PLA & PAL',
      depth: 'concept',
      summary:
        'Before FPGAs, engineers implemented sum-of-products equations in silicon using programmable AND and OR matrices.',
      terms: ['ROM', 'PLA', 'PAL', 'Sum of Products', 'Address Decoder'],
      slides: [
        {
          id: 'arrays-vocab',
          title: 'Memory Is Also Logic: Any Truth Table Lives Inside an Array',
          subtitle: 'Every N-input Boolean function is simply a 2^N-entry lookup table storing 0s and 1s.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'ROM fixes the AND plane (full decoder); PAL fixes the OR plane; PLA makes both programmable.',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--accent)', marginBottom: 4 }}>ROM</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Fixed AND plane</strong> (full <span className="mono">N → 2^N</span> address decoder)<br />
                    <strong>Programmable OR plane</strong> (stored data bits).<br />
                    Great for lookup tables, microcode, boot loaders.
                  </div>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--teal-border)', background: 'var(--teal-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--teal)', marginBottom: 4 }}>PAL</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Programmable AND plane</strong> (product terms)<br />
                    <strong>Fixed OR plane</strong> (hardwired sum groups).<br />
                    Faster &amp; simpler than PLA—ancestor of CPLDs.
                  </div>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--purple)', marginBottom: 4 }}>PLA</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Programmable AND</strong> + <strong>Programmable OR</strong>.<br />
                    Most flexible—shares product terms across outputs, but higher resistance/delay.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.78rem' }}>
                  <strong>Tiny Worked Example:</strong> Storing a 3-input, 2-output adder (Full Adder: <span className="mono">Sum, Cout</span>) in a ROM needs <span className="mono">2³ = 8</span> rows × 2 bits = <strong>16 bits</strong>. With a PLA, you only store the shared minterms actually needed, avoiding exponential growth when <span className="mono">N</span> reaches 16–32 inputs!
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Modern <strong>FPGA LUTs</strong> are tiny SRAM-based ROMs (e.g., 64×1 bit for a LUT-6) replicated millions of times across a chip.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a Sum-of-Products equation like <span className="mono">Y = AB + ~BC</span> as a two-layer grid: an <strong>AND plane</strong> creates product terms (<span className="mono">AB</span>, <span className="mono">~BC</span>) and an <strong>OR plane</strong> adds them together. Which plane you leave programmable decides whether you built a ROM, PAL, or PLA.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sram-dram-tcam-cells',
      number: '8.1.2',
      title: '6T SRAM, 1T1C DRAM & Content-Addressable Memory (CAM/TCAM)',
      depth: 'internals',
      summary:
        'Contrast transistor geometry, read stability, refresh physics, and parallel ternary search across core silicon memory cells.',
      terms: ['6T SRAM', 'Static Noise Margin', '1T1C DRAM', 'Destructive Read', 'CAM', 'TCAM'],
      slides: [
        {
          id: 'bitcells-svg-slide',
          title: 'Inside the Three Workhorse Silicon Memory Bitcells',
          subtitle: 'Every order-of-magnitude jump in density trades off speed, refresh, or static power.',
          tag: 'Transistor Anatomy',
          visual: <MemoryBitcellsSvg />,
          notes: (
            <p>
              Compare how each cell stores a single bit. <strong>6T SRAM</strong> uses two back-to-back inverters (4 transistors) plus two access switches (2 transistors)—fast and self-reinforcing, ideal for CPU L1/L2 caches and register files. <strong>1T1C DRAM</strong> shrinks the cell ~20× by storing electrons on a microscopic vertical trench/stacked capacitor—cheap gigabytes of main memory, at the cost of leakage refresh every ~64 ms (or 32 ms at high temp!). <strong>TCAM</strong> adds a second SRAM bit to mask don&apos;t-cares (<span className="mono">X</span>) plus 4 compare transistors, turning an entire table into a 1-cycle parallel search engine.
            </p>
          ),
        },
        {
          id: 'sram-dram-physics',
          title: 'Read Stability (SNM) vs. Destructive Charge Sharing',
          subtitle: 'Why SRAM reads never flip a cell—and why DRAM reads MUST write the bit back.',
          tag: 'Circuit Internals',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--accent-border)', background: 'var(--bg-elevated)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--accent)', marginBottom: 6 }}>6T SRAM Read &amp; Write Sizing</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.77rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  <li><strong>Read:</strong> Precharge <span className="mono">BL/BLB = V_DD</span>, raise <span className="mono">WL</span>. The side storing <span className="mono">0</span> gently pulls down its bitline; a differential <strong>sense amp</strong> detects ~50–100 mV swing.</li>
                  <li><strong>Read SNM constraint:</strong> Pull-down nMOS must be stronger than access nMOS (<em>Cell Ratio β ≈ 1.5–2</em>) so the <span className="mono">0</span> node doesn&apos;t rise and accidentally flip the latch!</li>
                  <li><strong>Write margin:</strong> Access nMOS must overpower weak pull-up pMOS (<em>Pull-up Ratio γ</em>) to overwrite the cell.</li>
                </ul>
              </div>
              <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--teal-border)', background: 'var(--bg-elevated)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--teal)', marginBottom: 6 }}>1T1C DRAM Charge Sharing</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.77rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  <li><strong>Precharge:</strong> Bitline sits at <span className="mono">V_DD / 2</span>.</li>
                  <li><strong>Open row (WL=1):</strong> Tiny cell cap <span className="mono">C_s ≈ 25 fF</span> shares charge with huge bitline cap <span className="mono">C_BL ≈ 250 fF</span>, nudging <span className="mono">BL</span> by only ~<span className="mono">±50 mV</span>!</li>
                  <li><strong>Destructive read:</strong> Sensing drains the capacitor, so the sense amplifier <em>must</em> drive full rail back into the cell (precharge/restore).</li>
                  <li><strong>Refresh:</strong> Leakage drains charge continuously—every row refreshes every 32–64 ms.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <p>
              Read and write requirements directly fight each other in 6T SRAM: making the access transistor stronger speeds up writes but shrinks Read Static Noise Margin (SNM). Below 5 nm FinFET/GAA nodes, SRAM scaling has slowed sharply—which is why modern GPUs and Apple/AMD SoCs spend massive die area on SRAM macros and invest in dual-rail assist circuitry (negative bitline / wordline underdrive).
            </p>
          ),
        },
        {
          id: 'memory-metrics-chart',
          title: 'Comparing Silicon Area, Latency & Lookup Power',
          tag: 'PPA Comparison',
          visual: (
            <MetricChart
              title="Relative Cell Area in F² (Minimum Feature Size Squared, Log Scale)"
              defaultScale="log"
              items={[
                { label: '1T1C DRAM', sublabel: 'Off-chip DDR5 / HBM3E', value: 6, displayValue: '6–8 F² · ~15 ns row · refresh', tone: 'teal' },
                { label: '6T SRAM (HD)', sublabel: 'L1/L2/L3 cache, BRAM', value: 130, displayValue: '120–150 F² · <1 ns · static', tone: 'accent' },
                { label: 'Binary CAM (~10T)', sublabel: 'Exact match TLB / cache tags', value: 220, displayValue: '~200–250 F² · 1 cyc match', tone: 'purple' },
                { label: 'TCAM (~16T)', sublabel: 'Routers, ACLs, LPM (0/1/X)', value: 360, displayValue: '~320–400 F² · 1 cyc · 10× power', tone: 'warn' },
              ]}
              footnote="Every search cycle in a TCAM drives thousands of long match lines and search lines simultaneously, making TCAM a major thermal hotspot in 51.2 Tbps datacenter switches."
            />
          ),
          notes: (
            <p>
              When you see &ldquo;L1 cache is only 32–64 KB while main DRAM is 64 GB,&rdquo; that 1,000,000× ratio comes directly from the 20× cell area penalty of 6T SRAM plus huge multi-port peripheral sense amps, decoders, and tight timing wires.
            </p>
          ),
        },
        {
          id: 'ch08-mem-check',
          title: 'Retrieval Check: Why TCAM Beats Hash Tables for Routers',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="High-speed IP routers use Longest-Prefix Matching (LPM) across wildcarded subnets like 10.0.0.0/8 and 10.42.0.0/16. Why is TCAM uniquely suited for 1-cycle packet classification?"
              options={[
                { id: 'a', label: 'TCAM uses 1T1C capacitors so it is denser and cheaper than DRAM' },
                { id: 'b', label: 'TCAM eliminates the need for a priority encoder on overlapping prefixes' },
                { id: 'c', label: 'TCAM stores don\'t-care (X) mask bits and compares the search key against every rule simultaneously in hardware' },
                { id: 'd', label: 'TCAM consumes 10× less dynamic power than 6T SRAM' },
              ]}
              correctId="c"
              explanation="Ternary CAM (0, 1, X) naturally encodes CIDR subnet masks via don't-care bits and tests every row in parallel in a single cycle. A hardware priority encoder still selects the most specific (highest-priority) match, and TCAM consumes significantly MORE power and area than SRAM."
            />
          ),
          notes: (
            <p>
              Notice how option (c) is a classic misconception: multiple overlapping CIDR rules (e.g., <span className="mono">/8</span> and <span className="mono">/24</span>) fire their match lines simultaneously, so a <strong>priority encoder</strong> (longest prefix placed at lowest row index) is mandatory to pick the winning route!
            </p>
          ),
        },
      ],
    },
  ],
};
