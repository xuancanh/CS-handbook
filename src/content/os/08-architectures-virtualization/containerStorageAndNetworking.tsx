import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  type MetricBarItem,
  type SequenceActor,
  type SequenceStep,
} from '@/primitives';

function OciLayersAndUnionOpsVisual() {
  const ops = [
    {
      op: '1. Read lower file',
      path: '/usr/lib/libc.so.6',
      action: 'Reads directly from lowerdir; 1 shared page-cache copy in host RAM across all Pods.',
      cost: 'O(1) · 0 copies',
      accent: 'var(--ok)',
    },
    {
      op: '2. Create new file',
      path: '/tmp/session.log',
      action: 'Created directly in this container’s private upperdir; lower layers untouched.',
      cost: 'Normal write',
      accent: 'var(--accent)',
    },
    {
      op: '3. Modify lower file',
      path: '/var/lib/db/data.db',
      action: 'Triggers ovl_copy_up(): copies ENTIRE file from lowerdir → upperdir, then applies edit.',
      cost: 'Whole-file write amp!',
      accent: 'var(--danger)',
    },
    {
      op: '4. Delete lower file',
      path: '/etc/secret',
      action: 'Creates 0/0 char-device whiteout in upperdir to mask lower; frees 0 bytes of host disk.',
      cost: '0 bytes freed!',
      accent: 'var(--warn)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 144"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="OCI image content-addressed SHA-256 read-only layers shared across multiple containers via union mounts for O(1) container start"
      >
        {/* Left: OCI Registry Tarballs */}
        <rect x="10" y="10" width="236" height="124" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="128" y="28" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
          OCI Image (Open Container Initiative)
        </text>
        <rect x="24" y="39" width="208" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
        <text x="128" y="54" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">sha256:9a1f… App Layer (40 MiB)</text>
        <rect x="24" y="69" width="208" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="128" y="84" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">sha256:3c02… Runtime (180 MiB)</text>
        <rect x="24" y="99" width="208" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="128" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">sha256:7e4b… Base OS (70 MiB)</text>

        {/* Arrow */}
        <text x="275" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">Unpack</text>
        <text x="275" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">ONCE →</text>

        {/* Middle: Host Shared Immutable Store */}
        <rect x="306" y="10" width="214" height="124" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="413" y="29" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
          Host Read-Only Store
        </text>
        <text x="413" y="45" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          /var/lib/containerd/...
        </text>
        <rect x="320" y="56" width="186" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="413" y="71" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--text)">1 Disk Copy + 1 Page Cache</text>
        <text x="413" y="84" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Shared read-only across N Pods</text>
        <text x="413" y="112" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
          Why Union Mounts Exist:
        </text>
        <text x="413" y="125" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
          O(1) start — 0 bytes rootfs copied!
        </text>

        {/* Arrows to 2 Containers */}
        <line x1="520" y1="52" x2="564" y2="42" stroke="var(--accent)" strokeWidth="1.8" />
        <line x1="520" y1="92" x2="564" y2="102" stroke="var(--accent)" strokeWidth="1.8" />

        {/* Right: Container A & Container B */}
        <rect x="568" y="10" width="282" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="580" y="29" fontSize="9.4" fontWeight="700" fill="var(--accent)">Container A (merged/)</text>
        <text x="580" y="44" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RO lowerdir (shared) + RW upperdir A (tiny)</text>
        <text x="580" y="57" fontSize="7.8" fill="var(--text-muted)">Starts in ~15 ms without duplicating 290 MiB</text>

        <rect x="568" y="78" width="282" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
        <text x="580" y="97" fontSize="9.4" fontWeight="700" fill="var(--purple)">Container B (merged/)</text>
        <text x="580" y="112" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RO lowerdir (shared) + RW upperdir B (tiny)</text>
        <text x="580" y="125" fontSize="7.8" fill="var(--text-muted)">Isolated writes — cannot mutate Container A</text>
      </svg>

      {/* 4-Operation Worked Lookup Table */}
      <div className="lab-grid-4">
        {ops.map((o) => (
          <div
            key={o.op}
            className="panel-box"
            style={{ borderTop: `3px solid ${o.accent}`, padding: '0.5rem 0.6rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.81rem', color: o.accent }}>{o.op}</div>
            <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>{o.path}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{o.action}</div>
            <div className="mono" style={{ marginTop: 'auto', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', fontSize: '0.71rem', fontWeight: 700, color: o.accent }}>
              {o.cost}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetfilterAndVethPrimerVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 210"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Linux container networking primer showing a veth virtual Ethernet pair connecting Pod netns to host cbr0 bridge FDB and L3 FIB routing, plus the 5 Linux Netfilter hooks PREROUTING, INPUT, FORWARD, OUTPUT, and POSTROUTING"
      >
        <defs>
          <marker id="nfArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Top band: veth + bridge FDB vs host FIB */}
        <rect x="10" y="8" width="840" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="24" y="26" fontSize="10.2" fontWeight="700" fill="var(--text)">
          1. Plumbing a Pod via CNI (Container Network Interface): veth Pair + Bridge (FDB) / Routing (FIB)
        </text>

        <rect x="24" y="36" width="154" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="101" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Pod netns (eth0)</text>
        <text x="101" y="65" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">10.244.1.5 · isolated IP</text>

        <line x1="178" y1="55" x2="246" y2="55" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#nfArr)" />
        <text x="212" y="48" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">veth pair</text>

        <rect x="250" y="36" width="142" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="321" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Host vethA</text>
        <text x="321" y="65" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Root netns peer end</text>

        <line x1="392" y1="55" x2="430" y2="55" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nfArr)" />

        <rect x="434" y="36" width="194" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="531" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Linux Bridge (cbr0 · L2 FDB)</text>
        <text x="531" y="65" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">MAC table + br_netfilter → iptables</text>

        <line x1="628" y1="55" x2="664" y2="55" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nfArr)" />

        <rect x="668" y="36" width="168" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="752" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Host L3 FIB / eth0</text>
        <text x="752" y="65" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">IP routing table → Pod B / Wire</text>

        {/* Bottom band: 5 Netfilter hooks */}
        <rect x="10" y="98" width="840" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="24" y="116" fontSize="10.2" fontWeight="700" fill="var(--accent)">
          2. The 5 Linux Netfilter Hooks (Where iptables / kube-proxy DNAT &amp; nf_conntrack Live)
        </text>

        {/* Hook 1: PREROUTING */}
        <rect x="24" y="128" width="144" height="58" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
        <text x="96" y="145" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">1. PREROUTING</text>
        <text x="96" y="159" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">kube-proxy DNAT!</text>
        <text x="96" y="172" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">ClusterIP → PodIP</text>

        <line x1="168" y1="157" x2="196" y2="157" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#nfArr)" />

        {/* Routing Decision */}
        <rect x="200" y="136" width="96" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="248" y="154" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">L3 Routing</text>
        <text x="248" y="168" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">FIB Lookup</text>

        {/* Forward branch */}
        <line x1="296" y1="148" x2="334" y2="142" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#nfArr)" />
        <rect x="338" y="125" width="142" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="409" y="140" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">2. FORWARD</text>
        <text x="409" y="152" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Pod A → Pod B transit</text>

        {/* Local INPUT -> OUTPUT branch */}
        <line x1="296" y1="166" x2="334" y2="176" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#nfArr)" />
        <rect x="338" y="162" width="128" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="402" y="175" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">3. INPUT</text>
        <text x="402" y="187" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Host-local socket</text>

        <line x1="466" y1="177" x2="496" y2="177" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#nfArr)" />
        <rect x="500" y="162" width="136" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="568" y="175" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">4. OUTPUT</text>
        <text x="568" y="187" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Host-originated pkt</text>

        {/* Merge to POSTROUTING */}
        <line x1="480" y1="141" x2="672" y2="148" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#nfArr)" />
        <line x1="636" y1="177" x2="672" y2="168" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#nfArr)" />

        <rect x="676" y="128" width="160" height="58" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="756" y="145" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">5. POSTROUTING</text>
        <text x="756" y="159" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">SNAT / Masquerade</text>
        <text x="756" y="172" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">Save nf_conntrack state</text>
      </svg>

      <div className="lab-grid-3" style={{ fontSize: '0.76rem' }}>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
          <strong><code>br_netfilter</code>:</strong> Kernel module that pushes L2 bridged frames up into L3 Netfilter hooks so <code>iptables</code> rules can match Pod-to-Pod traffic on <code>cbr0</code>.
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--danger)' }}>
          <strong>DNAT &amp; <code>nf_conntrack</code>:</strong> Destination NAT rewrites virtual Service <code>ClusterIP</code> → real <code>PodIP</code>; <code>nf_conntrack</code> tracks the 5-tuple so replies auto-reverse NAT.
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
          <strong>FDB vs. FIB:</strong> <strong>FDB</strong> (Forwarding Database) is an L2 bridge MAC→port table; <strong>FIB</strong> (Forwarding Information Base) is the L3 IP routing table.
        </div>
      </div>
    </div>
  );
}

function EbpfNetworkingPrimerVisual() {
  const layers = [
    {
      name: '1. XDP (eXpress Data Path)',
      where: 'NIC Driver RX Ring (Pre-sk_buff)',
      detail: 'Runs before the kernel allocates an sk_buff (socket buffer descriptor). Ideal for line-rate 10M+ PPS (Packets/sec) DDoS drop & Direct Server Return (DSR).',
      accent: 'var(--purple)',
    },
    {
      name: '2. tc (Traffic Control) BPF',
      where: 'Netdev Ingress / Egress (host veth lxc*)',
      detail: 'Attached to each Pod’s host-side veth (named lxc* by Cilium). Has full sk_buff metadata and calls bpf_redirect_peer() to jump straight into target Pod eth0.',
      accent: 'var(--teal)',
    },
    {
      name: '3. cgroup Socket Hooks',
      where: 'cgroup/connect4 & cgroup/sendmsg4',
      detail: 'Intercepts connect() / sendmsg() before any packet exists! Rewrites struct bpf_sock_addr from ClusterIP → BackendPodIP via O(1) BPF hash map.',
      accent: 'var(--accent)',
    },
    {
      name: '4. sockops & sk_msg (sockmap)',
      where: 'BPF_PROG_TYPE_SOCK_OPS / SK_MSG',
      detail: 'Registers local TCP socket pairs in BPF_MAP_TYPE_SOCKHASH and splices bytes directly between socket buffers — bypassing TCP/IP & loopback!',
      accent: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 124"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Self-contained eBPF workflow showing C or Rust bytecode checked by the Linux kernel Verifier, JIT-compiled into Ring 0, and sharing O(1) BPF Maps with userspace agents"
      >
        <defs>
          <marker id="ebpfArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <rect x="10" y="10" width="166" height="104" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="93" y="32" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">1. Control Plane</text>
        <text x="93" y="48" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">cilium-agent (Ring 3)</text>
        <text x="93" y="66" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Loads eBPF bytecode</text>
        <text x="93" y="81" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Updates Service / Policy</text>
        <text x="93" y="96" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">entries incrementally</text>

        <line x1="176" y1="45" x2="210" y2="45" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArr)" />

        <rect x="214" y="10" width="184" height="104" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
        <text x="306" y="32" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">2. Kernel Verifier</text>
        <text x="306" y="48" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">bpf() syscall load check</text>
        <text x="306" y="66" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">• Proves bounded execution</text>
        <text x="306" y="81" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">• Bounds-checks all pointers</text>
        <text x="306" y="96" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">• Rejects crashes / leaks</text>

        <line x1="398" y1="45" x2="432" y2="45" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArr)" />

        <rect x="436" y="10" width="186" height="104" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="529" y="32" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">3. JIT Native Code</text>
        <text x="529" y="48" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">Attached at Kernel Hooks</text>
        <text x="529" y="66" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">XDP · tc · cgroup · sockmap</text>
        <text x="529" y="81" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Runs at native Ring 0 speed</text>
        <text x="529" y="96" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">(Deep dive in Chapter 11)</text>

        <line x1="622" y1="62" x2="656" y2="62" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArr)" />

        <rect x="660" y="10" width="190" height="104" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="755" y="32" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">4. BPF Maps (O(1))</text>
        <text x="755" y="48" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hash · Array · SOCKHASH</text>
        <text x="755" y="66" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Shared kernel↔user tables</text>
        <text x="755" y="81" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">O(1) Service/Policy lookup</text>
        <text x="755" y="96" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Zero full-table reloads!</text>
      </svg>

      <div className="lab-grid-4">
        {layers.map((l) => (
          <div
            key={l.name}
            className="panel-box"
            style={{ borderTop: `3px solid ${l.accent}`, padding: '0.5rem 0.6rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.8rem', color: l.accent }}>{l.name}</div>
            <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{l.where}</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>{l.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CrossNodePodNetworkingVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 198"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Cross-node Kubernetes Pod networking comparing VXLAN or Geneve UDP overlay encapsulation with 50-byte MTU overhead versus native BGP or Cloud VPC CNI underlay routing"
      >
        <defs>
          <marker id="cnWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
          </marker>
          <marker id="cnOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        {/* Top: Overlay (VXLAN / Geneve) */}
        <rect x="10" y="8" width="840" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
        <text x="24" y="26" fontSize="10.2" fontWeight="700" fill="var(--warn)">
          Option A: Overlay (VXLAN [Virtual Extensible LAN] UDP/4789 or Geneve UDP/6081) — Works on Any L3 Network
        </text>

        <rect x="20" y="36" width="126" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="83" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Node 1 · Pod A</text>
        <text x="83" y="69" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">10.244.1.5 (MTU 1450)</text>

        <line x1="146" y1="60" x2="174" y2="60" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#cnWarn)" />

        {/* Encapsulated packet anatomy */}
        <rect x="178" y="36" width="504" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.3" />
        <rect x="186" y="44" width="130" height="32" rx="3" fill="var(--warn)" opacity="0.22" stroke="var(--warn)" />
        <text x="251" y="58" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">Outer Eth+IP+UDP</text>
        <text x="251" y="70" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">Node1→Node2 (42 B)</text>

        <rect x="322" y="44" width="106" height="32" rx="3" fill="var(--purple-soft, var(--accent-soft))" stroke="var(--purple)" />
        <text x="375" y="58" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">VXLAN / Geneve</text>
        <text x="375" y="70" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">VNI + SecID (8 B)</text>

        <rect x="434" y="44" width="240" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="554" y="58" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">Inner Pod (10.244.1.5 → 10.244.2.9)</text>
        <text x="554" y="70" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">50 B encap overhead → Pod MTU = 1450!</text>

        <line x1="682" y1="60" x2="710" y2="60" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#cnWarn)" />

        <rect x="714" y="36" width="126" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="777" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Node 2 · Pod B</text>
        <text x="777" y="69" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">Decap → 10.244.2.9</text>

        {/* Bottom: Native Underlay (BGP / Cloud VPC CNI) */}
        <rect x="10" y="106" width="840" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="24" y="124" fontSize="10.2" fontWeight="700" fill="var(--ok)">
          Option B: Native Underlay (BGP [Border Gateway Protocol] or AWS VPC CNI / GKE Alias IPs) — Wire Speed
        </text>

        <rect x="20" y="134" width="126" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="83" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Node 1 · Pod A</text>
        <text x="83" y="166" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">Full MTU 1500/9001</text>

        <line x1="146" y1="156" x2="174" y2="156" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cnOk)" />

        <rect x="178" y="134" width="504" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="430" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
          Direct L3 Fabric / VPC Router (0 Encapsulation Overhead · Native Wire Speed)
        </text>
        <text x="430" y="167" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
          ToR (Top-of-Rack) switches learn Pod CIDRs via BGP, or VPC routes Pod ENI (Elastic NIC) IPs natively
        </text>

        <line x1="682" y1="156" x2="710" y2="156" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cnOk)" />

        <rect x="714" y="134" width="126" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="777" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Node 2 · Pod B</text>
        <text x="777" y="166" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">Direct L3 Delivery</text>
      </svg>

      <div className="panel-box" style={{ padding: '0.42rem 0.7rem', fontSize: '0.73rem', color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem 0.85rem' }}>
        <span><strong>Geneve:</strong> Generic Network Virtualization Encapsulation (extensible TLV overlay).</span>
        <span><strong>VNI:</strong> VXLAN Network Identifier (24-bit virtual segment ID).</span>
        <span><strong>MTU:</strong> Maximum Transmission Unit (max packet bytes before fragmentation/drop).</span>
        <span><strong>SNAT:</strong> Source NAT (rewrites client source IP on NodePort hops); <strong>DSR:</strong> Direct Server Return (skips return SNAT hairpin).</span>
      </div>

      <div className="lab-grid-3" style={{ fontSize: '0.76rem' }}>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--danger)' }}>
          <strong>MTU Blackhole &amp; UDP/DNS Race:</strong> Pod MTU 1500 over VXLAN drops large TLS frames; parallel{' '}
          <code>A</code>/<code>AAAA</code> UDP lookups race in <code>nf_conntrack</code> → 5 s timeouts (fix:{' '}
          <code>single-request-reopen</code> / NodeLocal DNSCache).
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
          <strong><code>nf_conntrack</code> Sizing Math:</strong> Each entry uses ~320 B slab (1M ≈ 320 MiB); always raise{' '}
          <code>nf_conntrack_buckets</code> (~<code>max / 4</code>) alongside <code>nf_conntrack_max</code> to avoid{' '}
          <code>O(N)</code> hash chains.
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
          <strong>Distroless Triage &amp; DSR:</strong> Debug shell-less Pods via{' '}
          <code>crictl inspect</code> PID → <code>nsenter -t &lt;pid&gt; -n -m ss -tin</code>,{' '}
          <code>conntrack -S</code>, and <code>bpftool prog list</code>; use <strong>DSR</strong> to skip double SNAT.
        </div>
      </div>
    </div>
  );
}

function OverlayFsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 860 326"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="OverlayFS architecture showing read-only lowerdir image layers, writable upperdir and workdir, unified merged container rootfs, full-file Copy-Up write amplification of a 500 MiB database file, and 0/0 character device whiteout deletions"
    >
      <defs>
        <marker id="ovlOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ovlDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ovlWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Band: merged/ Container Root View */}
      <rect
        x="20"
        y="10"
        width="820"
        height="70"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <text x="430" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        merged/ — Unified Container Root View (VFS [Virtual File System] Overlay Mount)
      </text>

      {/* Pill 1: Read-through lower file */}
      <rect x="36" y="40" width="246" height="29" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="159" y="58" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="650">
        /usr/lib/libc.so.6 (RO · lower)
      </text>

      {/* Pill 2: Copied-up DB file */}
      <rect x="302" y="40" width="276" height="29" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="440" y="58" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        /var/lib/db/data.db (RW · upper 500 MiB)
      </text>

      {/* Pill 3: Whiteout hidden file */}
      <rect x="598" y="40" width="226" height="29" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="711" y="58" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="650">
        /etc/secret (HIDDEN · ENOENT)
      </text>

      {/* Left Column: lowerdir (Read-Only OCI Image Layers) */}
      <rect
        x="20"
        y="124"
        width="350"
        height="192"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="195" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        lowerdir — Immutable OCI Image Layers (RO)
      </text>

      {/* Layer 2 */}
      <rect x="34" y="154" width="322" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="195" y="173" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Layer 2 (App): /var/lib/db/data.db (500 MiB)
      </text>
      <text x="195" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        /etc/secret · read-only, shared across containers
      </text>

      {/* Layer 1 */}
      <rect x="34" y="216" width="322" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="195" y="234" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--ok)">
        Layer 1 (Runtime): /usr/lib/libc.so.6 · /usr/bin/app
      </text>
      <text x="195" y="249" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        1 physical page-cache copy in RAM shared by all Pods
      </text>

      {/* Layer 0 */}
      <rect x="34" y="266" width="322" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="195" y="289" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Layer 0 (Base OS): /bin/sh · /etc/os-release
      </text>

      {/* Right Column: upperdir + workdir */}
      <rect
        x="484"
        y="124"
        width="356"
        height="192"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text x="662" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        upperdir + workdir — Writable Container Layer (RW)
      </text>

      {/* Copied-up 500 MiB file */}
      <rect x="498" y="154" width="328" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="662" y="173" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        data.db — FULL 500 MiB COPY + 1-byte edit!
      </text>
      <text x="662" y="191" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        ovl_copy_up() copies entire file before 1st write completes
      </text>

      {/* Whiteout + opaque dir */}
      <rect x="498" y="216" width="328" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="662" y="233" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Whiteout: /etc/secret → c 0, 0 char dev
      </text>
      <text x="662" y="249" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Opaque xattr (ext. attr): trusted.overlay.opaque=&quot;y&quot;
      </text>

      {/* workdir */}
      <rect
        x="498"
        y="266"
        width="328"
        height="38"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="4 3"
      />
      <text x="662" y="289" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        workdir/ (same host FS) — atomic rename() staging
      </text>

      {/* Arrow 1: lowerdir -> merged (zero-copy shared read) */}
      <line x1="159" y1="124" x2="159" y2="83" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ovlOk)" />
      <text x="167" y="106" fontSize="9.2" fontWeight="650" fill="var(--ok)">
        Zero-copy read (shared page cache)
      </text>

      {/* Arrow 2: Copy-up arrow across gap (lowerdir Layer 2 -> upperdir) */}
      <line
        x1="358"
        y1="181"
        x2="494"
        y2="181"
        stroke="var(--danger)"
        strokeWidth="2.4"
        strokeDasharray="5 3"
        markerEnd="url(#ovlDanger)"
      />
      <text x="427" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1-byte write
      </text>
      <text x="427" y="197" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ovl_copy_up()
      </text>
      <text x="427" y="211" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        500 MiB write amp!
      </text>

      {/* Arrow 3: upperdir -> merged (shadows lower) */}
      <path
        d="M 555 124 C 545 102, 500 102, 468 83"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        markerEnd="url(#ovlDanger)"
      />
      <text x="530" y="109" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--danger)">
        Shadows lower
      </text>

      {/* Arrow 4: upperdir whiteout -> merged (masks delete) */}
      <line x1="711" y1="124" x2="711" y2="83" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#ovlWarn)" />
      <text x="720" y="106" fontSize="9.2" fontWeight="650" fill="var(--warn)">
        0/0 masks lower
      </text>
    </svg>
  );
}

