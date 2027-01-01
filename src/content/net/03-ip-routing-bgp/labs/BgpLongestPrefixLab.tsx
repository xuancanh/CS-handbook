import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  Network,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

export type LabMode = 'lpm' | 'bgp';

interface FibRoute {
  id: string;
  prefix: string;
  ip: string;
  prefixLen: number;
  nextHop: string;
  iface: string;
  role: string;
}

const FIB_ROUTES: FibRoute[] = [
  {
    id: 'r0',
    prefix: '0.0.0.0/0',
    ip: '0.0.0.0',
    prefixLen: 0,
    nextHop: '192.0.2.1',
    iface: 'eth0',
    role: 'Default Gateway',
  },
  {
    id: 'r24',
    prefix: '203.0.113.0/24',
    ip: '203.0.113.0',
    prefixLen: 24,
    nextHop: '198.51.100.10',
    iface: 'eth1',
    role: 'Regional Core Aggregate',
  },
  {
    id: 'r25',
    prefix: '203.0.113.0/25',
    ip: '203.0.113.0',
    prefixLen: 25,
    nextHop: '198.51.100.20',
    iface: 'eth2',
    role: 'West Sub-Aggregate (.0–.127)',
  },
  {
    id: 'r27',
    prefix: '203.0.113.32/27',
    ip: '203.0.113.32',
    prefixLen: 27,
    nextHop: '198.51.100.32',
    iface: 'eth3',
    role: 'Edge Cluster A (.32–.63)',
  },
];

interface TestDestination {
  ip: string;
  label: string;
  hint: string;
}

const TEST_DESTINATIONS: TestDestination[] = [
  {
    ip: '203.0.113.42',
    label: '203.0.113.42',
    hint: 'Matches all 4 routes → /27 wins (or /25 if /27 withdrawn)',
  },
  {
    ip: '203.0.113.100',
    label: '203.0.113.100',
    hint: 'Matches /0, /24, /25 → /25 wins',
  },
  {
    ip: '203.0.113.199',
    label: '203.0.113.199',
    hint: 'Matches /0 and /24 only → /24 wins',
  },
  {
    ip: '198.51.100.5',
    label: '198.51.100.5',
    hint: 'Outside 203.0.113.0/24 → /0 default wins',
  },
];

function isValidIpv4(value: string): boolean {
  const parts = value.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d{1,3}$/.test(p)) return false;
    const n = Number(p);
    return n >= 0 && n <= 255;
  });
}

function ipv4ToBits(ip: string): string {
  return ip
    .trim()
    .split('.')
    .map((octet) => Number(octet).toString(2).padStart(8, '0'))
    .join('');
}

function formatOctets(bits: string): string[] {
  return [bits.slice(0, 8), bits.slice(8, 16), bits.slice(16, 24), bits.slice(24, 32)];
}

interface MatchResult {
  route: FibRoute;
  routeBits: string;
  withdrawn: boolean;
  matches: boolean;
  firstMismatchIdx: number;
  isWinner: boolean;
}

function evaluateLpm(
  dstIp: string,
  withdraw27: boolean
): {
  dstBits: string;
  results: MatchResult[];
  winner: MatchResult;
} {
  const dstBits = ipv4ToBits(dstIp);
  const raw: MatchResult[] = FIB_ROUTES.map((route) => {
    const withdrawn = withdraw27 && route.id === 'r27';
    const routeBits = ipv4ToBits(route.ip);
    let firstMismatchIdx = -1;
    for (let i = 0; i < route.prefixLen; i += 1) {
      if (dstBits[i] !== routeBits[i]) {
        firstMismatchIdx = i;
        break;
      }
    }
    return {
      route,
      routeBits,
      withdrawn,
      matches: !withdrawn && firstMismatchIdx === -1,
      firstMismatchIdx,
      isWinner: false,
    };
  });

  let bestIdx = 0;
  let bestLen = -1;
  raw.forEach((item, idx) => {
    if (!item.withdrawn && item.matches && item.route.prefixLen > bestLen) {
      bestLen = item.route.prefixLen;
      bestIdx = idx;
    }
  });
  raw[bestIdx].isWinner = true;

  return { dstBits, results: raw, winner: raw[bestIdx] };
}

