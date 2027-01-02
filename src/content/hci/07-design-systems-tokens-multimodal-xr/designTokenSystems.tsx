import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
} from '@/primitives';
import { DesignTokenHierarchyLab } from './labs/DesignTokenHierarchyLab';

function TokenHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-tier design token architecture flowing from primitive raw values to semantic intent aliases to component slots compiled for Web, iOS, and Android"
    >
      {/* Tier 1 */}
      <rect x="24" y="26" width="218" height="148" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="133" y="50" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--purple)">1. Primitive (Global)</text>
      <text x="133" y="68" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Raw context-free palette</text>
      <rect x="42" y="82" width="182" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="133" y="98" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">blue.700 = #1d4ed8</text>
      <rect x="42" y="112" width="182" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="133" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">blue.300 = #93c5fd</text>
      <rect x="42" y="142" width="182" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="133" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">space.4 = 16px</text>

      {/* Arrow */}
      <line x1="246" y1="100" x2="294" y2="100" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="294,100 286,95 286,105" fill="var(--accent)" />
      <text x="270" y="90" textAnchor="middle" fontSize="9.5" fill="var(--accent)">alias</text>

      {/* Tier 2 */}
      <rect x="300" y="26" width="222" height="148" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="411" y="50" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--accent)">2. Semantic (Theme)</text>
      <text x="411" y="68" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Design intent (Light / Dark)</text>
      <rect x="318" y="82" width="186" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="411" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">action.primary</text>
      <text x="411" y="111" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Light: blue.700 | Dark: blue.300</text>
      <rect x="318" y="126" width="186" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="411" y="141" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">surface.danger</text>
      <text x="411" y="155" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Light: red.50 | Dark: red.950</text>

      {/* Arrow */}
      <line x1="526" y1="100" x2="574" y2="100" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="574,100 566,95 566,105" fill="var(--ok)" />
      <text x="550" y="90" textAnchor="middle" fontSize="9.5" fill="var(--ok)">bind</text>

      {/* Tier 3 */}
      <rect x="580" y="26" width="216" height="148" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="688" y="50" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--ok)">3. Component Slots</text>
      <text x="688" y="68" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Scoped UI contract</text>
      <rect x="598" y="82" width="180" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="688" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">btn.primary.bg</text>
      <text x="688" y="111" textAnchor="middle" fontSize="9" fill="var(--ok)">→ action.primary</text>
      <rect x="598" y="126" width="180" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="688" y="141" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">alert.error.border</text>
      <text x="688" y="155" textAnchor="middle" fontSize="9" fill="var(--ok)">→ border.danger</text>

      <rect x="24" y="182" width="772" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="198" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text-secondary)">
        Rule: Product code consumes Semantic or Component tokens — never raw Primitive hex values directly.
      </text>
    </svg>
  );
}

