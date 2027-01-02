import { useMemo, useState } from 'react';
import { GitBranch, RotateCcw, ShieldAlert, ShieldCheck, Layers } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type TreeMode = 'merkle' | 'mpt' | 'verkle' | 'eip7864';

const BASE_LEAVES = [
  'tx0: A→B 1.5',
  'tx1: C→D 0.8',
  'tx2: E→F 4.2',
  'tx3: G→H 0.3',
  'tx4: B→E 2.0',
  'tx5: D→A 0.5',
  'tx6: F→G 1.1',
  'tx7: H→C 3.0',
];

function fnvHashHex(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MerkleMptVerkleProofLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<TreeMode>('merkle');
  const [selectedLeaf, setSelectedLeaf] = useState(2);
  const [tamperIdx, setTamperIdx] = useState<number | null>(null);
  const [stateExp, setStateExp] = useState(28); // 2^28 ≈ 268M accounts/keys

  const stateSize = useMemo(() => Math.pow(2, stateExp), [stateExp]);

  // Build 8-leaf domain-separated binary Merkle tree (clean & tampered)
  const tree = useMemo(() => {
    const compute = (leaves: string[]) => {
      const l0 = leaves.map((v) => fnvHashHex(`0x00|${v}`));
      const l1 = [0, 1, 2, 3].map((i) => fnvHashHex(`0x01|${l0[2 * i]}|${l0[2 * i + 1]}`));
      const l2 = [0, 1].map((i) => fnvHashHex(`0x01|${l1[2 * i]}|${l1[2 * i + 1]}`));
      const root = fnvHashHex(`0x01|${l2[0]}|${l2[1]}`);
      return [l0, l1, l2, [root]];
    };

    const cleanLeaves = BASE_LEAVES;
    const tamperedLeaves = BASE_LEAVES.map((v, idx) =>
      tamperIdx === idx ? `${v} [TAMPERED]` : v
    );
    return {
      clean: compute(cleanLeaves),
      current: compute(tamperedLeaves),
      leaves: tamperedLeaves,
    };
  }, [tamperIdx]);

  // Sibling indices needed to prove selectedLeaf in the 8-leaf tree
  const proofPath = useMemo(() => {
    const siblings: Array<{ level: number; idx: number; side: 'L' | 'R' }> = [];
    let cur = selectedLeaf;
    for (let lvl = 0; lvl < 3; lvl++) {
      const sib = cur ^ 1;
      siblings.push({ level: lvl, idx: sib, side: sib < cur ? 'L' : 'R' });
      cur = cur >> 1;
    }
    return siblings;
  }, [selectedLeaf]);

  const isOnPath = (level: number, idx: number) => {
    let cur = selectedLeaf;
    for (let l = 0; l < level; l++) cur = cur >> 1;
    return cur === idx;
  };

  const isSibling = (level: number, idx: number) =>
    proofPath.some((p) => p.level === level && p.idx === idx);

  const rootMatches = tree.clean[3][0] === tree.current[3][0];

  // Asymptotic / realistic single-key proof sizes across the 4 state structures
  const metrics = useMemo(() => {
    const depthBin = stateExp;
    const depthHex = Math.ceil(stateExp / 4); // Ethereum MPT branch factor 16
    const depthVerkle = Math.ceil(stateExp / 8); // Verkle branch factor 256

    const merkleBytes = depthBin * 32;
    const mptBytes = depthHex * (15 * 32 + 52); // avg RLP branch node overhead ≈ 532 B/level
    const verkleBytes = depthVerkle * 48 + 148; // IPA commitments (48B each, or 32B banderwagon) + opening proof
    const eip7864Bytes = (depthBin - 8) * 32 + 256; // 32B stem + 256-slot subtree sibling hashes

    return {
      merkle: {
        label: 'Binary Merkle (SPV)',
        depth: depthBin,
        bytes: merkleBytes,
        ops: `${depthBin} SHA-256`,
        branching: '2',
        note: 'Minimal sibling hashes, no key-value extension nodes.',
      },
      mpt: {
        label: 'Ethereum MPT (Hexary)',
        depth: depthHex,
        bytes: mptBytes,
        ops: `${depthHex} Keccak-256 + RLP`,
        branching: '16',
        note: '15 sibling hashes per branch node blow up witness size.',
      },
      verkle: {
        label: 'Verkle Tree (IPA)',
        depth: depthVerkle,
        bytes: verkleBytes,
        ops: `${depthVerkle} MSM / IPA verify`,
        branching: '256',
        note: 'Single vector-commitment opening compresses 255 siblings out.',
      },
      eip7864: {
        label: 'EIP-7864 Binary Trie',
        depth: depthBin - 7,
        bytes: eip7864Bytes,
        ops: `${depthBin - 7} BLAKE3 / Poseidon`,
        branching: '2 (256-leaf stem)',
        note: 'Quantum-safe hash trie grouping code + storage under one 31B stem.',
      },
    } as const;
  }, [stateExp]);

  const activeMetric = metrics[mode];

  return (
    <CustomLab
      title="Merkle, MPT, Verkle & EIP-7864 Proof Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setTamperIdx(null);
            setSelectedLeaf(2);
            setStateExp(28);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className={`lab-banner ${rootMatches ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          {rootMatches ? <ShieldCheck size={16} color="var(--ok)" /> : <ShieldAlert size={16} color="var(--danger)" />}
          <span>
            {rootMatches ? (
              <>
                <strong>Root Verified:</strong> <code className="mono">0x{tree.current[3][0]}</code> matches trusted header commitment. Proving leaf <strong>tx{selectedLeaf}</strong> needs {proofPath.length} sibling hashes.
              </>
            ) : (
              <>
                <strong>Tamper Detected:</strong> Editing <strong>tx{tamperIdx}</strong> changed root from <code className="mono">0x{tree.clean[3][0]}</code> to <code className="mono">0x{tree.current[3][0]}</code> — every ancestor along its path invalidated.
              </>
            )}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {(['merkle', 'mpt', 'verkle', 'eip7864'] as TreeMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`step-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'merkle' ? 'SPV Merkle' : m === 'mpt' ? 'Ethereum MPT' : m === 'verkle' ? 'Verkle' : 'EIP-7864'}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <GitBranch size={13} /> 8-Leaf Inclusion &amp; Tamper Trace
            </span>
            <span style={{ fontSize: '0.72rem', textTransform: 'none', fontWeight: 500, color: 'var(--text-faint)' }}>
              Click leaf to prove · tamper toggles byte flip
            </span>
          </div>

          <svg
            viewBox="0 0 560 225"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="8-leaf Merkle tree highlighting proof path and tampered ancestors"
          >
            {[0, 1, 2].map((lvl) => {
              const count = 8 >> lvl;
              const nextCount = count >> 1;
              const y1 = 186 - lvl * 52;
              const y2 = 186 - (lvl + 1) * 52;
              return Array.from({ length: count }).map((_, i) => {
                const x1 = (i + 0.5) * (560 / count);
                const x2 = ((i >> 1) + 0.5) * (560 / nextCount);
                const dirty = tree.clean[lvl][i] !== tree.current[lvl][i];
                const onP = isOnPath(lvl, i);
                return (
                  <line
                    key={`e-${lvl}-${i}`}
                    x1={x1}
                    y1={y1 - 12}
                    x2={x2}
                    y2={y2 + 12}
                    stroke={dirty ? 'var(--danger)' : onP ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={dirty || onP ? 2 : 1.2}
                    style={{ transition: reducedMotion ? 'none' : 'stroke 180ms ease' }}
                  />
                );
              });
            })}

            {[3, 2, 1, 0].map((lvl) => {
              const count = 8 >> lvl;
              const y = 186 - lvl * 52;
              const w = lvl === 0 ? 58 : lvl === 1 ? 84 : lvl === 2 ? 104 : 132;
              return Array.from({ length: count }).map((_, i) => {
                const cx = (i + 0.5) * (560 / count);
                const hash = tree.current[lvl][i];
                const dirty = tree.clean[lvl][i] !== hash;
                const sib = isSibling(lvl, i);
                const onP = isOnPath(lvl, i);
                const fill = dirty
                  ? 'var(--danger-soft)'
                  : sib
                  ? 'var(--warn-soft)'
                  : onP
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)';
                const stroke = dirty
                  ? 'var(--danger)'
                  : sib
                  ? 'var(--warn)'
                  : onP
                  ? 'var(--accent)'
                  : 'var(--border-strong)';
                const label = lvl === 3 ? `Root ${hash.slice(0, 6)}` : lvl === 0 ? `L${i}:${hash.slice(0, 4)}` : `${hash.slice(0, 6)}`;
                return (
                  <g
                    key={`n-${lvl}-${i}`}
                    style={{ cursor: lvl === 0 ? 'pointer' : 'default' }}
                    onClick={() => lvl === 0 && setSelectedLeaf(i)}
                  >
                    <rect
                      x={cx - w / 2}
                      y={y - 12}
                      width={w}
                      height={24}
                      rx={5}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={dirty || sib || onP ? 1.8 : 1.1}
                    />
                    <text
                      x={cx}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill={dirty ? 'var(--danger)' : sib ? 'var(--warn)' : onP ? 'var(--accent)' : 'var(--text)'}
                      fontWeight={lvl === 3 || onP || sib ? 700 : 500}
                    >
                      {label}
                    </text>
                  </g>
                );
              });
            })}

            <g transform="translate(10, 210)" fontSize="9.5" fill="var(--text-muted)">
              <rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x="14" y="0">Recomputed path</text>
              <rect x="112" y="-8" width="10" height="10" rx="2" fill="var(--warn-soft)" stroke="var(--warn)" />
              <text x="126" y="0">Proof sibling (sent)</text>
              <rect x="242" y="-8" width="10" height="10" rx="2" fill="var(--danger-soft)" stroke="var(--danger)" />
              <text x="256" y="0">Hash mismatch (tampered)</text>
            </g>
          </svg>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
            {BASE_LEAVES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`step-btn ${tamperIdx === idx ? 'danger-active' : ''}`}
                style={{ fontSize: '0.73rem', padding: '0.2rem 0.5rem' }}
                onClick={() => setTamperIdx((prev) => (prev === idx ? null : idx))}
              >
                {tamperIdx === idx ? `Untamper tx${idx}` : `Tamper tx${idx}`}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 0 }}>
            <Layers size={13} /> Stateless Proof Scaling ({Math.round(stateSize).toLocaleString()} keys)
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>State entries N = 2^{stateExp}</span>
              <strong className="mono">{stateSize >= 1e6 ? `${(stateSize / 1e6).toFixed(1)}M` : `${(stateSize / 1e3).toFixed(0)}K`} keys</strong>
            </div>
            <input
              type="range"
              min={16}
              max={32}
              step={1}
              value={stateExp}
              onChange={(e) => setStateExp(Number(e.target.value))}
            />
          </label>

          <div className="kv-list">
            {(['merkle', 'mpt', 'verkle', 'eip7864'] as TreeMode[]).map((k) => {
              const m = metrics[k];
              const pct = Math.min(100, Math.max(4, (m.bytes / metrics.mpt.bytes) * 100));
              const tone = k === 'mpt' ? 'var(--danger)' : k === 'verkle' ? 'var(--ok)' : k === 'eip7864' ? 'var(--purple)' : 'var(--accent)';
              return (
                <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <div className="kv-row" style={{ fontSize: '0.78rem', fontWeight: mode === k ? 700 : 500 }}>
                    <span>{m.label}</span>
                    <span className="mono" style={{ color: tone }}>{formatBytes(m.bytes)}</span>
                  </div>
                  <div style={{ height: 7, borderRadius: 99, background: 'var(--bg-muted)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: tone,
                        transition: reducedMotion ? 'none' : 'width 200ms ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              background: 'var(--bg-subtle)',
              fontSize: '0.79rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <div style={{ fontWeight: 700, color: 'var(--text)' }}>{activeMetric.label}</div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Branching factor b</span>
              <span className="mono">{activeMetric.branching}</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Tree depth d</span>
              <span className="mono">{activeMetric.depth} levels</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Verifier work</span>
              <span className="mono">{activeMetric.ops}</span>
            </div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{activeMetric.note}</div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