function BinaryPrefixRow({
  dstBits,
  routeBits,
  prefixLen,
  isWinner,
  withdrawn,
}: {
  dstBits: string;
  routeBits: string;
  prefixLen: number;
  isWinner: boolean;
  withdrawn: boolean;
}) {
  const octets = [0, 8, 16, 24];
  return (
    <span
      className="mono"
      style={{
        fontSize: '0.73rem',
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
        textDecoration: withdrawn ? 'line-through' : 'none',
      }}
    >
      {octets.map((start, octIdx) => (
        <span key={start}>
          {octIdx > 0 && <span style={{ color: 'var(--text-faint)', margin: '0 2px' }}>.</span>}
          {Array.from({ length: 8 }, (_, offset) => {
            const bitIdx = start + offset;
            const inPrefix = bitIdx < prefixLen;
            if (!inPrefix) {
              return (
                <span key={bitIdx} style={{ color: 'var(--text-faint)', opacity: 0.45 }}>
                  *
                </span>
              );
            }
            const bitVal = routeBits[bitIdx];
            if (withdrawn) {
              return (
                <span key={bitIdx} style={{ color: 'var(--text-muted)' }}>
                  {bitVal}
                </span>
              );
            }
            const isMatch = dstBits[bitIdx] === bitVal;
            const color = isMatch
              ? isWinner
                ? 'var(--ok)'
                : 'var(--accent)'
              : 'var(--danger)';
            return (
              <span
                key={bitIdx}
                style={{
                  color,
                  fontWeight: isMatch ? (isWinner ? 750 : 600) : 800,
                  textDecoration: isMatch ? 'none' : 'underline',
                }}
              >
                {bitVal}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export interface BgpLongestPrefixLabProps {
  lockedMode?: LabMode;
}

export function BgpLongestPrefixLab({ lockedMode }: BgpLongestPrefixLabProps = {}) {
  const { reducedMotion } = useSlidePlayback();
  const [tabMode, setTabMode] = useState<LabMode>(lockedMode ?? 'lpm');
  const mode: LabMode = lockedMode ?? tabMode;

  // Panel 1: LPM state
  const [selectedIp, setSelectedIp] = useState<string>('203.0.113.42');
  const [customIpInput, setCustomIpInput] = useState<string>('203.0.113.63');
  const [withdraw27, setWithdraw27] = useState<boolean>(false);
  const lpmContainerRef = useRef<HTMLDivElement>(null);

  const lpmEval = useMemo(
    () => evaluateLpm(selectedIp, withdraw27),
    [selectedIp, withdraw27]
  );

  const customIpValid = isValidIpv4(customIpInput);

  // Panel 2: BGP Hijack & RPKI state
  const [hijackActive, setHijackActive] = useState<boolean>(false);
  const [rpkiEnabled, setRpkiEnabled] = useState<boolean>(false);
  const bgpSvgRef = useRef<SVGSVGElement>(null);

  const isBlackholed = hijackActive && !rpkiEnabled;
  const isProtected = hijackActive && rpkiEnabled;

  useGSAP(
    () => {
      if (mode !== 'lpm' || reducedMotion || !lpmContainerRef.current) return;
      const winRow = lpmContainerRef.current.querySelector('.lpm-winner-row');
      if (winRow) {
        gsap.fromTo(
          winRow,
          { scale: 0.99, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 0.24, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [mode, selectedIp, withdraw27, reducedMotion], scope: lpmContainerRef }
  );

  useGSAP(
    () => {
      if (mode !== 'bgp' || !bgpSvgRef.current) return;
      const pkt = bgpSvgRef.current.querySelector('.bgp-packet-dot');
      if (!pkt) return;
      gsap.killTweensOf(pkt);

      if (reducedMotion) {
        gsap.set(pkt, { opacity: 0 });
        return;
      }

      // Route packet dot strictly along link segments between box borders (never over text!)
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.45 });
      if (isBlackholed) {
        tl.fromTo(
          pkt,
          { attr: { cx: 178, cy: 130 }, opacity: 0 },
          { opacity: 1, duration: 0.1 }
        )
          .to(pkt, { attr: { cx: 272, cy: 130 }, duration: 0.55, ease: 'power1.inOut' })
          .to(pkt, { opacity: 0, duration: 0.08 })
          .set(pkt, { attr: { cx: 434, cy: 146 } })
          .to(pkt, { opacity: 1, duration: 0.08 })
          .to(pkt, { attr: { cx: 527, cy: 191 }, duration: 0.6, ease: 'power1.inOut' })
          .to(pkt, { opacity: 0, duration: 0.18 });
      } else {
        tl.fromTo(
          pkt,
          { attr: { cx: 178, cy: 130 }, opacity: 0 },
          { opacity: 1, duration: 0.1 }
        )
          .to(pkt, { attr: { cx: 272, cy: 130 }, duration: 0.55, ease: 'power1.inOut' })
          .to(pkt, { opacity: 0, duration: 0.08 })
          .set(pkt, { attr: { cx: 434, cy: 114 } })
          .to(pkt, { opacity: 1, duration: 0.08 })
          .to(pkt, { attr: { cx: 527, cy: 71 }, duration: 0.6, ease: 'power1.inOut' })
          .to(pkt, { opacity: 0, duration: 0.18 });
      }
    },
    { dependencies: [mode, isBlackholed, isProtected, reducedMotion], scope: bgpSvgRef }
  );

  const dstOctets = formatOctets(lpmEval.dstBits);

  const labTitle =
    lockedMode === 'lpm'
      ? 'Interactive Longest Prefix Match (LPM) Forwarding Simulator'
      : lockedMode === 'bgp'
      ? 'Interactive BGP /24 Prefix Hijack & RPKI ROV Defense Simulator'
      : 'Longest Prefix Match (LPM) & BGP Hijack / RPKI Simulator';

  const headerActions = lockedMode ? undefined : (
    <>
      <button
        type="button"
        className={`step-btn ${mode === 'lpm' ? 'primary' : ''}`}
        onClick={() => setTabMode('lpm')}
      >
        <Network size={13} /> 1. LPM Forwarding Table
      </button>
      <button
        type="button"
        className={`step-btn ${mode === 'bgp' ? 'primary' : ''}`}
        onClick={() => setTabMode('bgp')}
      >
        <ShieldAlert size={13} /> 2. BGP Hijack &amp; RPKI Defense
      </button>
    </>
  );

  return (
    <CustomLab title={labTitle} badge="Interactive Lab" actions={headerActions}>
      {mode === 'lpm' ? (
        <div ref={lpmContainerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {/* Destination IP selector + Custom IP + Withdraw /27 failover toggle */}
          <div className="lab-banner" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text)' }}>
                Destination IP:
              </span>
              {TEST_DESTINATIONS.map((dest) => (
                <button
                  key={dest.ip}
                  type="button"
                  title={dest.hint}
                  className={`step-pill mono ${selectedIp === dest.ip ? 'active' : ''}`}
                  onClick={() => setSelectedIp(dest.ip)}
                >
                  {dest.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (customIpValid) setSelectedIp(customIpInput.trim());
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <input
                  type="text"
                  aria-label="Custom IPv4 address"
                  value={customIpInput}
                  onChange={(e) => setCustomIpInput(e.target.value)}
                  placeholder="203.0.113.63"
                  className="mono"
                  style={{
                    width: '122px',
                    padding: '0.24rem 0.45rem',
                    fontSize: '0.74rem',
                    borderRadius: '6px',
                    border: `1px solid ${customIpValid ? 'var(--border-strong)' : 'var(--danger)'}`,
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                  }}
                />
                <button
                  type="submit"
                  className="step-btn"
                  disabled={!customIpValid}
                  style={{ padding: '0.24rem 0.55rem', fontSize: '0.74rem' }}
                >
                  Test IP
                </button>
              </form>

              <button
                type="button"
                className={`step-btn ${withdraw27 ? 'danger-active' : ''}`}
                onClick={() => setWithdraw27((v) => !v)}
                style={{ padding: '0.24rem 0.55rem', fontSize: '0.74rem' }}
              >
                {withdraw27 ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                {withdraw27 ? 'Restore /27 Route' : 'Withdraw /27 (Failover)'}
              </button>
            </div>
          </div>

          <div
            className="mono"
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0 0.15rem',
            }}
          >
            <span>
              Active Dst IP: <strong style={{ color: 'var(--accent)' }}>{selectedIp}</strong>
            </span>
            <span>
              32-bit Binary:{' '}
              <strong style={{ color: 'var(--accent)' }}>
                {dstOctets[0]}.{dstOctets[1]}.{dstOctets[2]}.{dstOctets[3]}
              </strong>
            </span>
          </div>

          {/* Forwarding table */}
          <div style={{ overflowX: 'auto' }}>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th>FIB Prefix</th>
                  <th>Prefix Bits Checked vs. Destination (<code>*</code> = don&apos;t care)</th>
                  <th>Next Hop / Port</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {lpmEval.results.map((res) => {
                  const rowBg = res.withdrawn
                    ? 'var(--danger-soft)'
                    : res.isWinner
                    ? 'var(--ok-soft)'
                    : res.matches
                    ? 'var(--accent-soft)'
                    : 'transparent';
                  return (
                    <tr
                      key={res.route.id}
                      className={res.isWinner ? 'lpm-winner-row' : ''}
                      style={{
                        background: rowBg,
                        opacity: res.withdrawn ? 0.58 : res.matches ? 1 : 0.62,
                        transition: 'background 0.16s, opacity 0.16s',
                      }}
                    >
                      <td>
                        <div
                          className="mono"
                          style={{
                            fontWeight: 700,
                            color: res.withdrawn ? 'var(--danger)' : 'var(--text)',
                            textDecoration: res.withdrawn ? 'line-through' : 'none',
                          }}
                        >
                          {res.route.prefix}
                        </div>
                        <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                          {res.route.role}
                        </div>
                      </td>
                      <td>
                        <BinaryPrefixRow
                          dstBits={lpmEval.dstBits}
                          routeBits={res.routeBits}
                          prefixLen={res.route.prefixLen}
                          isWinner={res.isWinner}
                          withdrawn={res.withdrawn}
                        />
                      </td>
                      <td className="mono" style={{ fontSize: '0.78rem' }}>
                        {res.route.nextHop}{' '}
                        <span style={{ color: 'var(--text-muted)' }}>({res.route.iface})</span>
                      </td>
                      <td>
                        {res.withdrawn ? (
                          <span
                            className="status-pill"
                            style={{
                              background: 'var(--danger-soft)',
                              borderColor: 'var(--danger-border)',
                              color: 'var(--danger)',
                            }}
                          >
                            WITHDRAWN
                          </span>
                        ) : res.isWinner ? (
                          <span
                            className="status-pill"
                            style={{
                              background: 'var(--ok-soft)',
                              borderColor: 'var(--ok-border)',
                              color: 'var(--ok)',
                              fontWeight: 700,
                            }}
                          >
                            WINNER · /{res.route.prefixLen}
                          </span>
                        ) : res.matches ? (
                          <span
                            className="status-pill"
                            style={{
                              background: 'var(--accent-soft)',
                              borderColor: 'var(--accent-border)',
                              color: 'var(--accent)',
                            }}
                          >
                            MATCH (/{res.route.prefixLen})
                          </span>
                        ) : (
                          <span
                            className="status-pill"
                            style={{
                              background: 'var(--danger-soft)',
                              borderColor: 'var(--danger-border)',
                              color: 'var(--danger)',
                            }}
                          >
                            FAIL @ bit {res.firstMismatchIdx + 1}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Outcome banner */}
          <div className="lab-banner lab-banner--ok">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              <span>
                Packet to <code className="mono">{selectedIp}</code> matched{' '}
                <strong>{lpmEval.results.filter((r) => r.matches).length}</strong> active prefix
                {lpmEval.results.filter((r) => r.matches).length === 1 ? '' : 'es'}. Hardware TCAM
                picks the longest match{' '}
                <strong className="mono" style={{ color: 'var(--ok)' }}>
                  {lpmEval.winner.route.prefix}
                </strong>{' '}
                → forwards out <code className="mono">{lpmEval.winner.route.iface}</code> (
                <code className="mono">{lpmEval.winner.route.nextHop}</code>).
                {withdraw27 && selectedIp === '203.0.113.42' && (
                  <>
                    {' '}
                    <strong style={{ color: 'var(--warn)' }}>
                      Failover: /27 withdrawn → traffic seamlessly falls back to /25!
                    </strong>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {/* BGP Action Controls */}
          <div
            className={`lab-banner ${
              isBlackholed ? 'lab-banner--danger' : isProtected ? 'lab-banner--ok' : ''
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-btn ${hijackActive ? 'danger-active' : 'primary'}`}
                onClick={() => setHijackActive((v) => !v)}
              >
                <Zap size={13} />
                {hijackActive ? 'Withdraw Rogue /24 Hijack' : 'Launch Rogue /24 Hijack (AS 666)'}
              </button>
              <button
                type="button"
                className={`step-btn ${rpkiEnabled ? 'active' : ''}`}
                onClick={() => setRpkiEnabled((v) => !v)}
              >
                <ShieldCheck size={13} />
                {rpkiEnabled
                  ? 'RPKI ROV: ENABLED (Drop Invalid)'
                  : 'Enable RPKI Route Origin Validation (ROV)'}
              </button>
              {(hijackActive || rpkiEnabled) && (
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setHijackActive(false);
                    setRpkiEnabled(false);
                  }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              )}
            </div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              ROA: <strong>203.0.112.0/22</strong> (maxLen /22) → <strong>AS 15169</strong>
            </span>
          </div>

          {/* Topology SVG + Live FIB side by side */}
          <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
            <div className="panel-box" style={{ padding: '0.65rem 0.75rem', minWidth: 0 }}>
              <div className="panel-box-title">Global BGP Topology (Target: 203.0.113.42 ∈ /22 &amp; /24)</div>
              <svg
                ref={bgpSvgRef}
                viewBox="0 0 700 260"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="BGP prefix hijack topology comparing traffic flow from Eyeball ISP AS 7922 through Tier-1 Transit AS 3356 to legitimate origin AS 15169 announcing /22 versus rogue hijacker AS 666 announcing /24"
              >
                <defs>
                  <marker
                    id="bgp-arrow-ok"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                  </marker>
                  <marker
                    id="bgp-arrow-danger"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                  <marker
                    id="bgp-arrow-warn"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
                  </marker>
                  <marker
                    id="bgp-arrow-muted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                  </marker>
                </defs>

                {/* Link: Eyeball -> Tier-1 */}
                <line
                  x1="175"
                  y1="130"
                  x2="274"
                  y2="130"
                  stroke={isBlackholed ? 'var(--danger)' : 'var(--ok)'}
                  strokeWidth="3"
                  markerEnd={isBlackholed ? 'url(#bgp-arrow-danger)' : 'url(#bgp-arrow-ok)'}
                />

                {/* Link: Tier-1 -> Legit AS 15169 */}
                <line
                  x1="430"
                  y1="115"
                  x2="529"
                  y2="70"
                  stroke={isBlackholed ? 'var(--border-strong)' : 'var(--ok)'}
                  strokeWidth={isBlackholed ? 2 : 3}
                  strokeDasharray={isBlackholed ? '6 4' : undefined}
                  markerEnd={isBlackholed ? 'url(#bgp-arrow-muted)' : 'url(#bgp-arrow-ok)'}
                />

                {/* Link: Tier-1 -> Rogue AS 666 */}
                <line
                  x1="430"
                  y1="145"
                  x2="529"
                  y2="192"
                  stroke={
                    isBlackholed
                      ? 'var(--danger)'
                      : isProtected
                      ? 'var(--warn)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isBlackholed ? 3 : 2}
                  strokeDasharray={hijackActive ? (isProtected ? '5 4' : undefined) : '4 5'}
                  markerEnd={
                    isBlackholed
                      ? 'url(#bgp-arrow-danger)'
                      : isProtected
                      ? 'url(#bgp-arrow-warn)'
                      : 'url(#bgp-arrow-muted)'
                  }
                />

                {/* RPKI Reject X badge on Rogue link */}
                {isProtected && (
                  <g>
                    <rect
                      x="442"
                      y="162"
                      width="88"
                      height="22"
                      rx="5"
                      fill="var(--ok-soft)"
                      stroke="var(--ok)"
                      strokeWidth="1.5"
                    />
                    <text
                      x="486"
                      y="177"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--ok)"
                    >
                      ROV DROP ✕
                    </text>
                  </g>
                )}

                {/* Eyeball AS 7922 */}
                <rect
                  x="16"
                  y="92"
                  width="159"
                  height="76"
                  rx="10"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                <text x="95" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                  Global Users
                </text>
                <text
                  x="95"
                  y="136"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  Eyeball AS 7922
                </text>
                <text x="95" y="155" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  dst: 203.0.113.42
                </text>

                {/* Tier-1 Transit AS 3356 */}
                <rect
                  x="280"
                  y="86"
                  width="150"
                  height="88"
                  rx="10"
                  fill={isBlackholed ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                  stroke={isBlackholed ? 'var(--danger)' : rpkiEnabled ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="2"
                />
                <text x="355" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                  Tier-1 Transit
                </text>
                <text
                  x="355"
                  y="130"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-secondary)"
                >
                  AS 3356
                </text>
                <text
                  x="355"
                  y="150"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={rpkiEnabled ? 'var(--ok)' : 'var(--text-muted)'}
                >
                  {rpkiEnabled ? 'RPKI ROV: ON' : 'RPKI ROV: OFF'}
                </text>
                <text x="355" y="165" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  {isBlackholed ? 'LPM picks /24!' : 'Forwards via /22'}
                </text>

                {/* Legit Origin AS 15169 */}
                <rect
                  x="535"
                  y="24"
                  width="152"
                  height="80"
                  rx="10"
                  fill="var(--ok-soft)"
                  stroke="var(--ok)"
                  strokeWidth="2"
                />
                <text x="611" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                  Legit Origin
                </text>
                <text
                  x="611"
                  y="65"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill="var(--ok)"
                >
                  AS 15169
                </text>
                <text
                  x="611"
                  y="83"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-secondary)"
                >
                  203.0.112.0/22
                </text>
                <text x="611" y="97" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
                  ROA: VALID
                </text>

                {/* Rogue AS 666 */}
                <rect
                  x="535"
                  y="156"
                  width="152"
                  height="82"
                  rx="10"
                  fill={hijackActive ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                  stroke={hijackActive ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeWidth={hijackActive ? 2 : 1.5}
                  opacity={hijackActive ? 1 : 0.65}
                />
                <text x="611" y="180" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                  Rogue AS 666
                </text>
                <text
                  x="611"
                  y="197"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill={hijackActive ? 'var(--danger)' : 'var(--text-muted)'}
                >
                  {hijackActive ? '203.0.113.0/24' : '(idle)'}
                </text>
                <text
                  x="611"
                  y="214"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={hijackActive ? 'var(--danger)' : 'var(--text-muted)'}
                >
                  {isBlackholed
                    ? 'BLACKHOLE / INTERCEPT!'
                    : isProtected
                    ? 'ROA INVALID (REJECTED)'
                    : 'No announcement'}
                </text>
                <text x="611" y="229" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  {hijackActive ? 'More specific /24 ∈ /22' : 'Click hijack to test'}
                </text>

                {/* Animated Packet Dot (strictly travels on link segments, never over box text) */}
                <circle
                  className="bgp-packet-dot"
                  cx="178"
                  cy="130"
                  r="6"
                  fill={isBlackholed ? 'var(--danger)' : 'var(--ok)'}
                  stroke="var(--bg-elevated)"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Live Tier-1 Router Table */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>Tier-1 Router (AS 3356) — BGP Loc-RIB &amp; FIB</div>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Prefix</th>
                    <th>AS_PATH</th>
                    <th>RPKI State</th>
                    <th>FIB Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: !isBlackholed ? 'var(--ok-soft)' : 'transparent' }}>
                    <td className="mono" style={{ fontWeight: 700 }}>
                      203.0.112.0/22
                    </td>
                    <td className="mono">15169</td>
                    <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      {rpkiEnabled ? 'VALID' : 'unchecked'}
                    </td>
                    <td
                      className="mono"
                      style={{ fontWeight: 700, color: !isBlackholed ? 'var(--ok)' : 'var(--text-muted)' }}
                    >
                      {!isBlackholed ? 'ACTIVE (LPM)' : 'SHADOWED'}
                    </td>
                  </tr>
                  {hijackActive && (
                    <tr style={{ background: isBlackholed ? 'var(--danger-soft)' : 'var(--warn-soft)' }}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        203.0.113.0/24
                      </td>
                      <td className="mono">666</td>
                      <td
                        className="mono"
                        style={{ color: rpkiEnabled ? 'var(--danger)' : 'var(--warn)', fontWeight: 700 }}
                      >
                        {rpkiEnabled ? 'INVALID' : 'unchecked'}
                      </td>
                      <td
                        className="mono"
                        style={{
                          fontWeight: 700,
                          color: isBlackholed ? 'var(--danger)' : 'var(--ok)',
                        }}
                      >
                        {isBlackholed ? 'HIJACKS /24!' : 'REJECTED'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              </div>

              <div
                className={`state-step-summary ${
                  isBlackholed ? 'lab-banner--danger' : 'lab-banner--ok'
                }`}
                style={{ fontSize: '0.8rem', marginTop: 'auto' }}
              >
                {isBlackholed ? (
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                    <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>Hijack Active (2008 YouTube /24-vs-/22 pattern):</strong> Global DFZ
                      routers accept prefixes up to <code className="mono">/24</code>. AS 666&apos;s{' '}
                      <code className="mono">203.0.113.0/24</code> is more specific than AS
                      15169&apos;s <code className="mono">203.0.112.0/22</code>, so LPM diverts{' '}
                      <code className="mono">203.0.113.42</code> straight into AS 666&apos;s blackhole!
                    </span>
                  </div>
                ) : isProtected ? (
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>RPKI ROV Defense Succeeded:</strong> Tier-1 AS 3356 checked the signed
                      ROA (<code className="mono">203.0.112.0/22, maxLength /22 → AS 15169</code>).
                      AS 666&apos;s <code className="mono">/24</code> fails both Origin ASN and{' '}
                      <code className="mono">maxLength</code>, is dropped as{' '}
                      <code className="mono">INVALID</code>, and traffic stays safely on AS 15169.
                    </span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>Normal Operation:</strong> Only AS 15169 announces{' '}
                      <code className="mono">203.0.112.0/22</code> (covering{' '}
                      <code className="mono">203.0.112.0–203.0.115.255</code>). Launch the rogue{' '}
                      <code className="mono">/24</code> hijack to watch LPM hijack global traffic,
                      then enable RPKI ROV to reject it cryptographically.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}

export function LpmForwardingLab() {
  return <BgpLongestPrefixLab lockedMode="lpm" />;
}

export function BgpHijackRpkiLab() {
  return <BgpLongestPrefixLab lockedMode="bgp" />;
}
