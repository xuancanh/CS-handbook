import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function WriteHoleSolutionsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Battery-Backed Write-Intent Journal (mdadm raid5-cache or Partial Parity Log) versus ZFS RAID-Z Copy-on-Write variable-width full-stripe Transaction Groups"
    >
      {/* Left: NVRAM / mdadm Journal */}
      <rect x="14" y="10" width="388" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="208" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Fix 1: Write-Intent Journal / NVRAM Cache
      </text>
      <text x="208" y="47" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Hardware BBU/PLP NVRAM or Linux mdadm raid5-cache / PPL
      </text>

      <rect x="30" y="60" width="166" height="66" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="113" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        1. Log Intent First
      </text>
      <text x="113" y="96" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Persist (D_new, P_new) or
      </text>
      <text x="113" y="110" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        PPL to NVRAM / Journal SSD
      </text>

      <rect x="218" y="60" width="168" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="302" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        2. Flush &amp; Crash Replay
      </text>
      <text x="302" y="96" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        On power loss, replay dirty
      </text>
      <text x="302" y="110" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        stripes (or PPL delta) on boot
      </text>

      <text x="208" y="152" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Pro: Keeps standard fixed-LBA in-place block device semantics.
      </text>
      <text x="208" y="170" textAnchor="middle" fontSize="7.9" fill="var(--warn)">
        Con: Needs extra journal SSD/NVRAM or battery health checks!
      </text>

      {/* Right: RAID-Z CoW */}
      <rect x="418" y="10" width="388" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Fix 2: RAID-Z Copy-on-Write (CoW) Full-Stripe TXG
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        OpenZFS / bcachefs: Never overwrite live data or parity in place!
      </text>

      <rect x="434" y="60" width="170" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="519" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Old Stripe #42 (Intact!)
      </text>
      <text x="519" y="96" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [D0 | D1 | D2 | P_old]
      </text>
      <text x="519" y="110" textAnchor="middle" fontSize="7.7" fill="var(--ok)">
        Untouched until TXG commits
      </text>

      <rect x="622" y="60" width="168" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="706" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        New Variable CoW Stripe
      </text>
      <text x="706" y="96" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        [D0_new | P_new] → TXG
      </text>
      <text x="706" y="110" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Zero RMW! Atomic uberblock
      </text>

      <text x="612" y="152" textAnchor="middle" fontSize="7.9" fill="var(--ok)">
        Pro: Eliminates BOTH Write Hole AND RMW small-write penalty!
      </text>
      <text x="612" y="170" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Con: Requires FS + volume manager fusion (not raw ext4 block dev).
      </text>
    </svg>
  );
}

