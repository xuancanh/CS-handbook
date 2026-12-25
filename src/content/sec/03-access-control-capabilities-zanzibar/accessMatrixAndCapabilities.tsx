import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';

const CAPSICUM_C_CODE = `#include <sys/capsicum.h>
#include <fcntl.h>
#include <unistd.h>

int run_worker(const char *in_path, const char *out_path) {
  int in_fd  = open(in_path, O_RDONLY);
  int out_fd = open(out_path, O_WRONLY | O_CREAT | O_TRUNC, 0600);
  if (in_fd < 0 || out_fd < 0) return -1;

  cap_rights_t r_in, r_out;
  cap_rights_init(&r_in, CAP_READ, CAP_FSTAT);
  cap_rights_init(&r_out, CAP_WRITE, CAP_FSTAT);

  if (cap_rights_limit(in_fd, &r_in) < 0) return -1;
  if (cap_rights_limit(out_fd, &r_out) < 0) return -1;

  /* Point of no return: ambient global namespaces disabled */
  if (cap_enter() < 0) return -1;

  /* open("/etc/passwd", O_RDONLY) now fails with ECAPMODE! */
  return transform_stream(in_fd, out_fd);
}`;

const WASI_RUST_CODE = `use std::io::{Read, Write};
use cap_std::fs::Dir;

// Host maps --dir=/srv/tenant-a::/workspace into a preopened FD
pub fn process_job(workspace_cap: &Dir, input_rel: &str) -> std::io::Result<()> {
    // 1. No global filesystem exists: File::open("/etc/passwd") is denied
    // 2. Relative resolution stays strictly confined inside workspace_cap
    let mut src = workspace_cap.open(input_rel)?;
    let mut buf = Vec::new();
    src.read_to_end(&mut buf)?;

    // Rejects "../secrets.txt" and symlink escapes via openat2 / O_NOFOLLOW
    let mut dst = workspace_cap.create("output.bin")?;
    dst.write_all(&buf)?;
    Ok(())
}`;

function AclVsCapabilitySvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing how ambient path-based Access Control Lists allow Confused Deputy attacks when a caller passes a privileged path, whereas unforgeable Object Capabilities bundle reference and authority to prevent deputy confusion"
    >
      <defs>
        <marker id="ac-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ac-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ac-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Panel: Ambient ACL */}
      <rect x="12" y="10" width="816" height="152" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Ambient Access Control List (ACL): Designation Separated from Authority (Confused Deputy)
      </text>

      <rect x="28" y="48" width="166" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="111" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Untrusted Caller
      </text>
      <text x="111" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        No ACL on SYSX/BILL
      </text>
      <text x="111" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Passes bare string path
      </text>

      <line x1="194" y1="84" x2="262" y2="84" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#ac-arr-warn)" />
      <rect x="198" y="59" width="62" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="229" y="71" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        &quot;SYSX/BILL&quot;
      </text>

      <rect x="266" y="48" width="210" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="371" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Privileged Deputy (Compiler)
      </text>
      <text x="371" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Ambient UID/ACL = SYSLOG
      </text>
      <text x="371" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        calls open(caller_path)
      </text>

      <line x1="476" y1="84" x2="554" y2="84" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ac-arr-danger)" />
      <rect x="480" y="59" width="70" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="515" y="71" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        UID=SYSLOG
      </text>

      <rect x="558" y="48" width="252" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="684" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Protected File (SYSX/BILL)
      </text>
      <text x="684" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ACL checks caller = SYSLOG -&gt; ALLOW
      </text>
      <text x="684" y="105" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Billing file overwritten!
      </text>

      <rect x="28" y="128" width="782" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="419" y="144" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--danger)">
        ACL Trap: The operating system checks WHO opened the path (ambient deputy identity), not WHO named it.
      </text>

      {/* Bottom Panel: Object Capabilities */}
      <rect x="12" y="176" width="816" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="198" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Object Capability (O-cap): Reference + Authority Bundled in One Unforgeable Handle
      </text>

      <rect x="28" y="214" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="111" y="237" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Untrusted Caller
      </text>
      <text x="111" y="254" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Holds cap_out (W-only FD)
      </text>
      <text x="111" y="271" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cannot forge cap to BILL
      </text>

      <line x1="194" y1="250" x2="262" y2="250" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ac-arr-ok)" />
      <rect x="198" y="225" width="62" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="229" y="237" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd_out
      </text>

      <rect x="266" y="214" width="210" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="371" y="237" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Capability-Mode Deputy
      </text>
      <text x="371" y="254" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        cap_enter() = NO ambient open
      </text>
      <text x="371" y="271" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        writes strictly to passed fd_out
      </text>

      <line x1="476" y1="250" x2="554" y2="250" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ac-arr-ok)" />
      <rect x="480" y="225" width="70" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="515" y="237" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        write(fd_out)
      </text>

      <rect x="558" y="214" width="252" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="684" y="237" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Caller&apos;s Own Output File
      </text>
      <text x="684" y="254" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Compiler&apos;s cap_bill stays private
      </text>
      <text x="684" y="271" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--ok)">
        SYSX/BILL untouched!
      </text>

      <rect x="28" y="294" width="782" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="419" y="310" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--ok)">
        O-cap Invariant: Authority travels ONLY inside the passed handle; there is zero ambient namespace to confuse.
      </text>
    </svg>
  );
}

