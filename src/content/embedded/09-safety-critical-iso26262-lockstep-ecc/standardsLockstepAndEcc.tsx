import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { LockstepEccAsilFaultLab } from './labs/LockstepEccAsilFaultLab';

function LockstepCoreSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-core lockstep CPU architecture with 2-cycle stagger delay feeding a hardware lockstep comparator and FCCU safe-state unit"
    >
      {/* Inputs */}
      <rect x="20" y="76" width="110" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="75" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Fetch / Bus</text>
      <text x="75" y="124" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Same inputs</text>

      {/* Primary Core */}
      <line x1="130" y1="94" x2="210" y2="58" stroke="var(--accent)" strokeWidth="2" />
      <rect x="210" y="24" width="210" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="315" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Primary Core (Master)</text>
      <text x="315" y="74" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Executes at cycle t</text>

      {/* Delay line -> Shadow Core */}
      <line x1="130" y1="126" x2="160" y2="154" stroke="var(--purple)" strokeWidth="2" />
      <rect x="160" y="132" width="42" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="181" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">+2</text>
      <text x="181" y="165" textAnchor="middle" fontSize="8.5" fill="var(--purple)">clk</text>
      <line x1="202" y1="154" x2="210" y2="154" stroke="var(--purple)" strokeWidth="2" />

      <rect x="210" y="120" width="210" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="315" y="150" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Checker Core (Shadow)</text>
      <text x="315" y="170" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Delayed by 2 cycles (rotated layout)</text>

      {/* Delay on primary output */}
      <line x1="420" y1="58" x2="455" y2="58" stroke="var(--accent)" strokeWidth="2" />
      <rect x="455" y="36" width="42" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="476" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">+2</text>
      <text x="476" y="69" textAnchor="middle" fontSize="8.5" fill="var(--accent)">clk</text>
      <line x1="497" y1="58" x2="545" y2="96" stroke="var(--accent)" strokeWidth="2" />
      <line x1="420" y1="154" x2="545" y2="118" stroke="var(--purple)" strokeWidth="2" />

      {/* Comparator */}
      <rect x="545" y="68" width="130" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="610" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Lockstep</text>
      <text x="610" y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Comparator</text>

      {/* Safe state output */}
      <line x1="675" y1="107" x2="710" y2="107" stroke="var(--danger)" strokeWidth="2" />
      <rect x="710" y="72" width="94" height="70" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="757" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">FCCU /</text>
      <text x="757" y="119" textAnchor="middle" fontSize="10" fill="var(--danger)">Safe State</text>

      <text x="410" y="208" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        2-cycle stagger + rotated silicon orientation prevents a single voltage glitch or cosmic-ray strike from causing identical faults in both cores.
      </text>
    </svg>
  );
}

