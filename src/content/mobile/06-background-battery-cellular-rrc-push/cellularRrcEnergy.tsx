import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { CellularRrcTailEnergyLab } from './labs/CellularRrcTailEnergyLab';

function RrcStateMachineSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Cellular 5G/LTE RRC state machine showing RRC_IDLE, RRC_INACTIVE, and RRC_CONNECTED states with power levels and tail timers"
    >
      <defs>
        <marker id="rrcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rrcArrWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* RRC_IDLE */}
      <rect x="26" y="68" width="188" height="100" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="120" y="96" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ok)">RRC_IDLE</text>
      <text x="120" y="118" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~15–20 mW</text>
      <text x="120" y="138" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Listening for paging only</text>
      <text x="120" y="153" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">No dedicated tower slot</text>

      {/* RRC_INACTIVE (5G) */}
      <rect x="296" y="68" width="188" height="100" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="390" y="96" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--warn)">RRC_INACTIVE (5G)</text>
      <text x="390" y="118" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~150–400 mW</text>
      <text x="390" y="138" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Context cached at gNB</text>
      <text x="390" y="153" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Fast resume (~10–20 ms)</text>

      {/* RRC_CONNECTED */}
      <rect x="566" y="68" width="188" height="100" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="660" y="96" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--danger)">RRC_CONNECTED</text>
      <text x="660" y="118" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~850–2,400 mW</text>
      <text x="660" y="138" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Active TX/RX + Tail wait</text>
      <text x="660" y="153" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">C-DRX micro-sleeps</text>

      {/* Transitions up */}
      <path d="M 120 68 C 190 12, 590 12, 660 68" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#rrcArr)" />
      <text x="390" y="24" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent)">
        Any 1-byte send → Radio ramp (150–450 ms, ~1,000+ mW)
      </text>

      {/* Tail down: CONNECTED -> INACTIVE */}
      <line x1="566" y1="138" x2="488" y2="138" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rrcArrWarn)" />
      <text x="527" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">Tail 5–10s</text>

      {/* Resume: INACTIVE -> CONNECTED */}
      <line x1="484" y1="98" x2="562" y2="98" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#rrcArr)" />
      <text x="523" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">Resume</text>

      {/* INACTIVE -> IDLE */}
      <line x1="296" y1="138" x2="218" y2="138" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rrcArrWarn)" />
      <text x="257" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">Timer exp.</text>

      {/* Direct LTE Tail note */}
      <path d="M 660 168 C 580 222, 200 222, 120 168" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#rrcArrWarn)" />
      <text x="390" y="216" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LTE has no RRC_INACTIVE: stays in RRC_CONNECTED tail (600+ mW) for 8–12 s before dropping to IDLE
      </text>
    </svg>
  );
}

function CdrxTimelineSvg() {
  return (
    <svg
      viewBox="0 0 760 120"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="C-DRX micro-sleep cycles inside RRC_CONNECTED alternating brief wake windows with low-power sleep intervals"
    >
      <rect x="20" y="24" width="720" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Active pulses */}
      {[40, 175, 310, 445, 580].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="36" width="32" height="44" rx="3" fill={idx === 0 ? 'var(--ok)' : 'var(--warn)'} />
          <text x={x + 16} y="62" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--bg-elevated)">
            {idx === 0 ? 'TX' : 'ON'}
          </text>
          {idx < 4 && (
            <>
              <rect x={x + 36} y="66" width="95" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x={x + 83} y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                DRX sleep (160–320ms)
              </text>
            </>
          )}
        </g>
      ))}
      <text x="680" y="60" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        → IDLE
      </text>
      <text x="380" y="110" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Connected-mode DRX (C-DRX) cuts tail power ~40–60% by napping the RF receiver between paging checks — but still far costlier than RRC_IDLE!
      </text>
    </svg>
  );
}

