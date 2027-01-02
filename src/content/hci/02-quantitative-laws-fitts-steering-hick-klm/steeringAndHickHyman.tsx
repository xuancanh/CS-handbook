import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { FittsHickSteeringLab } from './labs/FittsHickSteeringLab';

function SteeringTunnelSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Cascading menu steering failure versus triangular safe-zone aim cone"
    >
      {/* Left: Broken narrow tunnel */}
      <rect x="14" y="12" width="366" height="180" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="197" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Broken: Strict L-Shaped Steering Tunnel
      </text>
      <rect x="34" y="52" width="130" height="114" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="38" y="88" width="122" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="99" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Export ▸</text>
      <rect x="166" y="88" width="178" height="84" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="255" y="140" textAnchor="middle" fontSize="10" fill="var(--text)">Submenu: PDF / CSV / PNG</text>
      {/* Diagonal overshoot */}
      <line x1="88" y1="100" x2="230" y2="146" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <circle cx="152" cy="121" r="6" fill="var(--danger)" />
      <text x="210" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Crosses row below → submenu snaps shut!
      </text>

      {/* Right: Safe triangle */}
      <rect x="400" y="12" width="366" height="180" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="583" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Fixed: Safe-Triangle Hover Grace Zone
      </text>
      <rect x="420" y="52" width="130" height="114" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="424" y="88" width="122" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="485" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Export ▸</text>
      <rect x="552" y="88" width="178" height="84" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="641" y="140" textAnchor="middle" fontSize="10" fill="var(--text)">Submenu: PDF / CSV / PNG</text>
      {/* Safe triangle overlay */}
      <polygon points="474,100 552,88 552,172" fill="var(--ok)" opacity="0.24" stroke="var(--ok)" strokeWidth="2" />
      <line x1="474" y1="100" x2="616" y2="146" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="605" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Diagonal path inside triangle stays open!
      </text>
    </svg>
  );
}

