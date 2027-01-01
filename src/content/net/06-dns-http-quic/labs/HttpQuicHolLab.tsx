import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  Wifi,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ProtocolId = 'http11' | 'http2' | 'http3';
type StreamIndex = 0 | 1 | 2;
type ChunkStatus = 'pending' | 'inflight' | 'dropped' | 'buffered' | 'delivered';

interface StreamMeta {
  index: StreamIndex;
  idLabel: string;
  asset: string;
  tone: 'accent' | 'purple' | 'teal';
  colorVar: string;
  softVar: string;
  borderVar: string;
}

const STREAMS: readonly StreamMeta[] = [
  {
    index: 0,
    idLabel: 'Stream 1',
    asset: 'app.js',
    tone: 'accent',
    colorVar: 'var(--accent)',
    softVar: 'var(--accent-soft)',
    borderVar: 'var(--accent-border)',
  },
  {
    index: 1,
    idLabel: 'Stream 2',
    asset: 'style.css',
    tone: 'purple',
    colorVar: 'var(--purple)',
    softVar: 'var(--purple-soft)',
    borderVar: 'var(--purple-border)',
  },
  {
    index: 2,
    idLabel: 'Stream 3',
    asset: 'hero.webp',
    tone: 'teal',
    colorVar: 'var(--teal)',
    softVar: 'var(--teal-soft)',
    borderVar: 'var(--teal-border)',
  },
] as const;

const CHUNKS_PER_STREAM = 3;
const RTT_MS = 60;
const QUIC_CID = '0x7a3f9c1204e8b105';
const WIFI_IP = '192.168.1.42:51200';
const CELL_IP = '172.20.14.88:61904';

interface WireFrame {
  key: string;
  stream: StreamIndex;
  chunk: number; // 0, 1, 2
  label: string;
  isRetransmit?: boolean;
  dropped?: boolean;
}

interface SimState {
  protocol: ProtocolId;
  quicZeroRtt: boolean;
  running: boolean;
  phase: 'idle' | 'handshake' | 'transfer' | 'reconnecting' | 'done';
  step: number;
  elapsedMs: number;
  handshakeMs: number;
  stallPenaltyMs: number;
  // Per-stream [3 chunks] status
  chunks: [ChunkStatus[], ChunkStatus[], ChunkStatus[]];
  streamDoneAt: [number | null, number | null, number | null];
  // Fault flags
  dropArmed: boolean;
  dropTriggered: boolean;
  dropRecovered: boolean;
  dropRecoveryCountdown: number;
  // Network migration flags
  network: 'wifi' | '5g';
  migrationArmed: boolean;
  migrationTriggered: boolean;
  reconnectCountdown: number;
  // HTTP/1.1 cursor (active stream 0 -> 1 -> 2)
  h1ActiveStream: StreamIndex;
  // Multiplexed cursor (chunks sent 0 -> 1 -> 2)
  muxCursor: number;
  // Visual wire frames currently animated in-flight
  wireFrames: WireFrame[];
  // Narrative banner
  bannerTone: 'normal' | 'ok' | 'warn' | 'danger';
  bannerText: string;
  lastEvent: 'idle' | 'handshake' | 'deliver' | 'drop' | 'hol' | 'migrate-fail' | 'migrate-ok' | 'done';
}

function getHandshakeMs(protocol: ProtocolId, quicZeroRtt: boolean): number {
  if (protocol === 'http3') return quicZeroRtt ? 0 : RTT_MS;
  return RTT_MS * 2; // TCP 3WHS (1 RTT) + TLS 1.3 (1 RTT)
}

function createInitialState(protocol: ProtocolId, quicZeroRtt = false): SimState {
  const handshakeMs = getHandshakeMs(protocol, quicZeroRtt);
  const intro =
    protocol === 'http11'
      ? 'HTTP/1.1 (1 TCP conn): Fetches app.js, style.css, and hero.webp strictly one-after-another after a 2-RTT (120 ms) TCP + TLS 1.3 handshake.'
      : protocol === 'http2'
      ? 'HTTP/2 over TCP: Multiplexes all 3 streams into ONE ordered TCP byte stream after a 2-RTT (120 ms) handshake. Try injecting 1 packet drop on Stream 1!'
      : quicZeroRtt
      ? 'HTTP/3 over QUIC (0-RTT Resumption): Sends HTTP/3 requests in flight 1 over UDP with independent streams and 64-bit CID migration!'
      : 'HTTP/3 over QUIC (1-RTT): Merges transport + TLS 1.3 into 1 RTT (60 ms) over UDP with independent streams and seamless Wi-Fi → 5G CID migration.';

  return {
    protocol,
    quicZeroRtt,
    running: false,
    phase: 'idle',
    step: 0,
    elapsedMs: 0,
    handshakeMs,
    stallPenaltyMs: 0,
    chunks: [
      ['pending', 'pending', 'pending'],
      ['pending', 'pending', 'pending'],
      ['pending', 'pending', 'pending'],
    ],
    streamDoneAt: [null, null, null],
    dropArmed: false,
    dropTriggered: false,
    dropRecovered: false,
    dropRecoveryCountdown: 0,
    network: 'wifi',
    migrationArmed: false,
    migrationTriggered: false,
    reconnectCountdown: 0,
    h1ActiveStream: 0,
    muxCursor: 0,
    wireFrames: [],
    bannerTone: 'normal',
    bannerText: intro,
    lastEvent: 'idle',
  };
}

function cloneChunks(
  c: [ChunkStatus[], ChunkStatus[], ChunkStatus[]]
): [ChunkStatus[], ChunkStatus[], ChunkStatus[]] {
  return [[...c[0]], [...c[1]], [...c[2]]];
}

