import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function CmrVsSmrPhysicsSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CMR non-overlapping tracks vs SMR shingled overlapping tracks driven by wide write pole and narrow TMR reader"
    >
      {/* Left: CMR */}
      <rect x="14" y="14" width="372" height="192" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="200" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        CMR (Conventional Magnetic Recording)
      </text>
      <text x="200" y="49" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Guard bands separate every track → random in-place overwrites safe
      </text>

      {[0, 1, 2, 3].map((i) => {
        const y = 66 + i * 32;
        return (
          <g key={i}>
            <rect x="34" y={y} width="260" height="20" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
            <text x="44" y={y + 13} fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
              Track {i} (Independent)
            </text>
          </g>
        );
      })}
      {/* Write Head CMR */}
      <rect x="308" y="98" width="58" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="337" y="111" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent)">
        Write Pole
      </text>
      <text x="337" y="138" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Overwrites T1
      </text>
      <text x="337" y="150" textAnchor="middle" fontSize="7.3" fill="var(--ok)">
        safely!
      </text>

      {/* Right: SMR */}
      <rect x="414" y="14" width="372" height="192" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="600" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        SMR (Shingled Magnetic Recording, +15–25% Density)
      </text>
      <text x="600" y="49" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Wide writer overlaps adjacent tracks; narrow TMR reader reads leftover strip
      </text>

      {[0, 1, 2, 3, 4].map((i) => {
        const y = 66 + i * 21;
        return (
          <g key={i}>
            <rect
              x="434"
              y={y}
              width="255"
              height="26"
              rx="3"
              fill={i === 2 ? 'var(--danger-soft)' : 'var(--warn-soft)'}
              fillOpacity="0.88"
              stroke={i === 2 ? 'var(--danger)' : 'var(--warn)'}
              strokeWidth="1.2"
            />
            <text x="444" y={y + 13} fontSize="7.8" fontFamily="var(--font-mono)" fill={i === 2 ? 'var(--danger)' : 'var(--warn)'}>
              Track {i} {i === 2 ? '(Overwrite CLOBBERS T3!)' : '(Shingled Strip)'}
            </text>
          </g>
        );
      })}
      {/* Wide Write Pole SMR */}
      <rect x="702" y="106" width="68" height="30" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="736" y="119" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--danger)">
        Wide Writer
      </text>
      <text x="736" y="130" textAnchor="middle" fontSize="6.8" fill="var(--danger)">
        (2× Reader)
      </text>
      {/* Narrow Reader */}
      <rect x="702" y="150" width="68" height="16" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="736" y="161" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--accent)">
        Narrow Reader
      </text>
      <text x="600" y="195" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Guard Band separates 256 MiB Zones (not individual tracks!)
      </text>
    </svg>
  );
}

const ZBC_CODE = `// Host-Managed SMR (ZBC / ZAC) Zone Contract in Linux (<linux/blkzoned.h>)
struct blk_zone zone;
// 1. Query zone geometry via BLKREPORTZONE ioctl (typical zone_size = 256 MiB)
//    zone.type == BLK_ZONE_TYPE_SEQWRITE_REQ, zone.wp == current Write Pointer
uint64_t next_lba = zone.wp;

// 2. Append sequentially AT exact Write Pointer (random overwrite LBA < wp FAILS!)
pwrite(fd, buf_4m, 4 * 1024 * 1024, next_lba * 512ULL);

// 3. Reclaiming a stale zone: CANNOT overwrite old sectors in place!
//    Host copies live objects elsewhere, then issues BLKRESETZONE:
struct blk_zone_range range = { .sector = zone.start, .nr_sectors = zone.len };
ioctl(fd, BLKRESETZONE, &range); // Instant O(1) metadata reset: wp = zone.start!`;

