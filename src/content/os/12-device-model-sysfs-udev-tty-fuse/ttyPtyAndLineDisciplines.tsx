import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function PtyLineDisciplineSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux PTY master and slave architecture showing /dev/ptmx, kernel n_tty line discipline, termios modes, and /dev/pts/N foreground process group"
    >
      <defs>
        <marker id="tty-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tty-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tty-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: PTY Master (Userspace) */}
      <rect x="14" y="14" width="212" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="120" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        PTY Master (Ring 3)
      </text>
      <text x="120" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        sshd · tmux · docker exec -it
      </text>
      <rect x="28" y="64" width="184" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="120" y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        open(&quot;/dev/ptmx&quot;) → fd 5
      </text>
      <text x="120" y="98" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Major 5, Minor 2 (allocates pts/3)
      </text>
      <rect x="28" y="118" width="184" height="42" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="120" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Writes user keystrokes
      </text>
      <text x="120" y="150" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        0x03 (^C) or &quot;ls\n&quot; → master fd
      </text>
      <rect x="28" y="168" width="184" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="120" y="189" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ioctl(TIOCSWINSZ) on resize
      </text>

      {/* Arrow Master -> Kernel */}
      <path d="M 228 139 L 262 139" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tty-arr-acc)" />
      <path d="M 262 94 L 228 94" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tty-arr-ok)" />

      {/* Center: Kernel PTY + n_tty */}
      <rect x="266" y="14" width="308" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="420" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Kernel TTY Core &amp; n_tty (Ring 0)
      </text>
      <text x="420" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        struct tty_struct · struct termios
      </text>

      <rect x="282" y="64" width="276" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="420" y="81" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Output Path (OPOST): &apos;\n&apos; → &quot;\r\n&quot;
      </text>
      <text x="420" y="97" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Slave write() + local ECHO → Master read()
      </text>

      <rect x="282" y="116" width="276" height="50" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="420" y="133" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        Input Line Discipline (n_tty)
      </text>
      <text x="420" y="147" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Canonical (ICANON): line edit until &apos;\n&apos;
      </text>
      <text x="420" y="159" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Raw (~ICANON): immediate VMIN=1 bytes
      </text>

      <rect x="282" y="172" width="276" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="192" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        ISIG=1: 0x03 → kill(-tty-&gt;pgrp, SIGINT)
      </text>

      {/* Arrows Kernel -> Slave */}
      <path d="M 576 141 L 610 141" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tty-arr-acc)" />
      <path d="M 610 86 L 576 86" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tty-arr-ok)" />
      <path d="M 576 188 L 610 188" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tty-arr-dan)" />

      {/* Right: PTY Slave (Container / Shell) */}
      <rect x="614" y="14" width="212" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="720" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        PTY Slave (Ring 3)
      </text>
      <text x="720" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        /dev/pts/3 (Major 136, Minor 3)
      </text>

      <rect x="628" y="64" width="184" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="720" y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        fd 0/1/2 → /dev/pts/3
      </text>
      <text x="720" y="98" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        isatty(1) == 1 (line-buffered)
      </text>

      <rect x="628" y="118" width="184" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="720" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Session Leader (setsid)
      </text>
      <text x="720" y="150" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ioctl(TIOCSCTTY) binds ctty
      </text>

      <rect x="628" y="168" width="184" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="720" y="189" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--danger)">
        Foreground PGID (tcsetpgrp)
      </text>
    </svg>
  );
}

