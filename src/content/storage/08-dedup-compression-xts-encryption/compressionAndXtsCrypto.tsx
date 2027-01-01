import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function PipelineOrderSvg() {
  return (
    <svg
      viewBox="0 0 820 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mandatory storage data reduction pipeline order: Chunk CDC then Dedup then Compress then Encrypt, contrasted with encrypting first which destroys dedup and compression"
    >
      {/* Top: Mandatory Order */}
      <rect x="12" y="10" width="796" height="104" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        1. Mandatory Pipeline Order: Chunk (CDC) → Dedup (Plaintext Hash) → Compress → Encrypt
      </text>
      {[
        { x: 24, title: '1. CDC Chunk', sub: 'FastCDC cuts 8 KiB', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 218, title: '2. Dedup Lookup', sub: 'SHA-256 / BLAKE3', tone: 'var(--purple)', bg: 'var(--purple-soft)' },
        { x: 412, title: '3. Compress', sub: 'LZ4 / Zstd on unique', tone: 'var(--teal)', bg: 'var(--teal-soft)' },
        { x: 606, title: '4. Encrypt', sub: 'AES-XTS / GCM last', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((s, idx) => (
        <g key={s.title}>
          <rect x={s.x} y="42" width="174" height="56" rx="7" fill={s.bg} stroke={s.tone} strokeWidth="1.4" />
          <text x={s.x + 87} y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={s.tone}>
            {s.title}
          </text>
          <text x={s.x + 87} y="82" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s.sub}
          </text>
          {idx < 3 && (
            <line x1={s.x + 174} y1="70" x2={s.x + 194} y2="70" stroke="var(--text-muted)" strokeWidth="1.8" />
          )}
        </g>
      ))}

      {/* Bottom: Broken Order */}
      <rect x="12" y="124" width="796" height="58" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="146" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        2. Broken Order (Encrypt First): Ciphertext = 8.0 bits/byte Maximum Entropy!
      </text>
      <text x="26" y="166" fontSize="7.9" fill="var(--text-secondary)">
        Different keys/tweaks make identical plaintext sectors completely random → 0% cross-tenant dedup AND 1.0× (0%) compression!
      </text>
    </svg>
  );
}

function AesXtsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AES-XTS sector encryption showing Key2 encrypting sector LBA i, GF(2^128) multiplication by alpha^j for block j, XOR before and after AES-K1 without ciphertext expansion"
    >
      {/* Left: ECB/CBC Failure */}
      <rect x="12" y="10" width="276" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="150" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Why ECB &amp; CBC Fail Disk Sectors
      </text>
      <rect x="26" y="45" width="248" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="150" y="63" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        ECB: Deterministic Leaks
      </text>
      <text x="150" y="80" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Identical 16 B plaintext blocks across ANY
      </text>
      <text x="150" y="95" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        sector produce identical ciphertext!
      </text>
      <text x="150" y="109" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zero-filled extents leak structure
      </text>

      <rect x="26" y="128" width="248" height="76" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="150" y="146" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        CBC: Sequential &amp; Malleable
      </text>
      <text x="150" y="163" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Needs per-sector random IV (+16 B pad!)
      </text>
      <text x="150" y="179" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Predictable ESSIV leaks watermarking
      </text>
      <text x="150" y="195" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Must decrypt sequentially from block 0
      </text>

      {/* Right: AES-XTS */}
      <rect x="304" y="10" width="504" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="556" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        AES-XTS (IEEE 1619 / NIST SP 800-38E) — 0-Byte Expansion + O(1) Block Seek
      </text>

      {/* Sector LBA & K2 */}
      <rect x="320" y="48" width="128" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="384" y="66" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Sector LBA i (128b)
      </text>
      <text x="384" y="82" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        T₀ = AES(K₂, LBA i)
      </text>

      <line x1="448" y1="70" x2="486" y2="70" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="488" y="48" width="144" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="560" y="66" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        Block j Tweak
      </text>
      <text x="560" y="82" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        T = T₀ ⊗ αʲ in GF(2¹²⁸)
      </text>

      <line x1="560" y1="92" x2="560" y2="115" stroke="var(--teal)" strokeWidth="1.6" />

      {/* Main data path */}
      <rect x="320" y="118" width="110" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="375" y="137" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Plaintext Pⱼ
      </text>
      <text x="375" y="152" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        16 B block j
      </text>

      <line x1="430" y1="140" x2="462" y2="140" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="464" y="118" width="192" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="560" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Cⱼ = AES(K₁, Pⱼ ⊕ T) ⊕ T
      </text>
      <text x="560" y="152" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        XEX: XOR-Encrypt-XOR (K₁ ≠ K₂)
      </text>

      <line x1="656" y1="140" x2="684" y2="140" stroke="var(--ok)" strokeWidth="1.6" />

      <rect x="686" y="118" width="106" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="739" y="137" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Ciphertext Cⱼ
      </text>
      <text x="739" y="152" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Exact 16 B (0 pad!)
      </text>

      <rect x="320" y="174" width="472" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="556" y="193" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        512 B or 4,096 B sector stays 512 B / 4,096 B on disk — but XTS is NOT authenticated (pair with integrity)!
      </text>
    </svg>
  );
}

