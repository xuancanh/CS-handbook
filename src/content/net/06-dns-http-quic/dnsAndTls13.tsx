import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function DnsNamespaceTreeSvg() {
  return (
    <svg
      viewBox="0 0 860 156"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Inverted DNS namespace hierarchy showing Root, TLDs, delegated zone boundaries, and FQDNs"
    >
      {/* Root */}
      <rect x="358" y="8" width="144" height="30" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="430" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Root Zone ( . )
      </text>

      {/* Branches Root -> TLDs */}
      <path d="M 430 38 L 170 58 M 430 38 L 430 58 M 430 38 L 690 58" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />

      {/* TLDs */}
      <rect x="108" y="58" width="124" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="170" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        .org (TLD)
      </text>

      <rect x="364" y="58" width="132" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="430" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        .com (TLD)
      </text>

      <rect x="628" y="58" width="124" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="690" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        .io (TLD)
      </text>

      {/* Branch .com -> example.com zone */}
      <path d="M 430 86 L 310 104 M 430 86 L 635 104" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />

      {/* Delegated Zone Box: example.com. */}
      <rect x="92" y="100" width="436" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="106" y="117" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Delegated Zone: example.com. (1 zone file on ns1.example.com)
      </text>
      <rect x="106" y="123" width="132" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="172" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        example.com. (apex)
      </text>
      <rect x="248" y="123" width="130" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="313" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        www.example.com.
      </text>
      <rect x="388" y="123" width="130" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="453" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--text)">
        api.example.com.
      </text>

      {/* Sub-delegated Zone Box */}
      <rect x="546" y="100" width="302" height="48" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="560" y="117" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        Separate Sub-Zone: corp.example.com.
      </text>
      <text x="560" y="134" fontSize="8.1" fill="var(--text-secondary)">
        Same parent domain, delegated via NS to internal servers
      </text>
    </svg>
  );
}

function DnsCachingAndNdotsSvg() {
  return (
    <svg
      viewBox="0 0 860 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Negative caching NXDOMAIN trap and Kubernetes ndots:5 DNS lookup amplification"
    >
      <defs>
        <marker
          id="dnsArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="dnsArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="dnsArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Negative Caching (NXDOMAIN) Trap */}
      <rect
        x="12"
        y="12"
        width="404"
        height="226"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="28" y="36" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Negative Caching Trap (RFC 2308)
      </text>
      <text x="28" y="53" fontSize="9.3" fill="var(--text-muted)">
        Querying before DNS record propagates pins NXDOMAIN in cache!
      </text>

      <rect x="26" y="66" width="376" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="38" y="83" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        t = 00:00 — Client queries api-v2.shop.com before deploy finishes
      </text>
      <text x="38" y="98" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Auth NS returns: NXDOMAIN + SOA (MINIMUM = 3600s)
      </text>

      <rect x="26" y="116" width="376" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="133" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        t = 00:02 — SRE publishes A record 203.0.113.50 (TTL = 60s)
      </text>
      <text x="38" y="148" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Recursive resolver STILL serves cached NXDOMAIN for 58 min!
      </text>

      <rect x="26" y="166" width="376" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="184" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Negative TTL = min(SOA RR TTL, SOA MINIMUM)
      </text>
      <text x="38" y="199" fontSize="8.6" fill="var(--text-secondary)">
        • Positive answers obey the record&apos;s own TTL (e.g. 60s).
      </text>
      <text x="38" y="214" fontSize="8.6" fill="var(--text-secondary)">
        • Missing name (NXDOMAIN) or empty type (NODATA) obeys SOA MINIMUM!
      </text>

      {/* Right Panel: Kubernetes ndots:5 Amplification */}
      <rect
        x="432"
        y="12"
        width="416"
        height="226"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="448" y="36" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Kubernetes ndots:5 Lookup Amplification
      </text>
      <text x="448" y="53" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pod queries &quot;api.stripe.com&quot; (2 dots &lt; ndots:5) → search list first!
      </text>

      {[
        { y: 66, q: '1. api.stripe.com.prod.svc.cluster.local', res: 'NXDOMAIN (A + AAAA)', bad: true },
        { y: 95, q: '2. api.stripe.com.svc.cluster.local', res: 'NXDOMAIN (A + AAAA)', bad: true },
        { y: 124, q: '3. api.stripe.com.cluster.local', res: 'NXDOMAIN (A + AAAA)', bad: true },
        { y: 153, q: '4. api.stripe.com.ec2.internal', res: 'NXDOMAIN (A + AAAA)', bad: true },
        { y: 182, q: '5. api.stripe.com. (absolute FQDN)', res: 'NOERROR · A + AAAA', bad: false },
      ].map((row) => (
        <g key={row.q}>
          <rect
            x="446"
            y={row.y}
            width="388"
            height="24"
            rx="5"
            fill={row.bad ? 'var(--danger-soft)' : 'var(--ok-soft)'}
            stroke={row.bad ? 'var(--danger-border)' : 'var(--ok-border)'}
          />
          <text
            x="458"
            y={row.y + 15}
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fontWeight={row.bad ? '500' : '700'}
            fill={row.bad ? 'var(--text)' : 'var(--ok)'}
          >
            {row.q}
          </text>
          <text
            x="822"
            y={row.y + 15}
            textAnchor="end"
            fontSize="8.1"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={row.bad ? 'var(--danger)' : 'var(--ok)'}
          >
            {row.res}
          </text>
        </g>
      ))}
      <text x="448" y="224" fontSize="8.6" fontWeight="650" fill="var(--warn)">
        10 UDP DNS packets per 1 external lookup → CoreDNS + conntrack meltdown!
      </text>
    </svg>
  );
}

function AnycastDnssecDohSvg() {
  return (
    <svg
      viewBox="0 0 860 238"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Anycast DNS root replication, DNSSEC cryptographic chain of trust, and DoH/DoT stub encryption"
    >
      <defs>
        <marker
          id="secArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="secArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Encrypted Stub -> Recursive (DoT / DoH) */}
      <rect x="12" y="12" width="234" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="129" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Stub ↔ Recursive Privacy
      </text>
      <rect x="26" y="48" width="206" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="129" y="68" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">
        Browser / OS Stub Resolver
      </text>

      <path d="M 129 80 L 129 144" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="4 3" markerEnd="url(#secArrowOk)" />
      <rect x="24" y="92" width="210" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="129" y="108" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--ok)">
        DoT (DNS/TLS :853) · DoH (HTTPS :443)
      </text>
      <text x="129" y="122" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Hides queries from Wi-Fi / ISP snoops
      </text>

      <rect x="26" y="148" width="206" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="129" y="170" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--accent)">
        Recursive Resolver (1.1.1.1 / 8.8.8.8)
      </text>
      <text x="129" y="188" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Validates DNSSEC RRSIG chain
      </text>

      {/* Middle: DNSSEC Chain of Trust */}
      <rect x="260" y="12" width="322" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="421" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        DNSSEC Cryptographic Chain of Trust
      </text>

      <rect x="276" y="48" width="290" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="421" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Root (.) Trust Anchor — KSK (Key Signing Key) pinned
      </text>
      <text x="421" y="79" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Signs DS (Delegation Signer) hash of .com DNSKEY
      </text>

      <path d="M 421 88 L 421 104" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#secArrowAccent)" />

      <rect x="276" y="106" width="290" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="421" y="122" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--accent)">
        TLD (.com) — DNSKEY verified by Root DS hash
      </text>
      <text x="421" y="137" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Signs DS (hash of example.com DNSKEY)
      </text>

      <path d="M 421 146 L 421 162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#secArrowAccent)" />

      <rect x="276" y="164" width="290" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="421" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Authoritative — RRSIG (Record Signature) over RRset
      </text>
      <text x="421" y="198" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Defeats Kaminsky spoofing (integrity, NOT encryption!)
      </text>

      {/* Right: BGP Anycast Root Scaling */}
      <rect x="596" y="12" width="252" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="722" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        BGP Anycast Root Scaling
      </text>
      <rect x="612" y="48" width="220" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="722" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--teal)">
        13 Root Letters (A–M)
      </text>
      <text x="722" y="80" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e.g. k.root-servers.net = 193.0.14.129
      </text>

      <g fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="650">
        <rect x="612" y="106" width="70" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="647" y="128" textAnchor="middle" fill="var(--text)">Tokyo PoP</text>

        <rect x="687" y="106" width="70" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="722" y="128" textAnchor="middle" fill="var(--text)">Frankfurt</text>

        <rect x="762" y="106" width="70" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="797" y="128" textAnchor="middle" fill="var(--text)">Virginia</text>
      </g>

      <rect x="612" y="158" width="220" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="722" y="179" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        1,700+ Global Physical Instances
      </text>
      <text x="722" y="196" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        BGP routes each user to nearest PoP (&lt;10 ms)
      </text>
    </svg>
  );
}

function TlsPkiAuthSvg() {
  return (
    <svg
      viewBox="0 0 860 192"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="X.509 certificate trust chain from Root CA through Intermediate CA to Leaf certificate with CertificateVerify signature and Mutual TLS"
    >
      <defs>
        <marker id="pkiArrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pkiArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: X.509 Chain of Trust */}
      <rect x="10" y="10" width="530" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. X.509 Certificate Chain of Trust &amp; Live Proof of Key Possession
      </text>

      {/* Root CA */}
      <rect x="24" y="44" width="144" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="96" y="62" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        Root CA (Offline)
      </text>
      <text x="96" y="77" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Pre-installed in OS /
      </text>
      <text x="96" y="89" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Browser Trust Store
      </text>
      <text x="96" y="103" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-signed Anchor
      </text>

      <path d="M 168 78 L 196 78" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pkiArrAccent)" />
      <text x="182" y="71" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--accent)">
        signs
      </text>

      {/* Intermediate CA */}
      <rect x="200" y="44" width="148" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="274" y="62" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Intermediate CA
      </text>
      <text x="274" y="77" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Daily online issuer
      </text>
      <text x="274" y="89" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        (isolates Root key!)
      </text>
      <text x="274" y="103" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sent in TLS Cert msg
      </text>

      <path d="M 348 78 L 376 78" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pkiArrOk)" />
      <text x="362" y="71" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--ok)">
        signs
      </text>

      {/* Leaf Cert */}
      <rect x="380" y="44" width="146" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="453" y="62" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Leaf Certificate
      </text>
      <text x="453" y="77" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        SAN: api.example.com
      </text>
      <text x="453" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Binds Domain → PubKey
      </text>
      <text x="453" y="103" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Expiry: 90 days
      </text>

      {/* CertificateVerify bar */}
      <rect x="24" y="122" width="502" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="140" fontSize="9.1" fontWeight="700" fill="var(--text)">
        CertificateVerify Signature (Proves Server Holds the Matching Private Key):
      </text>
      <text x="36" y="157" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sig = Sign_LeafPrivKey(SHA-256(ClientHello || ServerHello || Cert)) — stops stolen-cert replay!
      </text>

      {/* Right: Mutual TLS (mTLS) */}
      <rect x="556" y="10" width="294" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="572" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Mutual TLS (mTLS) in Service Meshes
      </text>
      <text x="572" y="48" fontSize="8.3" fill="var(--text-muted)">
        Zero-trust Kubernetes pods authenticate BOTH sides
      </text>

      <rect x="572" y="60" width="114" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="629" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Service A (Client)
      </text>
      <text x="629" y="94" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        spiffe://prod/orders
      </text>

      <rect x="720" y="60" width="114" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="777" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Service B (Server)
      </text>
      <text x="777" y="94" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        spiffe://prod/pay
      </text>

      <path d="M 686 76 L 718 76" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#pkiArrOk)" />
      <path d="M 720 92 L 688 92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pkiArrAccent)" />

      <rect x="572" y="118" width="262" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="584" y="135" fontSize="8.6" fontWeight="700" fill="var(--teal)">
        SPIFFE / SPIRE Short-Lived SVIDs (1–24 h):
      </text>
      <text x="584" y="150" fontSize="8" fill="var(--text-secondary)">
        Sidecars (Envoy/Istio) auto-rotate X.509 certs —
      </text>
      <text x="584" y="162" fontSize="8" fill="var(--text-secondary)">
        eliminating static API keys &amp; IP allowlists!
      </text>
    </svg>
  );
}

