import { useMemo, useState } from 'react';
import { Cpu, Database, Lock, PlusCircle, RotateCcw, Scissors } from 'lucide-react';
import { CustomLab } from '@/primitives';

type LabTab = 'cdc' | 'index' | 'xts';

/* ============================================================================
 * Deterministic Gear Table for FastCDC Demonstration
 * ============================================================================ */
const GEAR_TABLE: number[] = Array.from({ length: 256 }, (_, i) => {
  let x = (i + 1) * 0x9e3779b1;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b);
  x ^= x >>> 13;
  return x >>> 0;
});

function chunkHash(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 6);
}

interface Chunk {
  start: number;
  end: number;
  text: string;
  hash: string;
}

function fixedChunk(data: string, size: number): Chunk[] {
  const out: Chunk[] = [];
  for (let i = 0; i < data.length; i += size) {
    const text = data.slice(i, i + size);
    out.push({ start: i, end: i + text.length, text, hash: chunkHash(text) });
  }
  return out;
}

/**
 * Simplified FastCDC with normalized chunking (stricter maskS before avg, looser maskL after avg).
 * Masks operate on low bits of 32-bit gear fingerprint for human-sized text demos (avg = 12 bytes).
 */
function fastCdcChunk(data: string, minSize = 6, avgSize = 12, maxSize = 22): Chunk[] {
  const out: Chunk[] = [];
  const maskS = 0x0f; // 1 in 16 chance (strict, suppresses tiny chunks before avgSize)
  const maskL = 0x03; // 1 in 4 chance (relaxed, avoids hitting maxSize cliff)
  let start = 0;

  while (start < data.length) {
    const remaining = data.length - start;
    if (remaining <= minSize) {
      const text = data.slice(start);
      out.push({ start, end: data.length, text, hash: chunkHash(text) });
      break;
    }
    let fp = 0;
    let cut = Math.min(data.length, start + maxSize);
    const limit = Math.min(data.length, start + maxSize);
    const normalPoint = start + avgSize;

    for (let pos = start + minSize; pos < limit; pos++) {
      const code = data.charCodeAt(pos) & 0xff;
      fp = ((fp << 1) + GEAR_TABLE[code]) >>> 0;
      const mask = pos < normalPoint ? maskS : maskL;
      if ((fp & mask) === 0) {
        cut = pos + 1;
        break;
      }
    }
    const text = data.slice(start, cut);
    out.push({ start, end: cut, text, hash: chunkHash(text) });
    start = cut;
  }
  return out;
}

const BASE_PAYLOAD =
  'HEADER:TXG=42|WAL_STREAM_A=9918273|BLOCK_DATA_ALPHA=01234567|BLOCK_DATA_BETA=89ABCDEF|TRAILER_END';

