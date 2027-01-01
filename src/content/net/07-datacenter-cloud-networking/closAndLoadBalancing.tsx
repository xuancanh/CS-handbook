import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ClosEcmpLoadBalancerLab } from './labs/ClosEcmpLoadBalancerLab';

function ThreeTierVsClosSvg() {
  return (
    <svg
      viewBox="0 0 860 214"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of legacy 3-tier datacenter tree with oversubscription and STP blocked links versus a flat Leaf-Spine Clos fabric"
    >
      {/* Left Box: Classical 3-Tier Tree */}
      <rect
        x="10"
        y="8"
        width="405"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text
        x="212"
        y="28"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="var(--danger)"
      >
        Legacy 3-Tier Tree (Core → Agg → Edge/ToR)
      </text>

      {/* Core Switch */}
      <rect
        x="134"
        y="40"
        width="156"
        height="27"
        rx="6"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text
        x="212"
        y="57"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="var(--danger)"
      >
        Core ($500k Chassis)
      </text>

      {/* Aggregation Switches */}
      <rect
        x="68"
        y="94"
        width="104"
        height="25"
        rx="6"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text
        x="120"
        y="110"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="650"
        fill="var(--text)"
      >
        Aggregation 1
      </text>
      <rect
        x="252"
        y="94"
        width="104"
        height="25"
        rx="6"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text
        x="304"
        y="110"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="650"
        fill="var(--text)"
      >
        Aggregation 2
      </text>

      {/* Links Core <-> Agg */}
      <line x1="185" y1="67" x2="120" y2="94" stroke="var(--danger)" strokeWidth="2.5" />
      <line x1="239" y1="67" x2="304" y2="94" stroke="var(--danger)" strokeWidth="2.5" />
      <text
        x="212"
        y="86"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--danger)"
      >
        10:1 Oversubscribed!
      </text>

      {/* ToR / Edge Switches */}
      {[34, 132, 230, 328].map((x, idx) => (
        <g key={x}>
          <rect
            x={x}
            y="147"
            width="66"
            height="24"
            rx="5"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
          />
          <text
            x={x + 33}
            y="162"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="650"
            fill="var(--text)"
          >
            ToR {idx + 1}
          </text>
        </g>
      ))}

      {/* Active links Agg -> ToR */}
      <line x1="100" y1="119" x2="67" y2="147" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="138" y1="119" x2="165" y2="147" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="286" y1="119" x2="263" y2="147" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="324" y1="119" x2="361" y2="147" stroke="var(--accent)" strokeWidth="1.8" />

      {/* STP Blocked Redundant Links */}
      <line
        x1="145"
        y1="119"
        x2="263"
        y2="147"
        stroke="var(--danger)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <line
        x1="280"
        y1="119"
        x2="165"
        y2="147"
        stroke="var(--danger)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <rect
        x="120"
        y="178"
        width="184"
        height="20"
        rx="10"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
      />
      <text
        x="212"
        y="191"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--danger)"
      >
        L2 STP blocks 50% links ✕
      </text>

      {/* Right Box: Leaf-Spine Clos Fabric */}
      <rect
        x="445"
        y="8"
        width="405"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.6"
      />
      <text
        x="647"
        y="28"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="var(--ok)"
      >
        Leaf–Spine Clos Fabric (L3 eBGP/OSPF to ToR)
      </text>

      {/* 4 Spines */}
      {[492, 578, 664, 750].map((x, idx) => (
        <g key={x}>
          <rect
            x={x}
            y="46"
            width="64"
            height="26"
            rx="6"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.5"
          />
          <text
            x={x + 32}
            y="63"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill="var(--ok)"
          >
            Spine {idx + 1}
          </text>
        </g>
      ))}

      {/* Full Bipartite Mesh Lines */}
      {[524, 610, 696, 782].map((sx) =>
        [502, 598, 694, 790].map((lx) => (
          <line
            key={`${sx}-${lx}`}
            x1={sx}
            y1="72"
            x2={lx}
            y2="144"
            stroke="var(--ok)"
            strokeWidth="1.25"
            opacity="0.55"
          />
        ))
      )}

      {/* 4 Leaves */}
      {[468, 564, 660, 756].map((x, idx) => (
        <g key={x}>
          <rect
            x={x}
            y="144"
            width="68"
            height="26"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
            strokeWidth="1.5"
          />
          <text
            x={x + 34}
            y="161"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill="var(--accent)"
          >
            Leaf {idx + 1}
          </text>
        </g>
      ))}

      <rect
        x="477"
        y="178"
        width="340"
        height="20"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
      />
      <text
        x="647"
        y="191"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fontWeight="700"
        fill="var(--ok)"
      >
        100% Links Active · 1:1 Full Bisection Bandwidth
      </text>
    </svg>
  );
}