function Tls13KeyScheduleSvg() {
  return (
    <svg
      viewBox="0 0 860 256"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TLS 1.3 HKDF 3-stage key schedule and legacy cipher pruning"
    >
      <defs>
        <marker
          id="tlsArrow"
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

      {/* Left: 3-Stage HKDF Key Schedule */}
      <rect x="10" y="10" width="490" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        TLS 1.3 Key Schedule (HKDF: HMAC Key Derivation)
      </text>

      {/* Stage 1 */}
      <rect x="24" y="48" width="132" height="68" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="90" y="66" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        1. Early Secret
      </text>
      <text x="90" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pre-Shared Key (PSK)
      </text>
      <text x="90" y="95" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        (0 if fresh handshake)
      </text>
      <text x="90" y="108" textAnchor="middle" fontSize="7.8" fill="var(--warn)">
        → 0-RTT Early Data key
      </text>

      <path d="M 156 82 L 182 82" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tlsArrow)" />

      {/* Stage 2 */}
      <rect x="186" y="48" width="144" height="68" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="258" y="66" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        2. Handshake Secret
      </text>
      <text x="258" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + ECDHE (X25519)
      </text>
      <text x="258" y="95" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Fresh ephemeral secret
      </text>
      <text x="258" y="108" textAnchor="middle" fontSize="7.8" fill="var(--accent)">
        → Encrypts Cert &amp; Finished
      </text>

      <path d="M 330 82 L 354 82" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tlsArrow)" />

      {/* Stage 3 */}
      <rect x="358" y="48" width="128" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="422" y="66" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        3. Master Secret
      </text>
      <text x="422" y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Transcript Hash
      </text>
      <text x="422" y="95" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Binds all messages
      </text>
      <text x="422" y="108" textAnchor="middle" fontSize="7.8" fill="var(--ok)">
        → App Traffic AEAD keys
      </text>

      {/* AEAD Record Anatomy */}
      <rect x="24" y="132" width="462" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="152" fontSize="9.4" fontWeight="700" fill="var(--text)">
        AEAD Record Layer (5 Suites: GCM, ChaCha20-Poly1305, IoT CCM)
      </text>
      <rect x="36" y="162" width="114" height="40" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="93" y="178" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        AAD Header (5 B)
      </text>
      <text x="93" y="192" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x17 0x0303 Len
      </text>

      <rect x="156" y="162" width="204" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="258" y="178" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        AEAD Ciphertext (Data + Type)
      </text>
      <text x="258" y="192" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Encrypted payload + hidden inner type
      </text>

      <rect x="366" y="162" width="108" height="40" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="420" y="178" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Auth Tag (16 B)
      </text>
      <text x="420" y="192" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Integrity MAC
      </text>
      <text x="36" y="220" fontSize="7.9" fill="var(--text-muted)">
        AAD = Additional Authenticated Data · Outer 0x0303 frozen for legacy firewall compat
      </text>

      {/* Right: Pruned Legacy Footguns (Two-line stacked rows — zero text overlap!) */}
      <rect x="516" y="10" width="334" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="532" y="34" fontSize="11" fontWeight="700" fill="var(--danger)">
        Purged in TLS 1.3 (RFC 8446)
      </text>
      {[
        { y: 44, bad: 'Static RSA Key Transport', why: 'Zero Forward Secrecy — leaked key decrypts past traffic' },
        { y: 84, bad: 'CBC Mode & MAC-then-Encrypt', why: 'Padding oracle attacks (BEAST, Lucky13, POODLE)' },
        { y: 124, bad: 'RC4, 3DES, MD5, SHA-1 & Export', why: 'Weak ciphers & FREAK / Logjam downgrade flaws' },
        { y: 164, bad: 'TLS Compression & Renegotiation', why: 'CRIME length side-channel & state machine bugs' },
        { y: 204, bad: 'Cleartext Server Certificate', why: 'Exposed server/service identity to passive sniffers' },
      ].map((item) => (
        <g key={item.bad}>
          <rect x="530" y={item.y} width="306" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="540" y={item.y + 13} fontSize="8.6" fontWeight="700" fill="var(--danger)">
            ✕ {item.bad}
          </text>
          <text x="540" y={item.y + 26} fontSize="7.8" fill="var(--text-secondary)">
            {item.why}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TlsPkiProductionSvg() {
  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Production TLS PKI lifecycle covering X.509 trust chains, CAA DNS gating, ACME automation, Certificate Transparency logs, and OCSP Stapling versus CRLite revocation"
    >
      <defs>
        <marker id="prodPkiArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel 1: Chain + CAA */}
      <rect x="12" y="12" width="258" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="141" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        1. Trust Chain &amp; DNS CAA Gate
      </text>
      <rect x="26" y="45" width="230" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="141" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        Root CA (ISRG Root X1 in Trust Store)
      </text>
      <path d="M 141 75 L 141 88" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#prodPkiArr)" />
      <rect x="26" y="90" width="230" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="141" y="109" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Intermediate CA (R10 / E5)
      </text>
      <path d="M 141 120 L 141 133" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#prodPkiArr)" />
      <rect x="26" y="135" width="230" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="141" y="153" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Leaf Cert (90d): shop.example.com
      </text>
      <text x="141" y="182" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DNS CAA: 0 issue &quot;letsencrypt.org&quot;
      </text>
      <text x="141" y="198" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Blocks unauthorized CAs from issuing!
      </text>

      {/* Panel 2: ACME + CT */}
      <rect x="284" y="12" width="286" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="427" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        2. ACME (RFC 8555) &amp; CT (RFC 9162)
      </text>

      <rect x="298" y="45" width="258" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="310" y="62" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        ACME Automated Issuance (Let&apos;s Encrypt)
      </text>
      <text x="310" y="77" fontSize="7.8" fill="var(--text-secondary)">
        • Proves domain control via HTTP-01 or DNS-01 TXT
      </text>
      <text x="310" y="91" fontSize="7.8" fill="var(--text-secondary)">
        • Auto-renews 90-day certs (soon 47-day industry cap!)
      </text>
      <text x="310" y="105" fontSize="7.6" fill="var(--text-muted)">
        Zero human tickets → eliminated manual cert expiries
      </text>

      <rect x="298" y="125" width="258" height="74" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="310" y="142" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Certificate Transparency (Merkle Audit Logs)
      </text>
      <text x="310" y="158" fontSize="7.8" fill="var(--text-secondary)">
        • Triggered by DigiNotar 2011 rogue CA compromise
      </text>
      <text x="310" y="172" fontSize="7.8" fill="var(--text-secondary)">
        • Browsers require ≥2 public SCT proofs per cert!
      </text>
      <text x="310" y="186" fontSize="7.5" fill="var(--text-muted)">
        Domain owners spot rogue certs in minutes via monitors
      </text>

      {/* Panel 3: Revocation & DST Root X3 */}
      <rect x="584" y="12" width="264" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="716" y="34" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        3. Revocation &amp; Root Expiry Lessons
      </text>

      <rect x="598" y="45" width="236" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="610" y="62" fontSize="8.4" fontWeight="700" fill="var(--text)">
        OCSP Stapling (Privacy + Latency Fix)
      </text>
      <text x="610" y="76" fontSize="7.6" fill="var(--text-secondary)">
        Server staples CA-signed status into TLS;
      </text>
      <text x="610" y="88" fontSize="7.6" fill="var(--text-muted)">
        avoids browser → CA lookup &amp; soft-fail gaps
      </text>

      <rect x="598" y="103" width="236" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="610" y="120" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        CRLite (Firefox) / Short-Lived Certs
      </text>
      <text x="610" y="134" fontSize="7.6" fill="var(--text-secondary)">
        Compresses ALL revocations into ~1 MB Bloom
      </text>
      <text x="610" y="145" fontSize="7.4" fill="var(--text-muted)">
        filter cascade pushed daily to browsers!
      </text>

      <rect x="598" y="159" width="236" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="610" y="175" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        2021 DST Root X3 Expiry Outage:
      </text>
      <text x="610" y="190" fontSize="7.5" fill="var(--text-secondary)">
        Unpatched OpenSSL 1.0.2 / IoT broke globally!
      </text>
    </svg>
  );
}

function ZeroRttReplaySvg() {
  return (
    <svg
      viewBox="0 0 860 212"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TLS 1.3 0-RTT Early Data replay attack duplicating a non-idempotent POST transfer"
    >
      <defs>
        <marker id="zrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="zrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Client */}
      <rect x="14" y="16" width="164" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="96" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Client (Pre-Shared Key)
      </text>
      <rect x="26" y="50" width="140" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="96" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Flight 1 (0-RTT)
      </text>
      <text x="96" y="83" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ClientHello + Session PSK
      </text>
      <rect x="26" y="106" width="140" height="74" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="96" y="124" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        No fresh ServerHello
      </text>
      <text x="96" y="138" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
        random nonce yet!
      </text>
      <text x="96" y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Ciphertext is valid
      </text>
      <text x="96" y="169" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        on ANY edge POP
      </text>

      {/* On-Path Attacker */}
      <rect x="322" y="96" width="212" height="96" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="428" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        On-Path Attacker (Wi-Fi / Router)
      </text>
      <text x="428" y="133" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Cannot decrypt AES-GCM payload…
      </text>
      <text x="428" y="148" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        …BUT copies &amp; replays raw bytes!
      </text>
      <text x="428" y="166" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Replay #2 → Edge POP B (diff DC)
      </text>
      <text x="428" y="180" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bypasses local anti-replay strike cache!
      </text>

      {/* Bank Server / Anycast Edge */}
      <rect x="646" y="16" width="200" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="746" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Anycast Bank Edge
      </text>
      <rect x="660" y="52" width="172" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="746" y="70" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        Execution #1 (POP A)
      </text>
      <text x="746" y="84" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        POST /transfer $5,000 ✓
      </text>

      <rect x="660" y="106" width="172" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="746" y="124" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        REPLAY #2 (POP B) ✕
      </text>
      <text x="746" y="138" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        POST /transfer $5,000 AGAIN!
      </text>

      <rect x="660" y="158" width="172" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="746" y="176" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        Fix: Reject w/ 425 Too Early
      </text>

      {/* Arrows */}
      <path d="M 178 64 L 642 64" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#zrOk)" />
      <rect x="268" y="42" width="316" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="426" y="55" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--ok)">
        ClientHello + Encrypted(POST /transfer $5,000)
      </text>

      <path d="M 426 64 L 426 94" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 3" markerEnd="url(#zrDanger)" />
      <path d="M 534 128 L 642 128" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#zrDanger)" />
    </svg>
  );
}

function EchEnvelopeSvg() {
  return (
    <svg
      viewBox="0 0 860 168"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Encrypted Client Hello hiding real Server Name Indication inside an HPKE-encrypted ClientHelloInner"
    >
      <rect x="8" y="8" width="408" height="152" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="24" y="30" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Standard TLS 1.3 (Server Name Indication Leaks!)
      </text>
      <rect x="24" y="44" width="376" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="36" y="61" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TLS ClientHello (Cleartext) · KeyShare: X25519
      </text>
      <text x="36" y="77" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        SNI = &quot;secret.example.org&quot;
      </text>
      <text x="36" y="91" fontSize="8" fill="var(--danger)">
        ← ISP / Corporate Firewall reads &amp; blocks domain!
      </text>
      <text x="24" y="120" fontSize="8.5" fill="var(--text-secondary)">
        Even with DoH + TLS 1.3, plaintext SNI exposes every visited site.
      </text>
      <text x="24" y="138" fontSize="8.3" fill="var(--text-muted)">
        Shared CDNs needed cleartext SNI to select the right X.509 cert.
      </text>

      <rect x="434" y="8" width="418" height="152" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        TLS 1.3 + ECH (Encrypted Client Hello via DNS HTTPS)
      </text>
      <rect x="450" y="44" width="386" height="102" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="462" y="62" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        ClientHelloOuter · Public SNI = &quot;cloudflare-ech.com&quot;
      </text>
      <rect x="462" y="72" width="362" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="474" y="89" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        HPKE (Hybrid Public Key Encryption) Payload
      </text>
      <text x="474" y="105" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ClientHelloInner: Real SNI = &quot;secret.example.org&quot;
      </text>
      <text x="474" y="122" fontSize="8" fill="var(--text-muted)">
        Public key fetched via DNS HTTPS RR → ISP only sees CDN front door!
      </text>
    </svg>
  );
}

export const dnsAndTls13Topic: Topic = {
  id: 'dns-and-tls13',
  number: '6.1',
  title: 'DNS Architecture & TLS 1.3 Transport Security',
  summary:
    'Hierarchical DNS resolution, resource records & apex CNAME rules, TTL/negative caching & Kubernetes ndots:5 outages, Anycast/DNSSEC/DoH, TLS 1.3 1-RTT ECDHE Forward Secrecy, 0-RTT replay hazards, Encrypted Client Hello (ECH), and Post-Quantum Hybrid X25519MLKEM768.',
  status: 'ready',
  sections: [
    // =========================================================================
    // SECTION 6.1.1 — CONCEPT (6 Slides)
    // =========================================================================
    {
      id: 'dns-architecture-caching-security',
      number: '6.1.1',
      title: 'DNS Resolution, Records, Caching & Security',
      depth: 'concept',
      summary:
        'How the Internet translates domain names into IP addresses and service metadata: inverted zone delegation tree & 12-byte DNS wire header, Stub → Recursive → Root → TLD → Authoritative hierarchy, record semantics, negative caching & Kubernetes ndots:5 traps, BGP Anycast roots, DNSSEC, and DoH/DoT.',
      prerequisites: [
        'IPv4/IPv6 addresses & BGP Anycast (Chapter 3)',
        'UDP datagrams & TCP reliability (Chapter 4)',
      ],
      terms: [
        'DNS',
        'FQDN',
        'DNS Zone vs. Domain',
        'DNS Wire Header (TXID, RD, AA, TC, RCODE)',
        'Stub Resolver',
        'Recursive Resolver',
        'Root Nameserver',
        'TLD Nameserver',
        'Authoritative Nameserver',
        'A / AAAA / CNAME / NS / SOA / MX / TXT / SRV / HTTPS',
        'TTL',
        'Negative Caching (NXDOMAIN / NODATA)',
        'ndots:5',
        'DNSSEC',
        'DoH / DoT',
      ],
      slides: [
        {
          id: 'dns-namespace-and-header',
          title: 'DNS Namespace Tree, Zone Delegation & Wire Packet Anatomy',
          subtitle: 'Inverted delegation hierarchy, zones vs. domains, and the 12-byte UDP/TCP DNS header',
          tag: 'Concept',
          fragments: 2,
          takeaway:
            'DNS partitions a global tree into independently managed zones, and every lookup rides a 12-byte header carrying a 16-bit Transaction ID, RD/AA/TC flags, and a 4-bit RCODE (NOERROR, NXDOMAIN, SERVFAIL).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.52rem 0.78rem', background: 'var(--bg-subtle)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  Zero-Jargon Primer: Why DNS Exists &amp; Key Words Below
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Humans remember names (<code>api.example.com</code>), while routers need numeric IP addresses (
                  <code>93.184.216.34</code>). <strong>DNS (Domain Name System)</strong> is the Internet&apos;s
                  distributed phonebook: a <strong>TLD (Top-Level Domain)</strong> is the rightmost suffix (
                  <code>.com</code>, <code>.org</code>); an <strong>NS (Name Server)</strong> answers or delegates zone
                  queries; and <strong>EDNS0 (Extension Mechanisms for DNS)</strong> expands UDP packets past the
                  classic 512 B cap. In the 96-bit header below: <code>Opcode</code> = query kind (0 = standard),{' '}
                  <code>AA</code> = Authoritative Answer, <code>TC</code> = Truncated (retry over TCP),{' '}
                  <code>RD</code> = Recursion Desired, and <code>RA</code> = Recursion Available.
                </div>
              </div>
              <DnsNamespaceTreeSvg />
              <Fragment index={1} focusMode="keep">
                <BitField
                  title="DNS Wire Packet Header (RFC 1035 §4.1.1 — Fixed 12 Bytes over UDP/TCP :53)"
                  wordWidthLabel="96-bit DNS Header (Top 32 Bits Shown + Counts)"
                  defaultSelectedId="dns-flags"
                  segments={[
                    {
                      id: 'dns-txid',
                      bits: '15:0',
                      name: 'Transaction ID (16b)',
                      value: '0x0000–0xFFFF',
                      widthWeight: 2.1,
                      tone: 'warn',
                      description:
                        '16-bit random query identifier echoed in the response so UDP clients match replies to queries — only 65,536 possible values, which Dan Kaminsky (2008) exploited to poison caches!',
                    },
                    {
                      id: 'dns-qr',
                      bits: '16',
                      name: 'QR',
                      value: '0=Q / 1=R',
                      widthWeight: 0.9,
                      tone: 'default',
                      description: 'Query (0) vs. Response (1) bit.',
                    },
                    {
                      id: 'dns-flags',
                      bits: '27:17',
                      name: 'Opcode · AA · TC · RD · RA',
                      value: 'AA=Auth, TC=Trunc, RD=Rec',
                      widthWeight: 3.1,
                      tone: 'accent',
                      description:
                        'Opcode (0 = standard query), AA (Authoritative Answer: from canonical zone server), TC (Truncated: >512 B classic UDP cap → retry over TCP :53), RD (Recursion Desired: stub asks resolver to walk tree), RA (Recursion Available).',
                    },
                    {
                      id: 'dns-rcode',
                      bits: '31:28',
                      name: 'RCODE (4b)',
                      value: '0=NOERROR · 3=NXDOMAIN',
                      widthWeight: 2.6,
                      tone: 'ok',
                      description:
                        'Response status code: 0 = NOERROR (success; with 0 answers = NODATA), 2 = SERVFAIL (upstream/DNSSEC error), 3 = NXDOMAIN (domain name does not exist).',
                    },
                    {
                      id: 'dns-counts',
                      bits: '95:32',
                      name: '4×16b Section Counts',
                      value: 'QD / AN / NS / AR',
                      widthWeight: 2.0,
                      tone: 'purple',
                      description:
                        'Record counts for Question (QD), Answer (AN), Authority referrals (NS), and Additional glue/EDNS0 (AR) sections.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="keep">
                <div className="lab-banner">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Key Terms:</strong> An <strong>FQDN (Fully Qualified Domain Name)</strong> ends with the
                    root dot (<code>api.example.com.</code>). A <strong>Domain</strong> is an entire subtree; a{' '}
                    <strong>Zone</strong> is the administrative slice managed by one authoritative server.{' '}
                    <strong>NODATA</strong> means <code>RCODE=NOERROR</code> with 0 answers (name exists, requested type
                    like <code>AAAA</code> does not).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before walking the resolution sequence, it helps to separate two concepts engineers often conflate:{' '}
                <strong>domain</strong> vs. <strong>zone</strong>. The <em>domain</em> <code>example.com</code> includes
                every name beneath it (<code>www.example.com</code>, <code>api.example.com</code>,{' '}
                <code>hr.corp.example.com</code>). If IT delegates <code>corp.example.com</code> via <code>NS</code>{' '}
                records to an internal Active Directory / CoreDNS cluster, then <code>example.com</code> and{' '}
                <code>corp.example.com</code> are two separate <strong>zones</strong> inside one domain subtree.
              </p>
              <Callout kind="invariant" title="Four Essential DNS Response Outcomes (RCODEs)">
                <ul>
                  <li>
                    <strong><code>NOERROR</code> (RCODE 0) + Answers:</strong> Name and requested record type exist.
                  </li>
                  <li>
                    <strong><code>NODATA</code> (RCODE 0 + 0 Answers):</strong> Name exists (e.g. has an IPv4{' '}
                    <code>A</code> record), but has no record of the requested type (e.g. no IPv6 <code>AAAA</code>).
                  </li>
                  <li>
                    <strong><code>NXDOMAIN</code> (RCODE 3):</strong> Non-Existent Domain — no records of any type exist
                    at or below that name.
                  </li>
                  <li>
                    <strong><code>SERVFAIL</code> (RCODE 2):</strong> Server failure — upstream timeout, lame delegation,
                    or failed DNSSEC signature verification.
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="OS Stub Resolvers & Classic 512-Byte Truncation">
                Applications rarely speak raw DNS sockets directly; they call the OS stub resolver (
                <code>glibc getaddrinfo()</code> or <code>systemd-resolved</code> on Linux), which builds this 12-byte
                header with <code>RD=1</code> and sends it over UDP port 53. If a reply exceeds the UDP buffer (512 B
                classic RFC 1035; typically 1,232 B with <strong>EDNS0</strong>, RFC 6891), the server sets{' '}
                <code>TC=1</code> (Truncated) so the client retries over <strong>TCP port 53</strong>.
              </Callout>
            </>
          ),
          terms: ['FQDN', 'DNS Zone', 'Transaction ID (TXID)', 'RD / AA / TC Flags', 'RCODE', 'NOERROR', 'NODATA', 'NXDOMAIN', 'SERVFAIL'],
          references: [
            {
              label: 'RFC 1035 §4.1.1 — DNS Header Section Format',
              authors: 'Paul Mockapetris',
              venue: 'IETF STD 13',
              year: 1987,
            },
          ],
        },
        {
          id: 'dns-resolution-chain',
          title: 'The Hierarchical DNS Resolution Chain',
          subtitle: 'Cold-cache iterative resolution from Stub Resolver to Authoritative NS',
          tag: 'Concept',
          takeaway:
            'DNS replaces a centralized hosts.txt table with a delegated tree: your stub asks one Recursive Resolver, which iteratively walks Root (.) → TLD (.com) → Authoritative NS and caches the result.',
          visual: (
            <SequenceDiagram
              title="Cold-Cache DNS Lookup for api.example.com (UDP Port 53)"
              actors={[
                { id: 'stub', label: 'Stub Resolver', sublabel: 'OS / Browser' },
                { id: 'rec', label: 'Recursive Resolver', sublabel: 'ISP / 1.1.1.1 / 8.8.8.8' },
                { id: 'root', label: 'Root NS (.)', sublabel: '13 Anycast IPs' },
                { id: 'tld', label: 'TLD NS (.com)', sublabel: 'Verisign' },
                { id: 'auth', label: 'Authoritative NS', sublabel: 'ns1.example.com' },
              ]}
              steps={[
                {
                  from: 'stub',
                  to: 'rec',
                  label: 'Query: api.example.com (A)? [RD=1]',
                  cost: 'Recursive',
                  detail:
                    'The OS stub resolver (e.g. glibc getaddrinfo / systemd-resolved) does NOT know how to walk the DNS tree. It sends one recursive query (RD=1: Recursion Desired) to its configured Recursive Resolver (ISP, 1.1.1.1, or 8.8.8.8).',
                },
                {
                  from: 'rec',
                  to: 'root',
                  label: 'Iterative: api.example.com (A)? [RD=0]',
                  cost: '~5–10 ms',
                  detail:
                    'Cache miss! Using its pre-configured root hints file, the recursive resolver sends an iterative query (RD=0) to the nearest BGP (Border Gateway Protocol) Anycast Root Nameserver — where many global PoPs (Points of Presence) advertise the same IP so BGP routes each user to the closest one.',
                },
                {
                  from: 'root',
                  to: 'rec',
                  label: 'Referral: Ask .com TLD NS (+ Glue IPs)',
                  kind: 'return',
                  detail:
                    'Root servers never know leaf host IPs; they return a referral listing the NS records for .com along with "glue" A/AAAA records so the resolver avoids an infinite chicken-and-egg lookup.',
                },
                {
                  from: 'rec',
                  to: 'tld',
                  label: 'Iterative: api.example.com (A)?',
                  cost: '~10–25 ms',
                  detail:
                    'The recursive resolver queries the .com Top-Level Domain (TLD) server (modern resolvers use QNAME Minimization, RFC 9156, sending only "example.com" to .com for privacy!).',
                },
                {
                  from: 'tld',
                  to: 'rec',
                  label: 'Referral: Ask ns1.example.com',
                  kind: 'return',
                  detail:
                    'The .com registry knows which authoritative nameservers own example.com (configured at the domain registrar) and returns a referral to ns1.example.com.',
                },
                {
                  from: 'rec',
                  to: 'auth',
                  label: 'Iterative: api.example.com (A)?',
                  cost: '~15–40 ms',
                  detail:
                    'The recursive resolver queries example.com’s authoritative nameserver (e.g., AWS Route 53, Cloudflare DNS, or BIND), which holds the canonical zone file.',
                },
                {
                  from: 'auth',
                  to: 'rec',
                  label: 'Answer: 93.184.216.34 (TTL = 300s, AA=1)',
                  kind: 'return',
                  detail:
                    'Authoritative NS sets AA=1 (Authoritative Answer) and returns the IPv4 address with a 300-second Time-To-Live (TTL).',
                },
                {
                  from: 'rec',
                  to: 'stub',
                  label: 'Cached Answer: 93.184.216.34 (TTL = 300s)',
                  kind: 'return',
                  cost: 'Warm = 1 ms',
                  detail:
                    'The recursive resolver caches the answer (and the .com / example.com NS referrals!) for 300 seconds, so the next million clients get a 1–5 ms cache hit without touching Root or TLD!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Before the <strong>Domain Name System (DNS)</strong> was designed by Paul Mockapetris in 1983
                (codified in RFC 1034 and RFC 1035 in 1987), every host on the ARPANET downloaded a single flat file
                named <code>HOSTS.TXT</code> from Stanford Research Institute. That centralized file collapsed under
                update contention and naming collisions as hosts grew into the thousands.
              </p>
              <p>
                DNS solves scaling via <strong>hierarchical delegation</strong> and <strong>aggressive caching</strong>.
                Domain names are read right-to-left: the invisible trailing dot (<code>.</code>) is the Root, followed
                by the Top-Level Domain (<code>.com</code>, <code>.org</code>, <code>.io</code>), the registered
                domain (<code>example.com</code>), and arbitrary subdomains (<code>api.example.com</code>).
              </p>
              <Callout kind="invariant" title="UDP Port 53 First, TCP Port 53 Fallback">
                DNS uses <strong>UDP port 53</strong> for low-latency single-RTT request/response exchanges (avoiding
                TCP 3-way handshake overhead). Classic DNS capped UDP payloads at 512 bytes; <strong>EDNS0 (RFC 6891)</strong>{' '}
                advertises larger UDP buffers (commonly 1,232 bytes to avoid IPv6/IPv4 fragmentation). If a response
                still overflows UDP (large DNSSEC keys or huge TXT records), the server sets the <code>TC</code>{' '}
                (Truncated) header bit, instructing the client to retry over <strong>TCP port 53</strong>.
              </Callout>
              <Callout kind="production" title="Glue Records & QNAME Minimization">
                If <code>example.com</code> delegates authority to <code>ns1.example.com</code> (a nameserver living
                <em>inside</em> the zone it serves), the parent <code>.com</code> TLD must include a{' '}
                <strong>glue record</strong> (the IP of <code>ns1.example.com</code> in the Additional section) to
                break the circular dependency. Modern recursive resolvers also implement{' '}
                <strong>QNAME Minimization (RFC 9156)</strong>: instead of leaking the full secret subdomain{' '}
                <code>payroll-internal.corp.example.com</code> to the Root and <code>.com</code> servers, the resolver
                only sends the minimum label needed at each level.
              </Callout>
            </>
          ),
          terms: ['DNS', 'Stub Resolver', 'Recursive Resolver', 'Root Nameserver', 'TLD', 'Authoritative Nameserver', 'Glue Record'],
          references: [
            {
              label: 'RFC 1034 / RFC 1035 — Domain Names: Concepts and Facilities / Implementation and Specification',
              authors: 'Paul Mockapetris',
              venue: 'IETF STD 13',
              year: 1987,
            },
          ],
        },
        {
          id: 'dns-record-types',
          title: 'DNS Resource Records & Why Apex CNAME Is Illegal',
          subtitle: 'Interactive zone-file anatomy: how SOA/NS/A/MX/HTTPS records coexist — and why RFC 1034 forbids CNAME at the zone apex',
          tag: 'Zone Anatomy',
          fragments: 2,
          takeaway:
            'Every DNS zone apex must carry SOA and NS records; RFC 1034 forbids CNAME from coexisting with any other record at the same name, making bare-domain apex CNAMEs illegal without CNAME flattening or HTTPS/ALIAS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <svg
                viewBox="0 0 780 220"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="Annotated DNS zone file for example.com showing mandatory apex SOA and NS, valid www CNAME, illegal apex CNAME conflict, and modern HTTPS Type 65 binding"
              >
                <rect x="12" y="12" width="756" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Left: Zone File Visual */}
                <rect x="24" y="24" width="440" height="172" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="38" y="42" fontSize="9.4" fontWeight="800" fill="var(--accent)">
                  Zone File: example.com. (IN = Internet Class)
                </text>

                {[
                  { y: 50, name: 'example.com.', rr: 'SOA', val: 'ns1.example.com. serial 20260101', badge: 'APEX REQ', color: 'var(--purple)', bg: 'var(--purple-soft)' },
                  { y: 77, name: 'example.com.', rr: 'NS', val: 'ns1.example.com. / ns2…', badge: 'APEX REQ', color: 'var(--purple)', bg: 'var(--purple-soft)' },
                  { y: 104, name: 'example.com.', rr: 'MX 10', val: 'mail.example.com.', badge: 'MAIL', color: 'var(--teal)', bg: 'var(--teal-soft)' },
                  { y: 131, name: 'example.com.', rr: 'CNAME', val: 'lb.cloudcdn.net.  ← CLASHES WITH SOA/NS!', badge: 'ILLEGAL', color: 'var(--danger)', bg: 'var(--danger-soft)' },
                  { y: 158, name: 'www.example.com.', rr: 'CNAME', val: 'lb.cloudcdn.net.  (Subdomain = Valid!)', badge: 'VALID', color: 'var(--ok)', bg: 'var(--ok-soft)' },
                ].map((row) => (
                  <g key={`${row.rr}-${row.name}`}>
                    <rect x="36" y={row.y} width="416" height="22" rx="4" fill={row.bg} stroke={row.color} strokeWidth="0.9" />
                    <text x="48" y={row.y + 14} fontSize="7.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
                      {row.name}
                    </text>
                    <text x="140" y={row.y + 14} fontSize="7.3" fontFamily="var(--font-mono)" fontWeight="800" fill={row.color}>
                      {row.rr}
                    </text>
                    <text x="182" y={row.y + 14} fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {row.val}
                    </text>
                    <text x="440" y={row.y + 14} textAnchor="end" fontSize="6.7" fontFamily="var(--font-mono)" fontWeight="800" fill={row.color}>
                      {row.badge}
                    </text>
                  </g>
                ))}

                {/* Right: Record Roles + Modern Fixes */}
                <rect x="476" y="24" width="280" height="172" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                <text x="616" y="42" textAnchor="middle" fontSize="9.4" fontWeight="800" fill="var(--ok)">
                  Record Taxonomy &amp; Apex Solutions
                </text>
                <rect x="488" y="50" width="256" height="40" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="500" y="66" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
                  A (32b IPv4) / AAAA (128b IPv6) / TXT (SPF)
                </text>
                <text x="500" y="81" fontSize="7.1" fill="var(--text-secondary)">
                  Host IPs &amp; mail policy; SRV adds host + TCP/UDP port
                </text>

                <rect x="488" y="97" width="256" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="500" y="113" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
                  1. CNAME Flattening / ALIAS / ANAME
                </text>
                <text x="500" y="128" fontSize="7.1" fill="var(--text-secondary)">
                  Auth DNS resolves target &amp; serves A/AAAA at apex!
                </text>

                <rect x="488" y="144" width="256" height="40" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="500" y="160" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
                  2. HTTPS RR (Type 65, RFC 9460)
                </text>
                <text x="500" y="175" fontSize="7.1" fill="var(--text-secondary)">
                  Apex-safe! Returns alpn=&quot;h3,h2&quot;, IP hints &amp; ECH keys
                </text>
              </svg>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      Why RFC 1034 §3.6.2 Forbids Mixed CNAMEs
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      A <code>CNAME</code> aliases the <em>entire owner label</em>, so putting one at the apex conflicts
                      with mandatory <code>SOA</code> (<strong>Start of Authority</strong>: zone serial &amp; timers),{' '}
                      <code>NS</code>, and <code>MX</code> (<strong>Mail Exchange</strong>) records. Meanwhile,{' '}
                      <code>TXT</code> carries policies like <strong>SPF</strong> (Sender Policy Framework), and{' '}
                      <strong>SRV</strong> (Service Locator) maps services to host + port.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      ALIAS / ANAME &amp; HTTPS RR (Type 65) at the Apex
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Vendor <strong>ALIAS / ANAME</strong> pseudo-records flatten targets into synthetic apex{' '}
                      <code>A</code>/<code>AAAA</code>s. Better yet, <strong>HTTPS (RFC 9460)</strong> coexists cleanly
                      at the apex, returning <strong>ALPN</strong> (Application-Layer Protocol Negotiation:{' '}
                      <code>h3,h2</code>), IP hints, and <strong>ECH</strong> (Encrypted Client Hello) keys in 1 RTT!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every entry in a DNS zone is a <strong>Resource Record (RR)</strong> of the form{' '}
                <code>(Name, TTL, Class, Type, RDATA)</code>. While <code>A</code> and <code>AAAA</code> are the
                workhorses of IP resolution, production web infrastructure relies heavily on delegation, aliasing, and
                service-discovery records:
              </p>
              <ul>
                <li>
                  <strong><code>CNAME</code> (Canonical Name):</strong> Points an alias (<code>www.example.com</code>)
                  to a canonical target name (<code>edge.mycdn.net</code>). RFC 1034 §3.6.2 states a strict invariant:
                  <em>&ldquo;If a CNAME RR is present at a node, no other data should be present.&rdquo;</em> Because
                  the apex of a zone (<code>example.com</code>) MUST contain <code>SOA</code> and <code>NS</code>{' '}
                  records (and typically <code>MX</code> and <code>TXT</code> for email), placing a <code>CNAME</code>{' '}
                  at the apex is strictly forbidden.
                </li>
                <li>
                  <strong><code>ALIAS</code> / <code>ANAME</code> / CNAME Flattening:</strong> Cloud DNS providers
                  (Route 53 Alias, Cloudflare CNAME Flattening, NS1) solve the apex CDN problem by resolving the target
                  on the authoritative server and returning synthetic <code>A</code>/<code>AAAA</code> records directly
                  to the recursive resolver.
                </li>
                <li>
                  <strong><code>SVCB</code> &amp; <code>HTTPS</code> (RFC 9460, 2023):</strong> Standardizes apex
                  aliasing (AliasMode, Priority 0) and service parameter binding (ServiceMode, Priority &ge; 1). A
                  single browser query for <code>HTTPS example.com</code> returns ALPN protocols (<code>h3,h2</code>),
                  IPv4/IPv6 hints, and Encrypted Client Hello (<code>ech=</code>) public keys — eliminating the
                  chicken-and-egg cold-start problem for HTTP/3 and ECH.
                </li>
              </ul>
              <Callout kind="pitfall" title="CNAME Flattening Breaks Naive GeoDNS">
                When an authoritative server flattens a CNAME to a third-party CDN, the third-party CDN sees the{' '}
                <em>authoritative DNS server&apos;s</em> IP instead of the end user&apos;s resolver IP unless{' '}
                <strong>EDNS Client Subnet (ECS, RFC 7871)</strong> is forwarded — potentially steering European users
                to US-East edge POPs!
              </Callout>
            </>
          ),
          terms: ['A Record', 'AAAA Record', 'CNAME', 'Apex CNAME', 'NS', 'SOA', 'MX', 'TXT', 'SRV', 'SVCB / HTTPS RR'],
          references: [
            {
              label: 'RFC 1034 §3.6.2 — CNAME Exclusive Ownership Rule',
              authors: 'Paul Mockapetris',
              venue: 'IETF',
              year: 1987,
            },
            {
              label: 'RFC 9460 — Service Binding and Parameter Specification via the DNS (SVCB and HTTPS RRs)',
              authors: 'Ben Schwartz, Mike Bishop, Erik Nygren',
              venue: 'IETF',
              year: 2023,
            },
          ],
        },
        {
          id: 'dns-caching-ttl-ndots',
          title: 'Caching, Negative TTL & The Kubernetes ndots:5 Outage',
          subtitle: 'Why bad DNS deploys linger for hours and how default pod resolv.conf melts CoreDNS',
          tag: 'Concept',
          fragments: 2,
          takeaway:
            'Negative DNS responses (NXDOMAIN) are cached for min(SOA TTL, SOA MINIMUM) — and Kubernetes’s default ndots:5 multiplies every external lookup into 8–10 UDP queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DnsCachingAndNdotsSvg />
              <Fragment index={1} focusMode="keep">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Migration Playbook (Positive &amp; Negative TTL)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>24–48h before cutover:</strong> lower record TTL from <code>3600s → 60s</code> so old
                      caches expire <em>before</em> the IP switch. Always keep <code>SOA MINIMUM</code> low (e.g.{' '}
                      <code>60–300s</code>) so premature queries don&apos;t poison resolvers with 1-hour{' '}
                      <code>NXDOMAIN</code>s!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Kubernetes DNS Production Fixes</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      1) Append a trailing dot for absolute FQDNs (<code>api.stripe.com.</code>) to bypass search
                      lists; 2) Set pod <code>dnsConfig: ndots: &quot;2&quot;</code>; 3) Run{' '}
                      <strong>NodeLocal DNSCache</strong> (per-node local proxy in front of cluster <strong>CoreDNS</strong>)
                      to stop cross-node UDP &amp; <code>nf_conntrack</code> (Linux kernel connection-tracking table) drops!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="keep">
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>5-Second Linux DNS Stall Signature:</strong> <code>glibc</code>&apos;s{' '}
                    <code>send_dg()</code> reuses one <code>connect()</code>ed UDP socket to fire <code>A</code> +{' '}
                    <code>AAAA</code> in parallel, racing inside Linux <code>nf_conntrack_confirm()</code> hash
                    insertion — dropping one packet and triggering <code>glibc</code>&apos;s <strong>5 s</strong>{' '}
                    timeout! Emergency <code>/etc/resolv.conf</code> fix: <code>options single-request-reopen</code> or{' '}
                    <code>use-vc</code> (TCP).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Caching is the only reason DNS can serve trillions of queries per day without collapsing the Root and
                TLD servers. However, distributed caching creates two notorious Staff-level failure modes:
              </p>
              <Callout kind="pitfall" title="Negative Caching (RFC 2308) Bites Blue/Green Deploys">
                Suppose your zone&apos;s <code>SOA</code> record has <code>MINIMUM = 3600</code> (1 hour). A canary
                client tries to reach <code>payments-v2.internal.example.com</code> 30 seconds <em>before</em> Terraform
                finishes creating the <code>A</code> record. The authoritative nameserver returns{' '}
                <code>NXDOMAIN</code> (Non-Existent Domain) alongside the <code>SOA</code> record. Every recursive
                resolver on that path caches <em>&ldquo;this name does not exist&rdquo;</em> for up to{' '}
                <code>min(SOA RR TTL, SOA MINIMUM)</code> — blocking traffic for an entire hour even after the record is
                published!
              </Callout>
              <Callout kind="production" title="Kubernetes ndots:5 Amplification & glibc send_dg() Conntrack Race">
                Kubernetes injects <code>options ndots:5</code> into every pod&apos;s <code>/etc/resolv.conf</code> so
                short intra-cluster service names like <code>redis.cache</code> resolve inside{' '}
                <code>&lt;ns&gt;.svc.cluster.local</code>. Any hostname containing fewer than 5 dots (like{' '}
                <code>api.stripe.com</code>, which has 2 dots) is <em>not</em> treated as absolute: glibc appends each
                of the 3–4 search domains in turn, firing both IPv4 (<code>A</code>) and IPv6 (<code>AAAA</code>){' '}
                queries in parallel. One external HTTP call can generate <strong>10 UDP DNS packets</strong> (8 of which
                are guaranteed <code>NXDOMAIN</code>s!), saturating CoreDNS CPU. Worse, <code>glibc</code>&apos;s{' '}
                <code>send_dg()</code> sends both <code>A</code> and <code>AAAA</code> over a single connected UDP
                socket simultaneously, causing two threads/packets to race inside Linux{' '}
                <code>nf_conntrack_confirm()</code> hash-table insertion and drop one reply (exact 5 s timeout). On
                clusters lacking NodeLocal DNSCache, adding <code>options single-request-reopen</code> (separate sockets
                per query) or <code>options use-vc</code> (TCP DNS) eliminates the race immediately.
              </Callout>
            </>
          ),
          terms: ['TTL', 'Negative Caching', 'NXDOMAIN', 'SOA MINIMUM', 'ndots:5', 'NodeLocal DNSCache'],
          references: [
            {
              label: 'RFC 2308 — Negative Caching of DNS Queries (DNS NCACHE)',
              authors: 'Mark Andrews',
              venue: 'IETF',
              year: 1998,
            },
          ],
        },
        {
          id: 'dns-anycast-dnssec-doh',
          title: 'Anycast Root Scaling, DNSSEC & Encrypted DNS (DoT / DoH)',
          subtitle: 'Surviving DDoS at the Root, defeating Kaminsky cache poisoning, and hiding queries from ISPs',
          tag: 'Concept',
          fragments: 4,
          takeaway:
            'BGP Anycast turns 13 Root IPs into 1,700+ global servers; DNSSEC cryptographically signs records (integrity, not privacy); DoT/DoH encrypt the stub-to-recursive hop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AnycastDnssecDohSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why Exactly 13 Root Letters?
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Classic UDP DNS responses were capped at <strong>512 bytes</strong> — fitting at most 13 IPv4 root
                      nameserver records! Today those 13 IPs (<code>a–m.root-servers.net</code>) use{' '}
                      <strong>BGP Anycast</strong> (advertising the same IP from <strong>1,700+ global PoPs</strong> so
                      BGP routes each user to the nearest one and contains <strong>DDoS</strong> — Distributed
                      Denial-of-Service — floods locally).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      DNSSEC Chain of Trust (Integrity)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>DNSSEC (Domain Name System Security Extensions)</strong> signs each zone&apos;s{' '}
                      <strong>RRset</strong> (Resource Record Set) with a <strong>ZSK</strong> (Zone Signing Key) →{' '}
                      <code>RRSIG</code>, chained to Root via parent <code>DS</code> (Delegation Signer) hashes of its{' '}
                      <strong>KSK</strong> (Key Signing Key).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DoT (:853) vs. DoH (:443)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      DNSSEC leaves queries in plaintext! <strong>DoT (DNS over TLS, TCP/853)</strong> is easy for
                      firewalls to inspect/block; <strong>DoH (DNS over HTTPS, TCP/UDP 443)</strong> blends into web
                      traffic to defeat ISP snooping.
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4} focusMode="keep">
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.79rem' }}>
                    <strong>Kaminsky (2008) Math &amp; Live CLI:</strong> Uncached subdomain floods raced ~1,000 forged NS
                    referrals against a <strong>16-bit TXID</strong> (~<strong>seconds</strong> to hijack); fixed by
                    UDP source-port randomization &amp; DNSSEC. <strong>Live CLI:</strong>{' '}
                    <code>dig +trace +dnssec +edns=0 example.com HTTPS</code> · <code>resolvectl status</code>
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Classic 1987 DNS had zero cryptographic security: queries and responses flew over cleartext UDP port 53
                authenticated solely by a 16-bit Transaction ID and the client&apos;s UDP source port. Three orthogonal
                mechanisms harden modern DNS:
              </p>
              <ul>
                <li>
                  <strong>BGP Anycast (Availability &amp; Latency):</strong> Remember BGP Anycast from Chapter 3:
                  hundreds of geographically distributed servers announce the exact same IP prefix (e.g.,{' '}
                  <code>193.0.14.129</code> for K-Root, or <code>1.1.1.1</code> for Cloudflare). BGP routes each user
                  to the topologically nearest POP — cutting RTT to single-digit milliseconds and containing volumetric
                  DDoS attacks locally near their source.
                </li>
                <li>
                  <strong>DNSSEC (RFC 4033–4035 — Integrity &amp; Authenticity):</strong> Each zone holds a{' '}
                  <strong>Zone Signing Key (ZSK)</strong> to sign record sets (producing <code>RRSIG</code> records) and
                  a <strong>Key Signing Key (KSK)</strong> whose hash is published in the <em>parent</em> zone as a{' '}
                  <code>DS</code> (Delegation Signer) record. Authenticated denial of existence uses{' '}
                  <code>NSEC</code> / <code>NSEC3</code> records so an attacker cannot forge fake <code>NXDOMAIN</code>{' '}
                  responses. Crucially, <strong>DNSSEC does NOT encrypt queries</strong> — everyone on the wire can
                  still see which domain you resolved!
                </li>
                <li>
                  <strong>DoT (RFC 7858) &amp; DoH (RFC 8484 — Last-Mile Confidentiality):</strong> Encrypts the hop
                  between the client stub resolver and the recursive resolver using TLS 1.3. Note that the recursive
                  resolver still sees your queries (unless using Oblivious DoH, RFC 9230), and the domain name can still
                  leak in the TLS <code>SNI</code> header unless Encrypted Client Hello (ECH) is also enabled!
                </li>
              </ul>
              <Callout kind="production" title="Iconic DNS Outages: 2016 Dyn Mirai DDoS & Oct 2021 Facebook Withdrawal">
                Two landmark outages prove DNS is a critical single point of failure: (1) In <strong>October 2016</strong>,
                the Mirai IoT botnet hit managed DNS provider <strong>Dyn</strong> with ~1.2 Tbps of DNS queries,
                knocking Twitter, GitHub, Netflix, and Reddit offline across North America/Europe (motivating multi-provider
                authoritative DNS); (2) On <strong>October 4, 2021</strong>, a backbone maintenance command inadvertently
                withdrew Meta/Facebook&apos;s <strong>BGP routes</strong>, which caused its authoritative DNS servers to
                withdraw their own BGP advertisements (health-check failover!) — making <code>facebook.com</code>,{' '}
                <code>instagram.com</code>, and <code>whatsapp.com</code> vanish globally with <code>SERVFAIL</code> for
                ~6 hours while internal badge/DNS tooling itself depended on those routes!
              </Callout>
              <Callout kind="pitfall" title="DNSSEC Misconfiguration Causes Total Domain Blackouts">
                If an engineer rotates a zone&apos;s KSK without updating the parent zone&apos;s <code>DS</code> record,
                or lets an <code>RRSIG</code> expire, validating recursive resolvers (like <code>1.1.1.1</code> and{' '}
                <code>8.8.8.8</code>) will strictly fail closed and return <code>SERVFAIL</code> to every user — taking
                the entire domain offline globally.
              </Callout>
            </>
          ),
          terms: ['Anycast DNS', 'Kaminsky Cache Poisoning', 'DNSSEC', 'RRSIG', 'RRset', 'KSK / ZSK', 'DS Record', 'DoT', 'DoH'],
          references: [
            {
              label: 'RFC 4033 — DNS Security Introduction and Requirements (DNSSEC)',
              authors: 'Roy Arends, Rob Austein, Matt Larson, Dan Massey, Scott Rose',
              venue: 'IETF',
              year: 2005,
            },
            {
              label: 'RFC 8484 — DNS Queries over HTTPS (DoH)',
              authors: 'Paul Hoffman, Patrick McManus',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'dns-check-question',
          title: 'Retrieval Check: Kubernetes DNS Spike & Lingering NXDOMAIN',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Kubernetes microservice (default ndots:5, 4 search domains in /etc/resolv.conf) calls a brand-new external partner endpoint payments.partner.io (2 dots). The microservice deployed 90 seconds BEFORE the partner created the A record (partner zone SOA MINIMUM = 3600s). CoreDNS CPU spikes 5× (10 UDP queries per lookup) and requests keep failing with NXDOMAIN 25 minutes after the partner publishes the A record."
              prompt="Which combination accurately explains BOTH the 5× CoreDNS query amplification AND the 25-minute lingering NXDOMAIN failure?"
              options={[
                {
                  id: 'a',
                  label: 'DNSSEC RRSIG validation failed on payments.partner.io because the zone lacks an apex CNAME record for delegation',
                  detail: 'DNSSEC fails with SERVFAIL, not NXDOMAIN, and apex CNAME is illegal.',
                },
                {
                  id: 'b',
                  label: 'The partner A record TTL was set to 3600s, so CoreDNS cached the pre-deployment IPv4 address for an entire hour',
                  detail: 'Positive record TTL does not exist yet when NXDOMAIN is returned.',
                },
                {
                  id: 'c',
                  label: 'ndots:5 triggers 4 search expansions + 1 FQDN try (10 UDP queries) and RFC 2308 caches NXDOMAIN for SOA MINIMUM',
                  detail: '2 dots < ndots:5 forces all 4 search-path lookups first; early NXDOMAIN is cached up to min(SOA TTL, SOA MINIMUM).',
                },
                {
                  id: 'd',
                  label: 'BGP Anycast routed CoreDNS to a stale Root server that had not yet synced the new partner A record from .io TLD',
                  detail: 'Root nameservers only hold TLD (.io) referrals, never leaf A records.',
                },
              ]}
              correctId="c"
              explanation="Because payments.partner.io has only 2 dots (< default ndots:5), glibc expands all 4 search domains in /etc/resolv.conf before finally querying the absolute FQDN — 5 candidate names × 2 record types (A + AAAA) = 10 UDP queries (exact 5× amplification!). Simultaneously, the first lookup that ran 90 seconds before DNS publication received NXDOMAIN with SOA MINIMUM = 3600s, causing recursive caches to negatively cache NXDOMAIN for up to 1 hour (RFC 2308) regardless of the newly created A record's TTL."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two interacting bugs in this scenario step by step:
              </p>
              <ol>
                <li>
                  <strong>Why CoreDNS Spikes 5× (10 UDP Queries per Lookup):</strong> Because{' '}
                  <code>payments.partner.io</code> has only <strong>2 dots</strong> (fewer than Kubernetes&apos;s default{' '}
                  <code>options ndots:5</code>), <code>glibc</code> treats it as a relative cluster name first. It
                  appends each of the 4 search domains in <code>/etc/resolv.conf</code> (generating 4 guaranteed{' '}
                  <code>NXDOMAIN</code> names) before trying the absolute <strong>FQDN</strong> (<code>payments.partner.io.</code>)
                  as attempt #5. Because each attempt queries both IPv4 (<code>A</code>) and IPv6 (<code>AAAA</code>),
                  1 logical lookup fires <code>5 × 2 = 10</code> UDP packets!
                </li>
                <li>
                  <strong>Why <code>NXDOMAIN</code> Lingers for 25+ Minutes:</strong> Running the pod 90 seconds before
                  the partner published the <code>A</code> record returned <code>NXDOMAIN</code> alongside the
                  zone&apos;s <code>SOA</code> record (<code>MINIMUM = 3600s</code>). Per <strong>RFC 2308</strong>,
                  recursive resolvers cache negative answers for <code>min(SOA RR TTL, SOA MINIMUM)</code> — pinning the
                  failure for up to an hour regardless of the new <code>A</code> record&apos;s TTL.
                </li>
                <li>
                  <strong>Why the Other Options Fail:</strong> DNSSEC validation failures return <code>SERVFAIL</code>{' '}
                  (not <code>NXDOMAIN</code>) and apex CNAMEs are illegal (<strong>A</strong>); positive TTLs cannot be
                  cached before the record exists (<strong>B</strong>); and Root nameservers only hold TLD referrals,
                  never leaf <code>A</code> records (<strong>D</strong>).
                </li>
              </ol>
              <Callout kind="production" title="Immediate Production Remediation">
                (1) Flush the negative cache entry on internal resolvers / CoreDNS (and ask partners to keep{' '}
                <code>SOA MINIMUM</code> at <code>60–300s</code> before cutovers); (2) configure{' '}
                <code>dnsConfig: options: ndots: &quot;2&quot;</code> (or append a trailing dot{' '}
                <code>payments.partner.io.</code>) alongside <strong>NodeLocal DNSCache</strong>.
              </Callout>
            </>
          ),
        },
      ],
    },

    // =========================================================================
    // SECTION 6.1.2 — MECHANISM (9 Slides)
    // =========================================================================
    {
      id: 'tls13-handshake-0rtt-ech-pqc',
      number: '6.1.2',
      title: 'TLS 1.3, PKI Lifecycle, 0-RTT Replay, ECH & Post-Quantum Keys',
      depth: 'mechanism',
      summary:
        'Cryptographic primitives & worked Diffie-Hellman Forward Secrecy, X.509 certificate chains & mTLS, TLS 1.3 (RFC 8446) 1-RTT handshake & AEAD key schedule, production PKI (ACME, CT, OCSP Stapling vs. CRLite), 0-RTT replay hazards, Encrypted Client Hello (ECH), and Post-Quantum X25519MLKEM768.',
      prerequisites: [
        'DNS HTTPS & CAA resource records (Section 6.1.1)',
        'TCP 3-Way Handshake & MTU/MSS fragmentation (Chapters 3–4)',
      ],
      terms: [
        'Symmetric AEAD vs. Asymmetric Crypto',
        'Diffie-Hellman / ECDHE (X25519)',
        'Forward Secrecy',
        'X.509 Certificate Chain & mTLS',
        'TLS 1.3 (RFC 8446)',
        'HKDF',
        'ACME (RFC 8555) & CAA',
        'Certificate Transparency (RFC 9162)',
        'OCSP Stapling vs. CRLite',
        '0-RTT Early Data & 425 Too Early',
        'Encrypted Client Hello (ECH)',
        'Post-Quantum X25519MLKEM768 (FIPS 203)',
      ],
      slides: [
        {
          id: 'tls-crypto-primitives-dh',
          title: 'Cryptographic Primitives & Worked Diffie-Hellman (Forward Secrecy)',
          subtitle: 'How two strangers agree on a secret key over a tapped wire — and why ephemeral keys protect the past',
          tag: 'Concept',
          fragments: 2,
          takeaway:
            'TLS combines fast symmetric AEAD for bulk data with Ephemeral Diffie-Hellman (ECDHE) for key exchange: destroying one-time private exponents after each handshake guarantees Forward Secrecy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Worked Toy Diffie-Hellman Key Exchange (Public Parameters: prime p = 23, generator g = 5)"
                revealAllByDefault={true}
                steps={[
                  {
                    label: 'Alice (Client) picks ephemeral secret a = 6 & sends public share A',
                    tex: 'A = g^a \\bmod p = 5^6 \\bmod 23 = 15625 \\bmod 23 = 8',
                    note: 'An eavesdropper sees p=23, g=5, and A=8, but recovering a from A (Discrete Log) is infeasible at 256-bit elliptic-curve scale (X25519).',
                  },
                  {
                    label: 'Bob (Server) picks ephemeral secret b = 15 & sends public share B',
                    tex: 'B = g^b \\bmod p = 5^{15} \\bmod 23 = 19',
                    note: 'In TLS 1.3, A travels in ClientHello (key_share) and B returns in ServerHello — completing key agreement in 1 RTT!',
                  },
                  {
                    label: 'Both compute the exact same shared secret s independently',
                    tex: 's_{\\text{Alice}} = B^a \\bmod 23 = 19^6 \\bmod 23 = 2 \\quad \\equiv \\quad s_{\\text{Bob}} = A^b \\bmod 23 = 8^{15} \\bmod 23 = 2',
                    note: 'Because (g^b)^a = (g^a)^b mod p, both sides derive identical symmetric AEAD (Authenticated Encryption with Associated Data — encrypts data + verifies integrity in one pass) keys without ever transmitting s on the wire!',
                  },
                  {
                    label: 'Forward Secrecy Invariant: Immediately zero ephemeral a & b from RAM',
                    tex: '\\text{Zero}(a, b) \\implies \\text{Stealing long-term cert key later CANNOT recover } s',
                    note: 'Contrast legacy Static RSA key transport: client encrypted a random secret under the server’s long-term RSA key — if stolen 5 years later, every recorded session decrypts!',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Confidentiality (Symmetric)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Both sides share one fast symmetric key (<code>AES-GCM</code> / <code>ChaCha20</code>) to encrypt
                      gigabytes per second of HTTP data.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Integrity (MAC / Auth Tag)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      A <strong>MAC (Message Authentication Code)</strong> appends a 16-byte tag so any flipped bit or
                      injected packet fails verification immediately.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Authentication (Asymmetric)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Raw Diffie-Hellman alone can be intercepted by a Man-in-the-Middle (MITM) — so TLS signs the
                      exchange with an <strong>X.509</strong> server certificate!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Transport Layer Security (TLS)</strong> delivers three classic security properties (CIA+) over an
                untrusted network: <strong>Confidentiality</strong> (hiding bytes), <strong>Integrity</strong> (detecting
                tampering), and <strong>Authentication</strong> (proving peer identity).
              </p>
              <p>
                Symmetric encryption (<code>AES</code>, <code>ChaCha20</code>) is orders of magnitude faster than
                asymmetric public-key math (RSA / Elliptic Curves), so TLS uses asymmetric cryptography{' '}
                <em>only during the handshake</em> to agree on a shared secret and prove identity, then switches to
                symmetric <strong>AEAD (Authenticated Encryption with Associated Data)</strong> for the entire session.
              </p>
              <Callout kind="invariant" title="From Modular DH (p=23) to Elliptic-Curve ECDHE (X25519)">
                Modern TLS 1.3 replaces classic modular exponentiation (which needs 2,048–3,072-bit keys) with{' '}
                <strong>Ephemeral Elliptic-Curve Diffie-Hellman (ECDHE)</strong> over Curve25519 (<code>X25519</code>).
                The algebra is identical — scalar multiplication on an elliptic curve replaces modular exponentiation —
                giving 128-bit security with tiny <strong>32-byte</strong> public key shares and microsecond compute!
              </Callout>
            </>
          ),
          terms: ['Symmetric vs. Asymmetric Crypto', 'MAC (Message Authentication Code)', 'Diffie-Hellman', 'ECDHE', 'X25519', 'Forward Secrecy', 'Static RSA'],
          references: [
            {
              label: 'New Directions in Cryptography (Diffie-Hellman Key Exchange)',
              authors: 'Whitfield Diffie, Martin E. Hellman',
              venue: 'IEEE Transactions on Information Theory',
              year: 1976,
            },
          ],
        },
        {
          id: 'tls-pki-x509-auth',
          title: 'PKI, X.509 Certificate Chains & Mutual TLS (mTLS)',
          subtitle: 'Preventing active Man-in-the-Middle attacks via Certificate Authorities and live transcript signatures',
          tag: 'Concept',
          fragments: 2,
          takeaway:
            'An X.509 certificate binds a domain name (SAN) to a public key via a trusted Root → Intermediate CA chain, and CertificateVerify proves the server actually owns the matching private key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <TlsPkiAuthSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Cert + CertificateVerify Are Both Mandatory
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>PKI (Public Key Infrastructure)</strong> uses a signed Root → Intermediate CA chain so
                      browsers trust leaf certs (binding <strong>SAN</strong> — Subject Alternative Name — domains to a
                      public key). An attacker can copy a public cert, but cannot forge{' '}
                      <strong><code>CertificateVerify</code></strong> — an asymmetric signature (ECDSA / RSA-PSS /
                      Ed25519) over the handshake hash made with the server&apos;s secret leaf private key!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Production Service Mesh: Mutual TLS (mTLS)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      On the public web, only the server proves identity. Inside zero-trust Kubernetes clusters (Envoy /
                      Istio / Linkerd), <strong>mTLS</strong> requires <em>both</em> pods to present short-lived{' '}
                      <strong>SPIFFE</strong> (workload identity standard) <strong>SVIDs</strong> (SPIFFE Verifiable
                      Identity Documents — cryptographic X.509/JWT IDs) issued by the local <strong>SPIRE</strong>{' '}
                      runtime!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Without authentication, Diffie-Hellman is trivially defeated by an active{' '}
                <strong>Man-in-the-Middle (MITM)</strong> who runs one DH exchange with the client and a second DH
                exchange with the real server, reading and modifying every byte in between.
              </p>
              <p>
                <strong>Public Key Infrastructure (PKI)</strong> solves this via a hierarchical chain of digital
                signatures encoded in <strong>X.509 v3 certificates (RFC 5280)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Root CA (Trust Anchor):</strong> ~100–150 globally trusted Root CA public keys ship pre-installed
                  in your OS/browser trust store. Their private keys live offline in hardware security modules (HSMs).
                </li>
                <li>
                  <strong>Intermediate CA:</strong> Signed by the Root CA to issue daily leaf certificates; if an
                  intermediate is compromised, the Root revokes it without rebuilding every OS on Earth.
                </li>
                <li>
                  <strong>Leaf Certificate:</strong> Contains the server&apos;s public key, validity window, and{' '}
                  <strong>SAN (Subject Alternative Name)</strong> list (e.g., <code>api.example.com</code>).
                </li>
              </ol>
              <Callout kind="production" title="Zero-Trust Microservices: mTLS with SPIFFE / SPIRE">
                Inside cloud VPCs, IP addresses change every time a pod restarts — making IP firewalls brittle. Modern
                service meshes authenticate every east-west gRPC/HTTP call with <strong>Mutual TLS (mTLS)</strong>: a
                local <strong>SPIRE</strong> agent mints short-lived (1–24 hour) X.509 certificates encoding a{' '}
                <strong>SPIFFE ID</strong> (<code>spiffe://prod.cluster/ns/payments/sa/checkout</code>) inside the SAN
                URI field and rotates them automatically in memory with zero downtime.
              </Callout>
            </>
          ),
          terms: ['PKI', 'X.509 Certificate', 'Root CA / Intermediate CA', 'SAN (Subject Alternative Name)', 'CertificateVerify', 'Mutual TLS (mTLS)', 'SPIFFE / SPIRE'],
          references: [
            {
              label: 'RFC 5280 — Internet X.509 Public Key Infrastructure Certificate and CRL Profile',
              authors: 'D. Cooper, S. Santesson, S. Farrell, S. Boeyen, R. Housley, W. Polk',
              venue: 'IETF',
              year: 2008,
            },
          ],
        },
        {
          id: 'tls13-vs-tls12-handshake',
          title: 'TLS 1.3 (RFC 8446) vs. TLS 1.2 Handshake',
          subtitle: 'Speculative ECDHE key_share cuts crypto setup from 2 RTTs to 1 RTT — and encrypts certificates',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'TLS 1.3 eliminates an entire round-trip by sending an ephemeral X25519 key_share inside ClientHello, making Forward Secrecy mandatory and encrypting the Server Certificate on flight 2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <SequenceDiagram
                title="TLS 1.3 (RFC 8446) 1-RTT Handshake After TCP 3-Way Handshake"
                actors={[
                  { id: 'c13', label: 'TLS 1.3 Client', sublabel: 'Speculative X25519 Share' },
                  { id: 's13', label: 'TLS 1.3 Server', sublabel: 'Encrypted Cert + Finished' },
                ]}
                steps={[
                  {
                    from: 'c13',
                    to: 's13',
                    label: 'ClientHello + Supported Groups + Ephemeral X25519 key_share',
                    cost: '0.5 RTT →',
                    detail:
                      'TLS 1.3 guesses the server supports X25519 (true >99% of the time!) and sends its ephemeral Diffie-Hellman public share immediately in flight 1 — saving an entire round-trip over TLS 1.2!',
                  },
                  {
                    from: 's13',
                    to: 'c13',
                    label: 'ServerHello (key_share) + {EncryptedExtensions, X.509 Cert, CertVerify, Finished}',
                    kind: 'return',
                    cost: '← 1.0 RTT',
                    detail:
                      'Server immediately computes the shared ECDHE secret! Everything in {braces} — including the Server X.509 Certificate chain and CertificateVerify signature — is ALREADY encrypted with the Handshake Secret.',
                  },
                  {
                    from: 'c13',
                    to: 's13',
                    label: '{Finished} + Encrypted HTTP GET /index.html (App Data Leaves Immediately!)',
                    cost: 'App Data @ 1 RTT!',
                    detail:
                      'Client verifies the X.509 chain & CertVerify signature, sends {Finished}, and piggybacks its encrypted HTTP request in the SAME packet!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Legacy TLS 1.2 (2 RTTs After TCP 3WHS)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>RTT 1:</strong> Client sends cipher list only → Server replies with{' '}
                      <strong>cleartext</strong> X.509 Cert &amp; DH params. <strong>RTT 2:</strong> Client sends{' '}
                      <code>ClientKeyExchange</code> + <code>ChangeCipherSpec</code> (allowed static RSA with zero
                      Forward Secrecy!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      TLS 1.3 Gains (1 RTT + Fallback Safety)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Saves 1 full RTT on every cold HTTPS connection (50–150 ms on mobile!), bans static RSA, and
                      encrypts server certificates. If the client guesses the wrong curve,{' '}
                      <code>HelloRetryRequest</code> cleanly falls back to 2 RTTs.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                By combining the cryptographic primitives from Slide 1 (Ephemeral <code>X25519</code> Diffie-Hellman) and
                Slide 2 (<code>X.509</code> + <code>CertificateVerify</code>), <strong>TLS 1.3 (RFC 8446)</strong> cuts
                connection setup in half compared to TLS 1.2.
              </p>
              <Callout kind="invariant" title="Why TLS 1.2 Needed 2 RTTs While TLS 1.3 Needs 1 RTT">
                TLS 1.2 separated <em>algorithm negotiation</em> (RTT 1: &ldquo;what curves/ciphers do you support?&rdquo;)
                from <em>key exchange</em> (RTT 2: sending <code>ClientKeyExchange</code> or an RSA-encrypted premaster
                secret). TLS 1.3 speculatively includes an ephemeral <code>X25519</code> public key share inside{' '}
                <code>ClientHello</code>. Because the server can derive the shared Handshake Secret on arrival of flight 1,
                it immediately encrypts its certificate, signature, and <code>Finished</code> MAC in flight 2!
              </Callout>
              <Callout kind="production" title="What If the Client Guesses the Wrong Key Share Group?">
                If the client sends an <code>X25519</code> key share but a strict server only accepts{' '}
                <code>P-384</code>, the server responds with a <code>HelloRetryRequest</code> asking the client to retry
                with <code>P-384</code> — gracefully falling back to 2 RTTs without breaking compatibility.
              </Callout>
            </>
          ),
          terms: ['TLS 1.3', 'Forward Secrecy', 'ECDHE', 'X25519', 'ClientHello', 'ServerHello', 'HelloRetryRequest', 'X.509 Certificate'],
          references: [
            {
              label: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3',
              authors: 'Eric Rescorla',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'tls13-crypto-record-layer',
          title: 'TLS 1.3 Key Schedule, AEAD Records & Cipher Pruning',
          subtitle: 'Replacing 30 years of fragile crypto combinations with 5 provably sound AEAD suites',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'TLS 1.3 removes all non-AEAD ciphers, static RSA, compression, and renegotiation — leaving only 5 AEAD suites driven by a clean 3-stage HKDF key schedule.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <Tls13KeyScheduleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      All 5 Mandatory AEAD Suites (Encrypt + MAC Atomically)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>AEAD</strong> (Authenticated Encryption with Associated Data) ships just 5 suites:{' '}
                      <code>AES-128-GCM</code>, <code>AES-256-GCM</code> (<strong>GCM</strong> = Galois/Counter Mode,
                      hardware <code>AES-NI</code> on servers), <code>ChaCha20-Poly1305</code> (fast on mobile CPUs),
                      plus 2 IoT suites (<code>AES-128-CCM</code> &amp; <code>CCM-8</code>; <strong>CCM</strong> =
                      Counter with CBC-MAC) — banning <strong>CBC</strong> (Cipher Block Chaining) padding oracles and{' '}
                      <strong>CRIME</strong> (compression side-channel attacks) forever!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      HKDF Transcript Hashing Kills MITM Downgrades
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Both sides hash the <em>entire handshake transcript</em> into{' '}
                      <strong>HKDF (HMAC Key Derivation Function)</strong> and <code>CertificateVerify</code>. Even a
                      single bit flipped by a Man-in-the-Middle trying to downgrade TLS versions causes immediate abort!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                TLS 1.2 allowed dozens of brittle cryptographic combinations (like <strong>CBC</strong> Cipher Block
                Chaining with <strong>MAC-then-Encrypt</strong>, where decrypting before checking the MAC leaked
                padding validity timing) that generated a decade of named CVEs (BEAST, CRIME, BREACH, Lucky13, POODLE,
                FREAK, Logjam, ROBOT). RFC 8446 took a clean-slate approach: decouple key exchange (<code>ECDHE</code>)
                and authentication (RSA-PSS / ECDSA / Ed25519) from the symmetric cipher suite, and permit{' '}
                <strong>only 5 AEAD cipher suites</strong>: <code>TLS_AES_128_GCM_SHA256</code>,{' '}
                <code>TLS_AES_256_GCM_SHA384</code>, <code>TLS_CHACHA20_POLY1305_SHA256</code>, and the two
                constrained-IoT suites <code>TLS_AES_128_CCM_SHA256</code> / <code>TLS_AES_128_CCM_8_SHA256</code>.
              </p>
              <p>
                <strong>HKDF (HMAC-based Key Derivation Function, RFC 5869)</strong> cleanly separates keys across three
                epochs (<code>Early Secret</code> from an optional resumed <strong>PSK</strong> / Pre-Shared Key,{' '}
                <code>Handshake Secret</code> from ECDHE, and <code>Master Secret</code>), each cryptographically bound
                to the SHA-256/SHA-384 hash of all handshake messages exchanged up to that point. Furthermore, TLS 1.3
                embeds a downgrade sentinel in the last 8 bytes of <code>ServerHello.random</code> whenever a TLS
                1.3-capable server negotiates TLS 1.2, letting clients detect active MITM version downgrades.
              </p>
              <Callout kind="production" title="Middlebox Compatibility Mode (Why TLS 1.3 Says 0x0303 on the Wire)">
                During TLS 1.3 standardization, field experiments revealed that ~4–5% of enterprise firewalls dropped
                packets whose outer record version was <code>0x0304</code> (TLS 1.3). To survive ossified middleboxes,
                RFC 8446 freezes the outer wire header at <code>0x0303</code> (TLS 1.2), puts the real version inside
                the <code>supported_versions</code> extension, and optionally sends a dummy{' '}
                <code>ChangeCipherSpec</code> record!
              </Callout>
            </>
          ),
          terms: ['AEAD', 'AES-GCM', 'ChaCha20-Poly1305', 'AES-CCM', 'HKDF', 'AAD', 'Downgrade Sentinel'],
          references: [
            {
              label: 'RFC 8446 §7 — Cryptographic Computations (HKDF Key Schedule)',
              authors: 'Eric Rescorla',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'tls-pki-acme-ct-revocation',
          title: 'TLS PKI in Production: X.509 Chains, ACME, Certificate Transparency & Revocation',
          subtitle: 'Automated 90-day certs (RFC 8555), public audit logs (RFC 9162), OCSP Stapling vs. CRLite, and CA failures',
          tag: 'SOTA',
          fragments: 3,
          takeaway:
            'Production HTTPS security relies on automated ACME issuance gated by DNS CAA, public Certificate Transparency logs that expose rogue CAs, and scalable revocation (OCSP Stapling → CRLite + short-lived certs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <TlsPkiProductionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      ACME (RFC 8555) &amp; DNS CAA
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Let&apos;s Encrypt</strong> popularized <strong>ACME</strong> (Automatic Certificate
                      Management Environment) using automated <code>HTTP-01</code> / <code>DNS-01</code> challenges.
                      Domain owners add DNS <strong><code>CAA</code></strong> (Certification Authority Authorization)
                      records restricting which CAs are allowed to issue certs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Certificate Transparency (RFC 9162)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      After the <strong>DigiNotar (2011)</strong> hack issued rogue <code>*.google.com</code> certs,
                      browsers mandated <strong>CT</strong> (Certificate Transparency): every trusted cert must be logged
                      in public append-only Merkle trees returning signed <strong>SCT</strong> (Signed Certificate
                      Timestamp) proofs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Revocation &amp; DST Root X3 (2021)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Live browser <strong>OCSP</strong> (Online Certificate Status Protocol) checks leaked browsing
                      history &amp; soft-failed; <strong>OCSP Stapling</strong> &amp; Firefox&apos;s <strong>CRLite</strong>{' '}
                      Bloom cascades fix this. Root expiries (<strong>DST Root X3, Sept 2021</strong>) still break
                      unpatched OpenSSL/IoT!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Running HTTPS at Internet scale turns PKI from static math into a distributed systems lifecycle problem:
                issuing billions of certificates, catching compromised CAs, revoking leaked keys, and rotating expiring
                root trust anchors without breaking older clients.
              </p>
              <ul>
                <li>
                  <strong>ACME (RFC 8555) &amp; CAA (RFC 8659):</strong> Before Let&apos;s Encrypt launched in 2015,
                  renewing TLS certs was a manual ticket process — leading to frequent high-profile expired-cert outages.
                  ACME automates domain validation and renewal every 60 days (for 90-day certs, moving toward 47-day
                  maximums industry-wide). Publishing a DNS <code>CAA</code> (Certification Authority Authorization)
                  record prevents any other CA among the ~100 trusted roots from issuing a cert for your domain.
                </li>
                <li>
                  <strong>Certificate Transparency (RFC 9162):</strong> In 2011, attackers compromised Dutch CA{' '}
                  <strong>DigiNotar</strong> and silently minted valid wildcard certs for <code>*.google.com</code> used
                  to intercept Iranian users. CT makes silent misissuance impossible: Chrome and Safari refuse any leaf
                  cert lacking 2+ cryptographic <code>SCT</code> (Signed Certificate Timestamp) promises from independent
                  public Merkle logs.
                </li>
                <li>
                  <strong>Revocation (OCSP Stapling vs. CRLite) &amp; DST Root X3 (2021):</strong> Online OCSP queries
                  from browsers added latency, leaked every visited site to the CA, and had to &ldquo;soft-fail&rdquo;
                  open when CA responders went down. <strong>OCSP Stapling</strong> lets the web server cache and staple
                  the CA&apos;s signed status into the TLS handshake; modern browsers go further with{' '}
                  <strong>CRLite</strong> (pushing compressed ~1 MB Bloom-filter revocation cascades) and ultra-short-lived
                  certs (Let&apos;s Encrypt retired OCSP in 2025 in favor of CRLs + short-lived certs). On{' '}
                  <strong>September 30, 2021</strong>, Let&apos;s Encrypt&apos;s legacy cross-signing root{' '}
                  <strong>DST Root X3</strong> expired — breaking millions of unpatched OpenSSL 1.0.2 servers and older
                  IoT/embedded devices whose trust stores lacked <code>ISRG Root X1</code>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Historical TLS Implementation Pitfall: Heartbleed (CVE-2014-0160) — Cross-Link to Arch Ch 10">
                Even mathematically sound cryptography collapses under memory-safety bugs! In 2014,{' '}
                <strong>Heartbleed (CVE-2014-0160)</strong> hit OpenSSL&apos;s TLS Heartbeat extension (RFC 6520): a
                missing bounds check trusted the attacker&apos;s claimed payload length and called <code>memcpy()</code>{' '}
                to echo back up to <strong>64 KiB of adjacent server heap memory</strong> — leaking live session cookies
                and TLS leaf private keys, forcing mass global certificate revocation! Hardware defenses like{' '}
                <strong>ARM MTE (Memory Tagging Extension)</strong> attach 4-bit tags to every pointer and 16-byte
                memory granule so out-of-bounds reads or use-after-free accesses trap immediately in silicon, while
                memory-safe TLS libraries like <strong>Rustls</strong> enforce strict bounds checks at compile and run
                time so <code>memcpy()</code> can never over-read adjacent heap memory (covered in depth in{' '}
                <strong>Computer Architecture Chapter 10</strong>).
              </Callout>
            </>
          ),
          terms: ['ACME (RFC 8555)', 'CAA DNS Record', 'Certificate Transparency (RFC 9162)', 'DigiNotar (2011)', 'OCSP Stapling', 'CRLite', 'DST Root X3 (2021)', 'Heartbleed (CVE-2014-0160)'],
          references: [
            {
              label: 'RFC 8555 — Automatic Certificate Management Environment (ACME)',
              authors: 'Richard Barnes, Jacob Hoffman-Andrews, Daniel McCarney, James Kasten',
              venue: 'IETF',
              year: 2019,
            },
            {
              label: 'RFC 9162 — Certificate Transparency Version 2.0',
              authors: 'Ben Laurie, Eran Messeri, Rob Stradling',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'tls13-0rtt-replay-hazard',
          title: '0-RTT Early Data & The Replay Attack Hazard',
          subtitle: 'Why idempotent GETs fly at 0 RTT while POST /transfer must NEVER accept 0-RTT',
          tag: 'Mechanism',
          fragments: 3,
          takeaway:
            'Because 0-RTT Early Data uses a resumed PSK before the server sends a fresh random nonce, an on-path attacker can replay the encrypted flight — so non-idempotent requests MUST be rejected with HTTP 425 Too Early.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ZeroRttReplaySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How 0-RTT Works (Resumed PSK)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      On repeat visits, the client reuses a saved <strong>Pre-Shared Key (PSK / Session Ticket)</strong>{' '}
                      to send encrypted idempotent <code>GET</code> / <code>HEAD</code> data alongside{' '}
                      <code>ClientHello</code> — saving 1 full RTT!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Replay Beats Local Strike Caches
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Without a fresh server <strong>nonce</strong> (random challenge), an attacker can replay raw
                      ciphertext of <code>POST /transfer</code> to another Anycast POP, bypassing single-node
                      anti-replay <strong>strike caches</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Server Defense (RFC 8470)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Edge proxy injects <code>Early-Data: 1</code> toward origin; backend rejects state-mutating routes
                      with <strong><code>HTTP 425 Too Early</code></strong>, forcing the client to retry after 1-RTT
                      handshake completes!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On a repeat visit to a server, TLS 1.3 allows the client to reuse a <strong>Session Ticket</strong>{' '}
                (Pre-Shared Key, <code>PSK</code>) issued during the previous connection. The client derives{' '}
                <code>Early Secret</code> traffic keys from that PSK and sends encrypted HTTP data right alongside{' '}
                <code>ClientHello</code> — achieving <strong>0-RTT application data</strong>!
              </p>
              <Callout kind="invariant" title="Why Replay Is Mathematically Unavoidable in 0-RTT">
                In a 1-RTT handshake, the server injects a fresh 256-bit random nonce (<code>ServerHello.random</code>){' '}
                and a fresh ephemeral ECDHE key before accepting any application data, guaranteeing uniqueness. In
                0-RTT, the client speaks first <em>without any live input from the server</em>. Therefore, an on-path
                attacker (a rogue Wi-Fi hotspot or BGP hijacker) can simply duplicate the client&apos;s raw encrypted
                first packet and re-inject it — and the server&apos;s AEAD decryption will validate it as 100% authentic!
              </Callout>
              <Callout kind="production" title="STEK Rotation & Why Strike Registers Fail at Global Anycast Scale">
                Single-server deployments can mitigate replay with a short-lived in-memory <strong>strike register</strong>{' '}
                (Bloom filter recording seen <code>ClientHello</code> binders within a 10-second ticket-age window).
                However, global CDNs (Cloudflare, Fastly, Google) run hundreds of Anycast POPs sharing the same{' '}
                <strong>STEK (Session Ticket Encryption Key)</strong>: synchronizing an anti-replay cache across
                continents in 5 ms is impossible! Operations teams must also <strong>rotate STEKs automatically every
                1–4 hours</strong> (retaining only the prior key briefly to decrypt in-flight tickets) — keeping one
                static STEK for months destroys Forward Secrecy across all cached sessions if one POP&apos;s RAM leaks.
                Always restrict 0-RTT to safe idempotent <code>GET</code> requests and tag upstream requests with{' '}
                <code>Early-Data: 1</code> (RFC 8470).
              </Callout>
            </>
          ),
          terms: ['0-RTT Early Data', 'Session Ticket (PSK)', 'Replay Attack', 'Strike Register', 'Idempotency', '425 Too Early', 'Early-Data Header'],
          references: [
            {
              label: 'RFC 8446 §2.3 & §8 — Zero-RTT Data & Replay Protection',
              authors: 'Eric Rescorla',
              venue: 'IETF',
              year: 2018,
            },
            {
              label: 'RFC 8470 — Using Early Data in HTTP (425 Too Early)',
              authors: 'Martin Thomson, Mark Nottingham, Willy Tarreau',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'tls13-ech-sni-privacy',
          title: 'Encrypted Client Hello (ECH): Closing the Plaintext SNI Leak',
          subtitle: 'Hiding target hostnames from ISPs and firewalls via DNS HTTPS records and HPKE envelopes',
          tag: 'SOTA',
          fragments: 2,
          takeaway:
            'Even with DoH and TLS 1.3 encrypted certificates, plaintext SNI leaked every visited hostname — ECH seals the real ClientHelloInner with an HPKE key fetched from DNS HTTPS records.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <EchEnvelopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why SNI Was the Last Unencrypted Leak
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Multi-tenant CDNs host millions of domains on one Anycast IP, so TLS clients sent{' '}
                      <strong>SNI (Server Name Indication)</strong> in cleartext inside <code>ClientHello</code> to pick
                      the right X.509 cert — letting ISPs log or block sites despite DoH!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How ECH + DNS HTTPS RR Solve It
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      The browser fetches the CDN&apos;s <strong>HPKE (Hybrid Public Key Encryption)</strong> key from
                      DNS <code>HTTPS</code> records (§6.1.1), puts a shared public front door (
                      <code>cloudflare-ech.com</code>) in <code>ClientHelloOuter</code>, and encrypts the real SNI inside!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Encrypted Client Hello (ECH)</strong> closes TLS 1.3&apos;s final plaintext domain leak. Even
                after DoH/DoT encrypted DNS queries and TLS 1.3 encrypted server certificates, the cleartext{' '}
                <strong>SNI (Server Name Indication)</strong> remained visible to passive ISP sniffers and firewalls.
                Walk through the two panels of the diagram above step by step:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (Standard TLS 1.3 SNI Leak):</strong> Multi-tenant CDNs host millions of domains on
                  one Anycast IP, so clients sent <code>SNI = &quot;secret.example.org&quot;</code> in cleartext inside{' '}
                  <code>ClientHello</code> so the CDN knew which X.509 certificate to present — letting any on-path
                  firewall inspect or block the target domain.
                </li>
                <li>
                  <strong>DNS HTTPS Key Fetch (Before Handshake):</strong> Alongside resolving <code>A</code>/<code>AAAA</code>,
                  the browser fetches the CDN&apos;s ECH configuration and{' '}
                  <strong>HPKE (Hybrid Public Key Encryption, RFC 9180)</strong> public key from the DNS{' '}
                  <code>HTTPS</code> record (Type 65, Section 6.1.1).
                </li>
                <li>
                  <strong>Right Panel (<code>ClientHelloOuter</code> vs. <code>ClientHelloInner</code>):</strong> The
                  browser splits the handshake into two nested messages: <code>ClientHelloOuter</code> carries an
                  innocuous shared CDN front-door name (<code>Public SNI = &quot;cloudflare-ech.com&quot;</code>),
                  while the real <code>ClientHelloInner</code> (containing <code>SNI = &quot;secret.example.org&quot;</code>{' '}
                  and true ALPN/extensions) is sealed inside an HPKE-encrypted envelope.
                </li>
                <li>
                  <strong>Edge Decryption &amp; Fallback:</strong> The CDN edge decrypts <code>ClientHelloInner</code>{' '}
                  with its private HPKE key and completes the TLS handshake for <code>secret.example.org</code>. If keys
                  were rotated mid-cache, the server completes the outer handshake cleanly and pushes fresh ECH retry
                  configs to the browser!
                </li>
              </ol>
              <Callout kind="invariant" title="Shared Anonymity Sets Make Censorship Costly">
                Because millions of domains behind a major CDN share the same <code>ClientHelloOuter</code> public name,
                an eavesdropper sees only the shared CDN front door — forcing censors either to allow the traffic or to
                block the entire CDN!
              </Callout>
            </>
          ),
          terms: ['SNI (Server Name Indication)', 'Encrypted Client Hello (ECH)', 'HPKE (RFC 9180)', 'ClientHelloOuter / Inner'],
          references: [
            {
              label: 'IETF TLS Working Group — TLS Encrypted Client Hello (draft-ietf-tls-esni)',
              authors: 'Eric Rescorla, Kazuho Oku, Nick Sullivan, Christopher A. Wood',
              venue: 'IETF',
              year: 2025,
            },
            {
              label: 'RFC 9180 — Hybrid Public Key Encryption (HPKE)',
              authors: 'Richard Barnes, Karthikeyan Bhargavan, Benjamin Lipp, Christopher A. Wood',
              venue: 'IETF',
              year: 2022,
            },
          ],
        },
        {
          id: 'tls13-pqc-mlkem',
          title: 'Post-Quantum TLS: Hybrid X25519MLKEM768 & The MTU Cliff',
          subtitle: 'Defeating "Harvest Now, Decrypt Later" (NIST FIPS 203) without breaking single-segment firewalls',
          tag: 'SOTA',
          fragments: 2,
          takeaway:
            'Hybrid X25519MLKEM768 (NIST FIPS 203) protects today’s traffic from future quantum Shor’s attacks — but pushes full ClientHello size to ~1,780 B, crossing the 1,460 B TCP MSS cliff into 2 segments!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <MetricChart
                title="Total TLS 1.3 ClientHello Wire Size vs. Single-Packet Network Limits"
                defaultScale="linear"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'Classical X25519 ClientHello',
                    sublabel: '32 B ECDHE key share + extensions — fits easily in 1 packet',
                    value: 280,
                    displayValue: '~280 B',
                    tone: 'accent',
                  },
                  {
                    label: 'QUIC Initial Packet Floor (preview §6.2.2)',
                    sublabel: 'RFC 9000 (encrypted, multi-stream UDP transport powering HTTP/3) min Initial payload',
                    value: 1200,
                    displayValue: '1,200 B',
                    tone: 'warn',
                  },
                  {
                    label: 'Standard Ethernet TCP MSS',
                    sublabel: '1,500 B MTU − 40 B IP/TCP header — 1-segment boundary',
                    value: 1460,
                    displayValue: '1,460 B',
                    tone: 'ok',
                  },
                  {
                    label: 'X25519MLKEM768 + ECH ClientHello',
                    sublabel: '32 B X25519 + 1,184 B ML-KEM-768 + ECH/ext → SPLITS ACROSS 2 SEGMENTS!',
                    value: 1780,
                    displayValue: '~1,780 B',
                    tone: 'danger',
                  },
                ]}
                footnote="ML-KEM-768 adds 1,184 B to ClientHello (and 1,088 B ciphertext to ServerHello), crossing both the 1,200 B QUIC floor and 1,460 B Ethernet TCP MSS!"
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Hybrid (Classical + Lattice ML-KEM-768)?
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Adversaries record TLS traffic today (<strong>Harvest Now, Decrypt Later</strong>) to break{' '}
                      <code>X25519</code> with future quantum <strong>Shor&apos;s Algorithm</strong>. Combining{' '}
                      <code>X25519</code> + lattice-based <strong>ML-KEM-768</strong> (<strong>Module-Lattice Key
                      Encapsulation Mechanism</strong>, NIST FIPS 203 post-quantum standard) stays safe if <em>either</em>{' '}
                      problem holds!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="keep">
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2024 DPI Firewall Hangs &amp; Live CLI
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      When Chrome &amp; Cloudflare enabled <code>X25519MLKEM768</code>, legacy{' '}
                      <strong>DPI (Deep Packet Inspection)</strong> firewalls buffering only TCP segment #1 reset or
                      hung handshakes. Verify live:{' '}
                      <code>openssl s_client -connect host:443 -tls1_3 -alpn h2 -servername host -status</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Post-Quantum Hybrid Key Exchange (<code>X25519MLKEM768</code>):</strong> Even though a
                cryptographically relevant quantum computer does not yet exist, state-level adversaries already practice{' '}
                <strong>&ldquo;Harvest Now, Decrypt Later&rdquo; (HNDL)</strong> — storing encrypted TLS traffic today
                to decrypt years later using <strong>Shor&apos;s Algorithm</strong> (which breaks RSA and elliptic-curve
                Diffie-Hellman in polynomial time).
              </p>
              <p>
                In August 2024, NIST standardized <strong>FIPS 203 (ML-KEM, formerly Kyber)</strong>, a Key Encapsulation
                Mechanism built on the quantum-resistant <strong>Module Learning With Errors (Module-LWE)</strong>{' '}
                lattice problem. Chrome, Firefox, Cloudflare, and AWS now negotiate hybrid{' '}
                <code>X25519MLKEM768</code> by default — concatenating both shared secrets into TLS 1.3&apos;s HKDF key
                schedule so secrecy holds even if a future classical math breakthrough weakens lattices!
              </p>
              <Callout kind="pitfall" title="The 1.2 KB Post-Quantum MTU Cliff & Middlebox DPI Hangs">
                A classical <code>X25519</code> public key is just <strong>32 bytes</strong>, so an entire TLS 1.3{' '}
                <code>ClientHello</code> (~250–300 B) easily fit inside one 1,460-byte TCP segment. Adding{' '}
                <code>ML-KEM-768</code> injects <strong>1,184 bytes</strong> into <code>ClientHello</code> (and{' '}
                <strong>1,088 bytes</strong> of ciphertext into <code>ServerHello</code>), pushing total{' '}
                <code>ClientHello</code> size to <strong>~1,650–1,900 bytes</strong> — spanning 2 TCP segments (or 2
                QUIC Initial packets, Sec 6.2.2). During Chrome &amp; Cloudflare&apos;s 2024 rollout, legacy{' '}
                <strong>DPI (Deep Packet Inspection) middleboxes</strong> and enterprise firewalls that only buffered
                TCP packet #1 to parse SNI silently hung or reset multi-segment PQ handshakes!
              </Callout>
            </>
          ),
          terms: ['Harvest Now Decrypt Later', 'Shor’s Algorithm', 'ML-KEM-768', 'X25519MLKEM768', 'NIST FIPS 203', 'Module-LWE', 'TCP MSS Fragmentation'],
          references: [
            {
              label: 'NIST FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard (ML-KEM)',
              authors: 'National Institute of Standards and Technology',
              venue: 'NIST',
              year: 2024,
            },
          ],
        },
        {
          id: 'tls13-check-question',
          title: 'Retrieval Check: 0-RTT Duplicate Charges & Post-Quantum Rollout',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An API gateway team enables TLS 1.3 0-RTT across their global Anycast edge to speed up mobile checkout. Within hours, customers on flaky hotel Wi-Fi report duplicate credit-card charges on POST /api/v1/charge — even though TLS 1.3 AES-256-GCM authentication tags verified cleanly on every request."
              prompt="Why did AEAD authentication NOT stop the duplicate charges, and what is the correct protocol-level fix?"
              options={[
                {
                  id: 'a',
                  label: 'AES-256-GCM lacks Forward Secrecy; upgrading the cipher suite to X25519MLKEM768 blocks 0-RTT packet replays',
                  detail: '0-RTT uses a resumed PSK before any ECDHE or ML-KEM exchange completes.',
                },
                {
                  id: 'b',
                  label: '0-RTT lacks a fresh ServerHello nonce, enabling cross-POP replay — block 0-RTT or return HTTP 425 Too Early',
                  detail: 'AEAD verifies integrity & authenticity of a packet, NOT freshness against a replayed 0-RTT flight.',
                },
                {
                  id: 'c',
                  label: 'Plaintext SNI let hotel Wi-Fi routers mutate the POST body; enabling ECH prevents duplicate charge retries',
                  detail: 'AEAD already prevents modifying the POST body; replay requires zero decryption or modification.',
                },
                {
                  id: 'd',
                  label: 'TLS 1.3 switches checkout sessions to UDP, causing unacknowledged datagrams to trigger duplicate POST calls',
                  detail: 'TLS 1.3 over TCP is equally vulnerable to 0-RTT replay when an attacker or middlebox replays the TCP+0-RTT flight.',
                },
              ]}
              correctId="b"
              explanation="AEAD (AES-256-GCM) guarantees that a message was genuinely created by the client and never modified — it does NOT prevent an attacker (or an aggressive mobile proxy retrying a packet) from replaying the exact same valid 0-RTT flight to another Anycast POP! Because 0-RTT lacks a fresh ServerHello nonce, gateways must tag early requests with Early-Data: 1 and either refuse 0-RTT for non-idempotent methods (POST/PUT/DELETE) or respond with HTTP 425 Too Early (RFC 8470)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>B</strong> is the only mechanism that explains both the valid AEAD tag and the
                duplicate charges:
              </p>
              <ol>
                <li>
                  <strong>Why AEAD Passed on Every Duplicate Charge:</strong> <code>AES-256-GCM</code> guarantees{' '}
                  <em>integrity and origin</em> (the client really generated that ciphertext under its resumed PSK), NOT{' '}
                  <em>freshness</em>. Because 0-RTT sends early data before the server supplies a fresh{' '}
                  <code>ServerHello.random</code> nonce, an attacker — or an aggressive hotel Wi-Fi proxy retrying an
                  unacknowledged packet — can copy and replay the exact bytes, and AEAD decryption succeeds 100%!
                </li>
                <li>
                  <strong>Why Anycast Defeats Strike Registers:</strong> Even if Edge POP A caches seen tickets in an
                  in-memory strike register, routing a replayed copy to Edge POP B bypasses POP A&apos;s local memory.
                </li>
                <li>
                  <strong>Why the Other Options Fail:</strong> Neither <code>X25519MLKEM768</code> (<strong>A</strong>)
                  nor <code>ECH</code> (<strong>C</strong>) runs in time to stop a resumed 0-RTT PSK replay, and TLS 1.3
                  over TCP is just as vulnerable as QUIC (<strong>D</strong>).
                </li>
              </ol>
              <Callout kind="production" title="Layered Payment API Defense">
                Tag 0-RTT requests with <code>Early-Data: 1</code>, reject non-idempotent routes (<code>POST</code>/
                <code>PUT</code>/<code>DELETE</code>) with <strong><code>HTTP 425 Too Early</code></strong> (RFC 8470),
                and ALWAYS enforce application-level <strong>idempotency keys</strong> (e.g.,{' '}
                <code>Idempotency-Key: uuid</code>) so normal client timeout retries can never double-charge a user!
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