export const designTokenSystemsTopic: Topic = {
  id: 'design-token-systems',
  number: '7.1',
  title: 'Design Token Hierarchies & Contrast Ergonomics',
  summary:
    'Primitive → Semantic → Component token architectures, W3C Design Tokens Community Group (DTCG) compilation, WCAG 2.1 relative luminance vs. APCA contrast, color-vision deficiency rules, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'token-hierarchy-motivation',
      number: '7.1.1',
      title: 'Why Hardcoded Hex Values Collapse at Scale',
      depth: 'concept',
      summary:
        'Motivate 3-tier token aliasing with a concrete dark-mode and brand-refresh blast-radius calculation.',
      terms: ['Design token', 'Primitive token', 'Semantic token', 'Component token', 'Alias indirection'],
      slides: [
        {
          id: 'hci07-tok-primer',
          title: 'One Rebrand, 4,200 Grep Hits, Three Broken Apps',
          subtitle: 'Replacing fragile color literals with typed design-intent contracts',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Blast-Radius Problem</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  Suppose Web, iOS, and Android all hardcode <code>#1d4ed8</code> for brand buttons, active tabs, chart bars, <em>and</em> focus rings. When Dark Mode launches, you cannot blindly invert <code>#1d4ed8</code> to light blue — chart bars and button text break contrast differently! <strong>Design tokens</strong> solve this by inserting a semantic naming layer between raw values and components.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Vocabulary Primer</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Design token:</strong> Named, platform-agnostic decision (color, spacing, radius, font, motion).</li>
                    <li><strong>Primitive (Global):</strong> Raw value with no usage meaning (e.g., <code>blue.700 = #1d4ed8</code>).</li>
                    <li><strong>Semantic (Alias):</strong> Usage intent (e.g., <code>color.action.primary</code>, <code>color.surface.danger</code>).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">More Key Terms</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Component token:</strong> Scoped slot (e.g., <code>button.primary.bg</code>) allowing targeted overrides without leaking.</li>
                    <li><strong>W3C DTCG:</strong> Emerging JSON standard (<code>$value</code>, <code>$type</code>) compiled to CSS, SwiftUI, and Kotlin.</li>
                    <li><strong>Theme polarity:</strong> Light vs. dark vs. high-contrast — swaps Tier 2 bindings only!</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A design token hierarchy is just <strong>dependency inversion for visual design</strong> — the exact same software-engineering principle that stops business logic from hardcoding database IP addresses.
              </p>
              <p>
                Separating <em>what a color is</em> (Tier 1: <code>red.600</code>) from <em>what role it plays</em> (Tier 2: <code>color.text.danger</code>) lets designers ship Dark Mode, High-Contrast Mode, and multi-brand white-labeling by swapping one compact mapping file instead of rewriting hundreds of components.
              </p>
            </>
          ),
        },
        {
          id: 'hci07-tok-diagram',
          title: 'The 3-Tier Design Token Pipeline',
          subtitle: 'How one primitive hex flows safely into multi-platform UI slots',
          tag: 'Core Diagram',
          visual: <TokenHierarchySvg />,
          notes: (
            <>
              <p>
                Walk left to right through the three tiers:
              </p>
              <ul>
                <li><strong>Tier 1 (Primitive):</strong> The raw palette of approved hues, neutral grays, type sizes, and spacing increments. Only theme files read Tier 1.</li>
                <li><strong>Tier 2 (Semantic):</strong> The contract consumed by 90% of product engineers. Names answer <em>purpose</em> (<code>surface.elevated</code>, <code>border.focus</code>), never appearance (<code>gray.100</code>).</li>
                <li><strong>Tier 3 (Component):</strong> Optional escape hatch when a high-churn primitive (Button, Input, Badge) needs independent theming (e.g., a slightly tighter high-contrast border on Inputs only).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci07-tok-worked',
          title: 'Worked Example: Edit Blast Radius During a Brand Refresh',
          subtitle: 'Comparing flat hexes vs. 2-tier vs. 3-tier token edits',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Change Request: Shift Primary Accent From Cobalt Blue to Emerald Teal</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '6px 8px' }}>Architecture</th>
                    <th style={{ padding: '6px 8px' }}>Edits Required</th>
                    <th style={{ padding: '6px 8px' }}>Contrast Regression Risk</th>
                    <th style={{ padding: '6px 8px' }}>Multi-Platform Drift</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '6px 8px', fontWeight: 650 }}>Raw Hexes</td>
                    <td style={{ padding: '6px 8px', color: 'var(--danger)' }}>~4,200 occurrences across 3 repos</td>
                    <td style={{ padding: '6px 8px' }}>High (misses hover/dark shades)</td>
                    <td style={{ padding: '6px 8px' }}>Severe (iOS ≠ Web)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '6px 8px', fontWeight: 650 }}>Primitive Only (<code>$blue-700</code>)</td>
                    <td style={{ padding: '6px 8px', color: 'var(--warn)' }}>~380 refs (or lie by naming green “blue”)</td>
                    <td style={{ padding: '6px 8px' }}>Medium (info vs. brand collide)</td>
                    <td style={{ padding: '6px 8px' }}>Moderate</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', fontWeight: 650 }}>Semantic + Component</td>
                    <td style={{ padding: '6px 8px', color: 'var(--ok)', fontWeight: 700 }}>1 alias (Light) + 1 alias (Dark)</td>
                    <td style={{ padding: '6px 8px' }}>Low (CI contrast-checks pairs)</td>
                    <td style={{ padding: '6px 8px' }}>Zero (single JSON source)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic failure of stopping at Tier 1 only: engineers either do a massive rename PR or end up with absurd names like <code>--color-blue: #059669;</code> (a green color literally named blue!). Semantic names like <code>--color-action-primary</code> stay truthful across every brand and theme forever.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dtcg-compilation',
      number: '7.1.2',
      title: 'W3C DTCG Compilation & CI Contrast Gates',
      depth: 'mechanism',
      summary:
        'Compile one W3C DTCG JSON token graph into CSS custom properties and enforce automated contrast checks in CI.',
      terms: ['DTCG', 'Style Dictionary', 'Alias cycle check', 'Design token CI gate'],
      slides: [
        {
          id: 'hci07-dtcg-code',
          title: 'Walking Through a Minimal Token Alias Resolver',
          subtitle: 'Resolving curly-brace references and catching circular aliases before deploy',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Resolving W3C DTCG Token Aliases (Python)"
              filename="compile_tokens.py"
              language="python"
              code={`def resolve(name: str, flat: dict[str, str], seen: set[str] | None = None) -> str:
    seen = seen or set()
    if name in seen:
        raise ValueError(f"Circular token alias: {name}")
    val = flat[name]
    if val.startswith("{") and val.endswith("}"):
        target = val[1:-1]
        return resolve(target, flat, seen | {name})
    return val

def emit_css(tokens: dict[str, str]) -> str:
    lines = [":root {"]
    for key, _ in tokens.items():
        css_var = "--" + key.replace(".", "-")
        lines.append(f"  {css_var}: {resolve(key, tokens)};")
    lines.append("}")
    return "\\n".join(lines)`}
              steps={[
                {
                  title: 'Guard against circular references',
                  lines: [2, 3, 4],
                  explanation: 'Tracking visited keys prevents infinite recursion if semantic.a mistakenly aliases semantic.b which aliases semantic.a.',
                },
                {
                  title: 'Recursively dereference {tier.key} aliases',
                  lines: [5, 6, 7, 8, 9],
                  explanation: 'Button slot → semantic action → primitive hex. Tools like Style Dictionary apply this exact graph walk for CSS, SwiftUI, and Compose.',
                },
                {
                  title: 'Emit deterministic CSS custom properties',
                  lines: [11, 12, 13, 14, 15, 16, 17],
                  explanation: 'Flat dotted token keys compile cleanly into :root variables (or scoped [data-theme="dark"] overrides) with zero runtime JS overhead.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In production teams (e.g., using <strong>Style Dictionary v4</strong> or <strong>Tokens Studio</strong>), this resolver also emits <strong>iOS Asset Catalogs / Swift extensions</strong>, <strong>Android XML / Jetpack Compose colors</strong>, and automated <strong>WCAG contrast assertions</strong> that fail a PR if a semantic foreground/background pair drops below 4.5:1!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'contrast-wcag-apca',
      number: '7.1.3',
      title: 'Contrast Ergonomics: WCAG 2.1, APCA & Color Vision',
      depth: 'internals',
      summary:
        'Derive WCAG 2.1 relative luminance and contrast ratio, compare polarity-aware APCA, and guarantee non-color redundancy for color-vision deficiency.',
      terms: ['Relative luminance', 'WCAG 2.1 AA / AAA', 'APCA', 'Deuteranopia', 'Redundant coding'],
      slides: [
        {
          id: 'hci07-wcag-derivation',
          title: 'Exact WCAG 2.1 Contrast Calculation (Step-by-Step)',
          subtitle: 'Why human eyes weigh Green 10x more heavily than Blue',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="WCAG 2.1 Luminance & Contrast Ratio (Worked for #1d4ed8 on #ffffff)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Gamma-linearize each sRGB channel (c = channel / 255)',
                  tex: 'c_{\\text{lin}} = \\begin{cases} c / 12.92 & c \\le 0.04045 \\\\ ((c + 0.055)/1.055)^{2.4} & c > 0.04045 \\end{cases}',
                  note: 'Displays encode brightness nonlinearly (gamma); luminance math MUST run in linear light space.',
                },
                {
                  label: '2. Relative luminance L (photopic eye sensitivity)',
                  tex: 'L = 0.2126 R_{\\text{lin}} + 0.7152 G_{\\text{lin}} + 0.0722 B_{\\text{lin}}',
                  note: 'Notice Green carries 71.5% of perceived brightness, Red 21.3%, and Blue only 7.2%!',
                },
                {
                  label: '3. Contrast ratio (always lighter over darker, range 1:1 to 21:1)',
                  tex: 'CR = \\frac{L_{\\text{lighter}} + 0.05}{L_{\\text{darker}} + 0.05}',
                  note: 'The +0.05 accounts for ambient room glare reflecting off a dark screen surface.',
                },
                {
                  label: '4. Plug in Cobalt #1d4ed8 (L = 0.095) vs. White #ffffff (L = 1.000)',
                  tex: 'CR = \\frac{1.000 + 0.05}{0.095 + 0.05} = \\frac{1.05}{0.145} \\approx 7.24:1\\;(\\text{AAA Pass!})',
                  note: 'Thresholds: Normal text AA ≥ 4.5:1, AAA ≥ 7.0:1; Large text (≥18pt/24px) & UI borders AA ≥ 3.0:1.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A classic designer surprise: pure bright yellow (<code>#ffff00</code>) feels intense, yet on white its luminance is 0.928 — giving a dreadful <strong>1.07:1</strong> contrast! Meanwhile pure blue looks dark because human cones register only 7.2% of its brightness as luminance.
              </p>
              <p>
                <strong>APCA (Accessible Perceptual Contrast Algorithm)</strong> — proposed for WCAG 3 — fixes two known blind spots of WCAG 2.1: (1) <em>polarity asymmetry</em> (dark text on white behaves differently to the eye than white text on dark), and (2) <em>spatial font weight/size</em> (12 px thin text needs far more contrast than 32 px bold text).
              </p>
            </>
          ),
        },
        {
          id: 'hci07-cvd-check',
          title: 'Color-Vision Deficiency & Quick Contrast Check',
          subtitle: 'Never encode status with hue alone (~8% of men have red-green CVD)',
          tag: 'Retrieval Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CheckQuestion
                scenario="A monitoring dashboard shows server status using two identically shaped circles: bright green (#16a34a) for Healthy and crimson red (#dc2626) for Down, with no icon shape or text label."
                prompt="Why does this violate WCAG 1.4.1 (Use of Color) even if both circles pass 4.5:1 contrast against the page background?"
                options={[
                  { id: 'a', label: 'Green and red circles automatically fail APCA polarity checks in light mode.' },
                  { id: 'b', label: 'Users with deuteranopia/protanopia perceive both hues similarly and cannot distinguish Healthy from Down without redundant shape, icon, or text.' },
                  { id: 'c', label: 'Circular shapes cannot have accessible ARIA labels in HTML.' },
                  { id: 'd', label: 'WCAG requires every dashboard to use blue-on-yellow high-contrast mode by default.' },
                ]}
                correctId="b"
                explanation="Deuteranopia and protanopia (red–green color-vision deficiency) collapse the perceptual difference between red and green hues. Always apply redundant coding: pair hue with distinct icons (check vs. triangle-alert), text labels, or patterns."
              />
              <Callout kind="invariant" title="Redundant Coding Rule">
                Every status badge, chart series, and form error must remain 100% intelligible in grayscale: <strong>color + shape/icon + label</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast you can audit any UI: take a screenshot and apply a grayscale filter. If two statuses, chart lines, or error states become indistinguishable, you violated redundant coding.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'token-lab-section',
      number: '7.1.4',
      title: 'Interactive Lab: 3-Tier Token Compiler & Contrast Audit',
      depth: 'mechanism',
      summary:
        'Test live theme switching, brand overrides, WCAG/APCA contrast ratios, and color-vision deficiency simulation.',
      terms: ['Token governance', 'Deprecation window', 'APCA Lc'],
      slides: [
        {
          id: 'hci07-lab-slide',
          title: 'Experiment: Swap Themes, Brands & Simulate Color Blindness',
          subtitle: 'Watch one semantic alias change propagate to WCAG, APCA, and W3C DTCG JSON',
          tag: 'Interactive Lab',
          visual: <DesignTokenHierarchyLab />,
          notes: (
            <>
              <p>Try these three experiments:</p>
              <ol>
                <li>Toggle <strong>Light → Dark → High Contrast</strong> and trace how Tier 1 primitive swaps automatically keep the primary button legible.</li>
                <li>Click the <strong>Custom fill</strong> color picker and choose bright yellow (<code>#facc15</code>) in Light mode — watch WCAG drop below 1.6:1 and trigger <strong>FAIL</strong>!</li>
                <li>Switch vision simulation to <strong>Deuteranopia</strong> and verify how the ✓ checkmark + label rescues the green status pill even when hue shifts.</li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
