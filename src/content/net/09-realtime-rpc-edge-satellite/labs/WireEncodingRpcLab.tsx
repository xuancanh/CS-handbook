import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  Binary,
  CheckCircle2,
  Cpu,
  Network,
  Play,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'wire' | 'lb';
type PriceDeltaPreset = -1 | -25 | 100000;
type PbSignedMode = 'sint32' | 'int32';
type LbMode = 'l4' | 'l4_age' | 'l7';

interface ByteToken {
  hex: string;
  role: 'header' | 'id' | 'delta' | 'trap' | 'symbol' | 'syntax';
  label: string;
}

const ORDER_ID = 150;
const SYMBOL = 'NVDA';

function toHex(byte: number): string {
  return (byte & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

function toHex32(u32: number): string {
  return '0x' + (u32 >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

function zigzag32(n: number): number {
  return ((n << 1) ^ (n >> 31)) >>> 0;
}

function encodeVarint32(u: number): number[] {
  let val = u >>> 0;
  const out: number[] = [];
  while (val >= 0x80) {
    out.push((val & 0x7f) | 0x80);
    val >>>= 7;
  }
  out.push(val & 0x7f);
  return out;
}

function encodeNaiveInt32Varint(n: number): number[] {
  // In Protobuf, negative int32 values are sign-extended to 64-bit two's complement (10 bytes!)
  let big = BigInt.asUintN(64, BigInt(n));
  const out: number[] = [];
  while (big >= 0x80n) {
    out.push(Number((big & 0x7fn) | 0x80n));
    big >>= 7n;
  }
  out.push(Number(big & 0x7fn));
  return out;
}

function encodeLe32(n: number): number[] {
  const u = n >>> 0;
  return [u & 0xff, (u >>> 8) & 0xff, (u >>> 16) & 0xff, (u >>> 24) & 0xff];
}

function encodeOrderJson(priceDelta: number): { text: string; bytes: ByteToken[] } {
  const text = `{"id":${ORDER_ID},"price_delta":${priceDelta},"symbol":"${SYMBOL}"}`;
  const deltaStr = String(priceDelta);
  const deltaStart = text.indexOf(deltaStr, text.indexOf('price_delta'));
  const deltaEnd = deltaStart + deltaStr.length;
  const idStart = text.indexOf(String(ORDER_ID));
  const idEnd = idStart + String(ORDER_ID).length;
  const symStart = text.indexOf(SYMBOL);
  const symEnd = symStart + SYMBOL.length;

  const bytes: ByteToken[] = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    let role: ByteToken['role'] = 'syntax';
    let label = `JSON char '${text[i]}'`;
    if (i >= deltaStart && i < deltaEnd) {
      role = 'delta';
      label = `price_delta ASCII '${text[i]}'`;
    } else if (i >= idStart && i < idEnd) {
      role = 'id';
      label = `id ASCII '${text[i]}'`;
    } else if (i >= symStart && i < symEnd) {
      role = 'symbol';
      label = `symbol ASCII '${text[i]}'`;
    }
    bytes.push({ hex: toHex(code), role, label });
  }
  return { text, bytes };
}

function encodeOrderProtobuf(
  priceDelta: number,
  signedMode: PbSignedMode
): {
  bytes: ByteToken[];
  zzVal: number;
  deltaVarint: number[];
  naiveInt32Varint: number[];
} {
  const tokens: ByteToken[] = [];

  // Field 1: uint32 id = 150 -> tag (1 << 3) | 0 = 0x08
  tokens.push({ hex: '08', role: 'header', label: 'Tag #1 (wire=0 VARINT)' });
  for (const b of encodeVarint32(ORDER_ID)) {
    tokens.push({ hex: toHex(b), role: 'id', label: `id=150 varint byte 0x${toHex(b)}` });
  }

  // Field 2: sint32 (ZigZag) vs naive int32 (sign-extended 64-bit two's complement)
  const zzVal = zigzag32(priceDelta);
  const deltaVarint = encodeVarint32(zzVal);
  const naiveInt32Varint = encodeNaiveInt32Varint(priceDelta);
  const activeVarint = signedMode === 'sint32' ? deltaVarint : naiveInt32Varint;
  const isTrap = signedMode === 'int32' && priceDelta < 0;

  tokens.push({
    hex: '10',
    role: 'header',
    label: `Tag #2 (wire=0 VARINT, ${signedMode})`,
  });
  for (const b of activeVarint) {
    tokens.push({
      hex: toHex(b),
      role: isTrap ? 'trap' : 'delta',
      label:
        signedMode === 'sint32'
          ? `ZigZag(${priceDelta})=${zzVal} varint 0x${toHex(b)}`
          : isTrap
          ? `Naive int32 sign-extended 64b two's complement byte 0x${toHex(b)} (10-byte trap!)`
          : `int32(${priceDelta}) varint 0x${toHex(b)}`,
    });
  }

  // Field 3: string symbol = "NVDA" -> tag (3 << 3) | 2 = 0x1A, len = 0x04
  tokens.push({ hex: '1A', role: 'header', label: 'Tag #3 (wire=2 LEN)' });
  tokens.push({ hex: '04', role: 'header', label: 'Length = 4 bytes' });
  for (let i = 0; i < SYMBOL.length; i++) {
    tokens.push({
      hex: toHex(SYMBOL.charCodeAt(i)),
      role: 'symbol',
      label: `symbol[${i}]='${SYMBOL[i]}'`,
    });
  }

  return { bytes: tokens, zzVal, deltaVarint, naiveInt32Varint };
}

function encodeOrderSbe(priceDelta: number): ByteToken[] {
  const tokens: ByteToken[] = [];
  // 8-byte SBE Message Header: blockLength=16, templateId=42, schemaId=1, version=1 (LE u16s)
  const hdr: [number, string][] = [
    [0x10, 'buf +0: SBE blockLength=16 (LE low byte)'],
    [0x00, 'buf +1: SBE blockLength=16 (LE high byte)'],
    [0x2a, 'buf +2: SBE templateId=42 (LE low byte)'],
    [0x00, 'buf +3: SBE templateId=42 (LE high byte)'],
    [0x01, 'buf +4: SBE schemaId=1 (LE low byte)'],
    [0x00, 'buf +5: SBE schemaId=1 (LE high byte)'],
    [0x01, 'buf +6: SBE version=1 (LE low byte)'],
    [0x00, 'buf +7: SBE version=1 (LE high byte)'],
  ];
  for (const [b, label] of hdr) {
    tokens.push({ hex: toHex(b), role: 'header', label });
  }
  // Buffer offset +8..+11 (body +0..+3): uint32 id = 150 (Little-Endian: 96 00 00 00)
  encodeLe32(ORDER_ID).forEach((b, i) => {
    tokens.push({
      hex: toHex(b),
      role: 'id',
      label: `buf +${8 + i} (body +${i}): uint32 id=150 (LE byte ${i})`,
    });
  });
  // Buffer offset +12..+15 (body +4..+7): int32 price_delta (Little-Endian two's complement)
  encodeLe32(priceDelta).forEach((b, i) => {
    tokens.push({
      hex: toHex(b),
      role: 'delta',
      label: `buf +${12 + i} (body +${4 + i}): int32 price_delta=${priceDelta} (LE byte ${i})`,
    });
  });
  // Buffer offset +16..+23 (body +8..+15): char symbol[8] (zero-padded fixed array)
  for (let i = 0; i < 8; i++) {
    const code = i < SYMBOL.length ? SYMBOL.charCodeAt(i) : 0;
    tokens.push({
      hex: toHex(code),
      role: 'symbol',
      label:
        i < SYMBOL.length
          ? `buf +${16 + i} (body +${8 + i}): '${SYMBOL[i]}'`
          : `buf +${16 + i} (body +${8 + i}): NUL pad`,
    });
  }
  return tokens;
}

const ROLE_STYLES: Record<
  ByteToken['role'],
  { bg: string; border: string; color: string }
> = {
  header: { bg: 'var(--purple-soft)', border: 'var(--purple-border)', color: 'var(--purple)' },
  id: { bg: 'var(--accent-soft)', border: 'var(--accent-border)', color: 'var(--accent)' },
  delta: { bg: 'var(--warn-soft)', border: 'var(--warn-border)', color: 'var(--warn)' },
  trap: { bg: 'var(--danger-soft)', border: 'var(--danger)', color: 'var(--danger)' },
  symbol: { bg: 'var(--teal-soft)', border: 'var(--teal-border)', color: 'var(--teal)' },
  syntax: { bg: 'var(--bg-subtle)', border: 'var(--border)', color: 'var(--text-faint)' },
};

const CLIENTS = [
  { id: 'A', label: 'Client A', y: 38, l4Pod: 0 },
  { id: 'B', label: 'Client B', y: 92, l4Pod: 1 },
  { id: 'C', label: 'Client C', y: 146, l4Pod: 0 },
  { id: 'D', label: 'Client D', y: 200, l4Pod: 1 },
] as const;

const PODS = [
  { id: 'P1', label: 'Pod 1', sub: '10.42.1.11 (existing)', y: 52, isNew: false },
  { id: 'P2', label: 'Pod 2', sub: '10.42.1.12 (existing)', y: 119, isNew: false },
  { id: 'P3', label: 'Pod 3', sub: '10.42.1.13 (NEW Autoscaled)', y: 186, isNew: true },
] as const;

export function WireEncodingRpcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('wire');

  // Tab 1 state
  const [priceDelta, setPriceDelta] = useState<PriceDeltaPreset>(-25);
  const [pbSignedMode, setPbSignedMode] = useState<PbSignedMode>('sint32');
  const wireContainerRef = useRef<HTMLDivElement>(null);

  // Tab 2 state
  const [lbMode, setLbMode] = useState<LbMode>('l4');
  const [burstCount, setBurstCount] = useState(1);
  const [pulseSeq, setPulseSeq] = useState(0);
  const lbSvgRef = useRef<SVGSVGElement>(null);

  const jsonData = useMemo(() => encodeOrderJson(priceDelta), [priceDelta]);
  const pbData = useMemo(
    () => encodeOrderProtobuf(priceDelta, pbSignedMode),
    [priceDelta, pbSignedMode]
  );
  const sbeBytes = useMemo(() => encodeOrderSbe(priceDelta), [priceDelta]);

  // Animate highlighted price_delta bytes on preset or signed-mode toggle
  useGSAP(
    () => {
      if (tab !== 'wire' || reducedMotion || !wireContainerRef.current) return;
      const deltaChips = wireContainerRef.current.querySelectorAll('.wire-byte-delta');
      gsap.fromTo(
        deltaChips,
        { scale: 1.18, y: -2 },
        { scale: 1, y: 0, duration: 0.28, stagger: 0.015, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: wireContainerRef, dependencies: [priceDelta, pbSignedMode, tab, reducedMotion] }
  );

  // Animate RPC streams flowing across the LB topology SVG
  useGSAP(
    () => {
      if (tab !== 'lb' || reducedMotion || !lbSvgRef.current) return;
      const dots = lbSvgRef.current.querySelectorAll<SVGCircleElement>('.rpc-dot');
      dots.forEach((dot, idx) => {
        const x1 = Number(dot.dataset.x1 ?? 0);
        const y1 = Number(dot.dataset.y1 ?? 0);
        const x2 = Number(dot.dataset.x2 ?? 0);
        const y2 = Number(dot.dataset.y2 ?? 0);
        gsap.fromTo(
          dot,
          { attr: { cx: x1, cy: y1 }, opacity: 0.95 },
          {
            attr: { cx: x2, cy: y2 },
            opacity: 0.15,
            duration: 0.65,
            delay: (idx % 6) * 0.055,
            ease: 'power1.inOut',
            overwrite: 'auto',
          }
        );
      });
    },
    { scope: lbSvgRef, dependencies: [lbMode, pulseSeq, tab, reducedMotion] }
  );

  const totalRpcs = burstCount * 12;
  const podStats = useMemo(() => {
    if (lbMode === 'l4') {
      const p1 = totalRpcs / 2;
      const p2 = totalRpcs / 2;
      return [
        { rpcs: p1, pct: 50, cpu: Math.min(96, 48 + burstCount * 12) },
        { rpcs: p2, pct: 50, cpu: Math.min(96, 48 + burstCount * 12) },
        { rpcs: 0, pct: 0, cpu: 0 },
      ];
    }
    if (lbMode === 'l4_age') {
      // Periodic GOAWAY drains sockets gradually: burst 1 is mid-rotation, burst >= 2 converges to ~33% each
      if (burstCount === 1) {
        return [
          { rpcs: 5, pct: 42, cpu: 46 },
          { rpcs: 5, pct: 42, cpu: 46 },
          { rpcs: 2, pct: 16, cpu: 20 },
        ];
      }
      const p3 = Math.round(totalRpcs * 0.31);
      const p1 = Math.round((totalRpcs - p3) / 2);
      const p2 = totalRpcs - p3 - p1;
      const avgCpu = Math.min(84, 33 + burstCount * 8);
      return [
        { rpcs: p1, pct: Math.round((p1 / totalRpcs) * 100), cpu: avgCpu },
        { rpcs: p2, pct: Math.round((p2 / totalRpcs) * 100), cpu: avgCpu },
        { rpcs: p3, pct: Math.round((p3 / totalRpcs) * 100), cpu: Math.max(24, avgCpu - 4) },
      ];
    }
    const perPod = totalRpcs / 3;
    const balancedCpu = Math.min(82, 32 + burstCount * 8);
    return [
      { rpcs: perPod, pct: 33, cpu: balancedCpu },
      { rpcs: perPod, pct: 33, cpu: balancedCpu },
      { rpcs: perPod, pct: 33, cpu: balancedCpu },
    ];
  }, [lbMode, totalRpcs, burstCount]);

  const shiftedLeft = (priceDelta << 1) >>> 0;
  const signMask = (priceDelta >> 31) >>> 0;

  return (
    <CustomLab
      title="Wire Encoding Inspector & gRPC HTTP/2 Load Balancing Simulator"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'wire' ? 'primary' : ''}`}
            onClick={() => setTab('wire')}
          >
            <Binary size={13} /> Wire Encoding Inspector
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'lb' ? 'primary' : ''}`}
            onClick={() => setTab('lb')}
          >
            <Network size={13} /> gRPC L4 vs. L7 LB
          </button>
        </div>
      }
    >
      {tab === 'wire' ? (
        <div ref={wireContainerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {/* Struct selector bar */}
          <div className="lab-banner" style={{ padding: '0.5rem 0.8rem' }}>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              <strong>OrderEvent</strong> &#123; id: <span style={{ color: 'var(--accent)' }}>150</span>,{' '}
              price_delta:{' '}
              <span style={{ color: 'var(--warn)', fontWeight: 700 }}>
                {priceDelta > 0 ? `+${priceDelta}` : priceDelta}
              </span>
              , symbol: <span style={{ color: 'var(--teal)' }}>&quot;NVDA&quot;</span> &#125;
            </div>
            <div className="prim-controls">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Set price_delta:</span>
              {([-1, -25, 100000] as PriceDeltaPreset[]).map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`step-pill mono ${priceDelta === val ? 'active' : ''}`}
                  onClick={() => setPriceDelta(val)}
                >
                  {val > 0 ? `+${val}` : val}
                </button>
              ))}
            </div>
          </div>

          {/* 3-format comparison cards */}
          <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
            {/* JSON */}
            <div className="panel-box" style={{ padding: '0.7rem 0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--danger)' }}>
                  1. JSON (UTF-8 Text)
                </span>
                <span className="status-pill mono" style={{ background: 'var(--danger-soft)', color: 'var(--danger)', borderColor: 'var(--danger-border)' }}>
                  {jsonData.bytes.length} B
                </span>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.69rem',
                  padding: '0.3rem 0.45rem',
                  borderRadius: 4,
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  overflowX: 'auto',
                  whiteSpace: 'nowrap',
                  marginBottom: '0.45rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {jsonData.text}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5px', marginBottom: '0.4rem' }}>
                {jsonData.bytes.map((tok, idx) => {
                  const st = ROLE_STYLES[tok.role];
                  return (
                    <span
                      key={idx}
                      title={tok.label}
                      className={`mono ${tok.role === 'delta' ? 'wire-byte-delta' : ''}`}
                      style={{
                        fontSize: '0.62rem',
                        padding: '1px 3px',
                        borderRadius: 3,
                        background: st.bg,
                        border: `1px solid ${st.border}`,
                        color: st.color,
                        fontWeight: tok.role === 'delta' ? 700 : 500,
                      }}
                    >
                      {tok.hex}
                    </span>
                  );
                })}
              </div>
              <div className="kv-list" style={{ fontSize: '0.73rem', gap: '0.2rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Decode cost</span>
                  <strong className="mono" style={{ color: 'var(--danger)' }}>~1,400 ns · 4+ heap allocs</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Why slow?</span>
                  <span style={{ color: 'var(--text-secondary)' }}>UTF-8 scan + field keys + atoi</span>
                </div>
              </div>
            </div>

            {/* Protobuf */}
            <div
              className="panel-box"
              style={{
                padding: '0.7rem 0.8rem',
                borderColor:
                  pbSignedMode === 'int32' && priceDelta < 0
                    ? 'var(--danger)'
                    : 'var(--accent-border)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', gap: '0.35rem' }}>
                <span
                  className="panel-box-title"
                  style={{
                    margin: 0,
                    textTransform: 'none',
                    color:
                      pbSignedMode === 'int32' && priceDelta < 0
                        ? 'var(--danger)'
                        : 'var(--accent)',
                  }}
                >
                  2. Protobuf ({pbSignedMode === 'sint32' ? 'sint32 ZigZag' : 'naive int32'})
                </span>
                <span
                  className="status-pill mono"
                  style={{
                    background:
                      pbSignedMode === 'int32' && priceDelta < 0
                        ? 'var(--danger-soft)'
                        : 'var(--accent-soft)',
                    color:
                      pbSignedMode === 'int32' && priceDelta < 0
                        ? 'var(--danger)'
                        : 'var(--accent)',
                    borderColor:
                      pbSignedMode === 'int32' && priceDelta < 0
                        ? 'var(--danger-border)'
                        : 'var(--accent-border)',
                  }}
                >
                  {pbData.bytes.length} B (+5 B gRPC)
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginBottom: '0.4rem',
                }}
              >
                <span className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-secondary)' }}>
                  #1:u32(150) · #2:{pbSignedMode}({priceDelta}) · #3:str(4)
                </span>
                <div style={{ display: 'flex', gap: '3px' }}>
                  <button
                    type="button"
                    className={`step-pill mono ${pbSignedMode === 'sint32' ? 'active' : ''}`}
                    style={{ fontSize: '0.66rem', padding: '1px 6px' }}
                    onClick={() => setPbSignedMode('sint32')}
                  >
                    sint32
                  </button>
                  <button
                    type="button"
                    className={`step-pill mono ${pbSignedMode === 'int32' ? 'active' : ''}`}
                    style={{
                      fontSize: '0.66rem',
                      padding: '1px 6px',
                      borderColor:
                        pbSignedMode === 'int32' && priceDelta < 0 ? 'var(--danger)' : undefined,
                      color:
                        pbSignedMode === 'int32' && priceDelta < 0 ? 'var(--danger)' : undefined,
                    }}
                    onClick={() => setPbSignedMode('int32')}
                  >
                    int32
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3.5px', marginBottom: '0.45rem' }}>
                {pbData.bytes.map((tok, idx) => {
                  const st = ROLE_STYLES[tok.role];
                  return (
                    <span
                      key={idx}
                      title={tok.label}
                      className={`mono ${tok.role === 'delta' || tok.role === 'trap' ? 'wire-byte-delta' : ''}`}
                      style={{
                        fontSize: '0.71rem',
                        padding: '1.5px 4.5px',
                        borderRadius: 4,
                        background: st.bg,
                        border: `1px solid ${st.border}`,
                        color: st.color,
                        fontWeight: 700,
                      }}
                    >
                      {tok.hex}
                    </span>
                  );
                })}
              </div>
              <div className="kv-list" style={{ fontSize: '0.73rem', gap: '0.2rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Decode cost</span>
                  <strong className="mono" style={{ color: 'var(--accent)' }}>~180 ns · 1–2 allocs (copy)</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Delta wire size</span>
                  <strong
                    className="mono"
                    style={{ color: priceDelta < 0 ? 'var(--danger)' : 'var(--ok)' }}
                  >
                    {pbData.deltaVarint.length} B (sint32) vs. {pbData.naiveInt32Varint.length} B (int32)
                  </strong>
                </div>
              </div>
            </div>

            {/* Zero-Copy SBE / FlatBuffers / Cap'n Proto */}
            <div className="panel-box" style={{ padding: '0.7rem 0.8rem', borderColor: 'var(--ok-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="panel-box-title" style={{ margin: 0, color: 'var(--ok)' }}>
                  3. Zero-Copy Binary (HFT SBE)
                </span>
                <span className="status-pill mono" style={{ background: 'var(--ok-soft)', color: 'var(--ok)', borderColor: 'var(--ok-border)' }}>
                  {sbeBytes.length} B fixed
                </span>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.68rem',
                  padding: '0.3rem 0.45rem',
                  borderRadius: 4,
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  marginBottom: '0.45rem',
                  color: 'var(--text-secondary)',
                }}
              >
                Hdr[8]@+0 | id@+8 | delta@+12 | sym[8]@+16 (LE)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3.5px', marginBottom: '0.45rem' }}>
                {sbeBytes.map((tok, idx) => {
                  const st = ROLE_STYLES[tok.role];
                  return (
                    <span
                      key={idx}
                      title={tok.label}
                      className={`mono ${tok.role === 'delta' ? 'wire-byte-delta' : ''}`}
                      style={{
                        fontSize: '0.7rem',
                        padding: '1.5px 4px',
                        borderRadius: 4,
                        background: st.bg,
                        border: `1px solid ${st.border}`,
                        color: st.color,
                        fontWeight: tok.role === 'delta' ? 700 : 600,
                      }}
                    >
                      {tok.hex}
                    </span>
                  );
                })}
              </div>
              <div className="kv-list" style={{ fontSize: '0.73rem', gap: '0.2rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Decode cost</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>~5 ns · 0 allocs · 0 copies</strong>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Read op</span>
                  <span className="mono" style={{ color: 'var(--text-secondary)' }}>*(int32_t*)(buf + 12)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live ZigZag bit-math strip */}
          <div
            className={`lab-banner ${
              pbSignedMode === 'int32' && priceDelta < 0 ? 'lab-banner--danger' : 'lab-banner--warn'
            }`}
            style={{ padding: '0.52rem 0.85rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
              <Zap
                size={15}
                style={{
                  color: pbSignedMode === 'int32' && priceDelta < 0 ? 'var(--danger)' : 'var(--warn)',
                  flexShrink: 0,
                }}
              />
              {pbSignedMode === 'int32' && priceDelta < 0 ? (
                <>
                  <strong>Naive int32 10-Byte Trap Active:</strong>
                  <span className="mono">
                    {priceDelta} → 64-bit two&apos;s complement →{' '}
                    <strong style={{ color: 'var(--danger)' }}>
                      [{pbData.naiveInt32Varint.map((b) => toHex(b)).join(' ')}] (10 bytes!)
                    </strong>
                  </span>
                </>
              ) : (
                <>
                  <strong>ZigZag 32-bit Math:</strong>
                  <span className="mono">
                    (n &lt;&lt; 1) ^ (n &gt;&gt; 31) = {toHex32(shiftedLeft)} ^ {toHex32(signMask)} ={' '}
                    <strong style={{ color: 'var(--warn)' }}>
                      {pbData.zzVal} (0x{pbData.zzVal.toString(16).toUpperCase()})
                    </strong>
                  </span>
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    → Varint: [{pbData.deltaVarint.map((b) => `0x${toHex(b)}`).join(' ')}]
                  </span>
                </>
              )}
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
              {pbSignedMode === 'int32' && priceDelta < 0
                ? 'Switch back to sint32 above to apply ZigZag and shrink those 10 red bytes down to 1 byte! Notice SBE stores 150 in Little-Endian (LSB first: 96 00 00 00) so x86-64/ARM64 loads it with zero byte-swapping.'
                : priceDelta < 0
                ? `Saved ${pbData.naiveInt32Varint.length - pbData.deltaVarint.length} bytes vs. naive int32 (toggle int32 above to watch it explode to 10 red bytes!). SBE uses Little-Endian (LSB first: 150 = 96 00 00 00).`
                : 'For large positive integers, ZigZag doubles magnitude (100000 → 200000 = 3 B). SBE uses Little-Endian (LSB first) for zero-swap CPU loads.'}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {/* Controls bar */}
          <div className="lab-banner" style={{ padding: '0.5rem 0.8rem', flexWrap: 'wrap', gap: '0.45rem' }}>
            <div className="prim-controls" style={{ flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-btn ${lbMode === 'l4' ? 'danger-active' : ''}`}
                onClick={() => {
                  setLbMode('l4');
                  setPulseSeq((s) => s + 1);
                }}
              >
                <AlertTriangle size={13} /> L4 LB (ClusterIP / NLB)
              </button>
              <button
                type="button"
                className={`step-btn ${lbMode === 'l4_age' ? 'active' : ''}`}
                style={
                  lbMode === 'l4_age'
                    ? { borderColor: 'var(--purple)', color: 'var(--purple)', background: 'var(--purple-soft)' }
                    : undefined
                }
                onClick={() => {
                  setLbMode('l4_age');
                  setPulseSeq((s) => s + 1);
                }}
              >
                <RotateCcw size={13} /> L4 + MAX_CONNECTION_AGE (GOAWAY)
              </button>
              <button
                type="button"
                className={`step-btn ${lbMode === 'l7' ? 'active' : ''}`}
                onClick={() => {
                  setLbMode('l7');
                  setPulseSeq((s) => s + 1);
                }}
              >
                <CheckCircle2 size={13} /> L7 Proxy (Envoy) / Client-Side LB
              </button>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn primary"
                onClick={() => {
                  setBurstCount((c) => Math.min(8, c + 1));
                  setPulseSeq((s) => s + 1);
                }}
              >
                <Play size={13} /> Send +12 RPCs ({totalRpcs} sent)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setBurstCount(1);
                  setPulseSeq((s) => s + 1);
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {/* Topology SVG */}
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <svg
              ref={lbSvgRef}
              viewBox="0 0 820 236"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Simulation of 4 gRPC HTTP/2 microservice clients routing through an L4 vs L7 load balancer to 3 backend pods including a newly autoscaled Pod 3"
            >
              {/* Left lines: Clients -> LB */}
              {CLIENTS.map((c) => (
                <g key={c.id}>
                  <line
                    x1="168"
                    y1={c.y}
                    x2="335"
                    y2="119"
                    stroke={
                      lbMode === 'l4'
                        ? 'var(--accent)'
                        : lbMode === 'l4_age'
                        ? 'var(--purple)'
                        : 'var(--ok)'
                    }
                    strokeWidth="2"
                    opacity="0.7"
                  />
                  <circle
                    className="rpc-dot"
                    data-x1="168"
                    data-y1={c.y}
                    data-x2="335"
                    data-y2="119"
                    cx="250"
                    cy={(c.y + 119) / 2}
                    r="4.5"
                    fill={
                      lbMode === 'l4'
                        ? 'var(--accent)'
                        : lbMode === 'l4_age'
                        ? 'var(--purple)'
                        : 'var(--ok)'
                    }
                  />
                </g>
              ))}

              {/* Right lines: LB -> Pods */}
              {PODS.map((p, idx) => {
                const isStarved = lbMode === 'l4' && idx === 2;
                return (
                  <g key={p.id}>
                    <line
                      x1="485"
                      y1="119"
                      x2="618"
                      y2={p.y}
                      stroke={
                        isStarved
                          ? 'var(--border-strong)'
                          : lbMode === 'l4'
                          ? 'var(--danger)'
                          : lbMode === 'l4_age'
                          ? 'var(--purple)'
                          : 'var(--ok)'
                      }
                      strokeWidth={isStarved ? 1.5 : 2.6}
                      strokeDasharray={isStarved ? '6 5' : undefined}
                      opacity={isStarved ? 0.55 : 0.85}
                    />
                    {!isStarved && (
                      <>
                        <circle
                          className="rpc-dot"
                          data-x1="485"
                          data-y1="119"
                          data-x2="618"
                          data-y2={p.y}
                          cx="552"
                          cy={(119 + p.y) / 2}
                          r="5"
                          fill={
                            lbMode === 'l4'
                              ? 'var(--danger)'
                              : lbMode === 'l4_age'
                              ? 'var(--purple)'
                              : 'var(--ok)'
                          }
                        />
                        <circle
                          className="rpc-dot"
                          data-x1="485"
                          data-y1="119"
                          data-x2="618"
                          data-y2={p.y}
                          cx="530"
                          cy={(119 + p.y) / 2}
                          r="4"
                          fill={
                            lbMode === 'l4'
                              ? 'var(--warn)'
                              : lbMode === 'l4_age'
                              ? 'var(--accent)'
                              : 'var(--teal)'
                          }
                        />
                      </>
                    )}
                  </g>
                );
              })}

              {/* Clients */}
              {CLIENTS.map((c) => (
                <g key={c.id}>
                  <rect
                    x="14"
                    y={c.y - 19}
                    width="154"
                    height="38"
                    rx="7"
                    fill="var(--bg-subtle)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.4"
                  />
                  <text
                    x="26"
                    y={c.y - 3}
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {c.label}
                  </text>
                  <text
                    x="26"
                    y={c.y + 11}
                    fontSize="8.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {lbMode === 'l4'
                      ? `1 TCP socket → Pod ${c.l4Pod + 1}`
                      : lbMode === 'l4_age'
                      ? 'Re-dials on GOAWAY + jitter'
                      : 'HTTP/2 RPC streams'}
                  </text>
                </g>
              ))}

              {/* Center Load Balancer */}
              <rect
                x="335"
                y="68"
                width="150"
                height="102"
                rx="10"
                fill={
                  lbMode === 'l4'
                    ? 'var(--danger-soft)'
                    : lbMode === 'l4_age'
                    ? 'var(--purple-soft)'
                    : 'var(--ok-soft)'
                }
                stroke={
                  lbMode === 'l4'
                    ? 'var(--danger)'
                    : lbMode === 'l4_age'
                    ? 'var(--purple)'
                    : 'var(--ok)'
                }
                strokeWidth="1.8"
              />
              <text
                x="410"
                y="93"
                textAnchor="middle"
                fontSize="11.2"
                fontWeight="750"
                fill={
                  lbMode === 'l4'
                    ? 'var(--danger)'
                    : lbMode === 'l4_age'
                    ? 'var(--purple)'
                    : 'var(--ok)'
                }
              >
                {lbMode === 'l4'
                  ? 'L4 Load Balancer'
                  : lbMode === 'l4_age'
                  ? 'L4 + GOAWAY Rotate'
                  : 'L7 Envoy / Client LB'}
              </text>
              <text
                x="410"
                y="112"
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono)"
                fill="var(--text-secondary)"
              >
                {lbMode === 'l4'
                  ? 'Routes per TCP SYN'
                  : lbMode === 'l4_age'
                  ? 'Fresh SYN every 5m±10%'
                  : 'Routes per HTTP/2 RPC'}
              </text>
              <text
                x="410"
                y="129"
                textAnchor="middle"
                fontSize="8.6"
                fill="var(--text-muted)"
              >
                {lbMode === 'l4'
                  ? 'Blind to HTTP/2 streams'
                  : lbMode === 'l4_age'
                  ? 'Graceful HTTP/2 drain'
                  : 'Inspects HEADERS frame'}
              </text>
              <text
                x="410"
                y="153"
                textAnchor="middle"
                fontSize="8.8"
                fontFamily="var(--font-mono)"
                fontWeight="700"
                fill={
                  lbMode === 'l4'
                    ? 'var(--danger)'
                    : lbMode === 'l4_age'
                    ? 'var(--purple)'
                    : 'var(--ok)'
                }
              >
                {lbMode === 'l4'
                  ? '4 pinned TCP conns'
                  : lbMode === 'l4_age'
                  ? 'Re-hashes across 3 pods'
                  : '3 active backend pools'}
              </text>

              {/* Backend Pods */}
              {PODS.map((p, idx) => {
                const st = podStats[idx];
                const isStarved = lbMode === 'l4' && idx === 2;
                const isHot = lbMode === 'l4' && idx < 2;
                const strokeColor = isStarved
                  ? 'var(--warn)'
                  : isHot
                  ? 'var(--danger)'
                  : lbMode === 'l4_age'
                  ? 'var(--purple)'
                  : 'var(--ok)';
                const fillBg = isStarved
                  ? 'var(--warn-soft)'
                  : isHot
                  ? 'var(--danger-soft)'
                  : lbMode === 'l4_age'
                  ? 'var(--purple-soft)'
                  : 'var(--ok-soft)';

                return (
                  <g key={p.id}>
                    <rect
                      x="618"
                      y={p.y - 26}
                      width="190"
                      height="52"
                      rx="8"
                      fill={fillBg}
                      stroke={strokeColor}
                      strokeWidth="1.6"
                    />
                    <text
                      x="630"
                      y={p.y - 9}
                      fontSize="11"
                      fontWeight="750"
                      fill="var(--text)"
                    >
                      {p.label}{' '}
                      <tspan fontSize="8.6" fontWeight="600" fill={strokeColor}>
                        {isStarved
                          ? '[IDLE 0%]'
                          : isHot
                          ? '[HOT 50%]'
                          : lbMode === 'l4_age'
                          ? `[ROTATING ${st.pct}%]`
                          : '[BALANCED 33%]'}
                      </tspan>
                    </text>
                    <text
                      x="630"
                      y={p.y + 4}
                      fontSize="8.4"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      {p.sub} · {st.rpcs} RPCs
                    </text>
                    {/* CPU bar */}
                    <rect
                      x="630"
                      y={p.y + 11}
                      width="124"
                      height="7"
                      rx="3"
                      fill="var(--bg-elevated)"
                      stroke="var(--border)"
                    />
                    <rect
                      x="630"
                      y={p.y + 11}
                      width={(124 * st.cpu) / 100}
                      height="7"
                      rx="3"
                      fill={strokeColor}
                    />
                    <text
                      x="798"
                      y={p.y + 18}
                      textAnchor="end"
                      fontSize="8.5"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill={strokeColor}
                    >
                      {st.cpu}% CPU
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Diagnostic explanation banner */}
          <div
            className={`lab-banner ${
              lbMode === 'l4'
                ? 'lab-banner--danger'
                : lbMode === 'l4_age'
                ? 'lab-banner--warn'
                : 'lab-banner--ok'
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
              {lbMode === 'l4' ? (
                <Activity size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              ) : (
                <Cpu
                  size={16}
                  style={{
                    color: lbMode === 'l4_age' ? 'var(--purple)' : 'var(--ok)',
                    flexShrink: 0,
                  }}
                />
              )}
              <span>
                {lbMode === 'l4' ? (
                  <>
                    <strong>L4 Connection-Pinning Skew:</strong> Clients A–D opened long-lived HTTP/2 TCP sockets to Pods 1 &amp; 2{' '}
                    <em>before</em> the Horizontal Pod Autoscaler (HPA) added Pod 3. Because an L4 LB only picks a backend on TCP <span className="mono">SYN</span>, all{' '}
                    <span className="mono">{totalRpcs}</span> multiplexed RPCs stay trapped on Pods 1 &amp; 2 while Pod 3 sits at{' '}
                    <strong className="mono">0% CPU</strong>!
                  </>
                ) : lbMode === 'l4_age' ? (
                  <>
                    <strong>L4 + Server <span className="mono">MAX_CONNECTION_AGE</span> (HTTP/2 <span className="mono">GOAWAY</span>):</strong> Without deploying an L7 proxy, servers gracefully drain sockets every ~5 min ± 10% jitter. Clients finish in-flight RPCs and open fresh TCP connections—allowing the L4 LB to re-hash traffic onto newly autoscaled Pod 3 across rotation cycles!
                  </>
                ) : (
                  <>
                    <strong>Per-RPC L7 / Client-Side Rebalancing:</strong> Terminating HTTP/2 at an L7 proxy (Envoy / Gateway API) or using a headless Service + gRPC client-side round-robin routes each individual RPC stream across all 3 pods immediately (<strong className="mono">33% / 33% / 33%</strong>).
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
