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
import { MpiCollectivesTopologyLab } from './labs/MpiCollectivesTopologyLab';

function CollectiveAlgorithmsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Linear O(P) tree, Binomial Tree O(log P), Ring 2(P-1)/P bandwidth-optimal, and Rabenseifner O(log P) latency plus O(m) bandwidth AllReduce algorithms"
    >
      {/* A. Binomial Tree */}
      <rect x="12" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="140" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Binomial Tree (Small m)
      </text>
      <text x="140" y="47" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Doubles active ranks per round
      </text>

      <line x1="140" y1="74" x2="84" y2="110" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="140" y1="74" x2="196" y2="110" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="84" y1="110" x2="58" y2="144" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="84" y1="110" x2="110" y2="144" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="196" y1="110" x2="170" y2="144" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="196" y1="110" x2="222" y2="144" stroke="var(--accent)" strokeWidth="1.4" />

      {[
        { x: 140, y: 74, t: 'R0' },
        { x: 84, y: 110, t: 'R4' },
        { x: 196, y: 110, t: 'R2' },
        { x: 58, y: 144, t: 'R6' },
        { x: 110, y: 144, t: 'R5' },
        { x: 170, y: 144, t: 'R3' },
        { x: 222, y: 144, t: 'R1' },
      ].map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="140" y="176" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bcast: ⌈log₂ P⌉(α + βm)
      </text>
      <text x="140" y="193" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Latency-optimal; AllReduce sends m·log P
      </text>

      {/* B. Ring AllReduce */}
      <rect x="282" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        B. Ring (Large Training Gradients)
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Reduce-Scatter + AllGather on m/P chunks
      </text>

      <line x1="358" y1="84" x2="462" y2="84" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="462" y1="84" x2="462" y2="140" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="462" y1="140" x2="358" y2="140" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="358" y1="140" x2="358" y2="84" stroke="var(--warn)" strokeWidth="1.8" />
      {[
        { x: 358, y: 84, t: 'R0' },
        { x: 462, y: 84, t: 'R1' },
        { x: 462, y: 140, t: 'R2' },
        { x: 358, y: 140, t: 'R3' },
      ].map((n) => (
        <g key={`ring-${n.t}`}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <text x="410" y="115" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        m / P per hop
      </text>
      <text x="410" y="176" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2(P−1)α + 2((P−1)/P)βm
      </text>
      <text x="410" y="193" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Bandwidth-optimal, O(P) latency wall!
      </text>

      {/* C. Rabenseifner */}
      <rect x="552" y="10" width="256" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        C. Rabenseifner (Halve + Double)
      </text>
      <text x="680" y="47" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Halving Reduce-Scatter + Doubling AllGather
      </text>

      {[
        { x: 604, y: 78, t: 'R0' },
        { x: 654, y: 78, t: 'R1' },
        { x: 706, y: 78, t: 'R2' },
        { x: 756, y: 78, t: 'R3' },
      ].map((n) => (
        <g key={`rab-t-${n.t}`}>
          <rect x={n.x - 16} y={n.y - 11} width="32" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.t}
          </text>
        </g>
      ))}
      <line x1="604" y1="89" x2="706" y2="112" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="706" y1="89" x2="604" y2="112" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="654" y1="89" x2="756" y2="112" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="756" y1="89" x2="654" y2="112" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="680" y="126" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Step 1: swap m/2 · Step 2: swap m/4
      </text>
      <rect x="580" y="135" width="200" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="148" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reverse distances -&gt; Recursive Doubling
      </text>
      <text x="680" y="176" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2 log₂ P · α + 2((P−1)/P)βm
      </text>
      <text x="680" y="193" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Optimal latency AND optimal bandwidth!
      </text>
    </svg>
  );
}

function ExascaleTopologiesSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 3-tier Fat-Tree Clos topology, Dragonfly all-to-all global group topology, and intra-node GPU-to-NIC PCIe affinity for GPU-Direct RDMA"
    >
      {/* Panel A: Fat-Tree */}
      <rect x="12" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="140" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Fat-Tree (Clos) Fabric
      </text>
      <text x="140" y="47" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Spine-Leaf tiers · full vs. oversubscribed
      </text>

      {[84, 140, 196].map((sx, idx) => (
        <g key={`sp-${idx}`}>
          <rect x={sx - 20} y="62" width="40" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={sx} y="75" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Spine
          </text>
        </g>
      ))}
      {[64, 140, 216].map((lx, idx) => (
        <g key={`lf-${idx}`}>
          <line x1={lx} y1="112" x2="84" y2="82" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1={lx} y1="112" x2="140" y2="82" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1={lx} y1="112" x2="196" y2="82" stroke="var(--accent)" strokeWidth="1.1" />
          <rect x={lx - 26} y="112" width="52" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={lx} y="126" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Leaf {idx}
          </text>
        </g>
      ))}
      <rect x="28" y="148" width="224" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="140" y="166" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        Keep jobs inside 1 Leaf/Pod!
      </text>
      <text x="140" y="182" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Cross-spine oversubscription cuts bandwidth 2–4×
      </text>

      {/* Panel B: Dragonfly */}
      <rect x="282" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Dragonfly (Slingshot-11)
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        All-to-all optical links between groups
      </text>

      <line x1="348" y1="84" x2="472" y2="84" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="348" y1="84" x2="410" y2="132" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="472" y1="84" x2="410" y2="132" stroke="var(--purple)" strokeWidth="1.5" />
      {[
        { x: 348, y: 84, t: 'Grp 0' },
        { x: 472, y: 84, t: 'Grp 1' },
        { x: 410, y: 132, t: 'Grp 2' },
      ].map((g) => (
        <g key={g.t}>
          <rect x={g.x - 32} y={g.y - 14} width="64" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x={g.x} y={g.y + 3} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {g.t}
          </text>
        </g>
      ))}
      <rect x="298" y="156" width="224" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="173" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        ≤ 3-hop diameter (1 global optical hop)
      </text>
      <text x="410" y="187" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Adaptive routing dodges fabric congestion
      </text>

      {/* Panel C: Intra-Node GPU-Direct NIC Affinity */}
      <rect x="552" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        C. GPU-Direct RDMA Affinity
      </text>
      <text x="680" y="47" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Bind GPU to same-PCIe-switch Network Adapter
      </text>

      <rect x="568" y="62" width="102" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="619" y="79" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Socket 0 / PCIe 0
      </text>
      <rect x="578" y="86" width="82" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="619" y="98" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        GPU 0 &lt;-&gt; NIC 0
      </text>
      <text x="619" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        Same-Switch (PIX)
      </text>

      <rect x="690" y="62" width="102" height="72" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="741" y="79" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Socket 1 / PCIe 1
      </text>
      <rect x="700" y="86" width="82" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="741" y="98" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        GPU 1 &lt;-&gt; NIC 1
      </text>
      <text x="741" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--teal)">
        Same-Switch (PIX)
      </text>

      <line x1="670" y1="95" x2="690" y2="95" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" />
      <rect x="568" y="148" width="224" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="680" y="166" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Wrong NIC binding crosses NUMA!
      </text>
      <text x="680" y="182" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Disables GDR / halves bandwidth (SYS path)
      </text>
    </svg>
  );
}

function SharpAndScalingCliffsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="In-network switch reduction via InfiniBand SHARP compared with Weak Scaling vs Strong Scaling efficiency cliffs at 10,000 GPUs"
    >
      {/* Left: SHARP in-network reduction */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. In-Network Offload (InfiniBand SHARP / NVSwitch NVLS)
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Quantum-2 / X800 switch ASICs aggregate vectors in-flight
      </text>

      <rect x="132" y="64" width="150" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="207" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Switch Unit: Σ = g0 + g1 + g2
      </text>

      {[84, 207, 330].map((nx, idx) => (
        <g key={`sh-n-${idx}`}>
          <line x1={nx} y1="120" x2="207" y2="92" stroke="var(--ok)" strokeWidth="1.6" />
          <rect x={nx - 42} y="120" width="84" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={nx} y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Node {idx} (m)
          </text>
        </g>
      ))}

      <rect x="30" y="156" width="354" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="174" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cuts fabric traffic from ~2× m to 1× m + halves tail latency!
      </text>

      {/* Right: Strong vs Weak Scaling Cliffs */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Exascale Weak vs. Strong Scaling Cliffs
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Parallel Efficiency E(P) across 100 to 100,000 ranks/GPUs
      </text>

      {/* Axes */}
      <line x1="464" y1="64" x2="464" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="464" y1="162" x2="778" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="456" y="72" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        100%
      </text>
      <text x="456" y="162" textAnchor="end" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0%
      </text>
      <text x="480" y="178" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P=64
      </text>
      <text x="620" y="178" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P=4,096
      </text>
      <text x="740" y="178" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P=65,536
      </text>

      {/* Weak scaling curve (stays high, gently slopes down at extreme P from alpha log P + jitter) */}
      <path d="M 468 72 Q 610 76 772 98" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="708" y="83" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Weak Scaling
      </text>

      {/* Strong scaling curve (falls off cliff once comm > compute) */}
      <path d="M 468 74 Q 560 88 625 130 T 768 156" fill="none" stroke="var(--danger)" strokeWidth="2.4" />
      <text x="580" y="138" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Strong Scaling Cliff
      </text>
    </svg>
  );
}

