import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function NetworkPrimitivesSvg() {
  return (
    <svg
      viewBox="0 0 780 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Fundamental network primitives: Host sending an addressed Packet with Header and Payload through an L2 Switch on a local network, an L3 Router joining networks via a shared Link of bandwidth R in decimal SI bits per second, to a destination Host"
    >
      {/* Top Band: Physical Topology of Primitives */}
      <rect x="14" y="8" width="752" height="126" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="28" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. The Four Hardware Building Blocks of Every Network
      </text>

      {/* Host A */}
      <rect x="28" y="42" width="110" height="76" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="83" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Host A</text>
      <text x="83" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">End System</text>
      <text x="83" y="92" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Laptop, phone,</text>
      <text x="83" y="104" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">or cloud server</text>

      {/* Arrow Host A -> L2 Switch */}
      <line x1="138" y1="80" x2="176" y2="80" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="174,75 182,80 174,85" fill="var(--border-strong)" />

      {/* L2 Switch */}
      <rect x="182" y="42" width="134" height="76" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="249" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">L2 Switch</text>
      <text x="249" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Local Network (LAN)</text>
      <text x="249" y="92" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Forwards frames</text>
      <text x="249" y="104" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">to direct neighbors</text>

      {/* Arrow L2 Switch -> L3 Router */}
      <line x1="316" y1="80" x2="354" y2="80" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="352,75 360,80 352,85" fill="var(--border-strong)" />

      {/* L3 Router */}
      <rect x="360" y="42" width="142" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="431" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">L3 Router</text>
      <text x="431" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Joins Networks</text>
      <text x="431" y="92" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Reads global address,</text>
      <text x="431" y="104" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">queues &amp; forwards</text>

      {/* Link Pipe (Bandwidth R) */}
      <rect x="502" y="61" width="140" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="572" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Physical Link</text>
      <text x="572" y="91" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Capacity R (bps)</text>
      <text x="572" y="114" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Copper · Fiber · Radio</text>

      {/* Host B */}
      <rect x="642" y="42" width="110" height="76" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="697" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Host B</text>
      <text x="697" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">End System</text>
      <text x="697" y="92" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Runs target app</text>
      <text x="697" y="104" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">&amp; sends reply</text>

      {/* Bottom Left: Packet = Header + Payload */}
      <rect x="14" y="148" width="356" height="130" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="170" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. What Rides on the Wire: Packet = Header + Payload
      </text>

      <rect x="30" y="184" width="118" height="40" rx="5" fill="var(--accent)" />
      <text x="89" y="201" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        Header
      </text>
      <text x="89" y="216" textAnchor="middle" fontSize="8.5" fill="#e0ecff">
        From · To · Control
      </text>

      <rect x="148" y="184" width="206" height="40" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="251" y="201" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Payload (App Bytes)
      </text>
      <text x="251" y="216" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        e.g., 1,460 B of your HTTP / video data
      </text>

      <text x="28" y="246" fontSize="9.3" fill="var(--text-secondary)">
        Just like a postal envelope: routers read only the <tspan fontWeight="700" fill="var(--accent)">Header</tspan>
      </text>
      <text x="28" y="262" fontSize="9.3" fill="var(--text-secondary)">
        to forward the chunk, leaving your <tspan fontWeight="700" fill="var(--purple)">Payload</tspan> untouched.
      </text>

      {/* Bottom Right: Decimal SI Bit-Rate Units */}
      <rect x="384" y="148" width="382" height="130" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="398" y="170" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        3. Networking Units: Decimal SI Bits/Sec vs. Bytes
      </text>

      <rect x="398" y="182" width="170" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="483" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Data Size = Bytes (B)
      </text>
      <text x="483" y="213" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 Byte (B) = 8 bits (b)
      </text>

      <rect x="580" y="182" width="172" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="666" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Link Rate R = bits/s
      </text>
      <text x="666" y="213" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Always decimal powers of 10!
      </text>

      <text x="398" y="242" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1 kbps = 10³ bps · 1 Mbps = 10⁶ bps · 1 Gbps = 10⁹ bps
      </text>
      <text x="398" y="261" fontSize="9.2" fill="var(--text-muted)">
        Rule of thumb: divide Mbps by <tspan fontWeight="700" fill="var(--text)">8</tspan> for MB/s (100 Mbps = 12.5 MB/s).
      </text>
    </svg>
  );
}

function CircuitVsPacketSvg() {
  return (
    <svg
      viewBox="0 0 780 290"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Circuit Switching with idle reserved lanes and busy rejections versus Packet Switching dynamically interleaving addressed packets onto one shared link"
    >
      {/* Top Half: Circuit Switching */}
      <rect x="14" y="10" width="752" height="126" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="12.5" fontWeight="700" fill="var(--warn)">
        1. CIRCUIT SWITCHING (Traditional Telephone Network) — Reserve Before Speaking
      </text>
      <text x="750" y="32" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fixed 3 lanes · Idle slots wasted
      </text>

      {/* Left Callers */}
      <rect x="24" y="46" width="96" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="72" y="61" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent)">User A</text>

      <rect x="24" y="74" width="96" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="72" y="89" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ok)">User B</text>

      <rect x="24" y="102" width="96" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="72" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">User D: BUSY!</text>

      {/* Reserved Tracks */}
      <rect x="146" y="46" width="466" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="152" y="49" width="74" height="16" rx="3" fill="var(--accent)" />
      <text x="189" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">A talking</text>
      <text x="340" y="61" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        — silence (reserved &amp; wasted) —
      </text>
      <rect x="512" y="49" width="86" height="16" rx="3" fill="var(--accent)" />
      <text x="555" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">A talking</text>

      <rect x="146" y="74" width="466" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="276" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        — silence (wasted) —
      </text>
      <rect x="366" y="77" width="68" height="16" rx="3" fill="var(--ok)" />
      <text x="400" y="89" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">B burst</text>
      <text x="524" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        — silence —
      </text>

      <rect x="146" y="102" width="466" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="379" y="117" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        User C reserved lane (currently silent — User D STILL blocked!)
      </text>

      {/* Right Summary Box */}
      <rect x="628" y="46" width="122" height="78" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="689" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Guaranteed</text>
      <text x="689" y="83" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Steady delay, but</text>
      <text x="689" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">idle bursts waste</text>
      <text x="689" y="113" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--warn)">90% of wire</text>

      {/* Bottom Half: Packet Switching */}
      <rect x="14" y="152" width="752" height="128" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="30" y="174" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        2. PACKET SWITCHING (The Internet) — Chop into Addressed Packets &amp; Share On Demand
      </text>
      <text x="750" y="174" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        No reservation · Full link use
      </text>

      {/* Left Senders */}
      <rect x="24" y="190" width="96" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="72" y="204" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent)">User A</text>
      <rect x="24" y="216" width="96" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="72" y="230" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">User B</text>
      <rect x="24" y="242" width="96" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="72" y="256" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--purple)">Users C &amp; D</text>

      {/* Merging arrows to Router */}
      <line x1="120" y1="200" x2="148" y2="225" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="120" y1="226" x2="148" y2="226" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="120" y1="252" x2="148" y2="227" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Router Box */}
      <rect x="148" y="196" width="76" height="60" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="186" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Router</text>
      <text x="186" y="235" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Queue +</text>
      <text x="186" y="247" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Forward</text>

      {/* Single Shared High-Speed Link */}
      <rect x="234" y="206" width="378" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <rect x="242" y="213" width="52" height="26" rx="4" fill="var(--accent)" />
      <text x="268" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">A1</text>

      <rect x="300" y="213" width="52" height="26" rx="4" fill="var(--ok)" />
      <text x="326" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">B1</text>

      <rect x="358" y="213" width="52" height="26" rx="4" fill="var(--purple)" />
      <text x="384" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">D1</text>

      <rect x="416" y="213" width="52" height="26" rx="4" fill="var(--accent)" />
      <text x="442" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">A2</text>

      <rect x="474" y="213" width="52" height="26" rx="4" fill="var(--purple)" />
      <text x="500" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">C1</text>

      <rect x="532" y="213" width="52" height="26" rx="4" fill="var(--ok)" />
      <text x="558" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">B2</text>

      <text x="423" y="264" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        One shared pipe — active users get full speed whenever others pause
      </text>

      {/* Right Summary Box */}
      <rect x="628" y="190" width="122" height="78" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="689" y="211" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Shared Capacity</text>
      <text x="689" y="227" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Serves 3–10× more</text>
      <text x="689" y="242" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">bursty users; tiny</text>
      <text x="689" y="257" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">queues absorb bursts</text>
    </svg>
  );
}