function advanceSim(prev: SimState): SimState {
  if (prev.phase === 'done') return { ...prev, running: false };

  const nextChunks = cloneChunks(prev.chunks);
  const nextDoneAt: [number | null, number | null, number | null] = [...prev.streamDoneAt];

  // Phase 0 -> Handshake
  if (prev.phase === 'idle') {
    const hsMs = getHandshakeMs(prev.protocol, prev.quicZeroRtt);
    if (hsMs === 0) {
      // QUIC 0-RTT: jump straight into first transfer flight
      return advanceSim({
        ...prev,
        phase: 'transfer',
        elapsedMs: 0,
        bannerTone: 'ok',
        bannerText:
          'QUIC 0-RTT Resumption: Valid PSK ticket! Requests for app.js, style.css, and hero.webp piggyback in flight 1 (0 ms handshake).',
        lastEvent: 'handshake',
      });
    }
    return {
      ...prev,
      phase: 'handshake',
      step: prev.step + 1,
      elapsedMs: RTT_MS,
      wireFrames: [],
      bannerTone: 'normal',
      bannerText:
        prev.protocol === 'http3'
          ? `QUIC 1-RTT Handshake complete (60 ms): Merged UDP transport + TLS 1.3 ECDHE exchange finished in 1 RTT. Firing all 3 HTTP/3 streams concurrently.`
          : `TCP 3-Way Handshake complete (60 ms / 1 RTT). Now paying a 2nd RTT for TLS 1.3 handshake before HTTP requests can leave…`,
      lastEvent: 'handshake',
    };
  }

  // Handshake completion
  if (prev.phase === 'handshake') {
    if (prev.protocol !== 'http3' && prev.elapsedMs < RTT_MS * 2) {
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: RTT_MS * 2,
        phase: 'transfer',
        wireFrames: [],
        bannerTone: 'normal',
        bannerText:
          prev.protocol === 'http11'
            ? 'TLS 1.3 Handshake complete (120 ms / 2 RTT total). Starting HTTP/1.1 sequential fetch: Stream 1 (app.js) first.'
            : 'TLS 1.3 Handshake complete (120 ms / 2 RTT total). HTTP/2 opens Streams 1, 2, and 3 concurrently on the single TCP socket.',
        lastEvent: 'handshake',
      };
    }
    // QUIC 1-RTT already finished handshake on previous tick; enter transfer directly
    return advanceSim({ ...prev, phase: 'transfer' });
  }

  // TCP Reconnecting state after Wi-Fi -> 5G migration failure
  if (prev.phase === 'reconnecting') {
    const remaining = prev.reconnectCountdown - 1;
    const elapsed = prev.elapsedMs + RTT_MS;
    const penalty = prev.stallPenaltyMs + RTT_MS;
    if (remaining > 0) {
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        stallPenaltyMs: penalty,
        reconnectCountdown: remaining,
        wireFrames: [],
        bannerTone: 'danger',
        bannerText: `TCP Reconnecting on 5G (${CELL_IP}): Old 4-tuple socket timed out/RST. Completing new TCP 3WHS (1 RTT) + TLS 1.3 (1 RTT)…`,
        lastEvent: 'migrate-fail',
      };
    }
    return {
      ...prev,
      phase: 'transfer',
      step: prev.step + 1,
      elapsedMs: elapsed,
      stallPenaltyMs: penalty,
      reconnectCountdown: 0,
      wireFrames: [],
      bannerTone: 'warn',
      bannerText: `New TCP + TLS 1.3 connection ready on 5G (+120 ms reconnect penalty). Resuming remaining asset transfers from scratch.`,
      lastEvent: 'handshake',
    };
  }

  // Handle armed Wi-Fi -> 5G migration mid-transfer!
  if (prev.migrationArmed && !prev.migrationTriggered && prev.muxCursor >= 1) {
    if (prev.protocol === 'http3') {
      return {
        ...prev,
        step: prev.step + 1,
        network: '5g',
        migrationArmed: false,
        migrationTriggered: true,
        wireFrames: [],
        bannerTone: 'ok',
        bannerText: `Wi-Fi → 5G Seamless QUIC Migration! IP changed (${WIFI_IP} → ${CELL_IP}), but server matched 64-bit CID ${QUIC_CID} + PATH_CHALLENGE. Zero reconnect, 0 dropped streams!`,
        lastEvent: 'migrate-ok',
      };
    }

    // TCP (HTTP/1.1 or HTTP/2) dies on IP change — incomplete assets must restart from scratch!
    for (let s = 0; s < 3; s++) {
      if (nextDoneAt[s] === null) {
        for (let c = 0; c < CHUNKS_PER_STREAM; c++) {
          nextChunks[s][c] = 'pending';
        }
      }
    }
    return {
      ...prev,
      phase: 'reconnecting',
      step: prev.step + 1,
      network: '5g',
      migrationArmed: false,
      migrationTriggered: true,
      reconnectCountdown: 2, // 2 RTT = 120 ms TCP+TLS reconnect
      dropRecoveryCountdown: 0,
      dropRecovered: prev.dropTriggered ? true : prev.dropRecovered,
      muxCursor: prev.protocol === 'http2' ? 0 : prev.muxCursor,
      chunks: nextChunks,
      wireFrames: [],
      bannerTone: 'danger',
      bannerText: `TCP CONNECTION DIED on Wi-Fi → 5G! Client IP changed (${WIFI_IP} → ${CELL_IP}), invalidating TCP's 4-tuple. Must run a brand-new 2-RTT TCP + TLS 1.3 handshake (+120 ms)!`,
      lastEvent: 'migrate-fail',
    };
  }

  // =========================================================================
  // PROTOCOL 1: HTTP/1.1 (1 TCP Connection, Strictly Serialized Streams)
  // =========================================================================
  if (prev.protocol === 'http11') {
    const s = prev.h1ActiveStream;

    // If waiting on Stream 1 packet drop retransmit
    if (prev.dropRecoveryCountdown > 0) {
      const elapsed = prev.elapsedMs + RTT_MS;
      nextChunks[0][1] = 'delivered';
      nextChunks[0][2] = 'delivered';
      nextDoneAt[0] = elapsed;
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        stallPenaltyMs: prev.stallPenaltyMs + RTT_MS,
        dropRecoveryCountdown: 0,
        dropRecovered: true,
        h1ActiveStream: 1,
        muxCursor: Math.max(prev.muxCursor, 1),
        chunks: nextChunks,
        streamDoneAt: nextDoneAt,
        wireFrames: [
          { key: `h1-retx-${prev.step}`, stream: 0, chunk: 1, label: 'S1-P2 RETX', isRetransmit: true },
        ],
        bannerTone: 'warn',
        bannerText: `TCP retransmitted S1-P2 (+60 ms RTT). app.js finished at ${elapsed} ms; ONLY NOW can HTTP/1.1 send GET /style.css (Application + TCP HoL!).`,
        lastEvent: 'deliver',
      };
    }

    // Deliver current HTTP/1.1 stream (1 RTT per serialized request/response)
    const elapsed = prev.elapsedMs + RTT_MS;
    if (s === 0 && prev.dropArmed && !prev.dropTriggered) {
      nextChunks[0][0] = 'delivered';
      nextChunks[0][1] = 'dropped';
      nextChunks[0][2] = 'buffered';
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        dropArmed: false,
        dropTriggered: true,
        dropRecoveryCountdown: 1,
        muxCursor: 1,
        chunks: nextChunks,
        wireFrames: [
          { key: `h1-s1-p1-${prev.step}`, stream: 0, chunk: 0, label: 'S1-P1' },
          { key: `h1-s1-p2-${prev.step}`, stream: 0, chunk: 1, label: 'S1-P2 DROP', dropped: true },
          { key: `h1-s1-p3-${prev.step}`, stream: 0, chunk: 2, label: 'S1-P3 (buf)' },
        ],
        bannerTone: 'danger',
        bannerText:
          'Packet S1-P2 DROPPED! Stream 1 (app.js) stalls waiting 1 RTT for TCP retransmit, delaying style.css and hero.webp behind it.',
        lastEvent: 'drop',
      };
    }

    nextChunks[s][0] = 'delivered';
    nextChunks[s][1] = 'delivered';
    nextChunks[s][2] = 'delivered';
    nextDoneAt[s] = elapsed;

    const isAllDone = s === 2;
    const nextStream: StreamIndex = s === 0 ? 1 : 2;
    return {
      ...prev,
      phase: isAllDone ? 'done' : 'transfer',
      running: !isAllDone && prev.running,
      step: prev.step + 1,
      elapsedMs: elapsed,
      h1ActiveStream: nextStream,
      muxCursor: prev.muxCursor + 1,
      chunks: nextChunks,
      streamDoneAt: nextDoneAt,
      wireFrames: [
        { key: `h1-s${s}-p1-${prev.step}`, stream: s, chunk: 0, label: `S${s + 1}-P1` },
        { key: `h1-s${s}-p2-${prev.step}`, stream: s, chunk: 1, label: `S${s + 1}-P2` },
        { key: `h1-s${s}-p3-${prev.step}`, stream: s, chunk: 2, label: `S${s + 1}-P3` },
      ],
      bannerTone: isAllDone ? 'ok' : 'normal',
      bannerText: isAllDone
        ? `HTTP/1.1 complete in ${elapsed} ms! Serializing 3 assets on 1 TCP connection cost 3 full sequential request/response RTTs after the 120 ms handshake.`
        : `HTTP/1.1 delivered ${STREAMS[s].asset} at ${elapsed} ms. Only now can the client issue GET /${STREAMS[nextStream].asset} on the single TCP connection.`,
      lastEvent: isAllDone ? 'done' : 'deliver',
    };
  }

  // =========================================================================
  // PROTOCOL 2: HTTP/2 over TCP (Multiplexed over ONE Ordered Byte Stream)
  // =========================================================================
  if (prev.protocol === 'http2') {
    // Flight 1 (chunk 0 across all 3 streams)
    if (prev.muxCursor === 0) {
      const elapsed = prev.elapsedMs + 20; // first frames arrive after req flight
      nextChunks[0][0] = 'delivered';
      nextChunks[1][0] = 'delivered';
      nextChunks[2][0] = 'delivered';
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        muxCursor: 1,
        chunks: nextChunks,
        wireFrames: [
          { key: `h2-c0-0-${prev.step}`, stream: 0, chunk: 0, label: 'S1-P1' },
          { key: `h2-c0-1-${prev.step}`, stream: 1, chunk: 0, label: 'S2-P1' },
          { key: `h2-c0-2-${prev.step}`, stream: 2, chunk: 0, label: 'S3-P1' },
        ],
        bannerTone: 'normal',
        bannerText:
          'HTTP/2 Flight 1: Frames S1-P1, S2-P1, and S3-P1 arrived interleaved inside one TCP stream and were delivered cleanly to the browser.',
        lastEvent: 'deliver',
      };
    }

    // Flight 2 (chunk 1 across all 3 streams — prime moment for S1-P2 drop!)
    if (prev.muxCursor === 1) {
      const elapsed = prev.elapsedMs + 20;
      if (prev.dropArmed && !prev.dropTriggered) {
        nextChunks[0][1] = 'dropped';
        nextChunks[1][1] = 'buffered';
        nextChunks[2][1] = 'buffered';
        return {
          ...prev,
          step: prev.step + 1,
          elapsedMs: elapsed,
          muxCursor: 2,
          dropArmed: false,
          dropTriggered: true,
          dropRecoveryCountdown: 1,
          chunks: nextChunks,
          wireFrames: [
            { key: `h2-c1-0-${prev.step}`, stream: 0, chunk: 1, label: 'S1-P2 DROP', dropped: true },
            { key: `h2-c1-1-${prev.step}`, stream: 1, chunk: 1, label: 'S2-P2 (TCP BUF)' },
            { key: `h2-c1-2-${prev.step}`, stream: 2, chunk: 1, label: 'S3-P2 (TCP BUF)' },
          ],
          bannerTone: 'danger',
          bannerText:
            'TCP HEAD-OF-LINE BLOCKING! S1-P2 dropped. Even though S2-P2 (style.css) and S3-P2 (hero.webp) arrived cleanly, TCP locks them inside its kernel receive buffer!',
          lastEvent: 'drop',
        };
      }

      nextChunks[0][1] = 'delivered';
      nextChunks[1][1] = 'delivered';
      nextChunks[2][1] = 'delivered';
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        muxCursor: 2,
        chunks: nextChunks,
        wireFrames: [
          { key: `h2-c1-0-${prev.step}`, stream: 0, chunk: 1, label: 'S1-P2' },
          { key: `h2-c1-1-${prev.step}`, stream: 1, chunk: 1, label: 'S2-P2' },
          { key: `h2-c1-2-${prev.step}`, stream: 2, chunk: 1, label: 'S3-P2' },
        ],
        bannerTone: 'normal',
        bannerText:
          'HTTP/2 Flight 2: S1-P2, S2-P2, and S3-P2 delivered concurrently across all 3 streams with zero application-layer HoL blocking.',
        lastEvent: 'deliver',
      };
    }

    // Flight 3 (chunk 2 across all 3 streams)
    if (prev.muxCursor === 2) {
      const elapsed = prev.elapsedMs + 20;
      if (prev.dropTriggered && !prev.dropRecovered) {
        nextChunks[0][2] = 'buffered';
        nextChunks[1][2] = 'buffered';
        nextChunks[2][2] = 'buffered';
        return {
          ...prev,
          step: prev.step + 1,
          elapsedMs: elapsed,
          muxCursor: 3,
          chunks: nextChunks,
          wireFrames: [
            { key: `h2-c2-0-${prev.step}`, stream: 0, chunk: 2, label: 'S1-P3 (TCP BUF)' },
            { key: `h2-c2-1-${prev.step}`, stream: 1, chunk: 2, label: 'S2-P3 (TCP BUF)' },
            { key: `h2-c2-2-${prev.step}`, stream: 2, chunk: 2, label: 'S3-P3 (TCP BUF)' },
          ],
          bannerTone: 'danger',
          bannerText:
            'ALL 3 STREAMS STALLED! 100% of style.css & hero.webp have physically arrived, but TCP refuses to deliver ANY bytes to HTTP/2 until S1-P2 is retransmitted (+60 ms RTT)!',
          lastEvent: 'hol',
        };
      }

      nextChunks[0][2] = 'delivered';
      nextChunks[1][2] = 'delivered';
      nextChunks[2][2] = 'delivered';
      nextDoneAt[0] = elapsed;
      nextDoneAt[1] = elapsed;
      nextDoneAt[2] = elapsed;
      return {
        ...prev,
        phase: 'done',
        running: false,
        step: prev.step + 1,
        elapsedMs: elapsed,
        muxCursor: 3,
        chunks: nextChunks,
        streamDoneAt: nextDoneAt,
        wireFrames: [
          { key: `h2-c2-0-${prev.step}`, stream: 0, chunk: 2, label: 'S1-P3' },
          { key: `h2-c2-1-${prev.step}`, stream: 1, chunk: 2, label: 'S2-P3' },
          { key: `h2-c2-2-${prev.step}`, stream: 2, chunk: 2, label: 'S3-P3' },
        ],
        bannerTone: 'ok',
        bannerText: `HTTP/2 complete in ${elapsed} ms (no loss). Multiplexing cut transfer time to 1 RTT after the 120 ms TCP + TLS 1.3 handshake.`,
        lastEvent: 'done',
      };
    }

    // Flight 4 (only reached if S1-P2 dropped — TCP retransmit unblocks all 3 streams at once)
    const elapsed = prev.elapsedMs + RTT_MS;
    for (let s = 0; s < 3; s++) {
      nextChunks[s] = ['delivered', 'delivered', 'delivered'];
      nextDoneAt[s] = elapsed;
    }
    return {
      ...prev,
      phase: 'done',
      running: false,
      step: prev.step + 1,
      elapsedMs: elapsed,
      stallPenaltyMs: prev.stallPenaltyMs + RTT_MS,
      dropRecovered: true,
      dropRecoveryCountdown: 0,
      chunks: nextChunks,
      streamDoneAt: nextDoneAt,
      wireFrames: [
        { key: `h2-retx-${prev.step}`, stream: 0, chunk: 1, label: 'S1-P2 RETX', isRetransmit: true },
      ],
      bannerTone: 'warn',
      bannerText: `S1-P2 retransmitted (+60 ms). TCP finally drained its receive buffer — delivering app.js, style.css, and hero.webp ALL delayed to ${elapsed} ms!`,
      lastEvent: 'done',
    };
  }

  // =========================================================================
  // PROTOCOL 3: HTTP/3 over QUIC (Independent UDP Streams + CID Migration)
  // =========================================================================
  if (prev.muxCursor === 0) {
    const elapsed = prev.elapsedMs + 20;
    nextChunks[0][0] = 'delivered';
    nextChunks[1][0] = 'delivered';
    nextChunks[2][0] = 'delivered';
    return {
      ...prev,
      step: prev.step + 1,
      elapsedMs: elapsed,
      muxCursor: 1,
      chunks: nextChunks,
      wireFrames: [
        { key: `h3-c0-0-${prev.step}`, stream: 0, chunk: 0, label: 'PN#1 · S1-P1' },
        { key: `h3-c0-1-${prev.step}`, stream: 1, chunk: 0, label: 'PN#2 · S2-P1' },
        { key: `h3-c0-2-${prev.step}`, stream: 2, chunk: 0, label: 'PN#3 · S3-P1' },
      ],
      bannerTone: 'normal',
      bannerText:
        'QUIC Flight 1: Packets #1–#3 delivered independently across Streams 1, 2, and 3 over UDP (encrypted AEAD short headers).',
      lastEvent: 'deliver',
    };
  }

  if (prev.muxCursor === 1) {
    const elapsed = prev.elapsedMs + 20;
    if (prev.dropArmed && !prev.dropTriggered) {
      nextChunks[0][1] = 'dropped';
      nextChunks[1][1] = 'delivered';
      nextChunks[2][1] = 'delivered';
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        muxCursor: 2,
        dropArmed: false,
        dropTriggered: true,
        dropRecoveryCountdown: 1,
        chunks: nextChunks,
        wireFrames: [
          { key: `h3-c1-0-${prev.step}`, stream: 0, chunk: 1, label: 'PN#4 · S1-P2 DROP', dropped: true },
          { key: `h3-c1-1-${prev.step}`, stream: 1, chunk: 1, label: 'PN#5 · S2-P2 ✓' },
          { key: `h3-c1-2-${prev.step}`, stream: 2, chunk: 1, label: 'PN#6 · S3-P2 ✓' },
        ],
        bannerTone: 'ok',
        bannerText:
          'ZERO CROSS-STREAM HoL! PN#4 (S1-P2) dropped, but QUIC immediately delivered PN#5 (style.css) and PN#6 (hero.webp) straight to the browser!',
        lastEvent: 'drop',
      };
    }

    nextChunks[0][1] = 'delivered';
    nextChunks[1][1] = 'delivered';
    nextChunks[2][1] = 'delivered';
    return {
      ...prev,
      step: prev.step + 1,
      elapsedMs: elapsed,
      muxCursor: 2,
      chunks: nextChunks,
      wireFrames: [
        { key: `h3-c1-0-${prev.step}`, stream: 0, chunk: 1, label: 'PN#4 · S1-P2' },
        { key: `h3-c1-1-${prev.step}`, stream: 1, chunk: 1, label: 'PN#5 · S2-P2' },
        { key: `h3-c1-2-${prev.step}`, stream: 2, chunk: 1, label: 'PN#6 · S3-P2' },
      ],
      bannerTone: 'normal',
      bannerText:
        'QUIC Flight 2: Independent UDP packets PN#4–#6 delivered cleanly to all 3 HTTP/3 streams.',
      lastEvent: 'deliver',
    };
  }

  if (prev.muxCursor === 2) {
    const elapsed = prev.elapsedMs + 20;
    nextChunks[1][2] = 'delivered';
    nextChunks[2][2] = 'delivered';
    nextDoneAt[1] = elapsed;
    nextDoneAt[2] = elapsed;

    if (prev.dropTriggered && !prev.dropRecovered) {
      nextChunks[0][2] = 'buffered'; // only Stream 1 buffers its own P3 until P2 arrives
      return {
        ...prev,
        step: prev.step + 1,
        elapsedMs: elapsed,
        muxCursor: 3,
        chunks: nextChunks,
        streamDoneAt: nextDoneAt,
        wireFrames: [
          { key: `h3-c2-0-${prev.step}`, stream: 0, chunk: 2, label: 'PN#7 · S1-P3 (S1 buf)' },
          { key: `h3-c2-1-${prev.step}`, stream: 1, chunk: 2, label: 'PN#8 · S2-P3 DONE' },
          { key: `h3-c2-2-${prev.step}`, stream: 2, chunk: 2, label: 'PN#9 · S3-P3 DONE' },
        ],
        bannerTone: 'ok',
        bannerText: `style.css & hero.webp FINISHED at ${elapsed} ms with ZERO stall! Browser already paints styles & hero image while ONLY Stream 1 retransmits S1-P2.`,
        lastEvent: 'deliver',
      };
    }

    nextChunks[0][2] = 'delivered';
    nextDoneAt[0] = elapsed;
    return {
      ...prev,
      phase: 'done',
      running: false,
      step: prev.step + 1,
      elapsedMs: elapsed,
      muxCursor: 3,
      chunks: nextChunks,
      streamDoneAt: nextDoneAt,
      wireFrames: [
        { key: `h3-c2-0-${prev.step}`, stream: 0, chunk: 2, label: 'PN#7 · S1-P3' },
        { key: `h3-c2-1-${prev.step}`, stream: 1, chunk: 2, label: 'PN#8 · S2-P3' },
        { key: `h3-c2-2-${prev.step}`, stream: 2, chunk: 2, label: 'PN#9 · S3-P3' },
      ],
      bannerTone: 'ok',
      bannerText: `HTTP/3 complete in ${elapsed} ms! Merged ${
        prev.quicZeroRtt ? '0-RTT (0 ms)' : '1-RTT (60 ms)'
      } handshake saved ${prev.quicZeroRtt ? '120 ms' : '60 ms'} vs. TCP + TLS 1.3.`,
      lastEvent: 'done',
    };
  }

  // QUIC Stream 1 Retransmit with NEW monotonic Packet Number (PN#10)
  const elapsed = prev.elapsedMs + RTT_MS;
  nextChunks[0] = ['delivered', 'delivered', 'delivered'];
  nextDoneAt[0] = elapsed;
  return {
    ...prev,
    phase: 'done',
    running: false,
    step: prev.step + 1,
    elapsedMs: elapsed,
    dropRecovered: true,
    dropRecoveryCountdown: 0,
    chunks: nextChunks,
    streamDoneAt: nextDoneAt,
    wireFrames: [
      { key: `h3-retx-${prev.step}`, stream: 0, chunk: 1, label: 'PN#10 · S1-P2 RETX', isRetransmit: true },
    ],
    bannerTone: 'ok',
    bannerText: `QUIC retransmitted S1-P2 in new monotonic Packet #10. app.js finished at ${elapsed} ms — while style.css & hero.webp already finished 60 ms earlier!`,
    lastEvent: 'done',
  };
}

