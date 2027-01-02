import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { DualBankFotaWatchdogLab } from './labs/DualBankFotaWatchdogLab';

function DualBankFlashMapSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-bank A/B flash layout showing immutable MCUboot, Slot A active, Slot B staging, scratch swap area, and NVS trailer"
    >
      <rect x="18" y="42" width="132" height="106" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="84" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">MCUboot</text>
      <text x="84" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">0x0800_0000</text>
      <text x="84" y="114" textAnchor="middle" fontSize="10" fill="var(--text-muted)">32-64 KB RO</text>
      <text x="84" y="132" textAnchor="middle" fontSize="9.5" fill="var(--danger)">Root of Trust</text>

      <rect x="164" y="42" width="234" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="281" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Slot A (Primary / Active)</text>
      <text x="281" y="94" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Header + Signed v1.0 App</text>
      <rect x="180" y="110" width="202" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="281" y="126" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Trailer: copy_done | image_ok | magic</text>

      <rect x="412" y="42" width="234" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="529" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Slot B (Secondary / Staging)</text>
      <text x="529" y="94" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Header + Signed v2.0 Update</text>
      <rect x="428" y="110" width="202" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="529" y="126" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">Trailer: TLV Sig + sec_cnt + magic</text>

      <rect x="660" y="42" width="142" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="731" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Scratch / NVS</text>
      <text x="731" y="96" textAnchor="middle" fontSize="10" fill="var(--text-muted)">1-2 sectors</text>
      <text x="731" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Power-fail safe</text>
      <text x="731" y="130" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">atomic swap log</text>

      <text x="410" y="182" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Power cut during download? Only Slot B is partial — Slot A still boots cleanly! Power cut mid-swap? MCUboot resumes from trailer journal.
      </text>
    </svg>
  );
}

function WatchdogComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Independent Watchdog (IWDG) timeout window versus Windowed Watchdog (WWDG) allowed kick window"
    >
      {/* IWDG */}
      <text x="24" y="34" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Independent Watchdog (IWDG — Own 32 kHz LSI Clock)
      </text>
      <rect x="24" y="48" width="540" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="294" y="70" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
        Kick allowed anywhere before timeout (0 to 4.0 s)
      </text>
      <rect x="568" y="48" width="228" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="682" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Timeout → Hardware RESET
      </text>

      {/* WWDG */}
      <text x="24" y="126" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Windowed Watchdog (WWDG — Detects Both Too Slow AND Too Fast!)
      </text>
      <rect x="24" y="140" width="260" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="154" y="162" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        TOO EARLY → RESET!
      </text>
      <rect x="288" y="140" width="276" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="426" y="162" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
        Valid Kick Window (e.g. 20–40 ms)
      </text>
      <rect x="568" y="140" width="228" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="682" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        TOO LATE → RESET!
      </text>
    </svg>
  );
}

