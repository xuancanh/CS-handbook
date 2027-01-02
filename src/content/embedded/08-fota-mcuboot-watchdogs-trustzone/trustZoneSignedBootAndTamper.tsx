import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';

function TrustZoneMSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ARM TrustZone-M architecture showing Secure world, Non-Secure world, SAU/IDAU hardware firewall, and NSC SG gateway"
    >
      {/* Secure World */}
      <rect x="20" y="20" width="330" height="196" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="185" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        Secure World (S) — Trusted
      </text>
      <rect x="40" y="64" width="290" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="185" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Private Keys, Attestation, Root-of-Trust
      </text>
      <rect x="40" y="114" width="290" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="185" y="138" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        TF-M Crypto / Protected Storage / Boot
      </text>
      <rect x="40" y="164" width="290" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="185" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        NSC Region: SG (Secure Gateway) Veneers
      </text>

      {/* Firewall Divider */}
      <rect x="372" y="20" width="76" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="410" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">SAU /</text>
      <text x="410" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">IDAU</text>
      <text x="410" y="140" textAnchor="middle" fontSize="9" fill="var(--text-muted)">HW bus</text>
      <text x="410" y="153" textAnchor="middle" fontSize="9" fill="var(--text-muted)">tag check</text>

      {/* Arrow across NSC */}
      <line x1="470" y1="182" x2="336" y2="182" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="336,182 346,177 346,187" fill="var(--ok)" />

      {/* Non-Secure World */}
      <rect x="470" y="20" width="330" height="196" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="635" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Non-Secure World (NS) — Untrusted
      </text>
      <rect x="490" y="64" width="290" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="635" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Zephyr / FreeRTOS + Application Code
      </text>
      <rect x="490" y="114" width="290" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="635" y="138" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        BLE / Wi-Fi / JSON / TLS Parsers
      </text>
      <rect x="490" y="164" width="290" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="635" y="186" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
        Calls tfm_crypto_sign() → hits SG veneer
      </text>
    </svg>
  );
}

