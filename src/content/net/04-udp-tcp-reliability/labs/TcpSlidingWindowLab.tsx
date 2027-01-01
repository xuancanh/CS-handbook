import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FastForward,
  Play,
  RotateCcw,
  Send,
  Timer,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ProtocolMode = 'gbn' | 'sr-pure' | 'sack';

interface WirePacket {
  id: number;
  kind: 'DATA' | 'ACK';
  seq: number;
  isIndividualAck?: boolean;
  sackBlocks?: number[];
  isRetransmit?: boolean;
  progress: 0 | 1; // 0 = launched, 1 = mid-wire (arrives next tick)
  dropped?: boolean;
}

interface SimState {
  mode: ProtocolMode;
  tick: number;
  sendBase: number; // 1..9 (9 means all 8 ACKed)
  nextSeq: number; // 1..9
  rcvExpected: number; // 1..9
  rcvBuffer: number[]; // buffered out-of-order packets (Selective Repeat / SACK only)
  senderSacked: number[]; // sender's view of SACKed packets beyond sendBase
  gbnDiscardedSeqs: number[]; // packets that reached GBN receiver intact & were discarded out-of-order
  dupAckCount: number;
  fastRetransmittedSeqs: number[]; // holes already fast-retransmitted in current recovery episode
  rtoTicks: number | null; // countdown for sendBase
  dropPkt2Armed: boolean;
  wire: WirePacket[];
  nextPacketId: number;
  // Metrics
  totalTx: number;
  retransmissions: number;
  wastedRetransmissions: number;
  fastRetransmits: number;
  rtoTimeouts: number;
  discardedAtReceiver: number;
  // Feedback
  bannerTone: 'normal' | 'ok' | 'warn' | 'danger';
  bannerText: string;
  lastEventType: 'idle' | 'send' | 'drop' | 'fast-retx' | 'rto' | 'ack' | 'done';
}

const TOTAL_PACKETS = 8;
const WINDOW_SIZE = 4;
const RTO_INIT = 6;
const PACKET_NUMS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

