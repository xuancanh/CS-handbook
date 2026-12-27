# Computer Networks — Graduate & Staff/Principal Curriculum Blueprint

> **Design Bar:** Built from first principles for rusty Staff/Principal engineers and graduate CS students. Every chapter enforces **strict prerequisite closure** (zero undefined forward jargon), **4–6 slide foundational concept ramps** with concrete worked math/examples before protocol internals, bespoke GSAP/React interactive labs, and explicit bridges to **Linux networking, Kubernetes/Cilium, Cloud VPCs, HFT ultra-low-latency feeds, AI GPU RoCEv2 fabrics, and DDoS/Zero-Trust security**.

---

## Causal Dependency Map

```
Ch 1: Network Foundations, Packet Switching & Layering (Delay anatomy, BDP, End-to-End)
  └─▶ Ch 2: Link Layer, Ethernet, Switching & Wi-Fi (CRC, MAC, ARP, VLANs, STP, CSMA/CA)
        └─▶ Ch 3: IP, CIDR Subnetting, OSPF & BGP Routing (LPM, PMTUD, NAT, BGP/RPKI)
              └─▶ Ch 4: Transport Layer: UDP, TCP State Machine & Reliability (ARQ, 3WHS, SACK)
                    └─▶ Ch 5: Congestion Control: AIMD, CUBIC, BBR & ECN (Bufferbloat, AQM, DCTCP)
                          └─▶ Ch 6: DNS, TLS 1.3, HTTP/2 & QUIC (HTTP/3) (Resolution, HoL, Migration)
                                └─▶ Ch 7: Datacenter Fabrics, Load Balancing & Cloud VPCs (Clos, DSR, VXLAN/EVPN, RoCE)
                                      └─▶ Ch 8: Software-Defined Networking (SDN) & Programmable Data Planes (OpenFlow, OVS/OVN, B4, P4)
                                            ├─▶ Ch 9: Network Security, DDoS Defense & Production Forensics (Capstone + Outages)
                                            └─▶ Ch 10: RPC Wire Protocols, Real-Time WebRTC, CDN Edge & 5G/LEO Networks (Frontier)
```

---

## Chapter 1: Network Foundations, Packet Switching & Layering (`src/content/net/01-foundations`)
- **Prerequisites:** Basic programming and binary/bytes intuition. Zero networking jargon assumed.
- **Topic 1.1 — Packet Switching & The 5-Layer Stack (`Concept`):** Circuit vs. packet switching (statistical multiplexing math); Encapsulation across App → Transport → Network → Link → Physical; End-to-End Principle (Saltzer, Reed & Clark 1984).
- **Topic 1.2 — Delay Anatomy & Bandwidth–Delay Product (`Concept` → `Mechanism`):** Transmission, Propagation, Queueing, and Processing delay with worked fiber-link math; Little's Law & Bandwidth–Delay Product (BDP); **Interactive Lab: `PacketDelayBdpLab`**.

## Chapter 2: Link Layer, Ethernet, Switching & Wi-Fi (`src/content/net/02-link-layer-ethernet`)
- **Prerequisites:** Chapter 1 (packets, framing intuition, bits/bytes, 5-layer stack).
- **Topic 2.1 — Framing, Error Detection, Ethernet & ARP (`Concept` → `Mechanism`):** Framing & CRC-32 error detection; Ethernet II header (`BitField`) & MAC addresses; ARP resolution, Gratuitous ARP & ARP Spoofing; **Interactive Lab: `SwitchArpLearningLab`**.
- **Topic 2.2 — L2 Switching, VLANs, STP & Wireless (`Mechanism` → `Internals`):** Self-learning switch forwarding tables; broadcast storms & Spanning Tree Protocol (STP / RSTP); 802.1Q VLAN tagging; Wi-Fi CSMA/CA, hidden terminal problem & Wi-Fi 6/7 OFDMA.

## Chapter 3: IP, CIDR Subnetting, OSPF & BGP Routing (`src/content/net/03-ip-routing-bgp`)
- **Prerequisites:** Chapters 1–2 (Ethernet frames, MAC addresses, ARP, L2 switches).
- **Topic 3.1 — IP, CIDR, Longest Prefix Match & NAT (`Concept` → `Mechanism`):** Why L2 doesn't scale globally; IPv4 & IPv6 headers (`BitField`); worked CIDR subnetting & Longest Prefix Match (LPM); MTU fragmentation, PMTUD & ICMP blackholes; NAT/CGNAT & STUN/TURN/ICE.
- **Topic 3.2 — Intra-Domain Routing & Internet BGP (`Mechanism` → `Internals` → `SOTA`):** Distance Vector (Bellman–Ford, Count-to-Infinity) vs. Link-State (OSPF / Dijkstra); BGP-4 (ASNs, eBGP/iBGP, Gao–Rexford policy, decision process); BGP Hijacking, Route Leaks & RPKI/ROA; **Interactive Lab: `BgpLongestPrefixLab`**.

