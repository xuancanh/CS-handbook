import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';

export const vestibularSafetyAndInclusiveDesignTopic: Topic = {
  id: '03-vestibular-safety-and-inclusive-design',
  number: '4.3',
  title: 'Vestibular Safety, Reduced Motion & Universal Design',
  summary:
    'Protect users from motion-induced vertigo and photosensitive seizures using OS media preferences, apply the 7 Principles of Universal Design, and run balanced manual+automated audits.',
  status: 'ready',
  sections: [
    {
      id: 'sec-vestibular-inclusive',
      number: '4.3.1',
      title: 'Vestibular Triggers, Seizure Safety & Curb-Cut Engineering',
      depth: 'sota',
      summary:
        'Understand the sensory-conflict mechanism behind UI vertigo, safe flash limits (SC 2.3.1), and why real-user testing outperforms overlay widgets.',
      terms: ['Vestibular Disorder', 'prefers-reduced-motion', 'Sensory Conflict', 'SC 2.3.1 Three Flashes', 'Curb-Cut Effect', 'Accessibility Overlay Trap'],
      slides: [
        {
          id: 'hci-4-3-1-s1',
          title: 'Why Parallax Scrolling Physically Sickens Millions of Users',
          subtitle: 'Sensory mismatch between inner-ear balance fluids and large GPU animations',
          tag: 'Human Physiology',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)' }}>Harmful Motion Patterns (Vestibular Triggers)</div>
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>Multi-layer parallax scroll-jacking (opposite speeds)</li>
                      <li>Full-screen zoom / dolly transitions (&gt;1/3 viewport)</li>
                      <li>Rapid spinning loaders &amp; elastic bounce modals</li>
                      <li>Flashing &gt;3 times/second (SC 2.3.1 — photosensitive seizure hazard!)</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)' }}>Safe Reduced-Motion Equivalents</div>
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>Honor OS <code>@media (prefers-reduced-motion: reduce)</code></li>
                      <li>Replace spatial zooms with gentle <strong>cross-fades</strong> (opacity only)</li>
                      <li>Disable auto-playing carousels &amp; offer explicit Play/Pause</li>
                      <li>Snap scroll instantaneously (no forced smooth-scroll whip)</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Reduced Motion ≠ Zero Feedback">
                Never strip status changes completely when <code>reducedMotion</code> is enabled — instead, replace <em>vestibular movement</em>
                (scale, slide, parallax) with calm non-spatial cues (instant color border, subtle fade, static checkmark).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Motion sickness in UI happens through the exact same neurological conflict as seasickness: your <strong>eyes</strong> report
              large-field acceleration across a 27-inch monitor while your <strong>inner ear (vestibular system)</strong> reports sitting completely
              still in a chair. Over 35% of adults over 40 experience some vestibular sensitivity! And note the harder safety rule:
              <strong>SC 2.3.1</strong> forbids anything flashing more than <strong>3 times per second</strong> across a bright area to prevent
              life-threatening photosensitive seizures.
            </p>
          ),
        },
        {
          id: 'hci-4-3-1-s2',
          title: '2024–2026 Reality Check: Automated Scanners vs. Manual Audits',
          subtitle: 'Why automated linters catch only ~30–40% of real accessibility barriers',
          tag: 'Staff Production Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Balanced CI + Human Accessibility Pipeline</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.55rem', marginTop: 4 }}>
                  {[
                    { k: 'Layer 1 — Automated CI', d: 'axe-core, Lighthouse, ESLint jsx-a11y. Catches missing alt, contrast fails, duplicate IDs on every PR.' },
                    { k: 'Layer 2 — Keyboard Sweep', d: 'Unplug mouse for 5 minutes: Tab, Shift+Tab, Escape, focus traps, visible 2 px ring, skip link.' },
                    { k: 'Layer 3 — Assistive User Test', d: 'VoiceOver/NVDA walkthrough + disabled co-designers. Catches nonsensical alt text & broken task flows!' },
                  ].map((x) => (
                    <div key={x.k} className="panel-box" style={{ minWidth: 0, background: 'var(--bg-elevated)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--accent)' }}>{x.k}</div>
                      <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.45 }}>{x.d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <Callout kind="pitfall" title="Avoid Third-Party “One-Line JS Overlay” Widgets">
                Automated scanners and regulators (FTC 2025 enforcement, European Accessibility Act) emphasize that bolt-on overlay scripts
                cannot fix broken HTML semantics, missing form associations, or keyboard focus traps — and often <em>conflict</em> with a user’s
                own tuned screen reader! Fix accessibility directly in source components and design tokens.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Remember: an automated tool can prove an <code>&lt;img&gt;</code> has an <code>alt</code> attribute — it cannot tell whether
              <code>alt=&quot;image123.png&quot;</code> makes any sense! Pair fast automated CI gates (preventing regressions like low contrast)
              with a 5-minute mouse-free keyboard sweep and periodic real assistive-tech testing. That completes our foundations of Human–Computer Interaction!
            </p>
          ),
        },
        {
          id: 'hci-4-3-1-s3',
          title: 'Retrieval Check: Vestibular Safety & Motion Preferences',
          subtitle: 'Choose the right reduced-motion behavior for a modal transition',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="When a user has OS prefers-reduced-motion: reduce enabled, what is the best replacement for a 600 ms full-screen zooming parallax transition?"
              options={[
                { id: 'a', label: 'Replace the spatial zoom/parallax with an instant state change or gentle ≤150 ms opacity cross-fade while keeping feedback clear.' },
                { id: 'b', label: 'Double the zoom speed to 150 ms so it feels snappier.' },
                { id: 'c', label: 'Flash the screen white 5 times per second as a non-motion cue.' },
                { id: 'd', label: 'Suppress the modal content silently so the user receives no confirmation.' },
              ]}
              correctId="a"
              explanation="Cross-fading opacity or snapping instantaneously removes the vestibular sensory-conflict trigger while preserving clear status feedback. Fast flashes (>3/s) violate SC 2.3.1 seizure safety."
            />
          ),
          notes: (
            <p>
              Great work! You can now also test the exact same <code>reducedMotion</code> context flag directly across every interactive lab
              in this handbook.
            </p>
          ),
        },
        {
          id: 'hci-4-3-1-s4',
          title: 'Retrieval Check: Why Automated A11y Checks Are Insufficient',
          subtitle: 'Spot what requires human judgment beyond CI linters',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Your PR passes axe-core and Lighthouse Accessibility at 100/100. Which real accessibility barrier can still ship directly to production?"
              options={[
                { id: 'a', label: 'A missing HTML lang attribute on the document root.' },
                { id: 'b', label: 'An <input> missing any label or aria-label.' },
                { id: 'c', label: 'A non-descriptive alt="chart_final_v2.png", illogical keyboard tab order, or a modal whose focus escapes behind a backdrop.' },
                { id: 'd', label: 'Text color #cccccc failing 4.5:1 contrast on #ffffff.' },
              ]}
              correctId="c"
              explanation="Automated DOM rules excel at structural syntax (missing lang, missing labels, numeric contrast checks), yet miss semantic meaning (meaningful alt text), logical flow (tab order), and dynamic focus traps — which need keyboard and screen-reader testing."
            />
          ),
          notes: (
            <p>
              Automated checks form a strong <em>floor</em>, never a ceiling. Always close the loop with a quick keyboard-only pass and a
              screen-reader spot check on every interactive component you ship!
            </p>
          ),
        },
      ],
    },
  ],
};