export const steeringAndHickHymanTopic: Topic = {
  id: '02-steering-and-hick-hyman',
  number: '2.2',
  title: 'Accot–Zhai Steering Law & Hick–Hyman Choice Law',
  summary:
    'Why steering through cascading menus grows linearly worse than pointing, how Shannon entropy governs menu decision time, and how to test all three laws live.',
  status: 'ready',
  sections: [
    {
      id: 'sec-steering-and-hick',
      number: '2.2.1',
      title: 'Constrained Steering vs. Information-Theoretic Decision Time',
      depth: 'mechanism',
      summary:
        'Derive Accot–Zhai steering time, Hick–Hyman choice entropy, and explore their trade-offs in the interactive lab.',
      terms: ['Accot–Zhai Steering Law', 'Hick–Hyman Law', 'Safe Triangle', 'Choice Entropy'],
      slides: [
        {
          id: 'hci-2-2-1-s1',
          title: 'Accot–Zhai Steering Law: Why Cascading Menus Feel Fragile',
          subtitle: 'Pointing scales logarithmically; staying inside a tunnel scales linearly!',
          tag: 'Formula & Intuition',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                <div style={{ textAlign: 'center' }}>
                  <MathFormula tex="T_{\text{steer}} = a + b \int_{C} \frac{ds}{W(s)} \quad \xrightarrow{\text{constant width } W} \quad T_{\text{steer}} = a + b \cdot \frac{A}{W}" display />
                </div>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  <strong>A</strong> = path length along curve C; <strong>W(s)</strong> = allowed corridor width at position s; <strong>a, b</strong> = empirically fit device constants.
                </p>
              </div>
              <SteeringTunnelSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)' }}>Linear Penalty A / W</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', margin: '3px 0 0', lineHeight: 1.45 }}>
                      If a submenu tunnel doubles in length from 120 px to 240 px (row height W = 24 px), ID jumps from 5 to <strong>10</strong> — doubling the steering term.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>Production Fix: Safe Triangle</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', margin: '3px 0 0', lineHeight: 1.45 }}>
                      Amazon’s mega-menu and macOS/GTK menus keep the submenu alive when the cursor moves diagonally inside the triangle toward the child panel — converting steering back into fast Fitts pointing!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Accot and Zhai (1997) proved one of the most striking laws in HCI: keeping a pointer inside a corridor of width <code>W</code>
              and length <code>A</code> (like sliding a scrollbar, drawing inside a path, or navigating a nested flyout menu) is equivalent to
              taking an infinite chain of tiny Fitts steps — so the logarithm turns into a <strong>linear integral</strong> <code>A / W</code>!
              That is why 3-level nested hover menus feel miserable and why the famous <strong>safe-triangle grace zone</strong> dramatically
              boosts speed and eliminates accidental collapses.
            </p>
          ),
        },
        {
          id: 'hci-2-2-1-s2',
          title: 'Hick–Hyman Law: Decision Time Scales with Entropy',
          subtitle: 'Making common choices predictable cuts reaction time without hiding items',
          tag: 'Formula & Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Equal-Probability Case (Hick, 1952)</div>
                  <MathFormula tex="T = a + b \log_2(N + 1)" display />
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', margin: 0 }}>
                    <strong>N</strong> = number of equally likely choices (+1 accounts for the “no stimulus / none” state); typical <code>a ≈ 200 ms</code>, <code>b ≈ 155 ms/bit</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Unequal Probabilities (Hyman, 1953)</div>
                  <MathFormula tex="T = a + b \sum_{i=1}^{N} p_i \log_2\!\left(\frac{1}{p_i}\right)" display />
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', margin: 0 }}>
                    <strong>pᵢ</strong> = probability option i is chosen. The sum is <strong>Shannon entropy H</strong> (bits) — lower entropy means faster choices!
                  </p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>Worked: 7 Equal Choices (N = 7)</div>
                    <div style={{ fontSize: '0.8rem', marginTop: 4 }}>
                      <MathFormula tex="H = \log_2(7+1) = 3.0\text{ bits}" display />
                      <MathFormula tex="T = 200 + 155(3.0) = 665\text{ ms}" display />
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>When Hick Fails (Critical Caveat!)</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', margin: '4px 0 0', lineHeight: 1.45 }}>
                      Hick–Hyman assumes <strong>known, ordered, or learned</strong> items. On an unsorted, unfamiliar 30-item menu, linear visual scanning
                      (<MathFormula tex="O(N)" />, ~30–50 ms per item) dominates over the neat <MathFormula tex="O(\log N)" /> curve!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Don’t fall for the superficial UX blog myth “never have more than 5 items because of Hick’s Law!” First, the growth is
              <strong> logarithmic</strong> — doubling from 8 to 16 organized choices adds only 1 bit (~155 ms). Second, Hyman proved
              that if one option is chosen 80% of the time, entropy drops dramatically. Third, if you blindly split a 12-item flat menu into
              three 4-item submenus, you force the user to pay the fixed intercept <code>a ≈ 200 ms</code> <em>multiple times</em>, which often
              makes the “minimal” menu slower!
            </p>
          ),
        },
        {
          id: 'hci-2-2-1-s3',
          title: 'Interactive Lab: Fitts, Steering & Hick–Hyman Sandbox',
          subtitle: 'Adjust D, W, screen-edge clamping, tunnel length A, N, and probability skew',
          tag: 'Interactive Lab',
          visual: <FittsHickSteeringLab />,
          notes: (
            <p>
              Switch across all three tabs! In <strong>Fitts</strong>, toggle screen-edge pinning on a tiny 16 px icon to watch hundreds of
              milliseconds vanish. In <strong>Steering</strong>, drag tunnel length A up to 480 px and compare linear Accot–Zhai cost against
              logarithmic Fitts pointing. In <strong>Hick–Hyman</strong>, compare a flat list against a 2-level grouped menu to see the exact
              point where extra intercepts outweigh smaller per-level choices.
            </p>
          ),
        },
        {
          id: 'hci-2-2-1-s4',
          title: 'Retrieval Check: Choosing Between Steering, Fitts & Hick',
          subtitle: 'Identify which law dominates a deep hover menu failure',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A desktop app puts 'Export CSV' inside a 3-level cascading hover menu (each row is 22 px tall, horizontal travel per level is 180 px). Why does adding a safe-triangle hover delay make this menu dramatically faster?"
              options={[
                { id: 'a', label: 'It converts a linear Accot–Zhai steering task (A/W) along narrow rows into a direct diagonal Fitts pointing movement.' },
                { id: 'b', label: 'It eliminates the hardware display refresh rate.' },
                { id: 'c', label: 'It decreases the Shannon entropy of the CSV format.' },
                { id: 'd', label: 'It doubles the number of available working-memory slots to 8.' },
              ]}
              correctId="a"
              explanation="Strict nested hover menus enforce a narrow horizontal corridor (Accot–Zhai linear A/W penalty). A safe-triangle grace zone allows diagonal motion directly to the submenu, turning constrained steering back into fast logarithmic Fitts pointing."
            />
          ),
          notes: (
            <p>
              Notice how the mathematical difference between linear <code>O(A/W)</code> and logarithmic <code>O(log₂(1+D/W))</code> directly
              informs a real frontend engineering algorithm: a 3-line point-in-triangle geometry check!
            </p>
          ),
        },
      ],
    },
  ],
};
