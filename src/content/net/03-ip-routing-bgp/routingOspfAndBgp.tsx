import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { BgpHijackRpkiLab } from './labs/BgpLongestPrefixLab';

function AutonomousSystemsSvg() {
  return (
    <svg
      viewBox="0 0 780 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three Autonomous Systems running Intra-AS IGP protocols like OSPF or IS-IS inside each organization and Inter-AS EGP BGP between border routers"
    >
      {/* AS 15169 */}
      <rect
        x="16"
        y="16"
        width="216"
        height="182"
        rx="14"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <text x="124" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        AS 15169 (Content Org)
      </text>
      <text x="124" y="56" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Intra-AS: OSPF / IS-IS (IGP)
      </text>
      <circle cx="64" cy="106" r="18" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="64" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R1</text>
      <circle cx="104" cy="160" r="18" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="104" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R2</text>
      <circle cx="186" cy="114" r="20" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="186" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">BR-A</text>
      <line x1="81" y1="108" x2="166" y2="113" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="74" y1="121" x2="94" y2="145" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="121" y1="152" x2="168" y2="125" stroke="var(--accent)" strokeWidth="1.8" />

      {/* AS 3356 */}
      <rect
        x="282"
        y="16"
        width="216"
        height="182"
        rx="14"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="2"
      />
      <text x="390" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        AS 3356 (Transit ISP)
      </text>
      <text x="390" y="56" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Intra-AS: IS-IS (IGP)
      </text>
      <circle cx="328" cy="114" r="20" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="328" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">BR-B1</text>
      <circle cx="390" cy="160" r="18" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="390" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core</text>
      <circle cx="452" cy="114" r="20" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="452" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">BR-B2</text>
      <line x1="348" y1="114" x2="432" y2="114" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="344" y1="127" x2="376" y2="148" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="404" y1="148" x2="436" y2="127" stroke="var(--purple)" strokeWidth="1.8" />

      {/* AS 7922 */}
      <rect
        x="548"
        y="16"
        width="216"
        height="182"
        rx="14"
        fill="var(--teal-soft)"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <text x="656" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        AS 7922 (Eyeball ISP)
      </text>
      <text x="656" y="56" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Intra-AS: OSPF (IGP)
      </text>
      <circle cx="594" cy="114" r="20" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="594" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">BR-C</text>
      <circle cx="678" cy="102" r="18" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="678" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R4</text>
      <circle cx="714" cy="160" r="18" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="714" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R5</text>
      <line x1="614" y1="112" x2="660" y2="104" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="611" y1="124" x2="698" y2="153" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="687" y1="118" x2="705" y2="144" stroke="var(--teal)" strokeWidth="1.8" />

      {/* Inter-AS BGP Links */}
      <line x1="206" y1="114" x2="308" y2="114" stroke="var(--warn)" strokeWidth="3" strokeDasharray="6 3" />
      <rect x="229" y="88" width="56" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="257" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        EGP: BGP
      </text>

      <line x1="472" y1="114" x2="574" y2="114" stroke="var(--warn)" strokeWidth="3" strokeDasharray="6 3" />
      <rect x="495" y="88" width="56" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="523" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        EGP: BGP
      </text>
    </svg>
  );
}

function FourNodeGraphSvg({ highlightSpt = false }: { highlightSpt?: boolean }) {
  return (
    <svg
      viewBox="0 0 360 98"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 360 }}
      role="img"
      aria-label="4-node weighted graph with links A-B cost 1, B-C cost 2, C-D cost 1, and direct A-C cost 7"
    >
      {/* Direct A-C (cost 7) curved arc */}
      <path
        d="M 48 64 Q 145 102 242 64"
        fill="none"
        stroke={highlightSpt ? 'var(--border-strong)' : 'var(--warn)'}
        strokeWidth={highlightSpt ? 1.8 : 2.2}
        strokeDasharray={highlightSpt ? '5 4' : undefined}
      />
      <rect x="128" y="74" width="34" height="18" rx="4" fill="var(--bg-elevated)" stroke={highlightSpt ? 'var(--border-strong)' : 'var(--warn)'} />
      <text x="145" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={highlightSpt ? 'var(--text-muted)' : 'var(--warn)'}>
        7
      </text>

      {/* Main chain A-B-C-D */}
      <line x1="56" y1="42" x2="128" y2="42" stroke={highlightSpt ? 'var(--ok)' : 'var(--accent)'} strokeWidth={highlightSpt ? 3.2 : 2.4} />
      <text x="92" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={highlightSpt ? 'var(--ok)' : 'var(--accent)'}>
        1
      </text>

      <line x1="164" y1="42" x2="226" y2="42" stroke={highlightSpt ? 'var(--ok)' : 'var(--accent)'} strokeWidth={highlightSpt ? 3.2 : 2.4} />
      <text x="195" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={highlightSpt ? 'var(--ok)' : 'var(--accent)'}>
        2
      </text>

      <line x1="262" y1="42" x2="310" y2="42" stroke={highlightSpt ? 'var(--ok)' : 'var(--accent)'} strokeWidth={highlightSpt ? 3.2 : 2.4} />
      <text x="286" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={highlightSpt ? 'var(--ok)' : 'var(--accent)'}>
        1
      </text>

      {/* Nodes */}
      {[
        { label: 'A', cx: 38, tone: 'ok' },
        { label: 'B', cx: 146, tone: 'accent' },
        { label: 'C', cx: 244, tone: 'accent' },
        { label: 'D', cx: 328, tone: 'accent' },
      ].map((n) => (
        <g key={n.label}>
          <circle
            cx={n.cx}
            cy="42"
            r="18"
            fill={n.label === 'A' ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={n.label === 'A' ? 'var(--ok)' : highlightSpt ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="2"
          />
          <text x={n.cx} y="47" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function CountToInfinitySvg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Left: 2-node count-to-infinity ping-pong loop fixed by Poison Reverse. Right: 3-node triangle A-B-D-A where Poison Reverse fails after link B-C cuts."
    >
      {/* Left: 2-Node Loop */}
      <rect x="8" y="8" width="372" height="168" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="194" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        1. 2-Node Loop (Fixed by Split Horizon / Poison Reverse)
      </text>

      <circle cx="58" cy="76" r="20" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="58" y="81" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">A</text>

      <circle cx="192" cy="76" r="20" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="2" />
      <text x="192" y="81" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">B</text>

      <circle cx="332" cy="76" r="20" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="332" y="81" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">C</text>

      <line x1="78" y1="76" x2="172" y2="76" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="125" y="67" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">cost 1</text>

      <line x1="212" y1="76" x2="312" y2="76" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 4" />
      <rect x="234" y="65" width="56" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="262" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">CUT ✕</text>

      <path d="M 76 94 Q 125 122 174 94" fill="none" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="169,90 178,93 172,100" fill="var(--danger)" />
      <text x="194" y="132" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        A says D_A(C)=2 (via B!) → B sets 3 → A sets 4… → ∞=16
      </text>
      <text x="194" y="154" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Poison Reverse: A advertises D_A(C)=∞ back to B ✓
      </text>

      {/* Right: 3-Node Triangle Loop */}
      <rect x="394" y="8" width="378" height="168" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="583" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        2. 3-Node Triangle A—B—D—A (Breaks Poison Reverse!)
      </text>

      {/* Triangle links */}
      <line x1="454" y1="62" x2="578" y2="62" stroke="var(--accent)" strokeWidth="2" />
      <line x1="454" y1="62" x2="516" y2="124" stroke="var(--danger)" strokeWidth="2.2" />
      <line x1="516" y1="124" x2="578" y2="62" stroke="var(--danger)" strokeWidth="2.2" />

      {/* Broken B-C link */}
      <line x1="598" y1="62" x2="706" y2="62" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 4" />
      <rect x="624" y="52" width="54" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="651" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">CUT ✕</text>

      <circle cx="454" cy="62" r="18" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="454" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">A</text>

      <circle cx="578" cy="62" r="18" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="578" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">B</text>

      <circle cx="516" cy="124" r="18" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="516" y="129" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">D</text>

      <circle cx="724" cy="62" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="724" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">C</text>

      {/* Cycle annotation */}
      <text x="458" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        A→D: C=2
      </text>
      <text x="626" y="114" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D→B: C=3 (via A→B!)
      </text>
      <text x="583" y="158" textAnchor="middle" fontSize="9.7" fill="var(--text-secondary)">
        A→D is NOT blocked by Split Horizon → B adopts D (cost 4) → loop!
      </text>
    </svg>
  );
}

function LinkStateAreasSvg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Left: OSPF reliable LSA flooding giving every router an identical LSDB. Right: OSPF hierarchical Areas connected via Area Border Routers to Backbone Area 0."
    >
      {/* Left: LSA Flooding -> Identical LSDB */}
      <rect x="10" y="8" width="366" height="168" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="193" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Reliable LSA Flooding → Identical LSDB
      </text>

      <circle cx="72" cy="86" r="20" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="72" y="91" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">A</text>
      <circle cx="192" cy="60" r="20" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="192" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">B</text>
      <circle cx="312" cy="86" r="20" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="312" y="91" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">C</text>

      <line x1="92" y1="81" x2="172" y2="65" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="212" y1="65" x2="292" y2="81" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="92" y1="89" x2="292" y2="89" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />

      <rect x="22" y="114" width="342" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="193" y="132" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LSA(B): &quot;My direct links: A(1), C(2)&quot; · Seq# 42
      </text>
      <text x="193" y="150" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Every router stores all LSAs → 100% identical graph map!
      </text>

      {/* Right: Hierarchical OSPF Areas */}
      <rect x="394" y="8" width="376" height="168" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="582" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Scaling Beyond ~500 Routers: OSPF Areas
      </text>

      {/* Area 1 */}
      <rect x="410" y="52" width="96" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="458" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Area 1</text>
      <text x="458" y="90" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Local LSAs</text>
      <text x="458" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">10.1.0.0/16</text>
      <text x="458" y="124" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Flaps stay local</text>

      {/* Backbone Area 0 */}
      <rect x="530" y="44" width="104" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="582" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Backbone</text>
      <text x="582" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Area 0</text>
      <text x="582" y="103" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Summarized</text>
      <text x="582" y="117" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">CIDR prefixes</text>
      <text x="582" y="133" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Zero inter-area loops</text>

      {/* Area 2 */}
      <rect x="658" y="52" width="96" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="706" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Area 2</text>
      <text x="706" y="90" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Local LSAs</text>
      <text x="706" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">10.2.0.0/16</text>
      <text x="706" y="124" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Flaps stay local</text>

      {/* ABR badges */}
      <rect x="498" y="83" width="40" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="518" y="97" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">ABR</text>

      <rect x="626" y="83" width="40" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="646" y="97" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">ABR</text>

      <text x="582" y="163" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        ABR = Area Border Router (summarizes prefixes across Area 0)
      </text>
    </svg>
  );
}

function IbgpMeshVsRrSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Left: iBGP Split-Horizon forcing an O(N squared) full mesh of 6 TCP sessions across 4 routers. Right: O(N) Route Reflector topology using ORIGINATOR_ID and CLUSTER_LIST plus IGP recursive NEXT_HOP resolution."
    >
      {/* Left: O(N^2) Full Mesh */}
      <rect x="10" y="8" width="370" height="182" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="195" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        1. iBGP Split-Horizon → O(N²) Full Mesh
      </text>

      {/* eBGP incoming */}
      <line x1="22" y1="68" x2="64" y2="68" stroke="var(--accent)" strokeWidth="2.5" />
      <polygon points="60,63 69,68 60,73" fill="var(--accent)" />
      <text x="40" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">eBGP</text>

      {/* 6 mesh lines between BR-1(92,68), R2(290,68), R3(92,146), R4(290,146) */}
      <line x1="92" y1="68" x2="290" y2="68" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="92" y1="68" x2="92" y2="146" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="92" y1="68" x2="290" y2="146" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="290" y1="68" x2="92" y2="146" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="290" y1="68" x2="290" y2="146" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="92" y1="146" x2="290" y2="146" stroke="var(--warn)" strokeWidth="1.8" />

      <circle cx="92" cy="68" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="92" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">BR-1</text>

      <circle cx="290" cy="68" r="19" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="290" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">R2</text>

      <circle cx="92" cy="146" r="19" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="92" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">R3</text>

      <circle cx="290" cy="146" r="19" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="290" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">R4</text>

      <text x="195" y="179" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Never relay iBGP→iBGP ⇒ N(N−1)/2 = 6 (100 routers = 4,950!)
      </text>

      {/* Right: O(N) Route Reflector + IGP Recursive Lookup */}
      <rect x="396" y="8" width="374" height="182" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="583" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Route Reflector (RFC 4456): O(N) Sessions
      </text>

      {/* Hub & Spoke lines */}
      <line x1="454" y1="96" x2="583" y2="74" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="583" y1="74" x2="712" y2="68" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="583" y1="74" x2="712" y2="122" stroke="var(--ok)" strokeWidth="2.4" />

      {/* BR-1 */}
      <circle cx="454" cy="96" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="454" y="93" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">BR-1</text>
      <text x="454" y="106" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">lo0: .1</text>

      {/* Route Reflector */}
      <rect x="536" y="48" width="94" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="583" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">RR</text>
      <text x="583" y="83" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Reflects iBGP</text>

      {/* Clients */}
      <circle cx="712" cy="68" r="18" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="712" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">R2</text>

      <circle cx="712" cy="122" r="18" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="712" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">R3</text>

      {/* IGP recursive lookup box */}
      <rect x="412" y="138" width="342" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="583" y="155" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Loop safety: ORIGINATOR_ID (BR-1) + CLUSTER_LIST [RR-id]
      </text>
      <text x="583" y="171" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Data path: R3 resolves BGP NEXT_HOP (BR-1 loopback) via OSPF/IS-IS!
      </text>
    </svg>
  );
}

function ValleyFreeSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Gao-Rexford valley-free BGP routing illustrating valid customer-provider-peer mountain paths versus forbidden transit valleys between two upstream providers"
    >
      {/* Left: Valid Valley-Free */}
      <rect x="12" y="8" width="370" height="216" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="197" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        ✓ Valid Valley-Free Path (Up → Peer → Down)
      </text>

      {/* Tier-1s */}
      <rect x="52" y="44" width="110" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="107" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Tier-1 P1</text>

      <rect x="232" y="44" width="110" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="287" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Tier-1 P2</text>

      {/* Peering link */}
      <line x1="162" y1="62" x2="232" y2="62" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="197" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        peer ↔ (free)
      </text>

      {/* Customers */}
      <rect x="34" y="138" width="128" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="98" y="161" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Customer C1</text>

      <rect x="232" y="138" width="128" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="296" y="161" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Customer C2</text>

      <line x1="98" y1="138" x2="105" y2="80" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="58" y="112" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">transit ↑</text>

      <line x1="289" y1="80" x2="296" y2="138" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="301" y="112" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">↓ paid</text>

      <text x="197" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Every hop either earns transit revenue
      </text>
      <text x="197" y="209" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        or exchanges peer-customer traffic.
      </text>

      {/* Right: Forbidden Valley */}
      <rect x="398" y="8" width="370" height="216" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="583" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        ✕ Forbidden Valley (Route Leak! Costs Money)
      </text>

      <rect x="430" y="44" width="116" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="488" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Provider P1</text>

      <rect x="620" y="44" width="116" height="36" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="678" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Provider P2</text>

      <rect x="506" y="134" width="154" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="583" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Multi-Homed Cust X</text>
      <text x="583" y="167" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Pays BOTH P1 &amp; P2!</text>

      <line x1="488" y1="80" x2="545" y2="134" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <line x1="621" y1="134" x2="678" y2="80" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <rect x="511" y="96" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="583" y="111" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        P1 ↓ X ↑ P2 (VALLEY!)
      </text>

      <text x="583" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        X must NEVER export P1&apos;s routes to P2 —
      </text>
      <text x="583" y="209" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        or X pays both ISPs to carry their traffic!
      </text>
    </svg>
  );
}