export function CdcDedupXtsLab() {
  const [tab, setTab] = useState<LabTab>('cdc');

  /* ---------------- Tab 1: Fixed vs FastCDC ---------------- */
  const [editedText, setEditedText] = useState(BASE_PAYLOAD);
  const [fixedSize, setFixedSize] = useState(12);

  const baseFixed = useMemo(() => fixedChunk(BASE_PAYLOAD, fixedSize), [fixedSize]);
  const baseCdc = useMemo(() => fastCdcChunk(BASE_PAYLOAD, 6, 12, 22), []);

  const curFixed = useMemo(() => fixedChunk(editedText, fixedSize), [editedText, fixedSize]);
  const curCdc = useMemo(() => fastCdcChunk(editedText, 6, 12, 22), [editedText]);

  const baseFixedHashes = useMemo(() => new Set(baseFixed.map((c) => c.hash)), [baseFixed]);
  const baseCdcHashes = useMemo(() => new Set(baseCdc.map((c) => c.hash)), [baseCdc]);

  const fixedMatchedBytes = curFixed
    .filter((c) => baseFixedHashes.has(c.hash))
    .reduce((acc, c) => acc + c.text.length, 0);
  const cdcMatchedBytes = curCdc
    .filter((c) => baseCdcHashes.has(c.hash))
    .reduce((acc, c) => acc + c.text.length, 0);

  const fixedHitPct = Math.round((fixedMatchedBytes / Math.max(1, editedText.length)) * 100);
  const cdcHitPct = Math.round((cdcMatchedBytes / Math.max(1, editedText.length)) * 100);

  /* ---------------- Tab 2: Index RAM Bottleneck ---------------- */
  const [poolTib, setPoolTib] = useState(64);
  const [chunkKib, setChunkKib] = useState(8);
  const [entryBytes, setEntryBytes] = useState(32); // 32B SHA-256 + 8-16B metadata often 40B; user adjustable
  const [sparseSampling, setSparseSampling] = useState(64); // 1 in K sparse hook

  const totalChunks = (poolTib * 1024 * 1024 * 1024) / chunkKib;
  const naiveRamGib = (totalChunks * entryBytes) / (1024 * 1024 * 1024);
  const bloomBitsPerChunk = 10; // ~1% FPR
  const bloomRamGib = (totalChunks * bloomBitsPerChunk) / 8 / (1024 * 1024 * 1024);
  const sparseRamGib = naiveRamGib / sparseSampling;
  const ddfsTotalRamGib = bloomRamGib + sparseRamGib;

  /* ---------------- Tab 3: AES-XTS Sector Tweak ---------------- */
  const [cipherMode, setCipherMode] = useState<'ecb' | 'cbc' | 'xts'>('xts');
  const [lba, setLba] = useState(1024);
  const [block0Plain, setBlock0Plain] = useState('USER_REC_0000001');
  const [block1SameAs0, setBlock1SameAs0] = useState(true);

  const b1Plain = block1SameAs0 ? block0Plain : 'ALT_PAYLOAD_9999';

  const simulateBlockCipher = (plain: string, blkIdx: number, sectorLba: number): string => {
    if (cipherMode === 'ecb') {
      return `E_K(${chunkHash(plain)})`;
    }
    if (cipherMode === 'cbc') {
      const ivSeed = blkIdx === 0 ? `LBA=${sectorLba}` : `CHAIN_${chunkHash(block0Plain + sectorLba)}`;
      return `CBC(${chunkHash(plain + ivSeed)})`;
    }
    // AES-XTS: T = E_K2(LBA) * alpha^blkIdx ; C = E_K1(P xor T) xor T
    const tweak = chunkHash(`K2:${sectorLba}:${blkIdx}`);
    return `XTS(${chunkHash(`${plain}^${tweak}`)})`;
  };

  const c0 = simulateBlockCipher(block0Plain, 0, lba);
  const c1 = simulateBlockCipher(b1Plain, 1, lba);
  const c0AtNextLba = simulateBlockCipher(block0Plain, 0, lba + 1);

  return (
    <CustomLab
      title="Data Reduction & Crypto Lab: FastCDC Shift Resilience, Dedup RAM & AES-XTS"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'cdc' ? 'primary' : ''}`}
            onClick={() => setTab('cdc')}
          >
            <Scissors size={13} /> FastCDC vs Fixed
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'index' ? 'primary' : ''}`}
            onClick={() => setTab('index')}
          >
            <Database size={13} /> Dedup RAM Index
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'xts' ? 'primary' : ''}`}
            onClick={() => setTab('xts')}
          >
            <Lock size={13} /> AES-XTS Sector Tweak
          </button>
        </div>
      }
    >
      {tab === 'cdc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className={`lab-banner ${cdcHitPct > fixedHitPct ? 'lab-banner--ok' : ''}`}>
            <span style={{ fontSize: '0.83rem' }}>
              Fixed-size chunking dedup match: <strong>{fixedHitPct}%</strong> ({fixedMatchedBytes}/{editedText.length} B) vs.{' '}
              <strong>FastCDC</strong> match: <strong>{cdcHitPct}%</strong> ({cdcMatchedBytes}/{editedText.length} B).
            </span>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="step-btn primary"
                onClick={() => setEditedText((t) => `${t.slice(0, 3)}!${t.slice(3)}`)}
              >
                <PlusCircle size={13} /> Insert 1 Byte @ Offset 3
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => setEditedText(BASE_PAYLOAD)}
              >
                <RotateCcw size={13} /> Reset Stream
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="panel-box-title" style={{ margin: 0 }}>
                Editable Stream Payload ({editedText.length} bytes)
              </span>
              <label style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>Fixed Chunk Size: {fixedSize}B</span>
                <input
                  type="range"
                  min={8}
                  max={16}
                  step={2}
                  value={fixedSize}
                  onChange={(e) => setFixedSize(Number(e.target.value))}
                />
              </label>
            </div>
            <input
              type="text"
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="mono"
              style={{
                width: '100%',
                padding: '0.45rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-code)',
                color: 'var(--text)',
                fontSize: '0.78rem',
              }}
            />
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                Fixed-Block Chunking ({fixedSize}B Grid) — Shift Vulnerability
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {curFixed.map((c, idx) => {
                  const hit = baseFixedHashes.has(c.hash);
                  return (
                    <div
                      key={`${idx}-${c.start}`}
                      style={{
                        padding: '0.3rem 0.45rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${hit ? 'var(--ok)' : 'var(--danger)'}`,
                        background: hit ? 'var(--ok-soft)' : 'var(--danger-soft)',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: hit ? 'var(--ok)' : 'var(--danger)' }}>
                        #{idx} [{c.text.length}B] {hit ? 'HIT' : 'MISS'}
                      </div>
                      <div style={{ color: 'var(--text)' }}>{c.text}</div>
                      <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>sha:{c.hash}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                FastCDC (Gear Rolling Hash + Normalized Cut) — Resyncs Automatically
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {curCdc.map((c, idx) => {
                  const hit = baseCdcHashes.has(c.hash);
                  return (
                    <div
                      key={`${idx}-${c.start}`}
                      style={{
                        padding: '0.3rem 0.45rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${hit ? 'var(--ok)' : 'var(--warn)'}`,
                        background: hit ? 'var(--ok-soft)' : 'var(--warn-soft)',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: hit ? 'var(--ok)' : 'var(--warn)' }}>
                        #{idx} [{c.text.length}B] {hit ? 'HIT' : 'NEW'}
                      </div>
                      <div style={{ color: 'var(--text)' }}>{c.text}</div>
                      <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>sha:{c.hash}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'index' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className="lab-banner lab-banner--warn">
            <span style={{ fontSize: '0.83rem' }}>
              Naive full RAM index requires <strong>{naiveRamGib.toFixed(1)} GiB DRAM</strong> for {poolTib} TiB @ {chunkKib} KiB chunks — vs.{' '}
              <strong>{(ddfsTotalRamGib * 1024).toFixed(0)} MiB</strong> ({ddfsTotalRamGib.toFixed(2)} GiB) with DDFS Bloom + 1:{sparseSampling} sparse hooks!
            </span>
          </div>

          <div className="lab-grid-3">
            <label className="slider-control panel-box">
              <span>Logical Pool Size: <strong>{poolTib} TiB</strong></span>
              <input type="range" min={8} max={256} step={8} value={poolTib} onChange={(e) => setPoolTib(Number(e.target.value))} />
            </label>
            <label className="slider-control panel-box">
              <span>Avg Chunk Size: <strong>{chunkKib} KiB</strong></span>
              <input type="range" min={4} max={64} step={4} value={chunkKib} onChange={(e) => setChunkKib(Number(e.target.value))} />
            </label>
            <label className="slider-control panel-box">
              <span>Sparse Hook Sampling: <strong>1 / {sparseSampling}</strong></span>
              <input type="range" min={16} max={128} step={16} value={sparseSampling} onChange={(e) => setSparseSampling(Number(e.target.value))} />
            </label>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Naive Full-Chunk Hash Table in RAM</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Total Unique Chunks</span>
                  <strong className="mono">{(totalChunks / 1e9).toFixed(2)} Billion</strong>
                </div>
                <div className="kv-row">
                  <span>Entry Size (SHA-256 + LBA/ref)</span>
                  <select
                    value={entryBytes}
                    onChange={(e) => setEntryBytes(Number(e.target.value))}
                    style={{ fontSize: '0.78rem', padding: '0.1rem 0.35rem', borderRadius: 4 }}
                  >
                    <option value={32}>32 B (hash only)</option>
                    <option value={48}>48 B (ZFS/prod DDT)</option>
                    <option value={64}>64 B (full metadata)</option>
                  </select>
                </div>
                <div className="kv-row">
                  <span>Required DRAM (must avoid disk swap!)</span>
                  <strong className="mono" style={{ color: 'var(--danger)' }}>
                    {naiveRamGib.toFixed(1)} GiB
                  </strong>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">DDFS Solution: Bloom + Sparse Hook + Container Prefetch</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>1. In-RAM Bloom Filter (10 bits/chunk, ~1% FPR)</span>
                  <strong className="mono">{bloomRamGib.toFixed(2)} GiB</strong>
                </div>
                <div className="kv-row">
                  <span>2. Sparse Anchor Index (1/{sparseSampling} chunks in RAM)</span>
                  <strong className="mono">{sparseRamGib.toFixed(2)} GiB</strong>
                </div>
                <div className="kv-row">
                  <span>3. Total DDFS RAM Footprint</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>
                    {ddfsTotalRamGib.toFixed(2)} GiB ({Math.round(naiveRamGib / ddfsTotalRamGib)}× smaller!)
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'xts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className={`lab-banner ${cipherMode === 'xts' ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <span style={{ fontSize: '0.83rem' }}>
              {cipherMode === 'ecb'
                ? 'ECB Leak: Identical 16B blocks inside a sector (or across sectors) produce IDENTICAL ciphertext! Zero sector tweak.'
                : cipherMode === 'cbc'
                ? 'CBC Trap: Sequential block chaining prevents O(1) sub-sector decrypt & enables predictable-IV watermarking / bit-flipping.'
                : 'AES-XTS: Uses Key1 (cipher) + Key2 (sector LBA tweak × α^j in GF(2^128)). Zero ciphertext expansion + random-access O(1) per 16B block!'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(['ecb', 'cbc', 'xts'] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={`step-btn ${cipherMode === m ? 'primary' : ''}`}
                onClick={() => setCipherMode(m)}
              >
                <Cpu size={13} /> {m.toUpperCase()}
              </button>
            ))}
            <button
              type="button"
              className="step-btn"
              onClick={() => setBlock1SameAs0((v) => !v)}
            >
              Block 1 Plaintext: {block1SameAs0 ? 'Identical to Block 0' : 'Different'}
            </button>
            <button type="button" className="step-btn" onClick={() => setLba((n) => n + 1)}>
              LBA++ (now {lba})
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Same Sector (LBA {lba}): Block 0 vs Block 1</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Block 0 Plaintext (16B)</label>
                  <input
                    type="text"
                    maxLength={16}
                    value={block0Plain}
                    onChange={(e) => setBlock0Plain(e.target.value)}
                    className="mono"
                    style={{
                      width: '100%',
                      padding: '0.35rem 0.5rem',
                      borderRadius: 4,
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-code)',
                      color: 'var(--text)',
                      fontSize: '0.78rem',
                    }}
                  />
                </div>
                <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                  <div className="kv-row">
                    <span>Block 0 Ciphertext (j=0)</span>
                    <strong className="mono">{c0}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Block 1 Plaintext</span>
                    <span className="mono">{b1Plain}</span>
                  </div>
                  <div className="kv-row">
                    <span>Block 1 Ciphertext (j=1)</span>
                    <strong className="mono" style={{ color: c0 === c1 ? 'var(--danger)' : 'var(--ok)' }}>
                      {c1} {c0 === c1 ? '(LEAK: IDENTICAL!)' : '(DISTINCT)'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Cross-Sector Indistinguishability &amp; Expansion</div>
              <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                <div className="kv-row">
                  <span>Block 0 @ LBA {lba}</span>
                  <span className="mono">{c0}</span>
                </div>
                <div className="kv-row">
                  <span>Same Block 0 @ LBA {lba + 1}</span>
                  <strong className="mono" style={{ color: c0 === c0AtNextLba ? 'var(--danger)' : 'var(--ok)' }}>
                    {c0AtNextLba} {c0 === c0AtNextLba ? '(LEAK!)' : '(TWEAKED)'}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Ciphertext Expansion</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>0 bytes (512B → 512B)</strong>
                </div>
                <div className="kv-row">
                  <span>Random-Access Seek Granularity</span>
                  <strong className="mono">{cipherMode === 'cbc' ? 'Full sector (512B/4K)' : 'Any 16B AES block'}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