function EnvelopeKmsSvg() {
  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Envelope encryption hierarchy with Root Key or KMS KEK wrapping per-volume DEKs, enabling instant cryptographic erasure"
    >
      <rect x="14" y="16" width="180" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="104" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        HSM / Cloud KMS (CMK/KEK)
      </text>
      <text x="104" y="56" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Key Encryption Key
      </text>
      <text x="104" y="72" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Never leaves HSM plaintext
      </text>

      <line x1="194" y1="58" x2="238" y2="58" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="216" y="50" textAnchor="middle" fontSize="7.2" fill="var(--purple)">unwrap</text>

      <rect x="240" y="16" width="210" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="345" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Wrapped DEK in Header
      </text>
      <text x="345" y="56" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Enc_KEK(DEK_vol)
      </text>
      <text x="345" y="72" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Stored in LUKS2 / ZFS / SED header
      </text>

      <line x1="450" y1="58" x2="494" y2="58" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="472" y="50" textAnchor="middle" fontSize="7.2" fill="var(--accent)">RAM</text>

      <rect x="496" y="16" width="310" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="651" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Data Encryption Key (DEK = K₁ ∥ K₂)
      </text>
      <text x="651" y="56" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Encrypts 100 TiB of sectors via AES-NI / SED ASIC
      </text>
      <text x="651" y="72" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        KEK rotation re-wraps 64 B header (0 bytes data moved!)
      </text>

      <rect x="14" y="114" width="792" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="136" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Cryptographic Erasure (Crypto-Shredding): O(1) Secure Decommissioning
      </text>
      <text x="410" y="155" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Destroying the 64-byte DEK (NVMe Format/Sanitize Crypto Erase or LUKS erase) makes 100 TB of worn NAND unrecoverable in &lt;10 ms!
      </text>
    </svg>
  );
}

