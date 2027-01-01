import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { ShannonModulationLab } from './labs/ShannonModulationLab';

function PhysicalChannelPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Layer 1 Physical Layer pipeline turning discrete bits into physical signals across a noisy channel and recovering bits at the receiver"
    >
      {/* Transmitter Bits */}
      <rect x="10" y="34" width="124" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="72" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Outgoing Bits
      </text>
      <text x="72" y="76" textAnchor="middle" fontSize="9.8" className="mono" fill="var(--accent)">
        1 0 1 1 0 0 1 0
      </text>
      <text x="72" y="96" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Discrete binary stream
      </text>
      <text x="72" y="111" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        (from network card)
      </text>

      {/* Arrow */}
      <line x1="134" y1="82" x2="156" y2="82" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="159,82 151,77 151,87" fill="var(--accent)" />

      {/* TX PHY */}
      <rect x="160" y="24" width="154" height="116" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="237" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Sender PHY Chip
      </text>
      <text x="237" y="64" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1. Add timing edges
      </text>
      <text x="237" y="81" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2. Map bits to signal
      </text>
      <text x="237" y="98" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        3. Drive wire / fiber / air
      </text>
      <path
        d="M 184 126 L 200 126 L 200 112 L 220 112 L 220 126 L 238 126 L 238 112 L 258 112 L 258 126 L 288 126"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
      />

      {/* Arrow */}
      <line x1="314" y1="82" x2="336" y2="82" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="339,82 331,77 331,87" fill="var(--border-strong)" />

      {/* Physical Channel */}
      <rect x="340" y="24" width="132" height="116" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="406" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Noisy Channel
      </text>
      <text x="406" y="63" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Attenuation (loss)
      </text>
      <text x="406" y="79" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Random Thermal Noise
      </text>
      <text x="406" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Crosstalk &amp; Dispersion
      </text>
      <path
        d="M 356 120 Q 371 106 386 122 T 416 116 T 454 124"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
      />

      {/* Arrow */}
      <line x1="472" y1="82" x2="494" y2="82" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="497,82 489,77 489,87" fill="var(--ok)" />

      {/* RX PHY */}
      <rect x="498" y="24" width="160" height="116" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="578" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Receiver PHY Chip
      </text>
      <text x="578" y="64" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1. Recover timing clock
      </text>
      <text x="578" y="81" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2. Sample signal levels
      </text>
      <text x="578" y="98" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        3. Repair bit flips
      </text>
      <text x="578" y="122" textAnchor="middle" fontSize="8.3" fontWeight="700" className="mono" fill="var(--ok)">
        Width B &amp; noise → Max C bps
      </text>

      {/* Arrow */}
      <line x1="658" y1="82" x2="680" y2="82" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="683,82 675,77 675,87" fill="var(--ok)" />

      {/* Output Bits */}
      <rect x="684" y="34" width="106" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="737" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Recovered Bits
      </text>
      <text x="737" y="76" textAnchor="middle" fontSize="9.5" className="mono" fill="var(--ok)">
        10110010
      </text>
      <text x="737" y="96" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Clean recovered
      </text>
      <text x="737" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        bit stream
      </text>

      {/* Bottom caption */}
      <rect x="30" y="152" width="740" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="400" y="168" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text-secondary)">
        Layer 1 moves raw symbols across analog physics — Layer 2 (Section 2.1) assumes Layer 1 already hands it discrete bits.
      </text>
    </svg>
  );
}