function FiveLayerStackSvg() {
  const internetLayers = [
    {
      num: 'L5',
      name: 'Application',
      unit: 'Message',
      job: 'User programs & request formats (web, email, APIs)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
      bd: 'var(--purple-border)',
    },
    {
      num: 'L4',
      name: 'Transport',
      unit: 'Segment',
      job: 'App-to-app delivery between hosts (optional retries)',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      bd: 'var(--accent-border)',
    },
    {
      num: 'L3',
      name: 'Network',
      unit: 'Packet / Datagram',
      job: 'Global host addressing & routing across networks',
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
      bd: 'var(--ok-border)',
    },
    {
      num: 'L2',
      name: 'Link',
      unit: 'Frame',
      job: 'Single wire or radio hop + link error checksum',
      color: 'var(--warn)',
      bg: 'var(--warn-soft)',
      bd: 'var(--warn-border)',
    },
    {
      num: 'L1',
      name: 'Physical',
      unit: 'Bits (Signals)',
      job: 'Raw 0s & 1s as light, voltage, or radio waves',
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
      bd: 'var(--teal-border)',
    },
  ];

  return (
    <svg
      viewBox="0 0 780 288"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="The 5-Layer Internet Stack compared cleanly against the 7-Layer OSI reference model"
    >
      {/* Left Header: 5-Layer Internet Stack */}
      <text x="16" y="22" fontSize="12" fontWeight="700" fill="var(--text)">
        The 5-Layer Internet Stack (What Engineers Actually Build)
      </text>

      {internetLayers.map((layer, idx) => {
        const y = 34 + idx * 48;
        return (
          <g key={layer.num}>
            <rect x="16" y={y} width="552" height="42" rx="7" fill={layer.bg} stroke={layer.bd} strokeWidth="1.5" />
            <rect x="24" y={y + 8} width="34" height="26" rx="5" fill={layer.color} />
            <text x="41" y={y + 25} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
              {layer.num}
            </text>
            <text x="70" y={y + 18} fontSize="12" fontWeight="700" fill="var(--text)">
              {layer.name}
            </text>
            <text x="70" y={y + 34} fontSize="10" fill="var(--text-secondary)">
              {layer.job}
            </text>
            <rect x="448" y={y + 10} width="110" height="22" rx="4" fill="var(--bg-elevated)" stroke={layer.bd} />
            <text x="503" y={y + 24} textAnchor="middle" fontSize="9.3" fontWeight="600" fontFamily="var(--font-mono)" fill={layer.color}>
              {layer.unit}
            </text>
          </g>
        );
      })}

      {/* Right Header: 7-Layer OSI Comparison */}
      <text x="594" y="22" fontSize="12" fontWeight="700" fill="var(--text-muted)">
        7-Layer OSI Shorthand
      </text>

      {/* OSI L7, L6, L5 mapped to L5 App */}
      <rect x="594" y="34" width="170" height="14" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="679" y="44" textAnchor="middle" fontSize="8.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--purple)">
        L7 Application
      </text>
      <rect x="594" y="48" width="170" height="14" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="679" y="58" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L6 Presentation
      </text>
      <rect x="594" y="62" width="170" height="14" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="679" y="72" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L5 Session
      </text>

      {/* Connector bracket */}
      <line x1="572" y1="55" x2="590" y2="55" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 2" />

      {/* OSI L4-L1 1-to-1 match */}
      {[
        { label: 'L4 Transport', y: 82, bg: 'var(--accent-soft)', bd: 'var(--accent-border)', color: 'var(--accent)' },
        { label: 'L3 Network', y: 130, bg: 'var(--ok-soft)', bd: 'var(--ok-border)', color: 'var(--ok)' },
        { label: 'L2 Data Link', y: 178, bg: 'var(--warn-soft)', bd: 'var(--warn-border)', color: 'var(--warn)' },
        { label: 'L1 Physical', y: 226, bg: 'var(--teal-soft)', bd: 'var(--teal-border)', color: 'var(--teal)' },
      ].map((osi) => (
        <g key={osi.label}>
          <line x1="572" y1={osi.y + 21} x2="590" y2={osi.y + 21} stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="594" y={osi.y} width="170" height="42" rx="7" fill={osi.bg} stroke={osi.bd} strokeWidth="1.2" />
          <text x="679" y={osi.y + 25} textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="var(--font-mono)" fill={osi.color}>
            {osi.label}
          </text>
        </g>
      ))}

      <text x="390" y="283" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Shorthand mapping: L2 switch (local LAN) · L3 router (cross-network) · L4/L7 load balancer (splits transport or app traffic).
      </text>
    </svg>
  );
}

