import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function TuringMachineSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Single-tape Turing machine diagram with doubly infinite read/write tape, movable head, and finite control"
    >
      {/* Tape cells */}
      {['⊔', '0', '0', '1', '1', '⊔', '⊔', '⊔', '⊔'].map((ch, idx) => {
        const x = 92 + idx * 64;
        const isHead = idx === 1;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={36}
              width="62"
              height="48"
              rx="4"
              fill={isHead ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
              stroke={isHead ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={isHead ? 2.6 : 1.5}
            />
            <text
              x={x + 31}
              y={66}
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={ch === '⊔' ? 'var(--text-faint)' : 'var(--text)'}
            >
              {ch}
            </text>
          </g>
        );
      })}
      <text x="64" y="66" textAnchor="middle" fontSize="18" fill="var(--text-faint)">…</text>
      <text x="694" y="66" textAnchor="middle" fontSize="18" fill="var(--text-faint)">…</text>

      {/* Head pointer */}
      <polygon points="187,90 177,108 197,108" fill="var(--accent)" />
      <line x1="187" y1="108" x2="187" y2="128" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="275" y="114" fontSize="11" fontWeight="600" fill="var(--accent)">
        Read / Write head moves L or R (no bounds!)
      </text>

      {/* Finite control */}
      <rect x="115" y="128" width="530" height="66" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="2" />
      <text x="380" y="154" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        Finite State Control (Q) — Halts immediately on q_accept or q_reject
      </text>
      <text x="380" y="177" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        δ(q, read_sym) → (next_state, write_sym, L | R)   ·   may also loop forever!
      </text>
    </svg>
  );
}

function UtmEnumeratorSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Universal Turing Machine executing description of M and input w side-by-side with an Enumerator printing strings of language L"
    >
      {/* Left: UTM */}
      <rect x="16" y="18" width="352" height="170" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.8" />
      <text x="192" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Universal Turing Machine (UTM)
      </text>
      <rect x="44" y="58" width="296" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="192" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input: ⟨M, w⟩  (program + data!)
      </text>
      <line x1="192" y1="104" x2="192" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <rect x="64" y="126" width="256" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="192" y="151" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Simulates M on w step-by-step (stored-program CPU!)
      </text>

      {/* Right: Enumerator */}
      <rect x="392" y="18" width="352" height="170" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="568" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Enumerator Machine E
      </text>
      <rect x="424" y="58" width="160" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="504" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        TM + Work Tape
      </text>
      <text x="504" y="104" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        No input tape!
      </text>
      <line x1="586" y1="89" x2="626" y2="89" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="626,84 636,89 626,94" fill="var(--ok)" />
      <rect x="638" y="58" width="84" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="680" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Printer
      </text>
      <text x="680" y="100" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        w₁, w₂, …
      </text>
      <text x="568" y="156" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        Prints every w ∈ L eventually (may run forever)
      </text>
    </svg>
  );
}