function LineCodingComparisonSvg() {
  // Bits: 1 0 1 0 0 0 0 0 (8 bits, 5 trailing zeros)
  const bits = [1, 0, 1, 0, 0, 0, 0, 0];
  const x0 = 164;
  const bitW = 46;

  // Helper for NRZ
  const nrzPts = bits
    .map((b, i) => {
      const y = b === 1 ? 38 : 62;
      return `${i === 0 ? 'M' : 'L'} ${x0 + i * bitW} ${y} L ${x0 + (i + 1) * bitW} ${y}`;
    })
    .join(' ');

  // Helper for Manchester (0 = High->Low, 1 = Low->High)
  const manPts = bits
    .map((b, i) => {
      const yA = b === 0 ? 84 : 108;
      const yB = b === 0 ? 108 : 84;
      const xs = x0 + i * bitW;
      const xm = xs + bitW / 2;
      const xe = xs + bitW;
      return `${i === 0 ? 'M' : 'L'} ${xs} ${yA} L ${xm} ${yA} L ${xm} ${yB} L ${xe} ${yB}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Waveform comparison of NRZ, Manchester, 4B/5B, and 64B/66B line coding for bits 10100000"
    >
      {/* Bit Header */}
      <text x="84" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        Input Bit Stream
      </text>
      {bits.map((b, i) => (
        <g key={i}>
          <line x1={x0 + i * bitW} y1="24" x2={x0 + i * bitW} y2="122" stroke="var(--border)" strokeDasharray="2 3" />
          <text
            x={x0 + (i + 0.5) * bitW}
            y="18"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            className="mono"
            fill={i >= 3 ? 'var(--danger)' : 'var(--text)'}
          >
            {b}
          </text>
        </g>
      ))}
      <text x="655" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        Efficiency &amp; Clocking
      </text>

      {/* Row 1: NRZ */}
      <rect x="10" y="28" width="144" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="82" y="45" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        NRZ (Raw)
      </text>
      <text x="82" y="59" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1 = +V, 0 = −V
      </text>
      <rect x={x0 + 3 * bitW} y="30" width={5 * bitW} height="36" rx="4" fill="var(--danger-soft)" />
      <text x={x0 + 5.5 * bitW} y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Flat DC: PLL Drifts!
      </text>
      <path d={nrzPts} fill="none" stroke="var(--danger)" strokeWidth="2.4" />
      <rect x="546" y="28" width="222" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="657" y="45" textAnchor="middle" fontSize="9.8" fontWeight="700" className="mono" fill="var(--danger)">
        100% eff · NO clock recovery
      </text>
      <text x="657" y="59" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Baseline wander on 00000 runs
      </text>

      {/* Row 2: Manchester */}
      <rect x="10" y="76" width="144" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="82" y="93" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Manchester
      </text>
      <text x="82" y="107" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        10BASE-T (10 Mbps)
      </text>
      <path d={manPts} fill="none" stroke="var(--warn)" strokeWidth="2.4" />
      {bits.map((_, i) => (
        <circle key={i} cx={x0 + (i + 0.5) * bitW} cy="96" r="2.7" fill="var(--ok)" />
      ))}
      <rect x="546" y="76" width="222" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="657" y="93" textAnchor="middle" fontSize="9.8" fontWeight="700" className="mono" fill="var(--warn)">
        50% eff · Edge every bit
      </text>
      <text x="657" y="107" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        2× signal rate (too slow for 10G!)
      </text>

      {/* Row 3: 4B/5B */}
      <rect x="10" y="124" width="144" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="82" y="141" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        4B/5B Block Code
      </text>
      <text x="82" y="155" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        100BASE-TX (100M)
      </text>
      <rect x={x0} y="126" width={368} height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x={x0 + 92} y="141" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--text)">
        1010 → <tspan fill="var(--purple)" fontWeight="700">10110</tspan> (5b)
      </text>
      <text x={x0 + 276} y="141" textAnchor="middle" fontSize="9.3" className="mono" fill="var(--text)">
        0000 → <tspan fill="var(--purple)" fontWeight="700">11110</tspan> (5b)
      </text>
      <text x={x0 + 184} y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Lookup table guarantees ≤ 3 consecutive 0s (≥ 2 ones per 5-bit codeword)
      </text>
      <rect x="546" y="124" width="222" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="657" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" className="mono" fill="var(--purple)">
        80% eff (4 / 5 bits)
      </text>
      <text x="657" y="155" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Same 80% as Gigabit 8B/10B
      </text>

      {/* Row 4: 64B/66B */}
      <rect x="10" y="172" width="144" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="82" y="189" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        64B/66B
      </text>
      <text x="82" y="203" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        10GbE / 25G / 100GbE
      </text>
      <rect x={x0} y="174" width="54" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x={x0 + 27} y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" className="mono" fill="var(--accent)">
        01 / 10
      </text>
      <text x={x0 + 27} y="203" textAnchor="middle" fontSize="7.8" fill="var(--accent)">
        2b Sync
      </text>
      <rect x={x0 + 58} y="174" width="310" height="36" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x={x0 + 213} y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" className="mono" fill="var(--ok)">
        64 Scrambled Data Bits (XOR x⁵⁸ + x³⁹ + 1)
      </text>
      <text x={x0 + 213} y="203" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Sync header forces edge every 66 bits; scrambler randomizes 0000 runs
      </text>
      <rect x="546" y="172" width="222" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="657" y="189" textAnchor="middle" fontSize="9.8" fontWeight="700" className="mono" fill="var(--ok)">
        96.97% eff (64 / 66)
      </text>
      <text x="657" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Only 3.03% wire overhead!
      </text>
    </svg>
  );
}

function Pam4EqualizationSvg() {
  return (
    <svg
      viewBox="0 0 780 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="NRZ wide single eye versus PAM4 3 stacked eyes (-9.54 dB height) and TX FFE plus RX CTLE/DFE equalization reopening a closed 106 Gbaud eye"
    >
      <rect x="8" y="6" width="764" height="164" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Panel 1: NRZ */}
      <rect x="18" y="16" width="176" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="106" y="33" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        NRZ (2 Levels · 1 b/sym)
      </text>
      <line x1="34" y1="54" x2="178" y2="54" stroke="var(--border)" strokeDasharray="2 2" />
      <line x1="34" y1="118" x2="178" y2="118" stroke="var(--border)" strokeDasharray="2 2" />
      <text x="30" y="57" textAnchor="end" fontSize="7.5" className="mono" fill="var(--text-muted)">1</text>
      <text x="30" y="121" textAnchor="end" fontSize="7.5" className="mono" fill="var(--text-muted)">0</text>
      <ellipse cx="106" cy="86" rx="40" ry="28" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="106" y="89" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        1 Wide Eye
      </text>
      <text x="106" y="145" textAnchor="middle" fontSize="7.8" className="mono" fill="var(--text-muted)">
        100% swing · BER ~10⁻¹²
      </text>

      {/* Panel 2: PAM4 */}
      <rect x="206" y="16" width="246" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="329" y="33" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--accent)">
        PAM4 (4 Levels · Gray-Coded 2 b/sym)
      </text>
      {[
        { y: 50, code: '10 (+3V)' },
        { y: 74, code: '11 (+1V)' },
        { y: 98, code: '01 (−1V)' },
        { y: 122, code: '00 (−3V)' },
      ].map((lv) => (
        <g key={lv.code}>
          <line x1="220" y1={lv.y} x2="358" y2={lv.y} stroke="var(--border)" strokeDasharray="2 2" />
          <text x="364" y={lv.y + 3} fontSize="8.2" fontWeight="700" className="mono" fill="var(--text)">
            {lv.code}
          </text>
        </g>
      ))}
      {[62, 86, 110].map((cy) => (
        <ellipse
          key={cy}
          cx="289"
          cy={cy}
          rx="36"
          ry="8.5"
          fill="var(--danger-soft)"
          stroke="var(--danger)"
          strokeWidth="1.6"
        />
      ))}
      <text x="329" y="145" textAnchor="middle" fontSize="7.8" fontWeight="700" className="mono" fill="var(--danger)">
        1/3 height (−9.54 dB) · raw BER ~10⁻⁴
      </text>

      {/* Panel 3: Equalization Chain */}
      <rect x="462" y="16" width="300" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="612" y="33" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--warn)">
        106 GBaud Equalization Chain (Reopens Closed Eye)
      </text>
      <rect x="472" y="48" width="76" height="40" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="510" y="65" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--accent)">TX FFE</text>
      <text x="510" y="79" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">Pre-emphasis</text>

      <line x1="548" y1="68" x2="570" y2="68" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="570" y="48" width="80" height="40" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="610" y="65" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--danger)">Lossy Trace</text>
      <text x="610" y="79" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">−20 dB+ @53 GHz</text>

      <line x1="650" y1="68" x2="672" y2="68" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="672" y="48" width="80" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="712" y="65" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--ok)">RX CTLE+DFE</text>
      <text x="712" y="79" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">Open 3-Eye + FEC</text>

      <rect x="472" y="100" width="280" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="116" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Skin loss smears pulses: ISI (Inter-Symbol Interference).
      </text>
      <text x="612" y="131" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        TX FFE boosts edges · CTLE lifts HF · DFE cancels echoes
      </text>
    </svg>
  );
}

function QamOfdmMimoSvg() {
  return (
    <svg
      viewBox="0 0 780 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="RF Passband 16-QAM I/Q constellation (B times log2 M), OFDM orthogonal subcarriers with Cyclic Prefix against multipath echoes, and spatial MIMO streams"
    >
      <rect x="8" y="6" width="764" height="164" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Panel 1: 16-QAM I/Q Plane */}
      <rect x="18" y="16" width="212" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="124" y="33" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--purple)">
        1. Passband QAM (I/Q Orthogonal)
      </text>
      <line x1="56" y1="88" x2="192" y2="88" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="124" y1="42" x2="124" y2="128" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="195" y="91" fontSize="7.8" className="mono" fill="var(--text-muted)">I</text>
      <text x="129" y="48" fontSize="7.8" className="mono" fill="var(--text-muted)">Q</text>
      {[-36, -12, 12, 36].map((dx) =>
        [-27, -9, 9, 27].map((dy) => (
          <circle key={`${dx}-${dy}`} cx={124 + dx} cy={88 + dy} r="3.4" fill="var(--purple)" />
        ))
      )}
      <text x="124" y="143" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B baud (complex I+Q) × log₂(M) bits/sym
      </text>

      {/* Panel 2: OFDM + Cyclic Prefix */}
      <rect x="242" y="16" width="280" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="382" y="33" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--teal)">
        2. OFDM Subcarriers + Cyclic Prefix (CP)
      </text>
      <line x1="258" y1="114" x2="506" y2="114" stroke="var(--border-strong)" strokeWidth="1.2" />
      {[276, 304, 332, 360, 388, 416, 444, 472].map((cx, idx) => (
        <path
          key={cx}
          d={`M ${cx - 14} 114 Q ${cx} ${idx === 5 ? 86 : 52} ${cx + 14} 114`}
          fill="none"
          stroke={idx === 5 ? 'var(--warn)' : 'var(--teal)'}
          strokeWidth="1.9"
        />
      ))}
      <rect x="258" y="122" width="54" height="16" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="285" y="133" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        CP Guard
      </text>
      <rect x="314" y="122" width="192" height="16" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="410" y="133" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--teal)">
        Slow Symbol (absorbs multipath echoes)
      </text>
      <text x="382" y="151" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Each tone is narrow; orthogonal spacing prevents crosstalk
      </text>

      {/* Panel 3: MIMO Spatial Multiplier */}
      <rect x="534" y="16" width="226" height="144" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="647" y="33" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">
        3. Spatial MIMO (N_ss Streams)
      </text>
      {[56, 86, 116].map((y, idx) => (
        <g key={`mimo-${y}`}>
          <circle cx="566" cy={y} r="7" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="566" y={y + 3} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent)">{`T${idx + 1}`}</text>
          <line x1="573" y1={y} x2="718" y2={y} stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="573" y1={y} x2="718" y2={idx === 0 ? 86 : idx === 1 ? 116 : 56} stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="726" cy={y} r="7" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="726" y={y + 3} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ok)">{`R${idx + 1}`}</text>
        </g>
      ))}
      <text x="647" y="145" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Rate scales × min(N_tx, N_rx) streams!
      </text>
    </svg>
  );
}

function TransmissionMediaSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Physical mechanics of Twisted-Pair Copper, Single-Mode and Multi-Mode Optical Fiber with DWDM, and Radio Propagation"
    >
      {/* 1. Twisted Pair Copper */}
      <rect x="10" y="10" width="242" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="131" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        1. Copper (Cat6A / Twinax Cable)
      </text>
      {/* Twisted helix */}
      <path
        d="M 28 74 Q 50 48 72 74 T 116 74 T 160 74 T 204 74 T 234 74"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.4"
      />
      <path
        d="M 28 74 Q 50 100 72 74 T 116 74 T 160 74 T 204 74 T 234 74"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      <text x="131" y="114" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text)">
        Differential Pair (+V / −V)
      </text>
      <text x="131" y="131" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Twisting cancels electromagnetic crosstalk
      </text>
      <text x="131" y="147" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Skin effect + loss limit reach:
      </text>
      <rect x="26" y="156" width="210" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="131" y="171" textAnchor="middle" fontSize="8.4" fontWeight="700" className="mono" fill="var(--warn)">
        Cat6A 10G ≤ 100 m · 100G DAC ≤ 2–3 m
      </text>

      {/* 2. Optical Fiber + DWDM */}
      <rect x="266" y="10" width="256" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="394" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Optical Fiber (MMF / SMF + DWDM)
      </text>
      {/* Cladding + Core */}
      <rect x="282" y="44" width="224" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="282" y="56" width="224" height="28" fill="var(--accent-soft)" />
      {/* Total Internal Reflection bounces */}
      <polyline
        points="286,70 318,57 354,83 390,57 426,83 462,57 500,70"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <line x1="286" y1="70" x2="500" y2="70" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
      <line x1="286" y1="65" x2="500" y2="65" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="394" y="114" textAnchor="middle" fontSize="8.7" fontWeight="650" fill="var(--text)">
        Total Internal Reflection (n₁ 1.48 &gt; n₂ 1.46)
      </text>
      <text x="394" y="130" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        MMF (50 µm): modal dispersion → ~100 m
      </text>
      <text x="394" y="145" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        SMF (9 µm): 1 mode → 100+ km (optical amp)
      </text>
      <rect x="280" y="156" width="228" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="394" y="171" textAnchor="middle" fontSize="8.3" fontWeight="700" className="mono" fill="var(--ok)">
        DWDM: 100+ λ colors/fiber → 40+ Tbps!
      </text>

      {/* 3. Radio / RF */}
      <rect x="536" y="10" width="234" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="653" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        3. Wireless Radio (Wi-Fi, 5G, Satellite)
      </text>
      {/* TX Tower & RX + Wall Bounce */}
      <circle cx="566" cy="74" r="6" fill="var(--purple)" />
      <circle cx="740" cy="74" r="6" fill="var(--ok)" />
      <line x1="572" y1="74" x2="734" y2="74" stroke="var(--purple)" strokeWidth="2" />
      <rect x="634" y="42" width="38" height="10" rx="2" fill="var(--border-strong)" />
      <polyline points="570,71 653,52 736,71" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="653" y="114" textAnchor="middle" fontSize="8.7" fontWeight="650" fill="var(--text)">
        Direct + Reflected Multipath Echoes
      </text>
      <text x="653" y="130" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Path loss ∝ 1/d² · Shared broadcast spectrum
      </text>
      <text x="653" y="145" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        2.4 GHz (far) vs 6 / 28 GHz (mm-wave)
      </text>
      <rect x="550" y="156" width="206" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="653" y="171" textAnchor="middle" fontSize="8.1" fontWeight="700" className="mono" fill="var(--purple)">
        Echoes → OFDM + multi-antenna
      </text>
    </svg>
  );
}

function Layer1FecPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Layer 1 Forward Error Correction pipeline inside the PHY sublayer repairing PAM4 symbol errors before Layer 2 CRC-32 sees the frame"
    >
      {/* L2 Frame */}
      <rect x="12" y="34" width="112" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="68" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        L2 Frame
      </text>
      <text x="68" y="75" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text-muted)">
        Header + Payload
      </text>
      <text x="68" y="92" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--accent)">
        + CRC-32 (detect)
      </text>
      <text x="68" y="112" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        514 data symbols
      </text>

      <line x1="124" y1="80" x2="148" y2="80" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="151,80 143,75 143,85" fill="var(--accent)" />

      {/* RS-FEC Encoder */}
      <rect x="152" y="28" width="150" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="227" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        L1 FEC Encoder
      </text>
      <text x="227" y="66" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text)">
        RS(544, 514) KP4
      </text>
      <rect x="166" y="77" width="84" height="24" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="208" y="93" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text)">
        514 Data
      </text>
      <rect x="252" y="77" width="38" height="24" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="271" y="93" textAnchor="middle" fontSize="8.5" fontWeight="700" className="mono" fill="var(--warn)">
        +30P
      </text>
      <text x="227" y="118" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        5.8% parity → 106.25G (+3.03%)
      </text>

      <line x1="302" y1="80" x2="326" y2="80" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="329,80 321,75 321,85" fill="var(--danger)" />

      {/* Noisy PAM4 Channel */}
      <rect x="330" y="28" width="132" height="104" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 3" />
      <text x="396" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        PAM4 Wire / Fiber
      </text>
      <text x="396" y="68" textAnchor="middle" fontSize="9" className="mono" fill="var(--danger)">
        Raw BER ≈ 10⁻⁴
      </text>
      <text x="396" y="88" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Up to 15 corrupted
      </text>
      <text x="396" y="102" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        10-bit symbols/block
      </text>
      <text x="396" y="119" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        70% L2 drop without FEC!
      </text>

      <line x1="462" y1="80" x2="486" y2="80" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="489,80 481,75 481,85" fill="var(--ok)" />

      {/* RS-FEC Decoder */}
      <rect x="490" y="28" width="152" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="566" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        L1 FEC Decoder
      </text>
      <text x="566" y="66" textAnchor="middle" fontSize="8.8" className="mono" fill="var(--text)">
        Repairs ≤ 15 syms
      </text>
      <text x="566" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--ok)">
        Post-FEC BER &lt; 10⁻¹⁵
      </text>
      <text x="566" y="103" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Cost: ~100–250 ns latency
      </text>
      <text x="566" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        (Bypassed on HFT 25G NRZ)
      </text>

      <line x1="642" y1="80" x2="666" y2="80" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="669,80 661,75 661,85" fill="var(--ok)" />

      {/* Clean L2 Check */}
      <rect x="670" y="34" width="98" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="719" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        L2 CRC-32
      </text>
      <text x="719" y="76" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Sees clean
      </text>
      <text x="719" y="90" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        repaired bits!
      </text>
      <text x="719" y="112" textAnchor="middle" fontSize="8.5" fontWeight="700" className="mono" fill="var(--ok)">
        PASS → OS
      </text>

      <rect x="52" y="150" width="676" height="25" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="390" y="166" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text-secondary)">
        L1 FEC repairs errors proactively inside the PHY; L2 CRC-32 (Cyclic Redundancy Check) detects residual failures.
      </text>
    </svg>
  );
}

export const physicalLayerFoundationsTopic: Topic = {
  id: 'physical-layer-foundations',
  number: '2.0',
  title: 'Physical Layer: Signals, Modulation, Shannon Capacity & Optical/RF Media',
  summary:
    'How Layer 1 turns bits into voltages, laser pulses, and radio waves—and how line coding, PAM4/QAM modulation, Shannon–Hartley capacity, DWDM fiber, and Layer 1 FEC govern real-world link speeds.',
  status: 'ready',
  sections: [
    {
      id: 'physical-layer-signals-coding',
      number: '2.0.1',
      title: 'Signals, Line Coding, Multi-Level Modulation & Shannon Capacity',
      depth: 'concept',
      summary:
        'First-principles physics of Layer 1: clock recovery with 64B/66B, multi-level PAM4 & QAM/OFDM modulation, and the Nyquist & Shannon–Hartley channel capacity bounds.',
      prerequisites: [
        'Chapter 1: 5-layer network stack, bits/bytes, link bandwidth (R), and propagation speed',
      ],
      terms: [
        'Physical Layer (L1)',
        'PHY',
        'Symbol Rate (Baud)',
        'PLL Clock Recovery',
        'Baseline Wander',
        'Line Coding',
        'NRZ',
        'Manchester Encoding',
        '4B/5B',
        '64B/66B',
        'PAM4',
        'Eye Diagram',
        'Gray Coding',
        'QAM',
        'OFDM',
        'Decibel (dB)',
        'Signal-to-Noise Ratio (SNR)',
        'Nyquist Limit',
        'Shannon–Hartley Theorem',
      ],
      slides: [
        {
          id: 'l1-what-physical-layer-solves',
          title: 'What Layer 1 Actually Solves: Bits to Physics Across a Noisy Channel',
          subtitle:
            'Wires, fibers, and air do not carry 0s and 1s—they carry continuous analog voltages, light intensities, and electromagnetic waves distorted by noise.',
          tag: 'Layer 1 Scope',
          fragments: 3,
          takeaway:
            'Layer 1 (PHY silicon) converts discrete bits into analog symbols, recovers the sender’s clock, and fights noise up to a hard physical capacity limit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <PhysicalChannelPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Symbols (Baud) vs. Bits
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A <strong>symbol</strong> is one distinct physical state (a voltage level, laser
                      brightness, or radio phase) held for one tick. The{' '}
                      <strong>Symbol Rate (Baud)</strong> counts ticks/sec; packing{' '}
                      <em>k</em> bits per symbol makes{' '}
                      <span className="mono">Bit Rate = Baud × k</span>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Clock Recovery
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Sender and receiver run on separate quartz crystals that drift slightly. The
                      receiver’s <strong>PHY</strong> (Physical-layer transceiver chip) extracts a
                      timing clock directly from signal edges so it samples the center of every bit.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Finite Bandwidth &amp; Noise
                    </div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Every real medium acts like a filter with finite analog{' '}
                      <strong>Bandwidth (B Hz)</strong> that smears sharp pulses, plus random{' '}
                      thermal noise. Together, <em>B</em> and noise cap maximum bits/sec.
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-grid-2" style={{ gap: '0.68rem' }}>
                <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    Vocabulary Primer (Zero-Lookup Key)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>NIC</strong> = Network Interface Card (adapter inside a host) ·{' '}
                    <strong>PHY</strong> = Physical-layer transceiver chip ·{' '}
                    <strong>NRZ</strong> = Non-Return-to-Zero (2 levels) ·{' '}
                    <strong>PAM4</strong> = 4-Level Pulse Amplitude Modulation ·{' '}
                    <strong>SNR</strong> = Signal-to-Noise Ratio ·{' '}
                    <strong>BER</strong> = Bit Error Rate (fraction of flipped bits) ·{' '}
                    <strong>FEC</strong> = Forward Error Correction (parity that repairs bit flips).
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.6rem 0.78rem', borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                    Worked Example: 1,000 Symbols/s (NRZ vs. PAM4)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    • <strong>NRZ (2 voltage levels, −V / +V):</strong>{' '}
                    <code>log₂(2) = 1 bit/sym</code> → <code>1,000 × 1 = 1,000 bps</code>.<br />
                    • <strong>PAM4 (4 levels, −3V / −1V / +1V / +3V):</strong>{' '}
                    <code>log₂(4) = 2 bits/sym</code> → <code>1,000 × 2 = 2,000 bps</code> (2× bit
                    rate at the exact same symbol clock!).
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we treated a network link as an abstract pipe with bit rate{' '}
                <em>R</em> bits/sec. Inside real hardware, a{' '}
                <strong>NIC (Network Interface Card</strong>—the hardware network adapter inside a
                server or laptop) does not drop digital integers onto a copper trace or glass
                strand. The <strong>Physical Layer (Layer 1)</strong>—implemented in dedicated
                analog/mixed-signal <strong>PHY (Physical-layer transceiver)</strong> silicon and
                plug-in optical transceiver modules (standardized front-panel cages such as{' '}
                <code>SFP28</code>, <code>QSFP-DD</code>, and <code>OSFP</code> that convert
                electrical signals into laser light)—bridges discrete digital logic and analog
                electromagnetics.
              </p>
              <p>
                Notice an overloaded word in networking: engineers say <em>bandwidth</em> to mean{' '}
                <strong>bit rate (bps)</strong> at Layer 2+, whereas physicists and Layer 1
                engineers mean <strong>frequency width B in Hertz (Hz)</strong>—the range of analog
                frequencies the wire or radio channel passes without severe attenuation. Connecting
                analog Hertz <em>B</em> to digital bits/sec <em>R</em> is the crowning achievement of
                Nyquist and Shannon.
              </p>
              <Callout kind="invariant" title="Baud Rate vs. Bit Rate">
                <strong>1 Baud = 1 symbol per second.</strong> In simple binary signaling (1 bit per
                symbol), 10 Gbaud equals 10 Gbps. Modern links decouple the two: a 400GbE optical
                lane runs around <strong>53.125 Gbaud</strong> while encoding 2 bits per symbol
                (PAM4), delivering 106.25 Gbps raw (~100 Gbps payload after FEC).
              </Callout>
            </>
          ),
          terms: ['Physical Layer (L1)', 'PHY', 'Symbol Rate (Baud)'],
        },
        {
          id: 'line-coding-clock-recovery',
          title: 'Line Coding & Clock Recovery: Preventing Drift on Long Zero Runs',
          subtitle:
            'If a sender transmits 10,000 consecutive 0 bits as a flat voltage, the receiver loses count of how many 0s passed. Line coding forces frequent transitions.',
          tag: 'Clock Sync',
          fragments: 2,
          takeaway:
            'Manchester guarantees a clock edge every bit at 50% efficiency; 10G–100G Ethernet uses 64B/66B scrambling (96.97%), and 256B/257B transcoding pairs cleanly with RS-FEC and PAM4.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <LineCodingComparisonSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.32rem' }}>
                    Reference Matrix: Line Coding &amp; Modulation Specs
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                    <thead>
                      <tr>
                        <th>Scheme</th>
                        <th>Efficiency</th>
                        <th>Clocking Guarantee</th>
                        <th>FEC Pairing</th>
                        <th>Ethernet / Link Standards</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>Raw NRZ</td>
                        <td className="mono">100% (1 b/sym)</td>
                        <td>None (drifts on 0000 runs)</td>
                        <td>None / Optional</td>
                        <td>Internal chip traces only</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Manchester</td>
                        <td className="mono">50%</td>
                        <td>Edge every single bit</td>
                        <td>None</td>
                        <td>10BASE-T (802.3i)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>4B/5B</td>
                        <td className="mono">80%</td>
                        <td>Max 3 consecutive zeros</td>
                        <td>None</td>
                        <td>100BASE-TX (with MLT-3)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>8B/10B</td>
                        <td className="mono">80%</td>
                        <td>Max 5 same bits; DC-balanced</td>
                        <td>None</td>
                        <td>1000BASE-X, PCIe (PCI Express) 1/2, SATA</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>64B/66B</td>
                        <td className="mono">96.97%</td>
                        <td><code>01/10</code> sync + LFSR scramble</td>
                        <td>Base-R / Optional</td>
                        <td>10G / 25G / 40G / 100GbE</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>256B/257B</td>
                        <td className="mono">99.61%</td>
                        <td>Transcoded 4× 66B blocks</td>
                        <td>RS(528,514) / RS(544,514)</td>
                        <td>25G / 100G KR4 &amp; KP4-FEC</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>PAM4 (Gray)</td>
                        <td className="mono">2 bits/Baud</td>
                        <td>64B/66B or 256B/257B + Precoder</td>
                        <td>Mandatory KP4 RS(544,514)</td>
                        <td>200G / 400G / 800G / 1.6T &amp; PCIe 6.0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.44rem 0.78rem' }}>
                  <div>
                    <strong>Why PLL &amp; 256B/257B Matter:</strong> The receiver’s{' '}
                    <strong>PLL (Phase-Locked Loop)</strong> locks its bit clock onto signal edges
                    without drifting on long <code>0000</code> runs. Compressing four 66-bit blocks into
                    one 257-bit block frees 3.03% bit budget so Reed–Solomon{' '}
                    <code>RS(528,514)</code> KR4-FEC fits inside the exact{' '}
                    <code>103.125 Gbps</code> wire clock (<code>KP4 RS(544,514)</code> nudges to{' '}
                    <code>106.25 Gbps</code>).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                High-speed Ethernet links are <strong>AC-coupled</strong> through small isolation
                transformers or series capacitors so DC voltage offsets cannot fry transceiver pins.
                If a signal stays at <code>−V</code> for dozens of bits (an all-zero payload in raw
                NRZ), the coupling capacitor charges up and the average voltage drifts toward 0—a
                failure known as <strong>baseline wander</strong>—while the receiver’s{' '}
                <strong>PLL (Phase-Locked Loop)</strong> drifts out of phase with the sender’s
                clock.
              </p>
              <p>
                Early Ethernet solved this deterministically: 10BASE-T used{' '}
                <strong>Manchester encoding</strong> (10 Mbps required 20 MHz of transitions, 50%
                efficiency). 100BASE-TX improved to <strong>4B/5B</strong> (80%), and 1000BASE-X
                used <strong>8B/10B</strong> (80%, zero DC wander). At 10 Gbps (IEEE 802.3ae), a
                20% coding tax meant running lasers at 12.5 Gbaud instead of 10.3125 Gbaud.
              </p>
              <Callout kind="production" title="How 64B/66B Works in 10GbE/25GbE/100GbE Silicon">
                The IEEE 802.3ae <strong>64B/66B</strong> PCS (Physical Coding Sublayer) prepends a
                guaranteed 2-bit transition header (<code>01</code> for data, <code>10</code> for
                control/idle; <code>00</code> and <code>11</code> are illegal sync violations) and
                XORs the 64-bit payload through a self-synchronizing 58-bit linear feedback shift
                register (<span className="mono">1 + x³⁹ + x⁵⁸</span>). Overhead drops from 20% to{' '}
                <strong>3.03%</strong> (96.97% efficiency). When pairing with Forward Error Correction
                (Section 2.0.2), transcoding four 66-bit blocks into <strong>256B/257B</strong> (99.61%
                efficiency) creates room: <code>RS(528, 514)</code> KR4-FEC yields{' '}
                <code>(257/256) × (528/514) = 66/64 = 1.03125</code> (exact same 103.125 Gbps wire rate as
                64B/66B!), whereas stronger <code>RS(544, 514)</code> KP4-FEC yields{' '}
                <code>(257/256) × (544/514) = 68/64 = 1.0625</code> (106.25 Gbps / 53.125 GBaud PAM4,
                still +3.03% faster than 64B/66B).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'IEEE Std 802.3ae-2002 (10 Gb/s Ethernet 64B/66B PCS)',
              venue: 'IEEE 802.3 Working Group',
              year: 2002,
            },
          ],
          terms: ['PLL Clock Recovery', 'Baseline Wander', 'Line Coding', 'NRZ', 'Manchester Encoding', '4B/5B', '64B/66B'],
        },
        {
          id: 'modulation-pam4-equalization',
          title: 'Baseband Modulation: PAM4, Eye Diagrams, Gray Coding & Equalization',
          subtitle:
            'When copper traces and lasers hit a ~53 GHz frequency wall, PAM4 packs 2 bits per symbol — squeezing 3 eyes into the voltage budget and requiring DSP equalization to keep them open.',
          tag: 'Baseband PHY',
          fragments: 2,
          takeaway:
            'PAM4 doubles bit rate per Baud (106.25G @ ~53 Gbaud) at a −9.54 dB eye-height penalty; Gray coding caps single-step noise flips to 1 bit, while TX FFE + RX CTLE/DFE reopen closed eyes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Pam4EqualizationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The −9.54 dB Eye Penalty &amp; Gray Coding
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Stacking 3 eyes inside the same peak voltage swing gives each eye{' '}
                      <strong>1/3 height</strong> (<code>20·log₁₀(1/3) = −9.54 dB</code>, driving raw{' '}
                      <strong>BER (Bit Error Rate)</strong> to <code>~10⁻⁴</code>). Mapping levels as{' '}
                      <strong>10, 11, 01, 00</strong> (Gray coding) guarantees any adjacent-level noise
                      slip flips only <strong>1 bit</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Equalization: TX FFE + RX CTLE / DFE
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      At 53–106 GBaud, copper skin loss closes the raw eye completely before arrival.
                      Transmitters apply <strong>TX FFE</strong> (Feed-Forward Equalization pre-emphasis),
                      while receivers boost high frequencies via <strong>CTLE</strong> and cancel trailing
                      symbol echoes via <strong>DFE</strong> (Decision-Feedback Equalization) before RS-FEC.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                An <strong>Eye Diagram</strong> is the standard Layer 1 diagnostic plot on an
                oscilloscope: you slice a received waveform at every symbol interval and stack all
                traces on top of each other. A wide-open center (&quot;eye&quot;) means plenty of
                margin against noise (vertical) and clock jitter (horizontal). When skin-effect loss
                smears pulses across neighbor slots (Inter-Symbol Interference), the eye closes.
              </p>
              <p>
                Notice why 106 Gbaud (200G/lane, IEEE 802.3dj) SerDes PHYs dedicate massive silicon
                area to DSP equalization: <strong>TX FFE</strong> pre-distorts sharp bit transitions
                so they arrive square, analog <strong>CTLE</strong> (Continuous-Time Linear Equalizer)
                peaking restores attenuated high frequencies without amplifying too much noise, and{' '}
                <strong>DFE</strong> subtracts residual post-cursor voltage from previously decided
                symbols.
              </p>
              <Callout kind="production" title="AI GPU Clusters & PCIe 6.0 Run on PAM4">
                Modern 400G/800G Ethernet (4×100G or 8×100G lanes), 800G InfiniBand NDR, and PCIe
                6.0 (64 GT/s) all switched from NRZ to <strong>PAM4</strong>. Next-generation
                200G/lane (1.6 Tbps Ethernet, IEEE 802.3dj) pushes PAM4 to ~106 Gbaud—driving a
                high-stakes power battle between full-DSP pluggables and LPO/CPO optics (Sec 2.0.2).
              </Callout>
            </>
          ),
          terms: ['PAM4', 'Eye Diagram', 'Gray Coding', 'TX FFE', 'RX CTLE / DFE'],
        },
        {
          id: 'modulation-qam-ofdm-mimo',
          title: 'RF Passband Modulation: QAM (I/Q), OFDM & Spatial MIMO',
          subtitle:
            'How Wi-Fi 6/7 and 5G pack up to 12 bits per complex carrier symbol across hundreds of orthogonal tones — and multiply capacity across antenna arrays.',
          tag: 'RF & Wireless PHY',
          fragments: 2,
          takeaway:
            'Passband RF modulates orthogonal I/Q axes at B baud (B·log₂ M); OFDM pairs narrow subcarriers with a Cyclic Prefix to defeat multipath echoes, and MIMO multiplies rate across spatial streams.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <QamOfdmMimoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Passband I/Q QAM &amp; OFDM Cyclic Prefix
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      An RF channel of width <em>B</em> Hz carries two orthogonal waves (<strong>I</strong>
                      {' '}in-phase cosine + <strong>Q</strong> 90°-shifted sine) using{' '}
                      <strong>QAM (Quadrature Amplitude Modulation)</strong> at <strong>B baud</strong>{' '}
                      (<code>R = B · log₂ M</code>).{' '}
                      <strong>OFDM (Orthogonal Frequency-Division Multiplexing)</strong> slices wide
                      bands into slow subcarriers separated by a <strong>Cyclic Prefix</strong> guard
                      interval so wall echoes arrive inside the guard instead of smearing adjacent symbols!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.82rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Spatial MIMO Multiplier → Wi-Fi 6/7 (Sec 2.2)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Rich indoor multipath actually helps! Separate transmit/receive antennas steer{' '}
                      <code>N_ss = min(N_tx, N_rx)</code> independent streams on the exact same
                      frequency (4×4 MIMO = 4× capacity). See <strong>Section 2.2</strong> for how Wi-Fi
                      6/7 extends this with{' '}
                      <strong>OFDMA (Orthogonal Frequency-Division Multiple Access)</strong>{' '}
                      Resource Units and <strong>Multi-Link Operation (MLO)</strong>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Wi-Fi move from single-carrier DSSS (802.11b) to <strong>OFDM</strong>? In a
                20–320 MHz wideband radio channel, delayed wall reflections interfere destructively at
                selective frequencies and smear short high-rate pulses across 10+ symbols. By inverse-FFT
                splitting the channel into hundreds of narrow orthogonal subcarriers (each ~78.125 kHz
                wide in Wi-Fi 6/7), symbol duration slows by 100×+, so adding a short{' '}
                <strong>Cyclic Prefix (CP)</strong> (0.8–3.2 µs guard) absorbs echoes completely!
              </p>
              <Callout kind="production" title="Cross-Link: From QAM/OFDM Physics to Wi-Fi 6/7 MAC (Sec 2.2.2)">
                Physical-layer <strong>4096-QAM</strong> (12 bits/symbol in Wi-Fi 7) demands &gt;38 dB
                SNR—only achievable a few meters from an AP. When users move across rooms, rate
                control drops smoothly down the MCS ladder (1024-QAM → 64-QAM → QPSK) while{' '}
                <strong>Section 2.2</strong> shows how Wi-Fi 6/7 schedules multiple users across shared
                OFDMA Resource Units and multi-band MLO!
              </Callout>
            </>
          ),
          terms: ['QAM', 'OFDM', 'Cyclic Prefix', 'MIMO', 'I/Q Quadrature'],
        },
        {
          id: 'nyquist-shannon-hartley-derivation',
          title: 'Nyquist & Shannon–Hartley: The Ultimate Speed Limit of Any Channel',
          subtitle:
            'Why can’t we just stack 1,000,000 voltage levels onto a 20 MHz Wi-Fi channel to get Terabits per second? Thermal noise enforces an unbreakable theorem.',
          tag: 'Information Theory',
          takeaway:
            'Baseband Nyquist gives 2B·log₂M (passband I/Q gives B·log₂M); Shannon–Hartley B·log₂(1+SNR) assumes AWGN & infinite blocklength (~+3 dB ≈ +1 b/s/Hz) and guides real FEC code rates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <div className="lab-banner" style={{ fontSize: '0.78rem', padding: '0.45rem 0.72rem' }}>
                  <div>
                    <strong>dB &amp; +3 dB Rule of Thumb:</strong>{' '}
                    <MathFormula tex={`\\text{SNR}_{\\text{dB}} = 10\\log_{10}(S/N)`} /> — every{' '}
                    <strong>+3 dB SNR</strong> doubles signal power (2×) → adds{' '}
                    <strong>~+1 bit/s/Hz</strong> at high SNR!
                  </div>
                </div>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.45rem 0.72rem' }}>
                  <div>
                    <strong>Fourier Pulse-Smearing Intuition:</strong> Truncating a square pulse to finite bandwidth{' '}
                    <em>B</em> spreads it into a <code>sinc(2Bt)</code> ring; spacing symbols closer than{' '}
                    <code>1/(2B)</code> causes neighboring pulses to overlap (<strong>ISI, Inter-Symbol Interference</strong>).
                  </div>
                </div>
              </div>

              <Derivation
                title="From Nyquist Baseband (2B) / Passband I/Q (B) to Shannon–Hartley & FEC Bridge"
                revealAllByDefault
                steps={[
                  {
                    label: 'Nyquist Noiseless Limit (1928): Baseband 2B vs. Passband Complex I/Q (B)',
                    tex: 'C_{\\text{baseband}} = 2B \\log_2 M, \\qquad C_{\\text{RF-QAM}} = B_{\\text{RF}} \\log_2 M_{\\text{QAM}} \\quad (2\\text{ axes at } B_{\\text{RF}}/2)',
                    note: 'A real baseband wire of width B Hz carries ≤ 2B pulses/s without ISI; an RF passband of width B Hz splits into I and Q carriers at B/2 baseband each, giving B complex symbols/sec.',
                  },
                  {
                    label: 'Shannon–Hartley AWGN Capacity (1948) + Infinite-Blocklength Assumption',
                    tex: 'C = B \\log_2\\!\\left(1 + \\frac{S}{N}\\right) \\quad \\text{(AWGN, } n \\to \\infty \\text{)}; \\qquad n \\text{ finite (5G URLLC)} \\implies R(n,\\varepsilon) \\approx C - \\sqrt{\\frac{V}{n}} Q^{-1}(\\varepsilon)',
                    note: 'Assumes Additive White Gaussian Noise (AWGN) and infinitely long codewords (n → ∞). Practical short control frames (e.g., 5G URLLC — Ultra-Reliable Low-Latency Communications — 32-byte packets) pay a finite-blocklength SNR dispersion penalty!',
                  },
                  {
                    label: 'Concrete FEC Code-Rate Bridge: 20 MHz Wi-Fi @ 20 dB SNR (S/N = 100)',
                    tex: 'C = 20\\text{ MHz}\\!\\cdot\\!\\log_2(101) = 133.16\\text{ Mbps } (\\mathbf{6.66\\text{ b/s/Hz}}) \\quad\\text{vs.}\\quad \\underbrace{\\text{64-QAM }(6\\text{ b/sym}) \\times \\tfrac{5}{6}\\text{ LDPC}}_{\\mathbf{5.0\\text{ b/s/Hz } =\\; 100\\text{ Mbps}}}',
                    note: 'Uncoded 64-QAM carries 6 b/s/Hz; applying a 5/6-rate LDPC (Low-Density Parity-Check) FEC code trims net spectral efficiency to 5.0 b/s/Hz (100 Mbps), buying clean headroom safely below the 6.66 b/s/Hz Shannon ceiling!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Claude Shannon’s 1948 paper <em>A Mathematical Theory of Communication</em> founded
                Information Theory and gave engineers an exact speed limit for every copper wire,
                fiber strand, and radio link in history. Unlike Amdahl’s Law or empirical curves,
                the Shannon–Hartley theorem is a strict mathematical ceiling under Additive White
                Gaussian Noise (AWGN).
              </p>
              <p>
                <strong>Practical Assumptions &amp; Finite Blocklength:</strong> Shannon proved that
                error-free rates up to <em>C</em> exist only as codeword blocklength{' '}
                <code>n → ∞</code>. Modern long LDPC blocks (~64,800 bits in DVB-S2 or ~1,944 bits
                in Wi-Fi) approach within &lt;1 dB of Shannon’s limit. By contrast, short 5G URLLC
                (Ultra-Reliable Low-Latency Communications) control packets cannot buffer thousands of
                bits and therefore suffer a measurable <strong>finite-blocklength SNR penalty</strong>{' '}
                (Polyanskiy–Poor–Verdú channel dispersion).
              </p>
              <Callout kind="invariant" title="Why Infinite Bandwidth B Does Not Give Infinite Capacity">
                If signal power <em>S</em> is fixed while thermal noise density is{' '}
                <span className="mono">N = N₀ · B</span>, widening bandwidth <em>B</em> also admits
                more noise! Taking the limit as <span className="mono">B → ∞</span> yields{' '}
                <span className="mono">C_∞ ≈ 1.44 · (S / N₀)</span> (the power-limited regime,
                used by GPS and deep-space probes).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'C. E. Shannon',
              venue: 'Bell System Technical Journal, 27(3), 379–423 & 623–656',
              year: 1948,
            },
            {
              label: 'Certain Topics in Telegraph Transmission Theory',
              authors: 'H. Nyquist',
              venue: 'Transactions of the AIEE, 47(2), 617–644',
              year: 1928,
            },
            {
              label: 'Channel Coding Rate in the Finite Blocklength Regime',
              authors: 'Y. Polyanskiy, H. V. Poor & S. Verdú',
              venue: 'IEEE Transactions on Information Theory, 56(5), 2307–2359',
              year: 2010,
            },
          ],
          terms: ['Decibel (dB)', 'Signal-to-Noise Ratio (SNR)', 'Nyquist Limit', 'Shannon–Hartley Theorem', 'Finite Blocklength'],
        },
        {
          id: 'physical-coding-capacity-check',
          title: 'Retrieval Check: Upgrading a 50G NRZ Lane to 100G PAM4',
          subtitle:
            'Predict why doubling bits per symbol at the same laser launch power causes raw bit errors to jump by 8 orders of magnitude.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Datacenter Upgrade: 53.125 Gbaud lane · Same peak optical launch power · Switch from NRZ (1 bit/sym) to PAM4 (2 bits/sym)"
              prompt="When you move from 50G NRZ to 100G PAM4 without increasing laser power or changing fiber, why does the raw Bit Error Rate (BER) jump from ~10⁻¹² to ~10⁻⁴?"
              options={[
                {
                  id: 'a',
                  label: 'PAM4 doubles the symbol rate to 106.25 Gbaud, creating severe Nyquist inter-symbol overlap',
                  detail: 'Channel bandwidth limit forces pulses to overlap',
                },
                {
                  id: 'b',
                  label: '64B/66B sync headers consume 50% of the link bandwidth and starve the error-checking logic',
                  detail: 'Half the bits are wasted on clock synchronization',
                },
                {
                  id: 'c',
                  label: 'Packing 4 levels into the same power swing shrinks each eye to 1/3 height (−9.54 dB margin)',
                  detail: 'Adjacent voltage thresholds sit 3× closer to thermal/laser noise',
                },
                {
                  id: 'd',
                  label: 'Optical photons travel 2× slower in glass fiber when modulated at two bits per symbol',
                  detail: 'Refractive index increases with modulation order',
                },
              ]}
              correctId="c"
              explanation="PAM4 keeps the symbol rate unchanged (~53.125 Gbaud) specifically to avoid the channel’s frequency cutoff. Instead, it packs 4 amplitude levels (−3, −1, +1, +3) into the exact same power swing—creating 3 stacked eyes, each 1/3 as tall as NRZ’s single eye (20·log₁₀(1/3) = −9.54 dB SNR penalty). Because noise amplitude stays constant, symbols cross thresholds far more often (~10⁻⁴ raw BER), making Layer 1 Forward Error Correction mandatory."
            />
          ),
          notes: (
            <>
              <p>
                Walk through each option carefully using the physics from Slides 1–5:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> Switching from 50G NRZ to 100G PAM4 keeps the
                  symbol rate fixed at <strong>53.125 Gbaud</strong>—specifically so pulses do not
                  exceed the channel’s Nyquist bandwidth cutoff.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> <code>64B/66B</code> adds only{' '}
                  <code>2 / 66 ≈ 3.03%</code> overhead (not 50%), and it handles clock recovery, not
                  amplitude noise margin.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> The refractive index of glass determines photon
                  speed (~204,000 km/s), not modulation order or voltage spacing.
                </li>
                <li>
                  <strong>Why C is right:</strong> Cramming 4 voltage levels into the same laser
                  power swing creates 3 stacked eyes, each <strong>1/3 as tall</strong> as NRZ’s
                  single eye (<code>20·log₁₀(1/3) = −9.54 dB</code> SNR penalty). With noise
                  unchanged, symbols cross thresholds ~10⁻⁴ of the time—making Layer 1 FEC
                  mandatory on every 100G/400G/800G PAM4 link.
                </li>
              </ul>
            </>
          ),
          terms: ['PAM4', 'Eye Diagram', 'Signal-to-Noise Ratio (SNR)'],
        },
      ],
    },
    {
      id: 'transmission-media-fec',
      number: '2.0.2',
      title: 'Transmission Media, Optical DWDM, RF Physics & Layer 1 FEC',
      depth: 'mechanism',
      summary:
        'Physical propagation limits across twisted-pair copper, single/multi-mode fiber with DWDM, and wireless RF—plus why high-speed PAM4 & 5G links require Layer 1 FEC.',
      prerequisites: [
        'Section 2.0.1: Line coding, PAM4, QAM/OFDM, Nyquist & Shannon–Hartley capacity',
      ],
      terms: [
        'Twisted-Pair Crosstalk (NEXT/FEXT)',
        'Skin Effect',
        'Total Internal Reflection',
        'Multi-Mode Fiber (MMF)',
        'Single-Mode Fiber (SMF)',
        'Modal Dispersion',
        'Chromatic Dispersion',
        'DWDM',
        'Multipath Fading',
        'Forward Error Correction (FEC)',
        'Reed–Solomon (RS-FEC)',
        'LDPC',
      ],
      slides: [
        {
          id: 'transmission-media-copper-fiber-rf',
          title: 'Transmission Media & Physics: Copper, Optical Fiber (DWDM) & Radio',
          subtitle:
            'Why copper stops at meters, why single-mode fiber spans oceans with 100+ laser colors at once, and why wireless fights multipath echoes.',
          tag: 'Media Physics',
          fragments: 3,
          takeaway:
            'Copper suffers crosstalk and skin-effect loss; SMF eliminates modal dispersion and uses DWDM to multiplex 100+ wavelengths down one fiber for 40+ Tbps; RF fights path loss and multipath fading.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TransmissionMediaSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Copper: Cheap, Short Reach
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      High-frequency current flows only on the outer skin of copper (
                      <strong>skin effect</strong>), turning long cables into attenuators while
                      neighboring pairs induce <strong>Near/Far-End Crosstalk (NEXT/FEXT)</strong>.
                      Great inside racks (<strong>≤ 2–3 m Direct Attach Copper, DAC</strong>) or
                      100 m Cat6A.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Fiber: MMF vs. SMF &amp; DWDM
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>MMF</strong> (50 µm core) lets multiple angled rays bounce at once (
                      <strong>modal dispersion</strong> → ~100 m limit). <strong>SMF</strong> (9 µm
                      core) forces 1 straight mode, leaving only mild{' '}
                      <strong>chromatic dispersion</strong>; <strong>DWDM</strong> (Dense
                      Wavelength-Division Multiplexing) packs 100+ laser colors down one fiber!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Radio: Mobility vs. Multipath
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Radio waves spread spherically (free-space loss{' '}
                      <span className="mono">∝ 1/d²</span>) and bounce off walls, causing delayed
                      echoes to cancel the main signal (<strong>multipath fading</strong>). Higher
                      frequencies (6 GHz / 28 GHz millimeter-wave) yield huge <em>B</em> but poor
                      wall penetration.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every medium trades off <strong>bandwidth × distance</strong> against cost and
                mobility:
              </p>
              <ul>
                <li>
                  <strong>Twisted-Pair &amp; Twinax Copper:</strong> Cat6A twists 4 copper pairs at
                  different twist pitches so external electromagnetic interference affects both
                  wires equally and cancels out in the differential receiver, while preventing pairs
                  from inducing <strong>Near-End / Far-End Crosstalk (NEXT/FEXT)</strong> into each
                  other. Above 10 Gbps, passive copper Twinax DACs (Direct Attach Copper) are the
                  cheapest, lowest-latency (~0 ns PHY DSP) interconnect inside AI/datacenter racks,
                  but signal loss caps passive 100G/400G DACs around <strong>2–3 meters</strong>.
                </li>
                <li>
                  <strong>Optical Fiber &amp; DWDM:</strong> Light stays trapped inside ultra-pure
                  silica glass via <strong>Total Internal Reflection</strong> because the core has
                  a slightly higher refractive index (<span className="mono">n₁ ≈ 1.48</span>) than
                  the surrounding cladding (<span className="mono">n₂ ≈ 1.46</span>). Multi-Mode
                  Fiber (MMF) uses cheaper VCSEL LED/lasers (~850 nm) for 30–100 m datacenter
                  links. Single-Mode Fiber (SMF, 1310/1550 nm) eliminates modal dispersion so pulses
                  travel 10–100+ km between optical amplifiers (EDFAs). Using{' '}
                  <strong>DWDM (Dense Wavelength-Division Multiplexing)</strong>, carriers inject
                  80–120+ distinct laser wavelengths spaced 50 GHz apart into a <em>single</em>{' '}
                  strand of SMF—each carrying 400G–800G coherent QAM—delivering{' '}
                  <strong>40+ Tbps per fiber pair</strong> across modern subsea cables!
                </li>
              </ul>
              <Callout kind="production" title="HFT Physics: Microwave Towers & Hollow-Core Fiber">
                Because light slows down in silica glass (<span className="mono">c / 1.468 ≈ 204,000 km/s</span>
                ), radio waves through air (<span className="mono">≈ 299,700 km/s</span>) beat
                fiber by <strong>~32% in propagation speed</strong>! High-Frequency Trading firms
                between Chicago and New Jersey pay millions for line-of-sight microwave towers—and
                are adopting <strong>Hollow-Core Fiber (HCF)</strong>, which guides light through an
                air-filled core at <span className="mono">~99.7% c</span>.
              </Callout>
            </>
          ),
          terms: [
            'Twisted-Pair Crosstalk (NEXT/FEXT)',
            'Skin Effect',
            'Total Internal Reflection',
            'Multi-Mode Fiber (MMF)',
            'Single-Mode Fiber (SMF)',
            'Modal Dispersion',
            'Chromatic Dispersion',
            'DWDM',
            'Multipath Fading',
          ],
        },
        {
          id: 'layer1-interconnects-lpo-cpo-coherent',
          title: '2024–2026 Layer 1 Interconnect & Optics Architecture (DAC → LPO / CPO → 800ZR)',
          subtitle:
            'Choosing the physical interconnect across rack copper, linear/co-packaged AI optics, and coherent metro DCI—while auditing link health via ethtool -m optical DOM.',
          tag: 'SOTA / Internals',
          fragments: 2,
          takeaway:
            'AI clusters stay on passive copper DAC/AEC inside 1–7 m to save DSP watts; 800G/1.6T optics use LPO and Co-Packaged Optics (CPO) to break the optical DSP power/latency wall, while Coherent 400ZR/800ZR spans 80–120+ km DCI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.32rem' }}>
                  400G / 800G / 1.6T Interconnect Spectrum (Power, Reach &amp; DSP Architecture)
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                  <thead>
                    <tr>
                      <th>Interconnect Tier</th>
                      <th>Reach</th>
                      <th>Power (800G)</th>
                      <th>PHY / DSP Mechanics</th>
                      <th>Primary Workload</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Passive Copper DAC</td>
                      <td className="mono">≤ 1–3 m</td>
                      <td className="mono">~0 W</td>
                      <td>Zero retimer DSP; ~0 ns extra latency</td>
                      <td>In-rack ToR (Top-of-Rack) switch → NIC / NVLink spines</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>AEC (Active Electrical Cable)</td>
                      <td className="mono">3–7 m</td>
                      <td className="mono">~3–5 W</td>
                      <td>Tiny retimer inside cable ends recovers 100G PAM4 eyes</td>
                      <td>Adjacent-rack AI leaf/rail connections</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>DSP Pluggables (SR/DR/FR/LR)</td>
                      <td className="mono">50 m – 10 km</td>
                      <td className="mono">~14–18 W</td>
                      <td>MMF (SR) or SMF (DR/FR/LR) with full PAM4 DSP (Digital Signal Processor) retimer</td>
                      <td>Leaf-Spine Clos &amp; RoCEv2 (RDMA over Converged Ethernet v2; RDMA = Remote Direct Memory Access) / UEC (Ultra Ethernet Consortium) fabrics (Ch 7)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>LPO &amp; CPO (800G/1.6T)</td>
                      <td className="mono">50 m – 2 km</td>
                      <td className="mono">~4–8 W</td>
                      <td><strong>LPO</strong> removes module DSP; <strong>CPO</strong> puts optical engines beside switch ASIC</td>
                      <td>Breaking 800G/1.6T DSP power &amp; switch-escape wall</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Coherent 400ZR / 800ZR</td>
                      <td className="mono">80–120+ km</td>
                      <td className="mono">~18–25 W</td>
                      <td>Dual-pol 16-QAM + coherent DSP cancels chromatic dispersion</td>
                      <td>Data Center Interconnect (DCI) over DWDM SMF</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderLeft: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.18rem' }}>
                      LPO vs. CPO: Surviving 1.6T Power Budgets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      At 1.6 Tbps/port, DSP pluggables burn ~20–30 W per module (~1 kW per 1U switch
                      just in optics!). <strong>LPO (Linear Pluggable Optics)</strong> relies strictly on
                      the switch <strong>SerDes (Serializer/Deserializer)</strong> equalizer (~50% power drop,
                      ~0 DSP latency), while <strong>CPO (Co-Packaged Optics)</strong> brings lasers directly
                      onto the switch substrate to kill copper PCB trace loss.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderLeft: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.18rem' }}>
                      Live DOM Checks: <code>ethtool -m eth0</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Inspect pluggable transceiver <strong>EEPROM</strong> (Electrically Erasable
                      Programmable Read-Only Memory) <strong>DOM (Digital Optical Monitoring)</strong>{' '}
                      telemetry live with <code>ethtool -m eth0</code>: verify{' '}
                      <strong>Rx/Tx optical power</strong> (e.g., <code>-2.1 dBm</code> ok vs.{' '}
                      <code>-14 dBm</code> dirty fiber), laser bias current, and module temp before
                      blaming higher-layer TCP/RoCEv2 (Ch 7; Wi-Fi 7 OFDMA/MLO in Sec 2.2).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the 5-tier table from shortest/cheapest to longest-reach interconnects—every
                tier trades off <strong>reach vs. power/wattage vs. DSP complexity</strong>:
              </p>
              <ol>
                <li>
                  <strong>Passive Copper DAC (≤ 1–3 m, ~0 W):</strong> Plain Twinax copper with no
                  active chips. Used inside a single rack between servers and the Top-of-Rack (ToR)
                  switch—zero extra DSP watts and zero retimer latency.
                </li>
                <li>
                  <strong>AEC (3–7 m, ~3–5 W):</strong> Adds tiny equalizer/retimer chips inside the
                  cable connectors so copper reaches adjacent racks without switching to optics.
                </li>
                <li>
                  <strong>DSP Pluggables (~14–18 W @ 800G):</strong> Standard optical transceivers
                  where the nomenclature encodes reach and fiber:{' '}
                  <strong>SR</strong> (Short Reach, 50–100 m parallel MMF),{' '}
                  <strong>DR</strong> (Data Center Reach, 500 m parallel SMF, e.g. 4×100G DR4
                  breakout), <strong>FR</strong> (2 km duplex SMF), and <strong>LR</strong> (10 km
                  duplex SMF).
                </li>
                <li>
                  <strong>LPO &amp; CPO (~4–8 W):</strong> As ports jump to 800G/1.6T, full-DSP
                  pluggables consume ~1 kW per 1U switch in optics alone. LPO strips the retimer DSP
                  from the module (letting the switch SerDes equalize the short optical channel), while
                  CPO places optical engines right beside the switch ASIC to eliminate lossy PCB
                  copper traces.
                </li>
                <li>
                  <strong>Coherent 400ZR / 800ZR (80–120+ km, ~18–25 W):</strong> Uses dual-polarization
                  16-QAM and heavy coherent DSP to cancel chromatic dispersion across metro DWDM links
                  connecting separate datacenters (DCI).
                </li>
              </ol>
              <Callout kind="production" title="Production Hardware Verification: ethtool -m Optical DOM">
                Silent packet drops on 100G/400G links often trace to a dusty LC/MPO ferrule or
                bent fiber jumper. Run <code>ethtool -m &lt;iface&gt;</code> on Linux (or{' '}
                <code>show interfaces transceiver details</code> on leaf switches) to read live{' '}
                <strong>DOM (Digital Optical Monitoring)</strong> thresholds from the module’s
                EEPROM: if <code>Receiver signal average optical power</code> drops near the{' '}
                <code>low alarm</code> dBm floor, pair that reading with{' '}
                <code>ethtool -S</code> pre-FEC symbol errors before replacing cables or optics!
              </Callout>
            </>
          ),
          terms: ['DAC', 'AEC', 'LPO (Linear Pluggable Optics)', 'CPO (Co-Packaged Optics)', 'Coherent 400ZR / 800ZR', 'Optical DOM'],
        },
        {
          id: 'layer1-fec-rs-ldpc',
          title: 'Layer 1 Forward Error Correction (FEC): Making PAM4 & 5G Links Reliable',
          subtitle:
            'At 10⁻⁴ raw BER, Layer 2 CRC-32 would drop ~70% of all 1,500-byte packets. Layer 1 FEC repairs bit flips proactively inside PHY silicon before Layer 2 ever sees them.',
          tag: 'Error Correction',
          fragments: 2,
          takeaway:
            'L1 RS-FEC & LDPC trade ~5–15% parity overhead and ~100–250 ns decode latency to push PAM4/RF BER from 10⁻⁴ down to < 10⁻¹⁵; HFT bypasses FEC on short NRZ links.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Layer1FecPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Reed–Solomon (RS-FEC) in 100G–800G Ethernet
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>IEEE 802.3bs/ck KP4-FEC</strong> (Clause 91/119) uses{' '}
                      <code>RS(544, 514)</code>: 514 data + 30 parity 10-bit symbols (5.8% parity),
                      fixing up to <strong>15 symbols/block</strong> (BER <code>10⁻⁴ → &lt;10⁻¹⁵</code>)
                      for <strong>~100–250 ns</strong> latency. With 256B/257B transcoding,{' '}
                      <code>KR4 RS(528, 514)</code> keeps the exact 103.125G wire rate, whereas{' '}
                      <code>KP4 RS(544, 514)</code> expands to 106.25G (+3.03%).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      LDPC (Wi-Fi / 5G / 10GBASE-T) &amp; HFT FEC-Bypass
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>LDPC (Low-Density Parity-Check)</strong> codes use sparse bipartite
                      graphs and iterative <strong>soft-decision decoding</strong> (using analog
                      confidence likelihoods, not just hard 0/1 bits) to reach{' '}
                      <strong>&lt; 1 dB of Shannon’s limit</strong>. Meanwhile,{' '}
                      <strong>HFT trading racks</strong> disable RS-FEC on clean 2 m NRZ links to
                      save ~100–250 ns/hop!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Section 2.1, we will see that Layer 2 Ethernet uses a 4-byte{' '}
                <strong>CRC-32</strong> trailer purely for <em>error detection</em>—when a bit
                flips, the NIC drops the entire frame. That works wonderfully when raw BER is{' '}
                <span className="mono">10⁻¹²</span> (roughly 1 dropped 1,500 B frame every 80
                million frames).
              </p>
              <p>
                But on a 100G/lane PAM4 optical or copper link where pre-FEC BER is{' '}
                <span className="mono">10⁻⁴</span>, a 1,500-byte (12,000-bit) Ethernet frame has a{' '}
                <span className="mono">1 − (1 − 10⁻⁴)¹²⁰⁰⁰ ≈ 70%</span> probability of suffering at
                least one bit flip! Without Layer 1 Forward Error Correction repairing those flips
                before Layer 2 checks CRC-32, TCP throughput would collapse to zero.
              </p>
              <Callout kind="pitfall" title="Silent Link Flap & FEC Uncorrectable Counters">
                When diagnosing degraded 100G/400G optical links in production (`ethtool -S` or
                switch `show interfaces`), watch <strong>pre-FEC BER</strong> and{' '}
                <strong>FEC uncorrected block counters</strong>—not just L2 CRC errors! A dirty
                fiber connector can drive pre-FEC BER from <code>10⁻⁶</code> to{' '}
                <code>10⁻³</code>, still looking "up" until sudden bursts overwhelm RS(544,514)’s
                15-symbol correction budget and trigger catastrophic packet drops.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'IEEE Std 802.3bs-2017 (200 Gb/s & 400 Gb/s Ethernet, PAM4 & RS(544,514) FEC)',
              venue: 'IEEE 802.3 Working Group',
              year: 2017,
            },
            {
              label: 'IEEE Std 802.3ck-2022 (100 Gb/s per Lane Physical Layers)',
              venue: 'IEEE 802.3 Working Group',
              year: 2022,
            },
          ],
          terms: ['Forward Error Correction (FEC)', 'Reed–Solomon (RS-FEC)', 'LDPC'],
        },
        {
          id: 'shannon-modulation-lab',
          title: 'Interactive Lab: Line Coding, PAM4 Eye Margin & Shannon–Hartley Limit',
          subtitle:
            'Experiment with NRZ clock drift, Manchester vs. 64B/66B overhead, PAM4 eye squeezing, and test which modulation orders violate Shannon’s capacity ceiling.',
          tag: 'Interactive Lab',
          takeaway:
            'Line coding trades minimal overhead for clock recovery; Shannon–Hartley caps bit rate per Hz of bandwidth, forcing high-M schemes below C or requiring FEC.',
          visual: <ShannonModulationLab />,
          notes: (
            <>
              <p>Try these three experiments in the lab:</p>
              <ol>
                <li>
                  <strong>Clock Drift vs. Overhead (Panel A):</strong> Compare <code>NRZ</code> (watch
                  the flat <code>00000</code> hazard zone), <code>Manchester</code> (edge every bit,
                  50% efficiency), and <code>64B/66B</code> (96.97% efficiency). Then click{' '}
                  <code>PAM4</code> to inspect the 1/3 eye height (−9.54 dB penalty).
                </li>
                <li>
                  <strong>Wi-Fi vs. DWDM Capacity (Panel B):</strong> Set <code>20 MHz</code> @{' '}
                  <code>20 dB</code> to verify our worked math (<code>133.16 Mbps</code>), then
                  switch to a single <code>50 GHz</code> optical DWDM channel @ <code>30 dB</code>{' '}
                  (<code>498.36 Gbps</code> on <em>one</em> laser color!).
                </li>
                <li>
                  <strong>Breaking Shannon’s Theorem:</strong> Toggle <code>Baseband PAM (2B·log₂M)</code>,
                  select <code>10 dB</code> SNR (<code>3.46 b/s/Hz</code> ceiling), and pick{' '}
                  <code>M=4 (PAM4)</code> (<code>4 b/s/Hz</code>); or in <code>RF Passband QAM</code>{' '}
                  at 20 MHz Wi-Fi @ 20 dB SNR, check that <code>64-QAM</code> (<code>120 Mbps</code>)
                  sits safely below Shannon’s <code>133.16 Mbps</code> ceiling!
                </li>
              </ol>
            </>
          ),
          terms: ['NRZ', 'Manchester Encoding', '64B/66B', 'PAM4', 'Shannon–Hartley Theorem', 'Nyquist Limit'],
        },
        {
          id: 'physical-layer-media-fec-check',
          title: 'Retrieval Check: Why HFT Can Disable FEC While 400G Clusters Cannot',
          subtitle:
            'Diagnose two real datacenter optical architectures using PAM4 SNR margins, L2 CRC-32 failure math, and Layer 1 RS-FEC.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Link A: 2 m 25GbE NRZ fiber (HFT rack, RS-FEC disabled) · Link B: 50 m 400GbE 4×100G PAM4 SMF (AI GPU cluster, RS(544,514) FEC)"
              prompt="Why can the HFT engineer safely disable Layer 1 RS-FEC on Link A to shave ~100 ns per switch hop, whereas disabling RS-FEC on Link B causes ~70% packet loss?"
              options={[
                {
                  id: 'a',
                  label: '25GbE uses Manchester line coding which natively includes 15-bit error correction',
                  detail: 'Mid-bit clock transitions double as parity bits',
                },
                {
                  id: 'b',
                  label: 'Single-mode fiber suffers higher modal dispersion than multi-mode fiber over 50 m',
                  detail: 'SMF scatters light across multiple propagation paths',
                },
                {
                  id: 'c',
                  label: 'DWDM lasers only activate parity wavelengths when RS-FEC framing is turned on',
                  detail: 'Optical amplification requires RS-FEC sync headers',
                },
                {
                  id: 'd',
                  label: 'Short 25G NRZ keeps BER ~10⁻¹², while 100G PAM4 (−9.54 dB eye) hits BER ~10⁻⁴',
                  detail: '10⁻⁴ raw BER corrupts 1 − (1 − 10⁻⁴)¹²⁰⁰⁰ ≈ 70% of 1,500 B frames',
                },
              ]}
              correctId="d"
              explanation="At 25G NRZ over 2 meters, the wide binary eye keeps raw BER below 10⁻¹², so skipping RS-FEC saves ~100 ns cleanly with virtually zero CRC drops. At 100G/lane PAM4, the 1/3 eye-height (−9.54 dB) penalty yields ~10⁻⁴ raw BER; without RS(544,514) repairing up to 15 symbol errors per block in L1 PHY silicon, ~70% of 1,500 B frames arrive corrupted and get silently dropped by L2 CRC-32."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate each option against Layer 1 signal physics and Layer 2 error detection:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> 25GbE uses <code>64B/66B</code> + NRZ (not
                  Manchester), and line coding adds clock transitions—not 15-bit error correction.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> Single-Mode Fiber (SMF, 9 µm core) supports only
                  one straight light mode and therefore has <em>zero</em> modal dispersion (unlike
                  MMF).
                </li>
                <li>
                  <strong>Why C is wrong:</strong> DWDM multiplexes independent optical wavelengths;
                  it does not turn on/off parity wavelengths per FEC header.
                </li>
                <li>
                  <strong>Why D is right:</strong> Over a 2 m NRZ link, the single wide eye maintains
                  raw BER around <code>10⁻¹²</code>, so skipping RS-FEC saves ~100 ns cleanly. On a
                  100G/lane PAM4 link, the −9.54 dB eye-height hit pushes raw BER to{' '}
                  <code>~10⁻⁴</code>—corrupting{' '}
                  <code>1 − (1 − 10⁻⁴)¹²⁰⁰⁰ ≈ 70%</code> of 1,500-byte frames unless{' '}
                  <code>RS(544,514)</code> repairs them inside Layer 1 PHY silicon before Layer 2
                  CRC-32 (Cyclic Redundancy Check, covered next in Section 2.1) inspects the frame!
                </li>
              </ul>
            </>
          ),
          terms: ['Forward Error Correction (FEC)', 'Reed–Solomon (RS-FEC)', 'PAM4', 'Single-Mode Fiber (SMF)'],
        },
      ],
    },
  ],
};