function formatSackRanges(nums: number[]): string {
  if (nums.length === 0) return '';
  const sorted = [...nums].sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push(start === end ? `${start}` : `${start}..${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push(start === end ? `${start}` : `${start}..${end}`);
  return ranges.join(',');
}

function createInitialState(mode: ProtocolMode): SimState {
  return {
    mode,
    tick: 0,
    sendBase: 1,
    nextSeq: 1,
    rcvExpected: 1,
    rcvBuffer: [],
    senderSacked: [],
    gbnDiscardedSeqs: [],
    dupAckCount: 0,
    fastRetransmittedSeqs: [],
    rtoTicks: null,
    dropPkt2Armed: false,
    wire: [],
    nextPacketId: 1,
    totalTx: 0,
    retransmissions: 0,
    wastedRetransmissions: 0,
    fastRetransmits: 0,
    rtoTimeouts: 0,
    discardedAtReceiver: 0,
    bannerTone: 'normal',
    bannerText:
      mode === 'gbn'
        ? 'Go-Back-N ready (W = 4). Click "Guided #2-Drop Demo" (or Drop #2 + Send #1..#4) and Step Network to observe RTO stall & full-window retransmission.'
        : mode === 'sr-pure'
        ? 'Textbook Selective Repeat ready (W = 4, individual per-packet ACKs). Click "Guided #2-Drop Demo" to watch #3 & #4 ACK individually while ONLY missing #2 times out!'
        : 'Real TCP SACK ready (W = 4, cumulative ACKs + SACK blocks). Click "Guided #2-Drop Demo" and Step Network to watch surgical 3× Dup ACK Fast Retransmit of ONLY #2.',
    lastEventType: 'idle',
  };
}

export function TcpSlidingWindowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [sim, setSim] = useState<SimState>(() => createInitialState('sack'));
  const containerRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const wireRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      if (sim.lastEventType === 'drop' && bannerRef.current) {
        gsap.fromTo(
          bannerRef.current,
          { x: -6 },
          { x: 0, duration: 0.35, ease: 'elastic.out(1.2, 0.35)' }
        );
      } else if (
        (sim.lastEventType === 'fast-retx' || sim.lastEventType === 'rto') &&
        bannerRef.current
      ) {
        gsap.fromTo(
          bannerRef.current,
          { scale: 0.985, opacity: 0.75 },
          { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' }
        );
      }

      if (wireRef.current) {
        const pills = wireRef.current.querySelectorAll('.wire-pkt-pill');
        if (pills.length > 0) {
          gsap.fromTo(
            pills,
            { scale: 0.94, opacity: 0.7 },
            { scale: 1, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out' }
          );
        }
      }
    },
    { dependencies: [sim.tick, sim.totalTx, sim.lastEventType, reducedMotion] }
  );

  const windowEnd = Math.min(TOTAL_PACKETS, sim.sendBase + WINDOW_SIZE - 1);
  const canSendNext =
    sim.nextSeq <= TOTAL_PACKETS &&
    sim.nextSeq < sim.sendBase + WINDOW_SIZE &&
    sim.sendBase <= TOTAL_PACKETS;
  const allDone = sim.sendBase > TOTAL_PACKETS;
  const hasActivity = sim.wire.length > 0 || (sim.sendBase < sim.nextSeq && !allDone);

  const handleModeChange = (nextMode: ProtocolMode) => {
    if (nextMode === sim.mode) return;
    setSim(createInitialState(nextMode));
  };

  const handleReset = () => {
    setSim(createInitialState(sim.mode));
  };

  const handleGuidedDemo = () => {
    setSim((prev) => {
      const base = createInitialState(prev.mode);
      const initialWire: WirePacket[] = [1, 2, 3, 4].map((seq, idx) => ({
        id: idx + 1,
        kind: 'DATA',
        seq,
        progress: 0,
      }));
      return {
        ...base,
        nextSeq: 5,
        dropPkt2Armed: true,
        wire: initialWire,
        nextPacketId: 5,
        totalTx: 4,
        rtoTicks: RTO_INIT,
        bannerTone: 'warn',
        bannerText:
          prev.mode === 'gbn'
            ? 'Guided #2-Drop Demo loaded (#1..#4 sent, #2 armed to drop): click "Step Network" ×4 to see #3 & #4 discarded, then keep stepping until RTO re-sends the whole window!'
            : prev.mode === 'sr-pure'
            ? 'Guided #2-Drop Demo loaded (#1..#4 sent, #2 armed to drop): click "Step Network" ×4 to see #3 & #4 individually ACKed (green/teal) and buffered, then step to watch #2 retransmit alone!'
            : 'Guided #2-Drop Demo loaded (#1..#4 sent, #2 armed to drop): click "Step Network" ×4, then "Send Next (#5)" and "Step Network" to trigger 3× Dup ACK Fast Retransmit of ONLY #2!',
        lastEventType: 'send',
      };
    });
  };

  const handleSendNext = () => {
    setSim((prev) => {
      if (prev.nextSeq > TOTAL_PACKETS || prev.nextSeq >= prev.sendBase + WINDOW_SIZE) {
        return prev;
      }
      const seq = prev.nextSeq;
      const newPkt: WirePacket = {
        id: prev.nextPacketId,
        kind: 'DATA',
        seq,
        progress: 0,
      };
      const isWindowNowFull = seq + 1 >= prev.sendBase + WINDOW_SIZE || seq === TOTAL_PACKETS;
      return {
        ...prev,
        nextSeq: seq + 1,
        wire: [...prev.wire, newPkt],
        nextPacketId: prev.nextPacketId + 1,
        totalTx: prev.totalTx + 1,
        rtoTicks: prev.rtoTicks === null ? RTO_INIT : prev.rtoTicks,
        bannerTone: 'normal',
        bannerText: isWindowNowFull
          ? `Sent DATA #${seq}. Sender window [${prev.sendBase}..${Math.min(
              TOTAL_PACKETS,
              prev.sendBase + WINDOW_SIZE - 1
            )}] is full — click "Step Network" to advance packets in flight.`
          : `Sent DATA #${seq} into window [${prev.sendBase}..${Math.min(
              TOTAL_PACKETS,
              prev.sendBase + WINDOW_SIZE - 1
            )}]. Send more or click "Step Network".`,
        lastEventType: 'send',
      };
    });
  };

  const handleDropPacket2 = () => {
    setSim((prev) => {
      // If DATA #2 is currently in flight and not dropped, drop it right now!
      const inFlightIdx = prev.wire.findIndex(
        (p) => p.kind === 'DATA' && p.seq === 2 && !p.dropped
      );
      if (inFlightIdx !== -1) {
        const updatedWire = prev.wire.map((p, idx) =>
          idx === inFlightIdx ? { ...p, dropped: true } : p
        );
        return {
          ...prev,
          wire: updatedWire,
          dropPkt2Armed: false,
          bannerTone: 'danger',
          bannerText:
            'LOSS INJECTED: DATA #2 dropped on the wire! Click "Step Network" to see how subsequent packets & ACKs react.',
          lastEventType: 'drop',
        };
      }

      if (prev.rcvExpected > 2) {
        return {
          ...prev,
          bannerTone: 'warn',
          bannerText:
            'Packet #2 was already delivered to the receiver. Click Reset to inject loss on #2 from the start.',
          lastEventType: 'idle',
        };
      }

      const nextArmed = !prev.dropPkt2Armed;
      return {
        ...prev,
        dropPkt2Armed: nextArmed,
        bannerTone: nextArmed ? 'danger' : 'normal',
        bannerText: nextArmed
          ? 'Armed: First transmission of DATA #2 will be dropped mid-wire. Send packets #1..#4 and Step Network!'
          : 'Disarmed Packet #2 loss injection.',
        lastEventType: nextArmed ? 'drop' : 'idle',
      };
    });
  };

  const handleDropSpecificPacket = (pktId: number) => {
    setSim((prev) => {
      const target = prev.wire.find((p) => p.id === pktId && p.kind === 'DATA' && !p.dropped);
      if (!target) return prev;
      return {
        ...prev,
        wire: prev.wire.map((p) => (p.id === pktId ? { ...p, dropped: true } : p)),
        dropPkt2Armed: target.seq === 2 ? false : prev.dropPkt2Armed,
        bannerTone: 'danger',
        bannerText: `LOSS INJECTED: DATA #${target.seq} dropped mid-wire! Click "Step Network" to trace recovery.`,
        lastEventType: 'drop',
      };
    });
  };

  const handleStepNetwork = () => {
    setSim((prev) => {
      if (prev.sendBase > TOTAL_PACKETS) return prev;

      let nextId = prev.nextPacketId;
      let sendBase = prev.sendBase;
      let nextSeq = prev.nextSeq;
      let rcvExpected = prev.rcvExpected;
      let rcvBuffer = [...prev.rcvBuffer];
      let senderSacked = [...prev.senderSacked];
      let gbnDiscardedSeqs = [...prev.gbnDiscardedSeqs];
      let dupAckCount = prev.dupAckCount;
      let fastRetransmittedSeqs = [...prev.fastRetransmittedSeqs];
      let rtoTicks = prev.rtoTicks;
      let dropPkt2Armed = prev.dropPkt2Armed;
      let totalTx = prev.totalTx;
      let retransmissions = prev.retransmissions;
      let wastedRetransmissions = prev.wastedRetransmissions;
      let fastRetransmits = prev.fastRetransmits;
      let rtoTimeouts = prev.rtoTimeouts;
      let discardedAtReceiver = prev.discardedAtReceiver;

      const survivingWire: WirePacket[] = [];
      const arrivingData: WirePacket[] = [];
      const arrivingAcks: WirePacket[] = [];
      const notes: string[] = [];
      let eventType: SimState['lastEventType'] = 'ack';
      let bannerTone: SimState['bannerTone'] = 'normal';

      // 1. Advance packets currently on the wire
      for (const pkt of prev.wire) {
        if (pkt.dropped) {
          // Clear previously shown dropped packet from wire
          continue;
        }
        if (pkt.progress === 0) {
          // Check armed drop on first transmission of DATA #2
          if (pkt.kind === 'DATA' && pkt.seq === 2 && !pkt.isRetransmit && dropPkt2Armed) {
            dropPkt2Armed = false;
            survivingWire.push({ ...pkt, progress: 1, dropped: true });
            notes.push('DATA #2 dropped mid-wire (router queue tail drop)!');
            eventType = 'drop';
            bannerTone = 'danger';
          } else {
            survivingWire.push({ ...pkt, progress: 1 });
          }
        } else {
          // progress === 1 -> arrives at destination this tick
          if (pkt.kind === 'DATA') {
            arrivingData.push(pkt);
          } else {
            arrivingAcks.push(pkt);
          }
        }
      }

      // 2. Process arriving DATA packets at Receiver
      for (const pkt of arrivingData) {
        if (pkt.seq === rcvExpected) {
          rcvExpected += 1;
          if (prev.mode === 'sr-pure') {
            while (rcvBuffer.includes(rcvExpected)) {
              rcvBuffer = rcvBuffer.filter((n) => n !== rcvExpected);
              rcvExpected += 1;
            }
            notes.push(
              `Receiver delivered DATA #${pkt.seq} → sends individual ACK ${pkt.seq} (rcv_expected=#${rcvExpected}).`
            );
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: pkt.seq,
              isIndividualAck: true,
              progress: 0,
            });
          } else if (prev.mode === 'sack') {
            // Deliver any contiguous buffered packets immediately
            const drained: number[] = [];
            while (rcvBuffer.includes(rcvExpected)) {
              drained.push(rcvExpected);
              rcvBuffer = rcvBuffer.filter((n) => n !== rcvExpected);
              rcvExpected += 1;
            }
            if (drained.length > 0) {
              notes.push(
                `Receiver got #${pkt.seq}, drained buffered [${drained.join(', ')}] → sends cumulative ACK ${
                  rcvExpected - 1
                }.`
              );
            } else {
              notes.push(`Receiver delivered DATA #${pkt.seq} in order → sends ACK ${rcvExpected - 1}.`);
            }
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: rcvExpected - 1,
              sackBlocks: rcvBuffer.length > 0 ? [...rcvBuffer] : undefined,
              progress: 0,
            });
          } else {
            notes.push(`Receiver delivered DATA #${pkt.seq} in order → sends ACK ${rcvExpected - 1}.`);
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: rcvExpected - 1,
              progress: 0,
            });
          }
        } else if (pkt.seq > rcvExpected) {
          // Out-of-order arrival!
          if (prev.mode === 'gbn') {
            discardedAtReceiver += 1;
            if (!gbnDiscardedSeqs.includes(pkt.seq)) {
              gbnDiscardedSeqs.push(pkt.seq);
            }
            notes.push(
              `Receiver DISCARDED out-of-order #${pkt.seq} (expecting #${rcvExpected}) → Dup ACK ${
                rcvExpected - 1
              }`
            );
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: rcvExpected - 1,
              progress: 0,
            });
          } else if (prev.mode === 'sr-pure') {
            if (!rcvBuffer.includes(pkt.seq)) {
              rcvBuffer = [...rcvBuffer, pkt.seq].sort((a, b) => a - b);
            }
            notes.push(
              `Receiver BUFFERED out-of-order #${pkt.seq} → sends individual ACK ${pkt.seq} (Textbook SR).`
            );
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: pkt.seq,
              isIndividualAck: true,
              progress: 0,
            });
          } else {
            if (!rcvBuffer.includes(pkt.seq)) {
              rcvBuffer = [...rcvBuffer, pkt.seq].sort((a, b) => a - b);
            }
            notes.push(
              `Receiver BUFFERED out-of-order #${pkt.seq} → Dup ACK ${
                rcvExpected - 1
              } + SACK[${formatSackRanges(rcvBuffer)}]`
            );
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: rcvExpected - 1,
              sackBlocks: [...rcvBuffer],
              progress: 0,
            });
          }
        } else {
          // Duplicate of already delivered packet
          if (prev.mode === 'sr-pure') {
            notes.push(`Receiver got duplicate #${pkt.seq} → re-sends individual ACK ${pkt.seq}.`);
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: pkt.seq,
              isIndividualAck: true,
              progress: 0,
            });
          } else {
            notes.push(`Receiver got duplicate #${pkt.seq} → re-sends ACK ${rcvExpected - 1}.`);
            survivingWire.push({
              id: nextId++,
              kind: 'ACK',
              seq: rcvExpected - 1,
              sackBlocks: prev.mode === 'sack' && rcvBuffer.length > 0 ? [...rcvBuffer] : undefined,
              progress: 0,
            });
          }
        }
      }

      // 3. Process arriving ACKs at Sender
      let baseAdvanced = false;
      let fastRetxFired = false;

      for (const ack of arrivingAcks) {
        if (prev.mode === 'sr-pure' && ack.isIndividualAck) {
          if (ack.seq === sendBase) {
            sendBase += 1;
            while (senderSacked.includes(sendBase)) {
              senderSacked = senderSacked.filter((n) => n !== sendBase);
              sendBase += 1;
            }
            baseAdvanced = true;
            notes.push(
              sendBase > TOTAL_PACKETS
                ? `Individual ACK ${ack.seq}: ALL 8 packets delivered!`
                : `Individual ACK ${ack.seq} advances SR base to #${sendBase} [${sendBase}..${Math.min(
                    TOTAL_PACKETS,
                    sendBase + WINDOW_SIZE - 1
                  )}]`
            );
            if (bannerTone === 'normal') bannerTone = 'ok';
          } else if (ack.seq > sendBase) {
            if (!senderSacked.includes(ack.seq)) {
              senderSacked = [...senderSacked, ack.seq].sort((a, b) => a - b);
            }
            notes.push(
              `Individual ACK ${ack.seq} marked #${ack.seq} received (sender waits for #${sendBase} timer; no Dup ACK!).`
            );
          }
        } else if (ack.seq >= sendBase) {
          sendBase = ack.seq + 1;
          baseAdvanced = true;
          dupAckCount = 0;
          fastRetransmittedSeqs = fastRetransmittedSeqs.filter((n) => n >= sendBase);
          senderSacked = senderSacked.filter((n) => n >= sendBase);
          gbnDiscardedSeqs = gbnDiscardedSeqs.filter((n) => n >= sendBase);
          if (ack.sackBlocks) {
            for (const s of ack.sackBlocks) {
              if (s >= sendBase && !senderSacked.includes(s)) {
                senderSacked.push(s);
              }
            }
            senderSacked.sort((a, b) => a - b);
          }
          notes.push(
            sendBase > TOTAL_PACKETS
              ? `ACK ${ack.seq}: ALL 8 packets delivered!`
              : `ACK ${ack.seq} slides window to [${sendBase}..${Math.min(
                  TOTAL_PACKETS,
                  sendBase + WINDOW_SIZE - 1
                )}]`
          );
          if (bannerTone === 'normal') bannerTone = 'ok';
        } else if (ack.seq === sendBase - 1 && sendBase < nextSeq) {
          dupAckCount += 1;
          if (prev.mode === 'sack' && ack.sackBlocks) {
            for (const s of ack.sackBlocks) {
              if (s >= sendBase && !senderSacked.includes(s)) {
                senderSacked.push(s);
              }
            }
            senderSacked.sort((a, b) => a - b);
          }

          if (prev.mode === 'sack' && dupAckCount >= 3) {
            // Selective Repeat / SACK Fast Retransmit: re-send EVERY un-SACKed hole below highest SACKed packet!
            const highestSacked =
              senderSacked.length > 0 ? Math.max(...senderSacked) : sendBase + 1;
            const holesToRetx: number[] = [];
            for (let s = sendBase; s < highestSacked; s++) {
              if (!senderSacked.includes(s) && !fastRetransmittedSeqs.includes(s)) {
                holesToRetx.push(s);
              }
            }
            if (holesToRetx.length > 0) {
              const savedRtoTicks = rtoTicks ?? 0;
              fastRetransmittedSeqs = [...fastRetransmittedSeqs, ...holesToRetx];
              fastRetxFired = true;
              fastRetransmits += 1;
              totalTx += holesToRetx.length;
              retransmissions += holesToRetx.length;
              rtoTicks = RTO_INIT;
              for (const hole of holesToRetx) {
                survivingWire.push({
                  id: nextId++,
                  kind: 'DATA',
                  seq: hole,
                  isRetransmit: true,
                  progress: 0,
                });
              }
              const holeList = holesToRetx.map((h) => `#${h}`).join(', ');
              notes.push(
                `3× DUP ACK ${ack.seq} (+ SACK[${formatSackRanges(
                  senderSacked
                )}]) → FAST RETRANSMIT of ONLY ${holeList} (beat RTO by ${savedRtoTicks} ticks, 0 wasted)!`
              );
              eventType = 'fast-retx';
              bannerTone = 'ok';
            } else {
              notes.push(
                `Dup ACK ${ack.seq} (#${dupAckCount}) + SACK[${formatSackRanges(
                  senderSacked
                )}] (holes already in flight)`
              );
            }
          } else if (prev.mode === 'gbn') {
            notes.push(
              `Dup ACK ${ack.seq} (#${dupAckCount}): GBN has no out-of-order buffer — waiting for RTO`
            );
            if (bannerTone === 'normal') bannerTone = 'warn';
          } else {
            notes.push(
              `Dup ACK ${ack.seq} (#${dupAckCount}/3) + SACK[${formatSackRanges(
                senderSacked
              )}]${
                dupAckCount === 2 && nextSeq < sendBase + WINDOW_SIZE && nextSeq <= TOTAL_PACKETS
                  ? ` — click "Send Next (#${nextSeq})" for 3rd Dup ACK`
                  : ''
              }`
            );
            if (bannerTone === 'normal') bannerTone = 'warn';
          }
        }
      }

      // 4. Update RTO timer on sendBase
      if (sendBase > TOTAL_PACKETS) {
        rtoTicks = null;
        eventType = 'done';
        bannerTone = 'ok';
      } else if (sendBase === nextSeq) {
        rtoTicks = null;
      } else if (baseAdvanced || fastRetxFired) {
        rtoTicks = RTO_INIT;
      } else if (rtoTicks !== null) {
        rtoTicks = Math.max(0, rtoTicks - 1);
        if (rtoTicks === 0) {
          rtoTimeouts += 1;
          rtoTicks = RTO_INIT;
          dupAckCount = 0;
          fastRetransmittedSeqs = [];
          eventType = 'rto';
          bannerTone = 'danger';

          if (prev.mode === 'gbn') {
            // Go-Back-N retransmits EVERYTHING from sendBase .. nextSeq - 1
            const resentList: number[] = [];
            let wastedThisRto = 0;
            for (let s = sendBase; s < nextSeq; s++) {
              survivingWire.push({
                id: nextId++,
                kind: 'DATA',
                seq: s,
                isRetransmit: true,
                progress: 0,
              });
              resentList.push(s);
              totalTx += 1;
              retransmissions += 1;
              // Only count packets that actually arrived intact at the receiver and were discarded out-of-order
              if (s > sendBase && gbnDiscardedSeqs.includes(s)) {
                wastedRetransmissions += 1;
                wastedThisRto += 1;
              }
            }
            gbnDiscardedSeqs = [];
            notes.push(
              `RTO EXPIRED on #${sendBase}! Go-Back-N rewinds and re-sends entire window [${resentList.join(
                ', '
              )}] (${wastedThisRto} wasted retransmit${wastedThisRto === 1 ? '' : 's'})!`
            );
          } else {
            // Selective Repeat / SACK RTO retransmits only un-SACKed sendBase
            survivingWire.push({
              id: nextId++,
              kind: 'DATA',
              seq: sendBase,
              isRetransmit: true,
              progress: 0,
            });
            totalTx += 1;
            retransmissions += 1;
            notes.push(
              `RTO expired on #${sendBase}: Selective Repeat retransmits ONLY un-SACKed #${sendBase} (skips buffered [${formatSackRanges(
                senderSacked
              )}]).`
            );
          }
        }
      }

      const summary =
        sendBase > TOTAL_PACKETS
          ? `Transfer complete! ${
              prev.mode === 'gbn'
                ? 'Go-Back-N'
                : prev.mode === 'sr-pure'
                ? 'Textbook Selective Repeat'
                : 'TCP SACK'
            } sent ${totalTx} total packets (${retransmissions} retransmits, ${wastedRetransmissions} wasted). Switch modes to compare!`
          : notes.length > 0
          ? notes.join(' · ')
          : `Network tick ${prev.tick + 1}: packets advancing across wire.`;

      return {
        ...prev,
        tick: prev.tick + 1,
        sendBase,
        nextSeq,
        rcvExpected,
        rcvBuffer,
        senderSacked,
        gbnDiscardedSeqs,
        dupAckCount,
        fastRetransmittedSeqs,
        rtoTicks,
        dropPkt2Armed,
        wire: survivingWire,
        nextPacketId: nextId,
        totalTx,
        retransmissions,
        wastedRetransmissions,
        fastRetransmits,
        rtoTimeouts,
        discardedAtReceiver,
        bannerTone,
        bannerText: summary,
        lastEventType: eventType,
      };
    });
  };

  const getSenderSlotStyle = (pkt: number) => {
    const isAcked = pkt < sim.sendBase;
    const isSacked = sim.senderSacked.includes(pkt);
    const isInFlight = pkt >= sim.sendBase && pkt < sim.nextSeq;
    const isInWindow = pkt >= sim.sendBase && pkt <= windowEnd;

    if (isAcked) {
      return {
        bg: 'var(--ok-soft)',
        bd: 'var(--ok-border)',
        fg: 'var(--ok)',
        label: 'ACKed',
      };
    }
    if (isSacked) {
      return {
        bg: 'var(--teal-soft)',
        bd: 'var(--teal-border)',
        fg: 'var(--teal)',
        label: 'SACKed',
      };
    }
    if (isInFlight) {
      return {
        bg: 'var(--warn-soft)',
        bd: 'var(--warn-border)',
        fg: 'var(--warn)',
        label: 'In-Flight',
      };
    }
    if (isInWindow) {
      return {
        bg: 'var(--accent-soft)',
        bd: 'var(--accent-border)',
        fg: 'var(--accent)',
        label: 'Usable',
      };
    }
    return {
      bg: 'var(--bg-subtle)',
      bd: 'var(--border)',
      fg: 'var(--text-faint)',
      label: 'Blocked',
    };
  };

  const getReceiverSlotStyle = (pkt: number) => {
    if (pkt < sim.rcvExpected) {
      return {
        bg: 'var(--ok-soft)',
        bd: 'var(--ok-border)',
        fg: 'var(--ok)',
        label: 'Delivered',
      };
    }
    if (sim.rcvBuffer.includes(pkt)) {
      return {
        bg: 'var(--teal-soft)',
        bd: 'var(--teal-border)',
        fg: 'var(--teal)',
        label: 'Buffered',
      };
    }
    if (pkt === sim.rcvExpected) {
      return {
        bg: 'var(--accent-soft)',
        bd: 'var(--accent-border)',
        fg: 'var(--accent)',
        label: 'Expected',
      };
    }
    return {
      bg: 'var(--bg-subtle)',
      bd: 'var(--border)',
      fg: 'var(--text-faint)',
      label: 'Empty',
    };
  };

  const dataOnWire = sim.wire.filter((p) => p.kind === 'DATA');
  const acksOnWire = sim.wire.filter((p) => p.kind === 'ACK');

  return (
    <CustomLab
      title="Go-Back-N vs. Textbook Selective Repeat vs. TCP SACK (W = 4, Packets 1..8)"
      badge={
        sim.mode === 'gbn'
          ? 'Go-Back-N'
          : sim.mode === 'sr-pure'
          ? 'Textbook SR'
          : 'TCP SACK'
      }
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${sim.mode === 'gbn' ? 'active' : ''}`}
            onClick={() => handleModeChange('gbn')}
          >
            Go-Back-N (Cumulative)
          </button>
          <button
            type="button"
            className={`step-btn ${sim.mode === 'sr-pure' ? 'active' : ''}`}
            onClick={() => handleModeChange('sr-pure')}
          >
            Textbook SR (Per-Pkt ACK)
          </button>
          <button
            type="button"
            className={`step-btn ${sim.mode === 'sack' ? 'active' : ''}`}
            onClick={() => handleModeChange('sack')}
          >
            TCP SACK (3×Dup ACK)
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Action Controls Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.45rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className="step-btn"
              onClick={handleGuidedDemo}
              title="Reset, arm loss on #2, and launch window #1..#4"
            >
              <Play size={13} /> Guided #2-Drop Demo
            </button>
            <button
              type="button"
              className="step-btn primary"
              disabled={!canSendNext}
              onClick={handleSendNext}
            >
              <Send size={13} /> Send Next {sim.nextSeq <= TOTAL_PACKETS ? `(#${sim.nextSeq})` : ''}
            </button>
            <button
              type="button"
              className={`step-btn ${sim.dropPkt2Armed ? 'danger-active' : ''}`}
              onClick={handleDropPacket2}
              disabled={allDone}
            >
              <AlertTriangle size={13} />{' '}
              {sim.dropPkt2Armed ? 'Loss Armed on #2' : 'Drop #2'}
            </button>
            <button
              type="button"
              className="step-btn"
              disabled={!hasActivity || allDone}
              onClick={handleStepNetwork}
            >
              <FastForward size={13} /> Step Network
            </button>
            <button type="button" className="step-btn" onClick={handleReset}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          <div
            className="mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>Tick: {sim.tick}</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                color:
                  sim.rtoTicks !== null && sim.rtoTicks <= 2 ? 'var(--danger)' : 'var(--text-secondary)',
                fontWeight: 650,
              }}
            >
              <Timer size={13} />
              RTO(#{Math.min(sim.sendBase, TOTAL_PACKETS)}):{' '}
              {sim.rtoTicks === null ? 'idle' : `${sim.rtoTicks}t`}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                color: sim.dupAckCount >= 3 ? 'var(--ok)' : 'var(--text-secondary)',
                fontWeight: 650,
              }}
            >
              <Zap size={13} />
              Dup ACKs: {sim.dupAckCount}/3
            </span>
          </div>
        </div>

        {/* Status Banner */}
        <div
          ref={bannerRef}
          className={`lab-banner ${
            sim.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : sim.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : sim.bannerTone === 'danger'
              ? 'lab-banner--danger'
              : ''
          }`}
          style={{ fontSize: '0.82rem', padding: '0.5rem 0.8rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {sim.bannerTone === 'ok' && <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
            {sim.bannerTone === 'danger' && (
              <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />
            )}
            <span>{sim.bannerText}</span>
          </div>
        </div>

        {/* Sender Window Panel */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.45rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <span className="panel-box-title" style={{ margin: 0 }}>
              Sender Sliding Window [send_base={sim.sendBase} .. next_seq={sim.nextSeq}]
            </span>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem', fontSize: '0.67rem' }}>
              {[
                { label: 'ACKed', fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
                { label: 'SACKed', fg: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
                { label: 'In-Flight', fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
                { label: 'Usable', fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
                { label: 'Blocked', fg: 'var(--text-faint)', bg: 'var(--bg-subtle)', bd: 'var(--border)' },
              ].map((item) => (
                <span
                  key={item.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.22rem',
                    padding: '0.08rem 0.35rem',
                    borderRadius: 'var(--radius-xs)',
                    background: item.bg,
                    border: `1px solid ${item.bd}`,
                    color: item.fg,
                    fontWeight: 650,
                  }}
                >
                  {item.label}
                </span>
              ))}
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                W={WINDOW_SIZE} {sim.sendBase <= TOTAL_PACKETS ? `[${sim.sendBase}..${windowEnd}]` : 'Done'}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
              gap: '0.4rem',
            }}
          >
            {PACKET_NUMS.map((pkt) => {
              const st = getSenderSlotStyle(pkt);
              const inWin = pkt >= sim.sendBase && pkt <= windowEnd;
              const isDropTarget = pkt === 2 && sim.dropPkt2Armed;
              return (
                <div
                  key={pkt}
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-sm)',
                    border: inWin ? `2px solid ${st.fg}` : `1px solid ${st.bd}`,
                    background: st.bg,
                    padding: '0.38rem 0.25rem',
                    textAlign: 'center',
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                >
                  <div
                    className="mono"
                    style={{ fontSize: '0.8rem', fontWeight: 750, color: st.fg }}
                  >
                    #{pkt}
                  </div>
                  <div
                    style={{
                      fontSize: '0.64rem',
                      color: st.fg,
                      fontWeight: 600,
                      marginTop: '0.1rem',
                    }}
                  >
                    {isDropTarget ? 'Drop Armed' : st.label}
                  </div>
                  {pkt === sim.sendBase && (
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.6rem',
                        marginTop: '0.12rem',
                        color: 'var(--text)',
                        fontWeight: 700,
                      }}
                    >
                      base
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Network Wire (DATA -> and <- ACK) */}
        <div
          ref={wireRef}
          className="panel-box"
          style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
            }}
          >
            <span className="panel-box-title" style={{ margin: 0 }}>
              Network Channel (click any in-flight DATA packet to drop it)
            </span>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>
              2 ticks = 1-way delay (4 ticks = 1 RTT)
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {/* Forward Lane: DATA */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '76px minmax(0, 1fr) 76px',
                alignItems: 'center',
                gap: '0.45rem',
                minHeight: '32px',
                padding: '0.25rem 0.5rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent)' }}>
                DATA →
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', minWidth: 0 }}>
                {dataOnWire.length === 0 ? (
                  <span style={{ fontSize: '0.73rem', color: 'var(--text-faint)' }}>
                    (wire idle)
                  </span>
                ) : (
                  dataOnWire.map((pkt) => (
                    <button
                      key={pkt.id}
                      type="button"
                      className="wire-pkt-pill mono"
                      onClick={() => handleDropSpecificPacket(pkt.id)}
                      title="Click to drop this packet"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.16rem 0.48rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        cursor: pkt.dropped ? 'default' : 'pointer',
                        border: `1px solid ${
                          pkt.dropped
                            ? 'var(--danger)'
                            : pkt.isRetransmit
                            ? 'var(--purple)'
                            : 'var(--accent-border)'
                        }`,
                        background: pkt.dropped
                          ? 'var(--danger-soft)'
                          : pkt.isRetransmit
                          ? 'var(--purple-soft)'
                          : 'var(--accent-soft)',
                        color: pkt.dropped
                          ? 'var(--danger)'
                          : pkt.isRetransmit
                          ? 'var(--purple)'
                          : 'var(--accent)',
                        textDecoration: pkt.dropped ? 'line-through' : 'none',
                      }}
                    >
                      {pkt.dropped
                        ? `✕ #${pkt.seq} DROPPED`
                        : `${pkt.isRetransmit ? 'RETX ' : ''}#${pkt.seq} ${
                            pkt.progress === 0 ? '•→' : '→→'
                          }`}
                    </button>
                  ))
                )}
              </div>
              <ArrowRight size={14} style={{ color: 'var(--accent)', justifySelf: 'end' }} />
            </div>

            {/* Reverse Lane: ACK / SACK */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '76px minmax(0, 1fr) 76px',
                alignItems: 'center',
                gap: '0.45rem',
                minHeight: '32px',
                padding: '0.25rem 0.5rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
              }}
            >
              <ArrowLeft size={14} style={{ color: 'var(--ok)' }} />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', minWidth: 0 }}>
                {acksOnWire.length === 0 ? (
                  <span style={{ fontSize: '0.73rem', color: 'var(--text-faint)' }}>
                    (no ACKs in flight)
                  </span>
                ) : (
                  acksOnWire.map((ack) => {
                    const isDup = !ack.isIndividualAck && ack.seq < sim.sendBase;
                    return (
                      <span
                        key={ack.id}
                        className="wire-pkt-pill mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.16rem 0.48rem',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          border: `1px solid ${isDup ? 'var(--warn-border)' : 'var(--ok-border)'}`,
                          background: isDup ? 'var(--warn-soft)' : 'var(--ok-soft)',
                          color: isDup ? 'var(--warn)' : 'var(--ok)',
                        }}
                      >
                        {ack.progress === 0 ? '←•' : '←←'}{' '}
                        {ack.isIndividualAck ? `SR-ACK #${ack.seq}` : `ACK ${ack.seq}`}
                        {ack.sackBlocks && ack.sackBlocks.length > 0
                          ? ` + SACK[${formatSackRanges(ack.sackBlocks)}]`
                          : ''}
                      </span>
                    );
                  })
                )}
              </div>
              <span
                className="mono"
                style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ok)', justifySelf: 'end' }}
              >
                ← ACK
              </span>
            </div>
          </div>
        </div>

        {/* Receiver Buffer + Live Metrics */}
        <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.45rem',
              }}
            >
              <span className="panel-box-title" style={{ margin: 0 }}>
                Receiver ({sim.mode === 'gbn' ? 'No Out-of-Order Buffer' : 'Out-of-Order Buffer = W'})
              </span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                rcv_expected = #{sim.rcvExpected}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                gap: '0.3rem',
              }}
            >
              {PACKET_NUMS.map((pkt) => {
                const st = getReceiverSlotStyle(pkt);
                return (
                  <div
                    key={pkt}
                    style={{
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${st.bd}`,
                      background: st.bg,
                      padding: '0.3rem 0.15rem',
                      textAlign: 'center',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: st.fg }}>
                      #{pkt}
                    </div>
                    <div style={{ fontSize: '0.58rem', fontWeight: 600, color: st.fg }}>
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Efficiency Comparison Counters */}
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
              Recovery Telemetry (
              {sim.mode === 'gbn'
                ? 'Go-Back-N'
                : sim.mode === 'sr-pure'
                ? 'Textbook SR'
                : 'TCP SACK'}
              )
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '0.4rem',
              }}
            >
              <div
                style={{
                  padding: '0.35rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                }}
              >
                <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 750, color: 'var(--text)' }}>
                  {sim.totalTx}
                </div>
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>Total Sent</div>
              </div>
              <div
                style={{
                  padding: '0.35rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: sim.wastedRetransmissions > 0 ? 'var(--danger-soft)' : 'var(--ok-soft)',
                  border: `1px solid ${
                    sim.wastedRetransmissions > 0 ? 'var(--danger-border)' : 'var(--ok-border)'
                  }`,
                  textAlign: 'center',
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 750,
                    color: sim.wastedRetransmissions > 0 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {sim.wastedRetransmissions}
                </div>
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>Wasted Retx</div>
              </div>
              <div
                style={{
                  padding: '0.35rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                }}
              >
                <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 750, color: 'var(--ok)' }}>
                  {sim.fastRetransmits}
                </div>
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>Fast Retx</div>
              </div>
              <div
                style={{
                  padding: '0.35rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 750,
                    color: sim.rtoTimeouts > 0 ? 'var(--warn)' : 'var(--text-muted)',
                  }}
                >
                  {sim.rtoTimeouts}
                </div>
                <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>RTO Stalls</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
