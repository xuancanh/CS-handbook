import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

const ZEROIZE_CODE = `// 1. BROKEN: GCC/Clang -O2 deletes memset() via Dead-Store Elimination (DSE)!
void sign_with_ephemeral_key_bad(const uint8_t *msg, size_t len) {
    uint8_t secret_key[32];
    derive_ephemeral_key(secret_key);
    sign_message(secret_key, msg, len);
    memset(secret_key, 0, sizeof(secret_key)); // OPTIMIZED AWAY: never read after!
}

// 2. SAFE (C/POSIX & C23): explicit_bzero (<string.h> on glibc >= 2.25 / BSD) / memset_explicit
#include <string.h>
void sign_with_ephemeral_key_safe(const uint8_t *msg, size_t len) {
    uint8_t secret_key[32];
    derive_ephemeral_key(secret_key);
    sign_message(secret_key, msg, len);
    explicit_bzero(secret_key, sizeof(secret_key)); // compiler treats as observable write
}`;

function EnvelopeEncryptionKmsSvg() {
  return (
    <svg
      viewBox="0 0 840 360"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Architecture diagram of KMS Envelope Encryption: Application host generates a local 256-bit DEK to encrypt bulk data with AES-256-GCM, sends the 32-byte DEK to KMS/HSM to wrap under a non-exportable FIPS 140-3 Level 3 KEK, immediately zeroizes the plaintext DEK from RAM, and stores the Wrapped DEK in the ciphertext header for zero-copy KEK rotation"
    >
      <defs>
        <marker id="kms-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kms-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left Panel: Data Plane (App Host) */}
      <rect
        x="14"
        y="14"
        width="420"
        height="196"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="30" y="36" fontSize="12" fontWeight="700" fill="var(--accent)">
        Data Plane: App Host (Wire-Speed Crypto)
      </text>

      {/* Step 1: CSPRNG DEK */}
      <rect
        x="30"
        y="50"
        width="186"
        height="68"
        rx="7"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text x="42" y="70" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1. CSPRNG (getrandom)
      </text>
      <text x="42" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        DEK ← 32 B random
      </text>
      <text x="42" y="105" fontSize="9.2" fill="var(--text-muted)">
        Data Encryption Key (per-object)
      </text>

      {/* Step 2: Local AEAD */}
      <rect
        x="230"
        y="50"
        width="188"
        height="68"
        rx="7"
        fill="var(--teal-soft)"
        stroke="var(--teal-border)"
        strokeWidth="1.2"
      />
      <text x="242" y="70" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        2. Local AES-256-GCM
      </text>
      <text x="242" y="88" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Encrypts GB/TB locally
      </text>
      <text x="242" y="105" fontSize="9.2" fill="var(--text-secondary)">
        AAD = obj_id ‖ tenant
      </text>

      {/* Step 4: Zeroize DEK */}
      <rect
        x="30"
        y="132"
        width="388"
        height="64"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.2"
      />
      <text x="42" y="154" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Zeroize Plaintext DEK from RAM Immediately
      </text>
      <text x="42" y="174" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        explicit_bzero() / Rust ZeroizeOnDrop (blocks DSE)
      </text>

      {/* Arrows between Data Plane and KMS */}
      <line
        x1="438"
        y1="90"
        x2="520"
        y2="90"
        stroke="var(--accent)"
        strokeWidth="2.2"
        markerEnd="url(#kms-arr-acc)"
      />
      <text x="480" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        32 B DEK
      </text>

      <line
        x1="522"
        y1="136"
        x2="440"
        y2="136"
        stroke="var(--teal)"
        strokeWidth="2.2"
        markerEnd="url(#kms-arr-teal)"
      />
      <text x="480" y="155" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Wrapped DEK
      </text>

      {/* Right Panel: Control Plane (KMS / HSM) */}
      <rect
        x="526"
        y="14"
        width="300"
        height="196"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="542" y="36" fontSize="12" fontWeight="700" fill="var(--purple)">
        Control Plane: KMS / HSM
      </text>

      <rect
        x="540"
        y="48"
        width="272"
        height="148"
        rx="8"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.4"
        strokeDasharray="5 3"
      />
      <text x="554" y="68" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        FIPS 140-3 L3 Hardware Boundary
      </text>
      <text x="554" y="88" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • kek_v1 (decrypt legacy DEKs)
      </text>
      <text x="554" y="106" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • kek_v2 (active wrap key)
      </text>
      <text x="554" y="128" fontSize="10" fontWeight="700" fill="var(--text)">
        3. Wrap(kek_v2, DEK) + Audit Log
      </text>
      <text x="554" y="148" fontSize="9.4" fill="var(--text-secondary)">
        IAM policy &amp; rate limit enforced per call
      </text>
      <text x="554" y="168" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Key Encryption Key (KEK) stays in HSM!
      </text>

      {/* Bottom Panel: Stored Envelope Header & Rotation */}
      <rect
        x="14"
        y="226"
        width="812"
        height="120"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="30" y="248" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Stored Ciphertext Envelope &amp; Zero-Copy KEK Rotation
      </text>

      <rect x="30" y="260" width="150" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="105" y="280" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        key_id: kek_v2
      </text>
      <text x="105" y="295" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Algorithm + Version
      </text>

      <rect x="184" y="260" width="200" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="284" y="280" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Wrapped_DEK (48–60 B)
      </text>
      <text x="284" y="295" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Encrypted by KMS KEK
      </text>

      <rect x="388" y="260" width="130" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="453" y="280" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        96-bit Nonce
      </text>
      <text x="453" y="295" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Unique per DEK
      </text>

      <rect x="522" y="260" width="288" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="666" y="280" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        AEAD Ciphertext (GB/TB) + 16 B Tag
      </text>
      <text x="666" y="295" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Never rewritten when rotating KEK!
      </text>

      <text x="30" y="328" fontSize="10" fill="var(--text-secondary)">
        Rotation: Re-wrapping only the 48 B Wrapped_DEK under kek_v3 rotates access control in milliseconds—zero petabyte data re-encryption.
      </text>
    </svg>
  );
}

