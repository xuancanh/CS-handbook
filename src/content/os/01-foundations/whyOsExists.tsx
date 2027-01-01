import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';

function BareMetalSvg() {
  return (
    <svg
      viewBox="0 0 780 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto 0.65rem' }}
      role="img"
      aria-label="A single program running directly on CPU (Program Counter fetch-decode-execute loop), RAM (flat byte array), and Disk (persistent storage across power-off) with no OS needed"
    >
      <rect x="230" y="12" width="320" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="390" y="36" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        One Single Program
      </text>
      <text x="390" y="54" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
        Owns the entire computer exclusively
      </text>

      {/* Arrows down */}
      <line x1="295" y1="66" x2="136" y2="114" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="390" y1="66" x2="390" y2="114" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="485" y1="66" x2="644" y2="114" stroke="var(--border-strong)" strokeWidth="2" />

      {/* CPU */}
      <rect x="18" y="116" width="236" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="136" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        CPU (Processor)
      </text>
      <text x="136" y="161" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--text-secondary)">
        Instruction loop via Program Counter
      </text>
      <text x="136" y="181" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Fetch → Decode → Execute
      </text>
      <text x="136" y="203" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Advances PC to next instruction
      </text>

      {/* RAM */}
      <rect x="272" y="116" width="236" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        RAM (Memory)
      </text>
      <text x="390" y="161" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--text-secondary)">
        Flat byte array: RAM[0x0000..0xFFFF]
      </text>
      <text x="390" y="181" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Holds active code &amp; variables
      </text>
      <text x="390" y="203" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Fast, volatile (wiped on power-off)
      </text>

      {/* Disk */}
      <rect x="526" y="116" width="236" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="644" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Disk / SSD
      </text>
      <text x="644" y="161" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--text-secondary)">
        Persistent blocks across power-off
      </text>
      <text x="644" y="181" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Numbered raw storage blocks
      </text>
      <text x="644" y="203" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Slow, non-volatile (survives reboot)
      </text>
    </svg>
  );
}

function TwoProgramsCollideSvg() {
  return (
    <svg
      viewBox="0 0 760 148"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto 0.65rem' }}
      role="img"
      aria-label="Program A and Program B colliding directly over raw CPU, shared RAM, and raw Disk blocks without an OS referee"
    >
      {/* Program A */}
      <rect x="70" y="8" width="210" height="42" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="175" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Program A (Buggy / Untrusted)
      </text>
      <text x="175" y="42" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Same raw hardware access as B
      </text>

      {/* Program B */}
      <rect x="480" y="8" width="210" height="42" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="585" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Program B (Innocent App)
      </text>
      <text x="585" y="42" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Cannot stop A from interfering
      </text>

      {/* No referee badge in middle */}
      <rect x="306" y="14" width="148" height="30" rx="15" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="380" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        No Hardware Referee
      </text>

      {/* Collision lines */}
      <line x1="145" y1="50" x2="120" y2="92" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="510" y1="50" x2="155" y2="92" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />

      <line x1="190" y1="50" x2="362" y2="92" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="560" y1="50" x2="398" y2="92" stroke="var(--accent)" strokeWidth="1.5" />

      <line x1="235" y1="50" x2="602" y2="92" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="615" y1="50" x2="638" y2="92" stroke="var(--accent)" strokeWidth="1.5" />

      {/* CPU box */}
      <rect x="30" y="94" width="210" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="135" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        CPU: Locked by A’s Loop
      </text>
      <text x="135" y="131" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        B is starved forever
      </text>

      {/* RAM box */}
      <rect x="275" y="94" width="210" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="380" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        RAM: Overwrite @ 0x1000
      </text>
      <text x="380" y="131" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        A clobbers B’s byte slot #4096
      </text>

      {/* Disk box */}
      <rect x="520" y="94" width="210" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="625" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Disk: Clashing Block #42
      </text>
      <text x="625" y="131" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Both overwrite raw storage blocks
      </text>
    </svg>
  );
}