export const watchdogsAndDualBankFotaTopic: Topic = {
  id: 'watchdogs-and-dual-bank-fota',
  number: '8.1',
  title: 'Watchdogs, Dual-Bank Flash (MCUboot), Atomic Flags & Anti-Rollback',
  summary:
    'Preventing bricked field devices with independent and windowed watchdogs, power-fail-safe A/B firmware updates in MCUboot, atomic boot confirmation trailers, and eFuse anti-rollback counters.',
  status: 'ready',
  sections: [
    {
      id: 'emb-08-sec-01',
      number: '8.1.1',
      title: 'Independent vs. Windowed Watchdogs & Atomic Dual-Bank FOTA',
      depth: 'concept',
      summary:
        'A self-contained guide to making firmware updates unbrickable even when power drops mid-flash or bad code ships.',
      terms: ['IWDG', 'WWDG', 'FOTA', 'MCUboot', 'Dual-Bank Flash', 'Atomic Boot Flag', 'Anti-Rollback'],
      slides: [
        {
          id: 'emb-08-s01',
          title: 'Never Brick a Device 10,000 Miles From Your Desk',
          subtitle: 'Every over-the-air update must survive power loss, corrupted bytes, and hung firmware',
          tag: 'Motivation & Vocab',
          visual: (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>The Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.5 }}>
                  Imagine pushing firmware v2.0 to 50,000 smart thermostats over Wi-Fi. Halfway through erasing flash, a
                  grid brown-out cuts power for 2 seconds. If the device overwrote its only copy of v1.0 in place, it
                  becomes an expensive plastic paperweight — requiring a truck roll for every single home.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Watchdog Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>IWDG (Independent Watchdog):</strong> Countdown timer clocked by a separate RC oscillator — resets the MCU even if the main CPU clock dies.</li>
                    <li><strong>WWDG (Windowed Watchdog):</strong> Resets if kicked <em>too late</em> OR <em>too early</em> (catches runaway fast loops).</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>FOTA Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>MCUboot:</strong> Industry-standard open-source secure bootloader (used in Zephyr, nRF Connect SDK, ESP-IDF, Mbed).</li>
                    <li><strong>Anti-Rollback:</strong> Monotonic hardware counter (eFuse/OTP) preventing attackers from downgrading to an older vulnerable firmware.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                A great bootloader follows one golden rule: <strong>never erase the last known-good image before the
                new image has both passed cryptographic verification AND proven itself alive after rebooting.</strong>
              </p>
              <p>
                That requires two teammates working together: <strong>dual-bank flash layout</strong> (to keep v1.0
                intact) and a <strong>hardware watchdog</strong> (to force a reboot if v2.0 hangs before confirming
                itself).
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s02',
          title: 'IWDG vs. WWDG: Why You Often Enable Both',
          subtitle: 'Defending against deadlocks, clock failures, and runaway kick-inside-ISR mistakes',
          tag: 'Watchdogs',
          visual: <WatchdogComparisonSvg />,
          notes: (
            <div>
              <p>
                <strong>Golden Watchdog Rule:</strong> Never kick a watchdog directly inside a timer ISR! If your main
                control task deadlocks while interrupts stay enabled, the timer ISR will happily keep feeding the
                watchdog forever while the machine burns.
              </p>
              <p>
                Instead, have every critical task check in by setting its bit in an atomic health bitmask. Only a
                supervisor task kicks the hardware watchdog once <em>every</em> required bit is set — then clears the
                mask.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s03',
          title: 'Dual-Bank A/B Flash Layout in MCUboot',
          subtitle: 'Keeping the running image untouchable until a signed update is completely staged',
          tag: 'Architecture Map',
          visual: <DualBankFlashMapSvg />,
          notes: (
            <div>
              <p>
                Notice the <strong>trailer</strong> at the end of Slot A and Slot B. Because NOR flash can only flip
                bits from <code>1 → 0</code> without erasing a whole sector (4–128 KB), MCUboot writes state flags as
                sequential single-word records inside the trailer: <code>magic</code>, <code>swap_type</code>,{' '}
                <code>copy_done</code>, and <code>image_ok</code>. That makes every transition atomic and
                power-cut-recoverable!
              </p>
              <p>
                <strong>2024–2026 SOTA:</strong> MCUboot's <em>swap-using-move</em> mode eliminates the separate scratch
                sector by leaving one spare sector inside each slot, reducing flash wear and eliminating the scratch
                write-endurance hotspot.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s04',
          title: 'Sequence: Atomic Trial Boot & Self-Test Confirmation',
          subtitle: 'How MCUboot upgrades v1.0 to v2.0 — and automatically reverts if v2.0 crashes',
          tag: 'Protocol Flow',
          visual: (
            <SequenceDiagram
              title="MCUboot Test-Swap and Watchdog Rollback Protocol"
              actors={[
                { id: 'app', label: 'Running App', sublabel: 'v1.0 / v2.0' },
                { id: 'slotb', label: 'Slot B / Trailer', sublabel: 'NOR Flash' },
                { id: 'boot', label: 'MCUboot', sublabel: 'Immutable RO' },
                { id: 'wdt', label: 'IWDG', sublabel: '32 kHz LSI' },
              ]}
              steps={[
                { from: 'app', to: 'slotb', label: 'Stream v2.0 + write PENDING magic', detail: 'App downloads encrypted/signed v2.0 chunks over TLS/BLE into Slot B and sets swap_type=TEST.' },
                { from: 'app', to: 'boot', label: 'Trigger NVIC_SystemReset()', detail: 'Reboot into immutable MCUboot ROM/flash.' },
                { from: 'boot', to: 'slotb', label: 'Verify SHA-256 + Ed25519 + sec_cnt', detail: 'MCUboot checks hash, public-key signature, and confirms image security_counter >= hardware eFuse floor.' },
                { from: 'boot', to: 'app', label: 'Swap v2.0 → Slot A (image_ok = UNSET)', detail: 'v1.0 is preserved safely in Slot B! Arm IWDG before jumping to v2.0 vector table.' },
                { from: 'app', to: 'wdt', label: 'Option A: v2.0 hangs!', detail: 'If v2.0 crashes or loses radio connectivity, IWDG expires and resets the chip.', kind: 'fault' },
                { from: 'boot', to: 'app', label: 'Auto-revert v1.0 (or confirm v2.0)', detail: 'Seeing copy_done=1 and image_ok=UNSET, MCUboot swaps v1.0 back automatically! Otherwise v2.0 calls boot_set_confirmed() to make the upgrade permanent.', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Step 6 is pure engineering beauty: if v2.0 never reaches the line calling <code>boot_set_confirmed()</code>{' '}
                (e.g. a subtle bug broke Wi-Fi or TLS so it can't phone home), the watchdog resets the chip and MCUboot
                <strong>automatically reverts to v1.0</strong> on the very next boot!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-08-s05',
          title: 'Interactive Lab: Test Power Cuts, Bad Signatures & Rollback',
          subtitle: 'Drive the MCUboot state machine directly and inspect eFuse anti-rollback behavior',
          tag: 'Interactive Lab',
          visual: <DualBankFotaWatchdogLab />,
          notes: (
            <div>
              <p>Try these four scenarios:</p>
              <ol>
                <li>Stage signed v2.0 → Reboot → <strong>uncheck</strong> &quot;v2.0 feeds IWDG&quot; → Run self-test to watch automatic rollback to Slot A (v1.0).</li>
                <li>Click <strong>Cut Power Mid-Write</strong> and reboot — Slot A remains healthy.</li>
                <li>Stage tampered v2.0 (Bad Sig) → Reboot — MCUboot rejects it before touching Slot A.</li>
                <li>Confirm v2.0 (bumps eFuse to 11), then attempt to stage v1.0 (sec=9) — blocked by anti-rollback!</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'emb-08-s06',
          title: 'State Trace: NOR Flash Bit Transitions & Check',
          subtitle: 'Why flash flags never need a sector erase to advance from TEST to CONFIRMED',
          tag: 'Internals',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <StateTrace
                title="MCUboot Flash Trailer Flags (1 -> 0 Programming Only)"
                columns={['Trailer Field', 'Raw Flash Value', 'Meaning']}
                steps={[
                  {
                    label: 'Fresh Slot B',
                    summary: 'Sector erased; all NOR flash bits sit at 1 (0xFF).',
                    status: 'normal',
                    state: { copy_done: '0xFF (UNSET)', image_ok: '0xFF (UNSET)', swap_info: '0xFF (NONE)' },
                  },
                  {
                    label: 'Test swap requested',
                    summary: 'App marks swap_info = TEST without overwriting Slot A.',
                    status: 'normal',
                    state: { copy_done: '0xFF (UNSET)', image_ok: '0xFF (UNSET)', swap_info: '0x02 (TEST)' },
                  },
                  {
                    label: 'After swap into Slot A',
                    summary: 'MCUboot programs copy_done = 0x01; image_ok still erased 0xFF!',
                    status: 'normal',
                    state: { copy_done: '0x01 (DONE)', image_ok: '0xFF (UNSET -> revert on reboot)', swap_info: '0x02 (TEST)' },
                  },
                  {
                    label: 'App confirmed',
                    summary: 'App passes self-test and programs image_ok = 0x01 (no erase needed!).',
                    status: 'ok',
                    state: { copy_done: '0x01 (DONE)', image_ok: '0x01 (CONFIRMED)', swap_info: '0x02 (TEST)' },
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A team deploys firmware v2.1 that fixes a critical TLS key bypass. An attacker captures an older, legitimately signed v1.9 image and replays it over BLE. Which mechanism blocks the attacker?"
                  options={[
                    { id: 'a', label: 'A hardware eFuse / OTP anti-rollback security counter checked by MCUboot' },
                    { id: 'b', label: 'Enabling the windowed watchdog (WWDG)' },
                    { id: 'c', label: 'Compressing v2.1 with LZ4 inside Slot B' },
                    { id: 'd', label: 'Using a binary semaphore instead of a mutex' },
                  ]}
                  correctId="a"
                  explanation="Because v1.9 was legitimately signed by the vendor, signature verification alone accepts it! Only a monotonic anti-rollback security counter stored in one-time-programmable (OTP/eFuse) memory stops downgrade attacks."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Subtle deployment tip:</strong> only burn the hardware eFuse anti-rollback counter{' '}
                <em>after</em> v2.1 calls <code>boot_set_confirmed()</code>! If you burn it before the self-test passes
                and v2.1 crashes, the bootloader would refuse to revert to v1.9 — bricking the board permanently.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
