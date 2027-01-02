import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { CipherModesMisuseLab } from './labs/CipherModesMisuseLab';

const STORAGE_CLI_CODE = `# 1. Inspect Linux LUKS2 volume cipher, sector size, and integrity configuration
sudo cryptsetup luksDump /dev/nvme0n1p3
#   Cipher: aes-xts-plain64   (512-bit key = 256-bit K1 + 256-bit K2)
#   Sector: 4096 bytes        (matches physical NVMe 4K sector -> fewer tweaks)
#   Integrity: hmac(sha256)   (optional dm-integrity; doubles IOPS write penalty)

# 2. Benchmark kernel/CPU cipher throughput (AES-XTS vs. AES-GCM vs. ChaCha20)
cryptsetup benchmark --cipher aes-xts-plain64 --key-size 512
openssl speed -evp aes-256-gcm aes-256-xts chacha20-poly1305

# 3. Linux fscrypt policy check (ext4/f2fs per-file encryption, HCTR2 on Linux 6.0+)
fscrypt status /mnt/encrypted
#   Contents: AES-256-XTS | Filenames: AES-256-CTS-CBC (or AES-256-HCTR2)`;

function AesXtsSvg() {
  return (
    <svg
      viewBox="0 0 840 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="AES-XTS IEEE 1619 tweakable disk sector encryption showing sector number i encrypted under K2, multiplied by alpha^j in GF(2^128), XORed around E_K1"
    >
      <defs>
        <marker id="xts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="xts-arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="260" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        AES-XTS (IEEE 1619 / NIST SP 800-38E): Zero-Expansion Tweakable Storage Encryption
      </text>

      {/* Sector LBA -> E_K2 */}
      <rect x="30" y="58" width="136" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="98" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Sector LBA (i)
      </text>
      <text x="98" y="92" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Logical Block Addr
      </text>

      <line x1="166" y1="80" x2="210" y2="80" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#xts-arr-t)" />

      <rect x="214" y="58" width="128" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="278" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E_{'{K₂}'}(i)
      </text>
      <text x="278" y="92" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        2nd independent key
      </text>

      {/* Multiply by alpha^j */}
      <line x1="342" y1="80" x2="394" y2="80" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#xts-arr-t)" />

      <rect x="398" y="54" width="218" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="507" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        T_j = E_{'{K₂}'}(i) ⊗ α^j
      </text>
      <text x="507" y="94" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        GF(2¹²⁸) mod (x¹²⁸ + x⁷ + x² + x + 1)
      </text>

      {/* Downward XOR -> E_K1 -> XOR */}
      <line x1="507" y1="106" x2="507" y2="144" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#xts-arr-t)" />
      <line x1="507" y1="124" x2="306" y2="124" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="306" y1="124" x2="306" y2="144" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#xts-arr-t)" />

      {/* Plaintext Block P_{i,j} */}
      <rect x="30" y="148" width="160" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="110" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Plaintext P_{'{i,j}'}
      </text>
      <text x="110" y="183" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        16 B block j ∈ [0..255]
      </text>

      <line x1="190" y1="170" x2="278" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#xts-arr)" />

      <circle cx="306" cy="170" r="18" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="306" y="175" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">⊕</text>

      <line x1="324" y1="170" x2="362" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#xts-arr)" />

      <rect x="366" y="146" width="100" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="416" y="168" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AES_{'{K₁}'}
      </text>
      <text x="416" y="184" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        128-bit PRP
      </text>

      <line x1="466" y1="170" x2="487" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#xts-arr)" />

      <circle cx="507" cy="170" r="18" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="507" y="175" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">⊕</text>

      <line x1="525" y1="170" x2="574" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#xts-arr)" />

      <rect x="578" y="148" width="228" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="692" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        C_{'{i,j}'} = E_{'{K₁}'}(P_{'{i,j}'} ⊕ T_j) ⊕ T_j
      </text>
      <text x="692" y="183" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Exact 16 B out (0 B tag!)
      </text>

      {/* Bottom Warning Strip */}
      <rect x="30" y="212" width="776" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="418" y="230" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Security Boundary: XTS hides identical blocks across sectors/offsets, but provides ZERO authentication!
      </text>
      <text x="418" y="246" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Active attacker can flip bits inside a 16B block (randomizing it) OR splice old 16B ciphertext blocks from snapshot t₀ at the same (i, j).
      </text>
    </svg>
  );
}