function InternetHourglassSvg() {
  return (
    <svg
      viewBox="0 0 780 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="The Internet Hourglass architecture showing many Application and Transport protocols above and many Link and Physical technologies below converging through one single universal Layer 3 Network waist"
    >
      {/* Left Side: Hourglass Polygon Silhouette */}
      <polygon
        points="40,22 460,22 334,126 334,164 460,268 40,268 166,164 166,126"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.6"
      />

      {/* L5 Applications (Wide Top) */}
      <text x="250" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        L5 Applications (Unbounded Innovation)
      </text>
      {[
        { label: 'Web', x: 64, w: 66 },
        { label: 'Video', x: 138, w: 66 },
        { label: 'Email', x: 212, w: 66 },
        { label: 'Gaming', x: 286, w: 70 },
        { label: 'AI APIs', x: 364, w: 72 },
      ].map((app) => (
        <g key={app.label}>
          <rect x={app.x} y="50" width={app.w} height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x={app.x + app.w / 2} y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--purple)">
            {app.label}
          </text>
        </g>
      ))}

      {/* L4 Transport (Narrowing) */}
      <rect x="130" y="84" width="114" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="187" y="100" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--accent)">
        L4 Reliable Stream
      </text>
      <rect x="256" y="84" width="114" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="313" y="100" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--accent)">
        L4 Fast Datagrams
      </text>

      {/* THE NARROW WAIST: L3 Network */}
      <rect x="154" y="122" width="192" height="44" rx="8" fill="var(--ok)" stroke="var(--ok-border)" strokeWidth="2" />
      <text x="250" y="141" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">
        L3 Network Waist (IP)
      </text>
      <text x="250" y="157" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="#e8fff0">
        One universal best-effort packet
      </text>

      {/* L2 Link (Widening) */}
      <text x="250" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        L2 Link Protocols (Any Local Hop)
      </text>
      {[
        { label: 'Ethernet', x: 112, w: 84 },
        { label: 'Wi-Fi', x: 204, w: 72 },
        { label: '5G / LTE', x: 284, w: 94 },
      ].map((link) => (
        <g key={link.label}>
          <rect x={link.x} y="194" width={link.w} height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x={link.x + link.w / 2} y="209" textAnchor="middle" fontSize="9.3" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--warn)">
            {link.label}
          </text>
        </g>
      ))}

      {/* L1 Physical (Wide Base) */}
      {[
        { label: 'Fiber', x: 64, w: 70 },
        { label: 'Copper', x: 142, w: 74 },
        { label: 'Radio', x: 224, w: 70 },
        { label: 'Satellite', x: 302, w: 78 },
        { label: 'Subsea', x: 388, w: 58 },
      ].map((phy) => (
        <g key={phy.label}>
          <rect x={phy.x} y="230" width={phy.w} height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x={phy.x + phy.w / 2} y="244" textAnchor="middle" fontSize="9.3" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--teal)">
            {phy.label}
          </text>
        </g>
      ))}

      {/* Connector arrows from Waist to Right Explanation Cards */}
      <line x1="346" y1="144" x2="486" y2="144" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="484,139 494,144 484,149" fill="var(--ok)" />

      {/* Right Column: Why the Narrow Waist Scales */}
      <rect x="494" y="24" width="272" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="508" y="44" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        M + N instead of M × N
      </text>
      <text x="508" y="61" fontSize="9.3" fill="var(--text-secondary)">
        1,000 apps × 20 link types would need
      </text>
      <text x="508" y="75" fontSize="9.3" fill="var(--text-secondary)">
        20,000 adapters. Via one L3 waist, each
      </text>
      <text x="508" y="89" fontSize="9.3" fontWeight="600" fill="var(--text)">
        only speaks one shared packet format!
      </text>

      <rect x="494" y="110" width="272" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="508" y="130" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        “Everything Over IP, IP Over Anything”
      </text>
      <text x="508" y="147" fontSize="9.3" fill="var(--text-secondary)">
        Keeping L3 minimal (just global address
      </text>
      <text x="508" y="161" fontSize="9.3" fill="var(--text-secondary)">
        + best-effort forwarding) means every
      </text>
      <text x="508" y="175" fontSize="9.3" fontWeight="600" fill="var(--ok)">
        future radio or laser works automatically.
      </text>

      <rect x="494" y="196" width="272" height="70" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="508" y="216" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        The One Trade-Off: Waist Ossification
      </text>
      <text x="508" y="233" fontSize="9.3" fill="var(--text-secondary)">
        Because the entire world depends on L3,
      </text>
      <text x="508" y="247" fontSize="9.3" fill="var(--text-secondary)">
        changing the waist itself (e.g., IPv4 → IPv6)
      </text>
      <text x="508" y="261" fontSize="9.3" fontWeight="600" fill="var(--warn)">
        takes decades of global coordination.
      </text>
    </svg>
  );
}

function EncapsulationSvg() {
  return (
    <svg
      viewBox="0 0 780 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Encapsulation prepending Transport, Network, and Link headers plus error checksum around a constant-width Data payload down the sender stack, an intermediate router inspecting only up to Layer 3 and swapping the Link header and checksum, and the receiver stripping headers back up to the application"
    >
      {/* Column Titles */}
      <text x="133" y="17" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Sender Host (Encapsulate ↓)
      </text>
      <text x="390" y="17" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        Intermediate Router (L1–L3 Only!)
      </text>
      <text x="647" y="17" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        Receiver Host (Decapsulate ↑)
      </text>

      {/* Sender Stack */}
      <rect x="16" y="26" width="234" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Sender L5 App — Data box fixed at x=130, width=84 */}
      <text x="24" y="50" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">L5</text>
      <rect x="130" y="34" width="84" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="172" y="50" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--purple)">
        "GET /home"
      </text>

      {/* Sender L4 Transport */}
      <text x="24" y="92" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">L4</text>
      <rect x="104" y="76" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="117" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="130" y="76" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="172" y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>

      {/* Sender L3 Network */}
      <text x="24" y="134" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">L3</text>
      <rect x="78" y="118" width="26" height="24" rx="3" fill="var(--ok)" />
      <text x="91" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">N</text>
      <rect x="104" y="118" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="117" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="130" y="118" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="172" y="134" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>

      {/* Sender L2 Link */}
      <text x="24" y="176" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">L2</text>
      <rect x="52" y="160" width="26" height="24" rx="3" fill="var(--warn)" />
      <text x="65" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">L₁</text>
      <rect x="78" y="160" width="26" height="24" rx="3" fill="var(--ok)" />
      <text x="91" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">N</text>
      <rect x="104" y="160" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="117" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="130" y="160" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="172" y="176" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>
      <rect x="214" y="160" width="30" height="24" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="229" y="176" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">CHK</text>

      {/* Sender L1 Physical */}
      <text x="133" y="226" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--teal)">
        L1 Physical: 01011001… (Wire #1)
      </text>

      {/* Downward arrows inside Sender (aligned on invariant Data center x=172) */}
      <line x1="172" y1="60" x2="172" y2="73" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="172" y1="102" x2="172" y2="115" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="172" y1="144" x2="172" y2="157" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Middle: Router (Only L1-L3!) */}
      <rect x="278" y="102" width="224" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="390" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Never opens L4 Transport or L5 App!
      </text>

      <rect x="292" y="114" width="196" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="390" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        L3 Network Lookup (N Unchanged)
      </text>
      <text x="390" y="145" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read [N] Dest → pick Wire #2
      </text>

      <rect x="292" y="162" width="196" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="390" y="178" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        L2 Link Re-Wrap + New Checksum
      </text>
      <text x="390" y="193" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Verify CHK, strip [L₁] → wrap [L₂]
      </text>

      <text x="390" y="228" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--teal)">
        L1 Physical: Wire #1 → Wire #2
      </text>

      {/* Wire 1 & Wire 2 connectors */}
      <path d="M 133 244 L 133 264 L 340 264 L 340 244" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="335,248 340,240 345,248" fill="var(--teal)" />
      <text x="236" y="278" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Hop 1 (Wi-Fi): [L₁ | N | T | Data | CHK]
      </text>

      <path d="M 440 244 L 440 264 L 647 264 L 647 244" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="642,248 647,240 652,248" fill="var(--teal)" />
      <text x="544" y="278" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Hop 2 (Fiber): [L₂ | N | T | Data | CHK]
      </text>

      {/* Receiver Stack — Data box fixed at x=612, width=84 across ALL 4 layers */}
      <rect x="530" y="26" width="234" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Receiver L5 App */}
      <rect x="612" y="34" width="84" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="654" y="50" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--purple)">
        "GET /home"
      </text>
      <text x="756" y="50" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">L5</text>

      {/* Receiver L4 */}
      <rect x="586" y="76" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="599" y="92" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="612" y="76" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="654" y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>
      <text x="756" y="92" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">L4</text>

      {/* Receiver L3 */}
      <rect x="560" y="118" width="26" height="24" rx="3" fill="var(--ok)" />
      <text x="573" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">N</text>
      <rect x="586" y="118" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="599" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="612" y="118" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="654" y="134" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>
      <text x="756" y="134" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">L3</text>

      {/* Receiver L2 */}
      <rect x="534" y="160" width="26" height="24" rx="3" fill="var(--warn)" />
      <text x="547" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">L₂</text>
      <rect x="560" y="160" width="26" height="24" rx="3" fill="var(--ok)" />
      <text x="573" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">N</text>
      <rect x="586" y="160" width="26" height="24" rx="3" fill="var(--accent)" />
      <text x="599" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">T</text>
      <rect x="612" y="160" width="84" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="654" y="176" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data</text>
      <rect x="696" y="160" width="28" height="24" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="710" y="176" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">CHK</text>
      <text x="756" y="176" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">L2</text>

      <text x="647" y="226" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--teal)">
        L1 Physical: Receive Signals
      </text>

      {/* Upward arrows inside Receiver (aligned on invariant Data center x=654) */}
      <line x1="654" y1="157" x2="654" y2="144" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="654" y1="115" x2="654" y2="102" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="654" y1="73" x2="654" y2="60" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Bottom Inline Legend Strip */}
      <rect x="16" y="290" width="748" height="24" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="390" y="306" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--accent)">T</tspan> = Transport (App Port) ·{' '}
        <tspan fontWeight="700" fill="var(--ok)">N</tspan> = Network (Global Host) ·{' '}
        <tspan fontWeight="700" fill="var(--warn)">L₁/L₂</tspan> = Link (Next-Hop Neighbor) ·{' '}
        <tspan fontWeight="700" fill="var(--warn)">CHK</tspan> = Error Checksum (detects bit flips)
      </text>
    </svg>
  );
}