export const trustZoneSignedBootAndTamperTopic: Topic = {
  id: 'trustzone-signed-boot-and-tamper',
  number: '8.2',
  title: 'ARM TrustZone-M, Signed Bootloaders & SWD/Glitch Defense',
  summary:
    'Isolating cryptographic keys from Wi-Fi/BLE parsers with ARMv8-M TrustZone-M (SAU/IDAU/NSC), building verified boot chains, locking down SWD debug ports, and hardening against voltage and EM fault injection.',
  status: 'ready',
  sections: [
    {
      id: 'emb-08-sec-02',
      number: '8.2.1',
      title: 'ARM TrustZone-M & Root-of-Trust Chain',
      depth: 'internals',
      summary:
        'Hardware-enforced Secure and Non-Secure separation on Cortex-M23/M33/M55/M85 microcontrollers.',
      terms: ['TrustZone-M', 'SAU', 'IDAU', 'NSC', 'SG', 'TF-M', 'Secure Boot'],
      slides: [
        {
          id: 'emb-08-s07',
          title: 'Isolating Secrets With ARM TrustZone-M (Cortex-M33)',
          subtitle: 'Even a full RCE inside your Wi-Fi parser cannot read your device private key',
          tag: 'Security Boundary',
          visual: <TrustZoneMSvg />,
          notes: (
            <div>
              <p>
                Unlike classic ARM TrustZone-A (Linux + OP-TEE on phones), <strong>TrustZone-M</strong> on Cortex-M33
                has <strong>zero monitor-mode context switch overhead</strong>! The hardware bus fabric checks every
                address against two security attribution units:
              </p>
              <ul>
                <li><strong>IDAU (Implementation-Defined):</strong> Fixed vendor-wired address map.</li>
                <li><strong>SAU (Security Attribution Unit):</strong> Software-configured registers dividing flash, SRAM, and peripherals into Secure (S), Non-Secure (NS), and Non-Secure Callable (NSC).</li>
              </ul>
              <p>
                Any attempt by Non-Secure code to branch directly into Secure RAM triggers an immediate{' '}
                <code>SecureFault</code>. The <em>only</em> legal entry door is an NSC veneer starting with the single
                <code>SG</code> (Secure Gateway) instruction.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s08',
          title: 'Writing a Safe NSC Gateway Veneer (Preventing Confused Deputy)',
          subtitle: 'Validating Non-Secure pointers before TrustZone Secure code touches them',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Safe TrustZone-M NSC Entry Point (CMSE Intrinsics)"
              filename="nsc_gateway.c"
              language="c"
              code={`#include <arm_cmse.h>

__attribute__((cmse_nonsecure_entry))
int32_t secure_sign_digest(const uint8_t *ns_hash, uint8_t *ns_sig) {
    // 1. Validate caller buffer lives ENTIRELY in Non-Secure RAM!
    if (!cmse_check_address_range((void *)ns_hash, 32, CMSE_NONSECURE | CMSE_MPU_READ)) {
        return -1; // Block pointer into Secure memory!
    }
    if (!cmse_check_address_range(ns_sig, 64, CMSE_NONSECURE | CMSE_MPU_READWRITE)) {
        return -1;
    }
    // 2. Copy input into Secure SRAM before crypto (defends TOCTOU / DMA race)
    uint8_t local_hash[32];
    memcpy(local_hash, ns_hash, 32);
    return internal_ed25519_sign(local_hash, ns_sig);
}`}
              steps={[
                {
                  title: 'Compiler emits SG gateway + clears caller regs',
                  lines: [3, 4],
                  explanation:
                    'The cmse_nonsecure_entry attribute inserts the SG instruction and scrubs Secure registers before returning to Non-Secure code so secrets never leak via r0-r12.',
                  tag: 'ENTRY',
                },
                {
                  title: 'Defend against forged Secure pointers (TT instruction)',
                  lines: [6, 7, 8, 9, 10, 11],
                  explanation:
                    'Without cmse_check_address_range() (which executes the ARM TT Test-Target instruction), an attacker could pass the address of the private key as ns_hash and trick Secure code into leaking it!',
                  tag: 'VALIDATE',
                },
                {
                  title: 'Copy-in to defeat TOCTOU races',
                  lines: [13, 14, 15],
                  explanation:
                    'A Non-Secure DMA engine could overwrite ns_hash mid-verification. Copying into private Secure SRAM guarantees time-of-check equals time-of-use.',
                  tag: 'TOCTOU',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>PSA Certified &amp; TF-M (Trusted Firmware-M):</strong> In 2024–2026 IoT deployments (EU Cyber
                Resilience Act &amp; Matter), teams rarely hand-roll Secure services — they run{' '}
                <strong>Trusted Firmware-M (TF-M)</strong> in the Secure world and connect Zephyr/FreeRTOS in the
                Non-Secure world via standard PSA Crypto APIs.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'emb-08-sec-03',
      number: '8.2.2',
      title: 'Physical Security: SWD Lockout & Voltage/EM Glitch Defense',
      depth: 'sota',
      summary:
        'Defending deployed silicon against debug-port readout, voltage crowbar glitches, and clock fault injection.',
      terms: ['RDP', 'APPROTECT', 'SWD Lockout', 'Voltage Glitching', 'EMFI', 'CFI'],
      slides: [
        {
          id: 'emb-08-s09',
          title: 'When Attackers Hold Your Device in Their Hands',
          subtitle: 'Locking SWD and hardening bootloader branches against nanosecond voltage glitches',
          tag: 'Hardware Security',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Debug-Port Lockdown (RDP / APPROTECT)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li>Shipping with SWD unlocked lets anyone dump firmware flash in 5 seconds with a $10 probe.</li>
                    <li><strong>Production lock (RDP Level 1/2, Nordic APPROTECT):</strong> Disables external flash readback; Level 2 blows fuse permanently.</li>
                    <li>For RMAs, use <strong>signed authenticated debug</strong> (challenge-response unlock token).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Voltage &amp; EM Glitching Defense</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li>A 10 ns crowbar drop on VCC can skip a single <code>BNE fail</code> instruction inside signature verification!</li>
                    <li><strong>Fixes:</strong> Double-check critical branches with random jitter delays, use non-trivial constants (<code>0x5A3C_96E1</code> instead of <code>1/0</code>), and enable on-chip glitch detectors.</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Glitch-Hardened C Idiom (FIH in TF-M / MCUboot)">
                  MCUboot includes <strong>FIH (Fault Injection Hardening)</strong>: security-critical functions return
                  Hamming-distant magic constants (e.g. <code>FIH_SUCCESS = 0x1AAAAAAA</code>), perform double redundant
                  checks, and enforce Control-Flow Integrity (CFI) counters so skipping one branch triggers a panic loop.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why returning <code>bool true = 1 / false = 0</code> is dangerous in a bootloader: a single
                corrupted register bit flips <code>0 → 1</code> and bypasses signature verification! Using values with
                high Hamming distance (like <code>0x1AAAAAAA</code> vs <code>0x25555555</code>) makes accidental or
                injected bit-flips astronomically unlikely to match.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s10',
          title: 'Quick Check: Confused-Deputy Bug in TrustZone-M',
          subtitle: 'Verify the exact security boundary check required at an NSC entry point',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Your TrustZone-M Secure function secure_hash(const uint8_t *buf, uint32_t len, uint8_t *out) fails to call cmse_check_address_range() on out. How can compromised Non-Secure code exploit this?"
              options={[
                { id: 'a', label: 'By overflowing the SWD baud rate register' },
                { id: 'b', label: 'By disabling the 32 kHz RTC crystal oscillator' },
                { id: 'c', label: 'By triggering a Tickless Idle wakeup early' },
                { id: 'd', label: 'By passing a Secure SRAM address as out, overwriting Secure code/keys (confused-deputy write)' },
              ]}
              correctId="d"
              explanation="Because the CPU executes inside Secure state after crossing the SG veneer, the hardware SAU/IDAU permits the write to Secure SRAM! Without cmse_check_address_range(), Non-Secure callers can trick Secure code into reading or overwriting any Secure memory."
            />
          ),
          notes: (
            <div>
              <p>
                Remember: hardware protects <em>who</em> executes the instruction. When Non-Secure asks Secure to act on
                its behalf, Secure code must validate every pointer argument using the <code>TT</code> instruction via{' '}
                <code>cmse_check_address_range()</code>.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