export const compressionAndXtsCryptoTopic: Topic = {
  id: 'compression-lz4-zstd-and-aes-xts',
  number: '8.2',
  title: 'LZ4/Zstd Pareto Frontiers, AES-XTS Sector Encryption & Envelope KMS',
  summary:
    'Master entropy, LZ77, and FSE coding; prove why the reduction pipeline order must be Dedup → Compress → Encrypt; analyze LZ4 vs. Zstd + dictionaries across NVMe vs. HDD crossover math; and design AES-XTS sector encryption with Envelope KMS crypto-shredding.',
  status: 'ready',
  sections: [
    {
      id: 'lz4-vs-zstd-pareto',
      number: '8.2.1',
      title: 'Compression Pareto Frontiers (LZ4 vs. Zstd) & Pipeline Ordering',
      depth: 'mechanism',
      summary:
        'Understand entropy, LZ77 + Huffman/FSE, and strict pipeline ordering, compare LZ4 vs. Zstd + trained dictionaries, and compute the NVMe vs. HDD CPU-to-media crossover.',
      prerequisites: ['Topic 8.1 (CDC Deduplication)'],
      terms: ['entropy', 'LZ77', 'LZ4', 'Zstd', 'Finite State Entropy', 'Zstd dictionary', 'Pareto frontier', 'pipeline ordering'],
      slides: [
        {
          id: 'entropy-lz77-and-pipeline-order',
          title: 'First Principles: Entropy, LZ77 + FSE Coding & Mandatory Pipeline Order',
          subtitle: 'Why lossless compression exploits predictable structure—and why encrypting first destroys both deduplication and compression.',
          tag: 'Vocabulary & Order',
          fragments: 2,
          takeaway:
            'Lossless codecs pair LZ77 back-references with Huffman/FSE entropy coding; storage pipelines MUST run CDC → Dedup → Compress → Encrypt because ciphertext has maximum 8 bits/byte entropy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PipelineOrderSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Entropy, LZ77 &amp; Entropy Coders (Huffman / FSE)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Shannon Entropy &amp; Ratio:</strong> Entropy measures true information density in bits/byte (English
                        JSON ~1.5–2.5 bits/B; AES ciphertext = <strong>8.0 bits/B</strong>). <strong>Compression Ratio</strong> ={' '}
                        <code>Uncompressed / Compressed</code> (e.g., 12 KiB → 4 KiB = <code>3.0×</code>).
                      </li>
                      <li>
                        <strong>LZ77 Sliding Window:</strong> Replaces repeated substrings with compact <code>(distance, length)</code>{' '}
                        back-references pointing into recent bytes.
                      </li>
                      <li>
                        <strong>Huffman vs. FSE (Finite State Entropy / tANS):</strong> Assigns shorter bit codes to frequent symbols; FSE
                        encodes fractional bit lengths via a tiny lookup state machine at near-Huffman speed with arithmetic-coding
                        precision.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Pipeline Order MUST Be Dedup → Compress → Encrypt
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Encrypting First Breaks Compression:</strong> Good ciphers emit ciphertext indistinguishable from uniform
                        random noise (8.0 bits/byte)—LZ77 finds zero matches and FSE finds flat symbol probabilities (<code>1.0×</code>).
                      </li>
                      <li>
                        <strong>Encrypting First Breaks Dedup:</strong> Different per-volume keys or LBA tweaks turn identical plaintext
                        sectors into unrelated ciphertexts (0% cross-tenant dedup).
                      </li>
                      <li>
                        <strong>Dedup Before Compress:</strong> Hashing plaintext chunks <em>before</em> compressing avoids wasting CPU
                        compressing duplicate blocks and lets you upgrade compression levels later without invalidating old dedup hashes!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every data-reduction engine follows a strict four-stage order because each stage removes a different kind of
                redundancy: <strong>1. CDC</strong> finds coarse multi-kilobyte similarity across files; <strong>2. Dedup</strong>{' '}
                eliminates exact chunk copies; <strong>3. Compression (LZ4/Zstd)</strong> removes intra-chunk byte repetition; and{' '}
                <strong>4. Encryption</strong> turns the compact payload into indistinguishable random-looking ciphertext.
              </p>
              <Callout kind="pitfall" title="CRIME/BREACH Side-Channel Caveat on Shared Compression">
                Never compress <em>attacker-controlled input together with secret tokens</em> across trust boundaries before
                encrypting: an observer measuring ciphertext byte length can infer whether the attacker’s guess matched a secret via
                compressed size reduction! Per-tenant encryption keys and per-record compression scopes prevent cross-tenant length
                leakage.
              </Callout>
            </>
          ),
        },
        {
          id: 'lz4-zstd-tradeoff',
          title: 'Pareto Comparison: LZ4 vs. Zstd Levels 1–19 & Trained Dictionaries',
          subtitle: 'Comparing multi-GiB/s LZ4 against Zstd’s symmetric decompression curve and dictionary rescue for 4 KiB records.',
          tag: 'Pareto Frontier',
          fragments: 2,
          takeaway:
            'LZ4 skips entropy coding for ~4.2 GiB/s decode speed; Zstd pairs LZ77 with FSE to hold ~1.3–1.5 GiB/s decode across levels 1–19, and 112 KiB trained dictionaries lift 4 KiB records from 1.2× to 3–5×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Single-Core Decompression Speed vs. Typical Silesia Ratio (Higher Speed = Less Tail Latency)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'LZ4 (fast LZ77, byte-aligned)',
                    sublabel: '~2.1× ratio · ~4.2 GiB/s decode/core',
                    value: 4200,
                    displayValue: '4.2 GiB/s · 2.1×',
                    tone: 'ok',
                  },
                  {
                    label: 'Zstd -3 (LZ77 + FSE/Huffman)',
                    sublabel: '~2.9× ratio · ~1.5 GiB/s decode/core',
                    value: 1500,
                    displayValue: '1.5 GiB/s · 2.9×',
                    tone: 'accent',
                  },
                  {
                    label: 'Zstd -9 (deep match finder)',
                    sublabel: '~3.3× ratio · ~1.3 GiB/s decode/core',
                    value: 1300,
                    displayValue: '1.3 GiB/s · 3.3×',
                    tone: 'purple',
                  },
                  {
                    label: 'zlib / gzip -6 (legacy DEFLATE)',
                    sublabel: '~3.1× ratio · ~0.38 GiB/s decode/core',
                    value: 380,
                    displayValue: '0.38 GiB/s · 3.1×',
                    tone: 'danger',
                  },
                ]}
                footnote="Zstd strictly Pareto-dominates legacy zlib/gzip: better compression ratio AND 3–4× faster decompression!"
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      LZ4 vs. Zstd Levels 1–19 on the Pareto Curve
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>LZ4</strong> emits byte-aligned literals and match offsets with zero bit-level entropy coding—so a single
                      CPU core decodes at <strong>~4+ GiB/s</strong>, ideal for hot NVMe pages. <strong>Zstd</strong> (levels 1–19)
                      spends extra CPU <em>only</em> during compression (deeper hash chains/optimal parsing) while keeping{' '}
                      <strong>decompression nearly flat at ~1.2–1.6 GiB/s</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Zstd Dictionaries Rescue Tiny 4 KiB Blocks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Standard LZ77 needs tens of kilobytes of prior history to find good matches—so isolated 4 KiB JSON or Protobuf
                      records yield weak <code>~1.2×</code> ratios. Training a shared <strong>112 KiB Zstd dictionary</strong> (
                      <code>zstd --train</code>) preloads common field names and framing bytes, jumping 1–4 KiB ratios to{' '}
                      <strong>3–5×</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Pareto frontier</strong> plots the best achievable trade-off between two competing goals—here{' '}
                <em>decompression throughput</em> vs. <em>compression ratio</em>. Legacy <code>zlib / gzip</code> sits strictly{' '}
                <em>inside</em> (dominated by) the frontier because <code>Zstd -3</code> achieves virtually the same ~3× ratio at{' '}
                <strong>nearly 4× the decompression speed</strong>!
              </p>
              <p>
                For database/object engines compressing millions of tiny 1–4 KiB rows independently (so random point reads don’t have
                to decompress a 1 MiB block), a shared Zstd dictionary eliminates the "cold-window penalty" by seeding every 4 KiB
                record with a pre-trained 112 KiB corpus prefix.
              </p>
            </>
          ),
        },
        {
          id: 'nvme-vs-hdd-compression-crossover',
          title: 'Worked Math: NVMe vs. HDD CPU-to-Media Crossover',
          subtitle: 'Calculate when slow decompression stalls a 7 GB/s NVMe drive versus accelerates a 250 MB/s spinning HDD.',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Effective read speed is capped by min(Media_BW × R, CPU_Decomp_BW): zlib at 0.38 GiB/s stalls a 7 GB/s NVMe by 18×, whereas Zstd at 1.5 GiB/s accelerates a 250 MB/s HDD by 3×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">The CPU-to-Media Crossover Equation (1 GiB Logical Read, Ratio R = 3×)</div>
                <MathFormula
                  tex="\text{Effective Read BW} \approx \min\!\left(\text{BW}_{\text{media}} \times R,\; N_{\text{cores}} \times \text{BW}_{\text{decomp}}\right)"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>Variables:</strong> <span className="mono">R = 3.0</span> (1 GiB logical → <span className="mono">341 MiB</span>{' '}
                  on disk) · <span className="mono">BW_media</span> = raw sequential disk speed ·{' '}
                  <span className="mono">BW_decomp</span> = single-core decode throughput · <span className="mono">N_cores</span> =
                  parallel decompression threads.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Case 1: 7 GB/s PCIe Gen4 NVMe (1 Core Reading)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Media Transfer Time:</strong> <span className="mono">341 MiB / 7.0 GB/s = 49 ms</span> (effective media
                        ceiling = <span className="mono">21 GB/s</span> logical!).
                      </li>
                      <li>
                        <strong>With zlib (0.38 GiB/s):</strong> CPU decode takes <span className="mono">1.0 GiB / 0.38 = 2,630 ms</span>{' '}
                        → throughput crashes from 7.0 GB/s down to <strong>0.38 GiB/s (18× slower than raw!)</strong>.
                      </li>
                      <li>
                        <strong>With LZ4 (4.2 GiB/s):</strong> 1 core hits 4.2 GiB/s; just <strong>2 cores</strong> hit 8.4 GiB/s,
                        beating raw 7 GB/s NVMe!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Case 2: 250 MB/s 7200 RPM HDD (1 Core Reading)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Media Transfer Time:</strong> <span className="mono">341 MiB / 250 MB/s = 1,364 ms</span> (effective
                        media ceiling = <span className="mono">250 × 3 = 750 MB/s</span>).
                      </li>
                      <li>
                        <strong>With Zstd -3 (1.5 GiB/s):</strong> CPU decode takes only <span className="mono">667 ms</span>, overlapped
                        in pipeline behind the 1,364 ms disk stream!
                      </li>
                      <li>
                        <strong>Net Win:</strong> 1 GiB logical finishes in <strong>1,364 ms → 750 MB/s (3× faster than uncompressed
                        HDD!)</strong> while cutting platter space by 67%.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This crossover calculation explains why storage architects pick completely different default compressors for NVMe vs.
                HDD tiers:
              </p>
              <ol>
                <li>
                  On a <strong>250 MB/s HDD</strong>, disk I/O is the bottleneck. Any codec whose decompression exceeds{' '}
                  <code>250 MB/s × R</code> (e.g., Zstd at <code>1,500 MB/s</code>) hides its CPU time behind disk transfer and{' '}
                  <strong>multiplies effective bandwidth by R</strong>!
                </li>
                <li>
                  On a <strong>7 GB/s NVMe SSD</strong>, the disk delivers <code>341 MiB</code> in just <code>49 ms</code>. Even Zstd
                  at <code>1.5 GiB/s</code> needs <code>667 ms</code> on 1 core—becoming the bottleneck unless you scale across ~5+ CPU
                  cores or step down to <strong>LZ4</strong> (or hardware Intel QAT offload).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'aes-xts-and-envelope-kms',
      number: '8.2.2',
      title: 'AES-XTS Sector Encryption, Envelope KMS & Crypto-Shredding',
      depth: 'internals',
      summary:
        'Examine why fixed-sector block devices cannot expand ciphertext to store IVs or GCM tags, how AES-XTS tweaks every 16-byte block via GF(2^128), and how Envelope KMS enables instant crypto-shredding.',
      prerequisites: ['Section 8.2.1 (Compression Ordering)'],
      terms: ['AES-XTS', 'tweak', 'GF(2^128)', 'ciphertext stealing', 'Envelope KMS', 'KEK', 'DEK', 'crypto-shredding'],
      slides: [
        {
          id: 'sector-alignment-ecb-to-xts-primer',
          title: 'First Principles: Fixed 4 KiB Sectors & Why ECB/CBC Fail Disk Encryption',
          subtitle: 'Why block devices have zero spare bytes for random IVs or GCM tags—and how AES-XTS uses the sector LBA as a tweak.',
          tag: 'Problem & Primer',
          fragments: 2,
          takeaway:
            'Block hardware requires 4,096 B plaintext to map to exact 4,096 B ciphertext; ECB leaks repeated patterns, CBC blocks O(1) random sub-sector access, and AES-XTS tweaks each 16 B block deterministically from its sector LBA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AesXtsArchitectureSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Zero-Expansion Sector Constraint &amp; ECB/CBC Traps
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Not AES-GCM Directly?</strong> Network/file modes like <code>AES-GCM</code> require a 12 B random
                        nonce + 16 B authentication MAC tag—expanding a <code>4,096 B</code> sector to <code>4,124 B</code> and breaking
                        hardware LBA alignment!
                      </li>
                      <li>
                        <strong>AES-ECB Leak:</strong> Encrypts every 16 B block independently with the same key, so identical blocks
                        (e.g., zero-filled extents or repeated DB pages) emit identical ciphertext across the whole disk.
                      </li>
                      <li>
                        <strong>AES-CBC Flaws:</strong> Requires sequential decryption from block 0 and leaks "watermarking" patterns if
                        predictable IVs (like raw LBA) are used.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How AES-XTS Solves Zero-Expansion Random Access
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Tweakable Block Cipher (XEX):</strong> Uses a second key <code>K₂</code> to encrypt the sector’s{' '}
                        <strong>LBA (Logical Block Address)</strong> into a secret sector tweak <code>T₀</code>, then mixes a per-block
                        offset into each 16 B block <em>before and after</em> encrypting with <code>K₁</code>.
                      </li>
                      <li>
                        <strong>Exact Size &amp; O(1) Parallelism:</strong> 4,096 B in → 4,096 B out (plus ciphertext stealing if a
                        tail isn’t 16 B-aligned), and all 256 AES blocks inside a 4 KiB sector encrypt/decrypt in parallel!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the left and right halves of the diagram: on a network socket, adding a 28-byte header (12 B nonce + 16 B
                GCM tag) per packet is trivial. On a raw <code>/dev/nvme0n1</code> block device, every physical sector is strictly{' '}
                <code>512 B</code> or <code>4,096 B</code>—there is nowhere to store a per-sector random IV or MAC tag without
                building an extra metadata remapping layer (which is what <code>dm-integrity</code> or ZFS <code>blkptr_t</code> does!).
              </p>
              <p>
                <strong>AES-XTS</strong> (IEEE 1619 / NIST SP 800-38E) solves raw sector encryption with zero byte expansion: identical
                16-byte plaintext at block 0 vs. block 1 (or at LBA 100 vs. LBA 101) receives completely distinct pseudorandom tweaks{' '}
                <code>T</code>, hiding structural patterns while keeping full parallel AES-NI throughput.
              </p>
            </>
          ),
        },
        {
          id: 'aes-xts-and-envelope-kms-mechanics',
          title: 'AES-XTS GF(2¹²⁸) Mechanics, Envelope KMS & Crypto-Shredding',
          subtitle: 'Formalizing K₁/K₂ tweaks, wrapping per-volume DEKs under KMS KEKs, and wiping worn NAND in milliseconds.',
          tag: 'Mechanics & KMS',
          fragments: 2,
          takeaway:
            'AES-XTS computes T_j = AES(K₂, LBA) ⊗ α^j in GF(2¹²⁸) with no integrity tag; Envelope KMS wraps the DEK under an HSM/KMS KEK so rotation is O(1) and DEK destruction crypto-shreds retired NAND pages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="AES-XTS Equations (K₁ ≠ K₂) & Integrity Boundary"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Sector tweak derivation from LBA (128-bit padded) and block index j',
                    tex: 'T_0 = E_{K_2}(\\text{LBA}_i), \\qquad T_j = T_0 \\otimes \\alpha^j \\pmod{x^{128} + x^7 + x^2 + x + 1}',
                    note: 'Multiplying by α in GF(2¹²⁸) is 1 left shift + conditional XOR with 0x87 per 16 B block—blazing fast in AES-NI/ARMv8.',
                  },
                  {
                    label: '2. XEX (XOR-Encrypt-XOR) block transform',
                    tex: 'C_j = E_{K_1}(P_j \\oplus T_j) \\oplus T_j, \\qquad P_j = D_{K_1}(C_j \\oplus T_j) \\oplus T_j',
                    note: 'Requires a double-width key (512 bits total for AES-256-XTS: 256-bit K₁ + 256-bit K₂).',
                  },
                  {
                    label: '3. Security boundary: confidentiality without authentication',
                    tex: '|C| = |P| = 4096\\text{ B} \\implies \\text{No MAC tag space!}',
                    note: 'XTS detects zero tampering: flipping 1 ciphertext bit scrambles 16 B of P_j silently unless paired with dm-integrity or ZFS AES-GCM.',
                  },
                ]}
              />
              <Fragment index={1}>
                <EnvelopeKmsSvg />
              </Fragment>
              <Fragment index={2}>
                <CodeWalkthrough
                  title="LUKS2 + dm-crypt AES-XTS, O(1) Key Rotation & Crypto-Shredding"
                  filename="luks2-ops.sh"
                  language="bash"
                  code={`# 1. Format NVMe with AES-256-XTS (512-bit key), 4 KiB sector size, Argon2id KDF
cryptsetup luksFormat --type luks2 --cipher aes-xts-plain64 \\
  --key-size 512 --sector-size 4096 --pbkdf argon2id /dev/nvme0n1

# 2. Rotate KEK / passphrase without re-encrypting 4 TB of payload (re-wraps DEK slot)
cryptsetup luksChangeKey /dev/nvme0n1

# 3. Instant crypto-shredding: wipe all LUKS2 keyslots holding the wrapped DEK
cryptsetup erase /dev/nvme0n1
nvme format /dev/nvme0n1 --ses=2    # NVMe Crypto Erase on SED controller`}
                  steps={[
                    {
                      title: '512-Bit Key & 4 KiB Sector Alignment',
                      lines: [2, 3],
                      tag: 'Lines 2–3',
                      explanation:
                        'AES-256-XTS needs 512 key bits (256 for K₁ + 256 for K₂). Setting --sector-size 4096 computes 1 tweak per 4 KiB page instead of 8 tweaks per 512 B sector, boosting throughput and tightening tweak uniqueness.',
                    },
                    {
                      title: 'O(1) Envelope KEK Rotation',
                      lines: [6],
                      tag: 'Line 6',
                      explanation:
                        'luksChangeKey unwraps the volume DEK using the old KEK/passphrase and re-wraps the exact same DEK under the new KEK in the LUKS2 header—zero payload blocks rewritten.',
                    },
                    {
                      title: 'Cryptographic Erasure (Flash-Safe Wipe)',
                      lines: [9, 10],
                      tag: 'Lines 9–10',
                      explanation:
                        'On SSDs, overwriting LBAs leaves stale plaintext copies inside FTL over-provisioned/retired blocks! Erasing the DEK (or issuing NVMe Format --ses=2) renders all physical NAND remnants permanently unrecoverable in <10 ms.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Envelope KMS</strong> separates fast bulk encryption from central key governance:
              </p>
              <ul>
                <li>
                  <strong>CMK / KEK (Customer Master Key / Key Encryption Key):</strong> Lives inside an HSM or Cloud KMS and never
                  touches bulk disk sectors. Its only job is wrapping/unwrapping per-volume <strong>DEKs (Data Encryption Keys)</strong>.
                </li>
                <li>
                  <strong>DEK (<code>K₁ ∥ K₂</code>):</strong> Stays in kernel/ASIC RAM to encrypt petabytes at wire speed. Rotating a
                  compliance key annually only re-wraps a 64-byte LUKS2 keyslot!
                </li>
                <li>
                  <strong>Why Crypto-Shredding Beats <code>shred</code> on SSDs:</strong> Flash Translation Layers (FTLs) remap writes
                  out-of-place, leaving old pages inside over-provisioned and bad-block pools unreachable by host LBA writes. Destroying
                  the DEK mathematically erases every copy simultaneously.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-xts-kms-and-pipeline',
          title: 'Retrieval Check: AES-XTS, Pipeline Order & Crypto-Shredding',
          subtitle: 'Verify why traditional overwriting fails on NVMe SSDs and how XTS tweaks protect identical sector blocks.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A security team is decommissioning a 15.36 TB PCIe Gen4 NVMe SSD that always stored data encrypted under LUKS2 AES-256-XTS (with the DEK wrapped by a KMS KEK). A junior engineer proposes running 'dd if=/dev/zero of=/dev/nvme0n1' instead of cryptographic erasure."
              prompt="Why is multi-pass zero overwriting insufficient on an NVMe SSD—and why did AES-XTS avoid leaking zero-filled extents while in service?"
              options={[
                {
                  id: 'a',
                  label: 'SSDs only erase 512-byte sectors under dd, and AES-XTS avoids leaks by appending a 16-byte GCM tag to each sector.',
                },
                {
                  id: 'b',
                  label: 'The SSD FTL remaps logical writes out-of-place across over-provisioned/retired NAND pages unreachable by LBA overwrites; meanwhile AES-XTS prevented zero-extent leaks via per-LBA and GF(2^128) block tweaks (T_j) with zero ciphertext expansion.',
                },
                {
                  id: 'c',
                  label: 'dd triggers AES-ECB fallback in the NVMe controller, leaving sector 0 in plaintext.',
                },
                {
                  id: 'd',
                  label: 'Crypto-shredding rewrites every retired NAND block directly over PCIe, whereas dd only writes to DRAM cache.',
                },
              ]}
              correctId="b"
              explanation="Because an SSD FTL writes out-of-place and holds over-provisioned and retired/bad NAND blocks outside the LBA map, host overwrites (dd/shred) miss stale physical copies. Destroying the DEK (cryptographic erasure) makes all physical remnants unreadable noise. While active, AES-XTS prevented zero-block pattern leaks by combining K₂(LBA) with α^j in GF(2¹²⁸) per 16 B block without adding a single byte of expansion."
            />
          ),
          notes: (
            <Callout kind="invariant" title="When You Need Tamper Detection Too">
              Remember that <code>AES-XTS</code> provides confidentiality only—not integrity. When threat models include an active
              attacker modifying ciphertext sectors on disk, pair <code>dm-crypt</code> with <code>dm-integrity</code> (storing
              per-sector HMAC/checksums in metadata sectors) or use a CoW authenticated filesystem like OpenZFS native encryption
              (<code>AES-256-GCM</code> storing the 128-bit MAC + IV inside the parent <code>blkptr_t</code>).
            </Callout>
          ),
        },
      ],
    },
  ],
};