function EndToEndFailurePathSvg() {
  return (
    <svg
      viewBox="0 0 780 112"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="End-to-end file transfer path from Host A Disk and RAM through Wire 1, Router RAM where bit flips or crashes can occur, Wire 2, to Host B RAM and Disk, showing why only an end-to-end checksum covers the entire path"
    >
      {/* Top End-to-End Bracket */}
      <path d="M 52 24 L 52 14 L 728 14 L 728 24" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="170" y="3" width="440" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="390" y="16" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        End-to-End Checksum &amp; Retries (ONLY check covering the whole path!)
      </text>

      {/* Node 1: Host A Disk */}
      <rect x="16" y="32" width="74" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="53" y="51" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">Host A</text>
      <text x="53" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Disk</text>

      <line x1="90" y1="54" x2="106" y2="54" stroke="var(--border-strong)" strokeWidth="1.6" />
      <polygon points="104,50 110,54 104,58" fill="var(--border-strong)" />

      {/* Node 2: Host A RAM */}
      <rect x="110" y="32" width="74" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="147" y="51" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">Host A</text>
      <text x="147" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RAM</text>

      {/* Wire 1 */}
      <line x1="184" y1="54" x2="294" y2="54" stroke="var(--teal)" strokeWidth="2.4" />
      <polygon points="292,50 298,54 292,58" fill="var(--teal)" />
      <text x="240" y="46" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Wire 1 (L2 CHK ✓)
      </text>

      {/* Middle Node: Router RAM — Failure Zone */}
      <rect x="298" y="28" width="184" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" />
      <text x="390" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Router RAM / Software
      </text>
      <text x="390" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ⚡ Bit flip, bug, or crash!
      </text>

      {/* Wire 2 */}
      <line x1="482" y1="54" x2="592" y2="54" stroke="var(--teal)" strokeWidth="2.4" />
      <polygon points="590,50 596,54 590,58" fill="var(--teal)" />
      <text x="538" y="46" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Wire 2 (L2 CHK ✓)
      </text>

      {/* Node 4: Host B RAM */}
      <rect x="596" y="32" width="74" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="633" y="51" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Host B</text>
      <text x="633" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RAM</text>

      <line x1="670" y1="54" x2="686" y2="54" stroke="var(--border-strong)" strokeWidth="1.6" />
      <polygon points="684,50 690,54 684,58" fill="var(--border-strong)" />

      {/* Node 5: Host B Disk */}
      <rect x="690" y="32" width="74" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="727" y="51" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Host B</text>
      <text x="727" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Disk</text>

      {/* Bottom caption */}
      <text x="390" y="102" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Even if Wire 1 and Wire 2 are 100% error-free, a corrupt byte in Router RAM gets re-signed with a valid Wire 2 checksum!
      </text>
    </svg>
  );
}

function StatMuxBurstSvg() {
  return (
    <svg
      viewBox="0 0 780 148"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Statistical multiplexing: 35 bursty users at 10% duty cycle share a 10 Mbps store-and-forward queue with 0.04% overload probability vs. 10-user hard limit in circuit switching"
    >
      <rect x="8" y="6" width="764" height="136" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

      {/* Left: 35 Bursty Senders */}
      <rect x="20" y="16" width="194" height="116" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="117" y="34" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">
        35 Bursty Flows (p = 0.1)
      </text>
      <text x="117" y="49" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        1 Mbps peak · 0.1 Mbps avg each
      </text>
      {[
        { y: 58, label: 'Flow 1', bursts: [0, 0, 1, 0, 0, 0] },
        { y: 74, label: 'Flow 2', bursts: [1, 0, 0, 0, 0, 0] },
        { y: 90, label: 'Flow 3', bursts: [0, 0, 0, 0, 1, 0] },
        { y: 106, label: 'Flow 35', bursts: [0, 1, 0, 0, 0, 0] },
      ].map((row) => (
        <g key={row.label}>
          <text x="30" y={row.y + 9} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.label}
          </text>
          {row.bursts.map((on, idx) => (
            <rect
              key={`${row.label}-${idx}`}
              x={76 + idx * 21}
              y={row.y}
              width="17"
              height="11"
              rx="2"
              fill={on ? 'var(--accent)' : 'var(--bg-subtle)'}
              stroke={on ? 'var(--accent)' : 'var(--border)'}
            />
          ))}
        </g>
      ))}

      {/* Funnel arrows to Router Queue */}
      <path d="M 214 54 L 258 70" stroke="var(--accent)" strokeWidth="1.8" />
      <path d="M 214 76 L 258 74" stroke="var(--accent)" strokeWidth="1.8" />
      <path d="M 214 102 L 258 78" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="256,69 266,74 256,79" fill="var(--accent)" />

      {/* Center: Store-and-Forward Router Buffer */}
      <rect x="268" y="20" width="212" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="374" y="38" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--warn)">
        Router Output Queue
      </text>
      <text x="374" y="51" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        1. Store full pkt · 2. Lookup · 3. Drain @ 10 Mbps
      </text>
      {/* Queue slots */}
      <rect x="284" y="60" width="180" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {[0, 1, 2].map((slot) => (
        <rect
          key={`q-${slot}`}
          x={292 + slot * 28}
          y="65"
          width="22"
          height="22"
          rx="3"
          fill="var(--warn-soft)"
          stroke="var(--warn)"
        />
      ))}
      <text x="303" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        F3
      </text>
      <text x="331" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        F1
      </text>
      <text x="359" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        F2
      </text>
      <text x="419" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        spare headroom
      </text>
      <text x="374" y="109" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[load] = 3.5 Mbps · P(X &gt; 10) = 0.04%
      </text>
      <text x="374" y="121" textAnchor="middle" fontSize="7.3" fill="var(--danger)">
        Rare burst &gt; 10 → queues (or tail-drops)
      </text>

      {/* Egress wire */}
      <line x1="480" y1="74" x2="520" y2="74" stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="518,69 528,74 518,79" fill="var(--ok)" />

      {/* Right: Shared 10 Mbps Wire vs 10-User Circuit Cap */}
      <rect x="530" y="16" width="230" height="116" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="645" y="34" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">
        Shared 10 Mbps Wire (3.5× Gain)
      </text>
      <rect x="546" y="44" width="198" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <rect x="550" y="48" width="28" height="16" rx="2" fill="var(--accent)" />
      <rect x="582" y="48" width="28" height="16" rx="2" fill="var(--purple)" />
      <rect x="614" y="48" width="28" height="16" rx="2" fill="var(--teal)" />
      <text x="692" y="59" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        99.96% clear!
      </text>
      <rect x="546" y="78" width="198" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="645" y="94" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Circuit Switching Contrast:
      </text>
      <text x="645" y="109" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        10 fixed 1 Mbps slots → 25 users blocked!
      </text>
    </svg>
  );
}

