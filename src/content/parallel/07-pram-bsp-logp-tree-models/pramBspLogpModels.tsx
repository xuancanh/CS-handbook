import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function PramHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PRAM memory access hierarchy comparing EREW, CREW, and CRCW (Common, Arbitrary, Priority) concurrent write rules"
    >
      {/* Left: EREW vs CREW */}
      <rect x="12" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="140" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. EREW &amp; CREW PRAM
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        No two processors may write same cell
      </text>

      {['P₀', 'P₁', 'P₂', 'P₃'].map((p, i) => (
        <g key={p}>
          <rect x={32 + i * 56} y="64" width="44" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={54 + i * 56} y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {p}
          </text>
          <line x1={54 + i * 56} y1="88" x2={54 + i * 56} y2="122" stroke="var(--accent)" strokeWidth="1.3" />
          <rect x={32 + i * 56} y="122" width="44" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={54 + i * 56} y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            M[{i}]
          </text>
        </g>
      ))}
      <rect x="26" y="158" width="228" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="177" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        EREW: Exclusive Read &amp; Write
      </text>
      <text x="140" y="194" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        CREW: Broadcast Read OK, Write Exclusive
      </text>

      {/* Middle: CRCW Rules */}
      <rect x="282" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. CRCW Write Conflict Rules
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        P₀ writes 7, P₁ writes 7, P₂ writes 3 → M[0]
      </text>

      {[
        { title: 'Common', desc: 'Legal ONLY if all values match (else undefined)', color: 'var(--warn)', y: 62 },
        { title: 'Arbitrary', desc: 'One winner chosen non-deterministically (3 or 7)', color: 'var(--accent)', y: 112 },
        { title: 'Priority', desc: 'Lowest processor index wins (P₀ → 7)', color: 'var(--ok)', y: 162 },
      ].map((row) => (
        <g key={row.title}>
          <rect x="298" y={row.y} width="224" height="40" rx="6" fill="var(--bg-subtle)" stroke={row.color} strokeWidth="1.3" />
          <text x="310" y={row.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.title} CRCW
          </text>
          <text x="310" y={row.y + 31} fontSize="8.5" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}

      {/* Right: Strict Separation */}
      <rect x="552" y="10" width="256" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Strict Power Separation
      </text>
      <text x="680" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        n-Input Boolean OR Lower vs. Upper Bound
      </text>

      <rect x="568" y="64" width="224" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="680" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        EREW / CREW: Ω(log n) steps
      </text>
      <text x="680" y="101" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Cook–Dwork–Reischuk (1986) lower bound
      </text>
      <text x="680" y="114" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Each cell learns ≤1 bit of fan-in per step
      </text>

      <rect x="568" y="134" width="224" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="154" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Common CRCW: O(1) = 1 step
      </text>
      <text x="680" y="171" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Every Pᵢ with x[i]=1 writes 1 to M[0]
      </text>
      <text x="680" y="187" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Priority ≥ Arbitrary ≥ Common &gt; CREW &gt; EREW
      </text>
    </svg>
  );
}

function BspVsLoggpSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Valiant BSP superstep phases compared to Culler and Alexandrov LogP/LogGP message pipeline parameters L, o, g, G, P"
    >
      {/* Left: Valiant BSP Superstep */}
      <rect x="12" y="10" width="392" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Valiant BSP Superstep: Wᵢ = wᵢ + hᵢ·g + l
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Coarse-grained asynchronous compute separated by global barriers
      </text>

      {[0, 1, 2].map((p) => {
        const y = 66 + p * 34;
        const wLen = p === 1 ? 132 : p === 0 ? 104 : 88;
        return (
          <g key={`bsp-p-${p}`}>
            <text x="28" y={y + 16} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              P{p}
            </text>
            <rect x="54" y={y} width={wLen} height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={54 + wLen / 2} y={y + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              local w
            </text>
            <rect x="198" y={y} width="96" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x="246" y={y + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              h-rel (h·g)
            </text>
          </g>
        );
      })}
      {/* Global Barrier l */}
      <rect x="304" y="62" width="40" height="96" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="324" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sync
      </text>
      <text x="324" y="121" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (l)
      </text>
      <text x="372" y="114" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Step i+1 →
      </text>
      <text x="208" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Slackness wᵢ ≫ hᵢ·g + l amortizes global barrier l
      </text>

      {/* Right: LogGP Pipeline */}
      <rect x="416" y="10" width="392" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="432" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Culler LogP + Alexandrov LogGP Pipeline
      </text>
      <text x="432" y="48" fontSize="9.1" fill="var(--text-muted)">
        Removes lockstep barrier; models CPU overhead, latency &amp; bulk gap
      </text>

      {/* Sender */}
      <text x="432" y="84" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sender P₀
      </text>
      <rect x="502" y="68" width="54" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="529" y="83" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        o (send)
      </text>
      <rect x="558" y="68" width="84" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="600" y="83" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (m−1)·G bulk
      </text>

      {/* Wire Latency L */}
      <line x1="556" y1="90" x2="640" y2="132" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="576" y="118" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        L (wire)
      </text>

      {/* Receiver */}
      <text x="432" y="148" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Recv P₁
      </text>
      <rect x="640" y="132" width="84" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="682" y="147" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        payload arrives
      </text>
      <rect x="726" y="132" width="54" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="753" y="147" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        o (recv)
      </text>

      <rect x="432" y="168" width="360" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="184" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T(m bytes) = 2o + L + (m − 1)G   (min gap g between msgs)
      </text>
      <text x="612" y="198" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        CPU free to compute during L once o finishes!
      </text>
    </svg>
  );
}