## Chapter 4: Transport Layer — UDP, TCP & Reliable Delivery (`src/content/net/04-udp-tcp-reliability`)
- **Prerequisites:** Chapters 1–3 (IP packets, best-effort drop/reorder, RTT, BDP, MTU).
- **Topic 4.1 — Ports, UDP & Sliding-Window ARQ (`Concept` → `Mechanism`):** Multiplexing via 5-tuple; UDP header & use cases; building reliable delivery (Stop-and-Wait → Go-Back-N → Selective Repeat); **Interactive Lab: `TcpSlidingWindowLab`**.
- **Topic 4.2 — TCP State Machine, Flow Control & Loss Recovery (`Mechanism` → `Internals` → `SOTA`):** TCP header (`BitField`); 3-Way Handshake, ISN randomization & SYN Cookies; 4-Way Teardown & `TIME_WAIT` (2 MSL); `rwnd` flow control, Window Scaling & Jacobson/Karels RTO; Fast Retransmit, SACK & RACK-TLP (RFC 8985); Nagle + Delayed ACK 40 ms trap (`TCP_NODELAY`).

## Chapter 5: Congestion Control — AIMD, CUBIC, BBR & ECN (`src/content/net/05-congestion-control`)
- **Prerequisites:** Chapters 1–4 (TCP sliding window, `rwnd`, RTT, BDP, packet loss).
- **Topic 5.1 — Congestion Collapse, AIMD & Classic TCP (`Concept` → `Mechanism`):** Flow control vs. congestion control; 1986 Congestion Collapse; Chiu–Jain AIMD phase plot (fairness + efficiency); Slow Start, Congestion Avoidance & Fast Recovery (Reno / NewReno).
- **Topic 5.2 — Bufferbloat, CUBIC, BBR & Datacenter CC (`Mechanism` → `Internals` → `SOTA`):** Bufferbloat, CoDel / FQ-CoDel & ECN; Linux default TCP CUBIC; Google BBR v1/v2/v3 (Kleinrock's operating point, `BtlBw` × `RTprop` pacing); **Interactive Lab: `CongestionControlLab`**; Datacenter DCTCP, TIMELY & Swift.

## Chapter 6: DNS, TLS 1.3, HTTP/2 & QUIC (HTTP/3) (`src/content/net/06-dns-http-quic`)
- **Prerequisites:** Chapters 1–5 (IP/Anycast, UDP, TCP 3WHS, Head-of-Line blocking, Congestion Control).
- **Topic 6.1 — DNS Architecture & TLS 1.3 Transport Security (`Concept` → `Mechanism`):** DNS recursive/authoritative hierarchy, record types, TTL/negative caching, Anycast, DNSSEC & DoH/DoT; TLS 1.3 1-RTT ECDHE handshake, Forward Secrecy, 0-RTT replay hazards, Encrypted Client Hello (ECH) & Post-Quantum Hybrid Key Exchange (`X25519MLKEM768`).
- **Topic 6.2 — HTTP/1.1 → HTTP/2 → QUIC (HTTP/3) (`Mechanism` → `Internals` → `SOTA`):** HTTP/1.1 pipelining limits; HTTP/2 binary frames, multiplexing & HPACK vs. TCP Head-of-Line blocking; QUIC / HTTP/3 (RFC 9000: UDP transport, merged 1-RTT crypto handshake, independent streams, Connection ID Migration, QPACK, UDP GSO, WebTransport & MASQUE proxying); **Interactive Lab: `HttpQuicHolLab`**.

## Chapter 7: Datacenter Fabrics, Load Balancing & Cloud VPCs (`src/content/net/07-datacenter-cloud-networking`)
- **Prerequisites:** Chapters 1–6 (Ethernet/L2, IP/BGP, TCP/QUIC, BBR/DCTCP).
- **Topic 7.1 — Clos Fabrics, ECMP & L4/L7 Load Balancing (`Concept` → `Mechanism`):** Clos / Leaf-Spine Fat-Tree bisection bandwidth (Al-Fares et al., SIGCOMM 2008); ECMP 5-tuple hashing & elephant-flow collisions; Anycast + Maglev / L4 Direct Server Return (DSR) vs. L7 Reverse Proxies (Envoy, Kubernetes Gateway API); **Interactive Lab: `ClosEcmpLoadBalancerLab`**.
- **Topic 7.2 — Cloud Overlays, SDN Handoff, AI GPU Fabrics & Kernel Bypass (`Internals` → `SOTA`):** VXLAN/Geneve VPC overlays, SmartNICs/DPUs (AWS Nitro, NVIDIA BlueField) & MTU pitfalls; SDN Control/Data Plane architectural handoff → Ch 8 (`10-sdn-programmable-dataplanes`); eBPF/XDP & Kubernetes Cilium socket-level LB/DSR; AI Training Fabrics (Rail-Optimized Clos, InfiniBand vs. RoCEv2, PFC deadlock hazards, Spectrum-X & Ultra Ethernet Consortium [UEC] packet spraying).

## Chapter 8: Software-Defined Networking (SDN) & Programmable Data Planes (`src/content/net/10-sdn-programmable-dataplanes`)
- **Prerequisites:** Chapters 1–7 (L2/L3 switching & routing, Clos fabrics, VXLAN/EVPN overlays).
- **Topic 8.1 — SDN Architecture, OpenFlow & Distributed Controllers (`Concept` → `Mechanism`):** Control-plane vs. data-plane decoupling; Southbound (`OpenFlow`, `P4Runtime`, `gNMI`/`NETCONF`, `OVSDB`) & Northbound APIs; OpenFlow Match–Action TCAM flow tables vs. reactive rule explosion; Distributed SDN Controllers (`ONOS`, `OpenDaylight`, `OVN` Raft-replicated NIB, split-brain & data-plane survivability).
- **Topic 8.2 — Virtual Switches, WAN Traffic Engineering & P4 Programmable Pipelines (`Internals` → `SOTA`):** Open vSwitch (`OVS`) kernel Megaflow cache vs. `OVS-DPDK` vs. SmartNIC/DPU `TC flower` offload; SDN WAN Traffic Engineering (`Google B4`, `Microsoft SWAN` multi-commodity LP); Cloud VPC SDN (`Andromeda`, `Nitro`); Programmable Data Planes (`RMT`/`PISA`/`P4` + `INT`) and Formal Verification (`HSA`, `VeriFlow`, `Batfish`); **Interactive Lab: `SdnPipelineAndTeLab`**.

## Chapter 9: Network Security, DDoS Defense & Production Forensics (`src/content/net/08-network-security-observability`)
- **Prerequisites:** Chapters 1–8 (full L2–L7, datacenter & SDN stack).
- **Topic 9.1 — Packet Attacks, Firewalls, Zero Trust & WireGuard (`Mechanism` → `Internals`):** SYN floods, DNS/NTP amplification, BGP hijacks & L7 Slowloris; eBPF/XDP line-rate 100 Gbps DDoS scrubbing; Stateful Firewalls & Linux `nf_conntrack` exhaustion; mTLS / SPIFFE-SPIRE Zero-Trust workload identity & WireGuard (Noise Protocol, stateless cookies).
- **Topic 9.2 — Staff/Principal Network Forensics Playbook (`Internals` → `SOTA`):** `tcpdump`/Wireshark, `ss -ti` (`cwnd`/`rtt`/`retrans`), `mtr` ICMP rate-limit traps, `ethtool -S` ring drops, `nstat` TCP MIBs, HFT multicast/Solarflare tuning, **Famous Internet Outage Postmortems** (Meta Oct 2021 BGP+DNS, Cloudflare June 2022, Mirai/Dyn 2016, Verizon 2019); **Interactive Lab: `NetworkForensicsLab`**.

## Chapter 10: RPC Wire Protocols, Real-Time WebRTC, CDN Edge & 5G/LEO Networks (`src/content/net/09-realtime-rpc-edge-satellite`)
- **Prerequisites:** Chapters 1–9 (full L2–L7, SDN, NAT/ICE intro, HTTP/2, QUIC, BBR, Anycast, Clos/VXLAN).
- **Topic 10.1 — gRPC, HTTP/2 Multiplexing Traps & Zero-Copy Wire Formats (`Mechanism` → `Internals`):** gRPC framing over HTTP/2, why L4 load balancers pin HTTP/2 connections (requiring L7/client-side LB), Protobuf tag-wire-type & ZigZag varints vs. FlatBuffers / Cap'n Proto zero-copy & HFT SBE; **Interactive Lab: `WireEncodingRpcLab`**.
- **Topic 10.2 — WebRTC Real-Time Media, SFUs & Global CDN Edge Compute (`Mechanism` → `SOTA`):** SDP/ICE/STUN/TURN, DTLS-SRTP, RTCP (`NACK`/`PLI`/`TWCC`), Google Congestion Control (GCC) delay-gradient control, Simulcast/SVC SFUs (video & real-time Voice AI), plus BGP Anycast vs. GeoDNS CDNs, Origin Shielding & Edge Compute (V8 Isolates / Wasm).
- **Topic 10.3 — 5G Standalone, Starlink LEO Satellite Physics & SRv6 (`Mechanism` → `SOTA`):** 5G NR/SA (mmWave vs. sub-6 GHz, Massive MIMO, Network Slicing, UPF), LEO orbital physics (~550 km, 25–40 ms RTT, 15s beam/satellite handovers breaking CUBIC → BBRv3/QUIC), and WAN MPLS / Segment Routing (SRv6) + TI-LFA sub-50ms fast reroute.
