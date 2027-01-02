import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function KademliaXorSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Kademlia XOR binary tree showing node 0110 partitioning the ID space into k-buckets by shared bit prefix"
    >
      <rect x="20" y="16" width="740" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="390" y="39" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Self Node ID = <tspan fontWeight="700" fill="var(--accent)">0110</tspan>   ·   Distance metric: d(x, y) = x ⊕ y   (symmetric, triangle inequality)
      </text>

      {/* Bucket 3 */}
      <rect x="20" y="72" width="174" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="107" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Bucket 3 (d ∈ [8, 15])</text>
      <text x="107" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Prefix: 1xxx</text>
      <text x="107" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Covers 50% of ID space</text>
      <text x="107" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">e.g. 1011 → 0110⊕1011=1101 (13)</text>
      <text x="107" y="178" textAnchor="middle" fontSize="9.5" fill="var(--danger)" fontWeight="600">Stores up to k=16 peers</text>

      {/* Bucket 2 */}
      <rect x="208" y="72" width="174" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="295" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">Bucket 2 (d ∈ [4, 7])</text>
      <text x="295" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Prefix: 00xx</text>
      <text x="295" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Covers 25% of ID space</text>
      <text x="295" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">e.g. 0011 → 0110⊕0011=0101 (5)</text>
      <text x="295" y="178" textAnchor="middle" fontSize="9.5" fill="var(--warn)" fontWeight="600">Stores up to k=16 peers</text>

      {/* Bucket 1 */}
      <rect x="396" y="72" width="174" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="483" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Bucket 1 (d ∈ [2, 3])</text>
      <text x="483" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Prefix: 010x</text>
      <text x="483" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Covers 12.5% of ID space</text>
      <text x="483" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">e.g. 0101 → 0110⊕0101=0011 (3)</text>
      <text x="483" y="178" textAnchor="middle" fontSize="9.5" fill="var(--purple)" fontWeight="600">Stores up to k=16 peers</text>

      {/* Bucket 0 */}
      <rect x="584" y="72" width="176" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="672" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Bucket 0 (d = 1)</text>
      <text x="672" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Prefix: 0111</text>
      <text x="672" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Immediate neighbor!</text>
      <text x="672" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0110⊕0111 = 0001 (1)</text>
      <text x="672" y="178" textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="600">Every hop halves distance!</text>
    </svg>
  );
}