export const keyManagementAndCryptoAgilityTopic: Topic = {
  id: 'key-management-hsm-and-agility',
  number: '12.2',
  title: 'Production Key Management, HSMs, Memory Zeroization & Crypto Agility',
  summary:
    'Architect scalable key hierarchies with KMS envelope encryption (DEK/KEK), enforce hardware root-of-trust via FIPS 140-3 Level 3 HSMs and PKCS#11 handles, prevent dead-store elimination during secret wiping, and build crypto agility.',
  status: 'ready',
  sections: [
    {
      id: 'production-kms-hsm-agility',
      number: '12.3',
      title: 'Production Key Management, HSMs & Crypto Agility',
      depth: 'sota',
      summary:
        'Envelope encryption (DEK + KMS-wrapped KEK), zero-copy key rotation, FIPS 140-3 Level 3 HSM tamper boundaries and PKCS#11 handles, explicit_bzero / ZeroizeOnDrop memory scrubbing, and crypto agility checklists.',
      prerequisites: [
        'Chapter 3 (AEAD & HKDF)',
        'Chapter 5 (PKI & Certificate Transparency)',
        'Chapter 8 (PQC Migration)',
      ],
      terms: [
        'Envelope Encryption',
        'DEK / KEK Rotation',
        'FIPS 140-3 Level 3 HSM',
        'PKCS#11 Non-Exportable Handle',
        'explicit_bzero / ZeroizeOnDrop',
        'Dead-Store Elimination',
        'Crypto Agility',
      ],
      slides: [
        {
          id: 'envelope-encryption-kms',
          title: 'Envelope Encryption: Data Encryption Keys (DEKs) & Key Encryption Keys (KEKs)',
          subtitle:
            'Combining wire-speed local AEAD (DEK) with centralized HSM key governance (KEK)—without re-encrypting petabytes on rotation',
          tag: 'Concept & Mechanism · Cloud KMS',
          fragments: 1,
          takeaway:
            'Envelope encryption keeps bulk AES-256-GCM on the app host under a Data Encryption Key (DEK) while KMS wraps only the 32-byte DEK under a non-exportable Key Encryption Key (KEK).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <EnvelopeEncryptionKmsSvg />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <Callout kind="invariant" title="Data Encryption Key (DEK) vs. Key Encryption Key (KEK)">
                    Sending gigabytes over KMS RPCs (~5–15 ms latency; AWS KMS 5,500–50,000 RPS regional limits) melts
                    down under traffic spikes, while static host keys fail rotation. Splitting the local{' '}
                    <strong>Data Encryption Key (DEK)</strong> from the KMS{' '}
                    <strong>Key Encryption Key (KEK)</strong> (bound via <code>EncryptionContext</code> /{' '}
                    <code>additionalAuthenticatedData</code> on the unwrap RPC) solves both.
                  </Callout>
                  <Callout kind="production" title="DEK Caching, Nonce Uniqueness & Key Commitment">
                    Stateless multi-pod fleets sharing a cached DEK cannot safely coordinate 96-bit AES-GCM nonces
                    (&lt; 2³² random-nonce wear-out limit): derive a per-message subkey via{' '}
                    <code>HKDF(DEK, rand_256_salt)</code> with <strong>key commitment</strong> (AWS Encryption SDK v2)
                    or use <code>XChaCha20-Poly1305</code> / <code>AES-GCM-SIV</code>.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the Envelope Encryption diagram in numbered order (1 → 4):</strong> On the left (
                <strong>Data Plane</strong>), the app host draws a fresh 32-byte <strong>DEK</strong> locally via{' '}
                <code>getrandom</code> (1) and encrypts gigabytes or terabytes directly with local{' '}
                <code>AES-256-GCM</code> (2)—never pushing bulk data over the network! It sends only the tiny 32-byte
                DEK across to the right panel (<strong>Control Plane: KMS / HSM</strong>), where a non-exportable{' '}
                <strong>KEK</strong> wraps it under <strong>IAM</strong> (<em>Identity and Access Management</em>)
                policy and audit logging (3). Immediately after receiving the wrapped DEK, the app wipes the plaintext
                DEK from RAM via <code>explicit_bzero</code> (4).
              </p>
              <p>
                Bind context in <strong>two places</strong>: (1) local AEAD <strong>AAD</strong> (
                <code>tenant_id || object_path</code>) on the payload, and (2) KMS <code>EncryptionContext</code> /{' '}
                <code>additionalAuthenticatedData</code> on the unwrap RPC itself, stopping confused-deputy attacks!
                And look at the bottom bar: rotating from <code>kek_v2</code> to <code>kek_v3</code> only re-wraps the
                48-byte header—never rewriting petabytes of ciphertext.
              </p>
            </>
          ),
        },
        {
          id: 'hsm-fips-140-3-pkcs11',
          title: 'HSMs, FIPS 140-3 Level 3 & PKCS#11 Non-Exportable Boundaries',
          subtitle:
            'Keeping root keys inside tamper-responsive hardware so even root OS compromise cannot extract raw key material',
          tag: 'Internals · Hardware Root of Trust',
          fragments: 1,
          takeaway:
            'FIPS 140-3 Level 3 HSMs zeroize internal keys on physical tampering and expose only opaque PKCS#11 handles—never raw private key bytes.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    FIPS 140-3 Security Level 3 Boundary
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Physical Tamper Response:</strong> Epoxy potting, voltage/temperature sensors, and tamper
                      meshes erase Battery-Backed RAM (BBRAM) master keys in microseconds if an enclosure is opened or
                      probed.
                    </div>
                    <div>
                      <strong>Identity-Based Auth:</strong> Operators authenticate with cryptographic smartcards/PINs
                      (distinct roles for Crypto Officer vs User), eliminating raw plaintext key export.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                  <div className="panel-box-title">Root Key Ceremony &amp; Quorum (M-of-N)</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div>
                      Root CA or HSM domain keys are split via <strong>M-of-N Shamir secret sharing</strong> across
                      hardware smartcards held by independent custodians—preventing single-admin key theft or loss.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PKCS#11 Opaque Handles &amp; Attributes
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <code>CKA_TOKEN = TRUE</code> — key persists inside HSM <strong>NVRAM</strong> (non-volatile
                        RAM) across host reboots.
                      </div>
                      <div>
                        <code>CKA_SENSITIVE = TRUE</code> &amp; <code>CKA_EXTRACTABLE = FALSE</code> — blocks{' '}
                        <code>C_GetAttributeValue</code> or raw wrap export.
                      </div>
                      <div>
                        <strong>Execution:</strong> Application calls <code>C_SignInit(session, &amp;mech, key_handle)</code>{' '}
                        then 5-arg <code>C_Sign(session, in, inLen, sig, &amp;sigLen)</code>; signature returns without
                        key bits ever entering host DRAM.
                      </div>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Host Compromise & FIPS 140-3 Algorithm Boundaries">
                    An HSM stops key <em>exfiltration</em>, not <em>unauthorized signing</em> if an attacker steals
                    host PKCS#11 credentials (enforce mTLS and quorum approvals). Also note{' '}
                    <strong>FIPS 140-3 boundaries</strong>: <code>ChaCha20-Poly1305</code>, <code>BLAKE3</code>, and{' '}
                    <code>Argon2id</code> are <strong>not FIPS-approved</strong>, forcing AES-GCM, SHA-2/SHA-3,
                    PBKDF2, and FIPS 186-5 ECDSA/Ed25519 inside FedRAMP/FIPS environments.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In PKCS#11, watch out for <strong>wrap/decrypt key separation</strong> (<code>CKA_WRAP</code> vs{' '}
                <code>CKA_DECRYPT</code>): allowing the exact same HSM key handle to both <code>C_Decrypt</code>{' '}
                arbitrary blobs and <code>C_UnwrapKey</code> can allow API-level padding or key-extraction attacks!
                Always enforce strict attribute policies (only <code>CKA_SIGN</code> for signing keys, only{' '}
                <code>CKA_WRAP</code>/<code>CKA_UNWRAP</code> for KEKs).
              </p>
            </>
          ),
        },
        {
          id: 'memory-zeroization-and-crypto-agility',
          title: 'Memory Zeroization & Production Crypto Agility Checklist',
          subtitle:
            'Defeating compiler dead-store elimination with explicit_bzero / ZeroizeOnDrop and designing upgradeable wire formats',
          tag: 'Internals & SOTA · Lifecycle Hygiene',
          fragments: 1,
          takeaway:
            'Plain memset() is stripped by optimizing compilers via dead-store elimination—use explicit_bzero or Rust ZeroizeOnDrop, and version every algorithm explicitly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Dead-Store Elimination (DSE) vs. explicit_bzero()"
                filename="zeroize.c"
                language="c"
                code={ZEROIZE_CODE}
                steps={[
                  {
                    title: 'Ephemeral Secret Lives on Stack',
                    lines: [3, 4, 5],
                    tag: 'Stack Secret',
                    explanation:
                      'secret_key sits on the stack frame. Even after the function returns, old stack frames remain readable via uninitialized memory bugs or core dumps.',
                  },
                  {
                    title: 'Compiler Deletes Plain memset() via DSE',
                    lines: [6],
                    tag: 'Dead-Store Trap',
                    explanation:
                      'Because secret_key goes out of scope immediately after memset(), GCC/Clang -O2 proves the zero bytes are never read again and eliminates the store completely!',
                  },
                  {
                    title: 'Observable Wipe with explicit_bzero / memset_explicit',
                    lines: [14],
                    tag: 'Safe Zeroize',
                    explanation:
                      'explicit_bzero (BSD/glibc 2.25+) and C23 memset_explicit use compiler memory barriers/volatile semantics that cannot be optimized out.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Rust Idiom: <code>ZeroizeOnDrop</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <code>#[derive(Zeroize, ZeroizeOnDrop)]</code> wipes structs on scope exit—even during stack
                        unwinding on <code>panic!</code>—via <code>ptr::write_volatile</code> +{' '}
                        <code>compiler_fence(SeqCst)</code>.
                      </div>
                      <div>
                        <strong>Registers, Spills &amp; Core Dumps:</strong> <code>explicit_bzero</code> /{' '}
                        <code>ZeroizeOnDrop</code> only wipe the addressed buffer—not CPU registers, compiler stack
                        spills, swap, or core dumps. Harden daemons with <code>mlock()</code> +{' '}
                        <code>MADV_DONTDUMP</code> / <code>prctl(PR_SET_DUMPABLE, 0)</code> and avoid <code>Vec</code>{' '}
                        reallocations (use <code>SecretBox&lt;T&gt;</code>).
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Crypto Agility Checklist (Zero-Downtime Migration)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <strong>1. Explicit Algorithm IDs:</strong> Store <code>alg_id</code> + <code>key_version</code>{' '}
                        in every envelope (never guess RSA vs Ed25519 vs ML-DSA from byte length).
                      </div>
                      <div>
                        <strong>2. Strict Domain Separation:</strong> Bind HKDF <code>info</code> labels &amp; separate
                        keys per purpose (never reuse an encryption key for signing).
                      </div>
                      <div>
                        <strong>3. Automated Inventory &amp; Audits:</strong> Continuously verify endpoints via{' '}
                        <code>testssl.sh</code> / <code>openssl s_client</code> and automate rotation via ACME / SPIRE.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Crypto agility does <em>not</em> mean allowing clients to negotiate weak legacy primitives (like RSA PKCS#1
                v1.5 or RC4—that causes downgrade attacks!). True agility means supporting a small, curated set of
                explicitly versioned suites, rejecting deprecated versions cleanly, and decoupling application logic from
                hardcoded key sizes (crucial when moving from 32 B X25519 to 1,184 B ML-KEM-768 or 3,309 B ML-DSA-65).
              </p>
            </>
          ),
        },
        {
          id: 'check-kms-zeroization-agility',
          title: 'Diagnostic Check: Envelope Encryption, HSMs & Zeroization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.3',
          takeaway:
            'Envelope rotation only re-wraps small DEKs under a new KEK, HSMs block raw key export via PKCS#11 handles, and explicit_bzero/ZeroizeOnDrop stops compiler DSE.',
          visual: (
            <CheckQuestion
              scenario="An engineering team stores 5 PB of AES-256-GCM encrypted archives in object storage using KMS envelope encryption, and wipes ephemeral DEKs in C using memset(dek, 0, 32) right before returning."
              prompt="Which assessment accurately describes both their rotation path and their memory wiping behavior?"
              options={[
                {
                  id: 'a',
                  label: 'KEK rotation requires re-encrypting all 5 PB of archives, while memset() wipes stack registers safely.',
                },
                {
                  id: 'b',
                  label: 'KEK rotation exports the master KEK to app hosts, while -O2 automatically promotes memset() to explicit_bzero.',
                },
                {
                  id: 'c',
                  label: 'KEK rotation breaks existing nonces, while memset() guarantees zeroization unless PKCS#11 disables NVRAM.',
                },
                {
                  id: 'd',
                  label: 'KEK rotation only re-wraps small DEK headers, while -O2 may strip memset() via dead-store elimination.',
                },
              ]}
              correctId="d"
              explanation="With envelope encryption, rotating the KMS KEK only requires keeping kek_v1 for reads or re-wrapping each object’s tiny ~48-byte Wrapped_DEK under kek_v2—never re-encrypting the 5 PB payload. Meanwhile, standard memset() right before function return is frequently deleted by GCC/Clang -O2 dead-store elimination; use explicit_bzero() (C) or ZeroizeOnDrop (Rust)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Walk through both questions independently. First,
                envelope encryption decouples <em>data size</em> from <em>key rotation</em>: rotating the KMS{' '}
                <code>KEK</code> only re-wraps the tiny 48-byte <code>Wrapped_DEK</code> header on each object—all 5 PB
                of AES-256-GCM payload stays untouched (ruling out a, b, and c). Second, in C, calling standard{' '}
                <code>memset()</code> right before a stack variable goes out of scope is a classic{' '}
                <strong>dead-store elimination</strong> target: GCC/Clang <code>-O2</code> strips it completely unless
                you call <code>explicit_bzero()</code> / C23 <code>memset_explicit()</code> (or Rust{' '}
                <code>ZeroizeOnDrop</code>).
              </p>
              <p>
                Congratulations on completing Chapter 12! Together with Chapters 1–11, you now hold the full stack: from
                information-theoretic security games and modern AEAD/PQC/ZK/MPC/FHE math down to constant-time silicon,
                empirical verification (<code>dudect</code> / <code>ctgrind</code>), and production HSM/KMS governance.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