export const turingMachineModelsTopic: Topic = {
  id: 'turing-machine-models',
  number: '4.1',
  title: 'Turing Machines, Multi-Tape, NTM, UTM & Enumerators',
  summary:
    'Lift every restriction on memory with a two-way read/write tape, trace {0ⁿ1ⁿ} directly, prove multi-tape and nondeterministic variants add zero extra computability, and introduce the Universal TM and Enumerators.',
  status: 'ready',
  sections: [
    {
      id: 'tm-anatomy-7tuple',
      number: '4.1',
      title: 'Anatomy of a Turing Machine & Formal 7-Tuple',
      depth: 'concept',
      summary: 'Meet the mathematical model behind every modern CPU — finite rules plus unbounded scratch memory.',
      terms: ['Turing Machine', '7-tuple', 'Tape alphabet Γ', 'Decidable vs recognizable', 'Halting'],
      slides: [
        {
          id: 'toc-04-tm-primer',
          title: 'Why an Unbounded Read/Write Tape Changes Everything',
          subtitle: 'DFAs have O(1) memory. PDAs have LIFO-only memory. Turing Machines can read, write, and move anywhere!',
          tag: 'Primer',
          fragments: 1,
          takeaway: 'A TM introduces a third possible outcome besides accept and reject: looping forever!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal 7-Tuple Deterministic Turing Machine</div>
                <MathFormula display tex={'M = (Q,\\; \\Sigma,\\; \\Gamma,\\; \\delta,\\; q_0,\\; q_{\\text{accept}},\\; q_{\\text{reject}})'} />
                <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                  <div className="kv-row">
                    <strong className="mono">Σ ⊂ Γ</strong>
                    <span>Input alphabet <span className="mono">Σ</span> sits strictly inside tape alphabet <span className="mono">Γ</span>, which includes blank symbol <span className="mono">⊔ ∉ Σ</span>.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">δ : Q × Γ → Q × Γ × {'{L, R}'}</strong>
                    <span>Read symbol under head → transition state, overwrite cell, move Left or Right by 1.</span>
                  </div>
                  <div className="kv-row">
                    <strong className="mono">q_acc ≠ q_rej</strong>
                    <span>Halt states take effect immediately (no further transitions).</span>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Turing-Recognizable (RE)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Accepts every <span className="mono">w ∈ L</span>; on <span className="mono">w ∉ L</span>, may
                      either reject <em>or loop forever</em>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Turing-Decidable (Recursive)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <strong>Always halts</strong> on every input — accepts <span className="mono">w ∈ L</span> and
                      explicitly rejects <span className="mono">w ∉ L</span>!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That distinction — <strong>decidable</strong> (always halts) vs. <strong>recognizable</strong> (halts on
              YES, may loop on NO) — is the single most important concept in Chapters 4 and 5! Remember: every real
              algorithm you hope will finish on bad input must be a <em>decider</em>.
            </p>
          ),
        },
        {
          id: 'toc-04-tm-svg',
          title: 'Visualizing the Single-Tape Turing Machine',
          subtitle: 'Input sits in cells 0…n−1; every other cell starts filled with blank symbol ⊔.',
          tag: 'Visual Guide',
          visual: <TuringMachineSvg />,
          notes: (
            <p>
              Alan Turing introduced this model in <strong>1936</strong> — nine years before the first stored-program
              electronic computer existed! Despite its astonishing simplicity, every C++, Rust, Python, or GPU kernel
              ever written can be simulated step-by-step on this exact diagram.
            </p>
          ),
        },
        {
          id: 'toc-04-tm-trace',
          title: 'Worked Trace: TM Deciding "01" Inside {0ⁿ1ⁿ}',
          subtitle: 'Cross off one 0 with X, scan right to cross off one 1 with Y, bounce back, repeat!',
          tag: 'Trace',
          visual: (
            <StateTrace
              title='Single-Tape TM deciding w = "01" ∈ {0ⁿ1ⁿ}'
              columns={['TM Register', 'Value', 'Change']}
              steps={[
                { label: 'Start', summary: 'Head at cell 0 reading 0 in state q0.', state: { 'Tape': '[0] 1 ⊔', 'State': 'q0', 'Last Action': 'initial' } },
                { label: 'Mark X', summary: 'Overwrite 0 → X, move Right, seek a 1 (q1).', state: { 'Tape': 'X [1] ⊔', 'State': 'q1', 'Last Action': 'write X, R' } },
                { label: 'Mark Y', summary: 'Overwrite 1 → Y, move Left, bounce back to X (q2).', state: { 'Tape': '[X] Y ⊔', 'State': 'q2', 'Last Action': 'write Y, L' } },
                { label: 'Restart q0', summary: 'Found X, step Right onto Y in q0.', state: { 'Tape': 'X [Y] ⊔', 'State': 'q0', 'Last Action': 'keep X, R' } },
                { label: 'Verify tail', summary: 'No unmarked 0 left — scan remaining Ys in q3.', state: { 'Tape': 'X Y [⊔]', 'State': 'q3', 'Last Action': 'keep Y, R' } },
                { label: 'Accept!', summary: 'Hit blank ⊔ with zero stray 0s or 1s → HALT ACCEPT!', status: 'ok', state: { 'Tape': 'X Y [⊔]', 'State': 'q_accept', 'Last Action': 'ACCEPT ★' } },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how easily the <em>exact same</em> cross-off strategy extends to{' '}
              <span className="mono">{'{aⁿbⁿcⁿ}'}</span> (impossible for any PDA!): mark <span className="mono">a → X</span>,{' '}
              <span className="mono">b → Y</span>, <span className="mono">c → Z</span>, bounce back, repeat!
            </p>
          ),
        },
        {
          id: 'toc-04-check-tm',
          title: 'Quick Check: Deciders vs. Recognizers',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which statement correctly distinguishes Turing-decidable languages from Turing-recognizable languages?"
              options={[
                { id: 'a', label: 'A recognizer uses less tape than a decider.' },
                { id: 'b', label: 'Every Turing-recognizable language is decidable.' },
                { id: 'c', label: 'Only nondeterministic TMs can be recognizers.' },
                { id: 'd', label: 'A decider always halts on every input string; a recognizer is allowed to loop forever on strings NOT in L.' },
              ]}
              correctId="d"
              explanation="Every decider halts (accept or reject) on all w ∈ Σ*. A recognizer only guarantees halting with ACCEPT when w ∈ L; on w ∉ L, it may loop indefinitely. (In Chapter 5, the Halting Problem A_TM proves Recognizable strictly contains Decidable!)"
            />
          ),
          notes: (
            <p>
              Keep this crisp slogan in mind: <em>Recognizable = semi-decidable</em> (you can verify YES in finite time,
              but NO might run forever).
            </p>
          ),
        },
      ],
    },
    {
      id: 'tm-variants-utm-enumerator',
      number: '4.2',
      title: 'Multi-Tape DTMs, NTMs, Universal TM & Enumerators',
      depth: 'mechanism',
      summary: 'Every reasonable Turing machine enhancement simulates cleanly on a plain single-tape DTM — with polynomial or exponential time overhead only.',
      terms: ['Multi-tape TM', 'NTM', 'Universal TM', 'Enumerator', 'Dovetailing'],
      slides: [
        {
          id: 'toc-04-variants-equiv',
          title: 'Robustness Theorem: Multi-Tape & Nondeterministic TMs Add ZERO Extra Computability!',
          subtitle: 'Time complexity changes (O(t²) or O(cᵗ)), yet the set of recognizable/decidable languages stays identical.',
          tag: 'Equivalence',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">k-Tape TM → 1-Tape TM: O(t²) Time</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Pack all <span className="mono">k</span> tapes sequentially on 1 tape separated by{' '}
                  <span className="mono">#</span>, dotting each virtual head symbol (<span className="mono">0̇</span>).
                  Each simulated step scans the full active span (<span className="mono">O(t)</span>) to read all{' '}
                  <span className="mono">k</span> dots, then scans again to update ⇒{' '}
                  <strong>t steps take O(t²) single-tape steps!</strong>
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">NTM → Deterministic 3-Tape TM: BFS!</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <strong>Critical warning:</strong> NEVER use DFS on an NTM — one infinite branch hides an accepting
                  path! Instead use <strong>Breadth-First Search</strong> over branch-choice strings on tape 3, simulating
                  each node on tape 2 from original input on tape 1. Halts and accepts iff <em>any</em> branch accepts!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the astonishing contrast across the hierarchy! Adding nondeterminism to a <strong>DFA</strong>:
              same languages, <span className="mono">2ⁿ</span> states. Adding nondeterminism to a <strong>PDA</strong>:
              <em>strictly more languages</em> (<span className="mono">DCFL ⊊ CFL</span>). Adding nondeterminism to a{' '}
              <strong>Turing Machine</strong>: <em>same languages again</em> — though whether it makes polynomial-time
              faster is the million-dollar <strong>P vs. NP</strong> question!
            </p>
          ),
        },
        {
          id: 'toc-04-utm-enumerator-svg',
          title: 'The Universal Turing Machine & Enumerators',
          subtitle: 'Code IS data: one single fixed machine can simulate ANY other Turing Machine given its encoding ⟨M⟩.',
          tag: 'Visual Guide',
          visual: <UtmEnumeratorSvg />,
          notes: (
            <p>
              Turing&apos;s <strong>Universal TM</strong> is the theoretical blueprint for every general-purpose computer
              ever built (von Neumann stored-program architecture). Instead of soldering new hardware for each task, you
              feed a description <span className="mono">⟨M⟩</span> and input <span className="mono">w</span> into one
              universal interpreter!
            </p>
          ),
        },
        {
          id: 'toc-04-enumerator-proof',
          title: 'Theorem: L Is Turing-Recognizable ⇔ Some Enumerator Prints L',
          subtitle: 'Why naïve sequential testing fails — and how dovetailing saves the proof!',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Recognizable ⇔ Enumerable (Sipser Theorem 3.21)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '(⇐) Enumerator E ⇒ Recognizer M',
                  tex: 'M(w): \\text{run } E;\\; \\text{whenever } E \\text{ prints } s, \\text{ if } s = w \\text{ ACCEPT}',
                  note: 'If w ∈ L, E eventually prints w and M halts & accepts. If w ∉ L, M waits forever (valid for a recognizer!).',
                },
                {
                  label: '(⇒) Naïve trap to avoid',
                  tex: '\\text{Loop } s_1, s_2, \\dots: \\text{ run } M(s_i) \\text{ to completion} \\quad \\text{(BUG!)}',
                  note: 'If M(s₁) loops forever, E gets stuck forever and NEVER prints s₂, s₃, …!',
                },
                {
                  label: 'Fix: Dovetailing (diagonal time-sharing)',
                  tex: '\\text{For } i = 1, 2, 3, \\dots: \\text{ run } M(s_1), \\dots, M(s_i) \\text{ for } i \\text{ steps each}',
                  note: 'Every string s_k eventually gets unbounded execution time without any looping string starving the others!',
                },
                {
                  label: 'Print newly accepted strings',
                  tex: '\\text{If } M(s_j) \\text{ accepts within } i \\text{ steps, print } s_j',
                  note: 'Every w ∈ L is accepted in some finite T steps, so E prints w no later than round max(j, T)!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Dovetailing</strong> is literally the theoretical ancestor of preemptive OS time-slicing! Remember
              that proof pattern — we will use it again whenever running infinitely many semi-deciders in parallel.
            </p>
          ),
        },
        {
          id: 'toc-04-check-dovetail',
          title: 'Quick Check: Simulating a Nondeterministic TM',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="When simulating a Nondeterministic Turing Machine (NTM) on a deterministic 3-tape TM, why MUST the simulator use Breadth-First Search (BFS) rather than Depth-First Search (DFS)?"
              options={[
                { id: 'a', label: 'Because DFS may dive down an infinite rejecting/looping branch and never visit a shallow accepting branch!' },
                { id: 'b', label: 'Because BFS uses strictly less tape memory than DFS.' },
                { id: 'c', label: 'Because an NTM only allows left-to-right head movement.' },
                { id: 'd', label: 'Because BFS runs in polynomial time on every NTM.' },
              ]}
              correctId="a"
              explanation="An NTM accepts if ANY finite branch reaches q_accept — even if another branch runs forever! DFS would get trapped forever in an infinite non-accepting branch, whereas BFS explores every depth level d = 1, 2, 3, … completely and is guaranteed to find any finite accepting path."
            />
          ),
          notes: (
            <p>
              DFS would only be safe if every branch of the NTM were guaranteed to halt — which is not true for general
              recognizers!
            </p>
          ),
        },
      ],
    },
  ],
};