function OverlayFsProductionVisual() {
  const pillars = [
    {
      title: '1. Whiteouts (0/0 Char Dev) & Opaque Dirs',
      tag: 'Immutable Lower Semantics',
      accent: 'var(--warn)',
      items: [
        <>
          <strong>File deletion:</strong> <code>unlink(&quot;/etc/secret&quot;)</code> cannot touch read-only{' '}
          <code>lowerdir</code>. OverlayFS executes <code>mknod(..., S_IFCHR, makedev(0, 0))</code> in{' '}
          <code>upperdir</code>; VFS translates this <code>0/0</code> character device into <code>ENOENT</code>.
        </>,
        <>
          <strong>Directory replacement:</strong> Deleting and recreating a directory sets extended attribute{' '}
          <code>trusted.overlay.opaque=&quot;y&quot;</code> on <code>upperdir</code>, preventing{' '}
          <code>readdir()</code> from merging lower entries.
        </>,
        <>
          <strong>Space trap:</strong> Running <code>rm</code> on a 2 GiB file baked into an OCI image creates a
          whiteout and frees <strong>0 bytes</strong> of host disk!
        </>,
      ],
    },
    {
      title: '2. dentry & Inode Exhaustion at Scale',
      tag: 'VFS Slab & Host FS Limits',
      accent: 'var(--danger)',
      items: [
        <>
          <strong>VFS object multiplier:</strong> Each open OverlayFS path allocates an overlay{' '}
          <code>dentry</code>/<code>inode</code> <em>plus</em> the backing lower/upper real{' '}
          <code>dentry</code>/<code>inode</code> — inflating kernel slab caches (<code>dentry</code>,{' '}
          <code>ovl_inode</code>) and triggering negative-dentry bloat under container churn.
        </>,
        <>
          <strong>Inode starvation (<code>ENOSPC</code>):</strong> Millions of tiny files across unpacked layers +
          whiteouts exhaust fixed ext4 inode tables (<code>df -i = 100%</code>) even while <code>df -h</code>{' '}
          reports 60% free space!
        </>,
        <>
          <strong>Host FS requirement:</strong> Backing XFS/ext4 must support <code>d_type</code> (XFS{' '}
          <code>ftype=1</code>) so <code>readdir()</code> can detect <code>DT_CHR</code> whiteouts without
          extra <code>stat()</code> calls.
        </>,
      ],
    },
    {
      title: '3. Why Stateful DBs MUST Bypass OverlayFS',
      tag: 'Kubernetes Persistent Volumes (PVs)',
      accent: 'var(--ok)',
      items: [
        <>
          <strong>Direct CSI (Container Storage Interface) Mount:</strong> Mount a CSI-backed{' '}
          <code>PersistentVolumeClaim</code> (PV — Persistent Volume backed by dedicated ext4/XFS or raw NVMe/EBS)
          directly onto <code>/var/lib/postgresql/data</code> inside the container’s <code>mnt</code> namespace —
          completely outside OverlayFS!
        </>,
        <>
          <strong>Zero copy-up &amp; clean <code>fsync()</code>:</strong> Eliminates 500 MiB+ file copy-up
          stalls, double VFS indirection, page-cache duplication, and unpredictable metadata write amplification
          on WAL/B-tree updates.
        </>,
        <>
          <strong>Production hardening:</strong> Set <code>readOnlyRootFilesystem: true</code> on pods; direct
          all mutable scratch to <code>emptyDir</code> and durable database state exclusively to PVs.
        </>,
      ],
    },
  ];

  return (
    <div className="lab-grid-3">
      {pillars.map((p, idx) => (
        <Fragment key={p.title} index={idx} focusMode="highlight">
          <div
            className="panel-box"
            style={{
              borderTop: `3px solid ${p.accent}`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem', color: p.accent }}>{p.title}</div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {p.tag}
              </div>
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: '1.05rem',
                fontSize: '0.77rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                lineHeight: 1.4,
              }}
            >
              {p.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

const LEGACY_NET_ACTORS: SequenceActor[] = [
  { id: 'podA', label: 'Pod A (netns A)', sublabel: 'eth0 · 10.244.1.5' },
  { id: 'vethA', label: 'vethA (Host netns)', sublabel: 'virtual wire pair' },
  { id: 'iptables', label: 'cbr0 + iptables', sublabel: 'bridge · kube-proxy' },
  { id: 'vethB', label: 'Host FIB → vethB', sublabel: 'conntrack + route' },
  { id: 'podB', label: 'Pod B (netns B)', sublabel: 'eth0 · 10.244.1.9' },
];

const LEGACY_NET_STEPS: SequenceStep[] = [
  {
    from: 'podA',
    to: 'podA',
    label: 'connect(ClusterIP) + Pod A TCP/IP',
    cost: 'netns A stack',
    detail:
      'App dials virtual Service ClusterIP 10.96.0.42:80. Pod A traverses its own isolated TCP/IP stack, allocates an sk_buff, resolves default gateway ARP, and transmits out eth0.',
  },
  {
    from: 'podA',
    to: 'vethA',
    label: 'veth pair cross-netns xmit',
    cost: 'softirq / NAPI',
    detail:
      'A veth pair acts like an in-kernel virtual Ethernet cable: packets transmitted into Pod A’s eth0 immediately emerge on host-side vethA inside the root network namespace.',
  },
  {
    from: 'vethA',
    to: 'iptables',
    label: 'Linux Bridge (cbr0) + br_netfilter',
    cost: 'L2 + netfilter',
    detail:
      'Host bridge cbr0 receives the Ethernet frame and invokes br_netfilter, pushing the packet into the host kernel’s PREROUTING netfilter hooks.',
  },
  {
    from: 'iptables',
    to: 'iptables',
    label: 'kube-proxy iptables O(N) chain scan + DNAT',
    cost: 'O(N) rules!',
    kind: 'fault',
    detail:
      'ipt_do_table() linearly evaluates KUBE-SERVICES → KUBE-SVC-* → KUBE-SEP-* rules to pick a backend and DNAT 10.96.0.42 → 10.244.1.9, inserting an nf_conntrack entry. At 5,000+ Services (~25k–40k rules), CPU burns in linear chain walks and iptables-restore updates stall for tens of seconds!',
  },
  {
    from: 'iptables',
    to: 'vethB',
    label: 'Host routing / FORWARD + POSTROUTING',
    cost: 'host IP stack',
    detail:
      'After DNAT, the host kernel runs FIB route/bridge FDB lookup plus FORWARD and POSTROUTING netfilter chains before queueing the sk_buff onto Pod B’s host-side vethB.',
  },
  {
    from: 'vethB',
    to: 'podB',
    label: 'vethB → Pod B netns ingress',
    cost: 'netns B stack',
    detail:
      'The sk_buff crosses a second veth boundary into Pod B’s netns, traverses Pod B’s full IP/TCP receive path, and wakes the listening socket.',
  },
  {
    from: 'podB',
    to: 'podA',
    label: 'Reply packets: reverse conntrack un-DNAT',
    cost: 'conntrack state',
    kind: 'return',
    detail:
      'Every reply packet repeats host vethB → bridge → nf_conntrack lookup to rewrite source IP 10.244.1.9 back to 10.96.0.42 before crossing vethA into Pod A.',
  },
];

function CiliumEbpfDatapathVisual() {
  const hooks = [
    {
      stage: '1. Socket-Level Service LB',
      hook: 'cgroup/connect4 & cgroup/sendmsg4',
      accent: 'var(--accent)',
      summary:
        'Intercepts connect() inside Pod A’s cgroup before a single packet or sk_buff is allocated. Looks up ClusterIP in an O(1) BPF hash map and rewrites bpf_sock_addr directly to BackendPodIP:Port.',
      win: 'Eliminates kube-proxy, O(N) iptables chains, and per-packet DNAT/conntrack completely.',
    },
    {
      stage: '2. Direct Pod-to-Pod Fast Path',
      hook: 'tc BPF + bpf_redirect_peer()',
      accent: 'var(--teal)',
      summary:
        'Attached to host-side veth ingress (lxc*). Performs O(1) BPF endpoint & policy lookup, then calls bpf_redirect_peer(dst_ifindex, 0) to inject the sk_buff straight into Pod B’s netns eth0!',
      win: 'Completely bypasses host Linux bridge (cbr0), host IP routing, host TCP/IP stack, and netfilter.',
    },
    {
      stage: '3. Same-Node Sidecar Bypass',
      hook: 'sockops + sk_msg (BPF_MAP_TYPE_SOCKHASH)',
      accent: 'var(--ok)',
      summary:
        'For Istio/Envoy sidecars, sockops registers both local TCP sockets in a sockmap at handshake. sk_msg intercepts sendmsg() and calls bpf_msg_redirect_hash() to move data directly between socket buffers!',
      win: 'Bypasses TCP segmentation, checksums, IP routing, and lo loopback — cutting sidecar latency ~50–65%.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      {/* Compact Datapath Comparison SVG */}
      <svg
        viewBox="0 0 840 124"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Cilium eBPF fast path showing cgroup/connect4 socket-level service translation, tc bpf_redirect_peer bypassing the host TCP/IP stack and iptables, and sockmap direct socket-to-socket splice for Istio/Envoy sidecars"
      >
        <defs>
          <marker id="ciliumOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="ciliumTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
          </marker>
        </defs>

        {/* Pod A */}
        <rect x="12" y="14" width="196" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="110" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
          Pod A (netns A)
        </text>
        <rect x="24" y="44" width="172" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
        <text x="110" y="61" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
          cgroup/connect4: O(1) LB
        </text>
        <text x="110" y="88" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          ClusterIP → 10.244.1.9
        </text>
        <text x="110" y="101" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
          eth0 (vethA peer)
        </text>

        {/* Middle Top: Bypassed Host Stack */}
        <rect
          x="266"
          y="74"
          width="308"
          height="36"
          rx="6"
          fill="var(--danger-soft)"
          stroke="var(--danger)"
          strokeDasharray="4 3"
        />
        <text x="420" y="96" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="650">
          BYPASSED: cbr0 bridge · host TCP/IP · iptables · conntrack
        </text>

        {/* Direct tc bpf_redirect_peer arc */}
        <path
          d="M 208 58 C 300 12, 540 12, 628 58"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="2.5"
          markerEnd="url(#ciliumTeal)"
        />
        <rect x="302" y="10" width="236" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
        <text x="420" y="26" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
          tc BPF: bpf_redirect_peer()
        </text>

        {/* sockmap fast-lane label */}
        <path
          d="M 208 42 L 628 42"
          fill="none"
          stroke="var(--ok)"
          strokeWidth="1.8"
          strokeDasharray="5 3"
          markerEnd="url(#ciliumOk)"
        />
        <rect x="308" y="42" width="224" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="420" y="57" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
          Same-node sidecar: sockmap (sk_msg)
        </text>

        {/* Pod B / Envoy */}
        <rect x="632" y="14" width="196" height="96" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="730" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
          Pod B / Envoy Sidecar
        </text>
        <rect x="644" y="44" width="172" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="730" y="61" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
          Direct rx_queue / eth0
        </text>
        <text x="730" y="88" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          10.244.1.9 (netns B)
        </text>
        <text x="730" y="101" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
          0 host netfilter hooks!
        </text>
      </svg>

      {/* Three Stage Cards */}
      <div className="lab-grid-3">
        {hooks.map((h, idx) => (
          <Fragment key={h.stage} index={idx} focusMode="highlight">
            <div
              className="panel-box"
              style={{
                borderTop: `3px solid ${h.accent}`,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.84rem', color: h.accent }}>{h.stage}</div>
              <div
                className="mono"
                style={{
                  fontSize: '0.69rem',
                  padding: '0.2rem 0.4rem',
                  borderRadius: 4,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                {h.hook}
              </div>
              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{h.summary}</div>
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.35rem',
                  borderTop: '1px solid var(--border)',
                  fontSize: '0.74rem',
                  color: 'var(--text-muted)',
                }}
              >
                <strong style={{ color: h.accent }}>Win:</strong> {h.win}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

const K8S_DATAPATH_METRICS: MetricBarItem[] = [
  {
    label: 'Cilium sockmap (App ↔ Envoy sidecar)',
    sublabel: 'sockops + sk_msg direct socket splice (bypasses TCP/IP & lo)',
    value: 3,
    displayValue: '~3 µs',
    tone: 'ok',
  },
  {
    label: 'Cilium eBPF (100 Services · O(1))',
    sublabel: 'cgroup/connect4 BPF hash map + tc bpf_redirect_peer()',
    value: 14,
    displayValue: '~14 µs',
    tone: 'teal',
  },
  {
    label: 'Cilium eBPF (10,000 Services · O(1))',
    sublabel: 'Flat O(1) map lookup regardless of Service count',
    value: 14.5,
    displayValue: '~14.5 µs',
    tone: 'accent',
  },
  {
    label: 'kube-proxy IPVS (10,000 Services · O(1))',
    sublabel: 'O(1) hash LB, but still traverses bridge, host stack & netfilter',
    value: 28,
    displayValue: '~28 µs',
    tone: 'purple',
  },
  {
    label: 'kube-proxy iptables (100 Services)',
    sublabel: 'veth + cbr0 bridge + short linear chain + conntrack',
    value: 36,
    displayValue: '~36 µs',
    tone: 'warn',
  },
  {
    label: 'kube-proxy iptables (5,000 Services)',
    sublabel: '~25,000 linear rules scanned per new flow; sync lag climbs',
    value: 240,
    displayValue: '~240 µs',
    tone: 'danger',
  },
  {
    label: 'kube-proxy iptables (10,000 Services)',
    sublabel: '~40,000+ rules; iptables-restore control-plane stalls 10–30s+',
    value: 520,
    displayValue: '~520 µs',
    tone: 'danger',
  },
];

export const containerStorageAndNetworkingTopic: Topic = {
  id: 'container-storage-and-networking',
  number: '9.4',
  title: 'Container Storage (OverlayFS) & Container Networking',
  summary:
    'Kernel storage and network plumbing under every Kubernetes Pod: OverlayFS lowerdir/upperdir/merged mechanics, 500 MiB Copy-Up write amplification, 0/0 whiteouts, dentry/inode exhaustion, veth + Linux bridges + O(N) iptables collapse, and Cilium eBPF (cgroup/connect4, bpf_redirect_peer, sockmap).',
  status: 'ready',
  sections: [
    {
      id: 'overlayfs-internals',
      number: '9.4.1',
      title: 'OverlayFS Internals (lowerdir, upperdir, merged)',
      depth: 'internals',
      summary:
        'How OverlayFS stacks immutable OCI image layers beneath a per-container writable upperdir — and why file-level Copy-Up write amplification, 0/0 char-dev whiteouts, and VFS dentry/inode multiplication require stateful databases to bypass OverlayFS via raw Persistent Volumes.',
      prerequisites: ['Section 6.1 (VFS Inodes & Dentries)', 'Section 6.2 (Page Cache)', 'Section 9.3 (Namespaces)'],
      terms: [
        'OverlayFS',
        'lowerdir',
        'upperdir',
        'workdir',
        'merged',
        'ovl_copy_up',
        'Copy-Up Write Amplification',
        'whiteout (0/0 char dev)',
        'trusted.overlay.opaque',
        'dentry exhaustion',
        'PersistentVolumeClaim',
      ],
      slides: [
        {
          id: 'oci-image-layers-and-union-ops',
          title: 'OCI Image Layers & Why Union Mounts Exist (4-Operation Lookup)',
          subtitle: 'What a container image actually is on disk — content-addressed read-only tarball layers stacked for O(1) startup without duplicating rootfs.',
          tag: 'Storage Foundations',
          takeaway: 'Union mounts let hundreds of containers share immutable OCI image layers in O(1) startup time — but reads, creates, modifies, and deletes behave very differently across lowerdir and upperdir.',
          visual: <OciLayersAndUnionOpsVisual />,
          terms: ['OCI image', 'content-addressed layers', 'union mount', 'OverlayFS', 'eStargz', 'AWS SOCI', 'composefs'],
          notes: (
            <>
              <p>
                An <strong>OCI (Open Container Initiative)</strong> container image is simply a JSON manifest pointing
                to an ordered stack of immutable, content-addressed (<code>sha256</code>) compressed tarball layers
                (Base OS → Runtime → App). If a runtime copied a 1 GiB unpacked root filesystem for every new container,
                spinning up 50 Pods on a node would waste 50 GiB of disk, 50 GiB of page cache, and seconds of I/O!
              </p>
              <p>
                <strong>Union mounts (OverlayFS)</strong> solve this in <strong>O(1) startup time</strong>: the runtime
                unpacks each shared image layer <em>once</em> into read-only directories (<code>lowerdir</code>), gives
                each container a tiny empty writable directory (<code>upperdir</code>), and mounts them as one unified
                VFS tree (<code>merged</code>). Keep the 4 VFS operations above in mind before diving into copy-up and
                whiteout failure modes on the next two slides.
              </p>
              <Callout kind="production" title="Modern SOTA: Lazy Image Pulling (eStargz, AWS SOCI, overlaybd, composefs)">
                Unpacking multi-gigabyte AI/ML or CUDA OCI images (5–20 GiB) before container start causes multi-minute
                cold starts on autoscaling and serverless platforms — even though most containers read only{' '}
                <strong>5–10% of image bytes</strong> during boot! Modern runtimes solve this with{' '}
                <strong>lazy image pulling</strong>: <strong>eStargz</strong>, <strong>AWS SOCI</strong> (Seekable OCI
                indices), and <strong>overlaybd</strong> mount a remote/chunked snapshotter immediately and fetch only
                requested 4 KiB–64 KiB file ranges on demand, while Linux <strong><code>composefs</code></strong>{' '}
                combines OverlayFS with fs-verity cryptographic Merkle verification and shared content-addressed blobs.
              </Callout>
            </>
          ),
        },
        {
          id: 'overlayfs-layers-and-copy-up',
          title: 'OverlayFS Architecture: lowerdir, upperdir, merged & Copy-Up',
          subtitle:
            'How union mounts deduplicate read-only image layers in RAM — and why modifying 1 byte of a 500 MiB DB file triggers 500 MiB of write amplification.',
          tag: 'VFS Union Mount',
          takeaway:
            'OverlayFS shares unmodified lowerdir page-cache frames across every container on a node, but its file-level Copy-Up copies an entire lowerdir file into upperdir on the very first open-for-write.',
          visual: <OverlayFsArchitectureSvg />,
          terms: ['OverlayFS', 'lowerdir', 'upperdir', 'workdir', 'merged', 'ovl_copy_up', 'metacopy=on', 'page cache sharing'],
          notes: (
            <>
              <p>
                Every OCI (Open Container Initiative) container runtime (<code>containerd</code> / <code>CRI-O</code>)
                assembles a container’s root filesystem using Linux <strong>OverlayFS</strong> (the{' '}
                <code>overlay2</code> snapshotter):
              </p>
              <p>
                <code>
                  mount -t overlay overlay -o lowerdir=L2:L1:L0,upperdir=/var/lib/.../diff,workdir=/var/lib/.../work
                  /var/lib/.../merged
                </code>
              </p>
              <ul>
                <li>
                  <strong><code>lowerdir</code> (Immutable OCI Image Layers):</strong> A colon-separated read-only
                  stack searched left-to-right (topmost layer wins). Because every container started from the same
                  image points to the exact same underlying lower inodes, unmodified binaries and shared libraries (
                  <code>libc.so.6</code>, Python/JVM binaries) share a <strong>single copy in the host Linux page
                  cache</strong> — enabling hundreds of containers to pack tightly into RAM.
                </li>
                <li>
                  <strong><code>upperdir</code> &amp; <code>workdir</code> (Writable Delta):</strong> All writes,
                  new files, and deletions land in a per-container directory on the host filesystem.{' '}
                  <code>workdir</code> must reside on the <em>exact same host filesystem</em> as{' '}
                  <code>upperdir</code> so the kernel can stage copied files inside <code>workdir</code> and
                  atomically <code>rename()</code> them into <code>upperdir</code> (preventing torn half-copied
                  files on power loss).
                </li>
                <li>
                  <strong>File-Level Copy-Up Write Amplification:</strong> Unlike block-level CoW storage drivers (ZFS,
                  Btrfs, or <strong><code>dm-thin</code></strong> — Linux Device Mapper thin-provisioning) that copy
                  only a modified 4 KiB block, OverlayFS operates at VFS <strong>whole-file granularity</strong>! The
                  moment a container calls <code>open(&quot;/var/lib/db/data.db&quot;, O_RDWR)</code> to flip{' '}
                  <strong>1 byte</strong> in a <strong>500 MiB</strong> SQLite or PostgreSQL file living in{' '}
                  <code>lowerdir</code>, the kernel invokes <code>ovl_copy_up()</code>, synchronously reading all 500
                  MiB from <code>lowerdir</code> and writing a brand-new 500 MiB copy into <code>upperdir</code> before
                  the 1-byte write even executes! (Linux 4.19+ <strong><code>metacopy=on</code></strong> — a mount
                  option enabling metadata-only copy-up — defers copying file data on <code>chmod</code>/
                  <code>chown</code>, but any data write still copies the entire file.)
                </li>
              </ul>
              <Callout kind="pitfall" title="The 500 MiB Seed-Database Copy-Up Bomb">
                Baking a pre-populated SQLite/PostgreSQL file, ML weights, or large append-only log into a Docker
                image and opening it <code>O_RDWR</code> at startup causes synchronous multi-second startup stalls,
                spikes host NVMe write I/O by orders of magnitude, consumes duplicate host disk space per Pod, and{' '}
                <strong>breaks page-cache sharing</strong> (each container now caches its own private 500 MiB inode
                in RAM!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Overlay Filesystem — The Linux Kernel Documentation',
              authors: 'Miklos Szeredi',
              venue: 'Linux Kernel Docs (Documentation/filesystems/overlayfs.rst)',
              year: 2024,
            },
          ],
        },
        {
          id: 'overlayfs-whiteouts-inodes-pvs',
          title: 'Whiteouts (0/0 Char Dev), dentry/Inode Exhaustion & Stateful PVs',
          subtitle:
            'Deletion mechanics on immutable layers, VFS slab/inode pressure under container churn, and why Kubernetes databases must bypass OverlayFS.',
          tag: 'Production Storage Internals',
          fragments: 2,
          takeaway:
            'Deleting lowerdir files creates 0/0 char-device whiteouts (freeing 0 bytes); combined with 2–3× dentry/inode multiplication and copy-up storms, stateful databases in Kubernetes MUST use raw Persistent Volumes.',
          visual: <OverlayFsProductionVisual />,
          terms: [
            'whiteout (0/0 char dev)',
            'trusted.overlay.opaque',
            'xattr',
            'dentry cache',
            'ovl_inode',
            'ENOSPC inode exhaustion',
            'd_type / ftype=1',
            'CSI',
            'PersistentVolumeClaim',
            'readOnlyRootFilesystem',
          ],
          notes: (
            <>
              <p>
                Beyond Copy-Up write amplification, three subtler OverlayFS kernel mechanics regularly trigger
                production incidents in dense Kubernetes clusters:
              </p>
              <ol>
                <li>
                  <strong>Whiteout Files (<code>0/0</code> Char Dev) &amp; Opaque Directories:</strong> Because{' '}
                  <code>lowerdir</code> layers are immutable and shared by sibling containers,{' '}
                  <code>unlink()</code> cannot remove a lower entry. Instead, OverlayFS executes{' '}
                  <code>mknod(..., S_IFCHR, makedev(0, 0))</code> — creating a special zero-byte{' '}
                  <strong>character device node with major=0, minor=0</strong> in <code>upperdir</code> at the same
                  path. When <code>lookup()</code> or <code>readdir()</code> sees a <code>0/0</code> char dev,
                  OverlayFS hides the lower file and returns <code>ENOENT</code>. Replacing an entire directory sets an{' '}
                  <strong>xattr</strong> (extended filesystem attribute) <code>trusted.overlay.opaque=&quot;y&quot;</code>{' '}
                  on the new <code>upperdir</code> directory so traversal stops there. Crucially, deleting a 2 GiB
                  artifact baked into an image layer <strong>frees zero bytes on disk</strong>!
                </li>
                <li>
                  <strong><code>dentry</code> Slab Bloat &amp; Host Inode Exhaustion:</strong> OverlayFS is a
                  stacking VFS filesystem: accessing a file instantiates both an overlay <code>dentry</code>/
                  <code>ovl_inode</code> <em>and</em> the real backing filesystem’s <code>dentry</code>/
                  <code>inode</code>. On nodes running high-churn build jobs or hundreds of pods unpacking dense
                  trees (e.g., <code>node_modules</code>), two failure modes strike: (a) huge kernel{' '}
                  <code>dentry</code> slab caches (including negative dentries) trigger memory reclaim stalls, and
                  (b) host ext4 fixed inode tables hit <code>100%</code> (<code>df -i</code>) causing mysterious{' '}
                  <code>ENOSPC</code> failures while gigabytes of disk blocks sit unused! (XFS dynamically allocates
                  inodes and avoids fixed-table exhaustion, provided it is formatted with <code>ftype=1</code> so
                  directory entries store the <code>d_type</code> file-type flag — letting <code>readdir()</code> spot{' '}
                  <code>DT_CHR</code> whiteouts without an extra <code>stat()</code> per file.)
                </li>
                <li>
                  <strong>Why Stateful Databases MUST Bypass OverlayFS:</strong> Production PostgreSQL, MySQL,
                  RocksDB, Kafka, and etcd workloads in Kubernetes MUST mount a <strong>CSI</strong> (Container Storage
                  Interface)-backed <strong>Persistent Volume</strong> (e.g., dedicated ext4/XFS block volume or{' '}
                  <code>volumeMode: Block</code> NVMe/EBS) directly at the data directory (
                  <code>/var/lib/postgresql/data</code>). Because the mount point lives directly in the container’s{' '}
                  <code>mnt</code> namespace on top of the block device’s filesystem, every <code>pread()</code>,{' '}
                  <code>pwrite()</code>, and <code>fdatasync()</code> completely bypasses OverlayFS — eliminating
                  copy-up storms, double VFS locking, ephemeral container-exit data loss, and noisy-neighbor rootfs
                  contention.
                </li>
              </ol>
              <Callout kind="production" title="Staff+ Kubernetes Storage Hardening Checklist">
                <ul>
                  <li>
                    Enforce <code>securityContext.readOnlyRootFilesystem: true</code> on stateless &amp; stateful
                    pods so no code accidentally writes into OverlayFS <code>upperdir</code>.
                  </li>
                  <li>
                    Mount CSI <code>PersistentVolumeClaim</code> (or local NVMe PV) for all DB data/WAL paths, and{' '}
                    <code>emptyDir</code> (optionally <code>medium: Memory</code>) for temporary scratch files.
                  </li>
                  <li>
                    Alert on both <code>node_filesystem_files_free</code> (<code>df -i</code> inode exhaustion) and
                    kernel slab growth (<code>/proc/slabinfo</code> <code>dentry</code> &amp;{' '}
                    <code>ovl_inode</code>) on high-density nodes.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'overlayfs-storage-check',
          title: 'Diagnostic Check: ENOSPC at 55% Free Disk & The 0-Byte rm Trap',
          subtitle: 'Diagnose two classic OverlayFS production incidents in dense Kubernetes clusters.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A CI/CD Kubernetes node backed by ext4 runs 120 short-lived build containers per hour using OverlayFS (overlay2). Pods suddenly begin crashing with ENOSPC (No space left on device), even though df -h shows 55% free disk blocks. An on-call engineer execs into a running pod and runs rm -f /opt/dataset.bin on a 2 GiB file baked into the base OCI image — yet host disk usage does not drop by a single byte and the error actually worsens slightly."
              prompt="What caused BOTH the ENOSPC at 55% free space AND the failure of rm -f to reclaim any space?"
              options={[
                {
                  id: 'a',
                  label: 'OverlayFS caps every container upperdir at 45% of host disk, and rm -f requires metacopy=on to reclaim lowerdir blocks.',
                  detail: 'Remounting with metacopy=on frees the 2 GiB file.',
                },
                {
                  id: 'b',
                  label: 'High-churn unpacked layers and small files exhausted ext4’s fixed inode table (df -i = 100%, triggering ENOSPC despite free data blocks); and running rm on a lowerdir image file cannot modify the immutable lower layer — it creates a 0/0 character-device whiteout in upperdir, freeing 0 bytes and consuming one more inode!',
                  detail: 'ext4 inode exhaustion causes ENOSPC with free blocks, and OverlayFS whiteouts mask lower files without freeing disk.',
                },
                {
                  id: 'c',
                  label: 'The 2 GiB file triggered ovl_copy_up() into workdir during rm, doubling disk usage until container exit.',
                  detail: 'OverlayFS always copies up a file before unlinking it.',
                },
                {
                  id: 'd',
                  label: 'The host filesystem was mounted with ftype=1, which reserves 55% of disk space for negative dentry slabs.',
                  detail: 'Reformatting with ftype=0 restores the missing space.',
                },
              ]}
              correctId="b"
              explanation="Two OverlayFS/ext4 invariants collided: (1) ext4 allocates a fixed number of inodes at mkfs time; dense container layers (e.g., node_modules) plus OverlayFS upperdir/whiteout churn can hit 100% inode utilization (df -i = 100%) and return ENOSPC even when 55% of data blocks sit free. (2) Because OCI lowerdir layers are immutable and shared across containers, unlink() on a baked-in 2 GiB file creates a 0/0 character-device whiteout in upperdir — freeing 0 bytes and actually requiring one more free inode!"
            />
          ),
          terms: ['OverlayFS', 'whiteout (0/0 char dev)', 'df -i', 'ENOSPC', 'inode exhaustion', 'ext4', 'XFS ftype=1'],
          notes: (
            <>
              <p>
                Whenever a container host reports <code>ENOSPC</code> while <code>df -h</code> shows abundant free data
                blocks, immediately run <code>df -i</code> to check whether high-churn unpacked layers and small files
                exhausted ext4’s fixed inode table. Remember too that running <code>rm</code> against a file baked into
                a read-only <code>lowerdir</code> layer never touches the shared image blob — instead, OverlayFS writes
                a <code>0/0</code> character-device whiteout in <code>upperdir</code> that frees 0 bytes and consumes one
                additional inode. Prevent both failure modes in production by garbage-collecting unused images, formatting
                container storage hosts with XFS (<code>ftype=1</code> for dynamic inode allocation), and keeping large
                datasets out of OCI image layers via CSI Persistent Volumes or lazy image pulling.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'container-networking-veth-ebpf',
      number: '9.4.2',
      title: 'Container Networking (netns, veth, Bridges, Cross-Node & Cilium eBPF)',
      depth: 'internals',
      summary:
        'From network namespaces, veth pairs, Linux bridges, the 5 Netfilter hooks, and kube-proxy’s O(N) iptables collapse to a self-contained eBPF networking primer, Cilium eBPF (cgroup/connect4, bpf_redirect_peer, sockmap), and cross-node VXLAN vs. BGP/VPC underlay routing.',
      prerequisites: ['Section 9.3.1 (Linux Namespaces)', 'Chapter 7 (Linux Network Stack & sk_buff)'],
      terms: [
        'netns (CLONE_NEWNET)',
        'CNI',
        'veth pair',
        'Linux bridge (cbr0)',
        'FDB',
        'FIB',
        'br_netfilter',
        'Netfilter hooks',
        'DNAT',
        'kube-proxy',
        'iptables O(N)',
        'nf_conntrack',
        'eBPF Verifier',
        'BPF Maps',
        'Cilium eBPF',
        'cgroup/connect4',
        'bpf_redirect_peer',
        'sockmap',
        'VXLAN / Geneve',
        'BGP / VPC CNI',
        'DSR',
      ],
      slides: [
        {
          id: 'netfilter-and-veth-primer',
          title: 'Container Networking Foundations: veth, Bridges & 5 Netfilter Hooks',
          subtitle: 'Before tracing a 7-hop kube-proxy packet, anchor how CNI connects a Pod netns to the host and where iptables DNAT hooks into Linux.',
          tag: 'Networking Primer',
          takeaway: 'Every Pod lives in an isolated netns wired to the host via a veth pair; legacy kube-proxy implements ClusterIP Services by inserting linear DNAT chains into Netfilter PREROUTING/OUTPUT and tracking flows in nf_conntrack.',
          visual: <NetfilterAndVethPrimerVisual />,
          terms: ['CNI', 'veth pair', 'cbr0', 'FDB', 'FIB', 'br_netfilter', 'PREROUTING', 'FORWARD', 'POSTROUTING', 'DNAT', 'nf_conntrack'],
          notes: (
            <>
              <p>
                A <strong>CNI (Container Network Interface)</strong> plugin plumbs every newly created Pod network
                namespace (<code>CLONE_NEWNET</code>) into the host network using a <strong><code>veth</code> pair</strong>{' '}
                (a virtual two-ended Ethernet patch cable): one end moves inside the Pod as <code>eth0</code>, while the
                peer remains in the host’s root network namespace.
              </p>
              <ul>
                <li>
                  <strong>L2 Bridge (<code>FDB</code>) vs. L3 Routing (<code>FIB</code>):</strong> Classic setups plug
                  all host-side <code>veth</code> ends into a software Linux bridge (<code>cbr0</code>), which forwards
                  frames via its L2 <strong>FDB (Forwarding Database)</strong> MAC table, while inter-subnet/off-node
                  traffic consults the host’s L3 <strong>FIB (Forwarding Information Base)</strong> IP routing table.
                </li>
                <li>
                  <strong>The 5 Linux Netfilter Hooks &amp; <code>br_netfilter</code>:</strong> Packets traversing the
                  Linux IP stack hit up to five Netfilter hooks: <code>PREROUTING</code> → (routing decision) →{' '}
                  <code>INPUT</code> (to host) or <code>FORWARD</code> (between interfaces/Pods), <code>OUTPUT</code>{' '}
                  (from host), and <code>POSTROUTING</code>. Loading <strong><code>br_netfilter</code></strong> pushes
                  L2 bridged Pod traffic up into these L3 hooks so <code>iptables</code> rules (evaluated by kernel
                  function <code>ipt_do_table()</code>) can perform <strong>DNAT</strong> (Destination Network Address
                  Translation, rewriting virtual <code>ClusterIP</code> → real <code>PodIP</code>) and record the flow in{' '}
                  <strong><code>nf_conntrack</code></strong> (Linux’s connection-tracking state table) so reply packets
                  automatically reverse the translation.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'legacy-veth-bridge-iptables-trace',
          title: 'Legacy Pod-to-Pod Path: netns, veth, Bridge & O(N) iptables',
          subtitle:
            'Trace every kernel hop of a classic Kubernetes Service packet — and see why iptables kube-proxy collapses past 5,000 Services.',
          tag: 'Interactive Trace',
          takeaway:
            'Classic Kubernetes networking forces every Pod-to-Service packet across two veth boundaries, two TCP/IP stacks, a Linux bridge, conntrack, and an O(N) iptables rule chain.',
          visual: (
            <SequenceDiagram
              title="Legacy Pod-to-Service Packet Walk (veth → cbr0 Bridge → iptables O(N) → veth)"
              actors={LEGACY_NET_ACTORS}
              steps={LEGACY_NET_STEPS}
            />
          ),
          terms: ['netns', 'veth', 'cbr0', 'br_netfilter', 'kube-proxy', 'iptables', 'ipt_do_table', 'nf_conntrack'],
          notes: (
            <>
              <p>
                Each Kubernetes Pod receives an isolated Linux network namespace (<code>CLONE_NEWNET</code>) with
                its own loopback device, routing table, socket table, and virtual NIC (<code>eth0</code>). Because
                the Pod’s <code>netns</code> has no physical NIC, the CNI (Container Network Interface) plugin creates a{' '}
                <strong><code>veth</code> pair</strong> (<code>ip link add vethA type veth peer name eth0</code>): one
                end moves into the Pod’s <code>netns</code> as <code>eth0</code>, while the peer remains in the host’s
                root <code>netns</code> plugged into a software Linux bridge (<code>cbr0</code>) or routed directly.
              </p>
              <p>
                In legacy <code>kube-proxy</code> (<code>iptables</code> mode), Kubernetes virtual Service IPs (
                <code>ClusterIP</code>) do not exist on any interface — they are implemented entirely by Netfilter
                DNAT rules in the host kernel’s <code>nat</code> table. Every new connection triggers a linear walk
                through <code>KUBE-SERVICES</code> → <code>KUBE-SVC-*</code> → <code>KUBE-SEP-*</code> (using
                sequential <code>-m statistic --mode random</code> rules for load balancing) inside{' '}
                <code>ipt_do_table()</code> and allocates a connection-tracking entry in <code>nf_conntrack</code>.
              </p>
              <Callout kind="pitfall" title="Double Collapse at 5,000+ Kubernetes Services">
                <ul>
                  <li>
                    <strong>Data-plane <code>O(N)</code> tax:</strong> 5,000 Services with 4–6 endpoints each
                    generate <strong>25,000–40,000+ sequential <code>iptables</code> rules</strong>. Every new TCP
                    SYN burns CPU linearly inside <code>ipt_do_table()</code>, while bursty microservices can fill{' '}
                    <code>nf_conntrack_max</code> and silently drop SYN packets.
                  </li>
                  <li>
                    <strong>Control-plane <code>O(N)</code> reload storm:</strong> <code>iptables</code> has no
                    incremental rule-update API for atomic multi-rule diffs; adding or deleting <em>one</em> Pod
                    forces <code>kube-proxy</code> to dump and atomically replace the <em>entire</em> ruleset via{' '}
                    <code>iptables-restore</code> — stalling rule syncs for <strong>10–60+ seconds</strong> during
                    large rolling deployments!
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'ebpf-networking-primer',
          title: 'eBPF Networking Primer: Verifier, Maps & Kernel Hook Points',
          subtitle: 'Self-contained bridge to Cilium: how Linux safely runs JIT-compiled eBPF programs and O(1) BPF Maps at 4 network hook layers (deep dive in Ch 11).',
          tag: 'Self-Contained Bridge',
          takeaway: 'eBPF lets a CNI attach verified, JIT-compiled Ring 0 programs backed by O(1) BPF Maps directly at XDP, tc, cgroup socket, and sockmap hooks — bypassing linear iptables rules and full-table reloads.',
          visual: <EbpfNetworkingPrimerVisual />,
          terms: ['eBPF', 'eBPF Verifier', 'BPF Maps', 'XDP', 'tc BPF', 'cgroup/connect4', 'sockops', 'sk_msg', 'BPF_MAP_TYPE_SOCKHASH'],
          notes: (
            <>
              <p>
                You do <em>not</em> need Chapter 11 yet to understand how Cilium replaces <code>kube-proxy</code> — four
                concise Linux primitives explain the entire datapath (Chapter 11 explores eBPF verifier internals,
                observability, and custom kernel programming in full depth):
              </p>
              <ol>
                <li>
                  <strong>Verifier + JIT:</strong> A userspace control plane (<code>cilium-agent</code>) loads eBPF
                  bytecode via the <code>bpf()</code> syscall. Before executing a single instruction, the kernel’s{' '}
                  <strong>eBPF Verifier</strong> statically proves the program terminates, never dereferences
                  out-of-bounds memory, and respects kernel helper contracts — then JIT-compiles it to native CPU code.
                </li>
                <li>
                  <strong>BPF Maps (O(1) Shared State):</strong> Kernel hash tables, arrays, and socket maps readable
                  and writable concurrently by Ring 0 eBPF programs and Ring 3 agents. Updating 1 Kubernetes endpoint
                  mutates 1 map entry in microseconds — zero <code>iptables-restore</code> stalls!
                </li>
                <li>
                  <strong>Packet Hooks — <code>XDP</code> &amp; <code>tc</code> (Traffic Control):</strong>{' '}
                  <strong>XDP</strong> (eXpress Data Path) executes inside the NIC driver before <code>sk_buff</code>{' '}
                  allocation; Linux <strong><code>tc</code></strong> (Traffic Control) attaches to any interface’s
                  ingress/egress queue — including each Pod’s host-side <code>veth</code> (which Cilium names{' '}
                  <code>lxc*</code>) — where <code>bpf_redirect_peer()</code> can jump a packet directly into another
                  Pod’s network namespace.
                </li>
                <li>
                  <strong>Socket Hooks — <code>cgroup/connect4</code> &amp; <code>sockmap</code>:</strong>{' '}
                  <code>cgroup/connect4</code> / <code>cgroup/sendmsg4</code> intercept socket syscalls before packet
                  framing and rewrite <code>struct bpf_sock_addr</code>; <code>BPF_PROG_TYPE_SOCK_OPS</code> +{' '}
                  <code>BPF_PROG_TYPE_SK_MSG</code> use <code>BPF_MAP_TYPE_SOCKHASH</code> to splice bytes directly
                  between two local TCP sockets.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cilium-ebpf-datapath-and-sockmap',
          title: 'Cilium eBPF Datapath: cgroup/connect4, bpf_redirect_peer & sockmap',
          subtitle:
            'Short-circuiting Service load balancing at connect(), skipping the entire host TCP/IP stack, and splicing Istio/Envoy sidecars directly in kernel memory.',
          tag: 'eBPF Kernel Datapath',
          fragments: 2,
          takeaway:
            'Cilium replaces O(N) iptables with O(1) cgroup/connect4 BPF hash maps, bypasses the host TCP/IP stack via tc bpf_redirect_peer(), and eliminates TCP/IP loopback for same-node sidecars via sockmap.',
          visual: <CiliumEbpfDatapathVisual />,
          terms: [
            'Cilium eBPF',
            'cgroup/connect4',
            'bpf_redirect_peer',
            'tc BPF',
            'sockops',
            'sk_msg',
            'sockmap',
            'BPF_MAP_TYPE_SOCKHASH',
            'Istio / Envoy',
          ],
          notes: (
            <>
              <p>
                <strong>Cilium</strong> (in kube-proxy replacement mode) moves Kubernetes networking out of legacy
                Netfilter chains and directly into JIT-compiled eBPF programs attached at three surgical Linux
                kernel hooks:
              </p>
              <ol>
                <li>
                  <strong>Socket-Level Load Balancing (<code>cgroup/connect4</code>, <code>cgroup/sendmsg4</code>,{' '}
                  <code>cgroup/getpeername4</code>):</strong> Rather than waiting for packets to hit host{' '}
                  <code>iptables</code> after TCP/IP framing, Cilium attaches a BPF program to the Pod’s cgroup
                  socket layer. When the application calls <code>connect(10.96.0.42:80)</code>, the eBPF hook does
                  an <strong>O(1) lookup</strong> in <code>cilium_lb4_services_v2</code> (a BPF hash map) and
                  rewrites the destination IP/port directly inside <code>struct bpf_sock_addr</code> before any{' '}
                  <code>sk_buff</code> is created! Every subsequent packet on that socket already carries the real
                  backend Pod IP — <strong>zero per-packet NAT, zero <code>iptables</code>, zero extra conntrack
                  entries</strong>! (<code>getpeername4</code> reverse-maps if the app inspects its peer address.)
                </li>
                <li>
                  <strong>Host-Stack Bypass (<code>tc</code> BPF + <code>bpf_redirect_peer()</code>):</strong>{' '}
                  Introduced in Linux 5.10, <code>bpf_redirect_peer(dst_ifindex, 0)</code> is invoked by Cilium’s{' '}
                  <code>tc</code> (Traffic Control) ingress program attached to Pod A’s host-side <code>veth</code> (
                  <code>lxc*</code>). Instead of handing the packet to a Linux bridge, host IP routing, or host
                  Netfilter, <code>bpf_redirect_peer()</code> switches network namespaces in one step and places the{' '}
                  <code>sk_buff</code> directly into Pod B’s <code>eth0</code> receive queue — skipping the entire
                  host TCP/IP stack! (Older <code>bpf_redirect()</code> still queued onto host-side{' '}
                  <code>vethB</code> tx, paying an extra veth hop.)
                </li>
                <li>
                  <strong>Same-Node Sidecar Bypass (<code>sockops</code> + <code>sk_msg</code> /{' '}
                  <code>sockmap</code>):</strong> Service meshes like <strong>Istio / Envoy</strong> inject a
                  proxy sidecar into every Pod, forcing every request through two extra local TCP/IP loopback
                  traversals (App → <code>lo</code> → Envoy → network). Cilium uses{' '}
                  <code>BPF_PROG_TYPE_SOCK_OPS</code> to detect same-node TCP handshakes and insert both sockets
                  into a <code>BPF_MAP_TYPE_SOCKHASH</code>. On every <code>sendmsg()</code>, a{' '}
                  <code>BPF_PROG_TYPE_SK_MSG</code> program calls <code>bpf_msg_redirect_hash()</code> — copying
                  socket payload directly from App’s send buffer into Envoy’s receive buffer and{' '}
                  <strong>bypassing the TCP/IP and loopback layers completely</strong>!
                </li>
              </ol>
              <Callout kind="invariant" title="Identity-Based Security Instead of IP-Based Firewall Churn">
                Legacy NetworkPolicies reprogrammed thousands of IP-based <code>iptables</code> rules every time
                Pods scaled up or rescheduled. Cilium assigns each workload label set a compact 24-bit{' '}
                <strong>numeric security identity</strong> cached in BPF maps (and carried in VXLAN/Geneve headers
                across nodes), keeping policy enforcement <strong>O(1)</strong> even under massive autoscaling
                churn.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Cilium BPF and XDP Reference Guide — Socket-Level LB & bpf_redirect_peer',
              authors: 'Cilium / Isovalent Engineering',
              venue: 'CNCF Cilium Documentation',
              year: 2024,
            },
            {
              label: 'Linux Kernel bpf_redirect_peer() & BPF_MAP_TYPE_SOCKHASH',
              authors: 'Daniel Borkmann, John Fastabend',
              venue: 'Linux Netdev / Kernel 5.10+',
              year: 2020,
            },
          ],
        },
        {
          id: 'cross-node-pod-networking',
          title: 'Cross-Node Pod Networking: VXLAN Overlay vs. BGP/VPC Underlay',
          subtitle: 'Moving packets across physical servers introduces encapsulation vs. IP scarcity, MTU blackholes, conntrack exhaustion, and DSR.',
          tag: 'Cluster-Wide Fabric',
          takeaway: 'VXLAN/Geneve overlays decouple Pod CIDRs from the physical network at a 50-byte MTU & CPU cost; native BGP or Cloud VPC CNIs run at wire speed with full MTU but consume underlay/VPC IP space.',
          visual: <CrossNodePodNetworkingVisual />,
          terms: ['VXLAN', 'Geneve', 'overlay network', 'BGP', 'VPC CNI', 'MTU blackhole', 'PMTU', 'DSR', 'Direct Server Return'],
          notes: (
            <>
              <p>
                Same-node optimizations (<code>bpf_redirect_peer()</code>, <code>sockmap</code>) only apply when Pod A
                and Pod B share a host. Most microservice RPCs cross the datacenter fabric from Node 1 to Node 2, using
                one of two cluster-wide networking architectures:
              </p>
              <ul>
                <li>
                  <strong>Overlay Networks (VXLAN UDP/4789 or Geneve UDP/6081):</strong> Node 1 encapsulates the entire
                  inner Pod Ethernet/IP packet inside an outer UDP packet addressed from Node 1’s IP to Node 2’s IP
                  (carrying a VNI / Cilium security identity). Because underlay routers only see Node IPs, overlays work
                  on any network and never exhaust cloud VPC subnet IPs. The price: <strong>50 bytes of VXLAN header
                  overhead</strong> reduces effective Pod MTU from 1500 → 1450 (misconfigured MTU causes silent PMTU
                  blackholes on large TLS/gRPC frames!), plus encap/decap CPU cost (partly offloaded via NIC UDP
                  GRO/GSO).
                </li>
                <li>
                  <strong>Native Underlay Routing (BGP or Cloud VPC CNI):</strong> Cilium/Calico peer via{' '}
                  <strong>BGP</strong> with Top-of-Rack routers to advertise each node’s Pod CIDR directly, or cloud
                  plugins (AWS VPC CNI, GKE Alias IPs) assign real VPC subnet IPs directly to Pods. Packets traverse the
                  wire with zero encapsulation and full 1500/9001 MTU — trading off against RFC 1918 VPC IP exhaustion
                  and router BGP table limits.
                </li>
                <li>
                  <strong>Cross-Node External Traffic &amp; DSR (Direct Server Return):</strong> When external traffic
                  hits a NodePort/LoadBalancer on Node 1 but the backend Pod lives on Node 2, default SNAT hairpins
                  replies back through Node 1 (doubling cross-node bandwidth and hiding client source IP).{' '}
                  <strong>DSR (Direct Server Return)</strong> forwards the packet with the client IP preserved so Node
                  2 replies straight back to the client!
                </li>
              </ul>
              <Callout kind="pitfall" title="Kubernetes UDP/DNS Conntrack Race, Table Sizing & Distroless Triage">
                <ul>
                  <li>
                    <strong>The 5-Second UDP/DNS <code>conntrack</code> Race:</strong> <code>glibc</code>/<code>musl</code>{' '}
                    often transmit parallel IPv4 (<code>A</code>) and IPv6 (<code>AAAA</code>) queries from the{' '}
                    <em>same</em> UDP source port. When two threads race through <code>nf_conntrack</code> NAT table
                    insertion simultaneously, one packet loses the entry and drops — triggering deterministic{' '}
                    <strong>5 s DNS timeouts</strong>! Fix via <code>options single-request-reopen</code> in{' '}
                    <code>/etc/resolv.conf</code>, <strong>NodeLocal DNSCache</strong>, or Cilium socket-level LB.
                  </li>
                  <li>
                    <strong><code>nf_conntrack</code> RAM &amp; Bucket Sizing Math:</strong> Each tracked flow costs
                    ~320 bytes of kernel slab (<code>1,048,576</code> entries ≈ <strong>320 MiB</strong>). Raising{' '}
                    <code>net.netfilter.nf_conntrack_max</code> without raising{' '}
                    <code>nf_conntrack_buckets</code> (typically <code>max / 4</code>) creates long hash-bucket chains
                    and soft-lockup CPU spikes; inspect drops live with <code>conntrack -S</code>.
                  </li>
                  <li>
                    <strong>Distroless / Scratch Pod Host Triage:</strong> Production images lack <code>ss</code> or{' '}
                    <code>tcpdump</code>. From the host node, grab the container PID via{' '}
                    <code>crictl inspect &lt;cid&gt;</code> (or <code>crictl inspectp</code>) and enter its{' '}
                    <code>netns</code>/<code>mntns</code> cleanly:{' '}
                    <code>nsenter -t &lt;pid&gt; -n -m -p ss -tin</code> (or <code>tcpdump -ni eth0</code>), paired with{' '}
                    <code>bpftool prog list</code> / <code>bpftool map dump</code> (or <code>cilium monitor</code>) to
                    verify eBPF service maps.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'k8s-networking-scaling-metrics',
          title: 'Scaling Cliff: iptables O(N) vs. IPVS vs. Cilium eBPF',
          subtitle:
            'Per-connection Service lookup and pod-to-pod latency from 100 to 10,000 Kubernetes Services (plus sockmap sidecar bypass).',
          tag: 'Performance Data',
          takeaway:
            'While iptables degrades linearly from ~36 µs (100 Services) to >500 µs (10,000 Services) with 10–30s+ rule-reload stalls, Cilium eBPF remains flat at O(1) (~14 µs) and cuts sidecar hops to ~3 µs via sockmap.',
          visual: (
            <MetricChart
              title="Kubernetes Service & Pod-to-Pod Datapath Overhead (Lower Is Better)"
              items={K8S_DATAPATH_METRICS}
              defaultScale="log"
              allowScaleToggle
              footnote="Representative Linux 5.15+ per-connection / pod-to-pod latency scaling (Cilium/CNCF kube-proxy benchmarks). Beyond data-plane latency, iptables-restore control-plane updates degrade non-linearly (>10–60 s at 10,000 Services)."
            />
          ),
          terms: ['iptables O(N)', 'IPVS', 'nftables', 'Cilium eBPF', 'sockmap', 'DSR', 'kube-proxy replacement'],
          notes: (
            <>
              <p>
                Comparing the four generations of Kubernetes Service dataplanes highlights why modern large-scale
                clusters (GKE Dataplane V2, EKS Cilium, Azure CNI Powered by Cilium) standardized on eBPF:
              </p>
              <ul>
                <li>
                  <strong><code>kube-proxy</code> iptables:</strong> Acceptable below ~1,000 Services; collapses
                  above 5,000 Services due to both <code>O(N)</code> per-SYN chain traversal in{' '}
                  <code>ipt_do_table()</code> and <code>O(N)</code> full-table <code>iptables-restore</code>{' '}
                  control-plane freezes.
                </li>
                <li>
                  <strong><code>kube-proxy</code> IPVS (IP Virtual Server):</strong> Replaced linear rule chains with an{' '}
                  <code>O(1)</code> kernel hash table, dramatically improving 5,000+ Service scaling. However, IPVS
                  still traverses Linux bridges, host IP routing, and Netfilter/conntrack hooks — and Kubernetes
                  deprecated the IPVS backend in favor of <code>nftables</code> and eBPF CNIs.
                </li>
                <li>
                  <strong><code>kube-proxy</code> nftables:</strong> Modernizes Netfilter with native maps/sets
                  (<code>O(1)</code> lookups and incremental updates), eliminating the <code>iptables-restore</code>{' '}
                  cliff while remaining inside the host Netfilter packet path.
                </li>
                <li>
                  <strong>Cilium eBPF (Kube-Proxy Replacement):</strong> Combines <code>O(1)</code> BPF hash maps at{' '}
                  <code>cgroup/connect4</code> (zero per-packet NAT), <code>tc</code>{' '}
                  <code>bpf_redirect_peer()</code> (zero host TCP/IP stack traversal), <code>XDP</code> for
                  line-rate edge NodePort/LoadBalancer <strong>DSR (Direct Server Return)</strong>, and{' '}
                  <code>sockmap</code> for same-node sidecar proxies.
                </li>
              </ul>
              <Callout kind="research" title="When Does XDP Enter the Picture?">
                For north-south external traffic hitting a NodePort or LoadBalancer Service, Cilium attaches eBPF at
                the NIC driver’s <strong>XDP (eXpress Data Path)</strong> hook — processing and forwarding/DSR-ing
                packets <em>before the kernel even allocates an <code>sk_buff</code></em>, sustaining 10M+ PPS per
                core even under SYN-flood DDoS!
              </Callout>
            </>
          ),
        },
        {
          id: 'container-networking-check',
          title: 'Diagnostic Check: 6,000-Service Latency Spike & Envoy Sidecar Tax',
          subtitle:
            'Diagnose a real Kubernetes cluster network degradation and pick the exact kernel eBPF hooks that eliminate both bottlenecks.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A 400-node Kubernetes cluster running kube-proxy (iptables mode) grows past 6,000 Services (~30,000 endpoints) with an Istio/Envoy sidecar in every Pod. Short-lived RPC tail latency spikes sharply, perf top shows >25% host CPU inside ipt_do_table() and nf_conntrack, and App ↔ Envoy local hops burn substantial TCP/IP loopback CPU."
              prompt="Which combination of Cilium eBPF mechanisms directly eliminates BOTH the O(N) iptables/host-stack overhead AND the same-node App-to-Envoy TCP/IP loopback cost?"
              options={[
                {
                  id: 'a',
                  label: 'Move kube-proxy rules from PREROUTING to OUTPUT in iptables and raise the veth MTU to 9000.',
                  detail: 'Larger frames avoid linear iptables rule traversal and eliminate Envoy loopback overhead.',
                },
                {
                  id: 'b',
                  label: 'cgroup/connect4 O(1) socket-level Service LB (replacing iptables kube-proxy), tc BPF bpf_redirect_peer() (bypassing host bridge & TCP/IP stack), and sockops/sk_msg (sockmap) to splice App ↔ Envoy sockets directly in kernel memory.',
                  detail: 'Targets Service translation, inter-Pod host-stack traversal, and same-node sidecar loopback independently at the exact kernel hook.',
                },
                {
                  id: 'c',
                  label: 'Mount every Pod’s /etc/hosts via OverlayFS with metacopy=on and attach a second cbr0 Linux bridge per Pod netns.',
                  detail: 'OverlayFS metacopy speeds up DNS and parallel bridges shard nf_conntrack.',
                },
                {
                  id: 'd',
                  label: 'Disable CLONE_NEWNET on all Pods so every container shares host eth0 and bypasses TCP checksums with SO_REUSEPORT.',
                  detail: 'Removing network namespaces automatically removes Envoy sidecar hops and iptables rules.',
                },
              ]}
              correctId="b"
              explanation="perf top showing ipt_do_table() and nf_conntrack is the classic signature of kube-proxy iptables O(N) linear chain traversal at 5,000+ Services. Replacing kube-proxy with Cilium eBPF fixes all three bottlenecks cleanly: (1) cgroup/connect4 performs O(1) Service ClusterIP → BackendPodIP translation at connect() time before any sk_buff exists (eliminating iptables and per-packet DNAT), (2) tc BPF bpf_redirect_peer() delivers Pod-to-Pod sk_buffs straight into the target Pod’s eth0 netns (bypassing the host bridge, host TCP/IP stack, and Netfilter), and (3) sockops + sk_msg (BPF_MAP_TYPE_SOCKHASH / sockmap) redirects bytes directly between the App and Envoy sidecar socket buffers, bypassing TCP/IP framing and lo loopback completely."
            />
          ),
          terms: ['ipt_do_table', 'cgroup/connect4', 'bpf_redirect_peer', 'sockops', 'sk_msg', 'sockmap'],
          notes: (
            <>
              <p>
                When profiling Kubernetes networking regressions in production, run <code>perf top -g</code> on
                affected nodes: heavy samples in <code>ipt_do_table</code>, <code>nf_conntrack_in</code>, or{' '}
                <code>br_handle_frame</code> immediately implicate legacy bridge + <code>iptables</code> datapaths,
                while heavy <code>tcp_v4_rcv</code> / <code>loopback_xmit</code> samples point to unaccelerated
                sidecar proxy hops. Replacing <code>kube-proxy</code> with Cilium eBPF attacks each bottleneck at its
                exact kernel boundary: <code>cgroup/connect4</code> translates <code>ClusterIP</code> at{' '}
                <code>connect()</code> time in O(1) before packet allocation, and <code>tc bpf_redirect_peer()</code>{' '}
                steers Pod-to-Pod frames straight into the peer <code>eth0</code> without touching the host bridge or
                Netfilter. Finally, <code>sockops</code> + <code>sk_msg</code> (<code>sockmap</code>) splices local
                App-to-Envoy buffers directly in kernel memory so same-node sidecar traffic skips TCP/IP framing and
                loopback altogether.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