function HijackVsLeakSvg() {
  return (
    <svg
      viewBox="0 0 780 112"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a BGP Prefix Hijack originating an unauthorized more-specific prefix versus a BGP Route Leak keeping the legitimate origin intact while violating valley-free export policy"
    >
      <rect x="8" y="6" width="374" height="100" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="22" y="25" fontSize="11" fontWeight="700" fill="var(--danger)">
        Class 1: Prefix Hijack (Unauthorized Origin + LPM)
      </text>
      <text x="22" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Legit: 208.65.152.0/22 → AS_PATH [..., 36561]
      </text>
      <text x="22" y="62" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Rogue: 208.65.153.0/24 → [..., 17557] (WRONG Origin)
      </text>
      <text x="22" y="80" fontSize="9.2" fill="var(--text-secondary)">
        DFZ accepts up to /24 → Longest Prefix Match
      </text>
      <text x="22" y="95" fontSize="9.2" fill="var(--text-secondary)">
        diverts global traffic straight to the rogue origin!
      </text>

      <rect x="396" y="6" width="376" height="100" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="410" y="25" fontSize="11" fontWeight="700" fill="var(--purple)">
        Class 2: Route Leak (Legit Origin · Valley Violation)
      </text>
      <text x="410" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Origin ASN is VALID! [701, 396531, 33154, 13335]
      </text>
      <text x="410" y="62" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        ISP (33154) ↓ Cust (396531) ↑ Verizon (701)
      </text>
      <text x="410" y="80" fontSize="9.2" fill="var(--text-secondary)">
        Verizon treats leaked route as high-LOCAL_PREF
      </text>
      <text x="410" y="95" fontSize="9.2" fill="var(--text-secondary)">
        customer route → melts tiny customer link!
      </text>
    </svg>
  );
}

function AnycastSvg() {
  return (
    <svg
      viewBox="0 0 780 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="BGP Anycast announcing the same 1.1.1.0/24 prefix from Tokyo, Frankfurt, and Virginia PoPs so BGP steers users and DDoS traffic to the nearest edge"
    >
      {/* Three PoPs announcing same IP */}
      <rect x="18" y="14" width="230" height="72" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="133" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Ashburn PoP (US-East)
      </text>
      <text x="133" y="54" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Announces 1.1.1.0/24 (AS 13335)
      </text>
      <text x="133" y="72" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Handles North America · ~12 ms
      </text>

      <rect x="275" y="14" width="230" height="72" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="390" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Frankfurt PoP (EU)
      </text>
      <text x="390" y="54" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Announces 1.1.1.0/24 (AS 13335)
      </text>
      <text x="390" y="72" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Handles Europe · ~9 ms
      </text>

      <rect x="532" y="14" width="230" height="72" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="647" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Tokyo PoP (Offline / Failover)
      </text>
      <text x="647" y="54" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        BGP WITHDRAW 1.1.1.0/24
      </text>
      <text x="647" y="72" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Traffic drains to nearest live PoP
      </text>

      {/* Users */}
      <rect x="54" y="132" width="158" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="133" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">NYC User</text>
      <text x="133" y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">dst: 1.1.1.1</text>

      <rect x="311" y="132" width="158" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="390" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Berlin User</text>
      <text x="390" y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">dst: 1.1.1.1</text>

      <rect x="568" y="132" width="158" height="46" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="647" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Tokyo User</text>
      <text x="647" y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">reroutes via BGP!</text>

      {/* Arrows */}
      <line x1="133" y1="132" x2="133" y2="88" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="128,92 133,84 138,92" fill="var(--ok)" />

      <line x1="390" y1="132" x2="390" y2="88" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="385,92 390,84 395,92" fill="var(--ok)" />

      <path d="M 605 132 Q 525 106 452 88" fill="none" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="5 3" />
      <polygon points="455,83 446,86 453,93" fill="var(--warn)" />
    </svg>
  );
}

function RpkiAspaPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="RPKI cryptographic pipeline from Regional Internet Registry Trust Anchor to Signed ROA, Relying-Party Validator, RTR protocol, and Border Router ROV table, contrasted with ASPA up-ramp and down-ramp valley-free path verification"
    >
      {/* Top: RPKI ROV Cryptographic Pipeline */}
      <rect x="8" y="6" width="764" height="84" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="22" y="24" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. RPKI (Resource Public Key Infrastructure) → ROA → RTR (RFC 8210) → Border Router ROV Pipeline
      </text>

      <rect x="20" y="34" width="122" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="81" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">RIR Trust Anchor</text>
      <text x="81" y="67" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">ARIN / RIPE / APNIC</text>

      <line x1="142" y1="57" x2="160" y2="57" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="158,52 166,57 158,62" fill="var(--ok)" />

      <rect x="166" y="34" width="174" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="253" y="51" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">Signed ROA</text>
      <text x="253" y="66" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        203.0.112.0/22, max /22 → 15169
      </text>

      <line x1="340" y1="57" x2="358" y2="57" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="356,52 364,57 356,62" fill="var(--ok)" />

      <rect x="364" y="34" width="154" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="441" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">RP Validator</text>
      <text x="441" y="67" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Verifies X.509 off-router</text>

      <line x1="518" y1="57" x2="562" y2="57" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="560,52 568,57 560,62" fill="var(--ok)" />
      <text x="543" y="49" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">RTR</text>

      <rect x="568" y="34" width="192" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="664" y="51" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Border Router ROV</text>
      <text x="664" y="67" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        <tspan fill="var(--ok)" fontWeight="700">Valid</tspan> · <tspan fill="var(--danger)" fontWeight="700">Invalid(DROP)</tspan> · NotFound
      </text>

      {/* Bottom: ASPA Up-Ramp / Down-Ramp Valley-Free Verification */}
      <rect x="8" y="98" width="764" height="92" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="22" y="116" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. ASPA (Autonomous System Provider Authorization): Stopping Route Leaks via Up-Ramp / Down-Ramp Check
      </text>

      {/* Valid mountain */}
      <rect x="20" y="126" width="356" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="198" y="143" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ✓ Valid AS_PATH: Cust ↑ Prov1 ↔ Prov2 ↓ Cust2
      </text>
      <text x="198" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Up-Ramp (signed C→P) · ≤1 peer apex · Down-Ramp (P→C)
      </text>

      {/* Invalid valley */}
      <rect x="392" y="126" width="368" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="576" y="143" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✕ Route Leak: Prov1 ↓ CustX ↑ Prov2 (VALLEY → INVALID!)
      </text>
      <text x="576" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        CustX lists BOTH as providers → valley spotted in O(|path|)!
      </text>
    </svg>
  );
}

function BadGadgetSppSvg() {
  return (
    <svg
      viewBox="0 0 780 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Griffin Shepherd Wilfong Bad Gadget 3-AS Dispute Wheel showing cyclic BGP policy oscillation with no stable routing equilibrium"
    >
      <rect x="10" y="6" width="366" height="170" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="193" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        The 3-AS “Bad Gadget” Dispute Wheel (No Stable Solution)
      </text>

      {/* Destination AS 0 in center */}
      <circle cx="193" cy="102" r="21" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="193" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        AS 0
      </text>

      {/* AS 1 (top), AS 2 (bottom-left), AS 3 (bottom-right) */}
      <circle cx="193" cy="48" r="16" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="193" y="52" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">AS 1</text>

      <circle cx="105" cy="142" r="16" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="105" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">AS 2</text>

      <circle cx="281" cy="142" r="16" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="281" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">AS 3</text>

      {/* Direct spokes to AS 0 */}
      <line x1="193" y1="64" x2="193" y2="81" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="119" y1="134" x2="175" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="267" y1="134" x2="211" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />

      {/* Cyclic preference rim */}
      <line x1="179" y1="58" x2="117" y2="128" stroke="var(--danger)" strokeWidth="2" />
      <line x1="121" y1="142" x2="265" y2="142" stroke="var(--danger)" strokeWidth="2" />
      <line x1="269" y1="128" x2="207" y2="58" stroke="var(--danger)" strokeWidth="2" />

      <text x="131" y="88" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        [1,2,0] ≻ [1,0]
      </text>
      <text x="193" y="160" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        [2,3,0] ≻ [2,0]
      </text>
      <text x="255" y="88" textAnchor="start" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        [3,1,0] ≻ [3,0]
      </text>

      {/* Right panel: Why it oscillates forever */}
      <rect x="388" y="6" width="382" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="579" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Why Arbitrary Rankings Oscillate Forever
      </text>
      <text x="402" y="48" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. AS 1 picks [1, 2, 0] → AS 2 is using [2, 0].
      </text>
      <text x="402" y="67" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. AS 3 wants [3, 1, 2, 0]? Disallowed → picks [3, 0].
      </text>
      <text x="402" y="86" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        3. Seeing [3, 0], AS 2 switches to [2, 3, 0] (≻ [2, 0])!
      </text>
      <text x="402" y="105" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        4. That breaks [1, 2, 0] → AS 1 drops back to [1, 0]!
      </text>
      <text x="402" y="124" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        5. Seeing [1, 0], AS 3 picks [3, 1, 0] → repeat!
      </text>
      <rect x="402" y="136" width="354" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="579" y="154" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        No Dispute Wheel (Gao–Rexford) ⇒ Unique Convergence!
      </text>
    </svg>
  );
}

function BgpRtbhSvg() {
  return (
    <svg
      viewBox="0 0 780 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="BGP Communities tagging and Remotely Triggered Black Hole RTBH dropping DDoS traffic at upstream ISP edge Null0"
    >
      <rect x="10" y="10" width="210" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="115" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Victim AS 64500</text>
      <text x="115" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Target 203.0.113.99/32 flooded</text>
      <rect x="24" y="62" width="182" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="115" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--danger)">Announce 203.0.113.99/32</text>
      <text x="115" y="94" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text)">Comm: 65535:666 (BLACKHOLE)</text>
      <text x="115" y="128" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Also: 3356:80 / NO_EXPORT</text>

      <line x1="220" y1="78" x2="274" y2="78" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="272,73 280,78 272,83" fill="var(--accent)" />
      <text x="250" y="69" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">eBGP</text>

      <rect x="282" y="10" width="252" height="136" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="408" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Upstream ISP Border ASIC</text>
      <text x="408" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Matches Community 65535:666</text>
      <rect x="298" y="62" width="220" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="408" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--danger)">Rewrite NEXT_HOP → Null0</text>
      <text x="408" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text)">Drops DDoS at ISP edge line rate!</text>
      <text x="408" y="128" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Scrub internal communities on ingress!</text>

      <line x1="534" y1="78" x2="574" y2="78" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="572,73 580,78 572,83" fill="var(--ok)" />

      <rect x="582" y="10" width="188" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="676" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Collateral Protection</text>
      <text x="676" y="54" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Customer uplink fiber stays</text>
      <text x="676" y="70" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">uncongested for all other IPs</text>
      <rect x="598" y="86" width="156" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="676" y="103" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">RTBH Trade-off:</text>
      <text x="676" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Victim /32 goes completely dark</text>
    </svg>
  );
}

function BgpFlowSpecUnnumberedSvg() {
  return (
    <svg
      viewBox="0 0 780 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="BGP FlowSpec surgical L3/L4 TCAM filtering compared with BGP Unnumbered RFC 8950 IPv4 NLRI over IPv6 Link-Local NEXT_HOP in Clos datacenters"
    >
      <rect x="10" y="10" width="372" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="196" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        BGP FlowSpec (RFC 8955): Surgical L3/L4 Rules
      </text>
      <rect x="26" y="42" width="340" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="196" y="59" textAnchor="middle" fontSize="8.7" fontWeight="700" className="mono" fill="var(--purple)">
        Match: dst 203.0.113.99/32 + UDP/53 + len &gt; 512 B
      </text>
      <text x="196" y="74" textAnchor="middle" fontSize="8.4" className="mono" fill="var(--text)">
        Action: DROP or Police 1 Mbps (pushed to ASIC TCAM)
      </text>
      <rect x="26" y="94" width="340" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="196" y="110" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Victim HTTPS/443 stays online while UDP flood drops!
      </text>
      <text x="196" y="124" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        TCAM budget: typically a few thousand rules per ASIC
      </text>

      <rect x="398" y="10" width="372" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="584" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        BGP Unnumbered (RFC 8950 / 5549): Zero-Touch Clos
      </text>
      <rect x="414" y="42" width="340" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="584" y="59" textAnchor="middle" fontSize="8.7" fontWeight="700" className="mono" fill="var(--ok)">
        Peer via IPv6 Link-Local RA (fe80::... on eth0/swp1)
      </text>
      <text x="584" y="74" textAnchor="middle" fontSize="8.4" className="mono" fill="var(--text)">
        Announce IPv4 NLRI with IPv6 NEXT_HOP (no /30 or /31!)
      </text>
      <rect x="414" y="94" width="340" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="584" y="110" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Identical switch config across 10,000+ Leaf-Spine links
      </text>
      <text x="584" y="124" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Eliminates manual per-link IPv4 /31 IPAM bookkeeping
      </text>
    </svg>
  );
}

function BgpRibToFibPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 124"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="BGP RIB to Linux kernel fib_trie and switch ASIC TCAM pipeline via Netlink, showing Adj-RIB-In, Loc-RIB best path selection, and Adj-RIB-Out export"
    >
      <rect x="8" y="6" width="764" height="112" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Control Plane Daemon Banner */}
      <text x="24" y="23" fontSize="8.2" fontWeight="800" fill="var(--accent)">
        Control Plane (FRR / BIRD Daemon RAM · ~250–400 MB for full DFZ)
      </text>

      {/* Adj-RIB-In */}
      <rect x="20" y="31" width="146" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="93" y="49" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--accent)">Adj-RIB-In</text>
      <text x="93" y="64" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Raw peer routes + filter</text>

      <line x1="166" y1="53" x2="196" y2="53" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="194,49 202,53 194,57" fill="var(--accent)" />

      {/* Loc-RIB */}
      <rect x="204" y="31" width="166" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="287" y="49" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--ok)">Loc-RIB (Best Path)</text>
      <text x="287" y="64" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">~1M v4 + ~200K v6 winners</text>

      <line x1="370" y1="53" x2="400" y2="53" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="398,49 406,53 398,57" fill="var(--purple)" />

      {/* Adj-RIB-Out */}
      <rect x="408" y="31" width="146" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="481" y="49" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--purple)">Adj-RIB-Out</text>
      <text x="481" y="64" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Valley-free export to peers</text>

      {/* Netlink push down/right to Data Plane */}
      <path d="M 287 75 L 287 96 L 566 96 L 566 78" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="554" y1="53" x2="578" y2="53" stroke="var(--warn)" strokeWidth="1.8" opacity="0" />
      <rect x="336" y="84" width="194" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="433" y="98" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--warn)">
        Linux Netlink (RTM_NEWROUTE)
      </text>

      {/* Data Plane FIB */}
      <rect x="576" y="18" width="184" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="668" y="36" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--warn)">
        Data-Plane FIB (Fast Path)
      </text>
      <rect x="588" y="44" width="160" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="668" y="60" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Host: kernel fib_trie (LPM)
      </text>
      <rect x="588" y="75" width="160" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="668" y="91" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Switch ASIC: TCAM / LPM SRAM
      </text>
    </svg>
  );
}