export const standardsLockstepAndEccTopic: Topic = {
  id: 'standards-lockstep-and-ecc',
  number: '9.1',
  title: 'ISO 26262 (ASIL), DO-178C, Dual-Core Lockstep & ECC Scrubbing',
  summary:
    'Understanding automotive ASIL and avionics DAL safety levels, why cosmic rays force dual-core lockstep CPUs and SECDED ECC memory, how background scrubbing prevents latent multi-bit errors, and testing fault injection live.',
  status: 'ready',
  sections: [
    {
      id: 'emb-09-sec-01',
      number: '9.1.1',
      title: 'Safety Standards, Lockstep CPUs & SECDED ECC Memory',
      depth: 'concept',
      summary:
        'How engineers quantify catastrophic risk and prove hardware catches single-point and latent faults before harm occurs.',
      terms: ['ISO 26262', 'ASIL', 'DO-178C', 'DAL', 'FTTI', 'Lockstep CPU', 'SECDED ECC', 'Scrubbing'],
      slides: [
        {
          id: 'emb-09-s01',
          title: 'Designing Firmware Where a Bug Costs Lives',
          subtitle: 'Moving from "it passed unit tests" to quantified hardware fault coverage',
          tag: 'Motivation & Vocab',
          visual: (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>The Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.5 }}>
                  Even bug-free code runs on imperfect physics: high-energy neutrons flip SRAM bits (Single-Event
                  Upsets, SEUs), silicon ages, and power rails droop. Safety standards like <strong>ISO 26262</strong>{' '}
                  (automotive) and <strong>DO-178C</strong> (aerospace) require proving your system detects random
                  hardware faults and enters a <strong>safe state</strong> before a hazard can injure anyone.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Safety Standards &amp; Metrics</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>ASIL (A–D, ISO 26262):</strong> Automotive Safety Integrity Level. QM = non-safety; ASIL-D = strictest (brakes, steering, airbags).</li>
                    <li><strong>DAL (E–A, DO-178C):</strong> Design Assurance Level for aircraft; DAL-A = catastrophic failure (&lt; 10⁻⁹/flight-hour).</li>
                    <li><strong>FTTI (Fault Tolerant Time Interval):</strong> Max time from fault onset to reaching a safe state (e.g. 20 ms for electric power steering).</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Hardware Protection Terms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>Dual-Core Lockstep:</strong> Two identical CPU cores run the same instructions staggered by 2 cycles; any output mismatch triggers safe reset.</li>
                    <li><strong>SECDED ECC:</strong> Error-Correcting Code that <em>Single-Error Corrects</em> (1 bit) and <em>Double-Error Detects</em> (2 bits).</li>
                    <li><strong>Scrubbing:</strong> Periodic background read-modify-write sweeping RAM so 1-bit errors never pile up into 2-bit errors.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of safety engineering as two halves: <strong>systematic faults</strong> (human software bugs —
                fought with MISRA-C, Ferrocene Rust, formal specs, and MC/DC coverage) and <strong>random hardware
                faults</strong> (cosmic rays, solder fatigue — fought with lockstep CPUs, ECC, and watchdogs).
              </p>
            </div>
          ),
        },
        {
          id: 'emb-09-s02',
          title: 'Inside a Dual-Core Lockstep Safety Microcontroller',
          subtitle: 'Used in Infineon AURIX TriCore, TI Hercules TMS570, and NXP S32Z/K3 automotive chips',
          tag: 'Architecture Map',
          visual: <LockstepCoreSvg />,
          notes: (
            <div>
              <p>
                Notice the clever <strong>2-cycle temporal stagger</strong>: if a short voltage spike hits the die, it
                corrupts the Primary core at instruction <em>N</em> and the Shadow core at instruction <em>N−2</em>.
                When their outputs meet inside the comparator two cycles later, they disagree — catching the common-mode
                fault immediately!
              </p>
              <p>
                Silicon designers also physically rotate the Shadow core 90° or 180° on the die to reduce the chance
                that a single localized radiation strike hits the exact same flip-flop in both cores.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-09-s03',
          title: 'Worked Example: SECDED Overhead & ASIL-D Fault Targets',
          subtitle: 'How many extra check bits does ECC need, and what coverage ratios does ISO 26262 mandate?',
          tag: 'Metrics & Math',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Hamming + Overall Parity (SECDED) Check-Bit Formula</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula tex="2^r \ge d + r + 1 \quad (+1\;\text{overall parity})" display />
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      For a <strong>32-bit</strong> word (<em>d</em>=32): <em>r</em>=6 gives 2⁶=64 ≥ 39, plus 1 parity
                      bit = <strong>7 ECC bits</strong> (39-bit wide SRAM, +21.9% overhead). For <strong>64-bit</strong>:
                      <strong>8 ECC bits</strong> (+12.5%!).
                    </p>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MetricChart
                      title="ISO 26262 Random Hardware Metrics"
                      defaultScale="linear"
                      allowScaleToggle={false}
                      items={[
                        { label: 'ASIL-D SPFM (Single-Point)', sublabel: 'Must catch >= 99%', value: 99, displayValue: '>= 99%', tone: 'danger' },
                        { label: 'ASIL-D LFM (Latent-Fault)', sublabel: 'Must catch >= 90%', value: 90, displayValue: '>= 90%', tone: 'warn' },
                        { label: 'ASIL-C SPFM', sublabel: 'Safety-critical', value: 97, displayValue: '>= 97%', tone: 'purple' },
                        { label: 'ASIL-B SPFM', sublabel: 'Moderate risk', value: 90, displayValue: '>= 90%', tone: 'accent' },
                      ]}
                    />
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Why ECC Alone Needs Scrubbing">
                  Suppose an idle lookup table sits unread in SRAM for 6 months. Cosmic ray #1 flips bit 3 (correctable!).
                  Two months later, ray #2 flips bit 17 in the <em>same</em> 64-bit word. Now it is a double-bit
                  uncorrectable error! Background scrubbing sweeps every word periodically so latent 1-bit flips are
                  healed before a second strike arrives.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how wider memory words make SECDED dramatically cheaper: 7 bits for 32 data bits is 22% area
                overhead, while 8 bits for 64 data bits is only 12.5% — and 16-bit ECC can protect 64-bit words against
                adjacent chip failures (Chipkill).
              </p>
            </div>
          ),
        },
        {
          id: 'emb-09-s04',
          title: 'Interactive Lab: Lockstep, SECDED ECC & ASIL Coverage',
          subtitle: 'Inject 1-bit SEUs, 2-bit MBUs, and ALU mismatches while checking SPFM/LFM targets',
          tag: 'Interactive Lab',
          visual: <LockstepEccAsilFaultLab />,
          notes: (
            <div>
              <p>Try these experiments:</p>
              <ol>
                <li>Inject a <strong>1-Bit SRAM SEU</strong> with ECC on vs. off — compare silent correction to silent data corruption (SDC).</li>
                <li>Inject a <strong>2-Bit SRAM MBU</strong> with ECC on — overall parity stays even while syndrome ≠ 0, signaling an uncorrectable error so the safety monitor enters safe state!</li>
                <li>Uncheck <strong>Dual-Core Lockstep</strong> and observe ASIL-D SPFM plummet well below the 99% mandate.</li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