export const whyOsExistsTopic: Topic = {
  id: 'why-os-exists',
  number: '1.1',
  title: 'Why an Operating System Exists',
  summary:
    'Start from bare hardware (CPU, RAM, Disk), see the exact three things that break when two programs share a machine, and meet the three core illusions an OS provides.',
  status: 'ready',
  sections: [
    {
      id: 'from-bare-metal-to-os',
      number: '1.1.1',
      title: 'Sharing Hardware Safely: Three Problems, Three Illusions',
      depth: 'concept',
      summary:
        'Why a single-program device needs no OS, what fails when two programs run together, and how an OS acts as a trusted referee.',
      prerequisites: ['Basic programming (variables, loops, functions)', 'Basic computer parts (CPU, RAM, Disk)'],
      terms: ['Operating System', 'Virtual CPU', 'Virtual Memory', 'Files', 'isolation', 'sharing'],
      slides: [
        {
          id: 'one-program-bare-metal',
          title: 'Start Simple: One Program on Bare Hardware',
          subtitle: 'If a computer ever runs only one fixed program, you do not need an Operating System at all.',
          tag: 'Starting Point',
          takeaway: 'With only one program on the machine, there is nobody to conflict with — direct hardware access works fine.',
          visual: (
            <div>
              <BareMetalSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. CPU: The Instruction Loop
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    A CPU has no idea what a “program” is. It endlessly repeats one loop using its{' '}
                    <strong>Program Counter (PC)</strong>: <strong>fetch</strong> the next instruction from RAM,{' '}
                    <strong>decode</strong> the operation, <strong>execute</strong> it, and step the PC forward.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. RAM: A Flat Byte Array
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    RAM is one giant numbered byte array (<code>RAM[0x0000..0xFFFF]...</code> in hexadecimal). Both
                    your machine instructions and active variables sit here for nanosecond access — but everything in
                    RAM vanishes when power shuts off.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Disk / SSD: Persistence
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Disks and SSDs store data as numbered raw blocks that <strong>persist across power-off</strong>.
                    Because storage is orders of magnitude slower than RAM, code and data are loaded into RAM before
                    the CPU executes them.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['bare metal', 'CPU', 'Program Counter', 'RAM', 'Disk'],
          notes: (
            <>
              <p>
                A simple microcontroller inside a microwave oven or thermostat runs a single fixed program forever.
                Because no other program exists on the chip, direct control over all three hardware boxes works cleanly:
              </p>
              <ul>
                <li>
                  <strong>CPU box:</strong> The processor simply follows its hardware instruction loop — reading the{' '}
                  <strong>Program Counter (PC)</strong>, fetching the instruction at that address, decoding it,
                  executing it, and advancing the PC. With only one program, the CPU never needs to be paused or
                  shared.
                </li>
                <li>
                  <strong>RAM box:</strong> Memory is a flat, byte-addressed array (conceptually{' '}
                  <code>RAM[0x0000..0xFFFF]...</code>). That single program can place its instructions and variables at
                  any raw byte addresses it wants because nothing else occupies RAM (though everything in RAM is
                  volatile and disappears on power-off).
                </li>
                <li>
                  <strong>Disk / SSD box:</strong> Storage keeps data intact across power-off as raw numbered blocks.
                  A sole program can read or overwrite any block directly without worrying about corrupting another
                  application’s data.
                </li>
              </ul>
              <p>
                The need for an Operating System appears the exact moment you want one computer to run{' '}
                <strong>multiple programs safely at the same time</strong> — for example, a web browser, a code
                editor, and a database on the same laptop or server.
              </p>
            </>
          ),
        },
        {
          id: 'two-programs-break',
          title: 'Now Run Two Programs — Three Things Break Immediately',
          subtitle: 'Step through what goes wrong when Program A and Program B share raw hardware with no referee.',
          tag: 'The Problem',
          fragments: 2,
          takeaway: 'Without hardware-enforced isolation, two programs sharing raw hardware freeze the CPU, corrupt RAM, and scramble disk — and a plain helper library cannot stop a buggy or rogue program from bypassing it.',
          visual: (
            <div>
              <TwoProgramsCollideSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. CPU Freeze
                    </div>
                    <div className="mono" style={{ padding: '0.35rem 0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.4rem' }}>
                      while (true) &#123; &#125;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Program A keeps the CPU forever. Program B never gets a turn — the whole computer freezes.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Memory Collision
                    </div>
                    <div className="mono" style={{ padding: '0.35rem 0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.4rem' }}>
                      RAM[0x1000] = 0  // slot #4096
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      A stray pointer (a bug writing to a wrong raw address like hex <code>0x1000</code>) silently
                      corrupts or steals Program B’s variables.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Disk Chaos
                    </div>
                    <div className="mono" style={{ padding: '0.35rem 0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.4rem' }}>
                      Both write Block #42 at once
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Without coordination, Program A overwrites Program B’s database — and every app needs custom
                      code for every SSD model.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                style={{
                  marginTop: '0.6rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Why not just share a helper library?</strong> A library runs with the{' '}
                <em>exact same permissions</em> as Program A — buggy or malicious code can simply skip the library
                and touch hardware directly.
              </div>
            </div>
          ),
          terms: ['CPU freeze', 'memory collision', 'disk corruption', 'hex address', 'stray pointer'],
          notes: (
            <>
              <p>
                Notice that these three failures map directly to the three physical resources of a computer:
                <strong> CPU</strong>, <strong>RAM</strong>, and <strong>Disk</strong>.
              </p>
              <p>
                <strong>Quick refresher for high-level language engineers (Go, Java, Python):</strong> Under the hood,
                RAM is a giant flat array of numbered byte slots, usually written in base-16 hexadecimal (for
                example, <code>0x1000</code> = byte slot 4,096). A <strong>stray pointer</strong> is a bug (such as an
                out-of-bounds array write in C/C++ or unsafe code) that computes the wrong numeric address and writes
                directly over another program’s data.
              </p>
              <p>
                Could we solve this by linking a helper library into both Program A and Program B?{' '}
                <strong>No.</strong> A library runs inside the caller’s trust boundary with the exact same permissions
                as the program itself. A buggy or malicious Program A can simply ignore the library, skip its checks,
                loop forever, or write directly to Program B’s RAM addresses.
              </p>
            </>
          ),
        },
        {
          id: 'three-core-illusions',
          title: 'Enter the Operating System: Three Clean Illusions',
          subtitle: 'An OS sits between hardware and programs as one trusted referee, turning messy shared hardware into three simple abstractions.',
          tag: 'Mental Model',
          fragments: 2,
          takeaway: 'Every OS solves the same core problems: Virtual CPU (sharing time), Virtual Memory (private RAM), Files (organized storage) — plus Concurrency across multi-core CPUs.',
          visual: (
            <div>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Virtual CPU
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.85rem', color: 'var(--text)' }}>
                      <strong>The Illusion:</strong> Each program feels like it has its own private CPU.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <strong>How:</strong> The OS rapidly switches the physical CPU between programs many times per
                      second (covered in <strong>Chapters 2 &amp; 3</strong>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Virtual Memory
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.85rem', color: 'var(--text)' }}>
                      <strong>The Illusion:</strong> Each program sees its own private linear address space (with
                      address <code>0</code> deliberately unmapped to catch <code>NULL</code> bugs).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <strong>How:</strong> The OS maps each program’s addresses to isolated physical RAM and blocks
                      any attempt to touch another program’s memory (<strong>Chapter 4</strong>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Files &amp; Folders
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.85rem', color: 'var(--text)' }}>
                      <strong>The Illusion:</strong> Named files (<code>report.txt</code>) instead of raw disk block numbers.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <strong>How:</strong> The OS manages disk space, permissions, and safe saving across crashes
                      (<strong>Chapter 6</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                style={{
                  marginTop: '0.7rem',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--teal-soft)',
                  border: '1px solid var(--teal-border)',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--teal)' }}>4th Pillar on Modern Hardware — Multi-Core Concurrency (Chapter 5):</strong>{' '}
                Modern servers pack dozens of CPU cores running truly in parallel. Coordinating threads and kernel
                data structures simultaneously across cores without race conditions is the fourth foundational job of
                every OS.
              </div>
            </div>
          ),
          terms: ['Virtual CPU', 'Virtual Memory', 'Files', 'abstraction', 'multi-core concurrency'],
          notes: (
            <>
              <p>
                This framing — <strong>Virtualizing the CPU</strong>, <strong>Virtualizing Memory</strong>, and{' '}
                <strong>Persisting Data (Files)</strong> — is the classic skeleton of an Operating System. Notice also
                why Virtual Memory leaves address <code>0</code> unmapped: when a program accidentally follows a{' '}
                <code>NULL</code> (zero) pointer, hardware catches it immediately as a fault instead of silently
                corrupting valid data (which you will watch happen in Topic 1.2).
              </p>
              <p>
                <strong>Modern multi-core reality:</strong> Every laptop and cloud server today has many physical CPU
                cores executing instructions simultaneously, not just one core switching rapidly between tasks.
                Keeping both multi-threaded user applications and the OS kernel itself free of data races across
                dozens of cores introduces <strong>Concurrency</strong> as the fourth major OS pillar (Chapter 5).
              </p>
              <Callout kind="invariant" title="Two Jobs in One">
                Notice the OS plays two roles at once: it is a <strong>provider of clean abstractions</strong>{' '}
                (so programmers write <code>open("notes.txt")</code> instead of managing raw disk blocks) and a{' '}
                <strong>strict security referee</strong> (so one crashing or malicious app cannot ruin the rest
                of the computer).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Operating Systems: Three Easy Pieces (OSTEP)',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
              note: 'Classic introduction to CPU virtualization, memory virtualization, concurrency, and persistence.',
            },
          ],
        },
        {
          id: 'why-os-check',
          title: 'Quick Check: Why Can’t a Normal Library Replace an OS?',
          subtitle: 'Lock in the core idea before seeing how the CPU hardware enforces isolation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Suppose a team decides to skip an Operating System and instead links a shared C library called safe_share.lib into both Program A and Program B."
              prompt="Why does a shared library fail to isolate Program A from Program B?"
              options={[
                {
                  id: 'a',
                  label: 'It shares the program’s privilege level, so Program A can overwrite B’s RAM',
                  detail: 'Nothing in hardware prevents Program A from ignoring the library’s rules',
                },
                {
                  id: 'b',
                  label: 'Shared C libraries are limited to arithmetic and cannot invoke RAM or disk',
                  detail: 'Libraries run with full user-space access to the calling process’s memory',
                },
                {
                  id: 'c',
                  label: 'Two distinct programs cannot dynamically link the same library on one host',
                  detail: 'Multiple processes routinely share read-only library code',
                },
                {
                  id: 'd',
                  label: 'Library function calls add 100× more trap overhead than OS system calls',
                  detail: 'Normal function calls run in nanoseconds without trapping',
                },
              ]}
              correctId="a"
              explanation="Libraries live inside the caller’s own trust boundary. A buggy pointer or malicious instruction in Program A can completely ignore safe_share.lib and overwrite Program B’s memory or hog the CPU. True isolation requires a higher-privilege OS backed by CPU hardware enforcement — which is exactly what Topic 1.2 explains next."
            />
          ),
          terms: ['library vs OS', 'isolation'],
          notes: (
            <p>
              A shared library like <code>safe_share.lib</code> runs inside the calling program’s own trust boundary,
              so nothing prevents a buggy pointer or malicious instruction in Program A from bypassing its checks and
              clobbering RAM, hogging the CPU, or scrambling Disk blocks. Because software conventions alone cannot
              contain untrusted code, safe multi-program sharing requires a trusted OS referee backed directly by
              silicon. That motivates the very next topic: <strong>User Mode vs. Kernel Mode</strong> in CPU hardware.
            </p>
          ),
        },
      ],
    },
  ],
};