export const accessMatrixAndCapabilitiesTopic: Topic = {
  id: 'access-matrix-and-capabilities',
  number: '3.1',
  title: 'Access Matrix, ACLs vs. Object Capabilities',
  summary:
    'Derive Access Control Lists (ACLs) and Capabilities as dual projections of Lampson’s Access Matrix, see why ambient authority breaks under Confused Deputies, and inspect FreeBSD Capsicum and WASI preopened handles.',
  status: 'ready',
  sections: [
    {
      id: 'lampson-matrix-acl-vs-ocap',
      number: '3.1.1',
      title: 'Access Control Matrix, ACLs & Object Capabilities (O-caps)',
      depth: 'internals',
      summary:
        'Connect Lampson’s 1971 Access Matrix duality directly to POSIX file descriptors, FreeBSD Capsicum cap_enter(), and WASI preopened directory handles.',
      prerequisites: ['sec-01-threat-modeling (Confused Deputy)', 'sec-02-identity-authentication'],
      terms: [
        'Access Control Matrix',
        'Access Control List (ACL)',
        'Object Capability (O-cap)',
        'Ambient Authority',
        'FreeBSD Capsicum',
        'WebAssembly System Interface (WASI)',
      ],
      slides: [
        {
          id: 'lampson-access-matrix-duality',
          title: 'Lampson’s Access Matrix (1971): The Row/Column Duality',
          subtitle: 'Every authorization system is a sparse projection of Subjects × Objects → Rights',
          tag: 'Concept · Authorization Geometry',
          fragments: 1,
          takeaway:
            'Slicing Lampson’s matrix by column stores Access Control Lists (ACLs) on objects; slicing by row gives Subjects unforgeable Capability handles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="From Lampson's Matrix M[S, O] to ACLs vs. Capabilities"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Global Access Matrix M[S, O]',
                      tex: 'M \\subseteq S \\times O \\times \\mathcal{P}(R), \\quad M[s, o] = \\text{rights of subject } s \\text{ on object } o',
                      note: 'Butler Lampson (1971) models protection as a table: rows are subjects (users/processes), columns are objects (files/sockets), and cells hold rights {read, write, exec}.',
                    },
                    {
                      label: '2. Column Projection → Access Control List (ACL)',
                      tex: '\\text{ACL}(o) = \\{\\, (s, r) \\mid r \\in M[s, o] \\land r \\neq \\emptyset \\,\\}',
                      note: 'Store each non-empty column directly on the object (e.g., POSIX file modes, NTFS ACLs, AWS S3 bucket policies). Fast revocation on o; easy to audit who can touch o.',
                    },
                    {
                      label: '3. Row Projection → Capability List (C-List)',
                      tex: '\\text{Cap}(s) = \\{\\, (o, r) \\mid r \\in M[s, o] \\land r \\neq \\emptyset \\,\\}',
                      note: 'Store each non-empty row as unforgeable tokens held by the subject (e.g., open kernel File Descriptors (FDs), seL4 CSpace slots). Fast O(1) check and zero ambient privilege.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Sparse Projections Diverge in Security">
                  While mathematically dual for a static snapshot, columns (<strong>Access Control Lists</strong>) encourage{' '}
                  <em>ambient path lookups</em> keyed by caller identity, whereas rows (<strong>Capabilities</strong>) bind
                  designation and permission into an unforgeable reference.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the operational trade-off: with an <strong>ACL</strong>, answering &ldquo;who can read{' '}
                <code>payroll.db</code>?&rdquo; is an $O(1)$ inspection of one column, and revoking Alice takes one edit.
                With pure <strong>Capabilities</strong>, answering &ldquo;what can this worker process touch?&rdquo; is
                trivial (inspect its row / FD table), while revoking a handed-out capability requires either indirection
                (revoker proxies) or kernel table invalidation.
              </p>
              <p>
                <strong>Decidability &amp; Mandatory Lattices:</strong> Harrison, Ruzzo, and Ullman (<em>CACM</em>{' '}
                1976) proved that deciding whether an arbitrary dynamic Access Matrix can ever leak a right is{' '}
                <strong>undecidable</strong> in general—which is why modern policy languages like AWS Cedar and
                Zanzibar&apos;s fixed rewrite algebra restrict expressiveness to remain tractable. Separately, classical
                Mandatory Access Control (MAC) lattices enforce information flow over the matrix: the{' '}
                <strong>Bell&ndash;LaPadula</strong> model protects confidentiality (<em>no read up, no write down</em>),
                whereas its dual, the <strong>Biba</strong> model, protects integrity (<em>no read down, no write up</em>).
              </p>
            </>
          ),
          references: [
            {
              label: 'Protection',
              authors: 'Butler W. Lampson',
              venue: 'Proceedings of the 5th Princeton Symposium (reprinted ACM SIGOPS OSR)',
              year: 1971,
            },
            {
              label: 'Protection in Operating Systems',
              authors: 'Michael A. Harrison, Walter L. Ruzzo & Jeffrey D. Ullman',
              venue: 'Communications of the ACM (CACM) 19(8)',
              year: 1976,
              note: 'Proved that the safety problem for general dynamic Access Control Matrices is undecidable.',
            },
          ],
        },
        {
          id: 'acl-vs-ocap-confused-deputy',
          title: 'ACLs vs. Object Capabilities: Eliminating the Confused Deputy',
          subtitle: 'Why ambient path resolution lets callers hijack a deputy’s identity—and O-caps prevent it',
          tag: 'Mechanism · Authority Binding',
          fragments: 1,
          takeaway:
            'Object Capabilities (O-caps) eliminate Confused Deputy attacks by construction because passing a reference IS passing the exact scoped authority.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <AclVsCapabilitySvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Designation Must Not Exceed Authority">
                  In an ambient ACL world, a string like <code>&quot;/etc/shadow&quot;</code> or{' '}
                  <code>&quot;http://169.254.169.254/&quot;</code> names a target without carrying proof that the{' '}
                  <em>caller</em> was authorized to touch it. An <strong>Object Capability (O-cap)</strong> fuses
                  unforgeable reference + bounded rights so a deputy never exercises its own private privileges on a
                  caller-supplied handle.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Revisit Norm Hardy’s 1988 Fortran compiler from Chapter 1: the compiler held two separate things—a string
                filename from the caller and ambient write access to <code>SYSX/BILL</code>. In an O-cap system, the
                caller must hand the compiler an already-opened write handle to the output file; the compiler writes to
                that handle and keeps its billing handle private.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Confused Deputy: (or why capabilities might have been invented)',
              authors: 'Norm Hardy',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 1988,
            },
          ],
        },
        {
          id: 'freebsd-capsicum-cap-enter',
          title: 'FreeBSD Capsicum: Locking Down Processes with cap_enter()',
          subtitle: 'Turning ordinary POSIX file descriptors into kernel-enforced Object Capabilities',
          tag: 'Internals · OS Capability Sandbox',
          fragments: 1,
          takeaway:
            'Once cap_enter() enters capability mode, global path/network syscalls fail with ECAPMODE—only pre-limited File Descriptors remain usable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="FreeBSD Capsicum Capability Sandbox (C)"
                  filename="sandbox_worker.c"
                  language="c"
                  code={CAPSICUM_C_CODE}
                  steps={[
                    {
                      title: 'Acquire Initial File Descriptors Before Sandboxing',
                      lines: [6, 7],
                      tag: 'Setup',
                      explanation:
                        'Before dropping global namespace access, the parent/startup phase opens the exact input and output File Descriptors (FDs) needed for the job.',
                    },
                    {
                      title: 'Attenuate Rights per Descriptor (cap_rights_limit)',
                      lines: [10, 11, 12, 14, 15],
                      tag: 'Least Privilege',
                      explanation:
                        'cap_rights_limit() permanently narrows in_fd to CAP_READ | CAP_FSTAT and out_fd to CAP_WRITE | CAP_FSTAT inside the kernel file table. Rights can only shrink, never grow.',
                    },
                    {
                      title: 'Enter Capability Mode (cap_enter)',
                      lines: [18],
                      tag: 'Irreversible Gate',
                      explanation:
                        'cap_enter() flips the process (and all future forked children) into capability mode. Global syscalls like open(), connect(), and sysctl() by name are immediately disabled.',
                    },
                    {
                      title: 'Ambient Path Lookups Fail with ECAPMODE',
                      lines: [20, 21],
                      tag: 'Confused Deputy Defense',
                      explanation:
                        'Even if an attacker achieves code execution inside transform_stream(), calling open("/etc/passwd") or openat(AT_FDCWD, ...) returns ECAPMODE—only in_fd and out_fd exist.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Capsicum in Production FreeBSD Tools">
                  Base utilities like <code>tcpdump</code>, <code>bhyve</code>, <code>gzip</code>, and OpenSSH
                  privilege-separated helpers use <code>cap_enter()</code>. Operators inspect active descriptor masks on
                  live processes via <code>procstat -f &lt;pid&gt;</code> or verify capability mode via{' '}
                  <code>cap_getmode()</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Capsicum bridges UNIX and pure O-caps: instead of inventing a brand-new OS from scratch, it
                treats the existing UNIX File Descriptor (FD) table as a Capability List and introduces{' '}
                <code>cap_enter()</code> plus <code>openat(dirfd, ...)</code> so directory descriptors act as
                attenuated subtree capabilities.
              </p>
            </>
          ),
          references: [
            {
              label: 'Capsicum: Practical Capabilities for UNIX',
              authors: 'Robert N. M. Watson, Jonathan Anderson, Ben Laurie, Kris Kennaway',
              venue: 'USENIX Security Symposium',
              year: 2010,
            },
          ],
        },
        {
          id: 'wasi-preopened-directories',
          title: 'WASI Preopened Directories: Capabilities in Portable Sandboxes',
          subtitle: 'How WebAssembly System Interface (WASI) denies ambient filesystems by design',
          tag: 'Internals · WASI Sandboxing',
          fragments: 1,
          takeaway:
            'A WASI guest receives zero root filesystem; it can only open paths relative to host-granted preopened directory capabilities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Capability-Confined Directory Access (Rust / cap-std)"
                  filename="wasi_job.rs"
                  language="rust"
                  code={WASI_RUST_CODE}
                  steps={[
                    {
                      title: 'Receive Host-Granted Preopened Directory Handle',
                      lines: [4, 5],
                      tag: 'Preopen Cap',
                      explanation:
                        'When launching a WASI module (e.g., wasmtime --dir=/srv/tenant-a::/workspace), the runtime injects a preopened directory File Descriptor mapped only to that tenant folder.',
                    },
                    {
                      title: 'Zero Ambient Root Filesystem',
                      lines: [6, 7, 8],
                      tag: 'No Global Open',
                      explanation:
                        'Inside WASI, there is no ambient open("/etc/passwd") syscall. All file opens must pass an explicit preopened Dir capability handle.',
                    },
                    {
                      title: 'Path Traversal & Symlink Escape Blocked',
                      lines: [12, 13],
                      tag: 'Subtree Confinement',
                      explanation:
                        'cap-std and WASI runtimes resolve paths component-by-component with O_NOFOLLOW (or Linux openat2 RESOLVE_BENEATH), blocking "../" escapes and symlink pivots out of the tenant root.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="From Capsicum & WASI to Microkernels & AI Agents">
                  The exact same O-cap discipline powers the <strong>seL4</strong> verified microkernel (CSpace
                  capability slots), Google Fuchsia Zircon handles, and modern multi-tenant WebAssembly serverless
                  isolates—any time untrusted code runs alongside sensitive host state.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is WASI&apos;s preopened directory model strictly stronger than naive <code>chroot()</code> or string
                path sanitization? String checks suffer from Time-of-Check to Time-of-Use (TOCTOU) races when a
                malicious worker swaps a subdirectory for a symlink between validation and <code>open()</code>. Resolving
                via a kernel-enforced directory descriptor with <code>RESOLVE_BENEATH</code> /{' '}
                <code>O_NOFOLLOW</code> closes the race in the Virtual File System (VFS).
              </p>
            </>
          ),
        },
        {
          id: 'check-acl-vs-ocap',
          title: 'Diagnostic Check: Ambient ACLs vs. Object Capabilities',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1',
          takeaway:
            'Capabilities eliminate Confused Deputy path attacks because untrusted callers cannot borrow a privileged worker’s ambient filesystem authority.',
          visual: (
            <CheckQuestion
              scenario="A privileged PDF-rendering service runs as uid=renderer with read access to /var/keys/signing.pem. Untrusted tenants submit a JSON job specifying { input_path: '/var/keys/signing.pem' }, and the renderer calls open(job.input_path, O_RDONLY)."
              prompt="Which architectural change eliminates this Confused Deputy vulnerability by construction?"
              options={[
                {
                  id: 'a',
                  label: 'Move the renderer to a private subnet and reject any path string containing the word keys',
                  detail: 'String blocklists and network isolation prevent tenants from naming sensitive key paths.',
                },
                {
                  id: 'b',
                  label: 'Enter Capsicum cap_enter() and accept only a caller-opened O-cap FD (or WASI preopen)',
                  detail: 'Removing ambient open() forces every read to operate strictly on the tenant-scoped handle.',
                },
                {
                  id: 'c',
                  label: 'Check access(job.input_path, R_OK) as uid=renderer before calling open() on the file',
                  detail: 'Pre-checking file readability verifies that the path is valid prior to rendering bytes.',
                },
                {
                  id: 'd',
                  label: 'Switch from POSIX permissions to an S3 bucket ACL keyed by the renderer service role',
                  detail: 'Cloud bucket ACLs inspect the renderer role identity rather than local filesystem paths.',
                },
              ]}
              correctId="b"
              explanation="The vulnerability exists because the renderer holds ambient authority (uid=renderer can open /var/keys/signing.pem) while letting an untrusted tenant supply a bare path string. Switching to capability mode (FreeBSD Capsicum cap_enter() or a WASI preopened directory handle) removes ambient path resolution so the worker can only touch the explicit tenant-authorized File Descriptor. Option A fails against symlinks/encoding bypasses, Option C still checks the renderer’s own ambient UID (and adds a TOCTOU race), and Option D leaves the exact same ambient-role Confused Deputy in cloud IAM."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option D merely moves Norm Hardy&apos;s 1988 Confused Deputy from local POSIX UIDs to cloud
                IAM roles: if the renderer service role can read the S3 key object and accepts a tenant-supplied S3 URI,
                the renderer is still confused!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
