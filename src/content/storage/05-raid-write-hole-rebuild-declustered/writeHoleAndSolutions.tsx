import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function WriteHoleSolutionsSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Battery-Backed Write-Intent Journal (mdadm raid5-cache) versus ZFS RAID-Z Copy-on-Write variable-width full-stripe Transaction Groups"
    >
      {/* Left: NVRAM / mdadm Journal */}
      <rect x="14" y="10" width="388" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="208" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Fix 1: Write-Intent Journal / NVRAM Cache
      </text>
      <text x="208" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Hardware BBU/Supercap RAID or Linux mdadm raid5-cache / PPL
      </text>

      <rect x="30" y="60" width="166" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="113" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        1. Log Intent First
      </text>
      <text x="113" y="96" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Write (D_new, P_new) to
      </text>
      <text x="113" y="110" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        PLP NVRAM / Journal SSD
      </text>

      <rect x="218" y="60" width="168" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="302" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        2. Flush &amp; Crash Replay
      </text>
      <text x="302" y="96" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        On power loss, replay dirty
      </text>
      <text x="302" y="110" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        stripes (or PPL delta) on boot
      </text>

      <text x="208" y="148" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Pro: Keeps standard fixed-LBA in-place block device semantics.
      </text>
      <text x="208" y="166" textAnchor="middle" fontSize="8" fill="var(--warn)">
        Con: Needs extra journal SSD/NVRAM or battery health monitoring!
      </text>

      {/* Right: RAID-Z CoW */}
      <rect x="418" y="10" width="388" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Fix 2: RAID-Z Copy-on-Write Full-Stripe TXG
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        OpenZFS / bcachefs: Never overwrite live data or parity in place!
      </text>

      <rect x="434" y="60" width="170" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="519" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Old Stripe #42 (Intact!)
      </text>
      <text x="519" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [D0 | D1 | D2 | P_old]
      </text>
      <text x="519" y="110" textAnchor="middle" fontSize="7.8" fill="var(--ok)">
        Untouched until root commits
      </text>

      <rect x="622" y="60" width="168" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="706" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        New Variable CoW Stripe
      </text>
      <text x="706" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        [D0_new | P_new] → TXG
      </text>
      <text x="706" y="110" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Zero RMW! Atomic uberblock
      </text>

      <text x="612" y="148" textAnchor="middle" fontSize="8" fill="var(--ok)">
        Pro: Mathematically eliminates BOTH Write Hole AND RMW penalty!
      </text>
      <text x="612" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Con: Requires FS + volume manager fusion (cannot run raw ext4 atop it).
      </text>
    </svg>
  );
}