export const collectivesAlphaBetaAndExascaleTopoTopic: Topic = {
  id: 'collectives-alpha-beta-exascale-topology',
  number: '9.2',
  title: 'Collective Communication Algorithms & Topology-Aware Exascale Scaling',
  summary:
    'Derive alpha-beta-gamma collective bounds for Binomial Tree, Bruck, Ring, and Rabenseifner algorithms; then apply Fat-Tree/Dragonfly topology awareness, GPU-Direct NIC affinity, In-Network SHARP offload, and weak vs. strong scaling diagnostics at 10,000+ GPU scale.',
  status: 'ready',
  sections: [
    {
      id: 'alpha-beta-collective-algorithms',
      number: '9.2.1',
      title: 'The α–β Collective Cost Model & Algorithm Crossover (Tree, Bruck, Ring, Rabenseifner)',
      depth: 'mechanism',
      summary:
        'Derive exact latency (alpha) and bandwidth (beta) cost equations for naive linear trees, Binomial Trees, Bruck allgather, Ring Reduce-Scatter + AllGather, and Rabenseifner recursive halving-doubling, explaining small- vs. large-message crossovers.',
      prerequisites: [
        'Chapter 8 (parallel-03-gpu-collectives): Ring AllReduce 2(N-1)/N optimality & Double Binary Trees',
        'Section 9.1.1: Distributed-memory point-to-point cost over IB / RoCEv2',
      ],
      terms: [
        'Hockney α–β–γ Cost Model',
        'Binomial Tree Broadcast',
        'Bruck Allgather Algorithm',
        'Ring Reduce-Scatter + AllGather',
        'Rabenseifner Recursive Halving–Doubling',
      ],
      slides: [
        {
          id: 'alpha-beta-hockney-model',
          title: 'The α–β–γ Collective Model: Why No Single Algorithm Wins All Sizes',
          subtitle: 'Separating fixed message startup latency (α) from payload transfer time (β·m) across P ranks',
          tag: 'Theory & Mechanism · Section 9.2.1',
          fragments: 2,
          takeaway:
            'Every point-to-point hop costs T(m) = α + βm: small collectives are α-latency-bound (favoring O(log P) trees/Bruck), whereas large AI gradients are β-bandwidth-bound (favoring O(m) Ring or Rabenseifner).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CollectiveAlgorithmsSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Small-Message Regime (<MathFormula tex="m \ll \alpha / \beta" />)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      On a 25 GB/s InfiniBand link (<MathFormula tex="\alpha \approx 2\,\mu\text{s}" />,{' '}
                      <MathFormula tex="\beta = 0.04\,\text{ns/B}" />), sending 1 byte or 4 KiB takes ~2 µs—almost pure startup
                      latency <MathFormula tex="\alpha" />! Minimizing the <strong>number of sequential rounds</strong> dominates:
                      Binomial Tree (<MathFormula tex="\log_2 P" />) beats Ring (<MathFormula tex="2(P-1)" />) by 10–100×.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Large-Message Regime (<MathFormula tex="m \gg P \alpha / \beta" />)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      For a 64 MiB gradient vector, <MathFormula tex="\beta m" /> dominates. Sending the full vector{' '}
                      <MathFormula tex="\log_2 P" /> times per rank wastes <MathFormula tex="\log_2 P" />× bandwidth! Chunking{' '}
                      <MathFormula tex="m" /> into <MathFormula tex="P" /> slices via <strong>Ring</strong> or{' '}
                      <strong>Rabenseifner</strong> bounds total traffic per rank to <MathFormula tex="\le 2m" /> bytes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three collective topologies drawn in Panels A, B, and C above:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Binomial Tree):</strong> Doubles active senders each step, reaching <MathFormula tex="P" />{' '}
                  ranks in just <MathFormula tex="\lceil \log_2 P \rceil" /> hops—great for small messages where startup
                  latency <MathFormula tex="\alpha" /> dominates.
                </li>
                <li>
                  <strong>Panel B &amp; C (Ring vs. Rabenseifner):</strong> Both split an <MathFormula tex="m" />-byte vector
                  into <MathFormula tex="P" /> slices (Reduce-Scatter + AllGather) so each rank never sends more than{' '}
                  <MathFormula tex="2m" /> bytes total; Rabenseifner uses recursive halving/doubling to achieve{' '}
                  <MathFormula tex="2\log_2 P" /> steps simultaneously. Recall in Hockney’s model:{' '}
                  <MathFormula tex="\alpha" /> (~1–3 µs InfiniBand, ~10–30 µs TCP) is message startup,{' '}
                  <MathFormula tex="\beta = 1/B" /> is per-byte serialization delay, and <MathFormula tex="\gamma" /> is
                  reduction compute per byte.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The communication challenge for MPP: Intel Paragon and Meiko CS-2',
              authors: 'Hockney, R. W.',
              venue: 'Parallel Computing, 20(3), pp. 389–398',
              year: 1994,
            },
            {
              label: 'Optimization of Collective Communication Operations in MPICH',
              authors: 'Thakur, R., Rabenseifner, R., & Gropp, W.',
              venue: 'International Journal of High Performance Computing Applications, 19(1), pp. 49–66',
              year: 2005,
            },
          ],
        },
        {
          id: 'collective-cost-derivation',
          title: 'Derivation: Linear vs. Binomial Tree vs. Bruck vs. Ring vs. Rabenseifner',
          subtitle: 'Step-by-step α–β–γ complexity proofs for Broadcast, AllGather, and AllReduce',
          tag: 'Theory · Formal Derivation',
          fragments: 0,
          takeaway:
            'Rabenseifner combines Recursive-Halving Reduce-Scatter with Recursive-Doubling AllGather to achieve BOTH O(log P) latency steps AND 2(P-1)/P bandwidth optimality simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="α–β–γ Collective Communication Bounds across P Ranks"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Naive Linear Broadcast / Star Gather (Root Bottleneck)',
                    tex: 'T_{\\text{linear}}(P, m) = (P - 1)(\\alpha + \\beta m) = \\Theta(P\\alpha + P\\beta m)',
                    note: 'Rank 0 sequentially sends to 1, 2, ..., P−1. At P = 1024, root NIC serializes 1023 full messages—completely unscalable.',
                  },
                  {
                    label: 'Binomial Tree Broadcast (MPI_Bcast, small/medium m)',
                    tex: 'T_{\\text{binom\\_bcast}}(P, m) = \\lceil \\log_2 P \\rceil (\\alpha + \\beta m)',
                    note: 'Round 1: 0→1. Round 2: 0→2, 1→3. Active senders double each step; 1024 ranks complete in 10 rounds!',
                  },
                  {
                    label: 'Bruck Algorithm (MPI_Allgather, arbitrary P, small m)',
                    tex: 'T_{\\text{bruck}}(P, m_{\\text{chunk}}) = \\lceil \\log_2 P \\rceil \\alpha + \\frac{P-1}{P} (P m_{\\text{chunk}}) \\beta',
                    note: 'In step k (distance 2^k), rank r sends its accumulated 2^k chunks to (r − 2^k) mod P; works for ANY P in ⌈log₂ P⌉ steps!',
                  },
                  {
                    label: 'Ring AllReduce (Reduce-Scatter + AllGather, large m)',
                    tex: 'T_{\\text{ring}}(P, m) = 2(P - 1)\\alpha + 2\\frac{P - 1}{P} \\beta m + \\frac{P - 1}{P} \\gamma m',
                    note: 'Bandwidth-optimal (approaches 2m bytes/rank), but 2(P−1)α hits 4 ms latency alone at P = 1024, α = 2 µs!',
                  },
                  {
                    label: 'Rabenseifner AllReduce (Power-of-2 P, Reduce-Scatter + AllGather)',
                    tex: 'T_{\\text{rab}}(P, m) = 2 \\log_2 P \\cdot \\alpha + 2\\frac{P - 1}{P} \\beta m + \\frac{P - 1}{P} \\gamma m',
                    note: 'Halves message size each Reduce-Scatter step (m/2, m/4, ...) and doubles back in AllGather: optimal α AND optimal β!',
                  },
                ]}
              />
              <Callout kind="invariant" title="Why Do Production Libraries Still Use Segmented Ring or Trees?">
                Rabenseifner assumes uniform bisection bandwidth (every distance-<MathFormula tex="2^k" /> pair has full link
                speed) and power-of-two <MathFormula tex="P" />. On oversubscribed fat-trees or 3D tori, nearest-neighbor{' '}
                <strong>Ring</strong> or <strong>Double Binary Trees</strong> avoid cross-switch contention, while{' '}
                <code>MPICH</code> handles non-power-of-two <MathFormula tex="P" /> in Rabenseifner by folding extra ranks in 2
                preliminary steps.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the five bounds in the derivation table above from top to bottom. Linear star bottlenecks Rank
                0’s NIC linearly with <MathFormula tex="P" />; Binomial Tree slashes broadcast hops to{' '}
                <MathFormula tex="\log_2 P" /> (10 steps for 1,024 ranks) while repeating the full payload{' '}
                <MathFormula tex="m" />; Ring slashes per-rank bytes to <MathFormula tex="\le 2m" /> at the cost of{' '}
                <MathFormula tex="2(P-1)" /> tiny hops; and Rabenseifner gets the best of both worlds (
                <MathFormula tex="2\log_2 P \cdot \alpha + 2m\beta" />) whenever bisection links are symmetric.
              </p>
              <p>
                For huge broadcasts (<code>MPI_Bcast</code> of 100 MiB model weights), MPICH/Open MPI uses{' '}
                <strong>Scatter + Ring/Bruck Allgather</strong> (van de Geijn algorithm):{' '}
                <MathFormula tex="(\log_2 P + P - 1)\alpha + 2\frac{P-1}{P}\beta m" />, cutting total link volume from{' '}
                <MathFormula tex="m \log_2 P" /> down to <MathFormula tex="2m" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Algorithms for All-to-All Communications in Multiport Message-Passing Systems',
              authors: 'Bruck, J., Ho, C.-T., Kipnis, S., Upfal, E., & Weathersby, D.',
              venue: 'IEEE Transactions on Parallel and Distributed Systems, 8(11), pp. 1143–1156',
              year: 1997,
            },
          ],
        },
        {
          id: 'allreduce-crossover-metrics',
          title: 'Quantitative Crossover: P = 256 Ranks at 4 KiB vs. 64 MiB',
          subtitle: 'Comparing α-dominated latency cliffs against β-dominated bandwidth saturation',
          tag: 'Mechanism · Cost Crossover',
          fragments: 1,
          takeaway:
            'At P = 256 (α = 2 µs, 25 GB/s RDMA), Ring takes 1,020 µs at 4 KiB (57× slower than Binomial/Bruck), whereas at 64 MiB Binomial Tree takes 41.9 ms vs. 5.27 ms for Rabenseifner.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <MetricChart
                  title="Small Payload (P = 256, m = 4 KiB)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Binomial / Rec. Doubling',
                      sublabel: '16 α steps (32 µs) + bandwidth',
                      value: 34.7,
                      displayValue: '34.7 µs',
                      tone: 'ok',
                    },
                    {
                      label: 'Rabenseifner',
                      sublabel: '16 α steps + 8 KiB bandwidth',
                      value: 32.3,
                      displayValue: '32.3 µs',
                      tone: 'teal',
                    },
                    {
                      label: 'Linear Star (Gather+Bcast)',
                      sublabel: '510 α steps (root choke)',
                      value: 1102,
                      displayValue: '1,102 µs',
                      tone: 'danger',
                    },
                    {
                      label: 'Ring AllReduce',
                      sublabel: '510 α steps (255×2)',
                      value: 1020.3,
                      displayValue: '1,020 µs',
                      tone: 'warn',
                    },
                  ]}
                  footnote="α = 2.0 µs, β = 0.04 µs/KiB (25 GB/s). Latency steps dominate completely at 4 KiB!"
                />
                <MetricChart
                  title="Large Gradient (P = 256, m = 64 MiB)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Rabenseifner',
                      sublabel: '16 α + 2×64 MiB BW',
                      value: 5.58,
                      displayValue: '5.58 ms',
                      tone: 'ok',
                    },
                    {
                      label: 'Ring AllReduce',
                      sublabel: '510 α (1.02ms) + 2×64 MiB',
                      value: 6.57,
                      displayValue: '6.57 ms',
                      tone: 'teal',
                    },
                    {
                      label: 'Binomial Tree AllReduce',
                      sublabel: '16 steps × full 64 MiB!',
                      value: 44.4,
                      displayValue: '44.4 ms',
                      tone: 'danger',
                    },
                  ]}
                  footnote="At 64 MiB, Binomial sends 16× 64 MiB = 1 GiB/rank while Ring & Rabenseifner send ~128 MiB/rank."
                />
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Runtime Crossover Switching in MPICH, Open MPI & NVIDIA Collective Communications Library (NCCL)">
                  Solve <MathFormula tex="T_{\text{tree}}(m^*) = T_{\text{rab}}(m^*)" />: whenever{' '}
                  <MathFormula tex="m &gt; \frac{\alpha}{\beta (\log_2 P - 2)} \approx \text{few KiB}" />, switching from Recursive
                  Doubling (full <MathFormula tex="m" /> every step) to Rabenseifner or Ring pays off immediately. Production
                  runtimes inspect <code>count * dtype_size</code> and <code>comm_size</code> to select protocols automatically.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two message-size regimes in the bar chart above. At <strong>4 KiB</strong> across 64 ranks, Ring
                AllReduce pays <code>126</code> tiny sequential hops (<strong>254 µs</strong>), running 10× slower than
                Binomial Tree/Rabenseifner (<strong>~25 µs</strong>). Flip to <strong>64 MiB</strong>, and Binomial Tree’s{' '}
                <MathFormula tex="2 \log_2 64 = 12" /> full-tensor sends explode to <strong>30.7 ms</strong>, whereas
                bandwidth-optimal Ring and Rabenseifner move ~126 MiB per rank and finish in <strong>~5.0–5.3 ms</strong>!
              </p>
              <p>
                Notice how multi-node NCCL keeps <MathFormula tex="2(P-1)\alpha" /> small: intra-node NVLink reduces locally
                first, so <MathFormula tex="P" /> for the inter-node Ring is only the number of nodes/rails rather than total
                GPUs!
              </p>
            </>
          ),
        },
        {
          id: 'check-alpha-beta-collectives',
          title: 'Diagnostic Check: Selecting Optimal Collectives under α–β Bounds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Ring AllReduce suffers O(P·α) latency on small payloads and Binomial Tree suffers O(m·log P) bandwidth on large payloads; Rabenseifner achieves O(α log P + β m) for both.',
          visual: (
            <CheckQuestion
              scenario="You are tuning MPI_Allreduce on P = 512 ranks connected by 25 GB/s RDMA links (α = 3 µs, β = 0.04 ns/B). Your workload runs two distinct phases: (Phase A) 1 KiB scalar convergence checks every iteration, and (Phase B) 128 MiB model gradient synchronization."
              prompt="Which algorithm pairing minimizes collective wall time across Phase A (1 KiB) and Phase B (128 MiB)?"
              options={[
                {
                  id: 'a',
                  label: 'Use Binomial/Recursive-Doubling (O(log P) α steps ≈ 54 µs) for Phase A, and Rabenseifner or Ring (~10–13 ms) for Phase B; never use Ring at 1 KiB (3.07 ms) or Binomial Tree at 128 MiB (92+ ms)',
                  detail: 'Ring pays 2(511) × 3 µs = 3,066 µs of pure startup latency at 1 KiB, while Binomial sends 18 × 128 MiB = 2.3 GiB per rank in Phase B.',
                },
                {
                  id: 'b',
                  label: 'Use Ring AllReduce for both phases because 2(P-1)/P is optimal for every message size',
                  detail: '2(P-1)/P only optimizes the bandwidth term βm; at 1 KiB the 1,022·α latency term slows Ring by 57×.',
                },
                {
                  id: 'c',
                  label: 'Use Linear Star Gather-then-Broadcast for Phase B to avoid logarithmic hops',
                  detail: 'Linear star forces Rank 0 to receive and send 511 × 128 MiB = 131 GiB serially (~5.2 seconds!).',
                },
                {
                  id: 'd',
                  label: 'Use Bruck Allgather in Phase A to eliminate all α latency terms completely',
                  detail: 'Bruck still requires ⌈log₂ P⌉ = 9 α latency rounds.',
                },
              ]}
              correctId="a"
              explanation="At P = 512 and α = 3 µs, Ring AllReduce executes 2(511) = 1,022 sequential steps, spending 3,066 µs just on latency for a 1 KiB payload—57× slower than Recursive Doubling / Binomial Tree (18 steps ≈ 54 µs). Conversely, at 128 MiB, Binomial Tree transmits full 128 MiB payloads in every round (2 × 9 × 128 MiB ≈ 2.3 GiB/rank, >92 ms), whereas Rabenseifner and Ring transmit only ~256 MiB/rank (~10.5–13.5 ms)."
            />
          ),
          notes: (
            <>
              <p>
                Check the concrete numbers for both phases at <MathFormula tex="P = 512, \alpha = 3\,\mu\text{s}" />:
              </p>
              <ul>
                <li>
                  <strong>Phase A (1 KiB):</strong> Ring executes <MathFormula tex="2(511) = 1{,}022" /> hops →{' '}
                  <code>3,066 µs</code> spent just waiting on startup latency, whereas Recursive Doubling takes{' '}
                  <code>18 × 3 = 54 µs</code> (57× faster!).
                </li>
                <li>
                  <strong>Phase B (128 MiB):</strong> Binomial Tree repeats all 128 MiB on every hop (~2.3 GiB/rank, &gt;92 ms),
                  while Rabenseifner/Ring send <MathFormula tex="\approx 2 \times 128 = 256\text{ MiB}" /> (~10–13 ms). Always
                  remember: <em>bandwidth-optimal</em> optimizes <MathFormula tex="\beta m" />, NOT wall time when{' '}
                  <MathFormula tex="P\alpha &gt; \beta m" />!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'topology-aware-exascale-staff-scaling',
      number: '9.2.2',
      title: 'Topology-Aware Exascale Scaling, GPU-Direct NIC Affinity & Staff Sizing',
      depth: 'sota',
      summary:
        'Optimize cluster rank placement across Fat-Tree and Dragonfly fabrics, bind GPUs/CPUs to same-root-complex NICs for GPU-Direct RDMA, leverage InfiniBand SHARP in-network reductions, diagnose Weak vs. Strong Scaling cliffs, and run the interactive POE lab.',
      prerequisites: [
        'Section 9.2.1: α–β collective cost model & algorithm crossover',
        'Chapter 5 (parallel-05-openmp-stencils): Dual-socket NUMA & PCIe locality',
      ],
      terms: [
        'Fat-Tree (Clos) vs. Dragonfly Topology',
        'GPU-Direct RDMA (GDR) & PCIe Affinity',
        'InfiniBand SHARP (In-Network Reduction)',
        'Weak Scaling vs. Strong Scaling Cliffs',
        'Slurm --cpu-bind / --gpu-bind',
      ],
      slides: [
        {
          id: 'fat-tree-dragonfly-nic-affinity',
          title: 'Cluster Fabrics & Intra-Node Affinity: Fat-Tree, Dragonfly & GPU-Direct RDMA (GDR)',
          subtitle: 'Eliminating cross-spine oversubscription hops and cross-NUMA (Non-Uniform Memory Access) PCIe (Peripheral Component Interconnect Express) bottlenecks via Network Interface Controller (NIC) affinity',
          tag: 'Internals & Topology · Section 9.2.2',
          fragments: 2,
          takeaway:
            'Topology-aware rank placement keeps communicating peers under the same leaf switch or Dragonfly group, while NUMA/PCIe-aligned NIC binding preserves full GPU-Direct RDMA (GDR) bandwidth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ExascaleTopologiesSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Fat-Tree (Clos) vs. Dragonfly Fabrics
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <strong>Fat-Tree (Clos)</strong> provides uniform hop count, but real clusters often deploy 2:1 or 3:1{' '}
                      <em>oversubscribed</em> spine uplinks—scattering a job across pods cuts bisection bandwidth silently.{' '}
                      <strong>Dragonfly</strong> (e.g., HPE Slingshot-11 on exascale Frontier/El Capitan) connects router groups
                      all-to-all optically (≤ 3 global hops) with adaptive routing (UGAL) to dodge congested paths.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      GPU-Direct RDMA (GDR) &amp; PCIe Affinity
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Multi-GPU servers pair each GPU with a dedicated 400 Gb/s NIC on the same Peripheral Component Interconnect
                      Express (PCIe) switch (<code>PIX</code> distance). If Slurm or MPI binds Rank 0 to GPU 0 on Socket 0 but
                      picks NIC 1 on Socket 1, packets bounce across the CPU NUMA link (<code>SYS</code> path), halving RDMA
                      throughput and spiking latency!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three cluster diagrams above from left to right:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Clos Fat-Tree):</strong> Keeps 1:1 full bisection inside a leaf pod, but oversubscribed
                  spine uplinks (e.g., 3:1) throttle inter-pod traffic—meaning scattered Slurm jobs pay a steep fabric tax.
                </li>
                <li>
                  <strong>Panel B (Dragonfly):</strong> Connects local router groups with sparse global optical links, using
                  adaptive/valiant routing to dodge congestion.
                </li>
                <li>
                  <strong>Panel C (Intra-Node PCIe/NUMA NIC Affinity):</strong> Always pair GPU 0–3 with Socket 0’s NIC (
                  <code>mlx5_0</code>) rather than crossing Socket 1’s UPI/Infinity Fabric path (<code>SYS</code>). In Slurm,
                  request <code>#SBATCH --switches=1</code> when feasible and enforce{' '}
                  <code>MPICH_OFI_NIC_POLICY=NUMA</code> / <code>NCCL_NET_GDR_LEVEL=PIX</code>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Technology-Driven, Highly-Scalable Dragonfly Topology',
              authors: 'Kim, J., Dally, W. J., Scott, S., & Abts, D.',
              venue: 'ISCA ’08: Proceedings of the 35th Annual International Symposium on Computer Architecture, pp. 77–88',
              year: 2008,
            },
            {
              label: 'An In-Depth Analysis of the Slingshot Interconnect',
              authors: 'De Sensi, D., Di Girolamo, S., McMahon, K. H., Roweth, D., & Hoefler, T.',
              venue: 'SC20: International Conference for High Performance Computing, Networking, Storage and Analysis (IEEE)',
              year: 2020,
            },
          ],
        },
        {
          id: 'sota-sharp-and-scaling-cliffs',
          title: '2024–2026 State of the Art (SOTA): In-Network SHARP & 10,000-GPU Scaling Cliffs',
          subtitle: 'Switch-level aggregation via Scalable Hierarchical Aggregation and Reduction Protocol (SHARP) & NVLink SHARP (NVLS)',
          tag: 'State of the Art · Exascale & AI Clusters',
          fragments: 2,
          takeaway:
            'In-network reduction (SHARP / NVLS) halves cross-fabric AllReduce bytes by summing inside switch ASICs, yet 10,000-GPU runs still hit Strong Scaling Amdahl network floors and Weak Scaling straggler-jitter walls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SharpAndScalingCliffsSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SHARP &amp; NVSwitch In-Network Reduction
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Instead of endpoints exchanging <MathFormula tex="2m" /> bytes in Ring/Rabenseifner,{' '}
                      <strong>Scalable Hierarchical Aggregation and Reduction Protocol (SHARP)</strong> on InfiniBand Quantum-2/X800
                      switches (and NVLink SHARP <code>NVLS</code> inside NVSwitch) sums FP16/BF16/FP32 vectors directly inside
                      the switch tree, cutting bisection traffic in half and bounding latency to physical switch hops.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Strong vs. Weak Scaling Cliffs at 10,000+ GPUs
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <strong>Strong Scaling</strong> (fixed global problem, increasing <MathFormula tex="P" />) crashes into an
                      Amdahl floor as local step compute <MathFormula tex="T_1/P" /> drops below{' '}
                      <MathFormula tex="\alpha \log P" />. <strong>Weak Scaling</strong> (constant work/rank) stays near-linear
                      until tail stragglers—OS jitter, thermal clock throttling, or optical link Cyclic Redundancy Check (CRC) retries—stall all{' '}
                      <MathFormula tex="10{,}000" /> ranks at every synchronous collective!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B above together. In <strong>Panel A</strong>, InfiniBand Quantum-2{' '}
                <strong>SHARP</strong> (and NVSwitch <strong>NVLS</strong>) executes floating-point summation right inside
                the switch tree ASICs—so endpoints send <MathFormula tex="1 \cdot m" /> up and receive a hardware-multicast{' '}
                <MathFormula tex="1 \cdot m" /> down, slicing cross-fabric bisection traffic in half.
              </p>
              <p>
                Even with in-switch reduction, <strong>Panel B</strong> shows why frontier 2024–2026 runs at{' '}
                <MathFormula tex="10{,}000\text{–}100{,}000" /> GPUs still stall: if any single rank has just a 0.01% chance
                of thermal throttling, OS jitter, or link retry per step, almost every global barrier hits a straggler (
                <MathFormula tex="1 - 0.9999^{10000} \approx 63\%" />)! That pushes modern AI stacks toward gradient
                bucketing, async overlap, and instant telemetry health checks.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scalable Hierarchical Aggregation Protocol (SHARP): A Hardware Architecture for Efficient Data Reduction',
              authors: 'Graham, R. L., Bureddy, D., Lui, P., Shainer, G., et al.',
              venue: 'First International Workshop on Communication Optimizations in HPC (COMHPC), IEEE',
              year: 2016,
            },
          ],
        },
        {
          id: 'staff-cluster-diagnostics-sizing',
          title: 'Staff Production Playbook: Slurm Binding, OSU Benchmarks & Sizing Math',
          subtitle: 'Command-Line Interface (CLI) verification with Ohio State University (OSU) micro-benchmarks & 1,024-GPU sizing',
          tag: 'Staff App · Diagnostics & Sizing',
          fragments: 1,
          takeaway:
            'Verify CPU/GPU/NIC topology with srun bindings, nvidia-smi topo -m, ibstat, and osu_allreduce before launching multi-day runs—never assume default launcher bindings preserve GPU-Direct affinity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Exascale MPI + GPU Cluster Diagnostic & Binding Workflow (Bash)"
                filename="cluster_diag.sh"
                language="bash"
                code={`# 1. Verify PCIe/NVLink GPU-to-NIC topology & active RDMA link speed
nvidia-smi topo -m
ibstat | grep -E "State:|Rate:|Link layer:"

# 2. Launch with strict Slurm NUMA/GPU/NIC affinity & inspect rank bindings
export MPICH_OFI_NIC_POLICY=NUMA
export NCCL_NET_GDR_LEVEL=PIX
srun -N 16 --ntasks-per-node=8 --gpus-per-node=8 \\
     --cpu-bind=cores --gpu-bind=closest \\
     ./osu_allreduce -m 4:67108864 -x 20 -i 100

# 3. Open MPI equivalent: print exact socket/core placement per rank
mpirun -np 128 --map-by ppr:4:numa:PE=8 --bind-to core --report-bindings ./solver`}
                steps={[
                  {
                    title: 'Check GPU-to-NIC matrix & IB link rate',
                    lines: [2, 3],
                    tag: 'Hardware Audit',
                    explanation:
                      'nvidia-smi topo -m must show PIX (same PCIe switch) or PXB between each GPU and its paired mlx5_X Network Interface Controller (NIC)—never SYS (cross-NUMA). ibstat confirms InfiniBand Next Data Rate (NDR, 400 Gb/s) LinkUp vs. degraded 100/200 Gb/s fallback.',
                  },
                  {
                    title: 'Pin Slurm tasks + OSU AllReduce sweep',
                    lines: [6, 7, 8, 9, 10],
                    tag: 'Micro-Benchmark',
                    explanation:
                      'osu_allreduce sweeps 4 B to 64 MiB to reveal exact latency α (~1.8–3 µs), crossover hump, and sustained bus bandwidth. Always run this smoke test on newly allocated nodes!',
                  },
                  {
                    title: 'Verify Open MPI binding map',
                    lines: [13],
                    tag: 'Rank Placement',
                    explanation:
                      '--map-by ppr:4:numa:PE=8 --bind-to core --report-bindings prints the exact physical core mask for every rank, catching silent core oversubscription or unpinned OS migration.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Sizing Math: 1,024-GPU (128-Node) AllReduce Budget">
                  Suppose 128 nodes × 8 GPUs (1,024 GPUs total) each have 8 × 400 Gb/s NDR IB NICs (50 GB/s/GPU unidirectional,
                  ~44 GB/s effective goodput). Syncing a <strong>1 GiB</strong> FP16/BF16 gradient bucket via Ring/Rabenseifner
                  AllReduce moves <MathFormula tex="\approx 2\,\text{GiB}" /> per GPU across inter-node links (once local NVLink
                  reduces intra-node): <MathFormula tex="2.0\,\text{GB} / 44\,\text{GB/s} \approx 45.5\,\text{ms}" /> (dropping to{' '}
                  <MathFormula tex="\sim 23\,\text{ms}" /> with SHARP). If an oversubscribed leaf-spine fabric cuts per-NIC
                  bisection to 15 GB/s, AllReduce balloons to <MathFormula tex="133\,\text{ms}" />—dominating step time!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two-part diagnostic workflow shown above. First, run the 3 commands in{' '}
                <code>cluster_diag.sh</code> before scaling out: inspect PCIe/NVLink/NIC affinity with{' '}
                <code>nvidia-smi topo -m</code>, confirm direct InfiniBand counters with <code>ibstat</code> /{' '}
                <code>rdma link show</code>, and verify MPI host/device binding with <code>mpirun ... nvidia-smi</code>. In
                PyTorch / Megatron-LM / NCCL, run a 2-node canary with <code>NCCL_DEBUG=INFO NCCL_DEBUG_SUBSYS=INIT,NET</code>{' '}
                to verify <code>NET/IB ... [GDRDMA]</code> rather than silent <code>NET/Socket</code> fallback.
              </p>
              <p>
                Second, check the back-of-the-envelope capacity math below it: synchronizing a <strong>1.0 GB</strong> tensor
                over <strong>44 GB/s</strong> effective per-node NIC moves <MathFormula tex="2.0\text{ GB}" /> in Ring
                AllReduce (<strong>45.5 ms</strong>, or <strong>~23 ms</strong> with SHARP), whereas a 3:1 oversubscribed
                fabric cutting bisection to <code>15 GB/s</code> blows step comm out to <strong>133 ms</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'mpi-collectives-topology-poe-lab',
          title: 'Interactive Lab: Rendezvous Deadlock, Halo Overlap & Alpha-Beta AllReduce',
          subtitle: 'Predict → Observe → Explain (POE): explore protocol thresholds, non-blocking overlap, and Ring vs. Tree vs. Rabenseifner crossovers',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Predict first: Rendezvous RTS/CTS deadlocks naive reciprocal sends above the eager limit, MPI_Irecv/Isend hides halo latency behind interior work, and Rabenseifner wins both small-α and large-β regimes.',
          visual: <MpiCollectivesTopologyLab />,
          notes: (
            <>
              <p>
                Explore all four presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Send/Recv Deadlock):</strong> Watch 4 KiB pass via Eager buffering and 64 KiB deadlock in
                  Rendezvous RTS/CTS, then verify how <code>MPI_Sendrecv</code> / <code>MPI_Irecv</code> resolves it.
                </li>
                <li>
                  <strong>Preset 2 (Isend/Irecv Overlap):</strong> Observe how posting <code>MPI_Irecv</code>/<code>MPI_Isend</code>{' '}
                  before interior compute shrinks step latency from 3.4 ms to 2.2 ms.
                </li>
                <li>
                  <strong>Preset 3 (AllReduce Crossover):</strong> Compare Binomial Tree, Ring, and Rabenseifner at 4 KiB vs. 64
                  MiB across 64 ranks.
                </li>
                <li>
                  <strong>Preset 4 (Custom Sandbox):</strong> Sweep message sizes, eager thresholds, halo/interior timings, and rank
                  counts <MathFormula tex="P" /> up to 512 live.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-exascale-topology-placement',
          title: 'Diagnostic Check: Multi-Node GPU-Direct Affinity & Fabric Oversubscription',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Multi-node AllReduce collapses whenever ranks span oversubscribed spine tiers or pair GPUs with cross-NUMA NICs, forcing host-memory bounce copies instead of direct PCIe GPU-Direct RDMA.',
          visual: (
            <CheckQuestion
              scenario="A 128-GPU (16-node × 8-GPU) training job runs 2.4× slower in AllReduce than the same binary benchmarked on 16 nodes inside a single leaf rack. Running nvidia-smi topo -m on a node shows GPUs 0–3 on Socket 0 (mlx5_0) and GPUs 4–7 on Socket 1 (mlx5_1), while NCCL/MPI logs print GPUDirect RDMA disabled (SYS path) and Slurm placed the 16 nodes across 4 separate spine-connected pods with 3:1 oversubscription."
              prompt="Which pair of root causes explains the 2.4× AllReduce slowdown, and how should a Staff engineer fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Switching from Ring AllReduce to Linear Star Gather removes cross-pod spine traffic',
                  detail: 'Linear Star still traverses the spine switches and serializes 127× traffic onto Rank 0.',
                },
                {
                  id: 'b',
                  label: 'Lowering the MPI eager threshold to 0 bytes bypasses PCIe switches completely',
                  detail: 'Eager threshold controls software bounce buffering, not physical PCIe/NUMA topology.',
                },
                {
                  id: 'c',
                  label: 'InfiniBand SHARP switches cannot run on multi-node jobs larger than 8 GPUs',
                  detail: 'SHARP is explicitly designed to accelerate multi-node switch-tree reductions.',
                },
                {
                  id: 'd',
                  label: 'Ranks are bound to cross-socket NICs (SYS path disables GDR, bouncing through CPU DRAM) AND Slurm scattered nodes across 4 pods hitting 3:1 spine oversubscription; fix with --cpu-bind=cores --gpu-bind=closest + NUMA NIC affinity and contiguous single-leaf/pod Slurm placement',
                  detail: 'Co-locating ranks inside one leaf/pod eliminates 3:1 spine oversubscription, and PIX/NUMA NIC affinity restores zero-copy GPU-Direct RDMA.',
                },
              ]}
              correctId="d"
              explanation="Two compounding topology bugs hit simultaneously: (1) intra-node ranks paired GPUs with cross-NUMA NICs (SYS path), disabling direct PCIe GPU-Direct RDMA and forcing data through CPU DRAM and QPI/UPI/Infinity Fabric; (2) inter-node Slurm placement scattered 16 nodes across 4 pods, throttling bisection bandwidth through a 3:1 oversubscribed spine. Binding each GPU to its local socket/NIC (MPICH_OFI_NIC_POLICY=NUMA / NCCL_NET_GDR_LEVEL=PIX, --gpu-bind=closest) and requesting contiguous leaf/switch placement restores full wire-rate AllReduce."
            />
          ),
          notes: (
            <>
              <p>
                Notice why this single check pulls together everything in Section 9.2.2: two independent infrastructure flaws
                compounded into a <strong>2.4×</strong> wall-time collapse. Inside each server, misbound GPUs crossed the
                socket interconnect (<code>SYS</code> path), disabling GPU-Direct RDMA and forcing buffers to bounce through
                CPU DRAM; across the cluster, unpinned Slurm placement scattered 16 nodes across 4 pods through a 3:1
                oversubscribed spine.
              </p>
              <p>
                This dual check—intra-node PCIe/NUMA NIC affinity (<code>--gpu-bind=closest</code>,{' '}
                <code>MPICH_OFI_NIC_POLICY=NUMA</code>) paired with contiguous leaf/pod placement—is the standard triage play
                for multi-node scaling cliffs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