export const packetSwitchingAndLayeringTopic: Topic = {
  id: 'packet-switching-and-layering',
  number: '1.1',
  title: 'Packet Switching & The 5-Layer Internet Stack',
  summary:
    'Start from first principles: network primitives and decimal SI bit-rate units, why packet switching and statistical multiplexing beat dedicated circuits, the 5-layer Internet stack, the Hourglass narrow waist, header encapsulation, and the End-to-End Principle.',
  status: 'ready',
  sections: [
    {
      id: 'packet-switching-and-primitives',
      number: '1.1.1',
      title: 'Building Blocks, Packet Switching & Statistical Multiplexing',
      depth: 'concept',
      summary:
        'Network primitives (hosts, links, L2 switches, L3 routers, packets) and decimal SI bit rates; circuit vs. packet switching; store-and-forward routers and statistical multiplexing probability math.',
      prerequisites: [
        'Basic programming intuition (messages as byte arrays)',
        'Bits and bytes (1 byte = 8 bits)',
      ],
      terms: [
        'Host',
        'Link Bandwidth (R)',
        'L2 Switch',
        'L3 Router',
        'Packet',
        'Header',
        'Payload',
        'Decimal SI Bit Rates',
        'Circuit Switching',
        'Packet Switching',
        'Store-and-Forward',
        'Statistical Multiplexing',
      ],
      slides: [
        {
          id: 'network-primitives-and-units',
          title: 'Building Blocks & Units: Hosts, Links, Switches, Routers & Decimal SI Bits',
          subtitle:
            'Before any protocol jargon, anchor the exact physical nouns and unit rules that every networking calculation depends on.',
          tag: 'First Principles',
          takeaway:
            'Hosts run apps, L2 switches connect local neighbors, L3 routers bridge different networks, and link bandwidth R is always measured in decimal bits/sec (1 Gbps = 10⁹ bps).',
          visual: <NetworkPrimitivesSvg />,
          terms: ['Host', 'Link Bandwidth (R)', 'L2 Switch', 'L3 Router', 'Packet', 'Header', 'Payload', 'Decimal SI Bit Rates'],
          notes: (
            <>
              <p>
                Every network on Earth — from your home Wi-Fi to a hyperscale cloud backbone — is assembled from
                just four concrete building blocks:
              </p>
              <ul>
                <li>
                  <strong>Host (End System):</strong> Any computer running user applications (laptop, smartphone,
                  database server). Hosts sit at the <em>edges</em> of the network and originate or consume data.
                </li>
                <li>
                  <strong>Physical Link (Capacity / Bandwidth <code>R</code>):</strong> A copper wire, glass fiber,
                  or radio channel connecting two devices. Its <strong>bandwidth</strong> (or link rate{' '}
                  <code>R</code>) is how many raw bits per second it can transmit.
                </li>
                <li>
                  <strong>L2 Switch vs. L3 Router:</strong> An <strong>L2 Switch</strong> connects devices on the{' '}
                  <em>same</em> local network (like all laptops plugged into one office closet), forwarding frames
                  between direct neighbors. An <strong>L3 Router</strong> connects <em>different</em> networks
                  together (like your home LAN to your ISP and across the globe), reading global destination
                  addresses and queueing packets onto the next outgoing link.
                </li>
                <li>
                  <strong>Packet = Header + Payload:</strong> Instead of sending a giant raw stream, hosts slice
                  messages into addressed chunks. The <strong>Header</strong> carries delivery metadata (source,
                  destination, control flags); the <strong>Payload</strong> carries your application’s actual bytes.
                </li>
              </ul>
              <Callout kind="invariant" title="Decimal SI Bits/Sec vs. Bytes — Never Mix Them!">
                Storage and RAM sizes are measured in <strong>Bytes</strong> (<code>1 B = 8 bits</code>), often in
                binary powers of 2 (<code>1 KiB = 1,024 B</code>). Networking link speeds are <em>always</em>{' '}
                measured in <strong>decimal SI bits per second</strong>: <code>1 kbps = 10³ bps</code>,{' '}
                <code>1 Mbps = 10⁶ bps</code>, <code>1 Gbps = 10⁹ bps</code>, <code>100 Gbps = 10¹¹ bps</code>.
                That is why a “100 Mbps” Internet plan downloads files at <code>100 ÷ 8 = 12.5 MB/s</code> at most!
              </Callout>
            </>
          ),
        },
        {
          id: 'circuit-vs-packet-switching',
          title: 'The Core Design Choice: Dedicated Lanes vs. Shared Roads',
          subtitle:
            'How do billions of hosts share a finite web of copper wires, glass fibers, and radio waves?',
          tag: 'Starting Point',
          takeaway:
            'Circuit switching locks down capacity even during silence; packet switching chops messages into addressed packets so active senders share the wire dynamically.',
          visual: <CircuitVsPacketSvg />,
          terms: ['Circuit Switching', 'Packet Switching', 'Packet'],
          notes: (
            <>
              <p>
                Before the Internet existed, the world’s largest communication network was the public telephone
                system, built on <strong>Circuit Switching</strong>. When you dialed a friend, telephone circuit
                switches along the route reserved a dedicated end-to-end slice of wire capacity exclusively for
                your call. Nobody else could touch that slice until you hung up — guaranteeing steady, constant
                delay (zero delay variation, which we will formally define as <em>jitter</em> in Section 1.2.1),
                but wasting capacity whenever nobody spoke.
              </p>
              <p>
                Computer traffic behaves completely differently from steady human speech: it is{' '}
                <strong>bursty</strong>. You click a link, download a web page in 200 milliseconds, and then
                read silently for 30 seconds while sending zero bytes. Reserving a dedicated wire for every
                idle browser tab would leave 95%+ of the world’s fiber sitting dark.
              </p>
              <p>
                <strong>Packet Switching</strong> flips the model: every message is chopped into small,
                self-contained chunks called <strong>packets</strong> (typically a few hundred to 1,500 bytes).
                Each packet carries a destination address in its header and rides onto shared wires through
                routers on demand — just like cars from different households sharing a public highway instead of
                paving a private lane for each family.
              </p>
              <Callout kind="research" title="Origins of Packet Switching (1961–1965)">
                Independent work by <strong>Leonard Kleinrock</strong> (MIT, 1961, queueing analysis of message
                networks), <strong>Paul Baran</strong> (RAND Corporation, 1964, survivable distributed packet
                blocks), and <strong>Donald Davies</strong> (UK National Physical Laboratory, 1965, who coined
                the word <em>"packet"</em>) laid the mathematical and architectural foundation for ARPANET and
                the modern Internet.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On Distributed Communications: I. Introduction to Distributed Communications Networks',
              authors: 'Paul Baran',
              venue: 'RAND Corporation Memorandum RM-3420-PR',
              year: 1964,
              note: 'Proposed breaking digital messages into fixed-size addressed blocks routed dynamically across mesh networks.',
            },
            {
              label: 'Information Flow in Large Communication Nets',
              authors: 'Leonard Kleinrock',
              venue: 'RLE Quarterly Progress Report, MIT',
              year: 1961,
              note: 'First mathematical queueing analysis of shared store-and-forward communication links.',
            },
          ],
        },
        {
          id: 'store-and-forward-stat-mux',
          title: 'Store-and-Forward & The Math of Statistical Multiplexing',
          subtitle:
            'Step through why sharing a single link probabilistically serves 3.5× more bursty users than reserving fixed lanes.',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Because bursts rarely peak at the exact same instant, 35 users at 10% duty cycle share a 10-slot link with only ~0.04% overload probability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StatMuxBurstSvg />
              <div className="lab-grid-2">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <Fragment index={0} focusMode="keep">
                    <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.8rem' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        How a Router Works: Store-and-Forward
                      </div>
                      <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        <li><strong>Store:</strong> Receive <em>every bit</em> of an incoming packet into memory before forwarding bit 1.</li>
                        <li><strong>Inspect:</strong> Read its destination address to choose the outgoing link.</li>
                        <li><strong>Queue &amp; Forward:</strong> If the wire is busy, place the packet in an output buffer queue; transmit when the wire frees up.</li>
                      </ol>
                    </div>
                  </Fragment>

                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.6rem 0.8rem' }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                        Setup: 10 Mbps Shared Link (1 Mbps = 10⁶ bits/s)
                      </div>
                      <div className="kv-list">
                        <div className="kv-row">
                          <span style={{ color: 'var(--text-muted)' }}>Shared link capacity R</span>
                          <strong className="mono">10 Mbps (10⁷ bps)</strong>
                        </div>
                        <div className="kv-row">
                          <span style={{ color: 'var(--text-muted)' }}>Each user when active</span>
                          <strong className="mono">1 Mbps (10⁶ bps)</strong>
                        </div>
                        <div className="kv-row">
                          <span style={{ color: 'var(--text-muted)' }}>Duty cycle (active fraction)</span>
                          <strong className="mono">10% (p = 0.1)</strong>
                        </div>
                        <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.35rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Circuit Switching max users</span>
                          <strong className="mono" style={{ color: 'var(--danger)' }}>10 users (hard cap)</strong>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                </div>

                <Fragment index={2} focusMode="highlight">
                  <div
                    className="panel-box"
                    style={{
                      borderTop: '3px solid var(--ok)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.55rem',
                    }}
                  >
                    <div>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        Packet Switching: Put 35 Users on the Exact Same Wire!
                      </div>
                      <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Let <strong className="mono">X</strong> = number of users bursting simultaneously (out of{' '}
                        <strong>35</strong> independent users). Overload happens only if <strong>X &gt; 10</strong>:
                      </p>
                      <MathFormula
                        tex="P(X > 10) = 1 - \sum_{k=0}^{10} \binom{35}{k} (0.1)^k (0.9)^{35-k} \approx 0.000424"
                        display
                      />
                    </div>

                    <div className="lab-banner lab-banner--ok" style={{ padding: '0.5rem 0.7rem' }}>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>0.04% overload probability!</strong>{' '}
                        99.96% of the time, 10 or fewer users are talking, so all <strong>35 users</strong> feel like
                        they own a private wire — <strong>3.5× the capacity</strong> of Circuit Switching.
                      </div>
                    </div>

                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <strong>The Trade-off:</strong> During that rare 0.04% simultaneous spike, packets wait briefly
                      in the router’s queue — and if the queue overflows, packets get <strong>dropped</strong>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Store-and-Forward', 'Statistical Multiplexing', 'Queue', 'Packet Loss'],
          notes: (
            <>
              <p>
                This worked example (famous from Kurose &amp; Ross) explains why packet switching conquered
                global networking. Sharing a wire dynamically without reservations is called{' '}
                <strong>Statistical Multiplexing</strong>: we bet on the Law of Large Numbers that independent
                bursty users will rarely all peak simultaneously.
              </p>
              <p>
                With <code>N = 35</code> users and <code>p = 0.1</code>, the average load is only{' '}
                <code>35 × 0.1 × 1 Mbps = 3.5 Mbps</code> on a 10 Mbps wire. Letting random variable{' '}
                <code>X ~ Binomial(35, 0.1)</code> count simultaneous active senders, the exact tail probability
                that <code>X ≥ 11</code> users transmit during the same instant is <code>0.000424</code>{' '}
                (<code>≈ 0.04%</code>).
              </p>
              <Callout kind="pitfall" title="When Statistical Multiplexing Breaks: Correlated Bursts & DDoS">
                The binomial math assumes users are <em>independent</em>. In production, events can synchronize
                thousands of clients at once — a live sports goal, a flash sale, a global cron job firing at{' '}
                <code>00:00:00 UTC</code>, or a synchronized retry storm after a brief outage. Worse, a malicious{' '}
                <strong>volumetric DDoS attack</strong> deliberately floods shared router queues so legitimate
                users suffer packet drops — the fundamental security trade-off of shared packet switching.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computer Networking: A Top-Down Approach (8th ed.)',
              authors: 'James F. Kurose, Keith W. Ross',
              venue: 'Pearson',
              year: 2021,
              note: 'Chapter 1.3 derives this canonical 35-user statistical multiplexing comparison.',
            },
          ],
        },
      ],
    },
    {
      id: 'layering-encapsulation-e2e',
      number: '1.1.2',
      title: 'Layering, The Hourglass, Encapsulation & The End-to-End Principle',
      depth: 'concept',
      summary:
        'The 5-layer Internet stack vs. 7-layer OSI vocabulary, the Internet Hourglass narrow waist, hop-by-hop header encapsulation and checksums, and the End-to-End Principle.',
      prerequisites: [
        'Section 1.1.1 (Hosts, links, L2 switches, L3 routers, and packet switching)',
      ],
      terms: [
        '5-Layer Internet Stack',
        'OSI Model',
        'Internet Hourglass',
        'Encapsulation',
        'Decapsulation',
        'Checksum',
        'Flow',
        'Best-Effort Delivery',
        'Stateless Core',
        'End-to-End Principle',
      ],
      slides: [
        {
          id: 'five-layer-internet-stack',
          title: 'Why Layering? The 5-Layer Internet Stack',
          subtitle:
            'Instead of rewriting 100 apps for 10 different wires (1,000 implementations), split networking into 5 modular contracts.',
          tag: 'Architecture',
          takeaway:
            'Layering lets each level solve one clean problem — applications don’t care whether bits cross glass fiber, copper cable, or radio waves.',
          visual: <FiveLayerStackSvg />,
          terms: ['5-Layer Internet Stack', 'OSI Model', 'Protocol Layering', 'Datagram', 'Frame'],
          notes: (
            <>
              <p>
                Imagine writing a chat app if networking were one giant blob of code: your chat program would
                have to know how to modulate Wi-Fi radio waves, drive fiber-optic lasers, detect corrupted bits
                on copper cables, find a route across 12 continents, and retry dropped messages. Every time
                someone invented a faster wireless standard, every app on Earth would break.
              </p>
              <p>
                <strong>Layering</strong> applies classic software modularity to networking. Each layer provides
                a crisp service to the layer directly above it while hiding the implementation details of the
                layers below:
              </p>
              <ul>
                <li>
                  <strong>Layer 5 — Application:</strong> Speaks the language of your program (fetching a web
                  page, sending an email, calling an API).
                </li>
                <li>
                  <strong>Layer 4 — Transport:</strong> Delivers data between specific <em>programs</em> running
                  on two hosts, optionally adding ordering and retransmission of lost packets (Chapters 4–5).
                </li>
                <li>
                  <strong>Layer 3 — Network:</strong> Moves packets from a source <em>host</em> to a destination{' '}
                  <em>host</em> across many interconnected networks worldwide (Chapter 3).
                </li>
                <li>
                  <strong>Layer 2 — Link:</strong> Moves a frame across a <em>single</em> local wire or radio
                  hop between two directly connected neighbors, checking for bit corruption via a checksum
                  (Chapter 2).
                </li>
                <li>
                  <strong>Layer 1 — Physical:</strong> Physically pushes raw 0s and 1s across copper, optical
                  fiber, or air.
                </li>
              </ul>
              <Callout kind="production" title="5-Layer Internet vs. 7-Layer OSI — Without Dogma">
                In the 1980s, a standards committee proposed the <strong>7-Layer OSI Model</strong>, which split
                the Application layer into three pieces (Session, Presentation, Application). Modern Internet
                software folds those three into one Application layer (5 practical layers). Practicing engineers
                still use OSI numbers as shorthand: an <strong>"L2 switch"</strong> forwards frames inside one
                local LAN; an <strong>"L3 router"</strong> routes packets across different networks; an{' '}
                <strong>"L4 load balancer"</strong> distributes transport connections without reading app data;
                and an <strong>"L7 proxy"</strong> parses application requests (like HTTP URLs) to route traffic.
              </Callout>
            </>
          ),
        },
        {
          id: 'internet-hourglass-architecture',
          title: 'The Internet Hourglass: Why One Thin Layer 3 Connects Everything',
          subtitle:
            'Hundreds of apps above and dozens of link technologies below all converge on one minimal Network Layer waist.',
          tag: 'Architecture',
          takeaway:
            'The Internet’s narrow waist (one universal L3 packet layer) decouples apps from hardware — letting Wi-Fi, 5G, fiber, and new apps evolve independently.',
          visual: <InternetHourglassSvg />,
          terms: ['Internet Hourglass', 'Narrow Waist', 'Protocol Layering'],
          notes: (
            <>
              <p>
                Look at the shape of the Internet’s protocol ecosystem: wide at the top (thousands of applications),
                wide at the bottom (Ethernet, Wi-Fi, 5G cellular, fiber optics, satellites), and pinched to a{' '}
                <strong>single narrow waist at Layer 3</strong> (the Internet Protocol, IP, which we study in
                Chapter 3).
              </p>
              <p>
                This famous <strong>Hourglass Architecture</strong> is why the Internet scaled to billions of
                devices without central permission. Anyone inventing a new wireless radio only has to carry L3
                packets — instantly making every existing web browser, video app, and API work over it. Anyone
                inventing a new app only has to emit L3 packets — instantly running over every cable and satellite
                on Earth.
              </p>
              <Callout kind="research" title="Design Philosophy of the DARPA Internet Protocols (Clark, 1988)">
                David Clark noted that keeping the L3 narrow waist ultra-minimal — promising only{' '}
                <em>best-effort</em> packet forwarding with zero guarantees — was essential so it could run over
                radically different physical networks (from noisy military packet radio to clean optical fiber).
                The price of that global success is <em>waist ossification</em>: upgrading L3 itself (IPv4 → IPv6)
                takes decades because every router and host on Earth relies on it.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Design Philosophy of the DARPA Internet Protocols',
              authors: 'David D. Clark',
              venue: 'ACM SIGCOMM Computer Communication Review, Vol. 18, No. 4, pp. 106–114',
              year: 1988,
              note: 'Articulated the Internet’s prioritized design goals and why the minimal L3 packet service enables universal interconnection.',
            },
          ],
        },
        {
          id: 'encapsulation-walkthrough',
          title: 'Encapsulation: How a Message Gains & Strips Headers',
          subtitle:
            'Watch headers prepend around an invariant Data payload down the sender, a router swap only L2 on each hop, and the receiver unwrap on arrival.',
          tag: 'Visual Walkthrough',
          takeaway:
            'Each layer prepends its own header (encapsulation) around an untouched payload; routers only inspect up to Layer 3 and replace the Layer 2 header + checksum on every hop.',
          visual: <EncapsulationSvg />,
          terms: ['Encapsulation', 'Decapsulation', 'Header', 'Payload', 'Checksum', 'Hop-by-Hop'],
          notes: (
            <>
              <p>
                Think of <strong>encapsulation</strong> like mailing a confidential letter through an office
                building and then across the country:
              </p>
              <ol>
                <li>
                  You write the letter (<strong>Application payload</strong>) and place it in an envelope
                  addressed to <em>"Accounting Dept"</em> (<strong>Transport header <code>T</code></strong> —
                  which program/port on the machine should receive it).
                </li>
                <li>
                  That goes inside a shipping envelope with the global street address (
                  <strong>Network header <code>N</code></strong> — which host on Earth it is heading to).
                </li>
                <li>
                  To cross just the first physical hop from your laptop to your router, the link layer wraps it
                  in a local courier pouch (<strong>Link header <code>L₁</code></strong>) and appends an{' '}
                  <strong>error checksum (<code>CHK</code>)</strong> — a mathematical fingerprint computed over
                  the frame’s bits so the next receiver can immediately detect if noise flipped a 0 to a 1 on
                  that wire.
                </li>
              </ol>
              <Callout kind="invariant" title="Why Routers Only Implement Layers 1–3">
                Look closely at the middle box in the diagram. The intermediate router verifies the Hop 1{' '}
                <code>CHK</code>, strips the <strong>Link header</strong> (<code>L₁</code>), peeks at the global
                destination in the <strong>Network header</strong> (<code>N</code>) without modifying the
                payload, picks the next outgoing wire, and wraps the packet in a brand-new Link header (
                <code>L₂</code>) + fresh <code>CHK</code> for Hop 2. It <strong>never</strong> parses L4 or L5 —
                letting backbone silicon forward tens of millions of packets per second.
              </Callout>
              <Callout kind="production" title="Cloud & Kubernetes Overlays: Encapsulation Inside Encapsulation">
                Modern cloud VPCs and Kubernetes container networks often wrap an <em>entire</em> packet inside
                an extra outer tunnel header (overlay encapsulation) to route virtual clusters across shared
                datacenter hardware. Every extra encapsulation layer consumes ~50 bytes of the packet’s space —
                leaving slightly fewer bytes for useful application payload (which we quantify as{' '}
                <strong>Goodput</strong> in Section 1.2.2).
              </Callout>
            </>
          ),
        },
        {
          id: 'stat-mux-encapsulation-check',
          title: 'Retrieval Check: Router Encapsulation & Correlated Bursts',
          subtitle:
            'Apply both hop-by-hop encapsulation invariants and statistical multiplexing limits to a live traffic spike.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="During a live championship finale, 5,000 fans on the same neighborhood link tap 'Refresh' during the exact same second. Their web requests cross home Wi-Fi (Hop 1), an ISP L3 router, and a shared fiber uplink (Hop 2) to a cloud server."
              prompt="Which statement accurately describes BOTH what the ISP router does to each packet AND why the shared uplink suddenly suffers heavy packet loss?"
              options={[
                {
                  id: 'a',
                  label: 'It rewrites the L5 message while preserving the original Wi-Fi L2 header to the server, while statistical multiplexing fails because packet switching reserves dedicated lanes',
                  detail: 'Confuses L2 hop-by-hop headers with L5 payloads and packet switching with circuit switching',
                },
                {
                  id: 'b',
                  label: 'It forwards at Layer 1 without parsing any headers, while packet loss happens because optical light slows down inside congested glass fiber under heavy fan demand',
                  detail: 'Routers must parse L2/L3 headers; fiber propagation speed never depends on traffic load',
                },
                {
                  id: 'c',
                  label: 'It swaps the Wi-Fi L2 header for a new fiber L2 header using the unchanged L3 address, while synchronized clicks break statistical independence and overflow its buffer',
                  detail: 'L2 changes per hop, L3 stays end-to-end, and correlated bursts defeat statistical multiplexing',
                },
                {
                  id: 'd',
                  label: 'It replaces the L3 global address with a link MAC and strips the L4 header, while overload occurs because 5,000 users can never share one packet-switched uplink',
                  detail: 'Routers never strip L4 headers, and thousands of bursty users share links smoothly when uncorrelated',
                },
              ]}
              correctId="c"
              explanation="At every hop, an L3 router verifies the incoming L2 checksum, strips the Hop 1 L2 header (Wi-Fi), reads the L3 Network destination address (leaving L3/L4/L5 payload intact), and wraps a brand-new Hop 2 L2 header + checksum for fiber. Meanwhile, statistical multiplexing relies on independent user bursts; when 5,000 fans click simultaneously, correlated demand swamps the router's finite output buffer and triggers packet drops."
            />
          ),
          terms: ['Encapsulation', 'L3 Router', 'Statistical Multiplexing', 'Packet Loss'],
          notes: (
            <>
              <p>
                Walk through both invariants carefully before moving to the End-to-End Principle:
              </p>
              <ul>
                <li>
                  <strong>Hop-by-hop L2 vs. End-to-End L3–L5:</strong> Inside the ISP router, only
                  Layers 1–3 execute. The router strips the Wi-Fi L2 header, verifies the Hop 1 checksum,
                  reads the untouched L3 destination address, and wraps the packet in a brand-new fiber L2
                  header and checksum. Neither the L4 Transport header nor the L5 payload is altered or
                  replaced.
                </li>
                <li>
                  <strong>Why the shared fiber floods:</strong> Statistical multiplexing relies on the
                  independence assumption (<code>X ~ Binomial(N, p)</code>). A live championship finale
                  synchronizes thousands of fans into a correlated burst, overwhelming the router’s
                  finite output queue and causing tail drops — while fiber light speed itself never slows
                  down under congestion.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'end-to-end-principle',
          title: 'The End-to-End Principle: Smart Edges, Simple Core',
          subtitle:
            'Saltzer, Reed & Clark (1984) answered the single most important question in network design: where should reliability live?',
          tag: 'Core Principle',
          fragments: 2,
          takeaway:
            'Reliability, ordering, and encryption belong at the endpoints — keeping core routers stateless and best-effort enabled the modern Internet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <EndToEndFailurePathSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. The Tempting Idea
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      To copy a 1 GB file with zero corruption, why not make every router track each active{' '}
                      <strong>flow</strong> (conversation), reorder packets, and retry every hop?
                    </p>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      If every wire guarantees 100% reliability, can endpoints skip their own{' '}
                      <strong>checksum</strong> (integrity fingerprint) and retries?
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Hop-by-Hop Still Fails
                    </div>
                    <ul style={{ margin: '0 0 0.45rem', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>Bit flips in a router’s RAM or host disk</li>
                      <li>Router crash drops buffered packets</li>
                      <li>Software bug corrupts bytes before sending</li>
                    </ul>
                    <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 600, color: 'var(--danger)' }}>
                      Endpoints MUST still verify an end-to-end checksum anyway!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Best-Effort, Stateless Core
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Routers keep <strong>no per-flow state</strong> and offer <strong>best-effort</strong>{' '}
                      delivery (packets may drop, reorder, duplicate, or corrupt).
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <li><strong>File transfers:</strong> add retries &amp; ordering at edges</li>
                      <li><strong>Live video / gaming:</strong> skip late packets for low latency</li>
                      <li><strong>Privacy:</strong> encrypt end-to-end without trusting routers</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['End-to-End Principle', 'Best-Effort Delivery', 'Stateless Core', 'Checksum', 'Flow'],
          notes: (
            <>
              <p>
                In 1984, <strong>Jerome H. Saltzer, David P. Reed, and David D. Clark</strong> published{' '}
                <em>"End-to-End Arguments in System Design"</em> — arguably the single most influential paper
                in systems architecture. First, pin down the three core terms behind their argument:
              </p>
              <ul>
                <li>
                  <strong>Best-Effort Delivery:</strong> The network core tries to forward every packet quickly,
                  but makes <em>no guarantee</em> — packets may be <strong>dropped, reordered, duplicated, or
                  corrupted</strong>.
                </li>
                <li>
                  <strong>Stateless Core (No Per-Flow State):</strong> A <em>flow</em> is one logical
                  conversation between two apps. Core routers do not allocate memory to remember active flows;
                  they simply read each packet’s L3 header independently and forward it.
                </li>
                <li>
                  <strong>End-to-End Checksum:</strong> A mathematical integrity check computed by the sending
                  host and verified by the receiving host — the only check that catches faults inside host disks,
                  host RAM, and intermediate router memory.
                </li>
              </ul>
              <Callout kind="invariant" title="The End-to-End Argument (Saltzer, Reed & Clark, 1984)">
                A function (like guaranteed delivery, duplicate suppression, or end-to-end encryption) can
                only be implemented completely and correctly with the knowledge and help of the{' '}
                <strong>application standing at the endpoints</strong>. Therefore, placing an incomplete
                version of that function inside the network core is redundant for correctness — and imposes
                unwanted cost and latency on every application that does not need it.
              </Callout>
              <p>
                <strong>Nuance — When IS a low-level mechanism justified?</strong> Saltzer, Reed &amp; Clark
                explicitly note one valid exception: <strong>performance optimization</strong>. On a noisy
                wireless radio link where 10% of frames suffer interference, retrying a damaged frame locally
                at the Link Layer (in microseconds) avoids waiting an entire 100 ms cross-continent round trip
                for the endpoints to notice. Even then, the endpoints <em>still</em> keep their own end-to-end
                integrity check for true correctness.
              </p>
            </>
          ),
          references: [
            {
              label: 'End-to-End Arguments in System Design',
              authors: 'J. H. Saltzer, D. P. Reed, D. D. Clark',
              venue: 'ACM Transactions on Computer Systems (TOCS), Vol. 2, No. 4, pp. 277–288',
              year: 1984,
              note: 'The foundational paper explaining why reliability and security belong at the endpoints.',
            },
          ],
        },
        {
          id: 'packet-switching-layering-check',
          title: 'Retrieval Check: Putting Smarts in Core Routers',
          subtitle: 'Apply packet switching, layering, and the End-to-End Principle to a real design review.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An architect proposes upgrading all core Internet routers so they track every active flow, buffer out-of-order packets, and guarantee 100% reliable in-order hop-by-hop delivery — claiming endpoints can then remove their own checksums and retry logic."
              prompt="Why does this proposal violate the End-to-End Principle and harm real applications?"
              options={[
                {
                  id: 'a',
                  label: 'Store-and-forward routers lack sufficient SRAM to buffer even a single full packet',
                  detail: 'Routers must forward individual bits before receiving the packet header',
                },
                {
                  id: 'b',
                  label: 'Strict layering requires routers to inspect and rewrite Layer 5 payloads on every hop',
                  detail: 'Routers operate at Layer 5 rather than Layer 3',
                },
                {
                  id: 'c',
                  label: 'Statistical multiplexing only works when users reserve dedicated fixed circuits first',
                  detail: 'Packet switching forbids sharing a link without pre-allocation',
                },
                {
                  id: 'd',
                  label: 'Endpoints still need end-to-end checks, and per-flow router state slows forwarding',
                  detail: 'Core complexity adds overhead for everyone without eliminating end-to-end checks',
                },
              ]}
              correctId="d"
              explanation="Hop-by-hop guarantees cannot catch corruptions in host memory, disk, or router crashes — so endpoints must still run end-to-end checksums and retries. Meanwhile, forcing core routers to track per-flow state and enforce in-order delivery ruins scalability and actively hurts real-time apps (voice, gaming, video) that would rather skip a lost 20 ms frame than freeze the call."
            />
          ),
          terms: ['End-to-End Principle', 'Stateless Core', 'Best-Effort Delivery'],
          notes: (
            <>
              <p>
                This diagnostic highlights the core architectural bargain of the Internet. Store-and-forward
                routers <em>do</em> buffer full packets in high-speed memory (so option A is false), and
                strict layering forbids core routers from inspecting L5 payloads (so option B is backwards).
                Statistical multiplexing thrives without fixed circuit reservations (ruling out option C).
              </p>
              <p>
                Instead, forcing reliability into the core violates Saltzer, Reed &amp; Clark’s{' '}
                <strong>End-to-End Principle</strong>: hop-by-hop retries cannot catch bit flips inside
                router RAM, OS bugs, or disk corruption, so endpoints must still run end-to-end checksums
                and retries anyway — while core per-flow state hurts scalability and penalizes real-time
                apps (voice, live video, gaming) that prefer skipping a lost frame over waiting for
                in-order recovery.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