export const writeHoleAndSolutionsTopic: Topic = {
  id: 'write-hole-and-solutions',
  number: '5.2',
  title: 'The Crash Write Hole & Hardware / CoW Solutions',
  summary:
    'How power loss between data and parity writes creates silent stripe corruption that only detonates on a later disk failure—and how NVRAM journals, mdadm PPL, and RAID-Z CoW transaction groups prevent it.',
  status: 'ready',
  sections: [
    {
      id: 'crash-write-hole-and-fixes',
      number: '5.2.1',
      title: 'Anatomy of the Write Hole & How to Close It',
      depth: 'internals',
      summary:
        'Step-by-step state trace of the silent write hole, why periodic scrubs alone are too late, NVRAM/PPL write-intent logs, and RAID-Z variable-width CoW stripes.',
      terms: ['Write Hole', 'Silent Corruption', 'Write-Intent Bitmap', 'PPL', 'raid5-cache', 'RAID-Z', 'TXG'],
      slides: [
        {
          id: 'write-hole-state-trace',
          title: 'Stage 3/4 — The RAID-5/6 Crash Write Hole: A Delayed Time Bomb',
          subtitle: 'Power drops mid-stripe; the array boots fine—and silently corrupts healthy data weeks later.',
          tag: 'Crash Trap',
          fragments: 1,
          takeaway:
            'The Write Hole does NOT lose the block you were writing—it silently corrupts an UNRELATED healthy block (D1) on the same stripe the next time another disk fails!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Write-Hole Silent Corruption Sequence (Stripe #42: P = D0 ⊕ D1 ⊕ D2)"
                columns={['Disk / Field', 'State', 'Transition']}
                steps={[
                  {
                    label: '1. Clean Stripe',
                    summary: 'Healthy stripe. Application updates D0 from 0x12 → 0xFE. Controller computes P_new = 0x5F ⊕ 0x12 ⊕ 0xFE = 0xB3.',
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
                    summary: 'Disk 0 commits D0=0xFE to platter, but power dies before Disk 3 flushes P_new=0xB3! P stays 0x5F.',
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
                    summary: 'System reboots. Reads to D0, D1, D2 return data directly without checking P. Array runs silently inconsistent!',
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
                    summary: 'Disk 1 fails mechanically. Rebuild runs D1 = P ⊕ D0 ⊕ D2 = 0x5F ⊕ 0xFE ⊕ 0x09 = 0xA8 ≠ 0x44! Unrelated file on D1 silently corrupted!',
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
                  A classic <code>mdadm --bitmap</code> marks entire megabyte regions dirty so post-crash resync overwrites{' '}
                  <code>P</code> from current data—which heals parity consistency, <strong>unless a disk ALSO failed
                  during the crash</strong>! Moreover, without per-block checksums, neither the array nor the filesystem
                  knows whether <code>D0</code> was partially torn or whether <code>P</code> vs. <code>D0</code> is
                  authoritative.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what makes the <strong>RAID-5/6 Write Hole</strong> uniquely insidious: it breaks failure
                isolation. A crash while writing to file A (on <code>D0</code>) leaves file B (sitting untouched on{' '}
                <code>D1</code>) intact until weeks later when Disk 1 fails—at which point the rebuild algorithm
                dutifully XORs stale parity with new <code>D0</code> and permanently destroys file B with zero I/O errors
                reported to the OS!
              </p>
              <p>
                Even worse, notice that <strong>RAID-6</strong> suffers from the exact same write hole if both{' '}
                <code>P</code> and <code>Q</code> are updated in place without atomic logging!
              </p>
            </>
          ),
        },
        {
          id: 'closing-the-write-hole',
          title: 'Stage 4/5 — Closing the Write Hole: Journals, PPL & RAID-Z CoW',
          subtitle: 'Comparing hardware NVRAM, Linux mdadm PPL/raid5-cache, and ZFS RAID-Z.',
          tag: 'Solutions',
          fragments: 1,
          takeaway:
            'Closing the write hole requires either an out-of-place redo/undo log (NVRAM BBU, mdadm raid5-cache, or Partial Parity Log) OR Copy-on-Write full-stripe allocation (RAID-Z) that never overwrites live stripes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WriteHoleSolutionsSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Linux mdadm Options (PPL vs. raid5-cache)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>mdadm --consistency-policy=ppl</code> (Partial Parity Log):</strong> Writes parity of unmodified chunks in the stripe to a small 4 KiB-aligned log region on each member disk before RMW—no extra journal drive needed!</li>
                      <li><strong><code>raid5-cache</code> (Journal SSD):</strong> Appends full data+parity writes to an NVMe journal before flushing to HDDs, turning random RMW into sequential disk writes.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">OpenZFS RAID-Z Variable-Width Stripes</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Dynamic Stripe Width:</strong> A 4 KiB or 128 KiB logical write becomes its own self-contained CoW stripe (e.g., 1 data + 1 parity sector on RAID-Z1, or 4 data + 2 parity on RAID-Z2).</li>
                      <li><strong>Atomic TXG Commit:</strong> Because old stripes stay untouched until the new Merkle-checksummed B-tree root (uberblock) commits, there is <strong>zero write hole</strong> and <strong>zero RMW</strong>.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the deeper architectural lesson: a dumb block-layer RAID device lacks visibility into which blocks
                the filesystem above considers live or dead, forcing it into in-place overwrites (and thus RMW + the
                write hole). <strong>ZFS RAID-Z</strong> and <strong>bcachefs</strong> solve both problems simultaneously
                by fusing the allocator, checksum tree, and parity engine into a single Copy-on-Write transaction group
                (TXG).
              </p>
              <Callout kind="production" title="Watch Out for Volatile Disk Write Caches">
                Even with a software journal or RAID-Z, if drives ignore <code>FLUSH CACHE</code> / FUA (or lie about
                volatile DRAM caches on consumer disks without Power-Loss Protection), data and parity can still reorder
                across a power cut. Enterprise SAS/NVMe SSDs with capacitor-backed PLP or verified{' '}
                <code>hdparm -W0</code> / FUA honors are mandatory for write-hole immunity.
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
              scenario="A server runs Linux software RAID-5 across 4 SATA HDDs with no write-intent journal, no PPL, and no battery-backed cache. During a power outage, the system was writing a 4 KiB update to block D0 of stripe #900; D0 reached the platter, but parity P did not. The server reboots cleanly and passes fsck. Three months later, Disk 1 (holding unrelated block D1 of stripe #900) dies completely and is replaced."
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
                  label: 'Rebuild XORs stale P with new D0 and D2, silently writing garbage into D1 with zero I/O errors; RAID-Z avoids this via Copy-on-Write full-stripe TXGs that never overwrite live stripes in place.',
                  detail: 'Because RAID-Z writes every update to fresh free space and commits the uberblock atomically, old stripes stay parity-consistent on crash.',
                },
                {
                  id: 'd',
                  label: 'The Linux kernel automatically detects the mismatch on boot and refuses to mount the RAID-5 array.',
                  detail: 'Without PPL or a journal log, RAID-5 cannot tell which stripes were mid-flight at crash time.',
                },
              ]}
              correctId="c"
              explanation="This is the classic RAID Write Hole: D0 committed while P remained stale. Months later when Disk 1 fails, D1 is reconstructed as P_stale ⊕ D0_new ⊕ D2, silently corrupting an unrelated file on D1. OpenZFS RAID-Z closes the write hole without needing NVRAM because it allocates fresh CoW variable-width stripes per TXG and never overwrites live stripes in place."
            />
          ),
          terms: ['Write Hole', 'Silent Corruption', 'RAID-Z', 'TXG', 'PPL'],
          notes: (
            <p>
              If you must run block-layer <code>mdadm</code> RAID-5/6 (e.g., beneath LVM/XFS), always enable{' '}
              <code>--consistency-policy=ppl</code> or an NVMe <code>raid5-cache</code> journal device.
            </p>
          ),
        },
      ],
    },
  ],
};