export const p2pDiscoveryAndGossipTopic: Topic = {
  id: 'p2p-discovery-and-gossip',
  number: '3.1',
  title: 'P2P Overlays, Kademlia / discv5, GossipSub & Eclipse Defenses',
  summary:
    'How permissionless nodes find honest peers without a central directory, route lookups in O(log N) hops using XOR distance, broadcast blocks efficiently with libp2p GossipSub v1.1/v1.2, and defeat Sybil/Eclipse attacks.',
  status: 'ready',
  sections: [
    {
      id: 'p2p-eclipse-primer',
      number: '3.1.1',
      title: 'Permissionless P2P Overlays, Eclipse Attacks & Why Flooding Fails',
      depth: 'concept',
      summary:
        'Why there is no DNS registry for honest blockchain nodes, what an Eclipse attack breaks, and why naive broadcast storms saturate global bandwidth.',
      terms: ['P2P Overlay', 'Sybil Attack', 'Eclipse Attack', 'Degree Bound (D)', 'Broadcast Storm'],
      slides: [
        {
          id: 'p2p-primer',
          title: 'The Networking Problem: Finding Honest Peers Without a Boss',
          subtitle: 'Even perfect consensus cryptography fails if an attacker controls 100% of your TCP sockets',
          tag: 'Problem + Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Sybil vs. Eclipse Attack</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                      <strong>Sybil Attack:</strong> One adversary spins up 10,000 cheap fake node IDs/IPs to dominate the network. <strong>Eclipse Attack:</strong> The adversary surrounds <em>one specific victim</em> (e.g., an exchange or miner) so <strong>every</strong> inbound and outbound peer of that victim is attacker-controlled — feeding it a fake fork or censoring its blocks!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Why Naive Flooding Fails</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                      If every node forwards every full 1.5 MB block to all 50 neighbors unconditionally, a node wastes <strong>~49× duplicate bandwidth</strong> downloading the exact same block simultaneously from every peer — stalling slot deadlines on home connections.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="Two-Layer Blockchain Network Stack">
                  <strong>1. Discovery Layer (UDP):</strong> Kademlia / <code>discv5</code> / Bitcoin DNS seeds find diverse candidate IPs across the globe. <strong>2. Dissemination Layer (TCP/QUIC):</strong> <code>libp2p</code> GossipSub (Ethereum, Filecoin) or header-first INV/Compact Blocks (Bitcoin) broadcasts transactions and blocks in <strong>O(log N) latency</strong> with bounded duplicate factor.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of consensus security as sitting on top of network assumptions: Proof-of-Work and Proof-of-Stake assume honest nodes actually receive each other&apos;s blocks quickly (the <code>Δ</code> network delay bound). If a single attacker can eclipse a mining pool or a validator, they can double-spend an exchange or run selfish mining (Chapter 4) with far less than 50% hash/stake power.
            </p>
          ),
        },
        {
          id: 'p2p-propagation-math',
          title: 'Epidemic Gossip Speed: Reaching 10,000 Nodes in Milliseconds',
          subtitle: 'Random sparse meshes achieve logarithmic hop counts',
          tag: 'Intuition + Bound',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">How Fast Does a Message Cross a Random Mesh?</div>
              <MathFormula tex="H_{\text{diameter}} \approx \frac{\ln N}{\ln D}" display />
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.85rem', lineHeight: 1.6 }}>
                Here <MathFormula tex="N" /> = total nodes and <MathFormula tex="D" /> = mesh forwarding degree (each node eagerly pushes to <MathFormula tex="D" /> peers). For <strong>Ethereum&apos;s ~10,000 nodes</strong> with GossipSub degree <strong>D = 8</strong>:
              </p>
              <MathFormula tex="H \approx \frac{\ln(10{,}000)}{\ln(8)} = \frac{9.21}{2.08} \approx 4.4 \text{ hops!}" display />
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                At ~120 ms per intercontinental hop (RTT/2 + validation), a block reaches virtually the entire planet in <strong>~0.5–1.5 seconds</strong> — while sending at most ~8 copies per node instead of 10,000!
              </p>
            </div>
          ),
          notes: (
            <p>
              That logarithmic magic explains why you never need a fully connected graph (which takes <code>O(N²)</code> sockets). Even a tiny degree like <code>D = 6..8</code> produces a tiny graph diameter of ~4–5 hops across ten thousand nodes.
            </p>
          ),
        },
        {
          id: 'p2p-eclipse-defenses',
          title: 'Production Eclipse Defenses (Bitcoin Core & Ethereum)',
          subtitle: 'Hardening peer tables against botnet flooding and IP takeover',
          tag: 'Production',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>1. Bucketed IP Diversity (ASN / /16 Subnet)</div>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>Bitcoin Core&apos;s <code>addrman</code> splits peers into <code>new</code> (unverified) and <code>tried</code> (verified) tables bucketed by <code>/16</code> IPv4 prefix and AS number — so one cloud data center cannot fill your routing table.</p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>2. Outbound vs. Inbound Asymmetry</div>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>Anyone can dial your inbound ports (cheap for attackers). Your node reserves <strong>8–10 outbound slots</strong> (plus 2 block-relay-only slots in Bitcoin!) that <em>it</em> randomly initiated — hard for an adversary to crowd out.</p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Eviction Protection &amp; Anchor Peers</div>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>Persist 2 trusted anchor connections across restarts (stops restart-based eclipse). Evict inbound peers from the most-represented subnet or slowest block delivery group first.</p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>4. Multi-Network Bridges (Tor / I2P / IPv6)</div>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>Separating outbound quotas across IPv4, IPv6, Tor, and CJDNS/I2P forces an attacker to compromise multiple independent routing infrastructures simultaneously.</p>
              </div>
            </div>
          ),
          notes: (
            <p>
              All four defenses come directly from Heilman et al.&apos;s classic 2015 Bitcoin Eclipse paper and subsequent Ethereum <code>discv5</code> hardening. Remember: <strong>inbound peers are untrusted by default</strong>; your safety depends on preserving at least <em>one</em> honest outbound connection!
            </p>
          ),
        },
        {
          id: 'p2p-check',
          title: 'Checkpoint: Why Outbound & ASN Diversity Matter',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You run a Bitcoin full node with 100 peer connections. Suppose an attacker controls 5,000 AWS EC2 VMs in a single /16 subnet. Which defense MOST directly stops them from eclipsing your node?"
              options={[
                { id: 'a', label: 'Increasing the maximum inbound connections from 100 to 500.' },
                { id: 'b', label: 'Accepting transactions only with zero fee.' },
                { id: 'c', label: 'Disabling SHA-256 verification on headers from new peers.' },
                { id: 'd', label: 'Limiting peers per /16 subnet / ASN, keeping dedicated outbound block-relay-only connections, and bucketing addrman by source prefix.' },
              ]}
              correctId="d"
              explanation="Increasing inbound slots just lets the attacker fill more slots cheaply. Bounding peers per /16 subnet/ASN inside addrman and reserving outbound block-relay-only connections guarantees the attacker’s single subnet cannot displace all honest peers."
            />
          ),
          notes: (
            <p>
              Notice Bitcoin&apos;s clever <em>block-relay-only</em> outbound peers: they don&apos;t relay transactions or gossip addresses, making them virtually invisible to topology-sniffing attackers trying to fingerprint who you are connected to.
            </p>
          ),
        },
      ],
    },
    {
      id: 'kademlia-discv5',
      number: '3.1.2',
      title: 'Kademlia DHT & Ethereum discv5: XOR Distance & Routing Buckets',
      depth: 'mechanism',
      summary:
        'How nodes organize themselves into a structured distributed hash table using bitwise XOR distance, route FINDNODE queries in O(log N) steps, and how discv5 adds ENR records, topic discovery, and UDP amplification defenses.',
      terms: ['Kademlia DHT', 'XOR Metric', 'k-bucket', 'discv5', 'ENR (Ethereum Node Record)'],
      slides: [
        {
          id: 'kad-diagram',
          title: 'Kademlia XOR Distance & k-Buckets',
          subtitle: 'Every node keeps dense routing knowledge nearby and exponentially sparser pointers far away',
          tag: 'Visual + Primer',
          visual: <KademliaXorSvg />,
          notes: (
            <p>
              In <strong>Kademlia</strong>, every peer gets a 256-bit ID (e.g., <code>keccak256(pubkey)</code>). Distance between ID <code>x</code> and <code>y</code> is NOT geographic — it is bitwise <strong>XOR</strong> (<MathFormula tex="x \oplus y" />). Why XOR? It is symmetric (<MathFormula tex="d(x,y)=d(y,x)" />), non-zero for distinct nodes, and satisfies the triangle inequality! Each node stores a table of <strong>k-buckets</strong> indexed by the highest differing bit. That gives you exponential resolution: half the table covers distant nodes, while the closest buckets pinpoint immediate neighbors.
            </p>
          ),
        },
        {
          id: 'kad-worked-example',
          title: 'Worked Example: 4-Bit Kademlia Lookup from 0110 to 1101',
          subtitle: 'Watch each RPC hop strictly shrink the XOR distance',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Tracing FINDNODE(target = 1101) starting at 0110</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Step</th>
                    <th style={{ padding: '0.45rem' }}>Queried Peer</th>
                    <th style={{ padding: '0.45rem' }}>XOR to Target 1101</th>
                    <th style={{ padding: '0.45rem' }}>Integer Distance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Start</td>
                    <td style={{ padding: '0.45rem' }} className="mono">0110 (self)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">0110 ⊕ 1101 = 1011</td>
                    <td style={{ padding: '0.45rem' }} className="mono">11 (Bucket 3)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Hop 1</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1011 (from B3)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1011 ⊕ 1101 = 0110</td>
                    <td style={{ padding: '0.45rem' }} className="mono">6 (halved!)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Hop 2</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1111 (from 1011&apos;s B2)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1111 ⊕ 1101 = 0010</td>
                    <td style={{ padding: '0.45rem' }} className="mono">2 (halved!)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.45rem', fontWeight: 700, color: 'var(--ok)' }}>Found!</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1101</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1101 ⊕ 1101 = 0000</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)', fontWeight: 700 }} className="mono">0 ✓</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Because every hop clears at least 1 leading bit of XOR distance, locating any node among <strong>2²⁵⁶</strong> theoretical slots takes only <strong>O(log₂ N)</strong> hops (~14 steps for 16,000 nodes).
              </p>
            </div>
          ),
          notes: (
            <p>
              Do that XOR arithmetic by hand once — it cements Kademlia forever. Because matching the highest differing bit is guaranteed when you query the peer in bucket <code>i</code>, every single round cuts the remaining search space in half.
            </p>
          ),
        },
        {
          id: 'discv5-hardening',
          title: 'Ethereum discv5: ENR, Topic Discovery & UDP Amplification Defense',
          subtitle: 'Securing peer discovery over connectionless UDP packets',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">ENR (EIP-778) Self-Signed Records</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    An <strong>Ethereum Node Record</strong> packs IP, UDP/TCP ports, secp256k1 pubkey, monotonic <code>seq</code> number, fork digest (<code>eth2</code>), and <code>attnets</code> subnet bitfield — signed by the node so relays cannot tamper with metadata.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Encrypted Handshake (WHOAREYOU)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    All <code>discv5</code> messages are encrypted (AES-GCM) after a <code>WHOAREYOU</code> challenge-response proving the peer actually receives UDP traffic at its claimed IP — killing IP-spoofed <strong>UDP amplification DDoS</strong> attacks!
                  </p>
                </div>
              </div>
              <Callout kind="production" title="Least-Recently-Seen Eviction Fights Eclipse Churn">
                Kademlia deliberately prefers <strong>old, long-lived peers</strong> inside each k-bucket: when a bucket is full, it pings the oldest node and <em>keeps it</em> if it responds. Because node uptime follows a heavy-tailed distribution, churn-flooding attackers struggle to kick out stable honest peers.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Without the <code>WHOAREYOU</code> round-trip check, a spoofed 60-byte UDP packet could trick a node into blasting huge ENR lists at a victim IP (reflection/amplification attack). And because ENRs carry the <code>eth2</code> fork ID and attestation subnet bitfield, Consensus Layer clients immediately discover peers subscribed to the exact committees they need.
            </p>
          ),
        },
        {
          id: 'kad-check',
          title: 'Checkpoint: Kademlia Bucket Eviction Policy',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A node’s Kademlia k-bucket is full (16 peers). A brand-new peer arrives that belongs to that bucket. What does Kademlia do to stay resilient against churn/Sybil floods?"
              options={[
                { id: 'a', label: 'Immediately evict the oldest peer and insert the newcomer.' },
                { id: 'b', label: 'Ping the least-recently-seen (oldest) peer; if it responds, keep it at the tail and discard the newcomer.' },
                { id: 'c', label: 'Double the bucket size permanently.' },
                { id: 'd', label: 'Drop all 16 peers and restart discovery from scratch.' },
              ]}
              correctId="b"
              explanation="Long-lived peers are statistically far more likely to stay online and honest. Preferring live veterans prevents an attacker from spamming fresh node IDs to wipe out and eclipse your routing table."
            />
          ),
          notes: (
            <p>
              That simple &quot;favor veterans over newcomers&quot; rule is one of the cleverest DoS resistance properties in distributed systems history.
            </p>
          ),
        },
      ],
    },
    {
      id: 'libp2p-gossipsub',
      number: '3.1.3',
      title: 'libp2p GossipSub v1.1/v1.2: Mesh, IHAVE/IWANT & Peer Scoring',
      depth: 'internals',
      summary:
        'How Ethereum Consensus Layer broadcasts blocks and 1M+ attestations per epoch using GossipSub’s dual-layer eager mesh + lazy metadata gossip, IDONTWANT duplicate suppression (v1.2), and dynamic peer scoring.',
      terms: ['GossipSub', 'GRAFT / PRUNE', 'IHAVE / IWANT', 'IDONTWANT (v1.2)', 'Peer Scoring'],
      slides: [
        {
          id: 'gossipsub-seq',
          title: 'GossipSub Control Flow: Eager Push + Lazy Repair + IDONTWANT',
          subtitle: 'Combining low latency with low duplicate bandwidth across topics',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="libp2p GossipSub v1.2 Block Broadcast Across 3 Peers"
              actors={[
                { id: 'a', label: 'Node A (Proposer)', sublabel: 'In mesh' },
                { id: 'b', label: 'Node B', sublabel: 'Mesh peer' },
                { id: 'c', label: 'Node C', sublabel: 'Non-mesh (gossip)' },
              ]}
              steps={[
                {
                  from: 'a',
                  to: 'b',
                  label: 'PUBLISH block_910 (full)',
                  detail: 'Eagerly pushes full payload only to D ≈ 8 mesh peers (not all 50+ connections).',
                  cost: '~120 KB',
                },
                {
                  from: 'b',
                  to: 'a',
                  label: 'IDONTWANT msg_id (v1.2)',
                  detail: 'Immediately after receiving & pre-validating header, B tells other mesh peers NOT to push the same big block again!',
                  cost: '~32 B',
                  kind: 'return',
                },
                {
                  from: 'a',
                  to: 'c',
                  label: 'IHAVE [msg_id] (heartbeat)',
                  detail: 'Lazy gossip metadata sent to D_lazy peers outside the eager mesh to detect missed messages or partitions.',
                  cost: '~64 B',
                },
                {
                  from: 'c',
                  to: 'a',
                  label: 'IWANT [msg_id]',
                  detail: 'If C hasn’t seen block_910 yet, C explicitly pulls it — self-healing any mesh gap.',
                  kind: 'return',
                },
                {
                  from: 'c',
                  to: 'a',
                  label: 'GRAFT(topic)',
                  detail: 'If C’s mesh drops below D_low (6), C promotes A into its eager mesh. If > D_high (12), sends PRUNE + PX.',
                  cost: 'control',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Watch how clean GossipSub is. Every topic (e.g., <code>beacon_block</code>, <code>beacon_attestation_14</code>) keeps a small eager <strong>mesh</strong> bounded between <code>D_low = 6</code> and <code>D_high = 12</code> (target <code>D = 8</code>). Full messages flow fast inside the mesh. Meanwhile, periodic <code>IHAVE</code> heartbeats go to non-mesh peers so partitions heal cleanly via <code>IWANT</code>. <strong>GossipSub v1.2 (2024)</strong> added <code>IDONTWANT</code>: as soon as you receive a large block/blob from Peer 1, you shoot a tiny 32-byte <code>IDONTWANT</code> to Peers 2..8 before they waste upload bandwidth sending duplicates!
            </p>
          ),
        },
        {
          id: 'gossipsub-scoring',
          title: 'Peer Scoring (GossipSub v1.1): Defeating Sybil & Eclipse Censorship',
          subtitle: 'Every peer accumulates a live score combining behavior, delivery speed, and IP co-location',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">GossipSub Composite Peer Score</div>
                <MathFormula
                  tex="\text{Score}(p) = \sum_{\text{topic}} \bigl(w_1 P_1 + w_2 P_2 + w_3 P_3 + w_3' P_{3b} + w_4 P_4\bigr) + w_5 P_5 + w_6 P_6 + w_7 P_7"
                  display
                />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 1rem', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  <div><strong>P₁ (Time in mesh):</strong> Rewards stable long-lived peers.</div>
                  <div><strong>P₂ (First message deliveries):</strong> Rewards peers that forward valid data fastest.</div>
                  <div><strong>P₃ / P₃b (Mesh delivery / failures):</strong> Penalizes peers that stay silent or fail <code>IWANT</code> promises.</div>
                  <div><strong>P₄ (Invalid messages):</strong> <em>Massive negative penalty</em> for spamming bad signatures/blocks.</div>
                  <div><strong>P₆ (IP co-location penalty):</strong> Penalizes multiple peer IDs sharing the same IP address (Sybil!).</div>
                  <div><strong>Gating thresholds:</strong> Below <code>graylist</code> score, ignore gossip; below <code>publish</code> score, drop from mesh &amp; ban.</div>
                </div>
              </div>
              <Callout kind="production" title="Opportunistic Grafting &amp; Signed Peer Exchange (PX)">
                If an attacker manages to fill a node&apos;s mesh with lazy/silent Sybil peers that don&apos;t send valid blocks, the median mesh score drops below a threshold. <strong>Opportunistic grafting</strong> automatically pulls in fresh, higher-scoring non-mesh peers to break the eclipse without operator intervention.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how GossipSub v1.1 turns peer quality into a continuous game-theoretic filter: Sybils sharing IPs hit <code>P₆</code>, lazy censoring Sybils hit <code>P₃</code> and miss <code>P₂</code>, and spammy Sybils instantly get banished via <code>P₄</code>.
            </p>
          ),
        },
        {
          id: 'gossipsub-check',
          title: 'Checkpoint: GossipSub v1.2 Optimization',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which control message introduced in GossipSub v1.2 specifically slashes redundant upload bandwidth for large blocks and EIP-4844 blobs across mesh peers?"
              options={[
                { id: 'a', label: 'IDONTWANT — sent immediately upon receiving a message so other mesh peers cancel transmitting duplicate copies.' },
                { id: 'b', label: 'WHOAREYOU — forcing every node to re-encrypt its TCP stream on every slot.' },
                { id: 'c', label: 'PRUNE — permanently deleting the topic across the entire network.' },
                { id: 'd', label: 'FINDNODE — requesting a fresh Kademlia routing table every 12 seconds.' },
              ]}
              correctId="a"
              explanation="With D = 8 eager mesh peers, naive pushing often sends the exact same 100+ KB block or blob from multiple peers simultaneously. IDONTWANT sends a tiny ~32-byte message ID immediately upon receipt so other mesh peers skip sending redundant payloads."
            />
          ),
          notes: (
            <p>
              In Ethereum mainnet benchmarks, <code>IDONTWANT</code> dramatically cut outbound validator bandwidth spikes right at the start of every 12-second slot.
            </p>
          ),
        },
      ],
    },
  ],
};