export const cellularRrcEnergyTopic: Topic = {
  id: 'cellular-rrc-energy',
  number: '6.1',
  title: 'Cellular RRC Tail Energy & Radio Handoffs',
  summary:
    'Why tiny periodic background pings dominate mobile battery drain, the RRC state machine across LTE and 5G SA, C-DRX duty cycling, and surviving Wi-Fi to cellular handoffs cleanly.',
  status: 'ready',
  sections: [
    {
      id: 'rrc-tail-primer',
      number: '6.1.1',
      title: 'Why Small Network Calls Drain Batteries: Cellular RRC Primer',
      depth: 'concept',
      summary:
        'Plain-English vocabulary, RRC state-machine diagram, and hand-computed 200-byte ping energy bill.',
      terms: ['RRC', 'Tail Energy', 'mW', 'mJ', 'Inactivity Timer', 'Radio Ramp'],
      slides: [
        {
          id: 'rrc-problem-primer',
          title: 'The Hidden Cost of a 200-Byte Analytics Ping',
          subtitle: 'Sending 1 packet costs ~100× more energy to wake and hold the modem than to transmit the bytes',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Cellular Radios Don&apos;t Sleep Instantly</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Unlike Wi-Fi (a router 10 meters away), a cellular tower serves thousands of phones across kilometers. Negotiating radio slots, encryption keys, and power control takes <strong>150–450 ms</strong>. Because users typically tap again a few seconds later, the carrier intentionally holds your modem at high power for <strong>5–12 seconds</strong> after the last packet — just in case!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>RRC (Radio Resource Control):</strong> The cellular protocol state machine between your phone and cell tower controlling radio power.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Tail Energy:</strong> Wasted energy burned while the modem stays powered in high state waiting for its inactivity timer to expire.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>mW (milliwatt):</strong> Instantaneous power draw (rate of energy use). A 15.4 Wh phone battery holds ~55,440 joules.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>mJ (millijoule):</strong> Energy = Power × Time (<code>mW × s = mJ</code>). 1,000 mJ = 1 joule.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              A great analogy is a delivery truck: starting a cold diesel engine and idling in your driveway for 10 minutes burns far more fuel than carrying a single postcard up your porch steps. If you have 20 postcards to send, mailing them all in one trip beats making 20 separate trips every 30 seconds!
            </p>
          ),
        },
        {
          id: 'rrc-state-diagram',
          title: 'Cellular RRC State Machine (LTE vs. 5G SA)',
          subtitle: 'Notice the huge jump from ~18 mW IDLE to ~2,400 mW CONNECTED',
          tag: 'Diagram',
          visual: <RrcStateMachineSvg />,
          notes: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <p><strong>RRC_IDLE (~15–20 mW):</strong> Deep low-power paging state. Battery lasts days here.</p>
              <p><strong>Ramp → RRC_CONNECTED:</strong> The moment <em>any</em> app sends a single UDP/TCP packet, the baseband requests an uplink grant and ramps antennas up to ~1,000–2,400 mW.</p>
              <p><strong>Tail Timer (5–12 s):</strong> Once the packet finishes, the phone waits in high-power tail for the tower&apos;s release timer. On 5G Standalone (SA), it drops to <code>RRC_INACTIVE</code> first to allow faster resume without repeating full setup signaling.</p>
            </div>
          ),
        },
        {
          id: 'rrc-worked-example',
          title: 'Worked Example: Energy Bill of One 200-Byte Ping',
          subtitle: 'Calculating every millijoule by hand on a typical 5G SA tower',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">One 200-Byte Keepalive Packet (5G SA)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Phase</th>
                    <th>Power (mW)</th>
                    <th>Duration (s)</th>
                    <th>Energy (mJ)</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Radio Ramp-Up</td>
                    <td className="mono">1,350</td>
                    <td className="mono">0.25 s</td>
                    <td className="mono">338 mJ</td>
                    <td className="mono">5.3%</td>
                  </tr>
                  <tr>
                    <td><strong>Actual Payload TX (200 B)</strong></td>
                    <td className="mono">2,400</td>
                    <td className="mono">0.05 s</td>
                    <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>120 mJ</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>1.9%</td>
                  </tr>
                  <tr className="state-trace-row fault">
                    <td><strong>RRC Tail (waiting idle)</strong></td>
                    <td className="mono">840</td>
                    <td className="mono">7.00 s</td>
                    <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>5,880 mJ</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>92.8%</td>
                  </tr>
                  <tr className="state-trace-row changed">
                    <td><strong>Total per Ping</strong></td>
                    <td className="mono">—</td>
                    <td className="mono">7.30 s</td>
                    <td className="mono"><strong>6,338 mJ (6.34 J)</strong></td>
                    <td className="mono"><strong>100%</strong></td>
                  </tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Now imagine pinging once every <strong>15 seconds</strong> all day: <code>240 pings/hr × 6.34 J = 1,521 J/hr</code> → <strong>~2.7% battery drained every hour</strong> just sending 48 KB of keepalives while the screen is off!
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at that ratio: <strong>92.8% of the energy</strong> is pure tail tax, and only <strong>1.9%</strong> carried your actual bytes! On older LTE cells with a 12-second tail timer, the waste ratio exceeds 96%.
            </p>
          ),
        },
        {
          id: 'rrc-derivation',
          title: 'Formal Energy Equation & Coalescing Payoff',
          subtitle: 'Every variable defined directly beside the equation',
          tag: 'Equation',
          visual: (
            <Derivation
              title="Energy per Wakeup & Hourly Rate"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single wakeup energy (mJ)',
                  tex: 'E_{\\text{wake}} = P_{\\text{ramp}} T_{\\text{ramp}} + P_{\\text{tx}} \\frac{8 \\cdot B}{R} + P_{\\text{tail}} T_{\\text{tail}}',
                  note: 'P_* = power (mW), T_* = duration (s), B = payload size (bytes), R = link throughput (bits/s).',
                },
                {
                  label: 'Total energy over 1 hour with N wakeups',
                  tex: 'E_{\\text{hr}}(N) = N \\cdot (P_{\\text{ramp}} T_{\\text{ramp}} + P_{\\text{tail}} T_{\\text{tail}}) + P_{\\text{tx}} \\frac{8 \\cdot B_{\\text{total}}}{R}',
                  note: 'Notice the tail term scales linearly with N (wakeup count), NOT total bytes B_total!',
                },
                {
                  label: 'Batching 40 calls into 1 wakeup (N: 240 → 6/hr)',
                  tex: '\\text{Tail tax reduction} = 1 - \\frac{6}{240} = 97.5\\%',
                  note: 'Same bytes delivered, 97.5% less tail energy burned — that is the entire physics behind OS background schedulers.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Memorize this one-line systems law for mobile networking: <strong>optimize wakeup count (<MathFormula tex="N" />) first, payload bytes (<MathFormula tex="B" />) second</strong>. Compressing a JSON payload from 2 KB to 800 B saves single-digit millijoules; batching 20 pings into 1 wakeup saves <em>tens of thousands</em> of millijoules.
            </p>
          ),
        },
        {
          id: 'rrc-check',
          title: 'Retrieval Check: Tail Energy Physics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your app sends a 1 KB analytics event every 20 seconds on 5G SA. Which single engineering change cuts radio battery drain the MOST?"
              options={[
                { id: 'a', label: 'Buffer analytics locally in SQLite and flush one 30 KB batch every 10 minutes' },
                { id: 'b', label: 'Switch JSON field names from camelCase to 2-letter keys (1 KB → 450 B)' },
                { id: 'c', label: 'Replace gzip compression with brotli on each 20-second request' },
                { id: 'd', label: 'Open a fresh TCP connection before every single 20-second ping' },
              ]}
              correctId="a"
              explanation="Tail energy is fixed per wakeup (~5–7 seconds of high radio power) regardless of whether you send 450 B or 30 KB. Batching 30 requests into 1 wakeup cuts wakeups — and tail tax — by ~97%."
            />
          ),
          notes: (
            <p>
              Option (d) actually makes battery drain <em>worse</em> because extra TCP + TLS handshake round trips stretch active time and prevent quick radio release.
            </p>
          ),
        },
      ],
    },
    {
      id: 'wifi-lte-5g-cdrx',
      number: '6.1.2',
      title: 'Wi-Fi vs. LTE vs. 5G Energy Profiles & C-DRX',
      depth: 'mechanism',
      summary:
        'Comparing radio power across Wi-Fi 6, LTE, and 5G, and how Connected-mode DRX (C-DRX) duty-cycles the baseband during tail timers.',
      terms: ['Wi-Fi 6 TWT', 'LTE', '5G SA', 'C-DRX', 'Bandwidth Part'],
      slides: [
        {
          id: 'radio-power-chart',
          title: 'Power Draw Across Mobile Radio Technologies',
          subtitle: 'Why unmetered Wi-Fi is 5–8× cheaper per wakeup than 5G cellular',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Radio Power Draw by State (mW, indicative modem values)"
              defaultScale="linear"
              items={[
                { label: '5G SA Active TX (high band)', sublabel: 'Peak uplink transmit power', value: 2400, displayValue: '2,400 mW', tone: 'danger' },
                { label: 'LTE Active TX', sublabel: '4G uplink burst', value: 1650, displayValue: '1,650 mW', tone: 'danger' },
                { label: '5G SA Tail (before C-DRX)', sublabel: 'Holding dedicated control channel', value: 840, displayValue: '840 mW', tone: 'warn' },
                { label: 'LTE Tail (with C-DRX)', sublabel: 'Average across micro-sleeps', value: 420, displayValue: '420 mW', tone: 'warn' },
                { label: 'Wi-Fi 6 Active TX', sublabel: 'Short-range LAN link', value: 420, displayValue: '420 mW', tone: 'accent' },
                { label: 'Wi-Fi 6 Tail (0.5 s)', sublabel: 'Returns quickly to power-save', value: 95, displayValue: '95 mW', tone: 'teal' },
                { label: 'RRC_IDLE / Wi-Fi Sleep', sublabel: 'Paging monitor baseline', value: 18, displayValue: '18 mW', tone: 'ok' },
              ]}
              footnote="Exact numbers depend on signal strength (dBm): poor signal (-115 dBm) forces the PA (power amplifier) up sharply, doubling LTE/5G TX draw."
            />
          ),
          notes: (
            <p>
              This is why OS schedulers give <strong>Wi-Fi + charging</strong> jobs vastly more generous budgets than cellular-on-battery jobs. Also note <strong>signal strength</strong>: transmitting large image uploads at 1 bar of cell signal burns 2–3× more energy than waiting for 4 bars or Wi-Fi!
            </p>
          ),
        },
        {
          id: 'cdrx-diagram',
          title: 'How C-DRX Softens (But Cannot Eliminate) Tail Energy',
          subtitle: 'Duty-cycling the modem receiver inside RRC_CONNECTED',
          tag: 'Mechanism',
          visual: <CdrxTimelineSvg />,
          notes: (
            <p>
              Modern LTE and 5G networks configure <strong>Connected-mode Discontinuous Reception (C-DRX)</strong>: instead of keeping the baseband receiver continuously powered during the tail window, the radio wakes for a few milliseconds every 160–320 ms to check for incoming data scheduling grants, then naps in between. Helpful — yet it still consumes far more power than <code>RRC_IDLE</code>, and weak signals shorten sleep intervals.
            </p>
          ),
        },
      ],
    },
    {
      id: 'wifi-5g-handoffs',
      number: '6.1.3',
      title: 'Wi-Fi to 5G Handoffs, Happy Eyeballs & QUIC',
      depth: 'internals',
      summary:
        'Why leaving your front door breaks open TCP sockets, how QUIC Connection IDs migrate seamlessly across IP changes, and avoiding retry storms.',
      terms: ['Handoff', 'NAT Rebinding', 'QUIC Migration', 'MPTCP', 'Happy Eyeballs', 'Path Reachability'],
      slides: [
        {
          id: 'handoff-sequence',
          title: 'Wi-Fi → 5G Handoff: TCP Hang vs. QUIC Migration',
          subtitle: 'Step through what breaks when the device IP address suddenly changes mid-request',
          tag: 'Sequence',
          visual: (
            <SequenceDiagram
              title="Leaving Home Wi-Fi During an Active Request"
              actors={[
                { id: 'app', label: 'Mobile App', sublabel: 'HTTP client' },
                { id: 'os', label: 'OS Net Stack', sublabel: 'Wi-Fi + 5G' },
                { id: 'srv', label: 'API Server', sublabel: 'Load balancer' },
              ]}
              steps={[
                { from: 'app', to: 'srv', label: 'Upload chunk #3 (src IP: Wi-Fi 192.168.1.5)', detail: 'Active TCP 4-tuple and TLS session bound to home Wi-Fi public NAT IP.', cost: '25 ms' },
                { from: 'os', to: 'os', label: 'Wi-Fi signal drops to -88 dBm; 5G active', detail: 'Device gains completely new cellular IP (e.g. 172.58.x.x). Old Wi-Fi socket cannot reach server!', kind: 'fault' },
                { from: 'srv', to: 'os', label: 'Old TCP reply black-holed (no RST)', detail: 'TCP retransmits silently with exponential backoff (1s → 2s → 4s → 8s) waiting for dead IP.', kind: 'fault' },
                { from: 'os', to: 'app', label: 'Reachability callback: iface=cellular', detail: 'iOS NWConnection / Android NetworkCallback reports new validated default interface.', cost: '50 ms' },
                { from: 'app', to: 'srv', label: 'QUIC packet with same Connection ID (cid=9a3f)', detail: 'Under HTTP/3 (QUIC), server recognizes cid=9a3f on the new 5G IP and resumes zero-RTT without redoing TLS!', cost: '45 ms', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              Traditional <strong>TCP</strong> identifies a connection by its 4-tuple <code>(src_ip, src_port, dst_ip, dst_port)</code>. Change one IP (Wi-Fi → 5G) and the connection is dead — often hanging for 15–30 seconds until timeout because NAT gateways drop stale mappings silently. <strong>QUIC (HTTP/3)</strong> replaces the IP-bound 4-tuple with a cryptographic 64-bit <strong>Connection ID</strong>, enabling seamless connection migration!
            </p>
          ),
        },
        {
          id: 'handoff-pitfalls',
          title: 'Production Handoff Resilience & Happy Eyeballs',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="production" title="Multipath & Apple / Android Defaults">
                iOS <code>URLSession</code> uses <strong>Happy Eyeballs (RFC 8305)</strong> (racing IPv6 and IPv4 with a ~250 ms stagger) and supports <strong>Multipath TCP (MPTCP)</strong> and <strong>HTTP/3 (QUIC)</strong> out of the box when your CDN advertises <code>Alt-Svc: h3</code>. Android&apos;s Cronet/OkHttp similarly benefits hugely from enabling HTTP/3 on flaky commutes.
              </Callout>
              <Callout kind="pitfall" title="Captive Portal & False-Online Traps">
                Being connected to Wi-Fi does <em>not</em> guarantee internet! Coffee-shop captive portals return HTTP 200 HTML login pages to API requests. Check OS-validated reachability (<code>NET_CAPABILITY_VALIDATED</code> on Android; <code>NWPath.status == .satisfied</code> on iOS) and never aggressively retry on HTTP 403/HTML parse failures.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Also set <strong>shorter connect/read timeouts</strong> on mobile than on desktop (e.g. 10s connect, 15s idle read for small JSON calls), make every upload chunk <strong>resumable and idempotent</strong>, and cancel stale in-flight UI searches immediately when the user switches screens or tabs.
            </p>
          ),
        },
      ],
    },
    {
      id: 'rrc-interactive-lab-sec',
      number: '6.1.4',
      title: 'Interactive Cellular RRC Tail-Energy Lab',
      depth: 'sota',
      summary:
        'Experiment with Wi-Fi, LTE, and 5G SA radio profiles, inactivity tail timers, payload sizes, and Doze coalescing.',
      terms: ['Battery Drain Modeling', 'Wakeup Budget', 'Coalescing'],
      slides: [
        {
          id: 'rrc-lab-slide',
          title: 'Lab: Measure the Tail-Energy Tax Yourself',
          subtitle: 'Compare chatty 15s polling vs. 10-minute batched WorkManager sync on 5G SA vs. Wi-Fi',
          tag: 'Interactive Lab',
          visual: <CellularRrcTailEnergyLab />,
          notes: (
            <p>
              Try these three experiments: (1) Compare <strong>Chatty 15s polling</strong> on 5G SA (watch the tail tax stay above 85% and burn hours of battery) against switching the radio to <strong>Wi-Fi 6</strong>. (2) Switch back to 5G SA and pick <strong>Batched WorkManager (10m)</strong> — watch wakeups/hr collapse from 240 to 6 while delivering the exact same total bytes per hour! (3) Toggle <strong>Doze Coalescing ON</strong> to see how the OS artificially enforces batching on misbehaving apps.
            </p>
          ),
        },
      ],
    },
  ],
};
