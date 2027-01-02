import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { BatteryDutyCycleBleLab } from './labs/BatteryDutyCycleBleLab';

function WirelessComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of BLE 5.3, Thread/Matter, LoRaWAN, and Ethernet TSN by range, throughput, and topology"
    >
      {[
        { x: 16, name: 'BLE 5.3 (GATT)', band: '2.4 GHz · Star', range: '10 - 100 m', rate: '1 - 2 Mbps', power: 'Very Low (uA avg)', color: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 218, name: 'Thread / Matter', band: '2.4 GHz · IPv6 Mesh', range: '20 - 100 m / hop', rate: '250 kbps', power: 'Low (SED sleeps)', color: 'var(--purple)', bg: 'var(--purple-soft)' },
        { x: 420, name: 'LoRaWAN Class A', band: 'Sub-GHz · Star', range: '2 - 15 km', rate: '0.3 - 5 kbps', power: 'Ultra-Low (sparse)', color: 'var(--teal)', bg: 'var(--teal-soft)' },
        { x: 622, name: 'Ethernet + TSN', band: 'Wired · Switched', range: '100 m / link', rate: '100M - 1G+', power: 'High (mains/PoE)', color: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((w) => (
        <g key={w.name}>
          <rect x={w.x} y="16" width="184" height="196" rx="9" fill={w.bg} stroke={w.color} strokeWidth="1.5" />
          <text x={w.x + 92} y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill={w.color}>
            {w.name}
          </text>
          <text x={w.x + 92} y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            {w.band}
          </text>
          <line x1={w.x + 18} y1="78" x2={w.x + 166} y2="78" stroke="var(--border)" />
          <text x={w.x + 92} y="106" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
            Range: {w.range}
          </text>
          <text x={w.x + 92} y="132" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
            PHY Rate: {w.rate}
          </text>
          <text x={w.x + 92} y="158" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
            {w.power}
          </text>
          <text x={w.x + 92} y="190" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
            {w.name === 'LoRaWAN Class A' ? 'RX1/RX2 after TX only' : w.name === 'BLE 5.3 (GATT)' ? 'Conn. interval + latency' : w.name === 'Thread / Matter' ? '6LoWPAN + Border Router' : 'IEEE 802.1Qbv / gPTP'}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const wirelessProtocolsAndLwipTsnTopic: Topic = {
  id: 'wireless-protocols-and-lwip-tsn',
  number: '7.2',
  title: 'BLE GATT Duty Cycles, Thread/Matter, LoRaWAN & LwIP/TSN',
  summary:
    'Tuning BLE connection parameters, understanding Thread/Matter mesh and LoRaWAN Class A receive windows, building zero-copy Ethernet paths in LwIP, and exploring deterministic Time-Sensitive Networking.',
  status: 'ready',
  sections: [
    {
      id: 'emb-07-sec-02',
      number: '7.2.1',
      title: 'BLE GATT, Thread/Matter & LoRaWAN Duty Cycles',
      depth: 'mechanism',
      summary:
        'How each embedded wireless standard trades link range, air-time energy, and sleep latency.',
      terms: ['BLE GATT', 'Slave Latency', 'Thread', 'Matter', '6LoWPAN', 'LoRaWAN Class A'],
      slides: [
        {
          id: 'emb-07-s07',
          title: 'Picking the Right Embedded Link Layer',
          subtitle: 'Every radio protocol is a distinct trade-off between range, bitrate, and sleep schedule',
          tag: 'Protocol Map',
          visual: <WirelessComparisonSvg />,
          notes: (
            <div>
              <p>
                Match the link to the physics:
              </p>
              <ul>
                <li><strong>BLE 5.3 (GATT):</strong> Best for phones and short-range wearables. GATT organizes data into Services and Characteristics (read, write, notify).</li>
                <li><strong>Thread / Matter (2024–2026 Smart Home SOTA):</strong> Runs IPv6 over IEEE 802.15.4 mesh (6LoWPAN). Sleepy End Devices (SEDs) nap deeply and poll their parent router periodically.</li>
                <li><strong>LoRaWAN Class A:</strong> Chirp-spread-spectrum sub-GHz radio reaches kilometers through walls. Because TX takes 50–500 ms at high power, Class A devices stay silent except for two tiny RX windows immediately after transmitting.</li>
                <li><strong>Ethernet + TSN:</strong> For wired industrial robotics where microsecond-synchronized motion control matters more than battery life.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'emb-07-s08',
          title: 'BLE Power Knobs: Connection Interval vs. Peripheral Latency',
          subtitle: 'Letting a sensor skip empty keep-alive wakes while still notifying instantly on alarms',
          tag: 'Mechanism',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Connection Interval</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    7.5 ms to 4.0 s (steps of 1.25 ms). Sets how often central and peripheral open their radios to
                    sync.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Peripheral Latency</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Number of consecutive empty connection events the sensor may skip sleeping (e.g. skip 9 out of 10!).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Supervision Timeout</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Max silent window before dropping the link (must exceed{' '}
                    <code>(1 + latency) × interval × 2</code>).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Best of Both Worlds">
                  With <strong>interval = 50 ms</strong> and <strong>latency = 19</strong>, a door sensor sleeps for{' '}
                  <strong>1,000 ms</strong> when idle (huge battery win!) yet wakes and transmits a door-open alert in
                  at most <strong>50 ms</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                New engineers often just set the BLE connection interval to 1,000 ms — which saves battery but makes
                button presses feel sluggish. Pairing a <strong>short interval</strong> with{' '}
                <strong>high peripheral latency</strong> gives you fast uplink alerts <em>and</em> multi-year battery
                life.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s09',
          title: 'Interactive Lab: BLE vs. Thread/Matter vs. LoRaWAN Budgets',
          subtitle: 'Compare airtime charge, deep-sleep share, and BOD overhead across real radio profiles',
          tag: 'Interactive Lab',
          visual: <BatteryDutyCycleBleLab />,
          notes: (
            <div>
              <p>Try these three experiments:</p>
              <ol>
                <li>
                  Switch to <strong>LoRaWAN SF9</strong> and drag the interval down to 10 s — notice radio TX airtime
                  swallows 99% of the battery (and violates EU 1% regional duty-cycle law!).
                </li>
                <li>
                  Switch to <strong>BLE 5.3</strong> on a CR2032, then increase deep-sleep current from 2 μA to 20 μA —
                  watch multi-year lifetime collapse instantly.
                </li>
                <li>
                  Toggle <strong>BOD off</strong> to observe the minimal μA savings vs. severe brown-out corruption risk.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'emb-07-sec-03',
      number: '7.2.2',
      title: 'LwIP Zero-Copy Ethernet & Time-Sensitive Networking (TSN)',
      depth: 'internals',
      summary:
        'Passing DMA descriptor buffers directly into TCP/IP without memcpy overhead, and achieving deterministic Ethernet latency via IEEE 802.1Qbv.',
      terms: ['LwIP', 'pbuf', 'Zero-Copy DMA', 'D-Cache Invalidate', 'TSN', 'gPTP', '802.1Qbv'],
      slides: [
        {
          id: 'emb-07-s10',
          title: 'Zero-Copy Ethernet RX with LwIP Custom pbufs',
          subtitle: 'Avoid copying every 1500-byte frame twice on a memory-bandwidth-limited MCU',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="LwIP Zero-Copy RX Descriptor Wrapper (C)"
              filename="eth_zero_copy.c"
              language="c"
              code={`struct rx_pbuf {
    struct pbuf_custom pbuf;
    volatile eth_desc_t *dma_desc;
};

static void eth_rx_pbuf_free(struct pbuf *p) {
    struct rx_pbuf *rp = (struct rx_pbuf *)p;
    SCB_InvalidateDCache_by_Addr(p->payload, p->len);
    rp->dma_desc->status = ETH_DESC_OWN_DMA; // hand buffer back
}

err_t eth_rx_isr_to_lwip(struct netif *netif, struct rx_pbuf *rp, uint16_t len) {
    rp->pbuf.custom_free_function = eth_rx_pbuf_free;
    SCB_InvalidateDCache_by_Addr(rp->dma_desc->buf, len);
    struct pbuf *p = pbuf_alloced_custom(PBUF_RAW, len, PBUF_REF,
                                         &rp->pbuf, rp->dma_desc->buf, len);
    return netif->input(p, netif); // zero memcpy!
}`}
              steps={[
                {
                  title: 'Embed pbuf_custom inside DMA descriptor wrapper',
                  lines: [1, 2, 3, 4],
                  explanation:
                    'LwIP normally allocates a heap buffer and calls memcpy(). Wrapping pbuf_custom around the DMA descriptor pointer lets LwIP parse IP/TCP headers in-place.',
                  tag: 'STRUCT',
                },
                {
                  title: 'Cache coherency before CPU reads payload',
                  lines: [14, 15, 16, 17],
                  explanation:
                    'On Cortex-M7/M33 with D-cache enabled, DMA writes directly to SRAM bypassing CPU cache. You MUST invalidate D-cache lines before reading packet bytes or you will see stale garbage!',
                  tag: 'CACHE',
                },
                {
                  title: 'Recycle descriptor when stack calls pbuf_free()',
                  lines: [6, 7, 8, 9, 10],
                  explanation:
                    'Once the application drains the TCP socket, LwIP invokes our custom_free_function, returning ownership bit ETH_DESC_OWN_DMA to the Ethernet MAC ring.',
                  tag: 'FREE',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Zero-copy RX cuts CPU load on 100 Mbps STM32H7 Ethernet by roughly 30–40%. The #1 production bug on
                Cortex-M7 boards is forgetting cache alignment (32-byte cache lines): invalidating a buffer that shares
                a cache line with a nearby local variable silently discards dirty writes to that variable! Always align
                DMA buffers with <code>__attribute__((aligned(32)))</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s11',
          title: 'Time-Sensitive Networking (TSN) & Air-Time Comparison',
          subtitle: 'Sub-microsecond synchronized Ethernet for factory robotics and automotive zones',
          tag: 'SOTA',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Single-Packet On-Air / Wire Latency (Log Scale)"
                defaultScale="log"
                items={[
                  { label: 'TSN Ethernet (802.1Qbv scheduled)', sublabel: '1 Gbps deterministic gate window', value: 0.015, displayValue: '15 us', tone: 'ok' },
                  { label: 'BLE 5.3 (1M PHY, 20 B payload)', sublabel: 'Active TX burst', value: 1.4, displayValue: '1.4 ms', tone: 'accent' },
                  { label: 'Thread / Matter (802.15.4)', sublabel: 'CSMA-CA + packet + ACK', value: 6.8, displayValue: '6.8 ms', tone: 'purple' },
                  { label: 'LoRaWAN Class A (SF9)', sublabel: 'Long-range chirp spread spectrum', value: 205, displayValue: '205 ms', tone: 'warn' },
                ]}
                footnote="Approximate single-hop frame durations; TSN achieves sub-us clock sync via IEEE 802.1AS (gPTP)."
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="On a Cortex-M7 running LwIP with zero-copy Ethernet DMA and D-Cache enabled, packet payloads occasionally contain stale bytes from the previous frame. What is the root cause?"
                  options={[
                    { id: 'a', label: 'TCP sequence numbers wrapped around after 64 KB' },
                    { id: 'b', label: 'LwIP uses big-endian IP headers on a little-endian ARM chip' },
                    { id: 'c', label: 'Missing D-Cache invalidation (or non-32-byte-aligned RX buffer) before the CPU reads DMA SRAM' },
                    { id: 'd', label: 'Thread 6LoWPAN compression corrupted the MAC header' },
                  ]}
                  correctId="c"
                  explanation="DMA hardware bypasses the CPU data cache when writing incoming Ethernet frames into SRAM. Without SCB_InvalidateDCache_by_Addr() on a 32-byte-aligned buffer, the CPU reads stale cached lines."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>TSN (Time-Sensitive Networking)</strong> extends standard IEEE 802.3 Ethernet with three core
                pieces used heavily in 2024–2026 zonal automotive ECUs and robotics: <strong>802.1AS (gPTP)</strong> for
                sub-microsecond time sync, <strong>802.1Qbv</strong> (Time-Aware Shaper) to open guaranteed transmission
                gates for safety frames, and <strong>802.1CB</strong> for seamless dual-path frame replication.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
