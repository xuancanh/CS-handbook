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
          id: 'smr-head-asymmetry-primer',
          title: 'First Principles: Why Magnetic Writers Are Wider Than Readers',
          subtitle: 'Shingled Magnetic Recording squeezes ~20–25% more terabytes onto the same platter—at the cost of random in-place overwrites.',
          tag: 'Physical Primer',
          fragments: 2,
          takeaway:
            'Writing magnetic bits requires a wide, high-flux inductive pole, while reading only needs a narrow TMR sliver—so overlapping tracks like roof shingles boosts capacity ~20–25% but destroys in-place overwrites.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Write-Head vs. Read-Head Width Asymmetry</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Why the Write Head Is Wide:</strong> Modern perpendicular magnetic grains must resist
                      room-temperature thermal flipping (high magnetic coercivity). Reversing them reliably requires a
                      thick inductive write pole generating strong magnetic flux.
                    </li>
                    <li>
                      <strong>Why the Read Head Is Narrow:</strong> The <strong>TMR (Tunnel Magnetoresistive)</strong>{' '}
                      read sensor only measures tiny resistance changes—so it can accurately read a narrow strip (~50–60%
                      as wide as the written track)!
                    </li>
                    <li>
                      <strong>CMR (Conventional Magnetic Recording):</strong> Spaces every track cleanly apart with
                      empty guard bands sized for the <em>wide writer</em>, wasting ~20% of platter surface area.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Roof-Shingle Packing &amp; The Overwrite Hazard</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>SMR (Shingled Magnetic Recording):</strong> Packs tracks closer together so Track{' '}
                      <code>i + 1</code> partially overlaps the bottom edge of Track <code>i</code>—just like roof
                      shingles! Each track leaves an exposed narrow sliver that the TMR reader reads cleanly.
                    </li>
                    <li>
                      <strong>Capacity Gain:</strong> Eliminating per-track guard bands yields{' '}
                      <strong>~15–25% higher areal density</strong> (e.g., 26–28 TB vs. 22 TB on identical platters).
                    </li>
                    <li>
                      <strong>Why 4 KiB In-Place Overwrites Break:</strong> If you rewrite a single 4 KiB sector on Track{' '}
                      <code>i</code>, the wide write pole physically overlaps and <strong>erases Track i + 1</strong>!
                      Sequential top-to-bottom writing works cleanly; mid-zone random overwrites require copying
                      healthy neighbors first.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of laying roof shingles from the bottom edge upward—or painting overlapping stripes with a wide
                paint roller where you only need a narrow visible stripe at the top of each row:
              </p>
              <ul>
                <li>
                  If you lay <strong>Track 0</strong>, then partially overlap it with <strong>Track 1</strong>, then
                  partially overlap that with <strong>Track 2</strong>, every completed track retains a crisp, readable
                  un-overlapped strip for the narrow <strong>TMR</strong> reader. Writing strictly in order (
                  <code>Track 0 → 1 → 2 → 3…</code>) runs at full platter speed!
                </li>
                <li>
                  The trouble starts the moment an OS or database tries to update one existing 4 KiB sector on{' '}
                  <code>Track 1</code> after <code>Track 2</code> is already written: because the physical write pole is
                  roughly <strong>2× wider</strong> than the exposed strip, turning on the write pole over{' '}
                  <code>Track 1</code> clobbers valid user data on <code>Track 2</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'smr-shingle-physics',
          title: 'Diagram & Worked Math: The 256 MiB Zone RMW Cascade',
          subtitle: 'Walk the CMR vs. SMR geometry and calculate why a 4 KiB overwrite triggers a 2.1-second 256 MiB Read-Modify-Write.',
          tag: 'Media Physics & Math',
          fragments: 1,
          takeaway:
            'SMR groups ~1,000+ shingled tracks into 256 MiB zones separated by guard bands—so one 4 KiB mid-zone overwrite forces reading and rewriting up to 256 MiB (~2.15 s latency and 65,536× write amplification).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CmrVsSmrPhysicsSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">How Guard Bands Move From Track to Zone</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Instead of putting a guard band between <em>every</em> track (left CMR panel), SMR packs ~1,000+
                      overlapping tracks into one <strong>256 MiB zone</strong> separated by a single wide guard band.
                      The guard band stops the shingle cascade at the zone boundary—so updating Track <em>i</em> threatens
                      Tracks <em>i + 1…N</em> inside that 256 MiB zone, never adjacent zones!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Worked Math: 256 MiB Zone RMW (Read-Modify-Write)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Step 1 (Read downstream tracks):</strong> Worst-case 256 MiB at ~240 MB/s →{' '}
                        <span className="mono">268.4 MB / 240 MB/s ≈ 1,118 ms</span> into DRAM/scratch buffer.
                      </li>
                      <li>
                        <strong>Step 2 (Merge &amp; Rewrite full zone):</strong> Patch 4 KiB in RAM, then rewrite all
                        256 MiB sequentially top-to-bottom → another <span className="mono">~1,118 ms</span> (+ ~10 ms
                        seek).
                      </li>
                      <li>
                        <strong>Result:</strong> <span className="mono">~2.25 s</span> for a single 4 KiB update (
                        <strong>~250× slower</strong> than CMR&apos;s ~9 ms) and{' '}
                        <span className="mono">256 MiB / 4 KiB = 65,536×</span> write amplification!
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
                Walk across the diagram above from left to right to contrast the two geometries:
              </p>
              <ol>
                <li>
                  <strong>Left panel (CMR):</strong> Tracks 0, 1, 2, 3 sit cleanly separated with visible white space
                  (guard bands) between every pair. The blue <code>Write Pole</code> fits inside Track 1 without
                  touching Track 2, so in-place 4 KiB updates complete in ~9 ms.
                </li>
                <li>
                  <strong>Right panel (SMR):</strong> Tracks 0 through 4 overlap vertically like roof tiles. Look at the
                  far-right heads: the red <code>Wide Writer (2× Reader)</code> is twice as tall as the blue{' '}
                  <code>Narrow Reader</code>. When the wide writer overwrites red <code>Track 2</code>, its lower half
                  immediately clobbers <code>Track 3</code>!
                </li>
                <li>
                  <strong>Bottom red line &amp; worked math:</strong> To contain this damage, SMR puts one guard band
                  every <strong>256 MiB zone</strong>. Look at the right-hand calculation: updating even 4 KiB near the
                  start of a 256 MiB zone requires reading ~256 MiB (~1.12 s), patching 4 KiB in memory, and rewriting
                  ~256 MiB sequentially (~1.12 s)—over <strong>2.2 seconds</strong> and <strong>65,536×</strong>{' '}
                  internal data movement!
                </li>
              </ol>
              <p>
                Notice the deep structural parallel to NAND flash SSDs from Chapter 1: just as NAND cannot flip bits in
                place without erasing a multi-MiB erase block, SMR cannot overwrite tracks in place without rewriting a
                256 MiB zone.
              </p>
            </>
          ),
        },
        {
          id: 'smr-rmw-statetrace',
          title: 'Trace: Why a 4 KiB In-Place Overwrite Stalls for Seconds on SMR',
          subtitle: 'Step through the three phases of an in-place 4 KiB overwrite on Track 120: CMR vs. SMR Zone RMW.',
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
            <>
              <p>
                Step through all three states in the trace above using the Next/Prev buttons:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Seek to Track 120):</strong> Both CMR and SMR take ~8 ms to move the actuator to Track
                  120. At this instant, CMR simply writes the 4 KiB sector and finishes in ~9 ms total.
                </li>
                <li>
                  <strong>Step 2 (Read Downstream Tracks — SMR Fault):</strong> Because Tracks <code>121..1023</code>{' '}
                  lie shingled below Track 120 inside the same 256 MiB zone, SMR cannot touch Track 120 until it reads
                  and saves all downstream tracks (~1.05 s of continuous platter reading).
                </li>
                <li>
                  <strong>Step 3 (Rewrite Zone Sequentially):</strong> After merging the 4 KiB modification in DRAM, SMR
                  rewrites Track 120 through Track 1023 sequentially (~1.05 s) so every shingle overlaps cleanly. Total
                  time hits <strong>~2,100 ms (~230× slower than CMR)</strong>, and because the single actuator is 100%
                  occupied for two full seconds, every concurrent reader on that spindle stalls behind it!
                </li>
              </ol>
            </>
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
        'Contrast Drive-Managed SMR (DM-SMR) hidden L2P indirection traps against Host-Aware (HA-SMR) and Host-Managed SMR (HM-SMR) explicit Write Pointer contracts via ZBC, ZAC, and Linux blkzone.',
      terms: ['DM-SMR', 'HA-SMR', 'HM-SMR', 'ZBC', 'ZAC', 'blkzone', 'Write Pointer', 'REPORT ZONES', 'ZONE APPEND'],
      slides: [
        {
          id: 'dm-smr-vs-hm-smr-compare',
          title: 'DM-SMR vs. HA-SMR vs. HM-SMR (ZBC / ZAC)',
          subtitle: 'Hiding shingled physics inside drive firmware creates catastrophic tail-latency cliffs; exposing zones to the host eliminates RMW.',
          tag: 'Architecture Trade-Off',
          fragments: 2,
          takeaway:
            'DM-SMR hides a small CMR persistent cache + L2P map behind a normal block interface—causing 100× RMW cliffs when full; HM-SMR (ZBC/ZAC) exposes explicit Write Pointers so host software appends cleanly with zero RMW.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    DM-SMR (Drive-Managed SMR) — The Hidden Trap
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Disguise:</strong> Presents a legacy random-write block interface so unmodified OSes boot
                      and run—hiding shingled zones completely inside drive firmware.
                    </li>
                    <li>
                      <strong>Hidden Mechanics:</strong> Reserves ~1–2% outer tracks (~15–25 GiB) as a{' '}
                      <strong>CMR Persistent Media Cache</strong> plus an internal{' '}
                      <strong>L2P (Logical-to-Physical)</strong> indirection map in DRAM/flash.
                    </li>
                    <li>
                      <strong>The Collapse:</strong> Small random writes fly into the CMR cache until sustained writes
                      (like a <strong>ZFS resilver / RAID rebuild</strong>) fill it → background 256 MiB zone RMW
                      cleaning blocks foreground writes for <strong>1–30+ seconds</strong>, triggering Linux/ZFS
                      drive-dropout timeouts!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    HM-SMR (Host-Managed) &amp; HA-SMR via ZBC / ZAC
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Standards:</strong> <strong>ZBC (Zoned Block Commands)</strong> for SCSI/SAS and{' '}
                      <strong>ZAC (Zoned Device ATA Command Set)</strong> for SATA expose ~1% conventional zones
                      (superblocks/journals) + hundreds of 256 MiB <strong>SWR (Sequential Write Required)</strong>{' '}
                      zones.
                    </li>
                    <li>
                      <strong>WP (Write Pointer) Invariant:</strong> Every write to an SWR zone <em>must</em> start at{' '}
                      <span className="mono">LBA == zone.wp</span>; random overwrites fail immediately with{' '}
                      <span className="mono">ILLEGAL REQUEST</span>. (<strong>HA-SMR</strong>, Host-Aware SMR, supports
                      ZBC/ZAC optionally while falling back to DM-SMR indirection on random writes.)
                    </li>
                    <li>
                      <strong>Zero Firmware GC:</strong> Host log-structured engines (Btrfs Zoned, F2FS, RocksDB ZenFS,
                      Ceph) append cleanly and reclaim empty zones via <span className="mono">blkzone reset</span>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three SMR management models cleanly by asking one question: <em>Who owns the shingle layout—the
                drive firmware or the host OS/filesystem?</em>
              </p>
              <ol>
                <li>
                  <strong>DM-SMR (Drive-Managed SMR — left card):</strong> The drive pretends to be a standard CMR disk.
                  It absorbs incoming random writes into a small outer-track <strong>CMR Persistent Media Cache</strong>{' '}
                  (~20 GiB) and tracks remapped sectors in an internal <strong>L2P (Logical-to-Physical)</strong> table.
                  During idle minutes, firmware copies cached blocks into shingled zones. Under heavy sustained writes,
                  that cache fills up and firmware stalls every foreground I/O behind synchronous 256 MiB RMW cycles.
                </li>
                <li>
                  <strong>HA-SMR (Host-Aware SMR):</strong> A hybrid bridge model—it exposes <strong>ZBC/ZAC</strong>{' '}
                  zone commands to zone-aware hosts, but still allows legacy random writes by falling back to internal
                  indirection (which still risks RMW stalls if abused).
                </li>
                <li>
                  <strong>HM-SMR (Host-Managed SMR — right card):</strong> Refuses to lie! Random writes to{' '}
                  <strong>SWR (Sequential Write Required)</strong> zones immediately return an error unless aligned to the
                  zone&apos;s <strong>WP (Write Pointer)</strong>. Hyperscalers overwhelmingly choose HM-SMR because
                  deterministic zero-GC latency beats legacy backward compatibility.
                </li>
              </ol>
              <Callout kind="pitfall" title="The 2020 WD Red DM-SMR Incident">
                When drive vendors quietly shipped <strong>DM-SMR</strong> inside consumer NAS drives labeled identically
                to CMR models, ZFS <code>zpool resilver</code> rebuilds hammered drives with non-sequential metadata/data
                writes, exhausting the hidden CMR media cache and stalling past the 8-second SCSI/SATA command
                timeout—kicking healthy disks out of RAID pools mid-rebuild! Always inspect drives with{' '}
                <code>blkzone report</code> and <code>smartctl -i</code> before deploying into RAID/ZFS.
              </Callout>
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
              title="Linux Zoned Block Device Interface (<linux/blkzoned.h> & blkzone CLI)"
              filename="hm_smr_append.c"
              language="c"
              code={ZBC_CODE}
              steps={[
                {
                  title: '1. Discover Zone Geometry (BLKREPORTZONE)',
                  lines: [2, 3, 4, 5],
                  tag: 'REPORT ZONES',
                  explanation:
                    'Queries the drive’s ZBC/ZAC zone descriptors (matching the Linux blkzone report CLI): zone start LBA, length (typically 256 MiB), type (Conventional vs. BLK_ZONE_TYPE_SEQWRITE_REQ), condition (EMPTY / IMPLICIT_OPEN / FULL), and exact Write Pointer (WP, stored in zone.wp).',
                },
                {
                  title: '2. Sequential Write-Pointer Append',
                  lines: [7, 8],
                  tag: 'WP Invariant',
                  explanation:
                    'Writes MUST start at zone.wp (at QD=1 per zone, or using Zone Append if supported so hardware assigns offsets for concurrent QD>1 writes). Any write behind zone.wp raises -EIO immediately instead of triggering a 2-second RMW.',
                },
                {
                  title: '3. O(1) Zone Reset (BLKRESETZONE)',
                  lines: [10, 11, 12, 13],
                  tag: 'Zero-Copy Reclaim',
                  explanation:
                    'Once host garbage collection copies live objects out of an old zone, ioctl(BLKRESETZONE) (or blkzone reset) executes ZBC/ZAC RESET WRITE POINTER—snapping zone.wp back to zone.start in microseconds with zero disk writes!',
                },
              ]}
            />
          ),
          terms: ['BLKREPORTZONE', 'BLKRESETZONE', 'blkzone', 'SEQWRITE_REQ', 'Write Pointer'],
          notes: (
            <>
              <p>
                Walk through the three kernel ABI operations in <code>hm_smr_append.c</code>:
              </p>
              <ol>
                <li>
                  <strong>Lines 2–5 (<code>BLKREPORTZONE</code>):</strong> Before writing a single byte, host storage
                  software (or an admin running <code>blkzone report /dev/sdX</code>) fetches the zone array. Every{' '}
                  <code>SEQWRITE_REQ</code> zone tracks a single hardware cursor called the{' '}
                  <strong>WP (Write Pointer)</strong>, exposed as <code>zone.wp</code>.
                </li>
                <li>
                  <strong>Lines 7–8 (<code>pwrite</code> at <code>zone.wp</code>):</strong> Every append advances{' '}
                  <code>zone.wp</code> forward automatically. Notice a subtle multi-queue hazard: if two Linux threads
                  submit writes to the <em>same</em> zone concurrently, out-of-order block scheduling could deliver
                  block 2 before block 1 and violate <code>LBA == zone.wp</code>! To prevent this, Linux&apos;s{' '}
                  <code>mq-deadline</code> I/O scheduler enforces <strong>per-zone write locking</strong> (serializing
                  appends per zone while keeping other zones concurrent). Modern NVMe ZNS goes one step further with{' '}
                  <code>ZONE APPEND</code>, letting the drive assign the offset in hardware.
                </li>
                <li>
                  <strong>Lines 10–13 (<code>BLKRESETZONE</code>):</strong> Unlike NAND flash (which must physically
                  charge-erase an erase block before reuse), magnetic SMR tracks do not need a pre-erase pass—resetting{' '}
                  <code>zone.wp = zone.start</code> is an instant metadata operation (<code>blkzone reset</code>)!
                </li>
              </ol>
            </>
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
              Diagnostic lesson: never trust a short 10 GB write benchmark on an HDD—it fits completely inside a DM-SMR
              drive&apos;s hidden ~15–25 GiB CMR media cache (and DRAM write buffer). Always run sustained multi-hour
              steady-state random/mixed tests exceeding 5–10% of drive capacity and verify drive model specs before
              building RAID or ZFS pools.
            </p>
          ),
        },
      ],
    },
  ],
};