export const ttyPtyAndLineDisciplinesTopic: Topic = {
  id: 'tty-pty-and-line-disciplines',
  number: '8.2',
  title: 'TTY Subsystems, Line Disciplines (n_tty) & Pseudoterminals (PTY)',
  summary:
    'Inside Linux’s layered TTY driver, n_tty line discipline, termios raw vs. canonical flags, PTY master/slave pairs (/dev/ptmx ↔ /dev/pts/N), foreground PGID job control, SIGWINCH, and debugging interactive container hangs.',
  status: 'ready',
  sections: [
    {
      id: 'tty-n-tty-pty-job-control',
      number: '8.2.1',
      title: 'Line Disciplines (n_tty), PTY Pairs, docker exec -it & Job Control',
      depth: 'internals',
      summary:
        'Dissect the 3-layer Linux TTY stack, canonical vs. raw termios configuration, Unix98 PTY allocation for SSH and containers, foreground PGID signal routing, and diagnosing hung or garbled terminal sessions.',
      prerequisites: ['Chapter 2 (Processes, PGIDs & Signals)', 'Section 8.1.1 (Character Devices)'],
      terms: [
        'TTY Line Discipline (n_tty)',
        'struct termios (ICANON / ECHO / ISIG)',
        'Pseudoterminal (PTY) Master / Slave',
        '/dev/ptmx & devpts (/dev/pts/N)',
        'Foreground Process Group (PGID)',
        'SIGWINCH & SIGHUP',
      ],
      slides: [
        {
          id: 'tty-three-layer-stack',
          title: 'Inside the Linux TTY Stack: Driver ↔ Line Discipline (n_tty) ↔ Char File',
          subtitle: 'Why Linux separates physical/virtual byte transport from line editing, echo, and signal generation',
          tag: 'Internals · TTY Architecture',
          fragments: 3,
          takeaway:
            'Every TTY sits behind a 3-layer split: a char VFS frontend, a swappable Line Discipline (default n_tty) implementing termios editing/signals, and a hardware or PTY backend driver.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PtyLineDisciplineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. <code>termios</code> Canonical (<code>ICANON</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>n_tty</code> collects input in a 4 KiB kernel line buffer. <code>VERASE</code> (Backspace),{' '}
                      <code>VKILL</code> (Ctrl-U), and <code>ECHO</code> are processed inside Ring 0; a blocked{' '}
                      <code>read(0)</code> only wakes on <code>\n</code> or <code>VEOF</code> (Ctrl-D).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Raw Mode (<code>~ICANON &amp; ~ISIG</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>cfmakeraw()</code> disables canonical buffering, echo, output <code>\n → \r\n</code>{' '}
                      translation (<code>OPOST</code>), and signal chars (<code>ISIG</code>). With{' '}
                      <code>VMIN=1, VTIME=0</code>, every byte wakes <code>read()</code> immediately—essential for{' '}
                      <code>ssh</code>, <code>vim</code>, and binary serial links.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Swappable Line Disciplines
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Because line discipline is modular (<code>ioctl(fd, TIOCSETD, ...)</code>), Linux can replace{' '}
                      <code>n_tty</code> with <code>N_PPP</code>, <code>N_SLIP</code>, or Bluetooth{' '}
                      <code>N_HCI</code> on the exact same serial UART driver without rewriting hardware code!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two classic terminal bugs trace directly to <code>termios</code> flags: (1) if a program crashes while
                the TTY is in Raw mode (<code>~ICANON ~ECHO</code>), your shell looks frozen because keystrokes aren&rsquo;t
                echoed and <code>Enter</code> sends <code>\r</code> instead of <code>\n</code>—typing{' '}
                <code>stty sane</code> (or <code>reset</code>) restores canonical flags; (2) disabling{' '}
                <code>OPOST</code> causes staircase output because <code>\n</code> moves down without returning to
                column 0 (<code>\r</code>).
              </p>
            </>
          ),
          terms: ['TTY Line Discipline (n_tty)', 'struct termios (ICANON / ECHO / ISIG)'],
        },
        {
          id: 'pty-master-slave-docker-exec',
          title: 'PTY Master/Slave Pairs (/dev/ptmx ↔ /dev/pts/N) & docker exec -it',
          subtitle: 'How a remote SSH daemon or container runtime tricks a containerized shell into thinking it owns a real terminal',
          tag: 'Internals · PTY & Containers',
          fragments: 0,
          takeaway:
            'Opening /dev/ptmx returns a PTY master fd and allocates a paired /dev/pts/N slave inside devpts; docker exec -i vs -it differs by whether a PTY pair is allocated and proxied.',
          visual: (
            <SequenceDiagram
              title="Inside `docker exec -it web bash`: Allocating and Wiring a Unix98 PTY"
              actors={[
                { id: 'cli', label: 'docker CLI', sublabel: 'Host Terminal (Raw)' },
                { id: 'shim', label: 'containerd-shim', sublabel: 'PTY Master Owner' },
                { id: 'kernel', label: 'Linux Kernel', sublabel: 'ptmx + devpts + n_tty' },
                { id: 'bash', label: 'Container bash', sublabel: 'PTY Slave /dev/pts/0' },
              ]}
              steps={[
                {
                  from: 'cli',
                  to: 'cli',
                  label: 'Put host terminal in Raw mode',
                  detail:
                    'Your local `docker` CLI saves local termios and calls cfmakeraw() so local Ctrl-C (0x03) and Tab are NOT intercepted on the host—they are sent verbatim to the container.',
                  cost: 'ioctl(TCSETS)',
                },
                {
                  from: 'shim',
                  to: 'kernel',
                  label: 'open("/dev/ptmx") + unlockpt()',
                  detail:
                    'containerd-shim opens the PTY multiplexer /dev/ptmx (master fd), calls ioctl(TIOCGPTN) to get slave index N=0, and ioctl(TIOCSPTLCK) to unlock /dev/pts/0 inside the container’s devpts mount.',
                  cost: 'devpts #0',
                },
                {
                  from: 'bash',
                  to: 'kernel',
                  label: 'setsid() + open("/dev/pts/0") + TIOCSCTTY',
                  detail:
                    'The container child starts a new session (setsid), opens /dev/pts/0 as fd 0/1/2, sets it as its Controlling Terminal (TIOCSCTTY), and becomes foreground PGID (tcsetpgrp).',
                  cost: 'isatty()==1',
                },
                {
                  from: 'cli',
                  to: 'shim',
                  label: 'User presses Ctrl-C (0x03) or resizes window',
                  detail:
                    'The 0x03 byte travels over the containerd socket to shim, which write()s 0x03 to the PTY master fd. Window resizes send an out-of-band RPC calling ioctl(master, TIOCSWINSZ, &ws).',
                },
                {
                  from: 'kernel',
                  to: 'bash',
                  label: 'n_tty converts 0x03 → SIGINT (or TIOCSWINSZ → SIGWINCH)',
                  detail:
                    'Because the container’s n_tty has ISIG=1, 0x03 triggers kill(-tty->pgrp, SIGINT) on the foreground pipeline inside the container—never killing containerd-shim itself!',
                  kind: 'fault',
                  cost: 'fg PGID',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="production" title="Why `-i` vs. `-it` Matters in Docker & Kubernetes">
                Running <code>docker exec -i</code> (without <code>-t</code>) connects container <code>stdin/stdout</code>{' '}
                via plain <strong>anonymous pipes</strong>, not a PTY! Consequences: (1) <code>isatty(1)</code> returns{' '}
                <code>0</code>, so glibc switches <code>stdout</code> from line-buffered to 4 KiB block-buffered (logs
                appear frozen!); (2) interactive prompts, passwords (<code>tcsetattr(~ECHO)</code>), and{' '}
                <code>vim</code> fail with <code>ENOTTY</code>; (3) resizing your terminal window sends no{' '}
                <code>SIGWINCH</code>. Conversely, never pass <code>-t</code> to binary pipe scripts because{' '}
                <code>OPOST</code> corrupts binary streams by turning every <code>0x0a</code> byte into{' '}
                <code>0x0d 0x0a</code>!
              </Callout>
            </>
          ),
          terms: ['Pseudoterminal (PTY) Master / Slave', '/dev/ptmx & devpts (/dev/pts/N)'],
        },
        {
          id: 'job-control-pgid-sigwinch-debugging',
          title: 'Foreground PGID Job Control, SIGWINCH & Production Terminal Hangs',
          subtitle: 'How Unix multiplexes multiple pipelines on one TTY — and how orphaned PGIDs or stale termios hang production apps',
          tag: 'Internals · Job Control & Ops',
          fragments: 2,
          takeaway:
            'Every controlling TTY tracks one foreground Process Group ID (tty->pgrp); signals (SIGINT, SIGTSTP, SIGWINCH) target only tty->pgrp, while background reads trigger SIGTTIN and master-close sends SIGHUP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Sessions, Process Groups &amp; <code>tty-&gt;pgrp</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <strong>1. Foreground vs. Background:</strong> Shell puts <code>cmd1 | cmd2</code> in a new{' '}
                        <code>PGID</code> and calls <code>tcsetpgrp(0, pgid)</code>. Only that <code>PGID</code> gets{' '}
                        <code>SIGINT</code> (<code>Ctrl-C</code>), <code>SIGTSTP</code> (<code>Ctrl-Z</code>), and{' '}
                        <code>SIGWINCH</code>.
                      </div>
                      <div>
                        <strong>2. Background Guards:</strong> If a background job tries <code>read()</code> from the
                        TTY, the kernel suspends it with <code>SIGTTIN</code>; if <code>TOSTOP</code> is set, background{' '}
                        <code>write()</code> triggers <code>SIGTTOU</code> (which silently hangs background jobs!).
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3 Real Production TTY/PTY Failure Modes
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div>
                        <strong>A. Hung <code>docker exec -it</code> on Resize:</strong> Line wrapping garbles prompts
                        when <code>COLUMNS/ROWS</code> mismatch <code>TIOCGWINSZ</code> (fix: <code>eval $(resize)</code>{' '}
                        or send <code>SIGWINCH</code>).
                      </div>
                      <div>
                        <strong>B. Deadlock on Un-Drained PTY Master:</strong> If a parent process opens a PTY pair but
                        stops reading the master fd, the slave&rsquo;s 4 KiB <code>n_tty</code> output buffer fills and{' '}
                        <code>write(1)</code> blocks inside the child!
                      </div>
                      <div>
                        <strong>C. Dropped SSH / Master Close:</strong> Closing PTY master triggers{' '}
                        <code>SIGHUP</code> to the foreground/session processes; use <code>nohup</code> or{' '}
                        <code>setsid</code> to detach daemons cleanly.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="Diagnosing Termios Mode, Window Size & Foreground PGID"
                filename="tty-debug.sh"
                language="bash"
                code={`# 1. Inspect current TTY device, rows/cols, and termios flags
tty                                    # e.g. /dev/pts/3
stty -a < /dev/pts/3                   # Check icanon, echo, isig, opost, tostop, rows 42; columns 160

# 2. Check session ID (SID), process group (PGID), and foreground TTY PGID (TPGID)
ps -eo pid,ppid,pgid,sid,tpgid,tty,stat,comm

# 3. Recover a wedged terminal after a TUI crash left raw mode active
stty sane                              # Or: printf '\\033c' ; tput reset`}
                steps={[
                  {
                    title: 'Verify TTY device & termios flags',
                    lines: [1, 2, 3],
                    tag: 'termios',
                    explanation:
                      'stty -a prints exact kernel struct termios bits: look for -icanon/-echo (stuck in raw mode), -isig (Ctrl-C ignored), or tostop (background write triggers SIGTTOU).',
                  },
                  {
                    title: 'Compare PGID vs TPGID in ps',
                    lines: [5, 6],
                    tag: 'Job Control',
                    explanation:
                      'In ps output, TPGID is the controlling TTY’s foreground process group. Processes where PGID == TPGID receive Ctrl-C and terminal input; STAT shows "+" for foreground.',
                  },
                  {
                    title: 'Restore canonical mode safely',
                    lines: [8, 9],
                    tag: 'Recovery',
                    explanation:
                      'stty sane restores ICANON, ECHO, ISIG, and OPOST via ioctl(TCSETS) so the kernel n_tty discipline resumes normal line editing.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Why `SIGTTOU` Surprises Daemon Authors">
                By default on Linux, background jobs can <code>write()</code> to a TTY unless <code>stty tostop</code>{' '}
                is set—<strong>except</strong> calling <code>tcsetattr()</code> or <code>tcsetpgrp()</code> from a
                background process <em>always</em> sends <code>SIGTTOU</code> unless the process masks/ignores{' '}
                <code>SIGTTOU</code>!
              </Callout>
            </>
          ),
          terms: ['Foreground Process Group (PGID)', 'SIGWINCH & SIGHUP'],
        },
        {
          id: 'check-tty-pty-job-control',
          title: 'Retrieval Check: TTY Line Disciplines, PTYs & Job Control',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'In interactive PTY sessions, raw mode on the outer client forwards Ctrl-C (0x03) unmodified to the PTY master so the inner n_tty line discipline raises SIGINT against the inner foreground PGID.',
          visual: (
            <CheckQuestion
              scenario="An engineer runs `ssh prod-host` and inside that remote session runs `vim /etc/hosts`. While in `vim`, they press `Ctrl-C`. Instead of killing `ssh` on their laptop or killing `vim` via SIGINT, `vim` displays `Type :qa! to exit`."
              prompt="Which exact combination of TTY/PTY state makes `Ctrl-C` reach `vim` as a raw byte rather than killing `ssh`?"
              options={[
                {
                  id: 'a',
                  label: 'Local `ssh` puts the laptop TTY into Raw mode (~ISIG) so 0x03 travels over TCP; on `prod-host`, `vim` ALSO puts the remote PTY slave into Raw mode (~ISIG) so remote `n_tty` passes 0x03 straight to `vim`',
                  detail: 'Only when ISIG=0 on BOTH the outer client TTY and inner PTY slave does 0x03 reach the TUI as data.',
                },
                {
                  id: 'b',
                  label: 'ssh catches SIGINT locally and serializes an ICMP control packet to vim’s pid',
                  detail: 'Signals do not travel as ICMP packets; if local ISIG were 1, ssh would handle SIGINT locally without forwarding 0x03.',
                },
                {
                  id: 'c',
                  label: 'devpts automatically disables ISIG for all processes whose argv[0] is vim',
                  detail: 'The kernel inspects struct termios bits, never argv[0].',
                },
                {
                  id: 'd',
                  label: 'vim moves itself to a background PGID so n_tty ignores VINTR',
                  detail: 'vim must stay in the foreground PGID to read keyboard input without triggering SIGTTIN.',
                },
              ]}
              correctId="a"
              explanation="Both hops must clear ISIG: the local `ssh` client puts the user's laptop TTY into Raw mode so Ctrl-C is sent as byte 0x03 over SSH instead of killing `ssh`. On the remote host, `vim` puts its `/dev/pts/N` PTY slave into Raw mode so the remote kernel `n_tty` delivers 0x03 to `vim`'s read() rather than raising SIGINT."
            />
          ),
          notes: (
            <p>
              Compare that to running <code>sleep 60</code> over <code>ssh</code>: <code>sleep</code> leaves the remote{' '}
              <code>/dev/pts/N</code> in Canonical mode (<code>ISIG=1</code>), so when <code>sshd</code> writes{' '}
              <code>0x03</code> to the remote PTY master, remote <code>n_tty</code> immediately sends{' '}
              <code>SIGINT</code> to <code>sleep</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