export const streamXtsAndMisuseAeadTopic: Topic = {
  id: 'stream-xts-misuse-aead',
  number: '2.2',
  title: 'AES-XTS Storage Encryption, Misuse-Resistant AEAD & Production Hardening',
  summary:
    'Tweakable AES-XTS disk encryption and sector malleability, Rogaway–Shrimpton Misuse-Resistant AEAD (AES-GCM-SIV RFC 8452), ultra-fast AEGIS-128L, NIST SP 800-232 Ascon, Linux HCTR2 wide-block encryption, and production DEK sizing.',
  status: 'ready',
  sections: [
    {
      id: 'xts-and-misuse-resistant-aead',
      number: '2.3',
      title: 'Tweakable Storage (AES-XTS) & Misuse-Resistant AEAD (GCM-SIV, AEGIS, Ascon)',
      depth: 'internals',
      summary:
        'How IEEE 1619 AES-XTS tweaks disk sectors without byte expansion, why XTS allows snapshot splices, and how AES-GCM-SIV, AEGIS, and Ascon behave under nonce misuse.',
      prerequisites: ['Section 2.2 (CTR mode & ChaCha20)', 'Chapter 3 (AES-GCM GHASH preview)'],
      terms: [
        'AES-XTS (IEEE 1619)',
        'Tweakable Block Cipher (XEX)',
        'Ciphertext Stealing (CTS)',
        'MRAE / DAE (Misuse-Resistant AEAD)',
        'AES-GCM-SIV (RFC 8452)',
        'POLYVAL',
        'AEGIS-128L',
        'Ascon (NIST SP 800-232)',
      ],
      slides: [
        {
          id: 'aes-xts-internals',
          title: 'AES-XTS: Tweakable Block Encryption for Fixed-Size Sectors',
          subtitle: 'IEEE 1619 / NIST SP 800-38E XEX tweaking with two keys (K₁, K₂) and GF(2¹²⁸) α^j powers',
          tag: 'Stage 3 · Storage Internals',
          fragments: 2,
          takeaway:
            'AES-XTS splits a 512-bit key into (K₁, K₂) and wraps each 16-byte block j of sector i with an algebraically shifted tweak T_j = E_{K₂}(i) ⊗ α^j, achieving zero byte expansion for 512 B / 4 KiB NVMe sectors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AesXtsSvg />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why XTS Uses Two Keys (K₁ ≠ K₂) &amp; xts-plain64
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An <code>aes-256-xts</code> configuration actually takes a <strong>512-bit key</strong>:{' '}
                      256 bits for data encryption (<MathFormula tex="K_1" />) and 256 bits for tweak derivation (
                      <MathFormula tex="K_2" />). <strong>LBA</strong> = <em>Logical Block Address</em> (disk sector
                      index); <strong>XEX</strong> = <em>XOR-Encrypt-XOR</em> wrapping. Standards forbid{' '}
                      <MathFormula tex="K_1 = K_2" /> so tweak generation can&apos;t confuse block decryption. Each step{' '}
                      <MathFormula tex="j \to j+1" /> shifts <MathFormula tex="T_j" /> left by 1 bit and XORs{' '}
                      <code>0x87</code> on carry—costing ~2 CPU cycles instead of an extra AES call!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                        Ciphertext Stealing (CTS) for Partial Tail Blocks
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Disk sectors are multiples of 16 bytes, but file-level XTS (e.g., <code>fscrypt</code>) may have
                        a trailing <MathFormula tex="1 \le r < 16" />-byte partial block. XTS uses{' '}
                        <strong>ciphertext stealing</strong>: it pads the final partial block with the last{' '}
                        <MathFormula tex="16 - r" /> bytes of the penultimate ciphertext block <MathFormula tex="C_{m-1}" />,
                        re-encrypts, and truncates—preserving exact plaintext byte length.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the AES-XTS diagram top-to-bottom:</strong> First follow the teal top row—the disk
                sector&apos;s <strong>LBA</strong> (<em>Logical Block Address</em>, <code>i</code>) is encrypted under
                a <em>second</em> independent key <MathFormula tex="K_2" /> to create a sector base tweak, then
                multiplied by <MathFormula tex="\alpha^j" /> inside the finite field <MathFormula tex="\text{GF}(2^{128})" />{' '}
                to give each 16-byte block offset <code>j</code> its own unique tweak <code>T_j</code>.
              </p>
              <p>
                Now trace the middle data path: <strong>XEX</strong> (<em>XOR-Encrypt-XOR</em>) XORs <code>T_j</code>{' '}
                into plaintext block <code>P_{'{i,j}'}</code>, runs <code>AES_{'{K_1}'}</code>, and XORs{' '}
                <code>T_j</code> back out—emitting an exact 16-byte ciphertext block with <strong>zero extra bytes</strong>.
                Why no 16-byte authentication tag? Because physical flash blocks and OS page caches expect exact
                4,096-byte logical sectors. Adding a tag either wastes capacity or breaks atomic writes unless the drive
                supports metadata bytes or the OS layers <code>dm-integrity</code> underneath.
              </p>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-38E: Recommendation for Block Cipher Modes of Operation: The XTS-AES Mode',
              authors: 'Morris Dworkin',
              venue: 'NIST',
              year: 2010,
            },
          ],
        },
        {
          id: 'xts-malleability-traps',
          title: 'AES-XTS Failure Modes: 16-Byte Block Splicing & Sector Rollback',
          subtitle: 'What XTS protects against (offline stolen SSD) vs. what breaks (active evil-maid / snapshot replay)',
          tag: 'Stage 4 · Storage Threats',
          fragments: 2,
          takeaway:
            'Because AES-XTS has no authentication tag and encrypts each 16-byte sub-block independently under T_j, an attacker with repeated disk write access can splice 16-byte blocks across snapshots of the same LBA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Attack 1: 16-Byte Ciphertext Copy-Paste (Same LBA)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Suppose at <MathFormula tex="t_0" />, sector <code>LBA=4096</code> block <MathFormula tex="j=1" />{' '}
                    held <code>ADMIN=TRUE</code>. Later at <MathFormula tex="t_1" />, it is updated to{' '}
                    <code>ADMIN=FALS</code>. Because the tweak <MathFormula tex="T_1 = E_{K_2}(4096) \otimes \alpha" /> is{' '}
                    <em>identical</em> at <MathFormula tex="t_0" /> and <MathFormula tex="t_1" />, an attacker who
                    snapshotted the raw disk can overwrite just those 16 bytes with the <MathFormula tex="t_0" /> bytes,
                    silently restoring <code>ADMIN=TRUE</code>!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Attack 2: 16-Byte Narrow-Block Bit-Flip Diffusion
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Flipping 1 bit in <MathFormula tex="C_{i,j}" /> scrambles only the 16 bytes of{' '}
                      <MathFormula tex="P_{i,j}" /> (leaving the other 255 blocks of the 4 KB sector untouched!). Worse,
                      NIST SP 800-38E warns against encrypting more than <MathFormula tex="2^{20}" /> 16-byte blocks
                      (~16 MiB) per tweak, and XTS reveals <em>which</em> 16-byte slice changed between snapshots.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Mitigation Matrix for Principal Storage Architects">
                  <ul style={{ margin: '0.2rem 0 0', paddingLeft: '1.1rem' }}>
                    <li><strong>Offline theft only (laptop SSD):</strong> <code>AES-256-XTS</code> in BitLocker/FileVault/LUKS2 meets threat model.</li>
                    <li><strong>Evil-maid / multi-tenant cloud block store:</strong> Pair <code>dm-crypt</code> with <code>dm-integrity</code> (HMAC/AEAD per sector) or FS-level authenticated merkle trees (<code>dm-verity</code> / ZFS AES-GCM).</li>
                    <li><strong>Length-preserving narrow-block fix:</strong> Replace XTS with wide-block <strong>HCTR2</strong> so modifying any bit scrambles the entire 4 KB sector!</li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Real-world forensic reminder: in cloud environments where malicious hosts or snapshots can replay raw
                EBS/NVMe blocks, unauthenticated XTS cannot detect tampering—and flipping a known header field into
                pseudorandom bytes can sometimes crash a parser or trigger fallback logic, even without chosen plaintext
                control.
              </p>
            </>
          ),
        },
        {
          id: 'nonce-misuse-mrae-gcm-siv',
          title: 'Nonce-Misuse Adversary Models & AES-GCM-SIV (RFC 8452)',
          subtitle: 'Why AES-GCM collapses on 1 reused nonce vs. Rogaway–Shrimpton Misuse-Resistant AEAD (MRAE)',
          tag: 'Stage 2/3 · MRAE & SIV',
          fragments: 2,
          takeaway:
            'Under nonce reuse, AES-GCM leaks P₁ ⊕ P₂ AND exposes its GHASH authentication key H (enabling universal forgery); AES-GCM-SIV uses a 2-pass Synthetic IV (POLYVAL) so nonce reuse leaks ONLY exact (N, AAD, P) equality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="AES-GCM-SIV (RFC 8452) Two-Pass Key Derivation & Synthetic IV Flow"
                wordWidthLabel="Per-Message Pipeline"
                segments={[
                  {
                    id: 'kdf',
                    bits: 'Step 1',
                    name: 'Polyval + Enc Subkeys',
                    value: 'K_auth, K_enc',
                    widthWeight: 22,
                    tone: 'purple',
                    description: 'Derive single-use 128-bit K_auth and 128/256-bit K_enc from master key K and 96-bit Nonce N via AES-ECB.',
                    hardwareEffect: '4–6 AES blocks overhead per message (amortized over payload).',
                  },
                  {
                    id: 'polyval',
                    bits: 'Pass 1',
                    name: 'POLYVAL(K_auth, AAD, P)',
                    value: '128b Hash',
                    widthWeight: 28,
                    tone: 'teal',
                    description: 'Fast little-endian GF(2¹²⁸) universal hash over AAD (Associated Authenticated Data) + P, matching native PCLMULQDQ byte order without bit-reversal!',
                    hardwareEffect: 'Runs at ~1 cycle/byte on Intel CLMUL / ARMv8 PMULL.',
                  },
                  {
                    id: 'siv',
                    bits: 'Tag / SIV',
                    name: 'Tag = AES_{K_enc}(S ⊕ N)',
                    value: '16-B Tag',
                    widthWeight: 24,
                    tone: 'ok',
                    description: 'Clear MSB bit 127 of Tag to 0, then encrypt masked hash under K_enc to produce both the auth tag AND synthetic CTR IV.',
                    hardwareEffect: 'Distinct P₂ ≠ P₁ yields an independent pseudorandom CTR IV!',
                  },
                  {
                    id: 'ctr',
                    bits: 'Pass 2',
                    name: 'AES-CTR(K_enc, Tag | 0x80..)',
                    value: 'Ciphertext C',
                    widthWeight: 26,
                    tone: 'accent',
                    description: 'Set bit 127 = 1 on Tag to guarantee CTR blocks never collide with Tag encryption; XOR keystream with P.',
                    hardwareEffect: 'Requires full P buffered in RAM (not 1-pass streaming).',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      AES-GCM Reuse Catastrophe (See Ch 3 Lab)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In standard <strong>AES-GCM</strong>, a single repeated 96-bit nonce <MathFormula tex="N" /> reuses
                      the exact CTR keystream (<MathFormula tex="P_1 \oplus P_2 = C_1 \oplus C_2" />) <em>and</em> reuses
                      the same masking block <MathFormula tex="E_K(N\|1)" /> inside{' '}
                      <MathFormula tex="T = \text{GHASH}_H(A, C) \oplus E_K(N\|1)" />—letting an attacker subtract two tags
                      and solve for <MathFormula tex="H" /> in <MathFormula tex="\mathbb{F}_{2^{128}}" />!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        MRAE Guarantee &amp; Its 2-Pass Trade-off
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <strong>MRAE</strong> (Rogaway–Shrimpton 2006) bounds the adversary even when{' '}
                        <MathFormula tex="N" /> repeats arbitrarily: ciphertexts look uniform random unless the exact tuple{' '}
                        <MathFormula tex="(N, \text{AAD}, P)" /> repeats! Trade-off: the encryptor must buffer{' '}
                        <MathFormula tex="P" /> in memory for 2 passes, making SIV ideal for KMS/API tokens/VM disks, not
                        10 GB unbuffered streaming pipes.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 4-segment BitField left to right:</strong> First, <strong>Step 1</strong> derives
                single-use subkeys (<code>K_auth</code> and <code>K_enc</code>) from the master key and 96-bit nonce.
                Next, <strong>Pass 1</strong> hashes both the <strong>AAD</strong> (<em>Associated Authenticated Data</em>,
                unencrypted headers like version/tenant IDs) and the full plaintext <code>P</code> using{' '}
                <code>POLYVAL</code>—a native little-endian <MathFormula tex="\text{GF}(2^{128})" /> universal hash
                designed to run at ~1 cycle/byte on x86 <code>pclmulqdq</code> and ARM <code>pmull</code> without
                GCM&apos;s bit-reversal overhead!
              </p>
              <p>
                <strong>Tag / SIV</strong> clears bit 127 and encrypts the masked hash to produce both the 16-byte auth
                tag and a <em>synthetic</em> IV. Finally, <strong>Pass 2</strong> sets bit 127 to <code>1</code> (so
                CTR blocks never collide with the tag block) and runs AES-CTR. If a VM rollback repeats the nonce on a
                different message, Pass 1 emits a completely different synthetic IV—preventing both keystream reuse and
                tag-key recovery!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 8452: AES-GCM-SIV: Nonce Misuse-Resistant Authenticated Encryption',
              authors: 'S. Gueron, A. Langley, Y. Lindell',
              venue: 'IETF',
              year: 2019,
            },
          ],
        },
        {
          id: 'aegis-and-ascon-sota',
          title: 'AEGIS & Ascon (NIST SP 800-232): High-Rate & Lightweight AEAD',
          subtitle: 'Wide AES-round sponges (>80 GB/s on VAES) vs. 320-bit permutation sponges for constrained IoT',
          tag: 'Stage 3/5 · AEGIS & Ascon',
          fragments: 1,
          takeaway:
            'AEGIS-128L harnesses parallel hardware AES rounds across a 1024-bit state to dwarf AES-GCM throughput while preventing GHASH key recovery; Ascon-AEAD128 (NIST SP 800-232, 2025) delivers compact 320-bit sponge AEAD + hashing with zero S-box tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Representative Throughput on Modern Hardware (GB/s per Core / Vector Engine)"
                defaultScale="linear"
                items={[
                  {
                    label: 'AEGIS-128L (VAES-512 / Server)',
                    sublabel: '8×128b AES-round state · No GHASH bottleneck',
                    value: 65,
                    displayValue: '~60–80 GB/s',
                    tone: 'ok',
                  },
                  {
                    label: 'AES-256-GCM (VAES + VPCLMULQDQ)',
                    sublabel: 'Hardware CTR + GF(2¹²⁸) carry-less mult',
                    value: 32,
                    displayValue: '~25–40 GB/s',
                    tone: 'accent',
                  },
                  {
                    label: 'AES-256-GCM-SIV (2-Pass)',
                    sublabel: 'POLYVAL pass + CTR pass (~0.5× GCM)',
                    value: 16,
                    displayValue: '~12–20 GB/s',
                    tone: 'teal',
                  },
                  {
                    label: 'ChaCha20-Poly1305 (AVX2)',
                    sublabel: 'Pure ARX + 130-bit Poly1305',
                    value: 3.5,
                    displayValue: '~3–4.5 GB/s',
                    tone: 'purple',
                  },
                  {
                    label: 'Ascon-AEAD128 (Software / MCU)',
                    sublabel: '320-bit 64b-word bit-sliced sponge (NIST SP 800-232)',
                    value: 1.2,
                    displayValue: '~1 GB/s CPU · tiny MCU RAM',
                    tone: 'warn',
                  },
                ]}
                footnote="Illustrative relative speeds on modern x86-64 (VAES/AVX2); Ascon is optimized for 32/64-bit MCUs, hardware area (<3 kGE), and side-channel masking rather than server bulk encryption."
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      AEGIS-128L / AEGIS-256 Mechanics
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of running 10 sequential AES rounds per block plus a separate <code>GHASH</code> multiplier,
                      AEGIS updates an 8-block (1024-bit) state using <strong>one hardware AES round</strong> per block
                      in parallel! It is key-committing (with 256-bit tags in AEGIS-128X/256 variants) and prevents
                      universal tag-key recovery on nonce reuse, though as a 1-pass cipher, reusing{' '}
                      <MathFormula tex="N" /> still leaks <MathFormula tex="P_1 \oplus P_2" /> up to the first differing
                      block.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Ascon-AEAD128 (NIST SP 800-232, Finalized 2025)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Winner of the NIST Lightweight Cryptography competition: uses a <strong>320-bit</strong>{' '}
                      permutation (5 × 64-bit words) with a lightweight 5-bit S-box computed via bitwise{' '}
                      <code>AND/XOR/ROT</code> (zero lookup tables—naturally immune to cache timing and compact for
                      masking against <strong>DPA</strong>, <em>Differential Power Analysis</em>). Provides both AEAD and{' '}
                      <strong>XOF</strong> (<em>Extendable-Output Function</em>) / Hash (Ascon-Hash256) in under{' '}
                      <strong>3 kGE</strong> (<em>kilo Gate Equivalents</em> of chip area).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the throughput chart top to bottom:</strong> Notice why <code>AEGIS-128L</code>{' '}
                doubles <code>AES-256-GCM</code> on modern servers: instead of paying for a separate polynomial MAC (
                <code>GHASH</code>) plus 10 sequential AES rounds per block, AEGIS feeds 8 parallel hardware AES rounds
                across a 1024-bit state. Moving down the chart, <code>AES-256-GCM-SIV</code> runs at roughly half of
                GCM because it touches every plaintext byte twice (POLYVAL pass, then CTR pass). At the bottom,{' '}
                <code>Ascon-AEAD128</code> trades raw server GB/s for tiny chip area and side-channel masking on IoT
                microcontrollers.
              </p>
              <p>
                Also note an increasingly important AEAD property in 2024–2026: <strong>key commitment</strong> (
                <code>CMT-4</code>). Standard AES-GCM and ChaCha20-Poly1305 are <em>not</em> key-committing (a single
                ciphertext can validly decrypt under two different keys <MathFormula tex="K_1, K_2" />—an attack on
                multi-key messaging and moderation systems). AEGIS-256 / 256-bit-tag variants and explicit
                hash-commitment wrappers close this ambiguity.
              </p>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-232: Ascon-Based Lightweight Cryptography Standards for Constrained Devices',
              authors: 'Meltem Sönmez Turan et al.',
              venue: 'NIST',
              year: 2025,
            },
          ],
        },
      ],
    },
    {
      id: 'sota-hctr2-production-and-lab',
      number: '2.4',
      title: '2024–2026 SOTA (HCTR2, Ascon, AEGIS), Production Sizing & Lab',
      depth: 'sota',
      summary:
        'Wide-block HCTR2 storage encryption (Linux 6.0+ fscrypt), nonce-budget & KMS rotation sizing math, Linux cryptsetup/openssl CLI diagnostics, and the interactive CipherModesMisuseLab.',
      prerequisites: ['Section 2.3 (AES-XTS, GCM-SIV, AEGIS, Ascon)'],
      terms: [
        'HCTR2 (Wide-Block Cipher)',
        'XCTR + Polyhash',
        'fscrypt (Linux 6.0+)',
        'Key Commitment (CMT)',
        'Nonce Birthday Budget (2³²)',
        'cryptsetup / dm-crypt',
      ],
      slides: [
        {
          id: 'sota-hctr2-2026',
          title: '2024–2026 SOTA: HCTR2 Wide-Block Storage, Ascon SP 800-232 & AEGIS',
          subtitle: 'Eliminating XTS 16-byte splicing with zero-expansion wide-block tweaks in Linux 6.0+ and modern AEAD libraries',
          tag: 'Stage 5 · 2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'HCTR2 (Crowley–Biggers, deployed in Linux 6.0+ fscrypt) replaces narrow 16-byte XTS tweaks with a 2-pass Polyhash + XCTR wide-block SPRP so flipping 1 bit anywhere in a sector scrambles the entire sector with zero byte expansion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    HCTR2 Wide-Block Construction (Crowley–Biggers)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Deployed in <strong>Linux 6.0+ <code>fscrypt</code></strong> (for encrypted filenames &amp; Android
                    metadata where zero byte expansion is mandatory):
                    <ol style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>Split plaintext <MathFormula tex="P = M \| N" /> (16 B head <MathFormula tex="M" />, rest <MathFormula tex="N" />).</li>
                      <li>Hash tail + tweak: <MathFormula tex="MM = M \oplus \text{Polyhash}_{H}(T, N)" />.</li>
                      <li>Encrypt single block: <MathFormula tex="UU = E_K(MM)" />.</li>
                      <li>Run <code>XCTR</code> on tail <MathFormula tex="N" /> seeded by <MathFormula tex="S = MM \oplus UU" /> → <MathFormula tex="V" />.</li>
                      <li>Output <MathFormula tex="U = UU \oplus \text{Polyhash}_H(T, V)" /> and <MathFormula tex="C = U \| V" />.</li>
                    </ol>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2024–2026 Ecosystem Adoption Highlights
                    </div>
                    <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>NIST SP 800-232 (Ascon):</strong> Finalized lightweight AEAD + XOF/Hash standard for embedded MCUs, smartcards, and post-quantum-margin 128-bit security.</li>
                      <li><strong>AEGIS-128L / 256 (IETF CFRG draft / libsodium):</strong> Production adoption in high-throughput tunneling &amp; VAES-512 bulk encryption (2–3× faster than AES-GCM).</li>
                      <li><strong>AES-GCM-SIV (RFC 8452):</strong> Default for Google Cloud Tink deterministic/stateless envelope blobs and RustCrypto <code>aes-gcm-siv</code> when random nonces risk VM snapshot clones.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="research" title="Why HCTR2 Still Does Not Replace AEAD When Tag Space Exists">
                  Even though <strong>HCTR2</strong> is a Strong PRP over an entire 4 KB sector (stopping 16-byte splicing
                  and turning any tampered bit into full-sector garbage), it still has <strong>zero authentication tag</strong>:
                  an attacker can still replay a valid older <em>entire</em> 4 KB sector snapshot at the same LBA! True
                  rollback immunity requires storing authentication tags or Merkle roots outside the sector.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how HCTR2 applies the exact Luby–Rackoff insight from Section 2.1: two universal-hash passes around
                an <code>XCTR</code> core turn a narrow 16-byte AES block cipher into a wide-block Strong PRP over
                arbitrarily large sectors/filenames using only a single AES key <MathFormula tex="K" /> (deriving the
                Polyhash key <MathFormula tex="H = E_K(0)" />).
              </p>
            </>
          ),
          references: [
            {
              label: 'Length-Preserving Encryption with HCTR2',
              authors: 'Paul Crowley, Eric Biggers',
              venue: 'IACR ToSC',
              year: 2022,
            },
          ],
        },
        {
          id: 'production-sizing-and-cli',
          title: 'Production Sizing Math, Nonce Rotation & CLI Diagnostics',
          subtitle: '96-bit random vs. counter nonce budgets, DEK rotation walls, and cryptsetup / openssl inspection',
          tag: 'Stage 6 · Principal Engineering',
          fragments: 2,
          takeaway:
            'Never draw more than 2³² random 96-bit nonces under one AES-GCM key (1 in 2³² collision chance); rotate DEKs (Data Encryption Keys) via KMS (Key Management Service) or switch to 192-bit XChaCha20 / AES-GCM-SIV / monotonic counters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Storage & Cipher Diagnostics (LUKS2 / OpenSSL / fscrypt)"
                filename="cipher_audit.sh"
                language="bash"
                code={STORAGE_CLI_CODE}
                steps={[
                  {
                    title: 'Audit LUKS2 Sector & XTS Key Width',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'Storage Audit',
                    explanation:
                      'Verify Sector: 4096 bytes (matches physical NVMe 4K blocks) and 512-bit key (256b K1 + 256b K2). Check whether Integrity is enabled if active disk tampering is in scope.',
                  },
                  {
                    title: 'Measure Hardware AES-NI / VAES vs. ChaCha20',
                    lines: [7, 8, 9],
                    tag: 'Sizing',
                    explanation:
                      'Always benchmark on target production instances (e.g., AWS Graviton vs. x86 Xeon) to confirm AES-NI/PMULL acceleration is active in kernel & OpenSSL EVP.',
                  },
                  {
                    title: 'Inspect File-Level fscrypt Policy',
                    lines: [11, 12, 13],
                    tag: 'HCTR2 Check',
                    explanation:
                      'Confirm Linux 6.0+ kernels use AES-256-HCTR2 for filename encryption instead of legacy CTS-CBC.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Sizing Math: NIST SP 800-38D Nonce &amp; Volume Limits
                    </div>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Random 96-bit Nonce (AES-GCM):</strong> Birthday limit is <MathFormula tex="2^{32}" /> invocations (<MathFormula tex="p \le 2^{-32}" />). At 50,000 req/s, you exhaust a key in <strong>23.8 hours</strong>!</li>
                      <li><strong>Monotonic 96-bit Counter (TLS 1.3):</strong> Safe up to <MathFormula tex="2^{64}" /> msgs (though rotate earlier at <MathFormula tex="\approx 2^{24.5}" /> records for multi-user bounds).</li>
                      <li><strong>Per-message byte cap (GCM):</strong> Max <MathFormula tex="2^{32}-2" /> blocks = <strong>64 GiB - 32 B</strong> before the 32-bit counter wraps!</li>
                    </ul>
                  </div>

                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        Incident Forensics Checklist
                      </div>
                      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        <li><strong>VM Snapshot / Container Fork:</strong> Restoring a snapshot resets RNG/counter state → duplicate GCM nonces! Use <strong>AES-GCM-SIV</strong> or derive fresh per-boot subkeys via KMS/HKDF.</li>
                        <li><strong>Legacy API Tokens:</strong> Audit for AES-CBC without HMAC (padding oracle) or static IVs (chosen-prefix equality leak).</li>
                      </ul>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the three CLI audit blocks and sizing limits above:</strong> Block 1 inspects{' '}
                <strong>LUKS2</strong> (<em>Linux Unified Key Setup v2</em>) to confirm a 4,096-byte sector matches
                physical NVMe blocks and a 512-bit key provides independent 256-bit <code>K_1</code> and{' '}
                <code>K_2</code>. Block 2 benchmarks actual CPU throughput so you verify AES-NI/PMULL hardware paths are
                enabled. Block 3 checks whether <code>fscrypt</code> uses wide-block <code>HCTR2</code> for encrypted
                filenames.
              </p>
              <p>
                Staff-engineer rule of thumb for <strong>DEK</strong> (<em>Data Encryption Key</em>) rotation: if
                multiple stateless microservices share one <strong>KMS</strong> (<em>Key Management Service</em>) DEK and
                pick random 96-bit nonces, enforce a hard rotation cap well below <MathFormula tex="2^{32}" />{' '}
                encryptions (at 50k req/s, you hit that birthday wall in under 24 hours!)—or switch to{' '}
                <strong>XChaCha20-Poly1305</strong> (192-bit nonce) or <strong>AES-GCM-SIV</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'cipher-modes-misuse-lab',
          title: 'Interactive Lab: Modes, Birthday Bounds, AES-XTS & Misuse-Resistant AEAD',
          subtitle: 'Step-0 Predict → Observe → Explain across ECB/CBC/CTR tampering, Sweet32, XTS splicing & GCM-SIV',
          tag: 'Stage 6 · Interactive Lab',
          fragments: 0,
          visual: <CipherModesMisuseLab />,
          notes: (
            <>
              <p>
                Run all four presets in sequence: (1) observe CBC silent bit-flipping in <MathFormula tex="P_2" /> when{' '}
                <MathFormula tex="C_1" /> is tampered, (2) slide the Sweet32 block exponent to <MathFormula tex="2^{32}" />{' '}
                and watch 64-bit collision probability cross 39%, (3) splice an older snapshot block into an AES-XTS 4 KB
                sector, and (4) compare AES-GCM vs. AES-GCM-SIV under nonce collision.
              </p>
            </>
          ),
        },
        {
          id: 'xts-mrae-check',
          title: 'Retrieval Check: Storage XTS vs. Wide-Block HCTR2 vs. GCM-SIV',
          tag: 'Check · Stage 6',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="You are architecting stateless microservice envelope encryption where VMs may occasionally snapshot-rollback and reuse a 96-bit nonce, AND separately auditing a Linux disk encrypted with AES-256-XTS. Which pairing of decisions is sound?"
              options={[
                {
                  id: 'a',
                  label: 'Use AES-GCM-SIV (RFC 8452) or XChaCha20 for the stateless API envelopes so nonce reuse cannot leak GHASH H, and add dm-integrity / Merkle auth if the XTS disk faces active snapshot-splice attackers.',
                },
                {
                  id: 'b',
                  label: 'Use AES-256-XTS for the stateless API envelopes because its GF(2¹²⁸) tweak authenticates tampered ciphertext bytes.',
                },
                {
                  id: 'c',
                  label: 'Use standard AES-256-GCM with random 96-bit nonces and ignore VM rollbacks because 256-bit keys prevent GHASH key recovery.',
                },
                {
                  id: 'd',
                  label: 'Switch the disk to HCTR2 so active attackers can no longer replay an older valid 4 KB sector snapshot.',
                },
              ]}
              correctId="a"
              explanation="AES-GCM-SIV contains nonce-reuse damage to exact (N, AAD, P) equality without exposing any GHASH/POLYVAL key. On storage, neither AES-XTS nor HCTR2 carries an authentication tag, so defending against full-sector rollback requires an integrity layer (dm-integrity / Merkle tree)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Test both halves of the scenario independently.
                First, for stateless VMs that may snapshot-rollback and reuse a 96-bit nonce, standard AES-GCM suffers
                both keystream reuse and universal <code>GHASH</code> forgery (key length 256 does <em>not</em> protect{' '}
                <code>H</code>!); <strong>AES-GCM-SIV</strong> (or 192-bit XChaCha20) contains the blast radius.
              </p>
              <p>
                Second, remember why option (d) is a classic storage trap: <code>HCTR2</code> stops narrow 16-byte
                sub-block splicing by diffusing any bit edit across the full 4 KB sector, yet without an external
                authentication tag or Merkle tree (<code>dm-integrity</code> / <code>dm-verity</code>), replaying an
                entire old valid sector at its original LBA still decrypts cleanly!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