export const pramBspLogpModelsTopic: Topic = {
  id: 'pram-bsp-logp-models',
  number: '3.1',
  title: 'Formal Parallel Machine Models: PRAM, BSP & LogP/LogGP',
  summary:
    'Bridge ideal shared-memory algorithm theory and physical hardware fabrics: PRAM memory conflict rules (EREW, CREW, CRCW Common/Arbitrary/Priority), Cook–Dwork–Reischuk lower bounds, Brent’s PRAM simulation, NC vs. P-completeness (Circuit Value Problem), Valiant’s Bulk Synchronous Parallel (BSP) supersteps, and Culler’s LogP/LogGP analytical barrier predictions.',
  status: 'ready',
  sections: [
    {
      id: 'pram-hierarchy-and-nc-vs-p',
      number: '3.1.1',
      title: 'PRAM Hierarchy (EREW/CREW/CRCW), Brent Simulation & NC vs. P',
      depth: 'concept',
      summary:
        'Contrast synchronous lockstep Parallel Random-Access Machines (PRAMs) against asynchronous coarse-grained execution, prove the strict separation between EREW/CREW and CRCW, and classify problems in NC versus P-complete inherently sequential circuits.',
      prerequisites: [
        'Chapter 1 (parallel-04-threads-simd): Flynn’s Taxonomy & shared-memory races',
        'Chapter 2 (parallel-01-work-span): Work T₁, Span T∞ & Brent’s Scheduling Theorem',
      ],
      terms: [
        'Parallel Random-Access Machine (PRAM)',
        'EREW / CREW / CRCW PRAM',
        'Common / Arbitrary / Priority CRCW',
        'Nick’s Class (NC)',
        'P-Completeness (Circuit Value Problem)',
      ],
      slides: [
        {
          id: 'synchronous-vs-asynchronous-models',
          title: 'Lockstep PRAM vs. Coarse-Grained Asynchronous Supersteps',
          subtitle: 'Why theoretical models abstract synchronization differently from physical cache-coherent multi-cores',
          tag: 'Concept · Machine Models',
          fragments: 2,
          takeaway:
            'A PRAM assumes P processors execute instructions in lockstep with uniform O(1) shared memory access; real hardware pays non-uniform latency, coherence, and barrier synchronization costs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.85rem 1rem', borderColor: 'var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.35rem' }}>
                      1. Synchronous Lockstep (PRAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      In a <strong>Parallel Random-Access Machine (PRAM)</strong>, <MathFormula tex="P" /> processors
                      share one global memory array <MathFormula tex="M[0\dots]" />. At every clock tick{' '}
                      <MathFormula tex="t = 1, 2, \dots" />, all <MathFormula tex="P" /> processors read one cell, run
                      one local operation, and write one cell in <strong>zero-cost implicit lockstep</strong>—ignoring
                      caches and network hops to isolate pure algorithmic Span <MathFormula tex="T_\infty" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.85rem 1rem', borderColor: 'var(--purple)' }}>
                    <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--purple)', marginBottom: '0.35rem' }}>
                      2. Coarse-Grained Asynchronous Supersteps (Next Section)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Real hardware cannot sync all cores in 1 cycle after every memory write. Practical models
                      (Bulk Synchronous Parallel <strong>BSP</strong> and <strong>LogP/LogGP</strong>, covered in Section
                      3.1.2) let cores compute independently for thousands of cycles and explicitly charge for network
                      latency, bandwidth gaps, and global barriers.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ padding: '0.7rem 0.95rem', background: 'var(--bg-subtle)' }}>
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                  Two-Stage Design Workflow:{' '}
                </span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  First, design an <MathFormula tex="O(\log n)" />-span algorithm in the clean <strong>PRAM</strong>{' '}
                  abstraction (with a concrete 4-processor example next); second, test whether its barrier frequency and
                  memory traffic survive real hardware costs under <strong>BSP / LogGP</strong>.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Just as the Sequential Random-Access Machine (RAM) strips away L1/L2/L3 caches to give clean{' '}
                <MathFormula tex="O(n \log n)" /> sorting theory, Fortune and Wyllie’s <strong>PRAM</strong> (1978)
                strips away interconnects and caches so we can ask one focused question:{' '}
                <em>“How inherently parallel is this problem?”</em>
              </p>
              <p>
                Think of the two boxes above as two zoom levels: Box 1 (<strong>PRAM</strong>) assumes every core
                reads/writes shared memory in <MathFormula tex="1" /> unit step in perfect lockstep, exposing whether a
                problem’s dependency structure allows <MathFormula tex="O(\log n)" /> span. Box 2 (<strong>BSP / LogP</strong>)
                adds back physical hardware delays so we know when to batch tasks and coarsen barriers.
              </p>
              <Callout kind="invariant" title="PRAM Measures Algorithmic Span, Not Hardware Cost">
                If a problem has no low-span PRAM algorithm even with zero communication cost and infinite bandwidth,
                no GPU or supercomputer can magically make it fast at strong scaling. Conversely, an{' '}
                <MathFormula tex="O(\log n)" /> PRAM algorithm still needs coarsening and locality refactoring before
                running well on OpenMP, CUDA, or MPI.
              </Callout>
            </>
          ),
          terms: ['Parallel Random-Access Machine (PRAM)'],
          references: [
            {
              label: 'Parallelism in Random Access Machines',
              authors: 'Fortune, S. & Wyllie, J.',
              venue: 'Proceedings of the 10th ACM Symposium on Theory of Computing (STOC), pp. 114–118',
              year: 1978,
            },
          ],
        },
        {
          id: 'erew-crew-crcw-separation',
          title: 'EREW, CREW & CRCW (Common, Arbitrary, Priority) Strict Separation',
          subtitle: 'Concurrent writes give an exponential step advantage for Boolean OR, minimum, and graph checking',
          tag: 'Formal Theory · PRAM Variants',
          fragments: 1,
          takeaway:
            'CRCW Common computes n-way Boolean OR in O(1) steps, whereas Cook–Dwork–Reischuk proves EREW and CREW require Ω(log n) steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PramHierarchySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--warn)' }}>
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--warn)', marginBottom: '0.2rem' }}>
                    Worked Concrete Example (n = 8 bits: x = [0, 0, 1, 0, 0, 1, 0, 0])
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>CRCW Common:</strong> Initialize <code>res = 0</code>. In Round 1, every processor{' '}
                    <MathFormula tex="P_i" /> with <code>x[i] == 1</code> writes <code>res = 1</code> (<MathFormula tex="P_2" />{' '}
                    and <MathFormula tex="P_5" /> write the exact same value <code>1</code> → legal in Common CRCW →{' '}
                    <strong>1 step</strong>). <strong>EREW/CREW:</strong> Binary reduction tree needs{' '}
                    <MathFormula tex="\log_2 8 = 3" /> rounds!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three columns of <code>PramHierarchySvg</code> from left to right alongside the 8-bit worked
                example below it:
              </p>
              <ol>
                <li>
                  <strong>Column 1 (EREW &amp; CREW):</strong> Notice <code>P₀..P₃</code> accessing disjoint cells{' '}
                  <code>M[0..3]</code>. In <strong>EREW</strong> (Exclusive Read, Exclusive Write), no two processors
                  may even <em>read</em> the same cell simultaneously (broadcasting a scalar requires an{' '}
                  <MathFormula tex="O(\log P)" /> binary fan-out tree). In <strong>CREW</strong> (Concurrent Read,
                  Exclusive Write), any number of processors can read <code>M[0]</code> simultaneously, but writes
                  remain strictly exclusive.
                </li>
                <li>
                  <strong>Column 2 (CRCW Write Conflict Rules):</strong> When <code>P₀</code> writes <code>7</code>,{' '}
                  <code>P₁</code> writes <code>7</code>, and <code>P₂</code> writes <code>3</code> into{' '}
                  <code>M[0]</code>: <strong>Common CRCW</strong> rejects this (values must match);{' '}
                  <strong>Arbitrary CRCW</strong> lets either <code>3</code> or <code>7</code> win;{' '}
                  <strong>Priority CRCW</strong> guarantees lowest index <code>P₀</code> wins (<code>7</code>).
                </li>
                <li>
                  <strong>Column 3 &amp; Worked 8-Bit Example:</strong> To compute Boolean OR of{' '}
                  <code>x = [0, 0, 1, 0, 0, 1, 0, 0]</code>, Common CRCW lets <code>P₂</code> and <code>P₅</code> both
                  write <code>1</code> to <code>res</code> in <strong>1 step</strong>—whereas Cook–Dwork–Reischuk (1986)
                  proved EREW and CREW require <MathFormula tex="\Omega(\log n)" /> steps (<MathFormula tex="\log_2 8 = 3" />{' '}
                  tree rounds) because each memory cell can gather at most constant fan-in information per step!
                </li>
              </ol>
              <Callout kind="research" title="Wait-Free Hardware Echoes of CRCW">
                Notice how modern GPU warp ballot/reduce instructions (<code>__any_sync</code>, covered in Chapter 8)
                and hardware wired-OR lines behave like <strong>Common CRCW</strong> for 32 threads—while general
                concurrent writes on CPUs serialize through cache-line Read-For-Ownership (RFO) coherence traffic.
              </Callout>
            </>
          ),
          terms: ['EREW / CREW / CRCW PRAM', 'Common / Arbitrary / Priority CRCW'],
          references: [
            {
              label: 'Upper and Lower Time Bounds for Parallel Random Access Machines Without Simultaneous Writes',
              authors: 'Cook, S., Dwork, C., & Reischuk, R.',
              venue: 'SIAM Journal on Computing, 15(1), pp. 87–97',
              year: 1986,
            },
          ],
        },
        {
          id: 'brents-pram-simulation-and-nc-vs-p',
          title: 'Brent’s PRAM Simulation & Complexity Classes: NC vs. P-Completeness',
          subtitle: 'Simulating p virtual PRAM processors on q physical cores, and why Circuit Value Problem resists parallelization',
          tag: 'Formal Theory · Complexity',
          fragments: 0,
          takeaway:
            'Brent’s simulation converts any p-processor, t-step PRAM algorithm into O(pt/q + t) steps on q cores; NC captures polylog-time parallelizable problems, while P-complete problems like CVP are inherently sequential unless NC = P.',
          visual: (
            <Derivation
              title="Brent’s PRAM Simulation & The NC vs. P-Complete Boundary"
              steps={[
                {
                  label: 'Brent’s PRAM Simulation Theorem (p virtual → q physical)',
                  tex: 'T_q \\le \\left\\lceil \\frac{p}{q} \\right\\rceil \\cdot t = O\\!\\left(\\frac{W}{q} + t\\right), \\quad W = \\sum_{i=1}^{t} w_i \\le p \\cdot t',
                  note: 'Each physical core simulates ⌈p/q⌉ virtual PRAM instructions in round-robin order per PRAM step. If total active operations W is kept O(T_seq), work-optimality is preserved!',
                },
                {
                  label: 'Nick’s Class (NC): Efficiently Parallelizable Problems',
                  tex: '\\text{NC}^k = \\text{PRAM}\\big(\\text{Time } O(\\log^k n),\\; \\text{Processors } n^{O(1)}\\big), \\qquad \\text{NC} = \\bigcup_{k \\ge 1} \\text{NC}^k',
                  note: 'Prefix Scan, Sorting (AKS / Bitonic / Cole’s Merge), Matrix Multiply, and Euler-Tour Tree operations all sit in NC¹ or NC².',
                },
                {
                  label: 'P-Completeness & Circuit Value Problem (CVP)',
                  tex: 'A \\in \\text{P-complete} \\iff A \\in \\text{P} \\;\\land\\; \\forall B \\in \\text{P},\\; B \\le_{\\text{NC}} A',
                  note: 'Evaluating a Boolean DAG of AND/OR/NOT gates (CVP) is P-complete under logspace / NC reductions. Unless NC = P, no P-complete problem admits polylog-span parallelization.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why does P-completeness matter to a Systems Engineer?</strong> When a problem is{' '}
                <strong>P-complete</strong> (e.g., general Circuit Value Problem, linear programming via Simplex,
                lexicographically first Depth-First Search order, or sequential greedy matching), it means{' '}
                <em>any</em> polynomial-time sequential algorithm can be encoded inside an instance of that problem via a
                tiny <MathFormula tex="O(\log n)" />-space reduction.
              </p>
              <ul>
                <li>
                  <strong>Practical takeaway:</strong> Never try to parallelize <em>lexicographically first DFS</em>{' '}
                  traversal order on a general graph—Reif (1985) proved lexicographic DFS is{' '}
                  <strong>P-complete</strong>! Instead, switch to Breadth-First Search (BFS), Euler Tours, or
                  randomized symmetry breaking (Luby’s MIS), which lie cleanly in <MathFormula tex="\text{NC}" /> /{' '}
                  <MathFormula tex="\text{RNC}" />!
                </li>
              </ul>
              <Callout kind="pitfall" title="Brent Simulation Assumes Free Virtual Context Switching">
                Simulating <MathFormula tex="p = 10^6" /> PRAM threads on <MathFormula tex="q = 64" /> CPU cores works
                only when we flatten loops cleanly (data-parallel coarsening). Spawning <MathFormula tex="10^6" /> OS
                threads destroys L1/TLB state and incurs <MathFormula tex="O(p)" /> scheduler overhead.
              </Callout>
            </>
          ),
          terms: ['Nick’s Class (NC)', 'P-Completeness (Circuit Value Problem)'],
          references: [
            {
              label: 'The Parallel Evaluation of General Arithmetic Expressions',
              authors: 'Brent, R. P.',
              venue: 'Journal of the ACM, 21(2), pp. 201–206',
              year: 1974,
            },
            {
              label: 'Limits to Parallel Computation: P-Completeness',
              authors: 'Greenlaw, R., Hoover, H. J., & Ruzzo, W. L.',
              venue: 'Oxford University Press',
              year: 1995,
            },
          ],
        },
        {
          id: 'check-pram-and-p-completeness',
          title: 'Diagnostic Check: PRAM Separation & Inherently Sequential Bottlenecks',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Common CRCW solves n-way OR in O(1) while CREW/EREW need Ω(log n); P-complete problems like lexicographic DFS cannot reach polylog span unless NC = P.',
          visual: (
            <CheckQuestion
              scenario="An engineer wants to parallelize an algorithm that outputs vertices in the exact lexicographically-first Depth-First Search (DFS) visitation order on a dense graph, targeting O(log² V) span using polynomial threads."
              prompt="What does parallel complexity theory say about achieving O(log² V) span for lexicographically-first DFS order?"
              options={[
                {
                  id: 'a',
                  label: 'Switching from EREW to Priority CRCW drops the span to O(1)',
                  detail: 'Concurrent writes resolve graph traversal dependencies in constant time.',
                },
                {
                  id: 'b',
                  label: 'It is in NC¹ using Euler tours on the graph adjacency lists',
                  detail: 'Every graph traversal reduces directly to list ranking.',
                },
                {
                  id: 'c',
                  label: 'Lexicographically-first DFS is P-complete—impossible in NC unless NC = P',
                  detail: 'Relaxing the traversal order (e.g., BFS or arbitrary spanning tree) is required to unlock polylog span.',
                },
                {
                  id: 'd',
                  label: 'Brent’s simulation guarantees O(log V) span on q = 64 cores',
                  detail: 'Brent’s Theorem reduces any P problem to logarithmic span.',
                },
              ]}
              correctId="c"
              explanation="Reif (1985) proved that computing lexicographically-first DFS order is P-complete (equivalent in parallel hardness to the Circuit Value Problem). Switching from EREW to CRCW only changes steps by at most O(log P) via sorting, which cannot turn a P-complete problem into NC unless NC = P. Production parallel graph engines therefore use BFS, Shiloach–Vishkin CC, or Euler tours on already-built trees instead."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why lexicographically-first DFS cannot be sped up simply by switching PRAM models:
              </p>
              <ol>
                <li>
                  <strong>CRCW vs. EREW only saves <MathFormula tex="O(\log P)" />:</strong> Because sorting write conflicts
                  simulates Priority CRCW on EREW in <MathFormula tex="O(\log P)" /> time per step, changing the write
                  conflict rule never turns a polynomial-span problem into <MathFormula tex="O(\log^k n)" /> span.
                </li>
                <li>
                  <strong>P-Completeness Diagnosis:</strong> Lexicographically-first DFS encodes general sequential
                  Boolean circuits (CVP), so forcing that exact visitation order prevents polylog span unless{' '}
                  <MathFormula tex="\text{NC} = \text{P}" />. Relaxing tie-breaking to BFS or Euler Tours unlocks{' '}
                  <MathFormula tex="\text{NC}" />!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'bsp-logp-and-hardware-reality',
      number: '3.1.2',
      title: 'Valiant BSP, Culler LogP/LogGP & Production Barrier Prediction',
      depth: 'mechanism',
      summary:
        'Derive Valiant’s Bulk Synchronous Parallel (BSP) superstep bound (w + h·g + l) and Culler/Alexandrov’s LogP/LogGP model (L, o, g, G, P), explain why PRAM O(1) memory breaks on NUMA and RDMA fabrics, and apply BSP/LogGP to Pregel/GraphX and multi-node AllReduce cliffs.',
      prerequisites: ['Section 3.1.1 (PRAM Models & Span Limits)'],
      terms: [
        'Bulk Synchronous Parallel (BSP)',
        'LogP & LogGP Models (L, o, g, G, P)',
        'h-Relation & Synchronization Barrier (l)',
        'Pregel / GraphX BSP Supersteps',
      ],
      slides: [
        {
          id: 'bsp-and-loggp-models',
          title: 'Valiant BSP (w + h·g + l) & Culler LogP / LogGP (L, o, g, G, P)',
          subtitle: 'Replacing PRAM’s fantasy of zero-cost memory with explicit latency, overhead, bandwidth gap, and barrier penalties',
          tag: 'Mechanism · Cost Models',
          fragments: 2,
          takeaway:
            'BSP charges Wᵢ = wᵢ + hᵢ·g + l per superstep; LogGP models asynchronous point-to-point pipelines via latency L, CPU overhead o, inter-message gap g, per-byte bulk gap G, and P nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BspVsLoggpSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Valiant BSP (1990): (p, g, l)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="w_i = \max_k w_{i,k}" /> (local compute),{' '}
                      <MathFormula tex="h_i = \max_k (\text{in}_k, \text{out}_k)" /> (max messages per node),{' '}
                      <MathFormula tex="g" /> = gap per word, <MathFormula tex="l" /> = global barrier latency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--purple)' }}>
                    <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Culler LogP (1993) &amp; Alexandrov LogGP (1995)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="L" />: wire latency, <MathFormula tex="o" />: CPU send/recv overhead,{' '}
                      <MathFormula tex="g" />: min gap between small msgs, <MathFormula tex="G" />: gap per byte for
                      long bulk payloads, <MathFormula tex="P" />: processors.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B of <code>BspVsLoggpSvg</code> above step by step:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Valiant’s BSP Superstep):</strong> Look at processors <code>P0, P1, P2</code> executing
                  unequal green local compute blocks (<code>local w</code>). Even though <code>P2</code> finishes early,
                  all processors exchange batched messages (orange <code>h-rel</code>) and wait at the red global{' '}
                  <code>Sync (l)</code> wall before starting Superstep <MathFormula tex="i+1" />. Total superstep cost
                  is <MathFormula tex="\max_k w_k + h \cdot g + l" />. To hide barrier cost <MathFormula tex="l" />,
                  BSP relies on coarse tasks (<MathFormula tex="w_i \gg h_i \cdot g + l" />).
                </li>
                <li>
                  <strong>Panel B (Culler LogP + Alexandrov LogGP):</strong> Instead of a global barrier, trace a single
                  message from <code>Sender P₀</code> to <code>Recv P₁</code>: P₀ spends CPU injection overhead{' '}
                  <code>o</code> (orange), streams payload words spaced by bulk gap <code>(m − 1)·G</code> (blue), and
                  is immediately free to resume local compute while bytes cross the wire during latency <code>L</code>!
                  P₁ receives the payload and pays receive overhead <code>o</code>. Notice the clean total time formula{' '}
                  <MathFormula tex="T(m) = 2o + L + (m - 1)G" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Bulk Synchronous Parallel (BSP)', 'LogP & LogGP Models (L, o, g, G, P)', 'h-Relation & Synchronization Barrier (l)'],
          references: [
            {
              label: 'A Bridging Model for Parallel Computation (BSP)',
              authors: 'Valiant, L. G.',
              venue: 'Communications of the ACM, 33(8), pp. 103–111',
              year: 1990,
            },
            {
              label: 'LogP: Towards a Realistic Model of Parallel Computation',
              authors: 'Culler, D. et al.',
              venue: 'ACM PPoPP / Communications of the ACM',
              year: 1993,
            },
            {
              label: 'LogGP: Incorporating Long Messages into the LogP Model',
              authors: 'Alexandrov, A. et al.',
              venue: 'Journal of Parallel and Distributed Computing (JPDC), 44(1)',
              year: 1997,
            },
          ],
        },
        {
          id: 'why-pram-breaks-on-numa-and-rdma',
          title: 'Why PRAM O(1) Memory Breaks on Real NUMA & Distributed Fabrics',
          subtitle: 'Cache-coherence RFO storms, non-uniform DRAM hops, and global barrier straggler skew',
          tag: 'Internals & Trade-Offs · Hardware Reality',
          fragments: 0,
          takeaway:
            'PRAM hides 100×–10,000× latency gaps, 64-byte false-sharing cache invalidations, and barrier stragglers behind O(1) reads/writes.',
          visual: (
            <MetricChart
              title="Real Access Latency & Gap vs. PRAM’s Flat O(1) Assumption (Log₁₀ Nanoseconds)"
              defaultScale="log"
              items={[
                { label: 'L1D Cache Hit (4 cycles)', value: 1.2, displayValue: '~1.2 ns', tone: 'ok' },
                { label: 'Local NUMA DRAM Read', value: 75, displayValue: '~75 ns (60× L1)', tone: 'accent' },
                { label: 'Cross-Socket NUMA / MESI RFO', value: 180, displayValue: '~180 ns (false sharing)', tone: 'warn' },
                { label: 'InfiniBand RDMA 1-Hop (L)', value: 1800, displayValue: '~1.8 μs (1,500× L1)', tone: 'warn' },
                { label: '64-Node MPI Barrier (l)', value: 18000, displayValue: '~18 μs (+ jitter skew)', tone: 'danger' },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Translating a fine-grained PRAM algorithm literally (1 instruction = 1 barrier) onto real NUMA or cluster
                hardware fails for four physical reasons:
              </p>
              <ol>
                <li>
                  <strong>Uniformity Failure (<MathFormula tex="L" /> variance):</strong> Remote NUMA DRAM is{' '}
                  <MathFormula tex="2\text{–}3\times" /> slower than local DRAM, and RDMA across InfiniBand/RoCEv2 is{' '}
                  <MathFormula tex="1{,}500\times" /> slower than L1D.
                </li>
                <li>
                  <strong>False Sharing &amp; Concurrent-Write Serialization:</strong> In a PRAM, concurrent writes to
                  adjacent words cost 1 cycle. On x86-64/ARM64, writing adjacent 8-byte integers within one 64-byte
                  cache line triggers MESI Read-For-Ownership (RFO) bouncing across sockets (raising{' '}
                  <MathFormula tex="\beta" /> in USL).
                </li>
                <li>
                  <strong>Bandwidth Gap (<MathFormula tex="g, G" />):</strong> Fine-grained 8-byte messages pay full{' '}
                  <MathFormula tex="2o + L" /> header/NIC overhead. Batching into coarse <MathFormula tex="h" />-relations
                  amortizes <MathFormula tex="o" /> down toward bulk gap <MathFormula tex="G" />.
                </li>
                <li>
                  <strong>Barrier Skew (<MathFormula tex="l" />):</strong> Under BSP lockstep, every superstep waits for
                  the single slowest rank (OS timer interrupts, ECC scrubs, or power-law load skew).
                </li>
              </ol>
            </>
          ),
          terms: ['Bulk Synchronous Parallel (BSP)', 'LogP & LogGP Models (L, o, g, G, P)'],
          references: [
            {
              label: 'LogP: Towards a Realistic Model of Parallel Computation',
              authors: 'Culler, D. et al.',
              venue: 'ACM PPoPP',
              year: 1993,
            },
          ],
        },
        {
          id: 'pregel-graphx-and-loggp-allreduce-prediction',
          title: 'Pregel/GraphX BSP Supersteps & LogGP Analytical AllReduce Prediction',
          subtitle: 'Predicting strong-scaling barrier cliffs analytically before writing OpenMP, MPI, or CUDA code',
          tag: 'SOTA & Staff App · BSP & LogGP in Production',
          fragments: 0,
          takeaway:
            'Pregel, Giraph, and Spark GraphX implement BSP supersteps directly; LogGP predicts exact multi-node AllReduce latency + bulk cliffs before touching cluster hardware.',
          visual: (
            <CodeWalkthrough
              title="Pregel BSP Vertex-Centric Superstep & LogGP Strong-Scaling Cliff Predictor"
              filename="bsp_and_loggp_predictor.py"
              language="python"
              code={`# 1. Pregel / Giraph / GraphX BSP Superstep Pattern
def compute_superstep(vertex, incoming_msgs):
    new_dist = min([vertex.value] + incoming_msgs)
    if new_dist < vertex.value:
        vertex.value = new_dist
        for nbr in vertex.out_neighbors:
            send_message(nbr, new_dist + 1) # Batched into h-relation
    else:
        vertex.vote_to_halt()               # Barrier l runs after all compute()

# 2. LogGP Analytical Prediction for Multi-Node AllReduce (m bytes, P nodes)
def predict_allreduce_us(P, m_bytes, L_us=2.0, o_us=1.2, G_us_per_B=0.00004):
    import math
    # Tree / Rabenseifner latency term: 2 * ceil(log2 P) * (L + 2o)
    barrier_us = 2 * math.ceil(math.log2(P)) * (L_us + 2 * o_us)
    # Bandwidth-optimal Ring / Halve-Double bulk term: 2 * ((P-1)/P) * m * G
    bulk_us = 2 * ((P - 1) / P) * m_bytes * G_us_per_B
    return barrier_us + bulk_us`}
              steps={[
                {
                  title: '1. Vertex-Centric Compute & Message Batching (wᵢ)',
                  lines: [2, 3, 4, 5, 6, 7],
                  tag: 'Pregel / GraphX BSP',
                  explanation:
                    'Google Pregel, Apache Giraph, and Spark GraphX execute user compute() across partitioned vertices in parallel without locks. Messages are buffered locally into an h-relation rather than sent synchronously.',
                },
                {
                  title: '2. Implicit Superstep Barrier (l) & Termination',
                  lines: [8, 9],
                  tag: 'Global Barrier',
                  explanation:
                    'At the superstep boundary, all outbound h-relation messages are delivered and a global barrier l synchronizes active workers. If all vertices vote_to_halt() and zero messages are in flight, the job ends.',
                },
                {
                  title: '3. LogGP Analytical AllReduce Barrier Cliff',
                  lines: [12, 13, 14, 15, 16, 17],
                  tag: 'Pre-Code Sizing',
                  explanation:
                    'For 200 Gbps RDMA (25 GB/s → G = 0.04 ns/B), L = 2 μs, o = 1.2 μs: at P = 256 nodes, barrier latency alone is 2 × 8 × (2 + 2.4) = 70.4 μs per step! If per-node compute W/P falls below ~70 μs, adding nodes makes runtime WORSE.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How Staff Engineers Use LogGP Before Writing Code:</strong> Before launching a multi-node PyTorch
                DDP / Megatron / MPI job, plug your measured cluster constants (<MathFormula tex="L, o, G" />) into the
                LogGP predictor:
              </p>
              <ul>
                <li>
                  Suppose a training micro-batch has <MathFormula tex="W = 4\text{ ms}" /> of single-GPU compute and
                  AllReduces <MathFormula tex="m = 64\text{ MiB}" /> of gradients over 25 GB/s RDMA.
                </li>
                <li>
                  Bulk transfer alone costs <MathFormula tex="2 \cdot \frac{P-1}{P} \cdot 64\text{ MiB} / 25\text{ GB/s} \approx 5.12\text{ ms}" />!
                  At <MathFormula tex="P = 64" />, compute per GPU shrinks to <MathFormula tex="4000/64 = 62.5\ \mu\text{s}" />{' '}
                  while barrier + bulk stays <MathFormula tex="&gt; 5.1\text{ ms}" />—unless overlapped asynchronously
                  with backward-pass gradient bucketing or gradient accumulation!
                </li>
              </ul>
              <Callout kind="production" title="Live Verification With perf & NCCL / MPI Profiling">
                Verify predicted barriers in production using <code>mpirun</code> with{' '}
                <code>PMPI</code> / Score-P timelines or NVIDIA <code>nsys profile</code>: if{' '}
                <code>MPI_Allreduce</code> / <code>ncclAllReduce</code> spans exceed{' '}
                <MathFormula tex="2\lceil\log_2 P\rceil(L+2o) + 2\frac{P-1}{P}mG" />, check for straggler rank skew
                (compute imbalance) or NIC congestion rather than raw wire bandwidth.
              </Callout>
            </>
          ),
          terms: ['Pregel / GraphX BSP Supersteps', 'LogP & LogGP Models (L, o, g, G, P)'],
          references: [
            {
              label: 'Pregel: A System for Large-Scale Graph Processing',
              authors: 'Malewicz, G. et al.',
              venue: 'ACM SIGMOD',
              year: 2010,
            },
            {
              label: 'GraphX: Graph Processing in a Distributed Dataflow Framework',
              authors: 'Gonzalez, J. E. et al.',
              venue: 'USENIX OSDI',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-bsp-loggp-cliff',
          title: 'Diagnostic Check: Predicting a Strong-Scaling Cliff With BSP / LogGP',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'When local compute w = W/P drops below global barrier latency l plus h-relation transfer h·g, adding processors increases total runtime.',
          visual: (
            <CheckQuestion
              scenario="A BSP simulation has total step compute W = 1,600 μs. Each superstep performs a 128 KiB collective exchange over a fabric with L = 15 μs, o = 2.5 μs, and G = 0.08 μs/KiB (where barrier latency scales as 2·log₂(P)·(L + 2o))."
              prompt="Comparing P = 16 nodes against P = 64 nodes, what does LogGP predict?"
              options={[
                {
                  id: 'a',
                  label: 'P = 64 is ~4× faster than P = 16 because compute drops from 100 μs to 25 μs',
                  detail: 'Communication scales down proportionally with compute.',
                },
                {
                  id: 'b',
                  label: 'P = 64 is SLOWER than P = 16: compute drops by 75 μs, but barrier latency rises by 80 μs',
                  detail: '2·4·(20) = 160 μs at P=16 vs. 2·6·(20) = 240 μs at P=64 (+80 μs > 75 μs saved!).',
                },
                {
                  id: 'c',
                  label: 'Both P = 16 and P = 64 take 1,600 μs because BSP is sequential',
                  detail: 'BSP supersteps do not parallelize compute.',
                },
                {
                  id: 'd',
                  label: 'LogGP predicts zero cost for 128 KiB messages',
                  detail: 'Only messages above 10 MiB incur G or L.',
                },
              ]}
              correctId="b"
              explanation="At P = 16: w = 1600/16 = 100 μs, barrier = 2·4·(15 + 5) = 160 μs, bulk ≈ 2·(15/16)·128·0.08 = 19.2 μs → total 279.2 μs. At P = 64: w = 1600/64 = 25 μs (saves 75 μs), but barrier = 2·6·(20) = 240 μs (+80 μs) and bulk ≈ 20.2 μs → total 285.2 μs! Strong scaling has already crossed its barrier cliff before P = 64."
            />
          ),
          notes: (
            <>
              <p>
                Verify the exact LogGP arithmetic for both node counts (<MathFormula tex="L + 2o = 15 + 5 = 20\ \mu\text{s}" />):
              </p>
              <ul>
                <li>
                  <strong>At <MathFormula tex="P = 16" /> (<MathFormula tex="\log_2 16 = 4" />):</strong> Compute ={' '}
                  <MathFormula tex="1600 / 16 = 100\ \mu\text{s}" />; barrier ={' '}
                  <MathFormula tex="2 \times 4 \times 20 = 160\ \mu\text{s}" />; bulk ≈{' '}
                  <MathFormula tex="19.2\ \mu\text{s}" /> → total = <MathFormula tex="279.2\ \mu\text{s}" />.
                </li>
                <li>
                  <strong>At <MathFormula tex="P = 64" /> (<MathFormula tex="\log_2 64 = 6" />):</strong> Compute drops by{' '}
                  <MathFormula tex="75\ \mu\text{s}" /> (to <MathFormula tex="25\ \mu\text{s}" />), <em>but</em> barrier
                  jumps by <MathFormula tex="80\ \mu\text{s}" /> (to <MathFormula tex="2 \times 6 \times 20 = 240\ \mu\text{s}" />),
                  making total runtime <strong>worse</strong> (<MathFormula tex="285.2\ \mu\text{s}" />)!
                </li>
              </ul>
              <p>
                A 10-second LogGP calculation immediately tells you to batch supersteps or overlap communication before
                wasting 4× cluster nodes.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
