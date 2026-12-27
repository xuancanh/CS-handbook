import type { Module } from '@/types/content';
import { rpcAndWireProtocolsTopic } from './rpcAndWireProtocols';
import { cellularLeoAndSrv6Topic, webrtcAndEdgeTopic } from './webrtcEdgeAndSatellite';

export const netModule09RealtimeRpcEdgeSatellite: Module = {
  id: '09-realtime-rpc-edge-satellite',
  number: 10,
  title: 'RPC Wire Protocols, Real-Time WebRTC, CDN Edge & 5G/LEO Networks',
  subtitle:
    'gRPC framing, trailers & deadline propagation over HTTP/2, the L4 connection-pinning skew bug, HTTP/2 64 KiB flow-control traps, Protobuf ZigZag varints vs. FlatBuffers / Cap’n Proto / HFT SBE zero-copy formats, interactive Wire Encoding & gRPC LB simulator, WebRTC (RTP/Jitter Buffer, SDP/ICE/DTLS-SRTP/SCTP, RTCP TWCC + GCC, Simulcast/SVC SFUs, WHIP/WHEP, Media over QUIC, SSE vs. WS vs. WebTransport & interactive Jitter/GCC lab), BGP Anycast vs. GeoDNS CDNs, RFC 9111 HTTP caching & Fastly outage, Origin Shielding, V8 Isolate / Wasm edge compute, 5G SA (mmWave/Massive MIMO/CUPS/UPF/MEC/Slicing & Rel-17/18 5G NTN Direct-to-Cell), Starlink LEO orbital physics & 15 s handovers, and stateless SRv6 + sub-50 ms TI-LFA.',
  prerequisites:
    'Computer Networks Chapters 1–9 (Ethernet/VLAN, IP/CIDR/BGP/NAT/STUN/TURN/ICE intro, UDP/TCP, CUBIC/BBR, DNS/TLS 1.3/HTTP/2/QUIC, Clos/VXLAN/Anycast/eBPF/SDN).',
  status: 'ready',
  topics: [rpcAndWireProtocolsTopic, webrtcAndEdgeTopic, cellularLeoAndSrv6Topic],
};