export function HttpQuicHolLab() {
  const { reducedMotion } = useSlidePlayback();
  const [sim, setSim] = useState<SimState>(() => createInitialState('http2', false));
  const containerRef = useRef<HTMLDivElement>(null);
  const wireRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const cidBadgeRef = useRef<HTMLDivElement>(null);

  // Auto-advance timer when running (1400 ms per tick for readable diagnostic banners)
  useEffect(() => {
    if (!sim.running || sim.phase === 'done') return;
    const timer = window.setInterval(() => {
      setSim((prev) => advanceSim(prev));
    }, 1400);
    return () => window.clearInterval(timer);
  }, [sim.running, sim.phase]);

  // GSAP motion reactions
  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      if (
        (sim.lastEvent === 'drop' || sim.lastEvent === 'hol' || sim.lastEvent === 'migrate-fail') &&
        bannerRef.current
      ) {
        gsap.fromTo(
          bannerRef.current,
          { x: -6 },
          { x: 0, duration: 0.34, ease: 'elastic.out(1.2, 0.35)' }
        );
      }

      if (sim.lastEvent === 'migrate-ok' && cidBadgeRef.current) {
        gsap.fromTo(
          cidBadgeRef.current,
          { scale: 0.92 },
          { scale: 1, duration: 0.32, ease: 'back.out(2)' }
        );
      }

      if (wireRef.current) {
        const pills = wireRef.current.querySelectorAll('.hq-wire-pill');
        if (pills.length > 0) {
          gsap.fromTo(
            pills,
            { x: -16, opacity: 0.25 },
            { x: 0, opacity: 1, duration: 0.28, stagger: 0.05, ease: 'power2.out' }
          );
        }
      }
    },
    { dependencies: [sim.step, sim.lastEvent, reducedMotion] }
  );

  const handleSelectProtocol = (protocol: ProtocolId) => {
    setSim(createInitialState(protocol, protocol === 'http3' ? sim.quicZeroRtt : false));
  };

  const handleToggleZeroRtt = () => {
    setSim((prev) => createInitialState('http3', !prev.quicZeroRtt));
  };

  const handleStartPause = () => {
    setSim((prev) => {
      if (prev.phase === 'done') {
        const fresh = createInitialState(prev.protocol, prev.quicZeroRtt);
        const preserveDrop = prev.dropArmed || prev.dropTriggered;
        const preserveMigration = prev.migrationArmed || prev.migrationTriggered;
        return {
          ...advanceSim({
            ...fresh,
            dropArmed: preserveDrop,
            migrationArmed: preserveMigration,
          }),
          running: true,
        };
      }
      if (!prev.running) {
        return { ...advanceSim(prev), running: true };
      }
      return { ...prev, running: false };
    });
  };

  const handleStep = () => {
    setSim((prev) => {
      if (prev.phase === 'done') return prev;
      return { ...advanceSim(prev), running: false };
    });
  };

  const handleInjectDrop = () => {
    setSim((prev) => {
      if (prev.dropTriggered) return prev;
      return {
        ...prev,
        dropArmed: !prev.dropArmed,
        bannerTone: !prev.dropArmed ? 'warn' : 'normal',
        bannerText: !prev.dropArmed
          ? 'Packet loss ARMED: S1-P2 (Stream 1: app.js) will be dropped in flight. Watch how TCP vs. QUIC handles Streams 2 & 3!'
          : 'Packet loss disarmed.',
      };
    });
  };

  const handleTriggerMigration = () => {
    setSim((prev) => {
      if (prev.migrationTriggered) return prev;
      // If currently mid-transfer (after flight 1), trigger immediately!
      if (prev.phase === 'transfer' && prev.muxCursor >= 1) {
        return advanceSim({ ...prev, migrationArmed: true });
      }
      return {
        ...prev,
        migrationArmed: !prev.migrationArmed,
        bannerTone: !prev.migrationArmed ? 'warn' : 'normal',
        bannerText: !prev.migrationArmed
          ? 'Wi-Fi → 5G Switch ARMED: Client IP will jump from 192.168.1.42 to 172.20.14.88 mid-transfer!'
          : 'Wi-Fi → 5G Switch disarmed.',
      };
    });
  };

  const handleReset = () => {
    setSim(createInitialState(sim.protocol, sim.quicZeroRtt));
  };

  const isTcpHolBlocked =
    sim.protocol === 'http2' &&
    sim.dropTriggered &&
    !sim.dropRecovered &&
    (sim.chunks[1].includes('buffered') || sim.chunks[2].includes('buffered'));

  const bannerClass =
    sim.bannerTone === 'ok'
      ? 'lab-banner--ok'
      : sim.bannerTone === 'danger'
      ? 'lab-banner--danger'
      : sim.bannerTone === 'warn'
      ? 'lab-banner--warn'
      : '';

  return (
    <CustomLab
      title="3-Stream Web Asset Fetch Simulator (RTT = 60 ms)"
      badge={sim.protocol === 'http3' ? 'QUIC / UDP' : 'TCP Byte Stream'}
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            onClick={handleStartPause}
          >
            {sim.running ? <Pause size={13} /> : <Play size={13} />}
            {sim.running ? 'Pause' : sim.phase === 'done' ? 'Replay Fetch' : 'Start Fetch'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={sim.phase === 'done'}
            onClick={handleStep}
            title="Advance one flight/RTT tick manually"
          >
            <ChevronRight size={13} /> Step
          </button>
          <button
            type="button"
            className={`step-btn ${sim.dropArmed || sim.dropTriggered ? 'danger-active' : ''}`}
            disabled={sim.dropTriggered || sim.phase === 'done'}
            onClick={handleInjectDrop}
            title="Drop packet S1-P2 on Stream 1 (app.js)"
          >
            <AlertTriangle size={13} />
            {sim.dropTriggered
              ? 'S1-P2 Dropped'
              : sim.dropArmed
              ? 'Drop Armed (S1-P2)'
              : 'Drop 1 Pkt on Stream 1'}
          </button>
          <button
            type="button"
            className={`step-btn ${sim.migrationArmed || sim.migrationTriggered ? 'active' : ''}`}
            disabled={sim.migrationTriggered || sim.phase === 'done'}
            onClick={handleTriggerMigration}
            title="Switch client network from Wi-Fi to 5G mid-transfer"
          >
            <Smartphone size={13} />
            {sim.migrationTriggered
              ? 'Switched to 5G'
              : sim.migrationArmed
              ? '5G Switch Armed'
              : 'Switch Wi-Fi → 5G'}
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Row 1: Protocol Selector + Handshake Comparison Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="tablist" aria-label="Protocol Selector">
            <button
              type="button"
              className={`step-pill ${sim.protocol === 'http11' ? 'active' : ''}`}
              onClick={() => handleSelectProtocol('http11')}
            >
              HTTP/1.1 (1 TCP conn)
            </button>
            <button
              type="button"
              className={`step-pill ${sim.protocol === 'http2' ? 'active' : ''}`}
              onClick={() => handleSelectProtocol('http2')}
            >
              HTTP/2 over TCP (Multiplexed)
            </button>
            <button
              type="button"
              className={`step-pill ${sim.protocol === 'http3' ? 'active' : ''}`}
              onClick={() => handleSelectProtocol('http3')}
            >
              HTTP/3 over QUIC (UDP Streams)
            </button>
            {sim.protocol === 'http3' && (
              <button
                type="button"
                className={`step-pill ${sim.quicZeroRtt ? 'active' : ''}`}
                onClick={handleToggleZeroRtt}
                style={{
                  borderColor: sim.quicZeroRtt ? 'var(--ok-border)' : undefined,
                  color: sim.quicZeroRtt ? 'var(--ok)' : undefined,
                  background: sim.quicZeroRtt ? 'var(--ok-soft)' : undefined,
                }}
              >
                <Zap size={11} style={{ display: 'inline', marginRight: 3 }} />
                {sim.quicZeroRtt ? '0-RTT Resumption ON' : 'Try 0-RTT Resumption'}
              </button>
            )}
          </div>

          <div
            className="mono"
            style={{
              fontSize: '0.73rem',
              color: 'var(--text-muted)',
              display: 'flex',
              gap: '0.6rem',
              flexWrap: 'wrap',
            }}
          >
            <span>TCP+TLS 1.3: <strong>2 RTT (120 ms)</strong></span>
            <span>·</span>
            <span>QUIC 1-RTT: <strong>60 ms</strong></span>
            <span>·</span>
            <span>QUIC 0-RTT: <strong>0 ms</strong></span>
          </div>
        </div>

        {/* Row 2: Telemetry Strip */}
        <div className="lab-grid-4">
          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              Handshake Cost
            </div>
            <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: sim.protocol === 'http3' ? 'var(--ok)' : 'var(--accent)' }}>
              {sim.protocol === 'http3'
                ? sim.quicZeroRtt
                  ? '0 RTT (0 ms)'
                  : '1 RTT (60 ms)'
                : '2 RTT (120 ms)'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {sim.protocol === 'http3' ? 'Merged UDP + TLS 1.3' : 'TCP 3WHS + TLS 1.3'}
            </div>
          </div>

          <div ref={cidBadgeRef} className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              {sim.network === 'wifi' ? <Wifi size={12} /> : <Smartphone size={12} />}
              <span>Connection Identity</span>
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.79rem',
                fontWeight: 700,
                color:
                  sim.network === '5g'
                    ? sim.protocol === 'http3'
                      ? 'var(--ok)'
                      : 'var(--danger)'
                    : 'var(--text)',
              }}
            >
              {sim.protocol === 'http3'
                ? `CID ${QUIC_CID.slice(0, 10)}…`
                : sim.network === 'wifi'
                ? `4-Tuple (${WIFI_IP})`
                : `NEW 4-Tuple (${CELL_IP})`}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {sim.network === 'wifi' ? `Active: Wi-Fi (${WIFI_IP})` : `Active: 5G (${CELL_IP})`}
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              Elapsed / Completion
            </div>
            <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
              {sim.elapsedMs} ms
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {sim.phase === 'done'
                ? 'All 3 assets rendered'
                : sim.phase === 'idle'
                ? 'Ready (RTT = 60 ms)'
                : `Phase: ${sim.phase.toUpperCase()}`}
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
              Cross-Stream / Path Penalty
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.92rem',
                fontWeight: 700,
                color:
                  sim.phase === 'idle'
                    ? 'var(--text-muted)'
                    : sim.stallPenaltyMs > 0 || isTcpHolBlocked
                    ? 'var(--danger)'
                    : sim.protocol === 'http3' && (sim.dropTriggered || sim.migrationTriggered)
                    ? 'var(--ok)'
                    : 'var(--text-muted)',
              }}
            >
              {sim.phase === 'idle'
                ? '—'
                : sim.protocol === 'http3'
                ? sim.dropTriggered && sim.migrationTriggered
                  ? '0 ms HoL / 0 ms Migrate'
                  : sim.dropTriggered
                  ? '0 ms Cross-Stream'
                  : sim.migrationTriggered
                  ? '0 ms Migrate'
                  : '0 ms'
                : isTcpHolBlocked
                ? 'STALLED (TCP HoL)'
                : `+${sim.stallPenaltyMs} ms`}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {sim.phase === 'idle'
                ? 'Pending simulation'
                : sim.protocol === 'http3'
                ? sim.dropTriggered
                  ? 'Stream 1 own retx: +60 ms'
                  : sim.migrationTriggered
                  ? 'CID seamless handoff'
                  : 'Independent stream buffers'
                : 'Single ordered TCP byte stream'}
            </div>
          </div>
        </div>

        {/* Row 3: Wire + Transport Pipe + 3 Browser Asset Lanes */}
        <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
          {/* Left: Transport Pipe & In-Flight Packets */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', padding: '0.75rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <div className="panel-box-title" style={{ margin: 0 }}>
                {sim.protocol === 'http3'
                  ? 'UDP Wire → QUIC Independent Stream Demux'
                  : 'Single TCP Byte Stream → Kernel Receive Buffer'}
              </div>
              <span
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  padding: '0.1rem 0.4rem',
                  borderRadius: 'var(--radius-xs)',
                  background: sim.protocol === 'http3' ? 'var(--ok-soft)' : 'var(--accent-soft)',
                  color: sim.protocol === 'http3' ? 'var(--ok)' : 'var(--accent)',
                  border: `1px solid ${sim.protocol === 'http3' ? 'var(--ok-border)' : 'var(--accent-border)'}`,
                }}
              >
                {sim.protocol === 'http3' ? 'UDP :443' : 'TCP :443'}
              </span>
            </div>

            {/* Active wire lane */}
            <div
              ref={wireRef}
              style={{
                minHeight: '72px',
                borderRadius: 'var(--radius-sm)',
                border: `1px dashed ${
                  isTcpHolBlocked || sim.phase === 'reconnecting'
                    ? 'var(--danger-border)'
                    : 'var(--border-strong)'
                }`,
                background:
                  isTcpHolBlocked || sim.phase === 'reconnecting'
                    ? 'var(--danger-soft)'
                    : 'var(--bg-code)',
                padding: '0.55rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              {sim.wireFrames.length === 0 ? (
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-faint)' }}>
                  {sim.phase === 'idle'
                    ? 'Click "Start Fetch" (optionally arm Drop S1-P2 or Wi-Fi → 5G first)…'
                    : sim.phase === 'handshake'
                    ? sim.protocol === 'http3'
                      ? 'QUIC Initial + TLS 1.3 CRYPTO → 1-RTT Handshake…'
                      : 'TCP SYN/SYN-ACK/ACK + TLS 1.3 ClientHello/ServerHello…'
                    : sim.phase === 'reconnecting'
                    ? 'TCP 4-tuple shattered! Running fresh 3WHS + TLS 1.3 on 5G…'
                    : 'Wire idle — transfer complete.'}
                </span>
              ) : (
                sim.wireFrames.map((f) => {
                  const meta = STREAMS[f.stream];
                  return (
                    <span
                      key={f.key}
                      className="hq-wire-pill mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 650,
                        padding: '0.24rem 0.5rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${
                          f.dropped
                            ? 'var(--danger)'
                            : f.isRetransmit
                            ? 'var(--warn)'
                            : meta.borderVar
                        }`,
                        background: f.dropped
                          ? 'var(--danger-soft)'
                          : f.isRetransmit
                          ? 'var(--warn-soft)'
                          : meta.softVar,
                        color: f.dropped
                          ? 'var(--danger)'
                          : f.isRetransmit
                          ? 'var(--warn)'
                          : meta.colorVar,
                        textDecoration: f.dropped ? 'line-through' : 'none',
                      }}
                    >
                      {f.label}
                    </span>
                  );
                })
              )}
            </div>

            {/* Receiver buffer visibility */}
            <div
              style={{
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                background: 'var(--bg-subtle)',
                padding: '0.5rem 0.65rem',
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong style={{ color: 'var(--text)' }}>
                {sim.protocol === 'http3' ? 'QUIC Receiver Queues:' : 'Kernel TCP Receive Queue (socket buffer):'}
              </strong>{' '}
              {sim.protocol === 'http3' ? (
                sim.dropTriggered && !sim.dropRecovered ? (
                  <span style={{ color: 'var(--ok)' }}>
                    Stream 1 holds S1-P3 locally while Streams 2 &amp; 3 bypass the hole and deliver straight to the browser!
                  </span>
                ) : (
                  <span>Each QUIC stream maintains an independent byte offset queue — loss in Stream 1 never blocks Streams 2 or 3.</span>
                )
              ) : isTcpHolBlocked ? (
                <span style={{ color: 'var(--danger)', fontWeight: 600 }}>
                  LOCKED BY MISSING S1-P2! Bytes for style.css &amp; hero.webp are already in RAM, but TCP&apos;s ordered byte stream forbids recv() delivery!
                </span>
              ) : (
                <span>
                  TCP exposes one contiguous byte stream; user-space HTTP cannot read past the earliest missing sequence byte.
                </span>
              )}
            </div>
          </div>

          {/* Right: 3 Browser Asset Delivery Lanes */}
          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0.75rem 0.85rem' }}>
            <div className="panel-box-title" style={{ margin: 0 }}>
              Browser Asset Delivery Lanes
            </div>

            {STREAMS.map((meta) => {
              const states = sim.chunks[meta.index];
              const doneAt = sim.streamDoneAt[meta.index];
              const hasBlocked = states.includes('buffered');
              const hasDrop = states.includes('dropped');
              return (
                <div
                  key={meta.asset}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(112px, 130px) minmax(0, 1fr) auto',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.42rem 0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${
                      hasDrop
                        ? 'var(--danger-border)'
                        : hasBlocked && sim.protocol === 'http2'
                        ? 'var(--warn-border)'
                        : doneAt !== null
                        ? 'var(--ok-border)'
                        : 'var(--border)'
                    }`,
                    background:
                      hasDrop
                        ? 'var(--danger-soft)'
                        : hasBlocked && sim.protocol === 'http2'
                        ? 'var(--warn-soft)'
                        : doneAt !== null
                        ? 'var(--ok-soft)'
                        : 'var(--bg-subtle)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: meta.colorVar }}>
                      {meta.idLabel}
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {meta.asset}
                    </div>
                  </div>

                  {/* 3 chunk slots */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.3rem', minWidth: 0 }}>
                    {states.map((st, idx) => {
                      const bg =
                        st === 'delivered'
                          ? 'var(--ok-soft)'
                          : st === 'dropped'
                          ? 'var(--danger-soft)'
                          : st === 'buffered'
                          ? 'var(--warn-soft)'
                          : 'var(--bg-elevated)';
                      const bd =
                        st === 'delivered'
                          ? 'var(--ok)'
                          : st === 'dropped'
                          ? 'var(--danger)'
                          : st === 'buffered'
                          ? 'var(--warn)'
                          : 'var(--border-strong)';
                      const fg =
                        st === 'delivered'
                          ? 'var(--ok)'
                          : st === 'dropped'
                          ? 'var(--danger)'
                          : st === 'buffered'
                          ? 'var(--warn)'
                          : 'var(--text-faint)';
                      const tag =
                        st === 'delivered'
                          ? `P${idx + 1} ✓`
                          : st === 'dropped'
                          ? `P${idx + 1} ✕`
                          : st === 'buffered'
                          ? `P${idx + 1} BUF`
                          : `P${idx + 1}`;
                      return (
                        <div
                          key={idx}
                          className="mono"
                          style={{
                            minWidth: 0,
                            textAlign: 'center',
                            fontSize: '0.7rem',
                            fontWeight: 650,
                            padding: '0.24rem 0.2rem',
                            borderRadius: 'var(--radius-xs)',
                            border: `1px solid ${bd}`,
                            background: bg,
                            color: fg,
                          }}
                        >
                          {tag}
                        </div>
                      );
                    })}
                  </div>

                  {/* Status / timestamp */}
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      minWidth: '72px',
                      textAlign: 'right',
                      color:
                        doneAt !== null
                          ? 'var(--ok)'
                          : hasDrop
                          ? 'var(--danger)'
                          : hasBlocked
                          ? 'var(--warn)'
                          : 'var(--text-faint)',
                    }}
                  >
                    {doneAt !== null
                      ? `${doneAt} ms ✓`
                      : hasDrop
                      ? 'LOST'
                      : hasBlocked
                      ? sim.protocol === 'http2'
                        ? 'HoL STALL'
                        : 'WAIT P2'
                      : 'pending'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 4: Narrative Explanation Banner */}
        <div ref={bannerRef} className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            {sim.bannerTone === 'ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            ) : sim.bannerTone === 'danger' ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0 }} />
            )}
            <span>{sim.bannerText}</span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
