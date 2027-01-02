import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MetricChart } from '@/primitives';

function IaAndFidelitySvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Information architecture validation loop from Open Card Sort through Closed Sort and Tree Testing"
    >
      <defs>
        <marker id="iaArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* Step 1 */}
      <rect x="18" y="34" width="215" height="142" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="125" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">1. Open Card Sort</text>
      <text x="125" y="82" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Users group 30–50 items</text>
      <text x="125" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">and invent category names.</text>
      <rect x="38" y="114" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="125" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Output: Mental Taxonomy</text>
      <text x="125" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Similarity matrix &amp; clusters</text>

      <line x1="236" y1="105" x2="276" y2="105" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#iaArrow)" />

      {/* Step 2 */}
      <rect x="282" y="34" width="215" height="142" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="389" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">2. Closed Card Sort</text>
      <text x="389" y="82" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Users place items into your</text>
      <text x="389" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">proposed fixed categories.</text>
      <rect x="302" y="114" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="389" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Output: Agreement %</text>
      <text x="389" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Flags ambiguous labels (&lt;60%)</text>

      <line x1="500" y1="105" x2="540" y2="105" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#iaArrow)" />

      {/* Step 3 */}
      <rect x="546" y="34" width="215" height="142" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="653" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">3. Tree Testing</text>
      <text x="653" y="82" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Text-only sitemap; zero</text>
      <text x="653" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">visual polish or search bar.</text>
      <rect x="566" y="114" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="653" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Output: Findability Proof</text>
      <text x="653" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Success % &amp; Directness %</text>
    </svg>
  );
}

export const informationArchitectureAndPrototypingTopic: Topic = {
  id: '02-information-architecture-and-prototyping',
  number: '3.2',
  title: 'Information Architecture & Prototyping Fidelity',
  summary:
    'Validate navigation hierarchies cheaply with card sorting and tree testing, then match prototype fidelity to the riskiest open question.',
  status: 'ready',
  sections: [
    {
      id: 'sec-ia-and-prototyping',
      number: '3.2.1',
      title: 'Card Sorting, Tree Testing & Strategic Prototyping',
      depth: 'mechanism',
      summary:
        'Why teams ship pretty unfindable navigation — and how to test structure before spending weeks building high-fidelity UI.',
      terms: ['Information Architecture (IA)', 'Open Card Sort', 'Closed Card Sort', 'Tree Testing', 'Directness', 'Wizard-of-Oz'],
      slides: [
        {
          id: 'hci-3-2-1-s1',
          title: 'The IA Validation Pipeline: Structure Before Visuals',
          subtitle: 'If users cannot navigate your text outline, prettier CSS will not save them',
          tag: 'Visual Diagram',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <IaAndFidelitySvg />
              <Callout kind="invariant" title="Directness Matters as Much as Success">
                In a <strong>tree test</strong>, 85% Success with only 35% <strong>Directness</strong> means users eventually found the page —
                only after backtracking through 3 wrong branches! That signals overlapping category names (“Settings” vs. “Preferences” vs. “Account”).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Think of <strong>card sorting</strong> as bottom-up discovery and <strong>tree testing</strong> as top-down verification.
              Run an <em>Open Card Sort</em> first (15–30 participants is plenty for strong cluster signals) to see how users naturally group concepts
              in their own words. Run a <em>Closed Card Sort</em> once you draft a candidate menu to catch orphan items with low agreement.
              Finally, strip away icons and CSS and run a <em>Tree Test</em>: “Where would you rotate an API key?” If participants click
              <code>Security</code>, backtrack, try <code>Billing</code>, and finally land in <code>Developer</code>, fix the taxonomy before writing a line of React!
            </p>
          ),
        },
        {
          id: 'hci-3-2-1-s2',
          title: 'The Prototyping Fidelity Ladder: Cheap Failures First',
          subtitle: 'Match prototype fidelity to the riskiest hypothesis you need to falsify',
          tag: 'Trade-Off Chart',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Iteration Speed (Revisions Possible per Workday)"
                defaultScale="log"
                items={[
                  { label: 'Paper / Whiteboard Sketch', sublabel: 'Best for diverging concepts; honest critiques!', value: 20, displayValue: '~20 / day', tone: 'ok' },
                  { label: 'Clickable Wireframe', sublabel: 'Tests flow & IA without color bikeshedding', value: 8, displayValue: '~8 / day', tone: 'teal' },
                  { label: 'Wizard-of-Oz (Human Backend)', sublabel: 'Tests AI/voice UX before training ML models', value: 3, displayValue: '~3 / day', tone: 'warn' },
                  { label: 'Coded Vertical Slice', sublabel: 'Tests real latency, touch feel & state edge cases', value: 1, displayValue: '≤1 / day', tone: 'danger' },
                ]}
                footnote="High-fidelity mockups invite nitpicking about border radius while hiding broken flows!"
              />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>2024–2026 SOTA: Prompt-to-Code Prototyping Trap</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  AI coding tools cut the cost of building polished UI shells to minutes — creating a subtle hazard: stakeholders mistake
                  a realistic-looking demo for a validated product. Keep testing <strong>real edge cases</strong> (empty data, slow 3G, 200-char names)
                  and preserve multiple divergent options early so teams don’t anchor prematurely on the first generated screen.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Every fidelity tier answers a different question. Use <strong>paper sketches</strong> when you want bold, honest structural feedback
              (people hesitate to criticize a pixel-perfect mockup!). Use <strong>Wizard-of-Oz</strong> when building an AI or voice feature:
              a human researcher quietly types responses behind the curtain so you learn whether users even <em>want</em> the workflow before spending
              months on inference pipelines. Save <strong>coded prototypes</strong> for testing real frame rate, keyboard focus, scroll physics, and errors.
            </p>
          ),
        },
        {
          id: 'hci-3-2-1-s3',
          title: 'Retrieval Check: Choosing the Right Validation Method',
          subtitle: 'Pick the test that isolates taxonomy ambiguity',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You already designed a 3-level settings sidebar with 40 items and want to measure whether users can locate 'Revoke Webhook Secret' without being biased by icons, color, or search. Which method fits best?"
              options={[
                { id: 'a', label: 'Tree testing — present the text-only hierarchy and measure Success % and Directness %.' },
                { id: 'b', label: 'High-fidelity A/B test on button drop-shadow opacity.' },
                { id: 'c', label: 'Open card sort with zero labels provided.' },
                { id: 'd', label: 'KLM keystroke timing proof for typing the webhook URL.' },
              ]}
              correctId="a"
              explanation="Tree testing isolates Information Architecture strictly using a stripped text-only menu tree, measuring both whether users find the destination (Success %) and whether they go straight there without backtracking (Directness %)."
            />
          ),
          notes: (
            <p>
              Remember: Open Card Sort <em>discovers</em> a taxonomy; Closed Card Sort <em>refines</em> category membership;
              Tree Testing <em>validates</em> findability inside the finished navigation tree.
            </p>
          ),
        },
      ],
    },
  ],
};
