import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';
import { PourWcagContrastFocusLab } from './labs/PourWcagContrastFocusLab';

function InclusiveSpectrumSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Microsoft Inclusive Design persona spectrum across Permanent, Temporary, and Situational mismatches"
    >
      {/* Header row */}
      <rect x="16" y="12" width="142" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="87" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">Modality</text>
      <rect x="170" y="12" width="190" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="265" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Permanent</text>
      <rect x="372" y="12" width="190" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="467" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Temporary</text>
      <rect x="574" y="12" width="190" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="669" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Situational</text>

      {[
        { y: 54, mod: 'Touch / Motor', p: 'One arm (limb diff.)', t: 'Broken arm in cast', s: 'Parent holding a baby' },
        { y: 94, mod: 'Vision', p: 'Blind / low vision', t: 'Cataract recovery', s: 'Bright glare outdoors' },
        { y: 134, mod: 'Hearing', p: 'Deaf / hard of hearing', t: 'Ear infection', s: 'Loud train / quiet office' },
        { y: 174, mod: 'Speech', p: 'Non-speaking user', t: 'Laryngitis', s: 'Accent / shared room' },
      ].map((r) => (
        <g key={r.mod}>
          <rect x="16" y={r.y} width="142" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="87" y={r.y + 20} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">{r.mod}</text>
          <rect x="170" y={r.y} width="190" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="265" y={r.y + 20} textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">{r.p}</text>
          <rect x="372" y={r.y} width="190" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="467" y={r.y + 20} textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">{r.t}</text>
          <rect x="574" y={r.y} width="190" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="669" y={r.y + 20} textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">{r.s}</text>
        </g>
      ))}
    </svg>
  );
}