export const writeHoleAndSolutionsTopic: Topic = {
  id: 'write-hole-and-solutions',
  number: '5.2',
  title: 'The Crash Write Hole & Hardware / CoW Solutions',
  summary:
    'How power loss between data and parity writes creates a torn-stripe Write Hole that silently corrupts healthy blocks on a later disk failure—and how BBU NVRAM, mdadm PPL, and RAID-Z CoW transaction groups prevent it.',
  status: 'ready',
  sections: [
    {
      id: 'crash-write-hole-and-fixes',
      number: '5.2.1',
      title: 'Anatomy of the Write Hole & How to Close It',
      depth: 'internals',
      summary:
        'Torn-stripe motivation and acronym primer, step-by-step StateTrace of the silent write hole, NVRAM/PPL write-intent logs vs. RAID-Z CoW Transaction Groups, and diagnostic check.',
      terms: ['Write Hole', 'Torn Stripe', 'BBU', 'PLP', 'NVRAM', 'PPL', 'mdadm', 'RAID-Z', 'CoW', 'TXG'],
      slides: [
        {
          id: 'write-hole-primer-and-math',
          title: 'First Principles: Torn Stripes, The Write Hole & Core Defense Terms',
          subtitle: 'Individual disks cannot commit two drives atomically—leaving a delayed corruption trap on power cut.',
          tag: 'Problem & Vocabulary',
          fragments: 2,
          takeaway:
            'A power failure between writing D_new and P_new creates a Torn Stripe (the Write Hole): normal reads look fine until another disk fails and XOR rebuilds garbage into an unrelated healthy block.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Stripes Tear &amp; Small-Number Preview</div>
                    <ul style={{ margin: '0 0 0.45rem', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Torn Stripe:</strong> A multi-disk write where only part of the stripe (e.g.,{' '}
                        <span className="mono">D0</span>) reaches persistent platters/flash before power drops, while
                        parity (<span className="mono">P</span>) remains at its old value.
                      </li>
                      <li>
                        <strong>Write Hole:</strong> The silent inconsistency window left after reboot because standard
                        block RAID lacks per-block checksums or a log telling it which stripes were mid-flight.
                      </li>
                    </ul>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        background: 'var(--bg-code)',
                        padding: '0.45rem',
                        borderRadius: 5,
                        lineHeight: 1.45,
                      }}
                    >
                      Clean: D0=0x12, D1=0x44, D2=0x09, P=0x5F<br />
                      Crash updating D0→0xFE: D0=0xFE lands, P stays 0x5F!<br />
                      Later D1 dies → Rebuild computes:<br />
                      D1 = 0x5F ⊕ 0xFE ⊕ 0x09 = <strong>0xA8 ≠ 0x44 (CORRUPT!)</strong>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Defense Glossary (Hardware, Linux mdadm &amp; ZFS)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>BBU (Battery-Backed Unit) / Supercap:</strong> Keeps a hardware RAID card&apos;s{' '}
                        <strong>NVRAM</strong> (Non-Volatile RAM) alive across power loss so dirty stripes replay on boot.
                      </li>
                      <li>
                        <strong>PLP (Power-Loss Protection):</strong> On-drive capacitors on enterprise SSDs that flush
                        internal write caches to flash during a power outage.
                      </li>
                      <li>
                        <strong>mdadm (Multiple Device Administrator):</strong> Linux software RAID tool; closes the hole
                        via <strong>PPL (Partial Parity Log)</strong> or an NVMe <code>raid5-cache</code> journal.
                      </li>
                      <li>
                        <strong>RAID-Z &amp; CoW (Copy-on-Write):</strong> OpenZFS&apos;s parity RAID allocates fresh
                        blocks for every update and commits atomically per <strong>TXG (Transaction Group)</strong>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="RAID-6 Suffers the Exact Same Write Hole">
                Adding a second parity disk (<code>Q</code>) does <strong>not</strong> close the Write Hole: if power cuts
                after <code>D0_new</code> hits disk and before <code>P_new</code> and <code>Q_new</code> flush, both
                parity blocks are stale! Closing the hole requires atomic logging or Copy-on-Write.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Every storage device exposes single-sector atomicity at best—there is no hardware primitive that commits
                a write to Disk 0 and Disk 3 in one indivisible physical step. Even if a controller issues both writes
                simultaneously, one disk&apos;s actuator or flash controller can commit while power drops mid-flight on
                the other.
              </p>
              <p>
                Walk through the 4-line byte preview on the left: you were only updating File A on <code>D0</code> (from{' '}
                <code>0x12</code> to <code>0xFE</code>). File B on <code>D1</code> (<code>0x44</code>) was completely
                unrelated and never touched! Yet because <code>P</code> remained stale at <code>0x5F</code>, a future
                mechanical failure of Disk 1 forces the rebuild engine to XOR stale <code>P</code> with new{' '}
                <code>D0</code>, producing <code>0xA8</code> and destroying File B silently.
              </p>
            </>
          ),
        },
        {
          id: 'write-hole-state-trace',
          title: 'State Trace: How a Mid-Stripe Crash Corrupts an Unrelated Disk Weeks Later',
          subtitle: 'Step through Stripe #42 from clean state to silent corruption—and see why dirty bitmaps alone fall short.',
          tag: 'Crash Trace',
          fragments: 1,
          takeaway:
            'The Write Hole does NOT lose the block you were writing (D0=0xFE)—it silently corrupts an UNRELATED healthy block (D1) on the same stripe the next time another disk fails!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Write-Hole Silent Corruption Sequence (Stripe #42: P = D0 ⊕ D1 ⊕ D2)"
                columns={['Disk / Field', 'State', 'Transition']}
                steps={[
                  {
                    label: '1. Clean Stripe',
                    summary:
                      'Healthy stripe. Application updates D0 from 0x12 → 0xFE. Controller computes P_new = 0x5F ⊕ 0x12 ⊕ 0xFE = 0xB3.',
                    status: 'normal',
                    state: {
                      'Disk 0 (D0)': '0x12',
                      'Disk 1 (D1 — unrelated!)': '0x44',
                      'Disk 2 (D2)': '0x09',
                      'Disk 3 (Parity P)': '0x5F (consistent: 0x12⊕0x44⊕0x09)',
                    },
                  },
                  {
                    label: '2. Power Drops Mid-Stripe!',
                    summary:
                      'Disk 0 commits D0=0xFE to platter, but power dies before Disk 3 flushes P_new=0xB3! P stays 0x5F (Torn Stripe).',
                    status: 'fault',
                    state: {
                      'Disk 0 (D0)': '0xFE',
                      'Disk 1 (D1 — unrelated!)': '0x44',
                      'Disk 2 (D2)': '0x09',
                      'Disk 3 (Parity P)': '0x5F (STALE! Mismatch!)',
                    },
                  },
                  {
                    label: '3. Reboot (Looks Healthy!)',
                    summary:
                      'System reboots. Normal reads to D0, D1, D2 fetch data disks directly without checking P. Array runs silently inconsistent!',
                    status: 'normal',
                    state: {
                      'Disk 0 (D0)': '0xFE (valid)',
                      'Disk 1 (D1 — unrelated!)': '0x44 (valid)',
                      'Disk 2 (D2)': '0x09 (valid)',
                      'Disk 3 (Parity P)': '0x5F (silent time bomb)',
                    },
                  },
                  {
                    label: '4. Disk 1 Dies Weeks Later',
                    summary:
                      'Disk 1 fails mechanically. Rebuild runs D1 = P ⊕ D0 ⊕ D2 = 0x5F ⊕ 0xFE ⊕ 0x09 = 0xA8 ≠ 0x44! Unrelated file on D1 silently corrupted!',
                    status: 'fault',
                    state: {
                      'Disk 0 (D0)': '0xFE',
                      'Disk 1 (D1 — unrelated!)': '0xA8 (SILENTLY CORRUPTED!)',
                      'Disk 2 (D2)': '0x09',
                      'Disk 3 (Parity P)': '0x5F',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Bitmap-Only mdadm Resync Isn't Enough Without Checksums or Journal">
                  A classic <code>mdadm --bitmap</code> marks entire megabyte regions dirty so post-crash resync
                  overwrites <code>P</code> from current data—which heals parity consistency,{' '}
                  <strong>unless a disk ALSO failed during the crash</strong>! Moreover, without per-block checksums,
                  neither the array nor the filesystem knows whether <code>D0</code> was partially torn or whether{' '}
                  <code>P</code> vs. <code>D0</code> is authoritative.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 4 states of <code>StateTrace</code> above carefully:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Clean Stripe):</strong> All 4 disks match: <code>0x12 ⊕ 0x44 ⊕ 0x09 = 0x5F</code>.
                  The controller starts an RMW update to change <code>D0</code> to <code>0xFE</code>, computing{' '}
                  <code>P_new = 0xB3</code>.
                </li>
                <li>
                  <strong>Step 2 (Power Drops Mid-Stripe):</strong> <code>D0 = 0xFE</code> commits, while{' '}
                  <code>P</code> stays <code>0x5F</code>. Notice the stripe is now torn: <code>0xFE ⊕ 0x44 ⊕ 0x09 = 0xB3 ≠ 0x5F</code>.
                </li>
                <li>
                  <strong>Step 3 (Reboot Looks Healthy):</strong> Why doesn&apos;t the OS notice on boot? Because normal
                  reads never read parity <code>P</code>—reading <code>D0</code> returns <code>0xFE</code>, reading{' '}
                  <code>D1</code> returns <code>0x44</code>, and even <code>fsck</code> sees zero filesystem errors!
                </li>
                <li>
                  <strong>Step 4 (Weeks Later — Delayed Detonation):</strong> Disk 1 dies mechanically. Now the array
                  must read <code>P</code>, and computes <code>0x5F ⊕ 0xFE ⊕ 0x09 = 0xA8</code>, silently corrupting
                  File B on Disk 1 with zero hardware I/O errors reported to the OS.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'closing-the-write-hole',
          title: 'Closing the Write Hole: NVRAM Journals, mdadm PPL & RAID-Z CoW',
          subtitle: 'Compare hardware BBU/NVRAM write-intent logs, Linux mdadm PPL/raid5-cache, and OpenZFS variable-width TXGs.',
          tag: 'Solutions',
          fragments: 1,
          takeaway:
            'Closing the write hole requires either an out-of-place redo/undo log (BBU NVRAM, mdadm raid5-cache, or Partial Parity Log) OR Copy-on-Write (CoW) full-stripe Transaction Groups (RAID-Z) that never overwrite live stripes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <WriteHoleSolutionsSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Linux mdadm Options (PPL vs. raid5-cache)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong><code>mdadm --consistency-policy=ppl</code> (Partial Parity Log):</strong> Before
                        overwriting <span className="mono">D0</span>, writes the XOR of all <em>unmodified</em> chunks
                        (<span className="mono">D1 ⊕ D2</span>) into a tiny 4 KiB-aligned log region on each member
                        disk—closing the hole with zero extra journal drives!
                      </li>
                      <li>
                        <strong><code>raid5-cache</code> (Journal SSD):</strong> Appends full data + parity writes to a
                        dedicated NVMe journal before flushing to HDDs, turning random RMW into sequential disk writes.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">OpenZFS RAID-Z Copy-on-Write (CoW) Stripes</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Dynamic Variable-Width Stripes:</strong> Every logical write (4 KiB or 128 KiB)
                        allocates its own fresh CoW stripe (e.g., 1 data + 1 parity on RAID-Z1, or 4 data + 2 parity on
                        RAID-Z2) in free space.
                      </li>
                      <li>
                        <strong>Atomic TXG (Transaction Group) Commit:</strong> Old Stripe #42 stays untouched until the
                        new Merkle-checksummed B-tree root (<em>uberblock</em>) commits—giving <strong>zero Write Hole</strong>{' '}
                        and <strong>zero RMW</strong>.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the two solution architectures in the diagram above:
              </p>
              <ul>
                <li>
                  <strong>Left card (Fix 1 — Write-Intent Journal / NVRAM / PPL):</strong> Keeps standard fixed-LBA
                  in-place RAID semantics (so you can run ext4 or XFS directly on top). In Step 1, intent/parity deltas
                  are persisted first to a BBU/PLP NVRAM cache, NVMe journal (<code>raid5-cache</code>), or on-disk{' '}
                  <strong>PPL (Partial Parity Log)</strong>. In Step 2, if power drops before both data and parity hit
                  their final platters, boot recovery replays the log (or combines PPL&apos;s untouched-chunk XOR with
                  the surviving data) to restore exact consistency.
                </li>
                <li>
                  <strong>Right card (Fix 2 — RAID-Z Copy-on-Write Full-Stripe TXG):</strong> By fusing the filesystem
                  allocator with the RAID parity engine, ZFS (and bcachefs) never overwrites Stripe #42 in place. New
                  updates batch into RAM and write as self-contained variable-width stripes to free blocks, only flipping
                  the root uberblock pointer once every data and parity block is safely on disk.
                </li>
              </ul>
              <Callout kind="production" title="Watch Out for Volatile Disk Write Caches">
                Even with a software journal or RAID-Z, if drives ignore <code>FLUSH CACHE</code> / FUA (Force Unit
                Access)—or lie about volatile DRAM caches on consumer disks lacking capacitor-backed{' '}
                <strong>PLP (Power-Loss Protection)</strong>—data and parity can still reorder across a power cut.
                Enterprise SAS/NVMe SSDs with PLP or verified cache flush / <code>hdparm -W0</code> are mandatory for
                true write-hole immunity.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-write-hole',
          title: 'Retrieval Check: Diagnosing the Write Hole & RAID-Z',
          subtitle: 'Predict the consequence of mid-stripe power failure and identify what prevents it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A server runs Linux software RAID-5 (mdadm) across 4 SATA HDDs with no write-intent journal, no PPL (Partial Parity Log), and no BBU (Battery-Backed Unit). During a power outage, the system was writing a 4 KiB update to block D0 of stripe #900; D0 reached the platter, but parity P did not. The server reboots cleanly and passes fsck. Three months later, Disk 1 (holding unrelated block D1 of stripe #900) dies completely and is replaced."
              prompt="What happens to block D1 of stripe #900 during rebuild, and why does ZFS RAID-Z avoid this?"
              options={[
                {
                  id: 'a',
                  label: 'D1 is flagged with a hardware CRC error and skipped; RAID-Z avoids this via battery-backed NVRAM on the HBA.',
                  detail: 'Block-layer RAID-5 has no end-to-end checksums to detect stale parity.',
                },
                {
                  id: 'b',
                  label: 'Only D0 is corrupted on rebuild because D0 was the block being written during the outage; RAID-Z avoids this using RAID-10.',
                  detail: 'D0 survived on Disk 0; D1 is the missing block reconstructed from stale P.',
                },
                {
                  id: 'c',
                  label: 'Rebuild XORs stale P with new D0 and D2, silently writing garbage into D1 with zero I/O errors; RAID-Z avoids this via Copy-on-Write (CoW) full-stripe TXGs that never overwrite live stripes in place.',
                  detail: 'Because RAID-Z writes every update to fresh free space and commits the uberblock atomically, old stripes stay parity-consistent on crash.',
                },
                {
                  id: 'd',
                  label: 'The Linux kernel automatically detects the mismatch on boot and refuses to mount the RAID-5 array.',
                  detail: 'Without PPL or a journal log, RAID-5 cannot tell which stripes were mid-flight at crash time.',
                },
              ]}
              correctId="c"
              explanation="This is the classic RAID Write Hole: D0 committed while P remained stale. Months later when Disk 1 fails, D1 is reconstructed as P_stale ⊕ D0_new ⊕ D2, silently corrupting an unrelated file on D1. OpenZFS RAID-Z closes the write hole without needing NVRAM because it allocates fresh CoW variable-width stripes per TXG (Transaction Group) and never overwrites live stripes in place."
            />
          ),
          terms: ['Write Hole', 'Silent Corruption', 'RAID-Z', 'TXG', 'PPL'],
          notes: (
            <p>
              Keep the core distinction sharp: a crash during an in-place write to <code>D0</code> does not corrupt{' '}
              <code>D0</code>—it leaves <code>P</code> stale, which silently destroys unrelated block <code>D1</code> on
              a future rebuild. If you must run block-layer <code>mdadm</code> RAID-5/6 (for instance, beneath LVM/XFS),
              always enable <code>--consistency-policy=ppl</code> or an NVMe <code>raid5-cache</code> journal device.
            </p>
          ),
        },
      ],
    },
  ],
};