export const cmrSmrZbcTopic: Topic = {
  id: 'cmr-vs-smr-zbc',
  number: '2.2',
  title: 'CMR vs. SMR Physics, DM-SMR Stalls & Host-Managed ZBC/ZAC',
  summary:
    'Understand the writer-vs.-reader asymmetry driving Shingled Magnetic Recording, why DM-SMR collapses under random writes, and how HM-SMR (ZBC/ZAC) turns zones into clean append-only contracts.',
  status: 'ready',
  sections: [
    {
      id: 'cmr-vs-smr-physics',
      number: '2.2.1',
      title: 'Writer vs. Reader Asymmetry & The 256 MiB Shingle Cascade',
      depth: 'mechanism',
      summary:
        'See why wide inductive write poles force tracks to overlap like roof shingles in 256 MiB zones, turning a single 4 KiB overwrite into a multi-second Read-Modify-Write.',
      terms: ['CMR', 'SMR', 'Shingled Track', 'Zone', 'Read-Modify-Write'],
      slides: [
        {
          id: 'smr-shingle-physics',
          title: 'CMR vs. SMR: Overlapping Track Physics',
          subtitle: 'You need a wide magnetic write pole to flip grains reliably, but a narrow TMR reader can read the exposed sliver.',
          tag: 'Media Physics',
          fragments: 1,
          takeaway:
            'SMR gains ~15–25% areal density by overlapping adjacent tracks like roof shingles inside 256 MiB zones—making sequential writes fast while forbidding arbitrary in-place track overwrites.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CmrVsSmrPhysicsSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Writers Are Wider Than Readers</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      To avoid thermally unstable superparamagnetic bits, perpendicular media grains require high
                      magnetic coercivity. Flipping them demands a thick write pole carrying strong magnetic flux—yet
                      the TMR read sensor only needs a thin strip (~60% of the written track) to recover the signal!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The 256 MiB Zone Guard Band</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Instead of putting a wasted guard band between <em>every</em> track (CMR), SMR packs ~1,000+
                      overlapping tracks into a <strong>256 MiB zone</strong> separated by one guard band. Writing
                      track <em>i</em> clobbers track <em>i + 1</em>—unless you write strictly sequentially from track 0
                      to track <em>N</em>!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how SMR mirrors flash NAND’s erase-block constraint in a totally different physical medium: just as
              NAND cannot flip a 0 bit back to 1 inside a page without erasing a multi-MiB block, an SMR disk cannot
              overwrite track <em>i</em> without clobbering downstream shingled tracks inside the same 256 MiB zone!
            </p>
          ),
        },
        {
          id: 'smr-rmw-statetrace',
          title: 'Trace: Why a 4 KiB In-Place Overwrite Stalls for Seconds on SMR',
          subtitle: 'Updating one 4 KiB sector mid-zone forces reading and rewriting up to 256 MiB of healthy neighbor tracks.',
          tag: 'Mechanism Trace',
          visual: (
            <StateTrace
              title="In-Place 4 KiB Overwrite on Track 120: CMR vs. SMR Zone RMW"
              columns={['Operation Phase', 'CMR Drive', 'SMR Zone (256 MiB)']}
              steps={[
                {
                  label: '1. Host Issues 4 KiB Write (LBA in Track 120)',
                  status: 'normal',
                  summary: 'Host sends a single 4 KiB random write targeting the middle of a zone.',
                  state: {
                    'Head Seek': 'Seeks directly to Track 120 (~8 ms)',
                    'Track Isolation': 'Guard bands isolate Track 120 from Track 121',
                    'Action Required': 'CMR writes 4 KiB now; SMR must preserve Tracks 121..1023!',
                  },
                },
                {
                  label: '2. Read Downstream Tracks (SMR Only)',
                  status: 'fault',
                  summary: 'To avoid destroying Tracks 121..1023, SMR firmware buffers the rest of the 256 MiB zone into DRAM/scratch.',
                  state: {
                    'Head Seek': 'Reads up to ~256 MiB sequentially (~1,050 ms!)',
                    'Track Isolation': 'CMR already completed in ~9 ms total!',
                    'Action Required': 'SMR merges the single 4 KiB edit into the DRAM buffer',
                  },
                },
                {
                  label: '3. Rewrite Entire Zone Sequentially',
                  status: 'fault',
                  summary: 'SMR writes Track 120 through Track 1023 sequentially from top to bottom so shingles align cleanly.',
                  state: {
                    'Head Seek': 'Writes ~256 MiB sequentially (~1,050 ms!)',
                    'Track Isolation': 'All shingled neighbors restored safely',
                    'Total Latency': 'CMR: ~9 ms vs. SMR RMW: ~2,100 ms (230× slower!)',
                  },
                },
              ]}
            />
          ),
          terms: ['RMW', '256 MiB Zone', 'SMR Write Stall'],
          notes: (
            <p>
              A single 2.1-second RMW cascade consumes ~250× the latency of CMR and triggers 100% actuator saturation,
              starving every concurrent reader on the spindle.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dm-smr-vs-hm-smr',
      number: '2.2.2',
      title: 'Drive-Managed (DM-SMR) Cliffs vs. Host-Managed (ZBC/ZAC)',
      depth: 'internals',
      summary:
        'Contrast Drive-Managed SMR’s hidden L2P indirection traps against Host-Managed SMR’s explicit Write Pointer contract via SCSI ZBC and SATA ZAC.',
      terms: ['DM-SMR', 'HM-SMR', 'ZBC', 'ZAC', 'Write Pointer', 'REPORT ZONES', 'ZONE APPEND'],
      slides: [
        {
          id: 'dm-smr-vs-hm-smr-compare',
          title: 'DM-SMR vs. HA-SMR vs. HM-SMR (ZBC / ZAC)',
          subtitle: 'Hiding shingled physics inside drive firmware creates catastrophic tail-latency cliffs; exposing zones to the host eliminates RMW.',
          tag: 'Architecture Trade-Off',
          fragments: 2,
          takeaway:
            'DM-SMR hides a small CMR persistent cache + L2P table behind a standard block interface—producing sudden 100× RMW cliffs when full; HM-SMR (ZBC/ZAC) exposes explicit Write Pointers so host software appends cleanly with zero RMW.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Drive-Managed SMR (DM-SMR) — The Trap
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Disguise:</strong> Presents a normal random-write block device so legacy OSes boot without
                      changes.
                    </li>
                    <li>
                      <strong>Hidden Mechanics:</strong> Reserves ~1–2% outer tracks as a{' '}
                      <strong>CMR Persistent Media Cache</strong> + internal L2P indirection map in DRAM/flash.
                    </li>
                    <li>
                      <strong>The Collapse:</strong> Random writes fly into the CMR cache until sustained writes (e.g.,{' '}
                      <strong>ZFS resilver / RAID rebuild</strong>) fill it → background RMW garbage collection blocks
                      foreground writes for <strong>1–30+ seconds</strong>, triggering Linux/ZFS drive-dropout timeouts!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Host-Managed SMR (HM-SMR via ZBC / ZAC)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Explicit Zones:</strong> Exposes ~1% conventional zones (for superblocks/journals) +
                      hundreds of <strong>Sequential Write Required (SWR)</strong> 256 MiB zones.
                    </li>
                    <li>
                      <strong>Write Pointer (WP) Invariant:</strong> Every write to an SWR zone <em>must</em> begin at{' '}
                      <code>LBA == zone.wp</code>; random overwrites fail immediately with{' '}
                      <code>ILLEGAL REQUEST</code>.
                    </li>
                    <li>
                      <strong>Zero Firmware GC:</strong> Host log-structured engines (Btrfs Zoned, F2FS, RocksDB ZenFS,
                      Ceph) pack objects sequentially and reclaim empty zones via instant{' '}
                      <code>RESET WRITE POINTER</code>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="The 2020 WD Red DM-SMR Incident">
                When drive vendors quietly shipped <strong>DM-SMR</strong> inside consumer NAS drives labeled identically
                to CMR models, ZFS <code>zpool resilver</code> rebuilds hammered drives with non-sequential metadata/data
                writes, exhausting the hidden CMR media cache and causing drives to stall past the 8-second SCSI/SATA
                command timeout—getting kicked out of RAID pools mid-rebuild! Always verify CMR vs. DM-SMR vs. HM-SMR
                via <code>smartctl -i</code> / <code>blkzone report</code> before purchasing fleet disks.
              </Callout>
              <p>
                Note the intermediate tier <strong>Host-Aware SMR (HA-SMR)</strong>: it supports ZBC/ZAC zone commands
                when the host is zone-aware, while falling back to internal RMW indirection if given random writes.
                Hyperscalers overwhelmingly deploy <strong>HM-SMR</strong> because deterministic zero-GC tail latency
                matters far more than legacy backward compatibility.
              </p>
            </>
          ),
        },
        {
          id: 'zbc-zac-walkthrough',
          title: 'ZBC / ZAC Zone State Machine & Linux blkzone Contract',
          subtitle: 'How host engines query Write Pointers, append sequentially, and reclaim zones in O(1).',
          tag: 'Kernel ABI',
          visual: (
            <CodeWalkthrough
              title="Linux Zoned Block Device Interface (<linux/blkzoned.h>)"
              filename="hm_smr_append.c"
              language="c"
              code={ZBC_CODE}
              steps={[
                {
                  title: '1. Discover Zone Geometry (BLKREPORTZONE)',
                  lines: [2, 3, 4, 5],
                  tag: 'REPORT ZONES',
                  explanation:
                    'Queries the drive’s ZBC/ZAC zone descriptors: zone start LBA, length (typically 256 MiB), type (Conventional vs. SEQWRITE_REQ), condition (EMPTY/IMPLICIT_OPEN/FULL), and exact Write Pointer (zone.wp).',
                },
                {
                  title: '2. Sequential Write-Pointer Append',
                  lines: [7, 8],
                  tag: 'WP Invariant',
                  explanation:
                    'Writes MUST start at zone.wp (at QD=1 per zone, or using Zone Append if supported to allow concurrent QD>1 writes without host-side LBA locking). Writing behind wp raises -EIO.',
                },
                {
                  title: '3. O(1) Zone Reset (BLKRESETZONE)',
                  lines: [10, 11, 12, 13],
                  tag: 'Zero-Copy Reclaim',
                  explanation:
                    'Once the host garbage-collects live data out of a zone, it issues RESET WRITE POINTER—snapping zone.wp back to zone.start in microseconds with zero disk writes!',
                },
              ]}
            />
          ),
          terms: ['BLKREPORTZONE', 'BLKRESETZONE', 'SEQWRITE_REQ', 'Write Pointer'],
          notes: (
            <p>
              Because each HM-SMR sequential zone enforces strict in-order arrival at <code>zone.wp</code>, standard
              multi-queue OS I/O schedulers can accidentally reorder two concurrent writes to the same zone and trigger an
              unaligned-write error! Linux’s <code>mq-deadline</code> scheduler integrates <strong>zone write locking</strong>{' '}
              to serialize concurrent writes per zone (whereas modern NVMe ZNS <code>ZONE APPEND</code> solves this in
              hardware by letting the device assign the exact offset and return it in the completion!).
            </p>
          ),
        },
        {
          id: 'check-dm-vs-hm-smr',
          title: 'Retrieval Check: DM-SMR Timeout Collapse vs. HM-SMR',
          subtitle: 'Diagnose why an array stalls hours into a rebuild and pick the right zoned strategy.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineering team builds a 12-drive ZFS RAIDZ2 backup server with 8 TB SATA drives. Initial 10 GB benchmarks look great (~190 MB/s). During a drive replacement resilvering 6 TB of small objects, write throughput suddenly collapses to <2 MB/s and Linux logs SATA NCQ command timeouts (30s+), dropping a second drive from the pool."
              prompt="What is the most likely root cause, and why didn’t the 10 GB benchmark catch it?"
              options={[
                {
                  id: 'a',
                  label: 'ZBR inner-zone speed dropped below the SATA 6 Gbps link floor after 10 GB',
                  detail: 'Inner zones run at <2 MB/s',
                },
                {
                  id: 'b',
                  label: 'ZFS CRC32C checksums overloaded the CPU above 10 GB',
                  detail: 'CPU checksums take 30s per 4 KiB block',
                },
                {
                  id: 'c',
                  label: 'The drives are Drive-Managed SMR (DM-SMR): the 10 GB benchmark fit inside the hidden CMR persistent media cache, while the 6 TB resilver filled it and hit 256 MiB zone RMW stalls',
                  detail: 'DM-SMR hides shingled RMW latency until its ~15–25 GiB CMR staging area saturates',
                },
                {
                  id: 'd',
                  label: 'Host-Managed SMR (HM-SMR) silently throttled NCQ without reporting errors to Linux',
                  detail: 'HM-SMR hides zone errors and stalls for 30s',
                },
              ]}
              correctId="c"
              explanation="Short benchmarks (<20 GB) fit comfortably inside a DM-SMR drive's persistent CMR media cache, hiding the shingled physics completely. Sustained non-sequential resilver writes exhaust that cache and force continuous 256 MiB zone RMW cleaning cycles inside firmware, creating multi-second stalls that trip SATA command timeouts. (By contrast, HM-SMR refuses unaligned writes immediately rather than hiding a silent RMW cliff.)"
            />
          ),
          terms: ['DM-SMR', 'Persistent Media Cache', 'Resilver Timeout', 'ZBC'],
          notes: (
            <p>
              Lesson: Never trust a 10 GB write benchmark on an HDD—always run sustained multi-hour steady-state tests
              exceeding 5–10% of drive capacity to expose hidden DM-SMR caches!
            </p>
          ),
        },
      ],
    },
  ],
};