function BgpDecisionFunnelSvg() {
  return (
    <svg
      viewBox="0 0 780 144"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="RFC 4271 BGP Best-Path Selection Pipeline grouped into Reachability pre-check, Economic Policy Tiers (LOCAL_PREF, AS_PATH, ORIGIN, MED), and Topology Tie-Breakers (eBGP over iBGP, IGP Hot-Potato, Router ID)"
    >
      <rect x="8" y="6" width="764" height="132" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Stage 0 */}
      <rect x="20" y="18" width="142" height="108" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="91" y="36" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--purple)">
        Step 0 · Pre-Check
      </text>
      <text x="91" y="56" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
        Reachable NEXT_HOP
      </text>
      <text x="91" y="74" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Must resolve via IGP
      </text>
      <text x="91" y="88" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        (OSPF/IS-IS); else drop
      </text>
      <text x="91" y="112" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)">
        Reject dead border exits
      </text>

      <line x1="162" y1="72" x2="184" y2="72" stroke="var(--text-muted)" strokeWidth="1.8" />
      <polygon points="182,68 190,72 182,76" fill="var(--text-muted)" />

      {/* Stage 1-4 Policy */}
      <rect x="192" y="18" width="292" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="338" y="36" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--accent)">
        Steps 1–4 · Policy &amp; Path Attributes (Top-Down)
      </text>
      {[
        { y: 45, s: '1. Highest LOCAL_PREF', d: 'Cust 200 > Peer 100 > Prov 50 (AS-wide)', hi: true },
        { y: 65, s: '2. Shortest AS_PATH', d: 'Fewest AS hops (AS-Prepending inflates backup)', hi: false },
        { y: 85, s: '3. Lowest ORIGIN', d: 'i (IGP/network) < e (EGP) < ? (redistributed)', hi: false },
        { y: 105, s: '4. Lowest MED', d: 'Same neighbor AS only (RFC 4271 §9.1.2.2)', hi: false },
      ].map((r) => (
        <g key={r.s}>
          <text x="204" y={r.y + 8} fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="750" fill={r.hi ? 'var(--accent)' : 'var(--text)'}>
            {r.s}
          </text>
          <text x="476" y={r.y + 8} textAnchor="end" fontSize="7.1" fill="var(--text-secondary)">
            {r.d}
          </text>
        </g>
      ))}

      <line x1="484" y1="72" x2="506" y2="72" stroke="var(--text-muted)" strokeWidth="1.8" />
      <polygon points="504,68 512,72 504,76" fill="var(--text-muted)" />

      {/* Stage 5-7 Tie-Breakers */}
      <rect x="514" y="18" width="246" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="637" y="36" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--warn)">
        Steps 5–7 · Topology Tie-Breakers
      </text>
      {[
        { y: 49, s: '5. eBGP over iBGP', d: 'Direct peer > internal relay', hi: false },
        { y: 73, s: '6. Lowest IGP Cost', d: 'Hot-Potato nearest exit!', hi: true },
        { y: 97, s: '7. Lowest Router ID', d: 'Deterministic 32-bit IP tie', hi: false },
      ].map((r) => (
        <g key={r.s}>
          <text x="526" y={r.y + 8} fontSize="7.7" fontFamily="var(--font-mono)" fontWeight="750" fill={r.hi ? 'var(--warn)' : 'var(--text)'}>
            {r.s}
          </text>
          <text x="748" y={r.y + 8} textAnchor="end" fontSize="7.2" fill={r.hi ? 'var(--warn)' : 'var(--text-secondary)'}>
            {r.d}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const routingOspfAndBgpTopic: Topic = {
  id: 'routing-ospf-and-bgp',
  number: '3.2',
  title: 'Intra-Domain Routing (OSPF) & Internet BGP',
  summary:
    'How routers compute shortest paths inside one organization (Distance Vector vs. Link-State OSPF + Dijkstra SPF), how BGP-4 glues 75,000+ Autonomous Systems together using economic valley-free policies and operational communities, and how RPKI ROV & ASPA defend Internet routing.',
  status: 'ready',
  sections: [
    {
      id: 'intra-domain-routing-ospf',
      number: '3.2.1',
      title: 'Autonomous Systems, Distance Vector & Link-State (OSPF / Dijkstra)',
      depth: 'mechanism',
      summary:
        'Why Internet routing splits into Intra-AS (IGP) vs. Inter-AS (EGP), how Distance Vector (Bellman–Ford / RIP) suffers from Count-to-Infinity on 2-node and 3-node cycles, and how Link-State (OSPF / IS-IS) + worked Dijkstra SPF achieves fast, loop-free convergence.',
      prerequisites: [
        'Control Plane vs. Data Plane, RIB/FIB & Longest Prefix Match (Section 3.1.1)',
      ],
      terms: [
        'Autonomous System',
        'ASN',
        'IGP',
        'EGP',
        'Distance Vector',
        'Bellman–Ford',
        'RIP',
        'Count-to-Infinity',
        'Split Horizon',
        'Poison Reverse',
        'Link-State',
        'OSPF',
        'IS-IS',
        'LSA',
        'LSDB',
        'Dijkstra SPF',
        'ECMP',
      ],
      slides: [
        {
          id: 'autonomous-systems-igp-egp',
          title: 'Autonomous Systems (AS): Splitting Routing into Intra-AS vs. Inter-AS',
          subtitle:
            'Running one giant shortest-path algorithm across every router on Earth would collapse under scale — and violate business autonomy.',
          tag: 'Hierarchy',
          takeaway:
            'The Internet partitions into ~75,000+ Autonomous Systems: Intra-AS IGPs optimize link speed inside one organization, while Inter-AS EGP (BGP) enforces business policy between organizations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <AutonomousSystemsSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    Autonomous System (AS) &amp; ASN
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    One administrative network of IP prefixes &amp; routers under a unified policy,
                    identified globally by an <strong>ASN</strong> (<em>Autonomous System Number</em>)
                    — e.g., <strong>Content Org</strong> (Google), <strong>Transit ISP</strong>{' '}
                    (carries others&apos; traffic), or <strong>Eyeball ISP</strong> (serves
                    home/mobile users).
                  </div>
                </div>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                    IGP (Intra-AS) vs. EGP (Inter-AS)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>IGP (Interior Gateway Protocol)</strong> runs <em>inside</em> one
                    trusted AS: <strong>OSPF</strong> (<em>Open Shortest Path First</em>, link-state
                    protocol over IP) or <strong>IS-IS</strong> (<em>Intermediate System to
                    Intermediate System</em>, link-state protocol over Layer 2).{' '}
                    <strong>EGP (Exterior Gateway Protocol)</strong> runs <em>between</em>{' '}
                    competing ASes via <strong>BGP</strong> (<em>Border Gateway Protocol</em> —
                    the Internet&apos;s inter-domain routing protocol).
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Autonomous System', 'ASN', 'IGP', 'EGP'],
          notes: (
            <>
              <p>
                Walk through the three-AS topology above to see how the two routing tiers work
                together:
              </p>
              <ul>
                <li>
                  <strong>Inside Each Box (Intra-AS IGP):</strong> Every AS is an administrative
                  domain identified by its <strong>ASN (Autonomous System Number)</strong> (e.g.,
                  Content Org <code>AS 15169</code>, Transit ISP <code>AS 3356</code>, Eyeball ISP{' '}
                  <code>AS 7922</code>). Inside each box, routers like <code>R1</code>,{' '}
                  <code>R2</code>, and <code>Core</code> belong to the same organization, trust one
                  another, and run an <strong>IGP (Interior Gateway Protocol)</strong> such as{' '}
                  <strong>OSPF (Open Shortest Path First)</strong> or <strong>IS-IS</strong> to
                  minimize pure technical link cost (latency, bandwidth weight).
                </li>
                <li>
                  <strong>Across Dotted Links (Inter-AS EGP / BGP):</strong> Only the green border
                  routers (<code>BR-A</code>, <code>BR-B1</code>, <code>BR-B2</code>,{' '}
                  <code>BR-C</code>) speak an <strong>EGP (Exterior Gateway Protocol)</strong> —
                  exclusively <strong>BGP (Border Gateway Protocol)</strong> on the modern Internet.
                  Competing companies refuse to expose their internal router maps and instead trade
                  reachable IP prefixes governed by <strong>commercial contracts and policy</strong>,
                  not shortest physical distance.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'distance-vector-bellman-ford',
          title: 'Distance Vector (RIP / Bellman–Ford): Routing by Rumor',
          subtitle:
            'Each router only knows its direct link weights and periodically trades summarized distance tables with immediate neighbors.',
          tag: 'Algorithm',
          takeaway:
            'Bellman–Ford converges via local relaxation D_x(y) = min_v { c(x,v) + D_v(y) }, requiring zero global map — RIP (Routing Information Protocol) implements this with hop count capped at ∞ = 16.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
                    4-Node Weighted Topology (Shared with Dijkstra Below)
                  </div>
                  <FourNodeGraphSvg />
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.8rem', borderLeft: '3px solid var(--accent)' }}>
                  <div style={{ marginBottom: '0.3rem' }}>
                    <MathFormula tex="D_x(y) = \min_{v \in N(x)} \{ c(x,v) + D_v(y) \}" />
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <code className="mono">D_x(y)</code> = router <em>x</em>&apos;s min cost to{' '}
                    <em>y</em> · <code className="mono">N(x)</code> = direct neighbors of <em>x</em>{' '}
                    · <code className="mono">c(x,v)</code> = link cost from <em>x</em> to <em>v</em>.
                    <br />
                    <strong>RIP (Routing Information Protocol):</strong> trades vectors every 30 s
                    using hop count (max 15 hops; <strong style={{ color: 'var(--danger)' }}>∞ = 16</strong> = unreachable).
                  </div>
                </div>
              </div>

              <StateTrace
                title="Worked Distance Vector Convergence at Router A (Cost to A, B, C, D)"
                columns={['Destination', "Router A's Best Cost (Next Hop)", 'Update']}
                steps={[
                  {
                    label: 'Round 0: Direct Links Only',
                    summary:
                      'At boot, Router A only knows direct neighbors B (cost 1) and C (cost 7). D is unreachable (∞).',
                    state: {
                      'Dest A': '0 (local)',
                      'Dest B': '1 (via B)',
                      'Dest C': '7 (via C)',
                      'Dest D': '∞ (none)',
                    },
                  },
                  {
                    label: 'Round 1: Hear Vectors from B and C',
                    summary:
                      'B advertises [A:1, B:0, C:2, D:∞]; C advertises [A:7, B:2, C:0, D:1]. A computes A→B→C = 1+2 = 3 (< 7!) and A→C→D = 7+1 = 8.',
                    status: 'ok',
                    state: {
                      'Dest A': '0 (local)',
                      'Dest B': '1 (via B)',
                      'Dest C': '3 (via B)',
                      'Dest D': '8 (via C)',
                    },
                  },
                  {
                    label: 'Round 2: Hear B’s Updated Vector',
                    summary:
                      'In Round 1, B learned D via C at cost 2+1 = 3. Now B advertises D_B(D) = 3. A relaxes A→B→D = 1+3 = 4 (< 8!) — converged to optimal shortest paths!',
                    status: 'ok',
                    state: {
                      'Dest A': '0 (local)',
                      'Dest B': '1 (via B)',
                      'Dest C': '3 (via B)',
                      'Dest D': '4 (via B)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Distance Vector', 'Bellman–Ford', 'RIP'],
          references: [
            {
              label: 'RFC 2453 — RIP Version 2',
              authors: 'G. Malkin',
              venue: 'IETF STD 56',
              year: 1998,
            },
          ],
          notes: (
            <>
              <p>
                Trace Router <code>A</code>&apos;s Bellman–Ford computation step-by-step on the
                4-node graph above using{' '}
                <code>D_x(y) = min_v &#123; c(x,v) + D_v(y) &#125;</code>:
              </p>
              <ol>
                <li>
                  <strong>Round 0 (Direct Links Only):</strong> At startup, Router <code>A</code>{' '}
                  only knows its own attached link costs: <code>B = 1</code>, <code>C = 7</code>,
                  and <code>D = ∞</code> (not directly connected).
                </li>
                <li>
                  <strong>Round 1 (Relax Using Neighbor Vectors):</strong> Neighbors <code>B</code>{' '}
                  and <code>C</code> send their Round-0 vectors. Via <code>B</code>,{' '}
                  <code>A</code> checks <code>c(A,B) + D_B(C) = 1 + 2 = 3</code> — beating direct
                  link <code>7</code>, so <code>A</code> updates <code>Dest C: 3 (via B)</code>.
                  Via <code>C</code>, <code>A</code> hears <code>D_C(D) = 1</code>, giving{' '}
                  <code>7 + 1 = 8</code> to <code>D</code>.
                </li>
                <li>
                  <strong>Round 2 (Second-Hop Propagation):</strong> Meanwhile in Round 1,{' '}
                  <code>B</code> discovered <code>D</code> via <code>C</code> at cost{' '}
                  <code>2 + 1 = 3</code>. When <code>B</code> advertises <code>D_B(D) = 3</code>{' '}
                  in Round 2, <code>A</code> computes <code>1 + 3 = 4 &lt; 8</code> and switches{' '}
                  <code>Dest D</code> to <code>4 (via B)</code> — reaching full optimal convergence.
                </li>
              </ol>
              <p>
                <strong>RIP (Routing Information Protocol)</strong> applies this exact algorithm using
                hop count (broadcasting every 30 s, max 15 hops; <code>16 = ∞</code>). Because each
                router sees only a bare scalar cost — without knowing which path produced it —
                link failures trigger the catastrophic loop shown on the next slide.
              </p>
            </>
          ),
        },
        {
          id: 'count-to-infinity-failure',
          title: 'Why Distance Vector Fails on Outages: Count-to-Infinity',
          subtitle:
            'Because Router B cannot see that Router A’s advertised path to C actually loops back through B itself, link failures create bouncing routing loops.',
          tag: 'Failure Mode',
          fragments: 2,
          takeaway:
            'Distance Vector’s "routing by rumor" makes good news propagate fast, while bad news triggers Count-to-Infinity loops that even Poison Reverse cannot stop on 3-node cycles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CountToInfinitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Mitigation 1: Split Horizon &amp; Poison Reverse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Split Horizon:</strong> Never advertise a route back out the link you
                      learned it from. <strong>Poison Reverse:</strong> Explicitly advertise it back
                      with cost <span className="mono">∞</span> — stopping 2-node ping-pong loops
                      like <span className="mono">A ↔ B</span> instantly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why It Still Breaks on 3-Node Loops (Right Diagram)!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In triangle <span className="mono">A—B—D—A</span>, when{' '}
                      <span className="mono">B—C</span> fails, <span className="mono">A</span> still
                      legitimately advertises <span className="mono">C</span> to{' '}
                      <span className="mono">D</span> (different link!), which advertises it back to{' '}
                      <span className="mono">B</span>! Poison Reverse cannot prevent cycles of
                      length ≥ 3.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Count-to-Infinity', 'Split Horizon', 'Poison Reverse'],
          notes: (
            <>
              <p>
                Walk through both panels in the diagram above to see why &ldquo;routing by rumor&rdquo;
                breaks when a link disappears:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (2-Node Ping-Pong Loop &amp; Poison Reverse):</strong> Before{' '}
                  <code>B—C</code> cuts, <code>A</code> reached <code>C</code> via <code>B</code>{' '}
                  at cost <code>2</code>. The instant <code>B—C</code> breaks, <code>B</code> drops
                  its direct route and hears <code>A</code> still advertising <code>D_A(C) = 2</code>.
                  Blind to the fact that <code>A</code>&apos;s route went through <code>B</code>,{' '}
                  <code>B</code> sets <code>D_B(C) = 1 + 2 = 3</code>, prompting <code>A</code> to
                  update to <code>4</code>, bouncing slowly up to <code>∞ = 16</code>.{' '}
                  <strong>Split Horizon / Poison Reverse</strong> stops this 2-node loop by having{' '}
                  <code>A</code> advertise <code>D_A(C) = ∞</code> back to <code>B</code>.
                </li>
                <li>
                  <strong>Right Panel (3-Node Triangle Breaks Poison Reverse):</strong> In triangle{' '}
                  <code>A—B—D—A</code>, <code>A</code> learned <code>C</code> from <code>B</code>,
                  so <code>A</code> legally advertises <code>C</code> (cost 2) to <code>D</code>{' '}
                  over link <code>A—D</code> (different neighbor!). When <code>B—C</code> cuts,{' '}
                  <code>D</code> still advertises <code>C</code> (cost 3) to <code>B</code>, so{' '}
                  <code>B</code> adopts <code>D</code> (cost 4) and creates a 3-hop forwarding loop.
                </li>
              </ol>
              <Callout kind="invariant" title="Two Classic Fixes — Defining Modern Routing">
                Computer networking solved Count-to-Infinity in two completely different ways:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Intra-AS (OSPF / IS-IS):</strong> Abandon rumors entirely — flood every
                    router&apos;s direct links so everyone holds the full graph (<strong>Link-State</strong>).
                  </li>
                  <li>
                    <strong>Inter-AS (BGP-4):</strong> Keep vector exchanges, but attach the full
                    ordered list of ASes traversed (<code>AS_PATH</code>) so any router immediately
                    spots and drops its own ASN (<strong>Path-Vector</strong>)!
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'link-state-ospf-dijkstra',
          title: 'Link-State Routing (OSPF / IS-IS): Hello Discovery, LSA Flooding & Areas',
          subtitle:
            'Instead of trading secondhand rumors, every router floods its own direct neighbor links so all routers share an identical topology map.',
          tag: 'Production IGP',
          fragments: 2,
          takeaway:
            'OSPF (Open Shortest Path First) and IS-IS reliably flood Link-State Advertisements (LSAs) into an identical LSDB and isolate scale via hierarchical Areas around Backbone Area 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <LinkStateAreasSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. Hello Adjacency &amp; Originated LSA Flooding
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Routers discover direct neighbors via periodic <code>Hello</code> packets,
                      then reliably flood an <strong>originated LSA</strong> (Link-State
                      Advertisement, with optional hop-by-hop MD5/HMAC-SHA packet authentication,
                      RFC 5709) listing their direct links into every router&apos;s{' '}
                      <strong>LSDB (Link-State Database)</strong>. Link cuts converge in ms!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      2. OSPF vs. IS-IS in Production
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>OSPF</strong> (<em>Open Shortest Path First</em>, RFC 2328, IP
                      protocol 89) dominates enterprises; <strong>IS-IS</strong> (<em>Intermediate
                      System to Intermediate System</em>, runs directly over L2 Ethernet frames)
                      dominates Tier-1 ISPs because its extensible <strong>TLV</strong>{' '}
                      (Type-Length-Value) fields carry IPv4 + IPv6 cleanly in one daemon.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Link-State', 'OSPF', 'IS-IS', 'LSA', 'LSDB', 'OSPF Areas'],
          references: [
            {
              label: 'RFC 2328 — OSPF Version 2',
              authors: 'J. Moy',
              venue: 'IETF STD 54',
              year: 1998,
            },
            {
              label: 'RFC 5709 — OSPFv2 HMAC-SHA Cryptographic Authentication',
              authors: 'M. Bhatia, V. Manral, M. Fanto, R. White, M. Barnes, T. Li, R. Atkinson',
              venue: 'IETF',
              year: 2009,
            },
          ],
          notes: (
            <>
              <p>
                Walk through both panels of the Link-State diagram above:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (Reliable LSA Flooding → Identical LSDB):</strong> Routers
                  first discover neighbors with periodic <code>Hello</code> packets, then each
                  router originates a <strong>Link-State Advertisement (LSA)</strong> describing{' '}
                  <em>only its own directly attached links</em> — e.g., <code>LSA(B)</code> lists{' '}
                  <code>A(1), C(2)</code> with sequence number <code>42</code>. Every router floods
                  received LSAs reliably across the area so <code>A</code>, <code>B</code>, and{' '}
                  <code>C</code> hold 100% identical <strong>LSDBs</strong>. When link{' '}
                  <code>B—C</code> fails, <code>B</code> floods <code>Seq# 43</code> omitting{' '}
                  <code>C</code>, and every router deletes edge <code>B—C</code> immediately —
                  eliminating Count-to-Infinity completely.
                </li>
                <li>
                  <strong>Right Panel (Scaling via Hierarchical OSPF Areas):</strong> Flooding LSAs
                  and re-running Dijkstra across 10,000 routers on every link flap would overload
                  CPUs. Partitioning into <strong>Areas</strong> connected via{' '}
                  <strong>Area Border Routers (ABRs)</strong> to backbone <strong>Area 0</strong>{' '}
                  keeps local link flaps inside Area 1 or Area 2 while ABRs inject compact CIDR
                  summaries across Area 0.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'dijkstra-spf-worked-trace',
          title: 'Worked Dijkstra SPF Trace: From Identical LSDB to Loop-Free FIB',
          subtitle:
            'Run Dijkstra’s Shortest-Path First (SPF) algorithm step-by-step on Router A’s LSDB using the exact same 4-node graph from Bellman–Ford.',
          tag: 'Worked Algorithm',
          takeaway:
            'Every OSPF router runs Dijkstra in O((V+E) log V) with a min-heap over the identical LSDB, popping the closest unvisited node into N′ and installing all equal-cost ties as ECMP FIB next-hops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'center' }}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.15rem' }}>
                    Resulting Shortest-Path Tree (SPT) from A (Green Edges)
                  </div>
                  <FourNodeGraphSvg highlightSpt />
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.8rem', borderLeft: '3px solid var(--ok)' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>Complexity:</strong> <MathFormula tex="O((V+E)\log V)" /> using a binary
                    min-heap (requires non-negative link weights — e.g.,{' '}
                    <span className="mono">100G → cost 1, 10G → cost 10</span>).
                    <br />
                    <strong>ECMP (Equal-Cost Multi-Path):</strong> If two paths tie for minimum cost,
                    OSPF installs <em>both</em> next-hops into the FIB and hashes flows across them!
                  </div>
                </div>
              </div>

              <StateTrace
                title="Worked Dijkstra SPF Execution at Router A (LSDB → Priority Queue → FIB)"
                columns={['Algorithm Variable', 'Current Value', 'Change']}
                steps={[
                  {
                    label: 'Init: Seed Source A into Visited Set N′',
                    summary:
                      'Router A reads the full LSDB locally (zero extra packets!). Set D(A)=0, initialize direct neighbors B=1 (via B) and C=7 (via C), D=∞.',
                    state: {
                      'Visited Set N′': '{ A }',
                      'Tentative D(B)': '1 (next-hop B)',
                      'Tentative D(C)': '7 (next-hop C)',
                      'Tentative D(D)': '∞ (none)',
                    },
                  },
                  {
                    label: 'Step 1: Pop Min Unvisited Node B (Cost 1)',
                    summary:
                      'B has the smallest tentative distance (1). Lock B into N′ and relax B’s neighbor C: 1 + 2 = 3 < 7! Update D(C) = 3 via B.',
                    status: 'ok',
                    state: {
                      'Visited Set N′': '{ A, B }',
                      'Tentative D(B)': '1 (FINAL · via B)',
                      'Tentative D(C)': '3 (improved! via B)',
                      'Tentative D(D)': '∞ (none)',
                    },
                  },
                  {
                    label: 'Step 2: Pop Min Unvisited Node C (Cost 3)',
                    summary:
                      'C is now the smallest unvisited node (3). Lock C into N′ and relax C’s neighbor D: 3 + 1 = 4 < ∞! Update D(D) = 4 via B (inherited first hop).',
                    status: 'ok',
                    state: {
                      'Visited Set N′': '{ A, B, C }',
                      'Tentative D(B)': '1 (FINAL · via B)',
                      'Tentative D(C)': '3 (FINAL · via B)',
                      'Tentative D(D)': '4 (improved! via B)',
                    },
                  },
                  {
                    label: 'Step 3: Pop D (Cost 4) → Compile Loop-Free FIB',
                    summary:
                      'Lock D into N′. All nodes finalized! Router A compiles its SPT into FIB rows: B → via B, C → via B, D → via B (ignoring the expensive A—C cost-7 link).',
                    status: 'ok',
                    state: {
                      'Visited Set N′': '{ A, B, C, D } (DONE)',
                      'FIB Dest B': 'next-hop B (cost 1)',
                      'FIB Dest C': 'next-hop B (cost 3)',
                      'FIB Dest D': 'next-hop B (cost 4)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Dijkstra SPF', 'LSDB', 'SPT', 'ECMP', 'FIB'],
          references: [
            {
              label: 'A Note on Two Problems in Connexion with Graphs',
              authors: 'E. W. Dijkstra',
              venue: 'Numerische Mathematik',
              year: 1959,
            },
          ],
          notes: (
            <>
              <p>
                Follow the <code>StateTrace</code> above step-by-step on the shared 4-node graph
                from Bellman–Ford:
              </p>
              <ol>
                <li>
                  <strong>Init:</strong> Lock source <code>A</code> into visited set{' '}
                  <code>N′ = &#123;A&#125;</code> and seed direct neighbor costs from the LSDB:{' '}
                  <code>D(B)=1</code>, <code>D(C)=7</code>, <code>D(D)=∞</code>.
                </li>
                <li>
                  <strong>Steps 1–3 (Greedy Min-Heap Pop &amp; Relax):</strong> Pop the smallest
                  unvisited node <code>B (1)</code> and relax edge <code>B—C</code>:{' '}
                  <code>1 + 2 = 3 &lt; 7</code>, improving <code>D(C)</code> to <code>3 via B</code>.
                  Next pop <code>C (3)</code> and relax <code>C—D</code>:{' '}
                  <code>3 + 1 = 4 &lt; ∞</code>, setting <code>D(D) = 4 via B</code> (inheriting{' '}
                  <code>C</code>&apos;s first hop). Finally pop <code>D (4)</code> and compile the
                  green Shortest-Path Tree (SPT) into the FIB, ignoring the costly <code>A—C</code>{' '}
                  (<code>7</code>) link.
                </li>
              </ol>
              <p>
                Both Bellman–Ford and Dijkstra yield identical optimal costs (<code>B:1, C:3, D:4</code>),
                but Dijkstra runs locally on Router A&apos;s CPU in microseconds from a synchronized
                LSDB instead of trading multi-round neighbor rumors.
              </p>
              <Callout kind="production" title="ECMP Hashing & Flow Affinity">
                When two paths have equal OSPF cost (e.g., dual 100G spine links), routers install
                both next-hops as <strong>ECMP</strong> and hash each packet&apos;s 5-tuple{' '}
                <code>(SrcIP, DstIP, Proto, SrcPort, DstPort)</code> (or IPv6 Flow Label) rather
                than round-robin per packet — keeping all packets of one TCP connection on the same
                link so they don&apos;t arrive out of order!
              </Callout>
            </>
          ),
        },
        {
          id: 'igp-check',
          title: 'Retrieval Check: Distance Vector vs. Link-State Convergence',
          subtitle: 'Predict how RIP (with Poison Reverse) and OSPF behave on a 3-router triangle link failure.',
          tag: 'Retrieval Check',
          takeaway:
            'Poison Reverse only prevents 2-hop ping-pong loops; Link-State protocols eliminate Count-to-Infinity completely by flooding ground-truth link states.',
          visual: (
            <CheckQuestion
              scenario={`Topology: Three routers A, B, D form a triangle (all edges cost 1). Router B has a direct link (cost 1) to subnet C.\nAt t = 0, the link B—C physically cuts.`}
              prompt="How does Distance Vector (RIP with Poison Reverse) compare to Link-State (OSPF) immediately after B—C cuts?"
              options={[
                {
                  id: 'a',
                  label: 'RIP enters Count-to-Infinity on the 3-node loop, while OSPF floods one LSA and converges',
                  detail: 'Poison Reverse cannot prevent cycles of length ≥ 3; OSPF routers see the exact broken edge in their LSDB',
                },
                {
                  id: 'b',
                  label: 'Poison Reverse stops all multi-hop loops, so RIP and OSPF converge in one message round',
                  detail: 'Both discover C is unreachable in one round',
                },
                {
                  id: 'c',
                  label: 'OSPF enters Count-to-Infinity because Dijkstra loops forever on disconnected graphs',
                  detail: 'Dijkstra loops forever when a node is unreachable',
                },
                {
                  id: 'd',
                  label: 'Neither routing protocol detects the cut until forwarded packets drop at IPv4 TTL zero',
                  detail: 'Routing protocols rely on data-plane TTL expiry',
                },
              ]}
              correctId="a"
              explanation="Before the cut, A and D both reached C via B (cost 2), and A advertised C (cost 2) to D (not violating Split Horizon on A—D!). When B—C fails, B sees D advertising C at cost 2 and adopts D as its new next-hop (cost 3), kicking off a 3-node Count-to-Infinity loop! In OSPF, B simply floods a new LSA removing link B—C; every router deletes that edge from its LSDB and runs Dijkstra to immediately mark C unreachable."
            />
          ),
          terms: ['Count-to-Infinity', 'Poison Reverse', 'OSPF', 'LSA'],
          notes: (
            <>
              <p>
                Trace both protocols step-by-step right after link <code>B—C</code> breaks:
              </p>
              <ul>
                <li>
                  <strong>Why RIP with Poison Reverse still loops:</strong> Before the failure,{' '}
                  <code>A</code> and <code>D</code> reached subnet <code>C</code> through{' '}
                  <code>B</code> at cost <code>2</code>. Because <code>A</code> and <code>D</code>{' '}
                  are connected by edge <code>A—D</code> (not the link toward <code>B</code>), Split
                  Horizon does not block <code>A</code> from advertising <code>C</code> to{' '}
                  <code>D</code>. Once <code>B—C</code> cuts, <code>D</code> still holds a stale
                  cost-2/3 entry via <code>A</code> and advertises it to <code>B</code> — causing{' '}
                  <code>B</code> to route toward <code>D → A → B</code> in a 3-node Count-to-Infinity
                  loop!
                </li>
                <li>
                  <strong>Why OSPF converges in one LSA flood:</strong> <code>B</code> originates an
                  updated LSA deleting edge <code>B—C</code>. Every router removes that edge from
                  its identical LSDB, re-runs Dijkstra, and marks <code>C</code> unreachable
                  immediately. This is why Link-State (OSPF / IS-IS) replaced RIP in production
                  backbones.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'bgp-internals-and-policy',
      number: '3.2.2',
      title: 'BGP-4: Internet Inter-Domain Routing, Policy, Decision & Operations',
      depth: 'internals',
      summary:
        'How BGP-4 glues 75,000+ Autonomous Systems together over TCP port 179, why iBGP requires full mesh or Route Reflectors, how Gao–Rexford valley-free policies and Best-Path tie-breakers select routes, and how Communities, RTBH, FlowSpec, and BGP Unnumbered run modern networks.',
      prerequisites: [
        'CIDR, Longest Prefix Match (Section 3.1.1)',
        'Autonomous Systems & OSPF/IS-IS IGPs (Section 3.2.1)',
      ],
      terms: [
        'BGP-4',
        'Path-Vector',
        'NLRI',
        'Loc-RIB',
        'AS_PATH',
        'eBGP',
        'iBGP',
        'iBGP Split-Horizon',
        'Route Reflector',
        'Settlement-Free Peering',
        'Transit',
        'Tier-1 ISP',
        'Valley-Free Routing',
        'LOCAL_PREF',
        'MED',
        'Hot-Potato Routing',
        'BGP Communities',
        'RTBH',
        'BGP FlowSpec',
        'BGP Unnumbered',
      ],
      slides: [
        {
          id: 'bgp-path-vector-architecture',
          title: 'BGP-4: Path-Vector Routing Over TCP Port 179 & RIB Pipeline',
          subtitle:
            'BGP (RFC 4271) is the single protocol holding the global Internet together — using Path-Vector advertisements so networks stay loop-free without exposing internal topology.',
          tag: 'Protocol Architecture',
          fragments: 2,
          takeaway:
            'BGP exchanges CIDR NLRI prefixes + full AS_PATH attributes over persistent TCP port 179 sessions, flowing through Adj-RIB-In → Loc-RIB (best path → FIB) → Adj-RIB-Out.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.8rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Anatomy of a BGP UPDATE Message (Prefix + Path Attributes)
                </div>
                <div
                  className="mono"
                  style={{
                    padding: '0.45rem 0.7rem',
                    borderRadius: 6,
                    background: 'var(--bg-code)',
                    fontSize: '0.77rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.7rem',
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--ok)' }}>NLRI (Prefix):</strong> 203.0.112.0/22
                  </span>
                  <span>
                    <strong style={{ color: 'var(--accent)' }}>AS_PATH:</strong> [3356, 174, 15169]
                  </span>
                  <span>
                    <strong style={{ color: 'var(--purple)' }}>NEXT_HOP:</strong> 198.51.100.1
                  </span>
                  <span>
                    <strong style={{ color: 'var(--warn)' }}>LOCAL_PREF:</strong> 200{' '}
                    <span style={{ color: 'var(--text-muted)' }}>(iBGP-only; stripped on eBGP)</span>
                  </span>
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  <strong>NLRI</strong> = Network Layer Reachability Information (announced CIDR
                  prefix). Higher <code>LOCAL_PREF</code> = preferred inside one AS. Below:{' '}
                  <strong>FRR</strong> (Free Range Routing) / <strong>BIRD</strong> daemons program
                  full <strong>DFZ</strong> (Default-Free Zone — core Internet tables with no{' '}
                  <code>0.0.0.0/0</code> default) routes into the fast-path FIB.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Path-Vector? (Instant Loop Prevention)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each AS prepends its own ASN to <code>AS_PATH</code> before exporting across
                      AS borders (<strong>eBGP</strong> — External BGP, next slide). If{' '}
                      <code>AS 3356</code> sees its own ASN already inside <code>AS_PATH</code>, it{' '}
                      <strong>immediately discards it</strong> — zero Count-to-Infinity and zero
                      leaked internal OSPF maps!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Persistent TCP Port 179 (Incremental Updates)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      BGP runs over reliable <strong>TCP port 179</strong> so after an initial table
                      dump (~1M IPv4 + ~200K IPv6 prefixes), peers send only incremental changes via
                      4 messages: <code>OPEN</code>, <code>UPDATE</code> (announce/withdraw),{' '}
                      <code>KEEPALIVE</code>, and <code>NOTIFICATION</code> (error teardown).
                    </p>
                  </div>
                </Fragment>
              </div>

              <BgpRibToFibPipelineSvg />
            </div>
          ),
          terms: ['BGP-4', 'Path-Vector', 'NLRI', 'AS_PATH', 'NEXT_HOP', 'Loc-RIB', 'Linux Netlink', 'fib_trie'],
          references: [
            {
              label: 'RFC 4271 — A Border Gateway Protocol 4 (BGP-4)',
              authors: 'Y. Rekhter, T. Li, S. Hares',
              venue: 'IETF',
              year: 2006,
            },
          ],
          notes: (
            <>
              <p>
                Notice why BGP cannot use Link-State (OSPF): flooding the internal router graph of
                75,000+ Autonomous Systems (millions of links) globally is both computationally
                impossible and commercially unacceptable — Verizon will never hand AT&amp;T its
                private fiber map. And BGP cannot use plain Distance Vector because Count-to-Infinity
                across the planet would break global routing constantly.
              </p>
              <p>
                Today&apos;s global IPv4 Default-Free Zone (DFZ) table holds roughly{' '}
                <strong>~950,000–1,000,000+</strong> active CIDR prefixes (and ~200,000+ IPv6
                prefixes). Keeping <code>Adj-RIB-In</code>, <code>Loc-RIB</code>, and{' '}
                <code>Adj-RIB-Out</code> logically separated lets each router apply per-neighbor
                import/export policies cleanly without losing candidate backup routes.
              </p>
              <Callout kind="production" title="From BGP RIB Daemon to Linux Kernel fib_trie & Switch ASIC TCAM">
                Control-plane daemons (<strong>FRRouting</strong> / <strong>BIRD</strong>) store full{' '}
                <code>Adj-RIB-In</code>/<code>Loc-RIB</code> tables in host RAM (~250–400 MB per full
                peer view), run the best-path decision process, and push ONLY the winning{' '}
                <code>Loc-RIB</code> entries over <strong>Linux Netlink</strong> sockets (
                <code>RTM_NEWROUTE</code>) into the kernel&apos;s compressed LPM radix tree (
                <code>fib_trie</code>) — or via switch SDK/SAI into merchant-silicon{' '}
                <strong>TCAM/LPM SRAM</strong> (~64–128 MB FIB capacity on peering routers; cheaper
                datacenter ToRs cap at ~128K–256K routes and rely on default routes instead of full DFZ!).
              </Callout>
            </>
          ),
        },
        {
          id: 'ebgp-vs-ibgp-route-reflectors',
          title: 'eBGP vs. iBGP: Why Internal BGP Needs Full Mesh or Route Reflectors',
          subtitle:
            'Once border router BR-1 learns an external route via eBGP, how do all other routers inside the same AS learn about it without creating internal loops?',
          tag: 'Internal Architecture',
          fragments: 2,
          takeaway:
            'Because iBGP does not modify AS_PATH, routers enforce iBGP Split-Horizon (never relay iBGP→iBGP), requiring either an O(N²) full mesh or O(N) Route Reflectors (RFC 4456) plus IGP recursive NEXT_HOP lookup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <IbgpMeshVsRrSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem', textTransform: 'none' }}>
                      eBGP (External BGP) vs. iBGP (Internal BGP)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>eBGP (External BGP)</strong> connects <em>different</em> ASNs (1-hop{' '}
                      <code>TTL=1</code>, prepends local ASN to <code>AS_PATH</code>, sets{' '}
                      <code>NEXT_HOP</code>). <strong>iBGP (Internal BGP)</strong> distributes
                      routes inside the <em>same</em> ASN without touching <code>AS_PATH</code> — so
                      Split-Horizon bans relaying iBGP→iBGP!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      Loopback IPs, ORIGINATOR_ID &amp; CLUSTER_LIST
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      iBGP peers over stable virtual <strong>loopback IPs</strong> (reachable via
                      OSPF/IS-IS even if 1 physical link flaps). Route Reflectors stamp{' '}
                      <code>ORIGINATOR_ID</code> (origin router ID) &amp; <code>CLUSTER_LIST</code>{' '}
                      (traversed RR IDs) so any RR drops reflected loops instantly.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['eBGP', 'iBGP', 'iBGP Split-Horizon', 'Route Reflector', 'ORIGINATOR_ID', 'CLUSTER_LIST'],
          references: [
            {
              label: 'RFC 4456 — BGP Route Reflection: An Alternative to Full Mesh Internal BGP (IBGP)',
              authors: 'T. Bates, E. Chen, R. Chandra',
              venue: 'IETF',
              year: 2006,
            },
            {
              label: 'RFC 7938 — Use of BGP for Routing in Large-Scale Data Centers',
              authors: 'P. Lapukhov, A. Premji, J. Mitchell',
              venue: 'IETF',
              year: 2016,
            },
          ],
          notes: (
            <>
              <p>
                A classic Staff interview question: <em>&ldquo;Why do we run BOTH OSPF/IS-IS AND iBGP
                inside a large ISP?&rdquo;</em>
              </p>
              <Callout kind="invariant" title="Division of Labor: IGP + iBGP">
                Never inject 1,000,000 external Internet BGP routes into OSPF — flooding LSA updates
                for global Internet flaps would crush OSPF&apos;s Dijkstra SPF engine! Instead:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>IGP (OSPF/IS-IS)</strong> carries <em>only internal router loopback IPs</em>{' '}
                    (hundreds of routes) so every router knows the shortest internal path to every
                    border router.
                  </li>
                  <li>
                    <strong>iBGP</strong> carries the 1,000,000 external Internet prefixes, pointing
                    each prefix&apos;s <code>NEXT_HOP</code> to the egress border router&apos;s
                    loopback IP (resolved recursively via the IGP!).
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="Staff+ Datacenter & AI Fabric Bridge: eBGP in Clos Networks (RFC 7938)">
                Hyperscalers (Meta, AWS, Microsoft) and massive AI GPU training fabrics often skip
                OSPF/IS-IS inside the datacenter completely and run <strong>pure eBGP</strong>{' '}
                (RFC 7938) on every Leaf-Spine Clos switch using private 32-bit ASNs! Why? Because
                eBGP stops link-flap flooding blast radius cleanly at switch boundaries, provides
                trivial per-tier ECMP control, and avoids L2/IGP scaling cliffs (cross-ref Ch 7).
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-stable-paths-bad-gadget',
          title: 'Formal BGP Convergence: The Stable Paths Problem & “Bad Gadgets”',
          subtitle:
            'Because BGP allows arbitrary local route rankings, unconstrained policies can oscillate forever without converging—and checking stability is NP-complete.',
          tag: 'Formal Theory',
          takeaway:
            'Griffin, Shepherd & Wilfong (2002) formalized BGP as the Stable Paths Problem (SPP): a 3-AS Bad Gadget dispute wheel oscillates indefinitely, and Gao–Rexford proves no dispute wheel can exist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <BadGadgetSppSvg />
              <Derivation
                title="Stable Paths Problem (SPP) & Convergence Theorems (Griffin, Shepherd & Wilfong, 2002)"
                revealAllByDefault
                steps={[
                  {
                    label: '1. Formal SPP Model: Permitted Paths + Local Preference Ranking λᵤ(P)',
                    tex: '\\text{SPP} = (G=(V,E),\\; \\mathcal{P}_u,\\; \\{\\lambda_u\\}), \\qquad \\text{AS } u \\text{ picks } \\arg\\max_{P \\in \\text{choices}_u} \\lambda_u(P)',
                    note: 'Each AS u independently ranks permitted paths to origin AS 0 and selects the highest-ranked path offered by its neighbors—even if that ranking violates shortest-path monotonicity.',
                  },
                  {
                    label: '2. Complexity & Sufficient Stability Condition (Dispute Wheel Theorem)',
                    tex: '\\text{SPP Solvability} \\in \\mathbf{NP\\text{-}complete}; \\qquad \\text{No Dispute Wheel} \\implies \\text{Unique Stable Solution}',
                    note: 'Testing whether arbitrary BGP policies converge is NP-complete; conversely, absence of any cyclic Dispute Wheel guarantees global convergence from any initial state.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Stable Paths Problem (SPP)', 'Bad Gadget', 'Dispute Wheel'],
          references: [
            {
              label: 'The Stable Paths Problem and Interdomain Routing',
              authors: 'T. G. Griffin, F. B. Shepherd, G. Wilfong',
              venue: 'IEEE/ACM Transactions on Networking, Vol. 10, No. 2, pp. 232–243',
              year: 2002,
              note: 'Proved NP-completeness of BGP policy convergence and introduced Dispute Wheels.',
            },
          ],
          notes: (
            <>
              <p>
                Walk through the <strong>Bad Gadget</strong> dispute wheel on the left and the
                5-step oscillation loop on the right:
              </p>
              <ol>
                <li>
                  <strong>Cyclic Policy Preferences:</strong> Unlike OSPF, where every router
                  minimizes the same additive metric, BGP allows each AS <code>u</code> to set
                  arbitrary local preference rankings <code>λᵤ(P)</code>. In the 3-AS wheel,{' '}
                  <code>AS 1</code> prefers routing clockwise via <code>AS 2</code> (
                  <code>[1,2,0] ≻ [1,0]</code>), <code>AS 2</code> prefers via <code>AS 3</code>,
                  and <code>AS 3</code> prefers via <code>AS 1</code>.
                </li>
                <li>
                  <strong>Why Convergence Fails (Steps 1–5):</strong> Suppose <code>AS 1</code>{' '}
                  picks <code>[1,2,0]</code> while <code>AS 2</code> uses direct <code>[2,0]</code>.
                  <code>AS 3</code> cannot use <code>[3,1,2,0]</code> (disallowed) so it settles
                  for <code>[3,0]</code>. Seeing <code>[3,0]</code>, <code>AS 2</code> switches to{' '}
                  <code>[2,3,0]</code>, which breaks <code>AS 1</code>&apos;s path, forcing{' '}
                  <code>AS 1</code> back to <code>[1,0]</code> — which lets <code>AS 3</code>{' '}
                  grab <code>[3,1,0]</code>, repeating forever!
                </li>
              </ol>
              <Callout kind="invariant" title="Bridge to Gao–Rexford (Next Slide)">
                Griffin, Shepherd &amp; Wilfong (2002) proved that testing general SPP solvability
                is <strong>NP-complete</strong>, and absence of any Dispute Wheel guarantees a
                unique stable solution. Why doesn&apos;t the real Internet oscillate? Because
                commercial economics (<strong>Gao–Rexford, 2001</strong>: Customer &gt; Peer &gt;
                Provider + Valley-Free export on an acyclic customer–provider DAG) strictly forbids
                Dispute Wheels!
              </Callout>
            </>
          ),
        },
        {
          id: 'gao-rexford-valley-free-policy',
          title: 'Internet Economics: Gao–Rexford Valley-Free Business Policies',
          subtitle:
            'BGP is not a shortest-path protocol — it is a programmable economic policy engine where money always outranks hop count.',
          tag: 'Economic Policy',
          takeaway:
            'Gao–Rexford policy guarantees global BGP stability without central coordination: prefer Customer > Peer > Provider routes (LOCAL_PREF), and never transit free traffic between two providers or peers (Valley-Free).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.77rem' }}>
                <span>
                  <strong>Three Commercial Roles:</strong> <strong>Transit</strong> = customer pays
                  provider for full Internet reachability ·{' '}
                  <strong>Settlement-Free Peering</strong> = two peers exchange <em>customer-only</em>{' '}
                  traffic for free · <strong>Tier-1 ISP</strong> = top-tier transit-free backbone
                  reaching the whole Internet via peering alone.
                </span>
              </div>
              <ValleyFreeSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    Rule 1: Import Preference (LOCAL_PREF)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Customer (200) &gt; Peer (100) &gt; Provider (50)</strong>. Always send
                    traffic toward a paying customer (even with longer <code>AS_PATH</code>!) before
                    a free peer, using a paid upstream provider only as a last resort.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                    Rule 2: Export Policy (Valley-Free)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Export <strong>Customer</strong> routes to <em>everyone</em> (customers, peers,
                    providers). Export <strong>Peer</strong> and <strong>Provider</strong> routes{' '}
                    <em>ONLY to your paying customers</em> — never between two peers or two
                    providers!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Transit', 'Settlement-Free Peering', 'Tier-1 ISP', 'Valley-Free Routing', 'LOCAL_PREF'],
          references: [
            {
              label: 'Stable Internet Routing Without Global Coordination',
              authors: 'L. Gao, J. Rexford',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 2001,
            },
          ],
          notes: (
            <>
              <p>
                In theory, arbitrary conflicting BGP policies across autonomous networks can cause
                permanent route oscillations (BGP divergence, known as <em>&ldquo;Bad Gadgets&rdquo;</em>).
                In a landmark 2001 paper, <strong>Lixin Gao and Jennifer Rexford</strong> proved a
                remarkable theorem: as long as the global provider–customer hierarchy has no cycles
                and ISPs follow commercially rational <strong>Customer &gt; Peer &gt; Provider</strong>{' '}
                preferences and <strong>Valley-Free</strong> export filters, BGP is{' '}
                <em>mathematically guaranteed to converge to a unique stable routing state</em>{' '}
                without any central Internet authority!
              </p>
              <Callout kind="pitfall" title="When Valley-Free Breaks → A Route Leak!">
                If a multi-homed customer accidentally misconfigures its BGP export filter and
                advertises routes learned from Provider P1 back out to Provider P2, it creates a{' '}
                <strong>valley</strong>. Because P2 sees a &ldquo;customer&rdquo; route (highest{' '}
                <code>LOCAL_PREF</code>!), P2 sucks massive global traffic down into the tiny
                customer&apos;s links — instantly melting the customer and blackholing victims
                (exactly what happened in the 2019 Verizon/Cloudflare outage).
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-best-path-decision',
          title: 'The BGP Best-Path Selection Pipeline (RFC 4271 Tie-Breaker Cascade)',
          subtitle:
            'When a router receives multiple BGP announcements for the EXACT SAME prefix, it evaluates attributes strictly top-to-bottom until one winner remains.',
          tag: 'Decision Process',
          fragments: 2,
          takeaway:
            'After verifying NEXT_HOP reachability via IGP (Step 0), BGP compares SAME-prefix routes via LocalPref → AS_PATH → Origin → MED → eBGP > iBGP → IGP cost → Router ID; across DIFFERENT prefix lengths, LPM always wins first!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <BgpDecisionFunnelSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.78rem', height: '100%' }}>
                    <span>
                      <strong>MED &amp; Hot-Potato vs. Cold-Potato:</strong> Step 4{' '}
                      <strong>MED</strong> (<em>Multi-Exit Discriminator</em> — optional hint to a
                      neighbor AS on which ingress link to pick) ties only within the same neighbor
                      AS. Step 6 (<strong>Hot-Potato</strong>) dumps traffic to peers early to save
                      ISP fiber cost, whereas content giants keep traffic on their own WAN (
                      <strong>Cold-Potato</strong>) for predictable latency.
                    </span>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.78rem', height: '100%' }}>
                    <span>
                      <strong>CRITICAL INVARIANT:</strong> Steps 0–7 ONLY compare routes for the{' '}
                      <em>exact same prefix</em>! At forwarding time, a more-specific{' '}
                      <code className="mono">/24</code> ALWAYS beats a <code className="mono">/22</code>{' '}
                      via LPM — regardless of <code className="mono">LOCAL_PREF</code> or{' '}
                      <code className="mono">AS_PATH</code>!
                    </span>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['LOCAL_PREF', 'AS_PATH', 'MED', 'Hot-Potato Routing', 'Longest Prefix Match'],
          references: [
            {
              label: 'RFC 4271 — Section 9.1: Decision Process',
              authors: 'Y. Rekhter, T. Li, S. Hares',
              venue: 'IETF',
              year: 2006,
            },
          ],
          notes: (
            <>
              <p>
                Notice why Step 1 (<code>LOCAL_PREF</code>) beats Step 2 (<code>AS_PATH</code>): an
                ISP will happily take a 5-hop path through a paying customer rather than a 1-hop path
                through an upstream provider it has to pay per Gbps! (Vendor routers like Cisco/FRR
                also add a local router-only <code>Weight</code> attribute before Step 1.)
              </p>
              <Callout kind="pitfall" title="Why Step 4 (MED) Is Scoped to the Same Neighboring AS">
                Per <strong>RFC 4271 §9.1.2.2(c)</strong>, MED is only comparable across routes received from
                the <em>exact same neighboring AS</em>. Comparing MED globally across different ASes (e.g.,{' '}
                <code>bgp always-compare-med</code>) violates total ordering (<em>MED non-transitivity</em>) and
                can trigger persistent BGP oscillations (Griffin &amp; Wilfong, ICNP 2002)!
              </Callout>
              <Callout kind="production" title="Live BGP & Kernel FIB CLI Diagnostics (FRR / BIRD / Linux)">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>FRRouting (<code>vtysh</code>):</strong>{' '}
                    <code>vtysh -c &quot;show ip bgp summary&quot;</code> (peer states/prefixes),{' '}
                    <code>vtysh -c &quot;show bgp ipv4 unicast 198.51.100.0/24&quot;</code> (full
                    candidate attributes &amp; why best path won),{' '}
                    <code>vtysh -c &quot;show rpki prefix-table&quot;</code>.
                  </li>
                  <li>
                    <strong>BIRD &amp; Linux Kernel FIB:</strong> <code>birdc show route all</code>{' '}
                    (RIB/export inspection), <code>ip -s route show</code> (Netlink-installed{' '}
                    <code>fib_trie</code>), and <code>ip route get 198.51.100.5</code>.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-best-path-worked-example',
          title: 'Worked BGP Best-Path Trace: Policy vs. Hops vs. Hot-Potato',
          subtitle:
            'Trace four candidate BGP routes for the exact same prefix 198.51.100.0/24 inside a multi-homed ISP router to see every tie-breaker in action.',
          tag: 'Worked Example',
          takeaway:
            'Unreachable NEXT_HOP fails at Step 0; Customer LOCAL_PREF=200 beats a shorter Provider AS_PATH at Step 1; and Hot-Potato IGP cost breaks the final tie between two equal border exits at Step 6.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Elimination Cascade for 198.51.100.0/24 Across 4 Candidate Routes"
                columns={['Candidate Route', 'Attributes (IGP / LP / AS_PATH / Cost)', 'Status']}
                steps={[
                  {
                    label: 'Initial: 4 Adj-RIB-In Candidates',
                    summary:
                      'Our router holds four candidate announcements for the identical prefix 198.51.100.0/24.',
                    state: {
                      'A (Backup Peer)': 'IGP=DOWN | LP=100 | len=1 [64500] | Cost=∞',
                      'B (Paid Provider)': 'IGP=UP | LP=50 | len=2 [3356,64500] | Cost=2',
                      'C (Cust NYC)': 'IGP=UP | LP=200 | len=4 [..,64500] | Cost=15',
                      'D (Cust Ashburn)': 'IGP=UP | LP=200 | len=4 [..,64500] | Cost=4',
                    },
                  },
                  {
                    label: 'Step 0: Reachable NEXT_HOP Pre-Check',
                    summary:
                      'Route A’s border router lost its internal OSPF path (NEXT_HOP unreachable). Discard Route A immediately despite its 1-hop AS_PATH!',
                    state: {
                      'A (Backup Peer)': 'DROPPED at Step 0 (unreachable NEXT_HOP)',
                      'B (Paid Provider)': 'Survives (IGP=UP, LP=50, len=2)',
                      'C (Cust NYC)': 'Survives (IGP=UP, LP=200, len=4)',
                      'D (Cust Ashburn)': 'Survives (IGP=UP, LP=200, len=4)',
                    },
                  },
                  {
                    label: 'Step 1: Highest LOCAL_PREF (Policy > Hops)',
                    summary:
                      'Customer routes C & D (LOCAL_PREF=200) crush Paid Provider B (LOCAL_PREF=50) even though B has a shorter 2-hop AS_PATH!',
                    state: {
                      'A (Backup Peer)': '— (eliminated)',
                      'B (Paid Provider)': 'DROPPED at Step 1 (LP=50 < 200)',
                      'C (Cust NYC)': 'Survives (LP=200, AS_PATH len=4, Cost=15)',
                      'D (Cust Ashburn)': 'Survives (LP=200, AS_PATH len=4, Cost=4)',
                    },
                  },
                  {
                    label: 'Step 6: Lowest IGP Cost (Hot-Potato Wins!)',
                    summary:
                      'Steps 2–5 tie cleanly (identical AS_PATH=4, ORIGIN=i, no MED, both iBGP). Ashburn IGP cost (4) < NYC (15) → Route D enters Loc-RIB & FIB!',
                    status: 'ok',
                    state: {
                      'A (Backup Peer)': '— (eliminated)',
                      'B (Paid Provider)': '— (eliminated)',
                      'C (Cust NYC)': 'DROPPED at Step 6 (IGP Cost 15 > 4)',
                      'D (Cust Ashburn)': 'WINNER → Installed into Loc-RIB & FIB!',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['LOCAL_PREF', 'AS_PATH', 'Hot-Potato Routing', 'Loc-RIB'],
          notes: (
            <>
              <p>
                Walk step-by-step through the elimination cascade above for{' '}
                <code>198.51.100.0/24</code>:
              </p>
              <ol>
                <li>
                  <strong>Initial Candidates:</strong> The router holds four <code>Adj-RIB-In</code>{' '}
                  routes for the identical <code>/24</code> prefix: Backup Peer <code>A</code>, Paid
                  Provider <code>B</code>, Customer NYC <code>C</code>, and Customer Ashburn{' '}
                  <code>D</code>.
                </li>
                <li>
                  <strong>Step 0 (Reachable NEXT_HOP):</strong> Route <code>A</code> has a 1-hop{' '}
                  <code>AS_PATH</code>, but its border router&apos;s loopback is unreachable in
                  OSPF (<code>IGP=DOWN</code>). BGP discards <code>A</code> immediately so packets
                  never blackhole toward a dead exit.
                </li>
                <li>
                  <strong>Step 1 (LOCAL_PREF Beats AS_PATH):</strong> Customer routes{' '}
                  <code>C</code> and <code>D</code> carry <code>LOCAL_PREF=200</code>, beating
                  Paid Provider <code>B</code> (<code>LP=50</code>) even though <code>B</code> has
                  a shorter 2-hop <code>AS_PATH</code> (money outranks hop count).
                </li>
                <li>
                  <strong>Steps 2–5 Tie → Step 6 (Hot-Potato IGP Cost):</strong> <code>C</code> and{' '}
                  <code>D</code> tie on <code>AS_PATH=4</code>, <code>ORIGIN=i</code>, no{' '}
                  <code>MED</code>, and both are <code>iBGP</code>. Step 6 picks Ashburn{' '}
                  <code>D</code> because its internal OSPF cost (<code>4</code>) is lower than NYC
                  (<code>15</code>) — installing <code>D</code> into <code>Loc-RIB</code> and the
                  FIB.
                </li>
              </ol>
              <p>
                Remember the LPM invariant: if a 5th route for <code>198.51.100.0/25</code> existed
                from Provider <code>B</code>, BGP would NOT compare it against the <code>/24</code>{' '}
                routes — both would enter the FIB, and LPM would send <code>198.51.100.10</code> out
                Provider <code>B</code>!
              </p>
            </>
          ),
        },
        {
          id: 'bgp-operational-levers-communities-flowspec',
          title: 'BGP Operational Levers: Communities (RFC 1997/8092) & RTBH (RFC 7999)',
          subtitle:
            'ISPs attach BGP Communities as machine-readable policy tags—powering cross-AS traffic engineering and instant edge DDoS blackholing.',
          tag: 'Production Ops',
          fragments: 2,
          takeaway:
            'BGP Communities signal dynamic traffic policy across AS borders; RTBH (65535:666) drops volumetric DDoS at upstream ISP edges by rewriting NEXT_HOP to Null0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BgpRtbhSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. BGP Communities (RFC 1997 / Large RFC 8092)
                    </div>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Metadata tags attached to routes: classic 32-bit{' '}
                      <code className="mono">ASN:Value</code> (e.g. <code className="mono">3356:80</code>)
                      or 96-bit <strong>Large Communities</strong>{' '}
                      (<code className="mono">Global:Data1:Data2</code>) for 32-bit ASNs. Signals
                      &ldquo;lower LOCAL_PREF&rdquo;, &ldquo;prepend 2×&rdquo;, or{' '}
                      <code>NO_EXPORT</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. RTBH — Remotely Triggered Black Hole (RFC 7999)
                    </div>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      During a volumetric DDoS flood, announce the victim <code>/32</code> with
                      well-known community <code className="mono">65535:666</code> (
                      <code>BLACKHOLE</code>). Upstream ISPs rewrite{' '}
                      <code>NEXT_HOP → Null0</code> at their edge—saving the rest of your network
                      while the victim IP goes dark.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['BGP Communities', 'Large Communities', 'RTBH'],
          references: [
            {
              label: 'RFC 1997 — BGP Communities Attribute',
              authors: 'R. Chandra, P. Traina, T. Li',
              venue: 'IETF',
              year: 1996,
            },
            {
              label: 'RFC 8092 — BGP Large Communities Attribute',
              authors: 'J. Heitz, J. Snijders, K. Patel, I. Bagdonas, N. Hilliard',
              venue: 'IETF',
              year: 2017,
            },
            {
              label: 'RFC 7999 — BLACKHOLE Community',
              authors: 'T. King, C. Dietzel, J. Snijders, G. Doering, G. Hankins',
              venue: 'IETF',
              year: 2016,
            },
          ],
          notes: (
            <>
              <p>
                Walk through the two operational levers shown in the diagram and cards above:
              </p>
              <ol>
                <li>
                  <strong>BGP Communities &amp; Large Communities (Traffic Engineering):</strong>{' '}
                  Communities are transitive metadata tags attached to BGP routes. Classic 32-bit
                  communities (<code>ASN:Value</code>, RFC 1997) fit 16-bit ASNs, while 96-bit{' '}
                  <strong>Large Communities</strong> (<code>Global:Data1:Data2</code>, RFC 8092)
                  support modern 32-bit ASNs. A customer can ask an upstream ISP to deprioritize a
                  backup path (e.g., <code>3356:80</code> = set lower <code>LOCAL_PREF</code>) or
                  attach well-known <code>NO_EXPORT</code> to keep a prefix from leaking beyond the
                  neighbor AS.
                </li>
                <li>
                  <strong>RTBH Walkthrough (Diagram Left → Center → Right):</strong> When{' '}
                  <code>203.0.113.99/32</code> inside Victim <code>AS 64500</code> is overwhelmed by
                  a volumetric DDoS flood, the victim announces that exact <code>/32</code> over
                  eBGP tagged with well-known community <code>65535:666</code> (
                  <code>BLACKHOLE</code>, RFC 7999). The Upstream ISP&apos;s border ASIC matches{' '}
                  <code>65535:666</code> and rewrites <code>NEXT_HOP → Null0</code> (discard
                  interface), dropping the flood at line rate at the ISP edge. Your uplink fiber
                  stays clean for every other IP, at the cost of taking the attacked{' '}
                  <code>/32</code> completely offline.
                </li>
              </ol>
              <Callout kind="production" title="Scrubbing Untrusted Ingress Communities">
                Never accept untrusted BGP communities blindly from peers — always{' '}
                <strong>scrub internal policy communities at eBGP ingress</strong>, or an external
                party could tag a route with your internal <code>BLACKHOLE</code> or high-
                <code>LOCAL_PREF</code> community!
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-flowspec-and-unnumbered',
          title: 'BGP FlowSpec (RFC 8955) & BGP Unnumbered (RFC 8950)',
          subtitle:
            'Modern Multi-Protocol BGP (MP-BGP) distributes surgical ASIC DDoS filters across backbones and auto-discovers thousands of Clos datacenter links with zero /31 IPv4 config.',
          tag: 'Production Ops',
          fragments: 2,
          takeaway:
            'BGP FlowSpec pushes surgical L3/L4 filter rules into border ASIC TCAMs to drop attacks without blackholing the victim; BGP Unnumbered runs IPv4 NLRI over IPv6 link-local NEXT_HOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BgpFlowSpecUnnumberedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. BGP FlowSpec (RFC 8955): Surgical Filtering
                    </div>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Replaces RTBH&apos;s blunt sledgehammer by distributing L3/L4 match+action rules
                      over BGP into border router ASICs (e.g., <code>dst + UDP/53 + pkt &gt; 512 B</code>{' '}
                      → drop/police), keeping legitimate traffic online.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. BGP Unnumbered (RFC 8950 / RFC 5549)
                    </div>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Eliminates manual <strong>IPAM</strong> (<em>IP Address Management</em>) for
                      thousands of IPv4 <code>/30</code> or <code>/31</code> point-to-point subnets
                      in Leaf-Spine Clos fabrics: switches auto-peer via IPv6 Link-Local RAs and
                      advertise IPv4 prefixes over an IPv6 <code>NEXT_HOP</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['BGP FlowSpec', 'BGP Unnumbered'],
          references: [
            {
              label: 'RFC 8955 — Dissemination of Flow Specification Rules (BGP FlowSpec)',
              authors: 'C. Loebl, S. Hares, R. Raszuk, D. McPherson, M. Bacher',
              venue: 'IETF',
              year: 2020,
            },
            {
              label: 'RFC 8950 — Advertising IPv4 NLRI with an IPv6 Next Hop',
              authors: 'S. Litkowski, S. Agrawal, K. Ananthamurthy, K. Patel',
              venue: 'IETF',
              year: 2020,
            },
          ],
          notes: (
            <>
              <p>
                Walk through the two modern Multi-Protocol BGP (MP-BGP) capabilities shown side-by-side
                in the diagram above:
              </p>
              <ol>
                <li>
                  <strong>Left Panel — BGP FlowSpec (RFC 8955):</strong> RTBH (<code>65535:666</code>)
                  drops <em>all</em> traffic to a victim IP. <strong>FlowSpec</strong> upgrades BGP
                  to carry 12-tuple match+action rules (e.g.,{' '}
                  <code>dst 203.0.113.99/32 + UDP/53 + length &gt; 512 B → DROP or Police 1 Mbps</code>)
                  that border routers compile directly into ASIC TCAM ACLs — dropping DNS
                  amplification floods while keeping legitimate HTTPS/443 users online.
                </li>
                <li>
                  <strong>Right Panel — BGP Unnumbered (RFC 8950 / RFC 5549):</strong> In a
                  10,000-link Leaf-Spine datacenter Clos fabric, assigning and tracking an IPv4{' '}
                  <code>/31</code> subnet for every cable is an <strong>IPAM</strong> (IP Address
                  Management) nightmare. With BGP Unnumbered, switches listen for IPv6 Link-Local
                  Router Advertisements (<code>fe80::…</code>) on raw interfaces (<code>eth0</code> /{' '}
                  <code>swp1</code>), spin up BGP automatically, and advertise IPv4 NLRI prefixes
                  with an IPv6 <code>NEXT_HOP</code> — letting thousands of switches share one
                  identical configuration template!
                </li>
              </ol>
              <Callout kind="production" title="TCAM Slot Budgets & Validation in FlowSpec">
                BGP FlowSpec rules consume scarce router TCAM ACL slots (typically only a few
                thousand entries per ASIC), so operators enforce strict rule budgets and validation
                checks (RFC 8955 requires the FlowSpec announcer to also own the best unicast route
                to that prefix).
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-policy-decision-check',
          title: 'Retrieval Check: Gao–Rexford Policy, Best-Path Selection & LPM',
          subtitle: 'Combine economic LOCAL_PREF, Hot-Potato routing, and Longest Prefix Match on a single ISP router.',
          tag: 'Retrieval Check',
          takeaway:
            'For the same prefix, Customer LOCAL_PREF beats shorter Provider AS_PATH and Hot-Potato breaks border ties; across different prefix lengths, LPM overrides BGP attributes completely.',
          visual: (
            <CheckQuestion
              scenario={`ISP Router R receives four valid, reachable BGP routes:\n  1) 203.0.112.0/22 via Provider P1    (LOCAL_PREF 50,  AS_PATH len 1)\n  2) 203.0.112.0/22 via Customer C-East (LOCAL_PREF 200, AS_PATH len 4, IGP cost 12)\n  3) 203.0.112.0/22 via Customer C-West (LOCAL_PREF 200, AS_PATH len 4, IGP cost 3)\n  4) 203.0.113.0/24 via Provider P2    (LOCAL_PREF 50,  AS_PATH len 5)`}
              prompt="Where does R forward a packet to (X) 203.0.112.10, and where does R forward a packet to (Y) 203.0.113.42?"
              options={[
                {
                  id: 'a',
                  label: 'Both X and Y go via Provider P1 because AS_PATH length 1 beats all longer paths',
                  detail: 'AS_PATH length is always evaluated before LOCAL_PREF and LPM',
                },
                {
                  id: 'b',
                  label: 'X goes via Customer C-West (LOCAL_PREF 200 + cost 3); Y goes via Provider P2 (/24)',
                  detail: 'BGP picks C-West as best /22; P2’s /24 is a distinct FIB entry that wins Y via LPM',
                },
                {
                  id: 'c',
                  label: 'Both X and Y go via Customer C-West because LOCAL_PREF 200 beats Provider P2’s 50',
                  detail: 'LOCAL_PREF overrides prefix specificity in the router FIB',
                },
                {
                  id: 'd',
                  label: 'X goes via Customer C-East (higher IGP cost keeps traffic inside); Y goes via P2',
                  detail: 'BGP prefers higher IGP cost by default (Cold-Potato)',
                },
              ]}
              correctId="b"
              explanation="For 203.0.112.0/22, BGP compares routes (1), (2), and (3): Customer LOCAL_PREF 200 beats Provider P1's shorter 1-hop AS_PATH (money > hops!), and between C-East and C-West, Hot-Potato Step 6 selects the lower IGP cost (3 < 12) → C-West. Thus packet X (203.0.112.10, matching only /22) goes to C-West. Meanwhile, route (4) is for a DIFFERENT prefix (203.0.113.0/24), so BGP installs it into the FIB alongside /22; packet Y (203.0.113.42) matches both /22 and /24, so Data-Plane LPM unconditionally chooses /24 → Provider P2!"
            />
          ),
          terms: ['LOCAL_PREF', 'Hot-Potato Routing', 'Longest Prefix Match', 'Gao–Rexford'],
          notes: (
            <>
              <p>
                Separate the two routing stages cleanly for packets <code>X</code> and{' '}
                <code>Y</code>:
              </p>
              <ol>
                <li>
                  <strong>Packet X (<code>203.0.112.10</code> — Matches Only <code>/22</code>):</strong>{' '}
                  BGP runs its best-path cascade across the three announcements for{' '}
                  <code>203.0.112.0/22</code> (routes 1, 2, 3). Step 1 (<code>LOCAL_PREF</code>)
                  drops Provider <code>P1</code> (<code>LP 50 &lt; 200</code>) despite its 1-hop{' '}
                  <code>AS_PATH</code>; Step 6 (Hot-Potato) breaks the tie between Customer{' '}
                  <code>C-East</code> and <code>C-West</code> using lowest IGP cost (<code>3 &lt; 12</code>),
                  installing <code>203.0.112.0/22 → C-West</code>.
                </li>
                <li>
                  <strong>Packet Y (<code>203.0.113.42</code> — Matches Both <code>/22</code> and <code>/24</code>):</strong>{' '}
                  Route 4 is for a <em>different prefix</em> (<code>203.0.113.0/24</code>), so BGP
                  never compares its <code>LOCAL_PREF 50</code> against <code>C-West</code>&apos;s{' '}
                  <code>200</code>. Both entries go into the FIB, and Data-Plane Longest Prefix
                  Match sends <code>Y</code> out Provider <code>P2</code>!
                </li>
              </ol>
              <p>
                Mastering this distinction — <strong>Control-Plane BGP Best-Path per exact
                prefix</strong> vs. <strong>Data-Plane LPM across overlapping prefixes</strong> — is
                the key to understanding every BGP prefix hijack in Section 3.2.3.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bgp-security-outages-rpki',
      number: '3.2.3',
      title: 'BGP Security, Real-World Outages, Anycast, RPKI & ASPA',
      depth: 'sota',
      summary:
        'Why original BGP’s implicit trust caused famous global outages, how BGP Anycast powers modern edge networks, how RPKI ROV (RFC 6811/8210), BGPsec, and ASPA defend Internet routing, and a hands-on BGP Hijack vs. RPKI simulator.',
      prerequisites: [
        'BGP-4, Loc-RIB, Valley-Free policy, Best-Path Decision & LPM (Section 3.2.2)',
      ],
      terms: [
        'BGP Prefix Hijack',
        'Route Leak',
        'BGP Anycast',
        'PoP',
        'RPKI',
        'ROA',
        'ROV',
        'RTR Protocol',
        'BGPsec',
        'ASPA',
        'GTSM',
        'uRPF',
      ],
      slides: [
        {
          id: 'bgp-real-outages-hijacks-leaks',
          title: 'BGP Without Cryptography: Real-World Prefix Hijacks & Route Leaks',
          subtitle:
            'BGP was designed in 1989 on mutual trust between university and telecom operators. One fat-fingered config or malicious announcement can still reroute the planet.',
          tag: 'Production Incidents',
          fragments: 3,
          takeaway:
            'Prefix hijacks exploit LPM by originating unauthorized (often more-specific /24) prefixes; route leaks violate Gao–Rexford valley-free policy while keeping the legitimate origin ASN intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <HijackVsLeakSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      Feb 2008 · YouTube Hijack
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Mechanism:</strong> More-specific <code className="mono">/24</code>{' '}
                      prefix hijack.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Ordered to block YouTube domestically, Pakistan Telecom (<code>AS 17557</code>)
                      announced <code>208.65.153.0/24</code> (more specific than YouTube&apos;s{' '}
                      <code>/22</code>) and leaked it to upstream PCCW (<code>AS 3491</code>). LPM
                      blackholed YouTube globally for ~2 hours!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      Apr 2018 · Route 53 / MEW
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Mechanism:</strong> Targeted <code className="mono">/24</code> DNS
                      hijack for theft.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Attackers hijacked five <code>/24</code> prefixes owned by AWS Route 53 DNS (
                      <code>AS 16509</code>) for ~2 hours, redirecting DNS lookups for{' '}
                      <code>myetherwallet.com</code> to a phishing server and stealing ~$150K+ in
                      cryptocurrency.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.25rem' }}>
                      Jun 2019 · Verizon Route Leak
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Mechanism:</strong> Valley-free violation (Route Leak).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Regional ISP DQE (<code>AS 33154</code>) ran a <strong>BGP Optimizer</strong>{' '}
                      (auto-splitting prefixes into <code>/24</code>s to steer traffic). Customer
                      Allegheny Tech (<code>AS 396531</code>) leaked those <code>/24</code>s to
                      Verizon (<code>AS 701</code>), which lacked filters and blackholed ~15% of
                      Cloudflare!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['BGP Prefix Hijack', 'Route Leak', 'Longest Prefix Match'],
          notes: (
            <>
              <p>
                Distinguish the two failure classes sharply:
              </p>
              <ul>
                <li>
                  <strong>Prefix Hijack (Origin Attack):</strong> An unauthorized AS originates a
                  prefix (or a more-specific sub-prefix, up to <code>/24</code> in IPv4 — most core
                  ISPs filter announcements longer than <code>/24</code> in IPv4 or <code>/48</code>{' '}
                  in IPv6) that it does not own.
                </li>
                <li>
                  <strong>Route Leak (Export Policy Violation):</strong> An AS legitimately learns a
                  route from a provider or peer (with the <em>legitimate</em> Origin ASN still
                  intact!), but violates Gao–Rexford valley-free policy by re-exporting it to another
                  provider or peer.
                </li>
              </ul>
              <Callout kind="production" title="Note on the /24 IPv4 Default-Free Zone (DFZ) Floor">
                Because global DFZ routers drop IPv4 BGP announcements more specific than{' '}
                <code>/24</code> to protect FIB memory, many critical services intentionally split
                their address blocks and announce <code>/24</code> prefixes (rather than{' '}
                <code>/22</code>) so an attacker cannot beat them with a more-specific sub-prefix!
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-anycast',
          title: 'BGP Anycast: Turning One IP Address into a Global Edge Network',
          subtitle:
            'What if 300 datacenters (Points of Presence) around the world intentionally announce the EXACT SAME IP prefix from the same ASN?',
          tag: 'Edge Architecture',
          takeaway:
            'BGP Anycast lets global edge networks advertise one IP prefix from hundreds of PoPs, leveraging shortest AS_PATH and hot-potato routing for low latency, instant failover, and localized DDoS absorption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AnycastSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                    Why Every CDN &amp; DNS Giant Uses Anycast
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Cloudflare (<code>1.1.1.1</code>), Google DNS (<code>8.8.8.8</code>), and all 13
                    DNS Root Servers announce one prefix from hundreds of <strong>PoPs</strong>{' '}
                    (<em>Points of Presence</em> — regional edge datacenters): users hit the nearest
                    edge, dead PoPs drain via BGP <code>WITHDRAW</code>, and volumetric{' '}
                    <strong>DDoS</strong> (<em>Distributed Denial of Service</em>) floods stay
                    contained near attacking bots!
                  </div>
                </div>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                    The Stateful TCP Trade-Off
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Anycast is effortless for single-packet UDP (DNS, Ch 6). For long-lived TCP
                    streams (Ch 4), a mid-connection BGP flap could steer packets to another PoP
                    lacking socket state (returning a <strong>TCP RST</strong> connection reset) —
                    mitigated by stable peering and L4 consistent-hashing edge proxies (Ch 7).
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['BGP Anycast', 'PoP', 'CDN', 'DDoS Absorption'],
          notes: (
            <>
              <p>
                Walk through the Anycast diagram above: all three edge PoPs (Ashburn, Frankfurt, and
                Tokyo) originate the exact same <code>1.1.1.0/24</code> prefix from{' '}
                <code>AS 13335</code>. Standard BGP best-path selection (shortest{' '}
                <code>AS_PATH</code> and Hot-Potato IGP exit) automatically routes the NYC user to
                Ashburn (<code>~12 ms</code>) and the Berlin user to Frankfurt (<code>~9 ms</code>).
                When the Tokyo PoP goes offline for maintenance and sends a <code>BGP WITHDRAW</code>,
                Tokyo users automatically drain to the next topologically closest live PoP
                (Frankfurt) within seconds — without waiting for cached <strong>DNS TTL</strong>{' '}
                (Time-To-Live expiration timers, Ch 6) to expire.
              </p>
              <p>Compare the three IP delivery models:</p>
              <ul>
                <li>
                  <strong>Unicast:</strong> 1 IP → 1 specific destination host.
                </li>
                <li>
                  <strong>IP Multicast (<code>224.0.0.0/4</code> IPv4, <code>ff00::/8</code> IPv6):</strong>{' '}
                  1 packet → replicated in switches/routers to a subscribed receiver group via{' '}
                  <strong>IGMP</strong> (host group join) and <strong>PIM</strong> (Protocol
                  Independent Multicast router trees) — the standard transport for ultra-low-latency{' '}
                  <strong>HFT exchange market-data feeds</strong> inside colocation datacenters!
                </li>
                <li>
                  <strong>Anycast:</strong> 1 IP → delivered to the <em>single topologically nearest</em>{' '}
                  PoP among many announcing the same BGP prefix.
                </li>
              </ul>
              <Callout kind="production" title="Zero DNS TTL Failover Delay">
                Unlike DNS-based load balancing — which forces clients to wait for cached{' '}
                <strong>DNS TTL</strong> timers — pulling an Anycast CDN (Content Delivery Network)
                PoP out of rotation takes only BGP <code>WITHDRAW</code> propagation (~seconds).
              </Callout>
            </>
          ),
        },
        {
          id: 'rpki-roa-and-bgpsec',
          title: 'RPKI Route Origin Validation (RFC 6811/8210), BGPsec & ASPA',
          subtitle:
            'Adding public-key cryptography to BGP: what RPKI ROV already stops in production today — and how ASPA closes the route-leak blind spot.',
          tag: 'Cryptographic Defense',
          fragments: 2,
          takeaway:
            'RPKI ROV cryptographically verifies Origin ASN & maxLength via signed ROAs (~50%+ global coverage → drop Invalid only, NEVER NotFound); ASPA stops route leaks via valley-free up-ramp/down-ramp verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <RpkiAspaPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.8rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      RPKI ROV (Route Origin Validation, RFC 6811): Deployed Today
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>ROV (Route Origin Validation)</strong> checks announcements against
                        signed <strong>ROAs (Route Origin Authorizations)</strong> — stopping
                        wrong-origin &amp; sub-prefix hijacks (e.g., YouTube 2008{' '}
                        <code>/24</code> vs. <code>/22</code>) with zero per-packet router crypto!
                      </li>
                      <li>
                        <strong>RFC 9319 <code>maxLength</code> Rule:</strong> Always set{' '}
                        <code>maxLength == exact originated prefix</code> (loose <code>/24</code> on
                        a <code>/22</code> ROA lets forged-origin attackers pass ROV!).
                      </li>
                      <li>
                        <strong>Coverage Reality:</strong> ~50%+ of global routes carry ROAs today;
                        ~40–45% are still <code>NotFound</code> → routers MUST drop{' '}
                        <code>Invalid</code> ONLY, never <code>NotFound</code>!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.8rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      Closing ROV&apos;s Blind Spots: ASPA &amp; BGPsec
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>ROV Blind Spots:</strong> Forged-origin paths (<code>[666, 15169]</code>)
                        and <strong>Route Leaks</strong> keep the valid Origin ASN intact!
                      </li>
                      <li>
                        <strong>BGPsec (RFC 8205):</strong> Signs every hop in <code>AS_PATH</code>{' '}
                        — heavy router CPU + requires full deployment (near-zero adoption).
                      </li>
                      <li>
                        <strong>ASPA</strong> (<em>IETF SIDROPS — Secure Inter-Domain Routing
                        Operations</em>): each AS signs its upstream Provider ASNs in RPKI; checking
                        monotonic <strong>up-ramp / down-ramp</strong> spots valleys incrementally!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['RPKI', 'ROA', 'ROV', 'RTR Protocol', 'BGPsec', 'ASPA', 'maxLength'],
          references: [
            {
              label: 'RFC 6811 — BGP Prefix Origin Validation',
              authors: 'P. Mohapatra, J. Scudder, D. Ward, R. Bush, R. Austein',
              venue: 'IETF',
              year: 2013,
            },
            {
              label: 'RFC 8210 — The RPKI to Router Protocol, Version 1',
              authors: 'R. Bush, R. Austein',
              venue: 'IETF',
              year: 2017,
            },
            {
              label: 'RFC 8205 — BGPsec Protocol Specification',
              authors: 'M. Lepinski, K. Sriram',
              venue: 'IETF',
              year: 2017,
            },
            {
              label: 'RFC 9319 — The Use of maxLength in the Resource Public Key Infrastructure (RPKI)',
              authors: 'Y. Gilad, S. Goldberg, K. Sriram, J. Snijders, B. Maddison',
              venue: 'IETF BCP 185',
              year: 2022,
            },
          ],
          notes: (
            <>
              <p>
                Today, major Tier-1 ISPs (AT&amp;T, NTT, Arelion, Lumen, Hurricane Electric),
                Cloudflare, AWS, and Google enforce <strong>RPKI ROV Drop-Invalid</strong> on their
                eBGP edges — stopping thousands of accidental typo-hijacks every year before they
                propagate globally.
              </p>
              <Callout kind="pitfall" title="The ROA maxLength Footgun (RFC 9319)">
                Never create a lazy ROA like <code>203.0.112.0/22, maxLength: /24</code> if you only
                actively announce <code>/22</code>! Leaving unused <code>/24</code> slots inside{' '}
                <code>maxLength</code> lets a forged-origin attacker announce a more-specific{' '}
                <code>/24</code> with <code>AS_PATH: [666, 15169]</code> and pass ROV as{' '}
                <code>Valid</code>. Always set <code>maxLength</code> strictly equal to the exact
                prefix length you actually originate!
              </Callout>
              <Callout kind="production" title="Staff+ Defense-in-Depth: IRR/Peer-Lock, GTSM & uRPF">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Validator → Router RTR Loop (RFC 8210):</strong> Reliant Party validators such as{' '}
                    <code>rpki-client</code> or <code>Routinator</code> sync RIR repositories (RRDP/RSYNC), verify CMS
                    signatures locally into <strong>VRPs (Validated ROA Payloads)</strong>, and stream them over{' '}
                    <strong>RPKI-to-Router (RTR, TCP port 3323)</strong> to FRR/BIRD BGP <code>route-maps</code> (e.g.,{' '}
                    <code>match rpki invalid</code> → <code>deny</code>) so routers never run heavy X.509 crypto on the
                    wire!
                  </li>
                  <li>
                    <strong>RPKI Live CLI Check:</strong> Verify local validator VRP tables and BGP ROV
                    decisions on FRRouting using <code>vtysh -c &quot;show rpki prefix-table&quot;</code>{' '}
                    and <code>vtysh -c &quot;show bgp ipv4 unicast rpki invalid&quot;</code> (or{' '}
                    <code>birdc show route roa</code> on BIRD).
                  </li>
                  <li>
                    <strong>IRR (Internet Routing Registry) &amp; Peer-Lock Filters:</strong>{' '}
                    Operators maintain prefix-list filters from IRR databases plus hard Peer-Lock
                    rules (refusing to accept Tier-1 routes via non-Tier-1 customers) and{' '}
                    <code>max-prefix</code> session caps to stop Verizon-style leaks today.
                  </li>
                  <li>
                    <strong>BGP GTSM (Generalized TTL Security Mechanism, RFC 5082):</strong> Direct
                    1-hop eBGP peers send packets with <code>TTL = 255</code> and reject any BGP
                    packet arriving with <code>TTL &lt; 255</code> — neutralizing remote off-path
                    TCP/BGP spoofing attacks cheaply in hardware.
                  </li>
                  <li>
                    <strong>uRPF (Unicast Reverse Path Forwarding, RFC 3704):</strong> Edge routers
                    drop ingress data packets whose <em>Source IP</em> has no valid matching FIB
                    route back out the customer interface — blocking IP-spoofed DDoS amplification.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'bgp-lpm-interactive-lab',
          title: 'Interactive Lab: BGP /24 Prefix Hijack (LPM Exploit) & RPKI ROV Defense',
          subtitle:
            'Now apply everything from Section 3.2.3: launch a 2008-YouTube-style /24 hijack against AS 15169’s /22 block, then enable RPKI ROV to drop the invalid announcement.',
          tag: 'Interactive Lab',
          takeaway:
            'A rogue /24 announcement (accepted globally by DFZ routers) hijacks traffic to a /22 block via Longest Prefix Match; RPKI ROV rejects the invalid origin & maxLength violation before it enters the FIB.',
          visual: <BgpHijackRpkiLab />,
          terms: ['BGP Prefix Hijack', 'Longest Prefix Match', 'Loc-RIB', 'RPKI', 'ROA', 'ROV'],
          notes: (
            <>
              <p>Walk through the two-step experiment above:</p>
              <ol>
                <li>
                  Click <strong>Launch Rogue /24 Hijack (AS 666)</strong>: watch rogue{' '}
                  <code>AS 666</code> announce <code>203.0.113.0/24</code> (globally propagated
                  because DFZ routers accept up to <code>/24</code>). Even though{' '}
                  <code>AS 15169</code> legitimately announces <code>203.0.112.0/22</code>, Tier-1{' '}
                  <code>AS 3356</code> installs both in its FIB, and LPM diverts traffic for{' '}
                  <code>203.0.113.42</code> from Eyeball <code>AS 7922</code> straight into{' '}
                  <code>AS 666</code>!
                </li>
                <li>
                  Click <strong>Enable RPKI Route Origin Validation (ROV)</strong>: Tier-1{' '}
                  <code>AS 3356</code> checks the signed ROA (
                  <code>203.0.112.0/22, maxLength /22 → AS 15169</code>), marks{' '}
                  <code>AS 666</code>&apos;s <code>/24</code> as <code>INVALID</code> (wrong Origin
                  ASN + exceeds <code>maxLength</code>), drops it before Loc-RIB installation, and
                  restores traffic cleanly to <code>AS 15169</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'bgp-sota-check',
          title: 'Retrieval Check: Exact Threat Model of RPKI ROV',
          subtitle: 'Staff-level security design: know both what a cryptographic control stops and where its blind spots remain.',
          tag: 'Retrieval Check',
          takeaway:
            'RPKI ROV cryptographically authenticates ONLY the originating ASN and prefix length (ROA); it does NOT validate intermediate AS_PATH hops or valley-free export policies.',
          visual: (
            <CheckQuestion
              scenario={`CloudCorp (AS 15169) publishes a strict RPKI ROA (RFC 9319):\n  Prefix: 203.0.112.0/22  |  maxLength: /22  |  Authorized Origin: AS 15169\nAll Tier-1 ISPs enforce RPKI ROV (dropping Invalid announcements).`}
              prompt="Which incident can STILL bypass pure RPKI ROV and affect CloudCorp’s traffic?"
              options={[
                {
                  id: 'a',
                  label: 'Rogue AS 666 originates 203.0.113.0/24 with AS_PATH [666] bypassing ROV checks',
                  detail: 'Classic 2008-YouTube-style more-specific /24 sub-prefix hijack',
                },
                {
                  id: 'b',
                  label: 'Misconfigured AS 9999 originates 203.0.112.0/22 with AS_PATH [9999] by mistake',
                  detail: 'Exact-prefix typo hijack',
                },
                {
                  id: 'c',
                  label: 'A multi-homed customer leaks 203.0.112.0/22 (ending in 15169) between Tier-1s',
                  detail: 'Valley-free route leak preserving the valid origin ASN 15169 and /22 length',
                },
                {
                  id: 'd',
                  label: 'Rogue AS 666 originates 203.0.113.0/24 with forged AS_PATH [666, 15169] instead',
                  detail: 'Forged origin ASN combined with a /24 sub-prefix inside /22',
                },
              ]}
              correctId="c"
              explanation="Options (a) and (b) fail Origin ASN validation and are dropped as RPKI Invalid. Option (d) forges origin AS 15169, but its /24 exceeds the ROA's strict maxLength (/22), so ROV STILL drops it as Invalid! Only Option (c) — a Route Leak preserving both the exact /22 length and legitimate origin AS 15169 — evaluates as RPKI Valid and requires IRR (Internet Routing Registry) / Peer-Lock filters, max-prefix limits, or ASPA valley-free verification to block."
            />
          ),
          terms: ['RPKI', 'ROA', 'ROV', 'Route Leak', 'ASPA'],
          notes: (
            <>
              <p>
                Evaluate all four options systematically against CloudCorp&apos;s strict ROA (
                <code>203.0.112.0/22, maxLength: /22 → AS 15169</code>):
              </p>
              <ul>
                <li>
                  <strong>Options (a) &amp; (b) — Blocked as <code>RPKI Invalid</code>:</strong>{' '}
                  Both originate from unauthorized ASNs (<code>AS 666</code> and{' '}
                  <code>AS 9999 ≠ 15169</code>), so ROV drops them immediately.
                </li>
                <li>
                  <strong>Option (d) — Also Blocked as <code>RPKI Invalid</code>:</strong> Even
                  though <code>AS 666</code> forged <code>15169</code> at the tail of{' '}
                  <code>AS_PATH</code>, its <code>/24</code> announcement exceeds the ROA&apos;s
                  strict <code>maxLength: /22</code> (RFC 9319), so ROV still drops it!
                </li>
                <li>
                  <strong>Option (c) — Bypasses Pure ROV (Route Leak):</strong> Because the leaked{' '}
                  <code>203.0.112.0/22</code> preserves both the exact <code>/22</code> length and
                  legitimate origin <code>AS 15169</code>, ROV evaluates it as{' '}
                  <code>RPKI Valid</code>. Defeating route leaks requires{' '}
                  <strong>IRR (Internet Routing Registry) / Peer-Lock filters</strong>,{' '}
                  <strong>max-prefix session caps</strong>, and <strong>ASPA</strong> valley-free
                  path verification.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
