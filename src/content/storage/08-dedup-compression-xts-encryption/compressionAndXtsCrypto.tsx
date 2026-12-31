import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  MetricChart,
} from '@/primitives';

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
        Identical 16B plaintext blocks across ANY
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
        • Needs per-sector random IV (+16B expansion!)
      </text>
      <text x="150" y="179" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Predictable ESSIV leaks watermarking
      </text>
      <text x="150" y="195" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Must encrypt sequentially from block 0
      </text>

      {/* Right: AES-XTS */}
      <rect x="304" y="10" width="504" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="556" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        AES-XTS (IEEE 1619 / NIST SP 800-38E) — 0-Byte Expansion + O(1) Block Access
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
        16B block j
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
        Exact 16B (0 pad!)
      </text>

      <rect x="320" y="174" width="472" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="556" y="193" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        512 B or 4096 B sector stays 512 B / 4096 B on disk — but XTS is NOT authenticated (add ZFS/dm-integrity)!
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
        HSM / Cloud KMS (KEK)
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
      <text x="410" y="155" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Destroying the 64-byte DEK (e.g., NVMe Format/Sanitize Crypto Erase or LUKS luksErase) renders 100 TB of worn/remapped NAND permanently unrecoverable in &lt;10 ms!
      </text>
    </svg>
  );
}