export const accessibilityModelsAndWcagTopic: Topic = {
  id: '01-accessibility-models-and-wcag',
  number: '4.1',
  title: 'Medical vs. Social Models, POUR & WCAG 2.2 Rationale',
  summary:
    'Reframe disability as a mismatch between human capabilities and interface design, derive WCAG relative luminance contrast by hand, and audit POUR rules interactively.',
  status: 'ready',
  sections: [
    {
      id: 'sec-models-and-pour',
      number: '4.1.1',
      title: 'Models of Disability & the Four POUR Principles',
      depth: 'concept',
      summary:
        'Why modern engineering adopts the social/mismatch model, and how POUR maps directly onto human perception, motor control, cognition, and assistive software.',
      terms: ['Medical Model', 'Social Model', 'Mismatch Model', 'POUR', 'WCAG 2.2', 'Relative Luminance'],
      slides: [
        {
          id: 'hci-4-1-1-s1',
          title: 'Two Models of Disability: Fix the Person vs. Fix the Interface',
          subtitle: 'Every inaccessible screen is an engineering mismatch, not a user flaw',
          tag: 'Motivation & Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--danger)' }}>Medical Model (Legacy View)</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                      Treats disability purely as a deficit inside an individual’s body requiring medical cure or special bolted-on apps
                      (“accessibility mode”). Encourages treating accessibility as an afterthought charity ticket.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--ok)' }}>Social / Mismatch Model (Modern HCI)</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                      Disability occurs at the <strong>interface</strong> whenever a designed artifact assumes one narrow body type
                      (e.g., stairs instead of ramps, audio-only videos instead of captions). Fix the environment and the barrier disappears!
                    </p>
                  </div>
                </Fragment>
              </div>
              <InclusiveSpectrumSvg />
            </div>
          ),
          notes: (
            <p>
              Look closely at the <strong>Persona Spectrum</strong> grid. One design fix — such as closed captions or 44 px thumb targets —
              simultaneously serves permanent disabilities, temporary injuries, and everyday situational limits (glare outdoors, noisy subways,
              holding groceries). That is why accessibility produces the <strong>Curb-Cut Effect</strong>: sidewalks cut for wheelchairs end up
              helping parents with strollers, delivery workers, cyclists, and travelers with rolling luggage.
            </p>
          ),
        },
        {
          id: 'hci-4-1-1-s2',
          title: 'POUR & Key WCAG 2.2 Human-Factors Upgrades',
          subtitle: 'Every guideline traces back to a concrete physiological or cognitive constraint',
          tag: 'Framework & Standards',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              {[
                {
                  t: 'P — Perceivable',
                  c: 'var(--teal)',
                  b: 'Info cannot be locked in one sense. Alt text, captions, ≥4.5:1 contrast (SC 1.4.3), and never color alone (SC 1.4.1 — ~8% of men have red–green color vision deficiency!).',
                },
                {
                  t: 'O — Operable',
                  c: 'var(--accent)',
                  b: 'All controls work by keyboard/switch/voice, not just mouse hover. WCAG 2.2 adds SC 2.5.8 Target Size ≥24×24 CSS px (AA), SC 2.4.11 Focus Not Obscured, and SC 2.4.13 visible 2 px focus ring.',
                },
                {
                  t: 'U — Understandable',
                  c: 'var(--purple)',
                  b: 'Predictable navigation, clear error recovery, and WCAG 2.2 SC 3.3.8 Accessible Authentication (no memorizing puzzles/codes without paste or password-manager support!).',
                },
                {
                  t: 'R — Robust',
                  c: 'var(--ok)',
                  b: 'Clean semantic HTML/ARIA (roles, names, states, live regions) so current and future screen readers, Braille lines, and browser extensions parse the UI reliably.',
                },
              ].map((card) => (
                <div key={card.t} className="panel-box" style={{ minWidth: 0, borderTop: `3px solid ${card.c}` }}>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: card.c }}>{card.t}</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>{card.b}</p>
                </div>
              ))}
            </div>
          ),
          notes: (
            <p>
              <strong>WCAG 2.2</strong> (W3C Recommendation, Oct 2023; legal benchmark under the 2025 European Accessibility Act and US ADA Title II updates)
              targets real friction that older versions missed: sticky cookie banners hiding keyboard focus (<strong>2.4.11 Focus Not Obscured</strong>),
              microscopic close buttons punishing hand tremor (<strong>2.5.8 Target Size ≥24×24 px</strong>, with 44×44 px AAA), and hostile
              logins blocking password managers (<strong>3.3.8 Accessible Authentication</strong>).
            </p>
          ),
        },
        {
          id: 'hci-4-1-1-s3',
          title: 'Worked Math: WCAG Relative Luminance & Contrast Ratio',
          subtitle: 'Why pure red on green fails badly even when colors look “equally bright”',
          tag: 'Formal Theory & Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving the WCAG 2.x Contrast Ratio (Range 1:1 to 21:1)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Linearize sRGB Channels (Undo Gamma)',
                    tex: 'c_{\\text{lin}} = \\begin{cases} c/12.92 & c \\le 0.03928 \\\\ ((c+0.055)/1.055)^{2.4} & \\text{else} \\end{cases}',
                    note: 'c ∈ [0, 1] is R/255, G/255, or B/255. Removes display gamma compression to recover physical light emission.',
                  },
                  {
                    label: 'Compute Relative Luminance L (Human Cone Weighting)',
                    tex: 'L = 0.2126\\,R_{\\text{lin}} + 0.7152\\,G_{\\text{lin}} + 0.0722\\,B_{\\text{lin}}',
                    note: 'Notice green carries 71.5% of perceived brightness while blue carries only 7.2% — matching human L/M/S retinal cone sensitivity!',
                  },
                  {
                    label: 'Contrast Ratio Formula (+0.05 Flare Offset)',
                    tex: 'CR = \\frac{L_{\\text{lighter}} + 0.05}{L_{\\text{darker}} + 0.05}',
                    note: '0.05 models typical ambient screen reflection. Black (#000, L=0) on White (#fff, L=1) gives 1.05 / 0.05 = 21.0 : 1.',
                  },
                  {
                    label: 'Worked Example: Light Gray (#9ca3af) on White (#ffffff)',
                    tex: 'L_{\\text{gray}} \\approx 0.361,\\quad CR = \\frac{1.05}{0.411} = 2.55 : 1 \\; (< 4.5\\text{ FAIL!})',
                    note: 'Looks “minimalist” on a designer’s calibrated studio monitor, yet unreadable for low-vision readers or anyone standing in sunlight.',
                  },
                ]}
              />
              <Callout kind="research" title="2024–2026 SOTA: APCA Perceptual Contrast (WCAG 3 Draft)">
                WCAG 2.x treats dark-on-light and light-on-dark symmetrically, even though human vision is <strong>polarity-dependent</strong>
                (light text on dark needs slightly different weight/contrast than dark text on light). WCAG 3’s draft <strong>APCA</strong>
                algorithm accounts for polarity, font weight, and spatial frequency.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Step through the luminance formula — notice why blue buttons on black always look murky while green text jumps out!
              Your retina sums green cones at <strong>71.5%</strong> weight versus blue at just <strong>7.2%</strong>. Next slide lets you
              verify live hex pairs, target sizes, and focus rings inside our interactive auditor.
            </p>
          ),
        },
        {
          id: 'hci-4-1-1-s4',
          title: 'Interactive Lab: POUR & WCAG 2.2 Contrast, Target & Focus Auditor',
          subtitle: 'Pick foreground/background colors, resize targets, and test keyboard focus rings',
          tag: 'Interactive Lab',
          visual: <PourWcagContrastFocusLab />,
          notes: (
            <p>
              Start on the failing Low-Contrast Gray preset (<code>2.55:1</code>, 20 px target, 0 px focus ring). Try dragging Target Size up to
              24 px (AA) and 44 px (AAA), adding a ≥2 px Focus Ring, switching from color-only errors to Icon + Text, and darkening the text
              until AA (≥4.5:1) and AAA (≥7:1) badges flip green!
            </p>
          ),
        },
        {
          id: 'hci-4-1-1-s5',
          title: 'Retrieval Check: WCAG 2.2 Contrast & Human Factors',
          subtitle: 'Check why human cone weights matter in luminance calculations',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="In WCAG’s relative luminance equation L = 0.2126 R + 0.7152 G + 0.0722 B, why does pure green (#00ff00) have almost 10× higher luminance than pure blue (#0000ff)?"
              options={[
                { id: 'a', label: 'Green pixels draw ten times more battery current on OLED displays.' },
                { id: 'b', label: 'HTTP compresses the green channel last.' },
                { id: 'c', label: 'CSS reserves the blue channel exclusively for hyperlinks.' },
                { id: 'd', label: 'Human vision is overwhelmingly more sensitive to medium-wavelength (green) light than short-wavelength (blue) light.' },
              ]}
              correctId="d"
              explanation="The CIE photopic luminosity weights reflect human retinal cone sensitivity: M-cones (green) contribute ~71.5% of perceived brightness, L-cones (red) ~21.3%, and S-cones (blue) only ~7.2%."
            />
          ),
          notes: (
            <p>
              Every WCAG formula is grounded in real retinal biology — never pick status colors or text contrast by eyeballing raw RGB hex numbers!
            </p>
          ),
        },
      ],
    },
  ],
};