function WorkedK4FatTreeSvg() {
  // k = 4 Fat-Tree: 4 Core switches, 4 Pods, each Pod has 2 Agg + 2 Edge switches, 4 hosts/pod = 16 hosts
  const coreX = [205, 345, 515, 655];
  const podStarts = [20, 232, 444, 656];

  return (
    <svg
      viewBox="0 0 860 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked k=4 Fat-Tree Clos topology with 4 Core switches, 4 Pods of 2 Aggregation and 2 Edge switches, and 16 hosts showing 3-switch same-pod vs 5-switch cross-pod paths"
    >
      {/* Core Tier Label */}
      <text x="14" y="25" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Core Tier
      </text>
      <text x="14" y="37" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (k/2)² = 4 sw
      </text>

      {/* Core Switches */}
      {coreX.map((cx, idx) => (
        <g key={cx}>
          <rect
            x={cx - 38}
            y="10"
            width="76"
            height="28"
            rx="6"
            fill={idx === 0 ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
            stroke={idx === 0 ? 'var(--purple)' : 'var(--purple-border)'}
            strokeWidth={idx === 0 ? 2 : 1.3}
          />
          <text
            x={cx}
            y="28"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill="var(--purple)"
          >
            Core {idx}
          </text>
        </g>
      ))}

      {/* Core <-> Agg Links (Core 0,1 -> Agg 0 of each Pod; Core 2,3 -> Agg 1 of each Pod) */}
      {podStarts.map((px, pIdx) => {
        const agg0X = px + 48;
        const agg1X = px + 138;
        return (
          <g key={`core-links-${pIdx}`}>
            {/* Core 0,1 to Agg 0 */}
            <line
              x1={coreX[0]}
              y1="38"
              x2={agg0X}
              y2="78"
              stroke={pIdx === 0 || pIdx === 3 ? 'var(--purple)' : 'var(--border-strong)'}
              strokeWidth={pIdx === 0 || pIdx === 3 ? 2.4 : 0.9}
              opacity={pIdx === 0 || pIdx === 3 ? 1 : 0.35}
            />
            <line
              x1={coreX[1]}
              y1="38"
              x2={agg0X}
              y2="78"
              stroke="var(--border-strong)"
              strokeWidth="0.9"
              opacity="0.35"
            />
            {/* Core 2,3 to Agg 1 */}
            <line
              x1={coreX[2]}
              y1="38"
              x2={agg1X}
              y2="78"
              stroke="var(--border-strong)"
              strokeWidth="0.9"
              opacity="0.35"
            />
            <line
              x1={coreX[3]}
              y1="38"
              x2={agg1X}
              y2="78"
              stroke="var(--border-strong)"
              strokeWidth="0.9"
              opacity="0.35"
            />
          </g>
        );
      })}

      {/* 4 Pods */}
      {podStarts.map((px, pIdx) => {
        const agg0X = px + 48;
        const agg1X = px + 138;
        const edge0X = px + 48;
        const edge1X = px + 138;
        return (
          <g key={`pod-${pIdx}`}>
            <rect
              x={px}
              y="62"
              width="186"
              height="164"
              rx="8"
              fill="var(--bg-elevated)"
              stroke={
                pIdx === 0 || pIdx === 3
                  ? 'var(--accent-border)'
                  : 'var(--border)'
              }
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <text
              x={px + 93}
              y="74"
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill="var(--text-muted)"
            >
              Fat-Tree Pod {pIdx} (4 hosts)
            </text>

            {/* Intra-pod Agg <-> Edge mesh */}
            <line
              x1={agg0X}
              y1="102"
              x2={edge0X}
              y2="138"
              stroke={
                pIdx === 0
                  ? 'var(--purple)'
                  : pIdx === 3
                  ? 'var(--purple)'
                  : pIdx === 1
                  ? 'var(--ok)'
                  : 'var(--border-strong)'
              }
              strokeWidth={pIdx === 0 || pIdx === 1 || pIdx === 3 ? 2.3 : 1.1}
              opacity={pIdx === 2 ? 0.45 : 1}
            />
            <line
              x1={agg0X}
              y1="102"
              x2={edge1X}
              y2="138"
              stroke={pIdx === 1 ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={pIdx === 1 ? 2.3 : 1.1}
              opacity={pIdx === 1 ? 1 : 0.45}
            />
            <line
              x1={agg1X}
              y1="102"
              x2={edge0X}
              y2="138"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              opacity="0.45"
            />
            <line
              x1={agg1X}
              y1="102"
              x2={edge1X}
              y2="138"
              stroke="var(--border-strong)"
              strokeWidth="1.1"
              opacity="0.45"
            />

            {/* Agg Switches */}
            {[
              { x: agg0X, lbl: 'Agg 0', hi: pIdx === 0 || pIdx === 3 ? 'purple' : pIdx === 1 ? 'ok' : '' },
              { x: agg1X, lbl: 'Agg 1', hi: '' },
            ].map((sw) => (
              <g key={sw.lbl}>
                <rect
                  x={sw.x - 32}
                  y="78"
                  width="64"
                  height="24"
                  rx="5"
                  fill={
                    sw.hi === 'purple'
                      ? 'var(--purple-soft)'
                      : sw.hi === 'ok'
                      ? 'var(--ok-soft)'
                      : 'var(--bg-subtle)'
                  }
                  stroke={
                    sw.hi === 'purple'
                      ? 'var(--purple)'
                      : sw.hi === 'ok'
                      ? 'var(--ok)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={sw.hi ? 1.7 : 1.2}
                />
                <text
                  x={sw.x}
                  y="93"
                  textAnchor="middle"
                  fontSize="8.6"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  {sw.lbl}
                </text>
              </g>
            ))}

            {/* Edge / ToR Switches */}
            {[
              { x: edge0X, lbl: 'Edge 0', hi: pIdx === 0 || pIdx === 3 ? 'purple' : pIdx === 1 ? 'ok' : '' },
              { x: edge1X, lbl: 'Edge 1', hi: pIdx === 1 ? 'ok' : '' },
            ].map((sw) => (
              <g key={sw.lbl}>
                <rect
                  x={sw.x - 32}
                  y="138"
                  width="64"
                  height="24"
                  rx="5"
                  fill={
                    sw.hi === 'purple'
                      ? 'var(--purple-soft)'
                      : sw.hi === 'ok'
                      ? 'var(--ok-soft)'
                      : 'var(--accent-soft)'
                  }
                  stroke={
                    sw.hi === 'purple'
                      ? 'var(--purple)'
                      : sw.hi === 'ok'
                      ? 'var(--ok)'
                      : 'var(--accent-border)'
                  }
                  strokeWidth={sw.hi ? 1.7 : 1.2}
                />
                <text
                  x={sw.x}
                  y="153"
                  textAnchor="middle"
                  fontSize="8.6"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill="var(--text)"
                >
                  {sw.lbl}
                </text>
              </g>
            ))}

            {/* 4 Hosts per Pod */}
            {[0, 1, 2, 3].map((hIdx) => {
              const hx = px + 26 + hIdx * 44;
              const parentX = hIdx < 2 ? edge0X : edge1X;
              const hostNum = pIdx * 4 + hIdx;
              const isCrossEnd = hostNum === 0 || hostNum === 12;
              const isSameEnd = hostNum === 4 || hostNum === 6;
              return (
                <g key={hostNum}>
                  <line
                    x1={parentX}
                    y1="162"
                    x2={hx}
                    y2="188"
                    stroke={
                      isCrossEnd
                        ? 'var(--purple)'
                        : isSameEnd
                        ? 'var(--ok)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isCrossEnd || isSameEnd ? 2 : 1}
                  />
                  <rect
                    x={hx - 16}
                    y="188"
                    width="32"
                    height="24"
                    rx="4"
                    fill={
                      isCrossEnd
                        ? 'var(--purple-soft)'
                        : isSameEnd
                        ? 'var(--ok-soft)'
                        : 'var(--bg-subtle)'
                    }
                    stroke={
                      isCrossEnd
                        ? 'var(--purple)'
                        : isSameEnd
                        ? 'var(--ok)'
                        : 'var(--border)'
                    }
                    strokeWidth={isCrossEnd || isSameEnd ? 1.6 : 1}
                  />
                  <text
                    x={hx}
                    y="203"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    H{hostNum}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function TieredIngressSvg() {
  return (
    <svg
      viewBox="0 0 860 192"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-tier hyperscale ingress load balancing pipeline from BGP Anycast to L4 Maglev/Katran to L7 Envoy proxies and application backends"
    >
      <defs>
        <marker
          id="tierArrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Tier 0: Internet + BGP Anycast */}
      <rect
        x="8"
        y="20"
        width="176"
        height="152"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="96" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Tier 0: Global Edge
      </text>
      <text
        x="96"
        y="59"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        BGP Anycast + ECMP
      </text>
      <rect x="18" y="72" width="156" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="96" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Same VIP /24 at 300 PoPs
      </text>
      <text x="96" y="101" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        BGP picks nearest PoP
      </text>
      <rect x="18" y="118" width="156" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="96" y="135" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Border Router ECMP
      </text>
      <text x="96" y="149" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Spreads VIP → L4 Fleet
      </text>

      <line x1="184" y1="96" x2="212" y2="96" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tierArrow)" />

      {/* Tier 1: L4 Load Balancers */}
      <rect
        x="216"
        y="20"
        width="206"
        height="152"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.6"
      />
      <text x="319" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Tier 1: L4 Load Balancer
      </text>
      <text x="319" y="59" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Maglev · Katran (NIC Fast-Path)
      </text>
      {[76, 114].map((y, idx) => (
        <g key={y}>
          <rect x="228" y={y} width="182" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x="319" y={y + 18} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
            L4 Node #{idx + 1} (100G Line-Rate)
          </text>
        </g>
      ))}
      <text x="319" y="160" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Consistent Hash + Direct Return
      </text>

      <line x1="422" y1="96" x2="450" y2="96" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tierArrow)" />

      {/* Tier 2: L7 Reverse Proxies */}
      <rect
        x="454"
        y="20"
        width="204"
        height="152"
        rx="10"
        fill="var(--purple-soft)"
        stroke="var(--purple-border)"
        strokeWidth="1.6"
      />
      <text x="556" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Tier 2: L7 Reverse Proxy
      </text>
      <text x="556" y="59" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Envoy · NGINX · HAProxy
      </text>
      {[76, 114].map((y, idx) => (
        <g key={y}>
          <rect x="468" y={y} width="176" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
          <text x="556" y={y + 18} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
            Envoy #{idx + 1} (TLS + HTTP/2)
          </text>
        </g>
      ))}
      <text x="556" y="160" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Per-Request LB · Retries · Auth
      </text>

      <line x1="658" y1="96" x2="686" y2="96" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tierArrow)" />

      {/* Tier 3: Application Backends */}
      <rect
        x="690"
        y="20"
        width="162"
        height="152"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="771" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Tier 3: Backends
      </text>
      <text x="771" y="59" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        App Containers / Servers
      </text>
      {[72, 102, 132].map((y, idx) => (
        <g key={y}>
          <rect x="702" y={y} width="138" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="771" y={y + 15} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            Backend DIP 10.4.0.{idx + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NatVsDsrLoopbackSvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Why direct reply with DIP fails TCP 4-tuple check versus how Direct Server Return binds VIP on backend loopback with arp_ignore=1"
    >
      <defs>
        <marker id="natRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="natOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="natBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: Why Naive DNAT Breaks Direct Return */}
      <rect x="10" y="8" width="412" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="216" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Why Classic L4 DNAT Must Hairpin Through LB
      </text>

      <rect x="24" y="64" width="90" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="69" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Client</text>
      <text x="69" y="99" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Expects VIP</text>

      <rect x="164" y="42" width="102" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="215" y="59" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">L4 DNAT LB</text>
      <text x="215" y="73" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">Dst: VIP → DIP</text>

      <rect x="314" y="64" width="94" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="361" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Backend</text>
      <text x="361" y="99" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Only has DIP</text>

      <line x1="114" y1="74" x2="160" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#natBlue)" />
      <line x1="266" y1="62" x2="310" y2="74" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#natBlue)" />

      {/* Failed Direct Return Arrow */}
      <line x1="314" y1="102" x2="118" y2="102" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#natRed)" />
      <text x="216" y="121" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Reply Src=DIP → Client drops / sends TCP RST!
      </text>

      <rect x="24" y="136" width="384" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="216" y="153" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        TCP 4-Tuple Mismatch: Client opened (Client, VIP) — NOT (Client, DIP)
      </text>
      <text x="216" y="169" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        So L4 NAT must SNAT or route ALL return bytes back through LB!
      </text>

      {/* Right Panel: DSR Loopback VIP + Weak Host Fix */}
      <rect x="438" y="8" width="412" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="644" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        How DSR Solves It: Loopback VIP + arp_ignore=1
      </text>

      <rect x="452" y="64" width="90" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="497" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Client</text>
      <text x="497" y="99" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">Matches VIP ✓</text>

      <rect x="590" y="42" width="108" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="644" y="59" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">L4 DSR LB</text>
      <text x="644" y="73" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">Encap → DIP</text>

      <rect x="738" y="56" width="98" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="787" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">Backend</text>
      <text x="787" y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">eth0 = DIP</text>
      <text x="787" y="102" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">lo = VIP!</text>

      <line x1="542" y1="74" x2="586" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#natBlue)" />
      <line x1="698" y1="62" x2="734" y2="74" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#natBlue)" />

      {/* Successful DSR Return Arrow */}
      <line x1="738" y1="104" x2="546" y2="104" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#natOk)" />
      <text x="644" y="122" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Direct Reply Src=VIP → Client accepts (LB Bypassed!)
      </text>

      <rect x="452" y="136" width="384" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="644" y="153" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Linux Weak Host Model Trap: eth0 replies to ARP for lo&apos;s VIP by default!
      </text>
      <text x="644" y="169" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Fix: sysctl arp_ignore=1 &amp; arp_announce=2 (only LB advertises VIP)
      </text>
    </svg>
  );
}

export const closAndLoadBalancingTopic: Topic = {
  id: 'clos-and-load-balancing',
  number: '7.1',
  title: 'Clos Fabrics, ECMP & L4/L7 Load Balancing',
  summary:
    'Why classical 3-tier enterprise trees collapsed under East–West traffic, how Clos / Leaf-Spine Fat-Tree fabrics deliver 1:1 full bisection bandwidth on commodity silicon, why 5-tuple ECMP suffers elephant-flow hash collisions, and how production ingress tiers pair BGP Anycast, Maglev/Katran L4 DSR, and Envoy L7 proxies.',
  status: 'ready',
  sections: [
    {
      id: 'clos-fabrics-ecmp',
      number: '7.1.1',
      title: 'Why 3-Tier Trees Collapsed — Clos Fabrics & ECMP',
      depth: 'concept',
      summary:
        'From oversubscribed 3-tier trees and Spanning Tree bottlenecks to worked k=4 Fat-Trees, non-blocking Clos fabrics, 5-tuple ECMP hashing, polarization, and elephant-flow collisions.',
      prerequisites: [
        'Chapter 2: Ethernet Switching, Broadcast Storms & Spanning Tree Protocol (STP)',
        'Chapter 3: IP Forwarding, OSPF & Path-Vector BGP Routing',
        'Chapter 4–5: TCP 5-Tuple, 3× Dup-ACK Fast Retransmit & Congestion Control',
      ],
      terms: [
        'East–West Traffic',
        'North–South Traffic',
        'Top-of-Rack (ToR) Switch',
        'Oversubscription Ratio',
        'Bisection Bandwidth',
        'Clos Network (Folded 3-Stage & 5-Stage)',
        'Leaf-Spine Topology',
        'Fat-Tree Pod',
        'ECMP (Equal-Cost Multi-Path) & Polarization',
        'Elephant Flow vs. Mice Flow',
      ],
      slides: [
        {
          id: 'three-tier-collapse',
          title: 'From North–South to East–West: Why 3-Tier Trees Collapsed',
          subtitle:
            'Enterprise networks assumed clients talked to servers; modern datacenters talk overwhelmingly to themselves',
          tag: 'Motivation',
          fragments: 3,
          takeaway:
            'East–West microservice fan-out and distributed storage traffic shattered oversubscribed 3-tier trees where L2 STP disabled half the links.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ThreeTierVsClosSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.52rem 0.82rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '0.35rem 0.85rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div>
                  <strong>Clos:</strong> Multi-stage non-blocking Leaf–Spine topology named after{' '}
                  <strong>Charles Clos (1953)</strong>.
                </div>
                <div>
                  <strong>STP (Spanning Tree Protocol):</strong> Blocks redundant Layer-2 links to
                  prevent broadcast loops.
                </div>
                <div>
                  <strong>eBGP / OSPF:</strong> External BGP / Open Shortest Path First — Layer-3
                  routing protocols running to racks.
                </div>
                <div>
                  <strong>1:1 Full Bisection Bandwidth:</strong> Every server can talk to any other
                  server simultaneously at full wire speed without oversubscription.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">East–West Dominance (&gt;80% of Bytes)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>North–South</strong> is external user ↔ server traffic.{' '}
                      <strong>East–West</strong> is server ↔ server traffic (RPC fan-out,
                      Spark shuffles, storage replication) — saturating upper tree links.
                    </p>
                  </div>
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                      <div className="panel-box-title">10:1 Oversubscription Wall</div>
                      <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        A Top-of-Rack (<strong>ToR</strong>) switch squeezes 40×10G hosts
                        onto 40G uplinks, starving cross-rack traffic at the Core.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                      <div className="panel-box-title">L2 STP &amp; $500k Chassis Tax</div>
                      <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Layer-2 <strong>STP</strong> (Spanning Tree Protocol) disables 50% of
                        redundant uplinks to prevent loops while proprietary Core chassis cost
                        $500K+ each.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional enterprise and early-2000s datacenter networks were built as
                hierarchical <strong>3-tier trees</strong>: servers plugged into an{' '}
                <em>Edge / Top-of-Rack (ToR)</em> switch, racks connected to{' '}
                <em>Aggregation</em> switches, and aggregation switches converged on a
                pair of massive, proprietary <em>Core</em> routers. That design assumed
                most bytes entered or exited the datacenter (<strong>North–South</strong>
                ), so squeezing bandwidth upward via <strong>5:1 to 20:1 oversubscription</strong>{' '}
                saved money.
              </p>
              <p>
                Two metrics formalize how badly a tree chokes under modern{' '}
                <strong>East–West</strong> workloads:
              </p>
              <ul>
                <li>
                  <strong>Oversubscription Ratio:</strong> Aggregate host-facing port
                  bandwidth divided by uplink bandwidth at a switch tier. A 10:1
                  oversubscribed rack caps cross-rack traffic at 10% of server line rate.
                </li>
                <li>
                  <strong>Bisection Bandwidth:</strong> Partition the datacenter&apos;s{' '}
                  <MathFormula tex="N" /> servers into two equal halves of{' '}
                  <MathFormula tex="N/2" /> servers in the worst possible way; the{' '}
                  <em>bisection bandwidth</em> is the minimum total link capacity crossing
                  that cut. <strong>1:1 full bisection bandwidth</strong> (non-blocking)
                  means every server in half A can simultaneously saturate its NIC talking
                  to a distinct partner in half B.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why L2 STP Cannot Scale a Datacenter">
                As established in Chapter 2, Spanning Tree Protocol (STP) forces an
                arbitrary graph into a single active tree to prevent broadcast storms. Any
                redundant uplink sits idle in <code>BLOCKING</code> state until a failure
                occurs — wasting half your fiber and switch ports while still suffering
                single-path congestion and MAC table explosion across thousands of VMs.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Scalable, Commodity Data Center Network Architecture',
              authors: 'M. Al-Fares, A. Loukissas, A. Vahdat',
              venue: 'ACM SIGCOMM',
              year: 2008,
              note: 'Quantified the 3-tier oversubscription and cost wall, introducing the commodity Fat-Tree Clos datacenter fabric.',
            },
          ],
        },
        {
          id: 'worked-k4-fat-tree',
          title: 'Worked k=4 Fat-Tree: Counting Pods, Ports & 1:1 Bisection',
          subtitle:
            'Before generalizing to k=64 (65,536 servers), trace every wire and switch hop on a tiny 4-port switch fabric',
          tag: 'Worked Example',
          fragments: 3,
          takeaway:
            'Using identical 4-port (k=4) switches yields 4 Pods × 4 hosts = 16 hosts at 1:1 bisection, with 3 switches same-pod and 5 switches cross-pod.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WorkedK4FatTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">What Is a Fat-Tree Pod? (Not a K8s Pod!)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A network <strong>Pod</strong> is a modular cluster of racks built from{' '}
                      <MathFormula tex="k/2=2" /> Edge + <MathFormula tex="k/2=2" /> Agg
                      switches. Every Edge/Agg switch uses <strong>2 ports down, 2 up</strong>{' '}
                      → exact <strong>1:1 uplink balance</strong>!
                    </p>
                  </div>
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div
                      className="lab-banner lab-banner--ok"
                      style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}
                    >
                      <strong>Same-Pod Path (Green: H4 → H6):</strong> Edge 0 → Agg 0 → Edge 1 ={' '}
                      <strong>3 switches</strong> (2 inter-switch links).
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div
                      className="lab-banner"
                      style={{
                        padding: '0.42rem 0.72rem',
                        fontSize: '0.78rem',
                        background: 'var(--purple-soft)',
                        borderColor: 'var(--purple-border)',
                        color: 'var(--text)',
                      }}
                    >
                      <strong style={{ color: 'var(--purple)' }}>
                        Cross-Pod Path (Purple: H0 → H12):
                      </strong>{' '}
                      Edge → Agg → Core 0 → Agg → Edge = <strong>5 switches</strong> (4
                      inter-switch links) — 4 equal-cost Core paths!
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before writing general <MathFormula tex="k^3/4" /> algebra, verify every
                count by hand on a <MathFormula tex="k = 4" /> Fat-Tree built exclusively
                from identical 4-port commodity switches:
              </p>
              <ul>
                <li>
                  <strong>Total Pods:</strong> <MathFormula tex="k = 4" /> Pods (Pod 0–3).
                  <em>Note for Kubernetes engineers:</em> in datacenter networking, a{' '}
                  <strong>Pod</strong> (Point of Delivery) is a physical multi-rack switching
                  module — completely unrelated to a Kubernetes container Pod!
                </li>
                <li>
                  <strong>Hosts per Pod &amp; Total Hosts:</strong> Each Edge (ToR) switch
                  dedicates <MathFormula tex="k/2 = 2" /> ports down to hosts and{' '}
                  <MathFormula tex="k/2 = 2" /> ports up to the Pod&apos;s Aggregation
                  switches. With 2 Edge switches per Pod, each Pod holds{' '}
                  <MathFormula tex="2 \times 2 = 4" /> hosts, so 4 Pods hold{' '}
                  <MathFormula tex="4 \times 4 = 16 = 4^3 / 4" /> hosts!
                </li>
                <li>
                  <strong>Core Switches &amp; 1:1 Bisection:</strong> Each Pod has{' '}
                  <MathFormula tex="2 \times 2 = 4" /> uplinks leaving its Aggregation tier.
                  They connect to <MathFormula tex="(k/2)^2 = 4" /> Core switches (each Core
                  switch has 4 ports, one to each of the 4 Pods). Cut the network into Pods
                  0–1 (8 hosts) vs. Pods 2–3 (8 hosts): exactly{' '}
                  <strong>8 links of rate <MathFormula tex="B" /></strong> cross the Core
                  bisection — matching the full aggregate transmit rate of 8 hosts!
                </li>
                <li>
                  <strong>Exact Switch Count on a Path:</strong> Notice why a 3-tier
                  Fat-Tree is a <strong>folded 5-stage Clos</strong>: a cross-pod packet
                  passes through <strong>5 switches</strong> (Edge → Agg → Core → Agg →
                  Edge, traversing 4 inter-switch links), whereas a same-pod packet turns
                  around at the Aggregation tier after only <strong>3 switches</strong> (2
                  inter-switch links).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'clos-fat-tree-architecture',
          title: 'Clos / Leaf-Spine Fat-Tree Scaling (1953 → SIGCOMM 2008)',
          subtitle:
            'Clos strict-sense vs. Slepian–Duguid rearrangeable non-blocking & scaling 65,536 servers with zero STP',
          tag: 'Architecture',
          fragments: 3,
          takeaway:
            '1:1 bisection bandwidth is necessary but not sufficient for non-blocking: a k-ary Fat-Tree (m = n = k/2) is Slepian–Duguid rearrangeably non-blocking, NOT Clos strict-sense (m ≥ 2n−1), requiring VLB/spraying.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="k-ary Fat-Tree Capacity & Clos vs. Slepian–Duguid Non-Blocking Bounds"
                steps={[
                  {
                    label: 'Pod Topology & Total Host Capacity (k-Port Merchant Silicon)',
                    tex: '\\text{Pods} = k, \\quad \\text{Hosts/Pod} = \\left(\\frac{k}{2}\\right)^2 \\implies N_{\\text{hosts}} = \\frac{k^3}{4}, \\quad B_{\\text{bisection}} = \\frac{N_{\\text{hosts}}}{2}\\cdot B',
                    note: 'At k=64 (400G ports), a folded 5-stage Clos links 65,536 hosts at 13.1 Pbps bisection (5 switches cross-pod, 3 same-pod).',
                  },
                  {
                    label: 'Clos (1953) Strict-Sense vs. Slepian–Duguid (1952) Rearrangeable Bound',
                    tex: '\\text{Strict-Sense: } m \\ge 2n - 1 \\quad \\text{vs.} \\quad \\text{Rearrangeable (Slepian–Duguid): } m \\ge n',
                    note: 'For n = k/2 downlinks per switch, strict-sense non-blocking (no re-routing of existing flows) requires m ≥ k−1 uplinks! Fat-Tree sets m = n = k/2.',
                  },
                  {
                    label: 'Why 1:1 Bisection ≠ Strict Non-Blocking Under Static ECMP',
                    tex: 'm = \\frac{k}{2} = n \\implies \\text{Rearrangeably Non-Blocking (needs VLB / Packet Spraying)}',
                    note: 'Static 5-tuple ECMP cannot rearrange pinned elephants — so Fat-Tree achieves full non-blocking throughput only with Valiant Load Balancing (VLB) or packet spraying!',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">Folded 3-Stage vs. 5-Stage Clos</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Leaf–Spine</strong> = folded <strong>3-stage</strong> Clos (3
                      switches, 2 links). <strong>Fat-Tree</strong> = folded{' '}
                      <strong>5-stage</strong> Clos (5 switches, 4 links cross-pod).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">L3 eBGP to ToR (RFC 7938)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      L3 eBGP + <strong>BFD</strong> (Bidirectional Forwarding Detection) runs
                      down to every ToR switch; L2 stays inside one rack and{' '}
                      <strong>STP is completely abolished</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.54rem 0.78rem' }}>
                    <div className="panel-box-title">VLB Oblivious Routing</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Valiant Load Balancing</strong> routes phase 1 via a random
                      Spine and phase 2 to destination — guaranteeing 100% throughput for any
                      traffic matrix.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1953, Bell Labs mathematician <strong>Charles Clos</strong> proved that
                an unfolded 3-stage switching network with <MathFormula tex="n" /> inputs per
                ingress switch is <strong>strict-sense non-blocking</strong> (any idle
                input can connect to any idle output without disturbing existing flows) if
                and only if the center stage has <MathFormula tex="m \ge 2n - 1" />{' '}
                switches. By contrast, the <strong>Slepian–Duguid Theorem (1952)</strong>{' '}
                proves that <MathFormula tex="m \ge n" /> center switches suffice for{' '}
                <strong>rearrangeable non-blocking</strong> operation (where existing flows
                may be re-routed across center switches).
              </p>
              <p>
                A <MathFormula tex="k" />-ary <strong>Fat-Tree (Al-Fares, Loukissas, &amp;
                Vahdat, SIGCOMM 2008)</strong> sets <MathFormula tex="m = n = k/2" /> —
                meaning <strong>1:1 full bisection bandwidth is a necessary condition, not
                a proof of strict-sense non-blocking</strong>! Under static 5-tuple ECMP,
                pinned elephant flows cannot be rearranged and collide; achieving full
                non-blocking capacity requires <strong>Valiant Load Balancing (VLB)</strong>{' '}
                (two-phase oblivious random intermediate routing) or per-packet spraying.
              </p>
              <Callout kind="production" title="Why Hyperscalers Run eBGP (RFC 7938) Inside the Datacenter">
                Rather than running a single giant L2 VLAN or OSPF flooding storms across
                100,000+ ports, hyperscalers follow <strong>RFC 7938</strong>: every Leaf
                and Spine switch runs <strong>eBGP</strong> with private ASNs, detects link
                failures in milliseconds using <strong>BFD</strong>, and populates ECMP
                forwarding entries in merchant-silicon ASICs.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Study of Non-Blocking Switching Networks',
              authors: 'C. Clos',
              venue: 'Bell System Technical Journal, Vol. 32, No. 2',
              year: 1953,
            },
            {
              label: 'A Scalable, Commodity Data Center Network Architecture',
              authors: 'M. Al-Fares, A. Loukissas, A. Vahdat',
              venue: 'ACM SIGCOMM',
              year: 2008,
            },
            {
              label: 'RFC 7938: Use of BGP for Routing in Large-Scale Data Centers',
              authors: 'P. Lapukhov, A. Premji, J. Mitchell',
              venue: 'IETF',
              year: 2016,
              note: 'Codified hyperscale eBGP-to-the-ToR Clos routing, private ASN allocation, and BFD fast failover.',
            },
          ],
        },
        {
          id: 'ecmp-five-tuple-hashing',
          title: 'ECMP: Spreading Traffic Across Spines Without Breaking TCP',
          subtitle:
            'Why switches hash the 5-tuple per flow — and how identical hash seeds cause ECMP polarization',
          tag: 'Mechanism',
          fragments: 3,
          takeaway:
            'ECMP hashes each packet’s 5-tuple modulo N spines with a unique per-switch seed so TCP stays in-order without polarizing downstream tiers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Leaf Switch ASIC ECMP (Equal-Cost Multi-Path) Forwarding Pipeline — 4 Spine Uplinks"
                columns={['ASIC Stage', 'Packet / Register State', 'Change']}
                steps={[
                  {
                    label: '1. LPM Lookup',
                    summary:
                      'Packet from Server A (10.1.0.5) → Server B (10.3.0.9). Longest Prefix Match (LPM) in switch ASIC (forwarding chip) returns 4 equal-cost Spine next-hops.',
                    state: {
                      'Dst Prefix': '10.3.0.0/24',
                      'ECMP Group': '[Spine 1, Spine 2, Spine 3, Spine 4]',
                      '5-Tuple Key': '(10.1.0.5, 10.3.0.9, TCP, 51422, 443)',
                      'Hash Output': 'pending...',
                      'Selected Uplink': 'pending...',
                    },
                  },
                  {
                    label: '2. 5-Tuple Hash',
                    summary:
                      'ASIC computes a stateless silicon hash (CRC-16/32 polynomial or Jenkins/Toeplitz mixer + per-switch random seed) over the 5-tuple.',
                    state: {
                      'Dst Prefix': '10.3.0.0/24',
                      'ECMP Group': '[Spine 1, Spine 2, Spine 3, Spine 4]',
                      '5-Tuple Key': '(10.1.0.5, 10.3.0.9, TCP, 51422, 443)',
                      'Hash Output': '0x9A4E21C2 (mod 4 = 2)',
                      'Selected Uplink': 'Spine 3 (port et1/51)',
                    },
                  },
                  {
                    label: '3. Next Packet (Same Flow)',
                    summary:
                      'TCP seq #2 carries identical 5-tuple → deterministic hash pins it to Spine 3 → zero packet reordering!',
                    status: 'ok',
                    state: {
                      'Dst Prefix': '10.3.0.0/24',
                      'ECMP Group': '[Spine 1, Spine 2, Spine 3, Spine 4]',
                      '5-Tuple Key': '(10.1.0.5, 10.3.0.9, TCP, 51422, 443)',
                      'Hash Output': '0x9A4E21C2 (mod 4 = 2)',
                      'Selected Uplink': 'Spine 3 (Pinned · In-Order)',
                    },
                  },
                  {
                    label: '4. What if Round-Robin?',
                    summary:
                      'Spraying across Spine 1..4 with varying queue depths delivers seq #4 before seq #1 → 3× Dup-ACK → TCP halves cwnd!',
                    status: 'fault',
                    state: {
                      'Dst Prefix': '10.3.0.0/24',
                      'ECMP Group': 'Round-Robin Spray (Unsafe for classic TCP!)',
                      '5-Tuple Key': 'Ignored per-packet',
                      'Hash Output': 'seq#1→S1 (busy), seq#2..4→S2..S4 (fast)',
                      'Selected Uplink': '3× Dup-ACK → Spurious Fast Retransmit!',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                    <div className="panel-box-title">
                      Worked Example: ECMP Polarization (Why Unique Seeds Matter)
                    </div>
                    <div
                      className="mono"
                      style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}
                    >
                      1. Edge &amp; Agg share identical <code>h(flow) mod 2</code>.<br />
                      2. Edge sends ONLY even hashes (<code>h=0,2,4</code>) to Agg-0.<br />
                      3. Agg-0 recomputes <code>h mod 2 = 0</code> → <strong>100% hits Core-0, 0% Core-1!</strong>
                    </div>
                  </div>
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.48rem 0.8rem' }}>
                      <div className="panel-box-title">Stateless Silicon Arithmetic</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        <strong>ECMP</strong> (Equal-Cost Multi-Path) uses fast hardware hashes (
                        <strong>CRC-16/32</strong> polynomials or{' '}
                        <strong>Jenkins/Toeplitz</strong> bit-mixers) to balance millions of
                        flows at 51.2 Tbps with zero per-flow table state.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.48rem 0.8rem' }}>
                      <div className="panel-box-title">IPv6 20-Bit Flow Label</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Lets switches ECMP-hash encrypted IPsec/QUIC tunnels without
                        parsing deep L4 port headers.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A Clos fabric creates dozens of <em>equal-cost</em> shortest paths between
                any two racks. <strong>Equal-Cost Multi-Path (ECMP)</strong> routing lets
                a Layer-3 switch install all <MathFormula tex="k" /> equal-cost next-hops
                into its hardware Forwarding Information Base (FIB) simultaneously.
              </p>
              <p>
                Why doesn&apos;t the switch simply round-robin packets across its{' '}
                <MathFormula tex="k" /> Spine ports? Because classic TCP (Chapter 4 &amp;
                5) interprets out-of-order arrivals as packet loss! If Packet #1 takes a
                temporarily queued Spine 1 while Packets #2, #3, #4 breeze through an
                empty Spine 2, the receiver immediately fires{' '}
                <strong>3 Duplicate ACKs</strong>, triggering TCP Fast Retransmit and
                slashing the sender&apos;s congestion window (<code>cwnd</code>) by 30–50%
                even though zero packets were dropped.
              </p>
              <Callout kind="invariant" title="Breaking ECMP Polarization in Production Switch OSes">
                When two Clos tiers run the exact same hash polynomial and seed (as in the
                worked example above), every flow arriving at Agg-0 already satisfies{' '}
                <code>h mod 2 == 0</code>, so Agg-0 sends 100% of them to Core-0 while
                Core-1 sits completely empty! Production network OSes — including{' '}
                <strong>SONiC</strong> (Microsoft&apos;s open-source Linux switch OS),
                Arista EOS, and Cisco NX-OS — randomize a unique per-switch hash seed (or
                XOR with the switch MAC/ASN) so each tier&apos;s hash output is
                statistically independent.
              </Callout>
            </>
          ),
        },
        {
          id: 'ecmp-elephant-collisions',
          title: 'The Fatal Flaw of ECMP: Elephant-Flow Hash Collisions',
          subtitle:
            'Stateless 5-tuple hashing balances thousands of mice, but breaks catastrophically on few big elephants',
          tag: 'Failure Mode',
          fragments: 3,
          takeaway:
            'ECMP is blind to flow size and link load: hashing k elephant flows across k spines collides with high probability, dropping packets while sibling spines sit idle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Why 5-Tuple ECMP Collides on Elephant Flows (Balls-into-Bins Math)"
                steps={[
                  {
                    label: 'Two Elephant Flows Across Two Spines (k = 2)',
                    tex: 'P(\\text{collision}) = \\frac{1}{2} = 50\\% \\implies \\text{Spine 1 gets } 2\\times \\text{ load, Spine 2 gets } 0\\%!',
                    note: 'Flip a coin twice: half the time, both 40 Gbps flows land on the exact same 50 Gbps uplink.',
                  },
                  {
                    label: 'k Equal Elephant Flows Across k Spines (General Clos)',
                    tex: 'P(\\text{at least one collision}) = 1 - \\frac{k!}{k^k}, \\quad \\mathbb{E}[\\text{idle spines}] = k\\left(1 - \\frac{1}{k}\\right)^k \\xrightarrow{k \\to \\infty} \\frac{k}{e} \\approx 36.8\\%',
                    note: 'At k = 8 spines with 8 elephants, P(collision) = 99.76% and ~37% of spine links sit idle while congested links drop packets!',
                  },
                  {
                    label: 'Asymptotic Worst-Case Link Overload',
                    tex: '\\mathbb{E}[\\max_{i} \\text{Load}(S_i)] = \\Theta\\!\\left(\\frac{\\ln k}{\\ln \\ln k}\\right) \\cdot \\text{Elephant Rate}',
                    note: 'Law of Large Numbers only saves ECMP when thousands of tiny mice average out; high-bitrate elephants destroy averaging.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Mice vs. Elephant Flows</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Mice flows</strong> (&lt;100 KB: RPCs, DNS, Redis) are
                      numerous — ECMP averages them cleanly.{' '}
                      <strong>Elephant flows</strong> (100 MB–TBs: storage rebuilds, Spark
                      shuffles, ML training syncs) are few and massive!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Congestion Control Can’t Fix It</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CUBIC, BBR, or DCTCP can only throttle two colliding elephants to
                      25G each on one 50G wire — they <em>cannot</em> move either flow onto
                      the empty 50G sibling uplink!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={3} focusMode="highlight">
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem' }}>
                  <strong>Foreshadowing Section 7.2.2:</strong> To escape ECMP collisions,
                  modern fabrics use <strong>flowlet switching</strong> (splitting a flow
                  during microsecond idle gaps to safely re-hash) and{' '}
                  <strong>per-packet spraying</strong> across every spine link.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Datacenter traffic follows a stark heavy-tailed distribution: roughly{' '}
                <strong>80–90% of flows are mice</strong> (carrying &lt;10% of bytes),
                while <strong>1–10% of flows are elephants</strong> (carrying &gt;80% of
                bytes). Because ECMP hashes solely on header bits without inspecting queue
                depths or flow rates, it behaves like throwing <MathFormula tex="m" />{' '}
                weighted balls uniformly at random into <MathFormula tex="k" /> bins.
              </p>
              <p>
                When <MathFormula tex="m \gg k" /> and all balls are tiny (mice),
                concentration bounds guarantee every bin stays near the mean. When{' '}
                <MathFormula tex="m \approx k" /> and each ball consumes 50–80% of a bin
                (elephants), collisions are mathematically inevitable: for{' '}
                <MathFormula tex="k = 4" />, <MathFormula tex="1 - 4!/4^4 = 90.6\%" />; for{' '}
                <MathFormula tex="k = 8" />, <MathFormula tex="99.76\%" />! Worse, two
                elephants colliding on one uplink fill its switch buffer, inflating tail
                latency for every innocent <em>mouse RPC</em> unlucky enough to share that
                uplink.
              </p>
              <Callout kind="research" title="Early Fixes Before Packet Spraying: Hedera & Flowlets">
                Researchers explored two intermediate mitigations: (1){' '}
                <strong>Centralized scheduling (Hedera, NSDI 2010)</strong> detects
                elephants and dynamically installs explicit non-colliding routes, and (2){' '}
                <strong>Flowlet Switching (CONGA, SIGCOMM 2014)</strong> splits a TCP flow
                into bursts separated by an idle gap larger than the path-latency
                difference (<MathFormula tex="\Delta\text{RTT}" />), safely re-hashing each
                flowlet onto the least-congested Spine without reordering packets. In 400G+
                AI networks where bursts have zero idle gaps, hardware must move all the
                way to <strong>per-packet spraying</strong> (Section 7.2.2).
              </Callout>
            </>
          ),
        },
        {
          id: 'clos-ecmp-check',
          title: 'Retrieval Check: Diagnosing a Clos Fabric Bottleneck',
          subtitle: 'Predict → Observe → Explain on a 1:1 non-blocking Leaf–Spine fabric',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 64-rack Leaf–Spine Clos cluster is provisioned with 1:1 full bisection bandwidth (zero oversubscription). During a distributed storage checkpoint dump (few long-lived 100 Gbps TCP streams), monitoring reports 46% aggregate spine utilization across the fabric, yet several racks suffer 22% packet drops and 15× p99 RPC latency spikes."
              prompt="What is the most likely root cause of heavy drops at 46% aggregate spine utilization?"
              options={[
                {
                  id: 'a',
                  label: 'Spanning Tree Protocol (STP) blocked half of the spine uplinks to prevent L2 loops',
                  detail: 'L2 loop prevention shut down redundant uplinks',
                },
                {
                  id: 'b',
                  label: 'BGP route convergence stalled across the 64 ToR racks advertising /24 subnets',
                  detail: 'ToR switches are still advertising /24 prefixes',
                },
                {
                  id: 'c',
                  label: '5-Tuple ECMP elephant-flow hash collisions overloaded single spine uplinks',
                  detail:
                    'Multiple high-rate checkpoint streams hashed onto the same spine uplinks while sibling links sit underutilized',
                },
                {
                  id: 'd',
                  label: 'TCP Window Scaling was disabled, capping each flow rwnd below 1 Gbps rate',
                  detail: '64 KB rwnd caps every flow below 1 Gbps',
                },
              ]}
              correctId="c"
              explanation="Modern Leaf–Spine Clos fabrics run L3 eBGP/OSPF to the ToR (so STP is not used between Leaf and Spine). Under 5-tuple ECMP, a handful of high-bitrate elephant flows (like checkpoint dumps or distributed shuffles) frequently hash onto the same physical Spine uplink, saturating that link >100% and dropping packets (plus queueing innocent RPC mice on the same link) even while cluster-wide average spine utilization is under 50%."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Scenario Breakdown:</strong> A 64-rack Clos fabric provisioned at
                1:1 full bisection bandwidth has ample aggregate Spine capacity (only 46%
                used cluster-wide), yet suffers 22% packet drops and 15× p99 RPC latency
                spikes during a distributed storage checkpoint dump composed of a few
                long-lived 100 Gbps streams.
              </p>
              <ul>
                <li>
                  <strong>Why C is correct:</strong> Under stateless 5-tuple ECMP, a small
                  number of high-bitrate <em>elephant flows</em> frequently hash onto the
                  same physical Spine uplink (balls-into-bins collision). That single
                  uplink exceeds 100% capacity, overflowing its shallow switch buffer —
                  dropping elephant packets and queueing innocent latency-sensitive RPC
                  mice sharing that port — while sibling Spine links sit idle, pulling
                  cluster-wide average utilization below 50%.
                </li>
                <li>
                  <strong>Why A is wrong:</strong> Modern Leaf–Spine Clos fabrics run
                  Layer-3 eBGP/OSPF down to the ToR switch, so Layer-2 Spanning Tree
                  Protocol (STP) is completely absent between Leaf and Spine.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> A static BGP convergence stall would
                  blackhole or loop prefixes outright rather than causing selective link
                  saturation during heavy checkpoint dumps at 46% aggregate utilization.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> With TCP Window Scaling disabled (64 KB{' '}
                  <code>rwnd</code> cap), flows would be throughput-starved by BDP limits
                  — never driving 100 Gbps elephant bursts that overflow switch buffers.
                </li>
              </ul>
              <p>
                Staff engineers always inspect <strong>max-link utilization</strong> and
                per-queue ECN/drop counters across individual Spine ports rather than
                cluster-wide average utilization when hunting ECMP collisions.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'production-load-balancing',
      number: '7.1.2',
      title: 'Production Load Balancing: Anycast, Maglev L4 DSR & L7 Proxies',
      depth: 'mechanism',
      summary:
        'How hyperscalers combine BGP Anycast, L4 Direct Server Return (DSR) & Linux loopback ARP isolation, worked Maglev consistent hashing, Katran packet steering, and L7 reverse proxies (Envoy, NGINX, Kubernetes Gateway API).',
      prerequisites: [
        'Section 7.1.1: Clos Fabrics & 5-Tuple ECMP',
        'Chapter 3: BGP Routing & IP Encapsulation',
        'Chapter 6: TLS 1.3, HTTP/2 Multiplexing & QUIC',
      ],
      terms: [
        'BGP Anycast',
        'Virtual IP (VIP) vs. Direct IP (DIP)',
        'Direct Server Return (DSR) & Weak Host Model',
        'Consistent Hashing (Maglev)',
        'IPIP / GRE / GUE Encapsulation',
        'PROXY Protocol v2 vs. X-Forwarded-For',
        'L7 Reverse Proxy (Envoy / NGINX / gRPC xDS)',
        'Kubernetes Gateway API',
      ],
      slides: [
        {
          id: 'hyperscale-tiered-ingress',
          title: 'Tiered Hyperscale Ingress: BGP Anycast + L4 + L7',
          subtitle:
            'No single box terminates 100 Tbps of TLS; production stacks split ingress into three specialized tiers',
          tag: 'Architecture',
          fragments: 3,
          takeaway:
            'Production traffic enters via BGP Anycast + router ECMP (Tier 0), fans out through stateless L4 balancers (Tier 1), and terminates TLS/HTTP at elastic L7 proxies (Tier 2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TieredIngressSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Tier 0: BGP Anycast + ECMP</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Anycast</strong> advertises the same{' '}
                      <strong>VIP (Virtual IP)</strong> from every global{' '}
                      <strong>PoP (Point of Presence)</strong> via BGP. Routers pick the
                      nearest PoP and ECMP-spread packets across the L4 fleet.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Tier 1: L4 Load Balancers</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      High-speed software L4 load balancers (<strong>Google Maglev</strong>,{' '}
                      <strong>Meta Katran</strong>) map <code>(VIP, 5-tuple)</code> to a
                      healthy backend <strong>DIP (Direct IP)</strong> at 10+ Mpps/core
                      without terminating TCP or TLS.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Tier 2: L7 Reverse Proxies</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Elastic proxies (<strong>Envoy</strong>, <strong>NGINX</strong>,{' '}
                      <strong>HAProxy</strong>) terminate TLS/QUIC, parse L7 HTTP/gRPC
                      headers (carrying URLs, hostnames, and RPC method names — Ch 10),
                      enforce auth/retries, and balance per-request.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that L4 and L7 load balancers are competing
                alternatives. In every major cloud and web hyperscaler (Google Front End,
                Meta Proxygen/Katran, Cloudflare Unimog/Pingora, AWS NLB + ALB), they are{' '}
                <strong>stacked in series</strong> because each solves a problem the other
                cannot:
              </p>
              <ul>
                <li>
                  <strong>Why Router ECMP alone isn&apos;t enough:</strong> Hardware border
                  routers have small ECMP tables and use simple modulo hashing. When one
                  L7 proxy crashes or scales up, router ECMP re-hashes nearly every active
                  TCP connection to a different L7 proxy, instantly triggering millions of
                  TCP <code>RST</code> packets!
                </li>
                <li>
                  <strong>Why Tier 1 (L4) sits in front of Tier 2 (L7):</strong> A software
                  L4 tier runs <em>consistent hashing</em> and local connection tracking so
                  that adding/removing L7 proxies causes near-zero dropped connections, and
                  absorbs volumetric SYN/UDP floods at NIC-driver speed (via Linux eBPF/XDP,
                  unpacked in Section 7.2.1) before the expensive TLS tier ever sees them.
                </li>
              </ul>
              <Callout kind="invariant" title="VIP vs. DIP Terminology">
                The <strong>VIP (Virtual IP)</strong> is the public service IP address the
                client connects to (e.g., <code>198.51.100.10</code>). A{' '}
                <strong>DIP (Direct IP / Real Server IP)</strong> is the private routable
                IP of an individual backend server or L7 proxy instance (e.g.,{' '}
                <code>10.42.1.7</code>). Load balancing is fundamentally the mapping{' '}
                <code>(VIP, 5-tuple) → DIP</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'l4-nat-vs-dsr-mechanics',
          title: 'Why Classic L4 NAT Hairpins — And How DSR Breaks the Loop',
          subtitle:
            'Understanding TCP 4-tuple source matching, loopback VIP binding, Linux Weak Host ARP, and Client-IP preservation',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'DSR avoids LB return-path bottlenecks by binding the VIP on every backend’s loopback (lo) with arp_ignore=1 so backends reply directly with Src=VIP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <NatVsDsrLoopbackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                    <div className="panel-box-title">Why Loopback + Weak Host Model Fix?</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>DSR</strong> (Direct Server Return — response bypasses the LB
                      straight back to the client) binds VIP on <code>lo</code>. Linux&apos;s{' '}
                      <strong>Weak Host Model</strong> makes <code>eth0</code> answer{' '}
                      <strong>ARP</strong> (Address Resolution Protocol) for <code>lo</code>
                      &apos;s VIP unless <code>arp_ignore=1</code> &amp;{' '}
                      <code>arp_announce=2</code> isolate it!
                    </p>
                  </div>
                </Fragment>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.48rem 0.82rem' }}>
                      <div className="panel-box-title">Preserving Client Source IP Across Tiers</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Unlike <strong>DNAT / SNAT</strong> (Destination / Source Network
                        Address Translation), <strong>L4 DSR</strong> preserves{' '}
                        <code>Src=Client</code> natively in the inner IP header.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.48rem 0.82rem' }}>
                      <div className="panel-box-title">PROXY Protocol v2 vs. X-Forwarded-For</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        When SNAT/proxies sit inline, pass client IP via{' '}
                        <strong>HAProxy PROXY protocol v2</strong> (binary TCP preamble for
                        TLS/L4) or HTTP <code>X-Forwarded-For</code> (must strip at edge!).
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Students often ask: <em>&ldquo;In a classic L4 load balancer, why can&apos;t
                the backend just reply straight to the client?&rdquo;</em> Trace the IP
                headers: if the LB performs Destination NAT (rewriting{' '}
                <code>Dst: VIP → DIP</code>), the backend sees a packet addressed to its
                own <code>DIP</code> and replies with <code>Src=DIP, Dst=Client</code>.
                When that packet reaches the client, the client&apos;s TCP stack checks its
                socket table for <code>(Client, VIP)</code>, finds no socket matching{' '}
                <code>DIP</code>, and immediately fires a TCP <code>RST</code>!
              </p>
              <p>
                <strong>Direct Server Return (DSR)</strong> breaks this hairpin cleanly:
                the L4 LB never rewrites the inner destination IP (instead it encapsulates
                the packet to <code>DIP</code> or rewrites only the L2 MAC on the same
                subnet). The backend strips the outer envelope, matches <code>Dst=VIP</code>{' '}
                against the VIP configured on its virtual loopback interface (<code>lo</code>),
                and sends the entire response directly to the client with{' '}
                <code>Src=VIP</code>!
              </p>
              <Callout kind="production" title="Client-IP Preservation: DSR vs. PROXY Protocol v2 vs. X-Forwarded-For">
                <ul>
                  <li>
                    <strong>DSR:</strong> Native zero-overhead client IP preservation — the
                    backend socket sees the real client IP directly in <code>getpeername()</code>.
                  </li>
                  <li>
                    <strong>HAProxy PROXY Protocol v2:</strong> A compact binary header
                    prepended once at TCP connection start by L4/TLS proxies (AWS NLB,
                    HAProxy, Envoy) so upstream TLS/TCP servers learn the true client IP
                    even when traffic is encrypted end-to-end.
                  </li>
                  <li>
                    <strong><code>X-Forwarded-For</code> / <code>Forwarded</code>:</strong>{' '}
                    L7 HTTP headers appended by reverse proxies. Security invariant: edge
                    proxies must overwrite/sanitize untrusted client-supplied{' '}
                    <code>X-Forwarded-For</code> headers to prevent IP-allowlist spoofing.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'consistent-hashing-karger-theory',
          title: 'Consistent Hashing Theory: Karger’s Axioms & Virtual-Node Bounds',
          subtitle:
            'Why modulo hashing collapses on churn and the four formal guarantees required before Maglev',
          tag: 'Theory',
          fragments: 3,
          takeaway:
            'Karger et al. (STOC 1997) formalized Consistent Hashing via Balance, Monotonicity, Spread, and Load — proving O(log N) virtual nodes bound skew while limiting churn movement to ~1/N.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Consistent Hashing Guarantees & Virtual-Node Concentration (Karger et al., STOC 1997)"
                steps={[
                  {
                    label: 'Naive Modulo Failure vs. Ring Mapping',
                    tex: 'h(k) \\bmod N \\to h(k) \\bmod (N{-}1) \\text{ moves } \\approx 1 - \\frac{1}{N} \\text{ keys} \\quad \\text{vs.} \\quad \\text{Consistent Ring moves } O\\!\\left(\\frac{1}{N}\\right)',
                    note: 'Mapping both backends and keys onto [0, 1) ensures removing 1 backend only reassigns keys owned by that backend.',
                  },
                  {
                    label: 'Virtual-Node Concentration Bound (N Backends, V = Ω(log N) Vnodes)',
                    tex: 'V = \\Omega\\!\\left(\\frac{\\log N}{\\epsilon^2}\\right) \\implies \\max_i \\text{Load}(b_i) \\le (1 + \\epsilon)\\frac{K}{N} \\text{ w.h.p.}',
                    note: 'Raw 1-point-per-server rings suffer O(log N) skew; giving each server V = 100–200 virtual nodes concentrates arc lengths tightly around 1/N.',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">1. Balance &amp; Load</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Balance:</strong> keys distribute smoothly across buckets.{' '}
                      <strong>Load:</strong> no single backend receives more than{' '}
                      <MathFormula tex="O(1/N)" /> of total keys across views.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">2. Monotonicity &amp; Spread</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Monotonicity:</strong> adding a node only moves keys{' '}
                      <em>to</em> that new node (never between old ones).{' '}
                      <strong>Spread:</strong> a key maps to few distinct buckets across views.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title">3. Ring Tree Search → Maglev O(1)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A ring of <MathFormula tex="N \cdot V" /> vnodes needs{' '}
                      <MathFormula tex="O(\log NV)" /> binary search per packet — motivating
                      Google Maglev&apos;s <MathFormula tex="O(1)" /> L2-cache array!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Google designed <strong>Maglev (2016)</strong>,{' '}
                <strong>Karger et al. (ACM STOC 1997)</strong> established the theoretical
                foundation of <strong>Consistent Hashing</strong> for distributed web
                caches and load balancers. Rather than taking{' '}
                <MathFormula tex="\text{hash}(k) \bmod N" /> (where removing 1 of{' '}
                <MathFormula tex="N" /> servers scrambles <MathFormula tex="\approx 1 - 1/N" />{' '}
                of all keys), Karger mapped both keys and servers onto a unit hash ring{' '}
                <MathFormula tex="[0, 1)" /> and proved four formal properties:{' '}
                <strong>Balance</strong>, <strong>Monotonicity</strong>,{' '}
                <strong>Spread</strong>, and <strong>Load</strong>.
              </p>
              <Callout kind="invariant" title="Why Virtual Nodes Trade Memory & Lookup Latency for Uniformity">
                With only 1 point per server on the ring, Chernoff/balls-into-bins skew
                leaves the busiest server with <MathFormula tex="O(\log N)" /> times the
                average arc length. Assigning <MathFormula tex="V = \Omega(\log N / \epsilon^2)" />{' '}
                virtual nodes per backend bounds max load within{' '}
                <MathFormula tex="(1+\epsilon)/N" />, but forces a{' '}
                <MathFormula tex="O(\log(NV))" /> binary search on every packet. On the
                next slide, see how <strong>Maglev</strong> achieves both strict{' '}
                <MathFormula tex="\pm 1" /> balance and <MathFormula tex="O(1)" /> array
                lookup.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Consistent Hashing and Random Trees: Distributed Caching Protocols for Relieving Hot Spots on the World Wide Web',
              authors: 'D. R. Karger, E. Lehman, T. Leighton, M. Levine, D. Lewin, R. Panigrahy',
              venue: 'ACM STOC',
              year: 1997,
            },
          ],
        },
        {
          id: 'maglev-consistent-hashing-worked',
          title: 'Worked Maglev Table (M=7): Surviving Churn Without Reset Storms',
          subtitle:
            'Why modulo hash % N drops ~99% of connections on a single server crash — and how Maglev keeps healthy flows pinned',
          tag: 'Worked Example',
          fragments: 3,
          takeaway:
            'Maglev fills a prime-sized lookup table via per-backend preference permutations, achieving ±1 uniform load and ~1/N minimal disruption when a backend fails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div className="lab-grid-2">
                {/* Left: Visual Naive % N vs Maglev M=7 Slot Comparison SVG */}
                <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                    Visual Slot Comparison When Backend B Crashes (M = 7 Slots)
                  </div>
                  <svg
                    viewBox="0 0 420 176"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    role="img"
                    aria-label="Slot-by-slot Maglev M=7 permutation table vs naive modulo hash % 3 to hash % 2 showing 4 of 5 healthy slots preserved under Maglev"
                  >
                    {/* Section 1: Naive Modulo */}
                    <text x="6" y="14" fontSize="9.5" fontWeight="800" fill="var(--danger)">
                      1. Naive Modulo: hash % 3 → hash % 2 (Cascading Churn!)
                    </text>
                    <text x="6" y="34" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{'{A,B,C}'}</text>
                    {['A', 'B', 'C', 'A', 'B', 'C', 'A'].map((b, i) => (
                      <g key={`nb-${i}`}>
                        <rect
                          x={56 + i * 50}
                          y="22"
                          width="44"
                          height="18"
                          rx="3"
                          fill={b === 'B' ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                          stroke={b === 'B' ? 'var(--danger)' : 'var(--border)'}
                        />
                        <text x={78 + i * 50} y="34" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
                          {i}:{b}
                        </text>
                      </g>
                    ))}
                    <text x="6" y="59" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{'{A,C}'}</text>
                    {[
                      { b: 'A', st: 'same' },
                      { b: 'C', st: 'dead' },
                      { b: 'A', st: 'churn' },
                      { b: 'C', st: 'churn' },
                      { b: 'A', st: 'dead' },
                      { b: 'C', st: 'same' },
                      { b: 'A', st: 'same' },
                    ].map((s, i) => (
                      <g key={`na-${i}`}>
                        <rect
                          x={56 + i * 50}
                          y="47"
                          width="44"
                          height="18"
                          rx="3"
                          fill={
                            s.st === 'churn'
                              ? 'var(--danger-soft)'
                              : s.st === 'dead'
                              ? 'var(--warn-soft)'
                              : 'var(--bg-subtle)'
                          }
                          stroke={
                            s.st === 'churn'
                              ? 'var(--danger)'
                              : s.st === 'dead'
                              ? 'var(--warn)'
                              : 'var(--border)'
                          }
                        />
                        <text
                          x={78 + i * 50}
                          y="59"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="var(--font-mono)"
                          fontWeight="800"
                          fill={s.st === 'churn' ? 'var(--danger)' : s.st === 'dead' ? 'var(--warn)' : 'var(--text)'}
                        >
                          {i}:{s.b}{s.st === 'churn' ? '✕' : ''}
                        </text>
                      </g>
                    ))}
                    <text x="6" y="79" fontSize="8" fontWeight="700" fill="var(--danger)">
                      Healthy slots #2 &amp; #3 broke unnecessarily (at N=100, ~99% TCP resets!)
                    </text>

                    {/* Divider */}
                    <line x1="4" y1="88" x2="416" y2="88" stroke="var(--border)" />

                    {/* Section 2: Maglev */}
                    <text x="6" y="104" fontSize="9.5" fontWeight="800" fill="var(--ok)">
                      2. Maglev Permutations (Prime M = 7 · Balanced ±1)
                    </text>
                    <text x="6" y="124" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{'{A,B,C}'}</text>
                    {['A', 'A', 'B', 'A', 'B', 'C', 'C'].map((b, i) => (
                      <g key={`mb-${i}`}>
                        <rect
                          x={56 + i * 50}
                          y="112"
                          width="44"
                          height="18"
                          rx="3"
                          fill={b === 'B' ? 'var(--warn-soft)' : 'var(--ok-soft)'}
                          stroke={b === 'B' ? 'var(--warn)' : 'var(--ok-border)'}
                        />
                        <text x={78 + i * 50} y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="750" fill="var(--text)">
                          {i}:{b}
                        </text>
                      </g>
                    ))}
                    <text x="6" y="149" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{'{A,C}'}</text>
                    {[
                      { b: 'A', st: 'pin' },
                      { b: 'A', st: 'pin' },
                      { b: 'C', st: 'dead' },
                      { b: 'A', st: 'pin' },
                      { b: 'C', st: 'dead' },
                      { b: 'C', st: 'pin' },
                      { b: 'A', st: 'move' },
                    ].map((s, i) => (
                      <g key={`ma-${i}`}>
                        <rect
                          x={56 + i * 50}
                          y="137"
                          width="44"
                          height="18"
                          rx="3"
                          fill={
                            s.st === 'pin'
                              ? 'var(--ok-soft)'
                              : s.st === 'dead'
                              ? 'var(--warn-soft)'
                              : 'var(--danger-soft)'
                          }
                          stroke={
                            s.st === 'pin'
                              ? 'var(--ok)'
                              : s.st === 'dead'
                              ? 'var(--warn)'
                              : 'var(--danger)'
                          }
                        />
                        <text
                          x={78 + i * 50}
                          y="149"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="var(--font-mono)"
                          fontWeight="800"
                          fill={s.st === 'pin' ? 'var(--ok)' : s.st === 'dead' ? 'var(--warn)' : 'var(--danger)'}
                        >
                          {i}:{s.b}
                        </text>
                      </g>
                    ))}
                    <text x="6" y="169" fontSize="8" fontWeight="700" fill="var(--ok)">
                      4/5 healthy slots stayed pinned! (At M=65,537, only ~1/N healthy slots move)
                    </text>
                  </svg>
                </div>

                {/* Right: Step-by-step Fill Mechanics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                      <div className="panel-box-title">Step 1: Preference Permutations</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Each backend computes an offset &amp; skip mod prime{' '}
                        <MathFormula tex="M" /> (e.g., <MathFormula tex="M = 65{,}537" />),
                        producing a deterministic permutation of all <MathFormula tex="M" />{' '}
                        table slots.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                      <div className="panel-box-title">Step 2: Round-Robin Claiming</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Backends take turns claiming their next empty slot. Every healthy
                        backend gets <MathFormula tex="\lfloor M/N \rfloor" /> or{' '}
                        <MathFormula tex="\lceil M/N \rceil" /> slots — strict{' '}
                        <strong>±1 uniform balance</strong> without virtual-node rings!
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                      <div className="panel-box-title">Step 3: O(1) Array Lookup + Local Conntrack</div>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Forwarding is a single <code>table[hash(5-tuple) % M]</code> array
                        index in L1 cache, backed by a local connection-tracking table to
                        shield established flows during churn.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the <MathFormula tex="M = 7" /> table construction by hand to verify
                how Maglev beats classic consistent-hashing rings:
              </p>
              <ol>
                <li>
                  With <code>&#123;A, B, C&#125;</code>: Round 1 claims{' '}
                  <code>0→A, 2→B, 5→C</code>. Round 2: A takes <code>3</code>; B skips
                  occupied <code>3</code> and takes <code>4</code>; C skips{' '}
                  <code>0, 2, 4</code> and takes <code>6</code>. Round 3: A skips{' '}
                  <code>6, 2, 5</code> and takes <code>1</code>. Result:{' '}
                  <code>[A, A, B, A, B, C, C]</code>.
                </li>
                <li>
                  When <code>B</code> dies, re-run with <code>&#123;A, C&#125;</code>:
                  Round 1 claims <code>0→A, 5→C</code>; Round 2 claims{' '}
                  <code>3→A, 2→C</code>; Round 3 claims <code>6→A, 4→C</code>; Round 4
                  claims <code>1→A</code>. Result: <code>[A, A, C, A, C, C, A]</code>.
                  Notice that slots <code>0, 1, 3, 5</code> never changed owner, and dead
                  slots <code>2, 4</code> moved cleanly to <code>C</code>!
                </li>
              </ol>
              <Callout kind="invariant" title="Why Prime M = 65,537 Matters">
                Because <MathFormula tex="M" /> is prime, any non-zero skip value{' '}
                <MathFormula tex="s \in [1, M-1]" /> is coprime to <MathFormula tex="M" />,
                guaranteeing that{' '}
                <MathFormula tex="(\text{offset} + j \cdot s) \bmod M" /> visits every
                single slot <MathFormula tex="0 \dots M-1" /> exactly once before
                repeating. And because <MathFormula tex="M \gg N" /> (typically{' '}
                <MathFormula tex="M \ge 100 N" />), table-rebuild disruption approaches the
                theoretical minimum <MathFormula tex="1/N" /> while keeping the entire
                65,537-entry array comfortably inside CPU L2 cache!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Maglev: A Fast and Reliable Software Network Load Balancer',
              authors: 'D. E. Eisenbud, C. Yi, C. Contavalli, C. Smith, et al.',
              venue: 'USENIX NSDI',
              year: 2016,
            },
          ],
        },
        {
          id: 'maglev-katran-dsr',
          title: 'L4 Packet Path: Maglev, Meta Katran (XDP) & GUE Encapsulation',
          subtitle:
            'Putting Maglev hashing, NIC-driver forwarding, and DSR encapsulation together at 100 Gbps',
          tag: 'Internals',
          fragments: 2,
          takeaway:
            'Maglev and Meta Katran execute O(1) consistent hashing inside NIC-driver XDP and wrap ingress in GUE/IPIP so asymmetric responses bypass the LB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <SequenceDiagram
                title="L4 DSR Packet Lifecycle (IPIP = IP-in-IP · GRE = Generic Routing Encap · GUE = Generic UDP Encap)"
                actors={[
                  { id: 'client', label: 'Client', sublabel: '203.0.113.42' },
                  { id: 'lb', label: 'L4 LB (Maglev/Katran)', sublabel: 'VIP 198.51.100.10' },
                  { id: 'backend', label: 'Backend Server', sublabel: 'DIP 10.42.1.7 · lo=VIP' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'lb',
                    label: 'HTTP GET /video.mp4 (512 B)',
                    cost: 'Src=Client · Dst=VIP',
                    detail:
                      'Client sends a tiny 512-byte request to the service VIP. Border router ECMP hashes it to any L4 LB node.',
                  },
                  {
                    from: 'lb',
                    to: 'lb',
                    label: 'Local Connection Table + Maglev Lookup (M=65537)',
                    cost: 'O(1) XDP',
                    detail:
                      'LB checks its local connection-tracking (conntrack) table; on miss, indexes the Maglev lookup table to pick DIP 10.42.1.7.',
                  },
                  {
                    from: 'lb',
                    to: 'backend',
                    label: 'IPIP / GUE Encapsulated Packet (532 B)',
                    cost: 'Outer Dst=DIP · Inner Dst=VIP',
                    detail:
                      'LB prepends an outer IP/UDP header destined to DIP 10.42.1.7 while keeping the inner packet (Src=Client, Dst=VIP) untouched.',
                  },
                  {
                    from: 'backend',
                    to: 'client',
                    label: 'DIRECT SERVER RETURN: 10 MB Video Stream',
                    cost: 'Src=VIP · Dst=Client (LB Bypassed!)',
                    kind: 'return',
                    detail:
                      'Backend decapsulates, matches VIP on its loopback (lo), and sends all 10 MB straight to the Client — LB never touches return bytes!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title">Meta Katran: NIC-Driver XDP_TX</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Runs Maglev inside Linux <strong>XDP (eXpress Data Path</strong>,
                      Sec 7.2.1) right in the NIC RX ring — bouncing encapsulated frames
                      via <code>XDP_TX</code> before the kernel allocates an{' '}
                      <code>sk_buff</code> (kernel socket buffer)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title">Why GUE Beat Raw IPIP / GRE</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Raw <strong>IPIP</strong> (IP-in-IP) and <strong>GRE</strong>{' '}
                      (Generic Routing Encap) hide TCP ports from Clos switches.{' '}
                      <strong>GUE</strong> (Generic UDP Encap) puts{' '}
                      <code>hash(inner 5-tuple)</code> in outer UDP Src Port for full ECMP!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Google Maglev (Eisenbud et al., NSDI 2016)</strong> and{' '}
                <strong>Meta Katran</strong> prove that commodity Linux servers can replace
                multi-million-dollar hardware L4 load balancers without any inter-LB state
                synchronization:
              </p>
              <ul>
                <li>
                  <strong>Local Connection Tracking (<code>conntrack</code>) + Consistent Hashing:</strong>{' '}
                  Each L4 node keeps a fast local hash table of active flows. Even if a
                  border router ECMP rebalance shifts a flow to a different L4 node mid-connection,
                  every L4 node computes the exact same Maglev table and routes the packet
                  to the same healthy backend!
                </li>
                <li>
                  <strong>Zero <code>sk_buff</code> Allocation via <code>XDP_TX</code>:</strong>{' '}
                  In standard Linux networking, every incoming packet allocates a large{' '}
                  <code>sk_buff</code> kernel metadata struct (~256+ bytes) and traverses
                  dozens of protocol layers. Katran attaches an eBPF/XDP program directly to
                  the NIC driver&apos;s receive ring, rewrites/prepends the outer GUE/IPIP
                  header in place, and returns <code>XDP_TX</code> to immediately transmit
                  the frame back out the same NIC at 10+ Mpps per CPU core!
                </li>
              </ul>
              <Callout kind="production" title="MTU Reminder for DSR Encapsulation">
                Adding a 20-byte IPIP header or 28-byte GUE (IP+UDP) header increases
                ingress packet size between the L4 LB and backends — so internal datacenter
                links between Tier-1 L4 nodes and Tier-2 backends typically run slightly
                higher MTU (e.g., 1550–9000 bytes) to avoid fragmenting full 1500-byte
                client packets!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Maglev: A Fast and Reliable Software Network Load Balancer',
              authors: 'D. E. Eisenbud, C. Yi, C. Contavalli, C. Smith, et al.',
              venue: 'USENIX NSDI',
              year: 2016,
              note: 'Introduced Maglev consistent hashing, kernel-bypass packet forwarding, and GRE/DSR at Google scale.',
            },
          ],
        },
        {
          id: 'l7-reverse-proxies',
          title: 'L7 Reverse Proxies: Envoy, NGINX, gRPC xDS & Gateway API',
          subtitle:
            'Why L4 balancers break HTTP/2 & gRPC — and the exact NIC & CPU price of full Layer-7 intelligence',
          tag: 'Trade-Offs',
          fragments: 3,
          takeaway:
            'L7 reverse proxies pay 2× NIC bandwidth and TLS/HTTP CPU overhead to unlock per-RPC HTTP/2 & gRPC load balancing, xDS discovery, retries, and circuit breaking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              {/* Fixed P0: Two clean side-by-side panels with matching units per chart! */}
              <div className="lab-grid-2">
                <MetricChart
                  title="LB NIC I/O per 10 MB Response (MB, Two-Way)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'L4 DSR (Maglev / Katran)',
                      sublabel: '512 B in + 532 B encap out (return bypasses LB)',
                      value: 0.001,
                      displayValue: '~1.0 KB (0.01%)',
                      tone: 'ok',
                    },
                    {
                      label: 'L7 Proxy (Envoy / NGINX)',
                      sublabel: '10 MB backend→LB + 10 MB LB→client (2× hairpin)',
                      value: 20,
                      displayValue: '20.0 MB (200%)',
                      tone: 'danger',
                    },
                  ]}
                />
                <MetricChart
                  title="Per-Core Processing Rate (K ops/sec)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'L4 XDP Forwarding',
                      sublabel: 'Stateless NIC-driver encap (~10 Mpps/core)',
                      value: 10000,
                      displayValue: '~10,000 Kpps',
                      tone: 'accent',
                    },
                    {
                      label: 'L7 TLS + HTTP/2 Proxy',
                      sublabel: 'Full TCP + TLS + HTTP/gRPC parse (~100 Krps/core)',
                      value: 100,
                      displayValue: '~100 Krps',
                      tone: 'purple',
                    },
                  ]}
                />
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                    <div className="panel-box-title">Why L4 Breaks HTTP/2 &amp; gRPC</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      gRPC multiplexes thousands of RPCs over <strong>one</strong> TCP
                      socket. L4 routes once at <code>SYN</code> — pinning 100% of RPCs to
                      old pods while autoscaled replicas sit idle!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                    <div className="panel-box-title">gRPC xDS &amp; L7 Resilience</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>xDS</strong> (Envoy&apos;s dynamic configuration &amp;
                      Discovery Service APIs) pushes live endpoint lists to Envoy proxies —
                      or directly to <strong>gRPC clients</strong> — unlocking per-RPC{' '}
                      <strong>P2C</strong> (Power-of-Two-Choices) LB, retries, and circuit
                      breaking.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem' }}>
                    <div className="panel-box-title">Kubernetes Gateway API</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Replaces fragile <code>Ingress</code> annotations with typed{' '}
                      <strong>CRDs</strong> (Custom Resource Definitions:{' '}
                      <code>Gateway</code>, <code>HTTPRoute</code>, <code>GRPCRoute</code>)
                      backed by Envoy, Cilium, or NGINX.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                An <strong>L7 Reverse Proxy</strong> (such as <strong>Envoy</strong>,{' '}
                <strong>NGINX</strong>, or <strong>HAProxy</strong>) maintains two
                completely independent transport connections: one terminating TCP/QUIC +
                TLS 1.3 with the client, and a pooled connection to upstream backends.
                Because the proxy speaks full HTTP/2 and gRPC, it demultiplexes individual
                RPC streams from one client TCP socket and distributes them across 50
                healthy backend pods using{' '}
                <strong>Power-of-Two-Choices (P2C) Least-Request</strong> load balancing
                (pick two random backends and send the RPC to whichever has fewer active
                in-flight requests).
              </p>
              <p>
                <strong>What is xDS?</strong> Originally designed as Envoy&apos;s dynamic
                configuration protocol (Listener/Route/Cluster/Endpoint Discovery Service),{' '}
                <strong>xDS</strong> has become the universal control-plane API for both
                L7 proxies and <em>proxyless</em> client-side gRPC load balancing — letting
                a gRPC client query the control plane directly for healthy backend pod IPs
                and balance per-RPC without an intermediate proxy hop!
              </p>
              <Callout kind="pitfall" title="The Kubernetes ClusterIP + gRPC Silent Imbalance">
                A classic production incident: a team deploys a Go/Java gRPC service behind
                a default Kubernetes <code>ClusterIP</code> Service (which is Layer-4 via
                iptables or Cilium eBPF) and enables Horizontal Pod Autoscaling (HPA). When
                traffic spikes, HPA spins up 20 new pods — yet CPU stays pinned at 100% on
                the original 2 pods! Because existing gRPC clients keep their long-lived
                HTTP/2 TCP connections open, L4 balancing never moves streams to the new
                pods. Fix: use an L7 proxy (Envoy / Gateway API), client-side{' '}
                <strong>gRPC xDS</strong> load balancing, or server-side{' '}
                <code>MAX_CONNECTION_AGE</code> to periodically trigger graceful reconnects.
              </Callout>
            </>
          ),
        },
        {
          id: 'clos-ecmp-lb-lab',
          title: 'Interactive Lab: Clos ECMP vs. Spraying & L4 DSR vs. L7 Proxy',
          subtitle:
            'Trigger an uplink elephant collision on a 4-Leaf × 2-Spine Clos fabric, then compare L4 DSR vs. L7 Proxy NIC I/O',
          tag: 'Interactive Lab',
          takeaway:
            'Per-packet spraying eliminates ECMP uplink collisions (84% balanced, 0 drops), while L4 DSR cuts two-way LB NIC I/O by ~20,000× on asymmetric video traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <ClosEcmpLoadBalancerLab />
              <p
                style={{
                  margin: 0,
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                }}
              >
                <em>
                  Preview note: Mode A previews Per-Packet Spraying as a contrast to 5-tuple
                  ECMP; its out-of-order NIC hardware mechanics are unpacked in depth in
                  Section 7.2.2.
                </em>
              </p>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Experiment A (Clos Fabric):</strong> Both 40 Gbps elephant flows
                (plus two 2 Gbps mice = 84 Gbps) originate on Leaf 1, which has two 50 Gbps
                physical uplinks (100 Gbps total). Under{' '}
                <strong>5-Tuple ECMP (Uplink Collision)</strong>, both elephants plus
                innocent Mouse M1 hash onto the single 50 Gbps <code>Leaf 1 → Spine 1</code>{' '}
                uplink (82 Gbps offered vs. 50 Gbps capacity), dropping 32 Gbps while
                sibling uplink <code>Leaf 1 → Spine 2</code> sits 96% idle! Switch to{' '}
                <strong>Per-Packet Spraying</strong> to see both uplinks balance cleanly at
                42 Gbps (84%) with zero drops.
              </p>
              <p>
                <strong>Experiment B (Load Balancer):</strong> Send a 10 MB video response
                under <strong>L4 DSR (Maglev / Katran)</strong> vs.{' '}
                <strong>L7 Reverse Proxy (Envoy)</strong>. Counting two-way LB NIC I/O
                consistently: under DSR, the LB receives 512 B and transmits 532 B
                encapsulated (~<strong>1.0 KB total</strong>) while the 10 MB reply flows
                directly to the client. Under an L7 proxy, the 10 MB reply enters from the
                backend and exits to the client — burning <strong>20.0 MB of LB NIC I/O</strong>{' '}
                (~20,000× more NIC bandwidth!) plus TLS CPU.
              </p>
            </>
          ),
        },
        {
          id: 'lb-architecture-check',
          title: 'Retrieval Check: Choosing Between L4 DSR and L7 Reverse Proxies',
          subtitle: 'Predict → Observe → Explain on production load-balancing failure modes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Your platform runs two workloads: (1) a 400 Gbps edge CDN serving 20 MB HLS (HTTP Live Streaming) video chunks over HTTPS, and (2) an internal gRPC microservice where 10 API gateway pods hold persistent HTTP/2 connections to an autoscaling pool of 50 backend pods."
              prompt="Which load-balancing architecture correctly addresses both workloads without hitting a bandwidth wall or load imbalance?"
              options={[
                {
                  id: 'a',
                  label: 'Use L4 DSR at the CDN edge VIP, and L7 per-RPC balancing (Envoy or gRPC xDS) for internal gRPC',
                  detail:
                    'DSR bypasses LB egress bottlenecks on asymmetric video, while L7 demultiplexes long-lived HTTP/2 gRPC streams onto new autoscaled pods',
                },
                {
                  id: 'b',
                  label: 'Use L4 DSR across both workloads so every CDN chunk and gRPC stream bypasses L7 proxy CPU',
                  detail: 'Avoids all L7 proxy overhead across the entire stack',
                },
                {
                  id: 'c',
                  label: 'Use L7 Envoy with Direct Server Return enabled so backends reply directly after TLS offload',
                  detail: 'L7 proxies terminate TLS and then ask backends to reply directly to clients',
                },
                {
                  id: 'd',
                  label: 'Use border-router 5-tuple ECMP directly to backend pods with no software L4 or L7 proxy tier',
                  detail: 'Eliminates software load balancers completely',
                },
              ]}
              correctId="a"
              explanation="An L7 reverse proxy CANNOT do Direct Server Return (C is impossible: the proxy owns the client-facing TCP sequence space and TLS session keys, so return bytes must traverse the proxy). Conversely, pure L4 DSR (B) cannot split a persistent HTTP/2 gRPC connection across newly autoscaled pods. Pairing L4 DSR at the high-bandwidth ingress edge with L7 per-RPC balancing (Envoy / client-side gRPC xDS) for internal gRPC matches each tool to its exact invariant."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Scenario Breakdown:</strong> You must handle both (1) heavily
                asymmetric 400 Gbps CDN video egress (tiny GET requests, 20 MB responses)
                and (2) internal gRPC microservices where 10 gateway pods multiplex many
                RPCs over persistent HTTP/2 TCP sockets into 50 autoscaling backends.
              </p>
              <ul>
                <li>
                  <strong>Why A is correct:</strong> L4 DSR at the CDN edge keeps the
                  20 MB video responses off the load-balancer NICs (bypassing LB egress),
                  while L7 per-RPC balancing (Envoy or proxyless client-side gRPC xDS)
                  demultiplexes individual HTTP/2 streams across all 50 autoscaled
                  backend pods.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> Pure L4 DSR balances only once per TCP{' '}
                  <code>SYN</code>. Existing persistent HTTP/2 connections from the 10
                  gateway pods stay pinned to the original backends while newly autoscaled
                  pods sit idle.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> An L7 reverse proxy terminates both TCP
                  and TLS, so the proxy owns the client-facing TCP sequence numbers and
                  TLS session keys — backends cannot simply reply directly to the client
                  without complex state handoff. L7 proxies sit inline on both ingress and
                  egress.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> Border-router 5-tuple ECMP uses naive
                  modulo hashing across a small table, so any backend scale-up/crash
                  scrambles active flows and drops connections (and still cannot balance
                  HTTP/2 per-RPC).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