export const compressionAndXtsCryptoTopic: Topic = {
  id: 'compression-lz4-zstd-and-aes-xts',
  number: '8.2',
  title: 'LZ4/Zstd Pareto Frontiers, AES-XTS Sector Encryption & Envelope KMS',
  summary:
    'Analyze LZ4 vs. Zstd (FSE entropy coding & trained dictionaries) along the throughput-vs-ratio Pareto curve, understand why block storage requires AES-XTS instead of ECB/CBC, and design Envelope KMS + crypto-shredding hierarchies.',
  status: 'ready',
  sections: [
    {
      id: 'lz4-vs-zstd-pareto',
      number: '8.2.1',
      title: 'Compression Pareto Frontiers (LZ4 vs. Zstd) & Pipeline Ordering',
      depth: 'mechanism',
      summary:
        'Why LZ4 dominates ultra-hot NVMe I/O while Zstd + trained dictionaries dominate warm/cold storage, and why compression must precede encryption and follow deduplication.',
      prerequisites: ['Topic 8.1 (CDC Deduplication)'],
      terms: ['LZ4', 'Zstd', 'Finite State Entropy', 'Zstd dictionary', 'Pareto frontier', 'pipeline ordering'],
      slides: [
        {
          id: 'lz4-zstd-tradeoff',
          title: 'LZ4 vs. Zstd: Matching Entropy Coders to NVMe & HDD Bandwidth',
          subtitle: 'If a single core decompresses slower than your NVMe drive reads, compression becomes a bottleneck.',
          tag: 'Pareto Frontier',
          takeaway:
            'LZ4 skips entropy coding for multi-GiB/s decompression speed; Zstd pairs LZ77 with Finite State Entropy (tANS) to beat zlib ratio at 3–4× zlib speed, and Zstd dictionaries rescue small 1–4 KiB records.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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
                footnote="Zstd achieves near-constant ~1.2–1.6 GiB/s decompression across levels 1–19 because higher levels only spend extra CPU at compression time."
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why Zstd Dictionaries Transform Small Blocks
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Standard compressors need tens of kilobytes of prior history to build a useful LZ77 back-reference
                    window — so compressing isolated 4 KiB JSON/protobuf blocks yields poor ~1.2× ratios. Training a
                    shared <strong>112 KiB Zstd dictionary</strong> (<code>zstd --train</code>) preloads common field
                    names and framing bytes, jumping 1–4 KiB compression ratios from 1.2× to <strong>3–5×</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Strict Data Reduction Pipeline Order
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Always execute: <strong>1. Chunk (CDC) → 2. Dedup (hash plaintext chunk) → 3. Compress (LZ4/Zstd) → 4. Encrypt (AES-XTS/AEAD)</strong>.
                    Encrypting <em>before</em> compressing yields random-looking 8 bits/byte entropy (0% compression) AND
                    disables cross-tenant deduplication!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="pitfall" title="CRIME/BREACH Side-Channel Caveat on Shared Compression">
              Never compress <em>attacker-controlled input together with secret tokens</em> across trust boundaries
              before encrypting: an observer measuring ciphertext byte length can infer whether the attacker’s guess
              matched a secret via compressed size reduction! Per-tenant encryption keys and per-record compression
              scopes prevent cross-tenant length leakage.
            </Callout>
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
          id: 'aes-xts-mechanics',
          title: 'AES-XTS: Sector-Tweaked Block Encryption Without Ciphertext Expansion',
          subtitle: 'Why a 4096-byte disk sector has zero extra bytes for an IV or GCM authentication tag.',
          tag: 'Disk Crypto',
          takeaway:
            'AES-XTS splits a double-width key (K1 || K2) to compute a per-16B-block tweak T = AES(K2, LBA) ⊗ α^j in GF(2^128), preserving exact sector size with O(1) random-access seek.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <AesXtsArchitectureSvg />
              <Derivation
                title="Why AES-XTS Uses Two Independent Keys (K₁ ≠ K₂) and GF(2¹²⁸) Multiplication"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Sector tweak derivation from 64-bit LBA (padded to 128 bits)',
                    tex: 'T_0 = E_{K_2}(\\text{LBA}_i), \\qquad T_j = T_0 \\otimes \\alpha^j \\pmod{x^{128} + x^7 + x^2 + x + 1}',
                    note: 'Computing α^j is a single shift + conditional XOR with 0x87 per 16-byte block (extremely fast in AES-NI / ARMv8 Crypto).',
                  },
                  {
                    label: 'XEX (XOR-Encrypt-XOR) block transform',
                    tex: 'C_j = E_{K_1}(P_j \\oplus T_j) \\oplus T_j, \\qquad P_j = D_{K_1}(C_j \\oplus T_j) \\oplus T_j',
                    note: 'Zero ciphertext expansion! Identical P_j at different j or different LBA_i gets an unrelated pseudorandom tweak T_j.',
                  },
                  {
                    label: 'Security boundary of AES-XTS (No Integrity Tag!)',
                    tex: '|C| = |P| = 512\\text{ B or }4096\\text{ B} \\implies \\text{No MAC tag space!}',
                    note: 'Flipping 1 bit in C_j randomizes the 16B block P_j silently unless paired with dm-integrity, ZFS Merkle csum, or authenticated AEAD extents.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why standard network encryption like <code>AES-GCM</code> cannot be dropped directly onto a raw
                512-byte or 4096-byte OS block device without extra metadata: <code>AES-GCM</code> requires a unique
                12-byte nonce AND outputs a 16-byte authentication tag — turning a 4096-byte block into 4124 bytes, which
                breaks LBA alignment on fixed-sector drives!
              </p>
              <p>
                <strong><code>AES-XTS</code></strong> (XEX-based tweaked-codebook mode with ciphertext stealing) solves
                exact-size random-access sector encryption: <code>dm-crypt</code>/LUKS2 defaults to <code>aes-xts-plain64</code>{' '}
                with a 512-bit key (256-bit <code>K1</code> + 256-bit <code>K2</code>). And when integrity protection against
                active disk tampering is required, Linux pairs it with <code>dm-integrity</code> (storing per-sector tags
                in reserved metadata sectors) or delegates integrity to a CoW Merkle filesystem (OpenZFS native encryption
                uses <code>AES-256-GCM</code> per variable-size compressed block, storing the 128-bit MAC + IV inside the
                parent <code>blkptr_t</code>!).
              </p>
            </>
          ),
        },
        {
          id: 'envelope-kms-and-crypto-shredding',
          title: 'Envelope KMS Hierarchy & Instant Cryptographic Erasure',
          subtitle: 'Separating fast bulk data encryption keys (DEK) from centrally audited key-wrapping keys (KEK).',
          tag: 'Key Management',
          takeaway:
            'Envelope encryption wraps per-volume DEKs under HSM/KMS KEKs so key rotation touches 64 bytes of header and crypto-shredding destroys petabytes of flash wear-leveling remnants in milliseconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <EnvelopeKmsSvg />
              <CodeWalkthrough
                title="LUKS2 + dm-crypt AES-XTS, Key Rotation & Crypto-Shredding"
                filename="luks2-ops.sh"
                language="bash"
                code={`# 1. Format NVMe with AES-256-XTS (512-bit key), 4KiB sector size, Argon2id KDF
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
                    tag: 'LUKS2 Setup',
                    explanation:
                      'AES-256-XTS needs 512 key bits (256 for K1 + 256 for K2). Setting --sector-size 4096 computes 1 tweak per 4 KiB page instead of 8 tweaks per 512 B sector, boosting throughput and tightening tweak uniqueness.',
                  },
                  {
                    title: 'O(1) Envelope KEK Rotation',
                    lines: [6],
                    tag: 'Envelope KMS',
                    explanation:
                      'luksChangeKey decrypts the volume master DEK with the old KEK/passphrase and re-encrypts the same DEK under the new KEK in the LUKS2 JSON/keyslot header — zero payload blocks rewritten.',
                  },
                  {
                    title: 'Cryptographic Erasure (Flash-Safe Wipe)',
                    lines: [9, 10],
                    tag: 'Crypto-Shredding',
                    explanation:
                      'On SSDs, overwriting LBAs leaves stale plaintext copies inside FTL over-provisioned/bad blocks! Erasing the DEK (or issuing NVMe Format --ses=2 Cryptographic Erase) renders all retired NAND blocks mathematically unrecoverable.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="Why is traditional multi-pass zero overwriting ('shred' / 'dd if=/dev/zero') insufficient for securely wiping a retired NVMe SSD, whereas crypto-shredding succeeds?"
              options={[
                { id: 'a', label: 'The SSD FTL remaps logical writes out-of-place across over-provisioned and wear-leveled blocks, leaving old plaintext copies in retired NAND pages unreachable by LBA overwrites.' },
                { id: 'b', label: 'NVMe SSDs ignore write(2) calls to sector 0.' },
                { id: 'c', label: 'dd only writes 512-byte sectors while NVMe uses 1 MiB sectors.' },
                { id: 'd', label: 'Crypto-shredding physically melts the NAND floating gates.' },
              ]}
              correctId="a"
              explanation="Out-of-place FTL mapping and over-provisioned/bad-block pools mean LBA overwrites never touch previously retired physical NAND pages. If data was always encrypted with a random DEK, destroying the DEK (cryptographic erasure) makes all physical remnants indistinguishable from random noise."
            />
          ),
        },
      ],
    },
  ],
};
