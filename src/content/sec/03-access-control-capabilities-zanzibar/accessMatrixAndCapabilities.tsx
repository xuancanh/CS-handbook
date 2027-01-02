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
      viewBox="0 0 860 344"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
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
      <rect x="12" y="10" width="836" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        A. Ambient Access Control List (ACL): Designation Separated from Authority (Confused Deputy)
      </text>

      <rect x="28" y="48" width="160" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="108" y="71" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Untrusted Caller
      </text>
      <text x="108" y="88" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        No ACL on SYSX/BILL
      </text>
      <text x="108" y="105" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Passes bare string path
      </text>

      <line x1="188" y1="84" x2="280" y2="84" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#ac-arr-warn)" />
      <rect x="196" y="57" width="80" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="236" y="69" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        &quot;SYSX/BILL&quot;
      </text>

      <rect x="284" y="48" width="206" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="387" y="71" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Privileged Deputy (Compiler)
      </text>
      <text x="387" y="88" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        Ambient UID (User ID) = SYSLOG
      </text>
      <text x="387" y="105" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        calls open(caller_path)
      </text>

      <line x1="490" y1="84" x2="594" y2="84" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ac-arr-danger)" />
      <rect x="502" y="57" width="84" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="544" y="69" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        UID=SYSLOG
      </text>

      <rect x="598" y="48" width="234" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="715" y="71" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Protected File (SYSX/BILL)
      </text>
      <text x="715" y="88" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ACL checks caller = SYSLOG -&gt; ALLOW
      </text>
      <text x="715" y="105" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Billing file overwritten!
      </text>

      <rect x="28" y="129" width="804" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="430" y="145" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">
        ACL Trap: The operating system checks WHO opened the path (ambient deputy identity), not WHO named it.
      </text>

      {/* Bottom Panel: Object Capabilities */}
      <rect x="12" y="178" width="836" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="200" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Object Capability (O-cap): Reference + Authority Bundled in One Unforgeable Handle
      </text>

      <rect x="28" y="216" width="160" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="108" y="239" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Untrusted Caller
      </text>
      <text x="108" y="256" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Holds cap_out (W-only FD)
      </text>
      <text x="108" y="273" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cannot forge cap to BILL
      </text>

      <line x1="188" y1="252" x2="280" y2="252" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ac-arr-ok)" />
      <rect x="202" y="225" width="68" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="236" y="237" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd_out
      </text>

      <rect x="284" y="216" width="206" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="387" y="239" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Capability-Mode Deputy
      </text>
      <text x="387" y="256" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        cap_enter() = NO ambient open
      </text>
      <text x="387" y="273" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        writes strictly to passed fd_out
      </text>

      <line x1="490" y1="252" x2="594" y2="252" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ac-arr-ok)" />
      <rect x="498" y="225" width="92" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="544" y="237" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        write(fd_out)
      </text>

      <rect x="598" y="216" width="234" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="715" y="239" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Caller&apos;s Own Output File
      </text>
      <text x="715" y="256" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Compiler&apos;s cap_bill stays private
      </text>
      <text x="715" y="273" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--ok)">
        SYSX/BILL untouched!
      </text>

      <rect x="28" y="297" width="804" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="430" y="313" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--ok)">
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
          subtitle: 'Start with Alice, Bob, and a Report Printer—then see how ACLs and Capabilities slice the same table',
          tag: 'Concept · Authorization Geometry',
          fragments: 2,
          takeaway:
            'Slicing Lampson’s matrix by column stores Access Control Lists (ACLs) on objects; slicing by row gives Subjects unforgeable Capability handles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                      Everyday Scenario: Alice, Bob &amp; the Report Printer
                    </div>
                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Suppose a small office shares two files—<code>budget.csv</code> and <code>report.pdf</code>—plus a
                      helper program called <strong>Report Printer</strong> that formats summaries. Every security
                      system starts by answering one simple question: <em>who is allowed to do what to which file?</em>
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                      <table
                        style={{
                          width: '100%',
                          borderCollapse: 'collapse',
                          fontSize: '0.79rem',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        <thead>
                          <tr style={{ background: 'var(--bg-subtle)' }}>
                            <th style={{ textAlign: 'left', padding: '0.35rem 0.55rem', border: '1px solid var(--border)' }}>
                              Subject (row) ↓ &nbsp; / &nbsp; Object (col) →
                            </th>
                            <th style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                              budget.csv
                            </th>
                            <th style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                              report.pdf
                            </th>
                            <th style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                              printer_queue
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{ padding: '0.35rem 0.55rem', border: '1px solid var(--border)', fontWeight: 700 }}>Alice</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--ok)' }}>read, write</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--ok)' }}>read, write</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>—</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '0.35rem 0.55rem', border: '1px solid var(--border)', fontWeight: 700 }}>Bob</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>—</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--accent)' }}>read</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>—</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '0.35rem 0.55rem', border: '1px solid var(--border)', fontWeight: 700 }}>Report Printer</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--accent)' }}>read</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--ok)' }}>read, write</td>
                            <td style={{ textAlign: 'center', padding: '0.35rem 0.55rem', border: '1px solid var(--border)', color: 'var(--warn)' }}>append</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.55rem',
                    }}
                  >
                    <div className="panel-box" style={{ padding: '0.55rem 0.75rem', minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                        <strong style={{ color: 'var(--text)' }}>Subject:</strong> An active actor (user or program) that requests an action—here, Alice, Bob, or Report Printer.
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                        <strong style={{ color: 'var(--text)' }}>Object:</strong> A passive resource being protected—like <code>budget.csv</code>, <code>report.pdf</code>, or a network socket.
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                        <strong style={{ color: 'var(--text)' }}>Rights:</strong> Allowed operations inside a cell, such as <code>read</code>, <code>write</code>, <code>execute</code>, or <code>append</code>.
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.55rem 0.75rem', minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                        <strong style={{ color: 'var(--text)' }}>Access Control Matrix:</strong> The full grid of every Subject × Object pair showing its Rights. Most real cells are empty.
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                        <strong style={{ color: 'var(--accent)' }}>Access Control List (ACL):</strong> One <em>column</em> pinned to a file—e.g., <code>report.pdf</code> lists <code>Alice: rw, Bob: r</code>.
                      </div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                        <strong style={{ color: 'var(--ok)' }}>Object Capability (O-cap):</strong> One <em>row</em> held as unforgeable key-like handles—e.g., Bob holds only a read-only handle to <code>report.pdf</code>.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Derivation
                  title="Formalizing the Table: Lampson’s Matrix M[S, O] → ACLs vs. Capabilities"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Global Access Matrix M[S, O]',
                      tex: 'M \\subseteq S \\times O \\times \\mathcal{P}(R), \\quad M[s, o] = \\text{rights of subject } s \\text{ on object } o',
                      note: 'Butler Lampson (1971) writes the table compactly: S is the set of subjects (rows), O is objects (columns), and cell M[s, o] holds the subset of rights {read, write, exec}.',
                    },
                    {
                      label: '2. Column Projection → Access Control List (ACL)',
                      tex: '\\text{ACL}(o) = \\{\\, (s, r) \\mid r \\in M[s, o] \\land r \\neq \\emptyset \\,\\}',
                      note: 'Store each non-empty column directly on the object (e.g., Portable Operating System Interface (POSIX) file modes, NTFS ACLs, AWS S3 bucket policies). Fast revocation on o; easy to audit who can touch o.',
                    },
                    {
                      label: '3. Row Projection → Capability List (C-List)',
                      tex: '\\text{Cap}(s) = \\{\\, (o, r) \\mid r \\in M[s, o] \\land r \\neq \\emptyset \\,\\}',
                      note: 'Store each non-empty row as unforgeable tokens held by the subject (e.g., open kernel File Descriptors (FDs), seL4 CSpace slots). Fast O(1) check and zero ambient privilege.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Sparse Projections, DAC & MAC">
                  While mathematically dual for a static snapshot, columns (<strong>ACLs</strong>) encourage{' '}
                  <em>ambient path lookups</em> keyed by caller identity, whereas rows (<strong>O-caps</strong>) bind
                  designation and permission into an unforgeable handle. Notice also who edits the matrix:{' '}
                  <strong>Discretionary Access Control (DAC)</strong> lets resource owners grant rights (like UNIX file
                  permissions), while <strong>Mandatory Access Control (MAC)</strong> lets the system enforce fixed
                  classification lattices that even owners cannot override.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the table in Step 1 before touching the symbols below it. Read down a row to see everything
                one actor can do—for example, Bob has only a <code>read</code> entry on <code>report.pdf</code> and
                dashes everywhere else. Now read down a column to see everyone who can touch one file: on{' '}
                <code>budget.csv</code>, Alice can read and write, Report Printer can read, and Bob cannot access it at
                all.
              </p>
              <p>
                Because real systems have millions of users and files, storing the entire grid would waste memory on
                empty cells. Step 2 formalizes the two ways engineers compress it: slice by column to attach an{' '}
                <strong>ACL</strong> directly to each object, or slice by row to hand each subject a compact list of
                unforgeable <strong>O-cap</strong> handles.
              </p>
              <p>
                Keep the security consequence in mind: skipping clear ownership rules blurs <strong>DAC</strong>{' '}
                (owners deciding who accesses their files) with <strong>MAC</strong> (system-wide confidentiality or
                integrity lattices such as Bell–LaPadula and Biba), and Harrison–Ruzzo–Ullman (1976) proved that predicting
                leaks in unrestricted dynamic matrices is undecidable.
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
                Read the diagram as a before-and-after comparison from left to right. In <strong>Panel A</strong>, the
                untrusted caller has no ACL entry on <code>SYSX/BILL</code>, so it could never open that file directly.
                Instead, it sends the bare string path <code>&quot;SYSX/BILL&quot;</code> to a privileged compiler
                running with ambient User Identifier (UID) <code>SYSLOG</code>. When the compiler calls{' '}
                <code>open(caller_path)</code>, the operating system checks only who made the syscall (<code>SYSLOG</code>),
                not who picked the filename—so the billing file gets silently overwritten.
              </p>
              <p>
                Now trace <strong>Panel B</strong>. The caller can pass only an already-opened, write-only File
                Descriptor (<code>fd_out</code>) pointing to its own output file. Because the deputy entered capability
                mode, it has no global path lookup at all; it writes strictly to <code>fd_out</code>, while its private{' '}
                <code>cap_bill</code> handle stays unreachable. If you skip bundling reference and authority, every new
                caller-controlled path parameter risks resurrecting the Confused Deputy.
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
                Step through the highlighted code lines from top to bottom to see how FreeBSD turns ordinary UNIX File
                Descriptors (FDs) into kernel-enforced capabilities without rewriting the operating system. Lines 6–7
                open <code>in_fd</code> and <code>out_fd</code> while the process still has normal startup access. Lines
                10–15 then call <code>cap_rights_limit()</code> to permanently strip each descriptor down to its exact
                minimum rights—read plus metadata on input, write plus metadata on output. Notice that kernel rights can
                only shrink, never widen again.
              </p>
              <p>
                Line 18 is the one-way gate: <code>cap_enter()</code> disables global namespaces for this process and any
                future children. From line 20 onward, ambient calls like <code>open(&quot;/etc/passwd&quot;)</code> fail
                immediately with <code>ECAPMODE</code>. If you skip either step, the sandbox leaks—omitting{' '}
                <code>cap_enter()</code> leaves global paths open, while omitting <code>cap_rights_limit()</code> lets a
                compromised worker abuse a writable or seekable FD beyond its job.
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
                        'cap-std and WASI runtimes resolve paths component-by-component with O_NOFOLLOW (or Linux openat2 RESOLVE_BENEATH), blocking "../" escapes, symlink pivots, and Time-of-Check to Time-of-Use (TOCTOU) races.',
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
                Follow the three walkthrough steps to see how the WebAssembly System Interface (WASI) brings the same
                capability model to portable serverless sandboxes. On lines 4–5, the host does not mount a root
                filesystem; it injects one preopened directory handle (<code>workspace_cap</code>) pointing solely at{' '}
                <code>/srv/tenant-a</code>. On lines 6–8, there is no global <code>open(&quot;/etc/passwd&quot;)</code>{' '}
                because no ambient root exists inside the guest runtime at all.
              </p>
              <p>
                Pay special attention to lines 12–13. Many teams try to confine tenants by checking whether a path string
                contains <code>..</code> before calling <code>open()</code>. That string check breaks under a{' '}
                <strong>Time-of-Check to Time-of-Use (TOCTOU)</strong> race: an attacker swaps a harmless subdirectory for
                a symlink pointing outside the tenant folder right between validation and opening. Resolving directly
                against the preopened FD with <code>O_NOFOLLOW</code> / <code>RESOLVE_BENEATH</code> closes that race
                inside the Virtual File System (VFS) kernel layer.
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
              explanation="The vulnerability exists because the renderer holds ambient authority (uid=renderer can open /var/keys/signing.pem) while letting an untrusted tenant supply a bare path string. Switching to capability mode (FreeBSD Capsicum cap_enter() or a WASI preopened directory handle) removes ambient path resolution so the worker can only touch the explicit tenant-authorized File Descriptor. Option A fails against symlinks/encoding bypasses, Option C still checks the renderer’s own ambient UID (and adds a Time-of-Check to Time-of-Use (TOCTOU) race), and Option D leaves the exact same ambient-role Confused Deputy in cloud Identity and Access Management (IAM)."
            />
          ),
          notes: (
            <>
              <p>
                Before picking an option, ask one diagnostic question: <em>after this fix, can the renderer still name and
                open an arbitrary file using its own ambient identity?</em> Walk through the distractors with that lens.
                Option A relies on string blocklists, which attackers bypass with symlinks, relative segments, or URL
                encoding. Option C calls <code>access()</code> as <code>uid=renderer</code>—the exact same privileged
                identity that already has permission—while introducing a classic TOCTOU gap before <code>open()</code>.
              </p>
              <p>
                Option D is the sneakiest trap because moving to cloud storage sounds modern, yet it simply relocates
                Norm Hardy&apos;s 1988 Confused Deputy from a local POSIX UID to a cloud IAM service role. Only Option B
                removes ambient path resolution altogether so the tenant can never steer the renderer onto files outside
                its own handed-in handle.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
