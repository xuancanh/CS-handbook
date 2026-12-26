import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function AccessibilityTreePipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Browser Accessibility Object Model pipeline from DOM and CSSOM to OS Accessibility APIs and Screen Readers"
    >
      <defs>
        <marker id="a11y-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        How Assistive Technology (AT) Consumes Web Applications via the Accessibility Tree (AOM)
      </text>

      {/* Box 1: DOM + CSSOM */}
      <rect x="24" y="48" width="174" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="69" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. DOM + CSSOM
      </text>
      <text x="111" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Document &amp; Style Trees
      </text>
      <rect x="36" y="96" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="111" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;button aria-expanded&gt;
      </text>
      <rect x="36" y="130" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="111" y="148" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        display / visibility / inert
      </text>

      <line x1="198" y1="111" x2="220" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 2: AOM */}
      <rect x="224" y="48" width="186" height="126" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="317" y="69" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        2. Accessibility Tree
      </text>
      <text x="317" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Accessibility Object Model
      </text>
      <rect x="236" y="96" width="162" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="317" y="114" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Role: button
      </text>
      <text x="317" y="130" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Name: &quot;Filters&quot;
      </text>
      <text x="317" y="146" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        State: expanded=false
      </text>

      <line x1="410" y1="111" x2="432" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 3: Platform OS API */}
      <rect x="436" y="48" width="174" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="523" y="69" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        3. OS Accessibility API
      </text>
      <text x="523" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inter-Process Bridge
      </text>
      <rect x="448" y="96" width="150" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="523" y="115" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        macOS: NSAccessibility
      </text>
      <text x="523" y="131" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Windows: UI Automation
      </text>
      <text x="523" y="147" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Linux: AT-SPI / ATK
      </text>

      <line x1="610" y1="111" x2="632" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 4: Assistive Tech */}
      <rect x="636" y="48" width="160" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="716" y="69" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        4. Assistive Tech
      </text>
      <text x="716" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Speech, Braille &amp; Switch
      </text>
      <rect x="648" y="96" width="136" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="716" y="116" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        VoiceOver / NVDA / JAWS
      </text>
      <text x="716" y="133" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        &quot;Filters, collapsed,
      </text>
      <text x="716" y="148" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        button&quot;
      </text>
    </svg>
  );
}

function ModalTopLayerAndInertSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fragile manual JavaScript keydown focus loop versus native HTML dialog showModal with browser Top Layer and inert background"
    >
      <rect x="10" y="8" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Left: Manual Focus Trap */}
      <rect x="24" y="22" width="376" height="158" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="40" y="43" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Fragile Manual &lt;div role=&quot;dialog&quot;&gt; Trap
      </text>
      <text x="40" y="59" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Requires hand-rolled Tab listener + background aria-hidden
      </text>
      <rect x="40" y="72" width="344" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="52" y="90" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Fails if last button becomes disabled dynamically
      </text>
      <text x="52" y="106" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Screen reader virtual cursor still reads background DOM!
      </text>
      <rect x="40" y="124" width="344" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="52" y="142" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Trap leak: mobile VoiceOver swipes escape without inert
      </text>
      <text x="52" y="157" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        z-index stacking bugs with sticky headers / tooltips
      </text>

      {/* Right: Native dialog.showModal + inert */}
      <rect x="420" y="22" width="376" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="43" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Native &lt;dialog&gt;.showModal() + inert
      </text>
      <text x="436" y="59" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Promoted to Browser Top Layer; background auto-marked inert
      </text>
      <rect x="436" y="72" width="344" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="448" y="90" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Browser prunes background from AOM, Tab &amp; pointer hits
      </text>
      <text x="448" y="106" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Built-in Escape cancel event + ::backdrop pseudo-element
      </text>
      <rect x="436" y="124" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="448" y="142" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Invariant: Restore focus to openerRef.current on close
      </text>
      <text x="448" y="157" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Use HTML inert attribute on sibling roots for custom portals
      </text>
    </svg>
  );
}

function MonolithicVsTusUploadSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of monolithic multipart/form-data upload failing at 95 percent versus tus resumable chunked upload resuming from last committed offset"
    >
      <rect x="10" y="8" width="800" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Top Lane: Monolithic multipart/form-data */}
      <rect x="24" y="22" width="772" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="38" y="42" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        A. Monolithic POST multipart/form-data (2 GB File via App Server) — Fails at 95%
      </text>
      <rect x="38" y="52" width="600" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <rect x="38" y="52" width="570" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="323" y="70" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1.90 GB streamed → Cellular Handoff TCP Reset → 100% LOST (Must restart at 0 B!)
      </text>
      <text x="652" y="70" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        App RAM / Disk Exhausted
      </text>

      {/* Bottom Lane: tus / S3 Presigned Chunked */}
      <rect x="24" y="108" width="772" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="38" y="128" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Resumable Chunked Upload (tus Protocol / S3 Presigned Multipart) — Zero Wasted Progress
      </text>
      {[0, 1, 2, 3, 4].map((idx) => (
        <g key={idx}>
          <rect
            x={38 + idx * 116}
            y="140"
            width="108"
            height="30"
            rx="5"
            fill={idx < 4 ? 'var(--bg-elevated)' : 'var(--accent-soft)'}
            stroke={idx < 4 ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.4"
          />
          <text
            x={92 + idx * 116}
            y="159"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={idx < 4 ? 'var(--ok)' : 'var(--accent)'}
          >
            {idx < 4 ? `PATCH #${idx + 1} ✓` : 'HEAD → Retry #5'}
          </text>
        </g>
      ))}
      <text x="630" y="159" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct-to-S3 · App Server Offloaded
      </text>
    </svg>
  );
}

const TUS_SERVER_PYTHON = `import hashlib
from fastapi import APIRouter, Header, HTTPException, Request, Response

router = APIRouter()

@router.patch("/files/{upload_id}", status_code=204)
async def tus_patch_chunk(
    upload_id: str,
    request: Request,
    upload_offset: int = Header(..., alias="Upload-Offset"),
    upload_checksum: str | None = Header(None, alias="Upload-Checksum"),
    content_type: str = Header(..., alias="Content-Type"),
):
    if content_type != "application/offset+octet-stream":
        raise HTTPException(status_code=415, detail="Expected offset+octet-stream")

    meta = await store.get_upload_meta(upload_id)  # {offset, total_length, sha256_state}
    if upload_offset != meta.offset:
        # Strict Compare-and-Swap (CAS): reject duplicate or out-of-order chunks
        raise HTTPException(status_code=409, detail=f"Expected offset {meta.offset}")

    chunk = await request.body()
    if len(chunk) + upload_offset > meta.total_length:
        raise HTTPException(status_code=413, detail="Chunk exceeds Upload-Length")

    if upload_checksum and upload_checksum.startswith("sha256 "):
        expected_b64 = upload_checksum.split(" ", 1)[1]
        actual_b64 = b64encode(hashlib.sha256(chunk).digest()).decode()
        if actual_b64 != expected_b64:
            raise HTTPException(status_code=460, detail="Checksum Mismatch")

    new_offset = await store.append_chunk_atomic(upload_id, upload_offset, chunk)
    return Response(status_code=204, headers={"Upload-Offset": str(new_offset), "Tus-Resumable": "1.0.0"})`;

export const a11yFormsAndResilientUploadsTopic: Topic = {
  id: 'a11y-forms-and-resilient-uploads',
  number: '7.1',
  title: 'Accessibility (WCAG 2.2 AA), Resilient Forms & Chunked Uploads',
  summary:
    'How Assistive Technology consumes the Accessibility Tree (AOM), WCAG 2.2 AA POUR & contrast math, keyboard roving tabindex, modal focus trapping, aria-live streaming for AI UIs, idempotent forms, and resumable tus / S3 chunked uploads with SHA-256 verification.',
  status: 'ready',
  sections: [
    {
      id: 'aom-wcag-pour-aria-basics',
      number: '7.1.1',
      title: 'Accessibility Tree (AOM), WCAG 2.2 AA POUR & First Rule of ARIA',
      depth: 'concept',
      summary:
        'How browsers project the Document Object Model (DOM) and CSS Object Model (CSSOM) into the platform Accessibility Tree (AOM), WCAG 2.2 AA POUR principles and 4.5:1 contrast math, and why native HyperText Markup Language (HTML) semantics precede ARIA.',
      terms: [
        'Accessibility Tree (AOM)',
        'WCAG 2.2 Level AA',
        'POUR Principles',
        'First Rule of ARIA',
        'Contrast Ratio (4.5:1)',
      ],
      slides: [
        {
          id: 'aom-accessibility-tree-pipeline',
          title: 'How Screen Readers Perceive the Web: The Accessibility Tree (AOM)',
          subtitle:
            'Browsers project the Document Object Model (DOM) + CSS Object Model (CSSOM) into an Accessibility Object Model (AOM) exposed to Operating System (OS) Assistive Technology (AT)',
          tag: 'Concept · Accessibility Internals',
          fragments: 2,
          takeaway:
            'Screen readers never parse pixels or raw CSS—they query the Accessibility Tree (Role, Name, State, Value) generated from semantic HTML and ARIA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AccessibilityTreePipelineSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">CSS Visibility vs. AOM Inclusion</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <code>display: none</code> / <code>visibility: hidden</code> → <strong>Removed</strong> from
                        both visual paint AND the Accessibility Tree.
                      </div>
                      <div>
                        <code>aria-hidden=&quot;true&quot;</code> → Painted visually, but <strong>pruned</strong> from
                        AOM (ideal for decorative icons; fatal on focusable buttons!).
                      </div>
                      <div>
                        <code>.sr-only</code> (<code>1px</code> clip-path) / <code>opacity: 0</code> → Visually hidden
                        yet <strong>retained</strong> in AOM for Screen Readers.
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why &lt;div onClick&gt; Breaks Accessibility
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Missing Role:</strong> Exposed as generic <code>section</code>/<code>group</code>, not{' '}
                        <code>button</code>.
                      </div>
                      <div>
                        <strong>Zero Keyboard Focus:</strong> Skipped by <code>Tab</code> key (requires{' '}
                        <code>tabindex=&quot;0&quot;</code>).
                      </div>
                      <div>
                        <strong>No Activation Contract:</strong> Ignores <code>Enter</code> and <code>Space</code>{' '}
                        unless explicitly wired in User Interface (UI) handlers.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Just as the browser builds a Render Tree for pixels, Blink, Gecko, and WebKit compute a parallel{' '}
                <strong>Accessibility Tree</strong> (formalized by the <strong>Accessibility Object Model / AOM</strong>{' '}
                and Core Accessibility API Mappings). Each accessible node exposes four core properties:
              </p>
              <ul>
                <li>
                  <strong>Role:</strong> What the element is (<code>button</code>, <code>textbox</code>,{' '}
                  <code>navigation</code>, <code>dialog</code>).
                </li>
                <li>
                  <strong>Accessible Name:</strong> How it is announced (e.g., <code>&quot;Submit order&quot;</code>).
                </li>
                <li>
                  <strong>State:</strong> Dynamic boolean/enum flags (<code>expanded</code>, <code>checked</code>,{' '}
                  <code>disabled</code>, <code>busy</code>).
                </li>
                <li>
                  <strong>Value:</strong> Current text or numeric value (<code>&quot;75%&quot;</code> on a slider).
                </li>
              </ul>
              <p>
                <strong>Debugging tip:</strong> Open Chrome DevTools → Elements → <em>Accessibility</em> pane (or click
                the tree icon at the top-right of the Elements panel) to inspect the live AOM tree directly.
              </p>
            </>
          ),
          terms: ['Accessibility Tree (AOM)'],
          references: [
            {
              label: 'Core Accessibility API Mappings (Core-AAM) 1.2',
              venue: 'W3C Recommendation',
              year: 2024,
              note: 'Defines how DOM nodes and ARIA roles map to UIA, NSAccessibility, and ATK.',
            },
          ],
        },
        {
          id: 'wcag-22-pour-and-contrast',
          title: 'WCAG 2.2 Level AA: POUR Principles & Contrast Ratio (4.5:1) Math',
          subtitle:
            'Web Content Accessibility Guidelines (WCAG) 2.2 Level AA organizes compliance under Perceivable, Operable, Understandable, Robust (POUR) and enforces measurable luminance & target-size invariants',
          tag: 'Formal Theory · WCAG 2.2 AA',
          fragments: 1,
          takeaway:
            'WCAG 2.2 Level AA mandates ≥ 4.5:1 luminance contrast for normal text (≥ 3:1 large text/UI), 24×24 CSS px pointer targets, and unobscured keyboard focus.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-4">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    P · Perceivable
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Text alternatives (<code>alt</code>), captions, semantic headings, and{' '}
                    <strong>4.5:1</strong> color contrast (never color-only state!).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    O · Operable
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    100% keyboard operable, no traps, visible focus not obscured (WCAG 2.2{' '}
                    <code>2.4.11</code>), and <strong>24×24 CSS px</strong> minimum target size (<code>2.5.8</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    U · Understandable
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Consistent navigation, explicit form error suggestions, predictable focus changes, and{' '}
                    <code>&lt;html lang=&quot;en&quot;&gt;</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    R · Robust
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Valid semantic HTML and WAI-ARIA state attributes parsed reliably across current &amp; future
                    Assistive Technology (AT).
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Worked Example: WCAG 2.2 Relative Luminance & Contrast Ratio (CR)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Linearize sRGB Channel (Gamma Expansion)',
                      tex: String.raw`C_{\text{lin}} = \begin{cases} C_{\text{srgb}} / 12.92 & C_{\text{srgb}} \le 0.04045 \\ \left(\frac{C_{\text{srgb}} + 0.055}{1.055}\right)^{2.4} & \text{otherwise} \end{cases}`,
                      note: 'Convert 8-bit R, G, B (0–255) to normalized [0, 1] and remove sRGB display gamma before weighting.',
                    },
                    {
                      label: 'Compute Relative Luminance L (Photopic Eye Sensitivity)',
                      tex: String.raw`L = 0.2126 R_{\text{lin}} + 0.7152 G_{\text{lin}} + 0.0722 B_{\text{lin}}`,
                      note: 'Human vision is ~3.4× more sensitive to green (0.7152) than red (0.2126), and ~10× more than blue.',
                    },
                    {
                      label: 'Contrast Ratio Formula & Worked Check (#52525b on #ffffff)',
                      tex: String.raw`\text{CR} = \frac{L_{\text{light}} + 0.05}{L_{\text{dark}} + 0.05} = \frac{1.00 + 0.05}{0.0844 + 0.05} \approx 7.81 : 1 \ge 4.5 : 1`,
                      note: 'Passes WCAG 2.2 Level AA (4.5:1 normal text, 3.0:1 large text ≥ 18pt / 14pt bold and UI icons/borders).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>WCAG 2.2 (2023)</strong> added critical engineering requirements beyond WCAG 2.1 that catch modern
                sticky-header and drag-and-drop apps:
              </p>
              <ul>
                <li>
                  <strong>2.4.11 Focus Not Obscured (Minimum AA):</strong> When an element receives keyboard focus, a
                  sticky navbar or cookie banner must not completely hide it (fix with CSS{' '}
                  <code>scroll-margin-top</code>!).
                </li>
                <li>
                  <strong>2.5.7 Dragging Movements (AA):</strong> Any drag-and-drop interaction (e.g., Kanban reorder)
                  must provide a single-pointer alternative (Move Up/Down buttons).
                </li>
                <li>
                  <strong>2.5.8 Target Size (Minimum AA):</strong> Interactive targets must be at least{' '}
                  <code>24×24</code> CSS pixels (or have 24px spacing clearance from adjacent targets).
                </li>
              </ul>
            </>
          ),
          terms: ['WCAG 2.2 Level AA', 'POUR Principles', 'Contrast Ratio (4.5:1)'],
          references: [
            {
              label: 'Web Content Accessibility Guidelines (WCAG) 2.2',
              venue: 'W3C Recommendation',
              year: 2023,
              note: 'Defines POUR criteria, 1.4.3 Contrast (Minimum 4.5:1), 2.4.11 Focus Not Obscured, and 2.5.8 Target Size.',
            },
          ],
        },
        {
          id: 'first-rule-of-aria-accessible-name',
          title: 'The First Rule of ARIA & Accessible Name Computation',
          subtitle:
            'Accessible Rich Internet Applications (ARIA) attributes augment semantics in the AOM—never replace native HyperText Markup Language (HTML) elements when one exists',
          tag: 'Concept · Semantics',
          fragments: 1,
          takeaway:
            'First Rule of ARIA: If you can use a native HTML element (<button>, <a href>, <input>, <dialog>) with built-in semantics and keyboard behavior, DO SO instead of repurposing a <div> with ARIA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Native HTML First (Zero Extra JS)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <code>&lt;button type=&quot;button&quot;&gt;</code> → Focusable, fires click on{' '}
                      <code>Enter</code> &amp; <code>Space</code>, respects <code>disabled</code>.
                    </div>
                    <div>
                      <code>&lt;a href=&quot;/docs&quot;&gt;</code> → Link role, right-click open-in-tab,{' '}
                      <code>Enter</code> navigation.
                    </div>
                    <div>
                      <code>&lt;label for=&quot;email&quot;&gt;</code> → Clickable hit target + binds Accessible Name
                      to <code>&lt;input id=&quot;email&quot;&gt;</code>.
                    </div>
                  </div>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Accessible Name Precedence Order</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.32rem' }}>
                    <div>
                      <strong>1.</strong> <code>aria-labelledby=&quot;id1 id2&quot;</code> (highest priority; references
                      visible text nodes)
                    </div>
                    <div>
                      <strong>2.</strong> <code>aria-label=&quot;Close modal&quot;</code> (invisible string override;
                      no translation auto-wrap!)
                    </div>
                    <div>
                      <strong>3.</strong> Host label: <code>&lt;label&gt;</code>, <code>alt</code>, or{' '}
                      <code>&lt;figcaption&gt;</code>
                    </div>
                    <div>
                      <strong>4.</strong> Subtree text content (e.g., button inner text) → <strong>5.</strong>{' '}
                      <code>title</code> attribute (last resort)
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="ARIA Only Changes the AOM, Never Keyboard Behavior or CSS!">
                  Adding <code>role=&quot;button&quot;</code> to a <code>&lt;div&gt;</code> does <strong>not</strong>{' '}
                  make it focusable (<code>tabindex=&quot;0&quot;</code>), does <strong>not</strong> wire{' '}
                  <code>Enter</code>/<code>Space</code> handlers (remember <code>e.preventDefault()</code> on{' '}
                  <code>Space</code> so the page does not scroll down!), and can <em>hide</em> child text if you
                  overuse <code>aria-label</code> carelessly. Consult the W3C ARIA Authoring Practices Guide (APG)
                  before building any custom widget.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A notorious production bug occurs when a developer puts{' '}
                <code>aria-label=&quot;Notifications&quot;</code> on a button that displays a dynamic badge count (
                <code>&quot;Notifications (3 unread)&quot;</code>): because <code>aria-label</code>{' '}
                <strong>overrides</strong> subtree text in Accessible Name Computation, Screen Readers lose the unread
                count! Prefer visually hidden <code>&lt;span class=&quot;sr-only&quot;&gt;</code> or{' '}
                <code>aria-labelledby</code> pointing to visible elements.
              </p>
            </>
          ),
          terms: ['First Rule of ARIA'],
          references: [
            {
              label: 'Using ARIA — Rule 1 & Accessible Name and Description Computation 1.2',
              venue: 'W3C',
              year: 2024,
            },
          ],
        },
      ],
    },
    {
      id: 'keyboard-focus-traps-aria-live',
      number: '7.1.2',
      title: 'Keyboard Mechanics: Roving tabindex, Focus Trapping & aria-live Streaming',
      depth: 'mechanism',
      summary:
        'Implementing O(1) Tab stops in composite widgets via roving tabindex vs. aria-activedescendant, modal focus trapping with <dialog> + inert, and polite vs. assertive aria-live announcements for Artificial Intelligence (AI) token streaming.',
      terms: [
        'Roving tabindex',
        'aria-activedescendant',
        'inert Attribute',
        'aria-live Regions',
      ],
      slides: [
        {
          id: 'roving-tabindex-vs-activedescendant',
          title: 'Composite Widgets: Roving tabindex vs. aria-activedescendant',
          subtitle:
            'Toolbars, tablists, and menus expose ONE Tab stop to the page while Arrow keys move focus internally',
          tag: 'Mechanism · Keyboard Interface',
          fragments: 1,
          takeaway:
            'Never put tabindex="0" on every item of a 50-item toolbar or tablist; use roving tabindex (0 on active, -1 on siblings) or aria-activedescendant for autocomplete comboboxes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Roving tabindex State Machine (3-Tab Toolbar: Bold | Italic | Link)"
                columns={['DOM Attribute / State', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 'Initial Focus on Toolbar',
                    summary:
                      'User presses Tab into the toolbar. Only the active item [Bold] has tabindex="0"; siblings have tabindex="-1" so they remain programmatically focusable without cluttering Tab order.',
                    state: {
                      '[Bold] tabindex': '"0"',
                      '[Italic] tabindex': '"-1"',
                      '[Link] tabindex': '"-1"',
                      'document.activeElement': '[Bold]',
                    },
                  },
                  {
                    label: 'User Presses ArrowRight',
                    summary:
                      'Keydown handler sets [Bold] tabindex="-1", [Italic] tabindex="0", and calls italicBtn.focus(). Pressing Tab next jumps cleanly OUT of the toolbar!',
                    status: 'ok',
                    state: {
                      '[Bold] tabindex': '"-1"',
                      '[Italic] tabindex': '"0"',
                      '[Link] tabindex': '"-1"',
                      'document.activeElement': '[Italic]',
                    },
                  },
                  {
                    label: 'User Presses End Key',
                    summary:
                      'APG pattern supports Home/End: active stop moves directly to [Link], preserving last-selected memory when the user Tabs away and back.',
                    state: {
                      '[Bold] tabindex': '"-1"',
                      '[Italic] tabindex': '"-1"',
                      '[Link] tabindex': '"0"',
                      'document.activeElement': '[Link]',
                    },
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="When to Switch to aria-activedescendant">
                  If the user must keep typing inside an <code>&lt;input&gt;</code> while navigating dropdown options
                  (e.g., an autocomplete combobox or command palette), moving real DOM focus would steal the text
                  caret! Keep DOM focus on the <code>&lt;input&gt;</code> and update{' '}
                  <code>aria-activedescendant=&quot;opt-3&quot;</code> on <code>ArrowDown</code>/<code>ArrowUp</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the golden rule of <code>tabindex</code>:
              </p>
              <ul>
                <li>
                  <code>tabindex=&quot;0&quot;</code>: Inserts element into natural DOM Tab order.
                </li>
                <li>
                  <code>tabindex=&quot;-1&quot;</code>: Removed from Tab order, but still focusable via{' '}
                  <code>el.focus()</code> (used for roving targets, modal containers, and skip-link targets).
                </li>
                <li>
                  <code>tabindex &gt; 0</code> (e.g. <code>tabindex=&quot;5&quot;</code>):{' '}
                  <strong>Anti-pattern!</strong> Hijacks global page Tab order and causes severe accessibility
                  regressions.
                </li>
              </ul>
            </>
          ),
          terms: ['Roving tabindex', 'aria-activedescendant'],
          references: [
            {
              label: 'ARIA Authoring Practices Guide (APG) — Developing a Keyboard Interface',
              venue: 'W3C WAI',
              year: 2024,
            },
          ],
        },
        {
          id: 'modal-focus-trapping-and-inert',
          title: 'Modal Focus Trapping, Native <dialog> & the inert Attribute',
          subtitle:
            'Keeping both keyboard Tab order and Screen Reader virtual cursors safely scoped until dialog dismissal',
          tag: 'Mechanism · Focus Management',
          fragments: 1,
          takeaway:
            'Native <dialog>.showModal() promotes the modal to the browser Top Layer and renders background content inert automatically; always restore focus to the opener button on close.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ModalTopLayerAndInertSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Focus Restoration & Route Transition Invariant">
                  Two non-negotiable lifecycle invariants for Staff frontend platforms: (1) Capture{' '}
                  <code>const opener = document.activeElement</code> before opening a modal/drawer and call{' '}
                  <code>opener?.focus()</code> when unmounting—if focus is lost to <code>&lt;body&gt;</code>, blind
                  users must re-navigate the entire page from the header. (2) On Single-Page App route transitions,
                  move focus to the new page&apos;s <code>&lt;h1 tabindex=&quot;-1&quot;&gt;</code> or announce via a
                  polite route announcer.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                HTML&apos;s native <code>inert</code> boolean attribute (Baseline Widely Available across Chromium,
                Firefox, and Safari since 2023) instructs the browser to ignore pointer clicks, text selection,{' '}
                <code>focus()</code>, Tab navigation, and Accessibility Tree inclusion for an entire DOM subtree—fixing
                the gap where <code>aria-modal=&quot;true&quot;</code> alone was ignored by older Screen Reader
                combinations.
              </p>
            </>
          ),
          terms: ['inert Attribute'],
          references: [
            {
              label: 'HTML Living Standard — The dialog element & inert attribute',
              venue: 'WHATWG',
              year: 2025,
            },
          ],
        },
        {
          id: 'aria-live-ai-streaming-regions',
          title: 'Dynamic Announcements: aria-live Regions for AI Streaming UIs',
          subtitle:
            'Controlling Screen Reader speech queues across status banners, urgent alerts, and Artificial Intelligence (AI) token streams',
          tag: 'Mechanism · Live Regions',
          fragments: 1,
          takeaway:
            'Never attach aria-live="assertive" to a token-streaming LLM output container; buffer updates into aria-live="polite" chunks (with aria-busy="true" during generation) or announce upon stream completion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    aria-live=&quot;polite&quot; (role=&quot;status&quot;)
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Waits until the user stops typing/navigating and current speech finishes before speaking. Default for
                    toasts, search result counts, and buffered AI responses.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    aria-live=&quot;assertive&quot; (role=&quot;alert&quot;)
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    <strong>Flushes</strong> the speech queue immediately! Reserve strictly for urgent failures
                    (session timeout, payment error)—never rapid-fire streams.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    aria-atomic &amp; aria-busy
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    <code>aria-atomic=&quot;false&quot;</code> announces only newly appended nodes (ideal for chat
                    logs). <code>aria-busy=&quot;true&quot;</code> suppresses mid-mutation chatter until ready.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Large Language Model (LLM) Streaming Accessibility Pattern (2024–2026)">
                  Suppose an LLM streams 30 tokens/sec into the DOM. If the container has{' '}
                  <code>aria-live=&quot;assertive&quot;</code>, every 33 ms token aborts the previous word—producing
                  unintelligible stuttering. Production AI chat UIs instead: (1) render visual tokens smoothly inside an{' '}
                  <code>aria-busy=&quot;true&quot;</code> region, and (2) commit complete sentences (or the final
                  completed turn) into a separate visually-hidden <code>aria-live=&quot;polite&quot;</code> announcer
                  with <code>aria-atomic=&quot;false&quot;</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Critical implementation detail:</strong> Screen Readers register live regions when the container
                element <em>first mounts</em> in the DOM. Dynamically mounting an empty{' '}
                <code>&lt;div aria-live=&quot;polite&quot;&gt;Message&lt;/div&gt;</code> in the same render tick often
                gets missed by NVDA/JAWS! Mount the empty live-region shell on app boot, then mutate its text content on
                subsequent frames.
              </p>
            </>
          ),
          terms: ['aria-live Regions'],
          references: [
            {
              label: 'WAI-ARIA 1.2 — Live Region Attributes (aria-live, aria-atomic, aria-busy)',
              venue: 'W3C Recommendation',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-a11y-focus-and-live',
          title: 'Diagnostic Check: AOM, Focus Trapping & Streaming Live Regions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Mount empty aria-live="polite" shells upfront, prefer <dialog>.showModal() + inert over manual aria-modal alone, and never replace native button semantics with un-keyboarded divs.',
          visual: (
            <CheckQuestion
              scenario="An engineering team builds a custom AI assistant drawer using <div role='dialog' aria-modal='true'> (without inert on <main>) and mounts a fresh <div aria-live='assertive'> wrapper on every streamed LLM token chunk."
              prompt="Which two accessibility failures happen in production for keyboard and Screen Reader users?"
              options={[
                {
                  id: 'a',
                  label: 'aria-modal="true" automatically blocks mobile VoiceOver swipes, and aria-live="assertive" queues cleanly behind typing',
                  detail: 'Browsers enforce full AOM pruning from aria-modal="true" alone without inert.',
                },
                {
                  id: 'b',
                  label: 'Screen Reader virtual cursors can escape to <main> without inert, and assertive token updates repeatedly interrupt active speech',
                  detail: 'aria-modal="true" is inconsistently enforced across AT without inert, and assertive flushes the speech queue per token.',
                },
                {
                  id: 'c',
                  label: 'The drawer loses CSS z-index priority and aria-live="assertive" drops any text shorter than 50 characters',
                  detail: 'ARIA live regions enforce a 50-character minimum threshold before queuing speech.',
                },
                {
                  id: 'd',
                  label: 'The First Rule of ARIA prohibits using <dialog>, forcing developers to use roving tabindex on modal paragraphs',
                  detail: 'Native <dialog> lacks Accessibility Tree support and requires manual roving tabindex.',
                },
              ]}
              correctId="b"
              explanation="1) Without the HTML inert attribute (or native <dialog>.showModal()), Screen Reader swipe/virtual-cursor navigation can still reach background <main> nodes in several OS/AT pairs. 2) Attaching aria-live='assertive' to per-token DOM mutations flushes the speech synthesizer on every incoming token, cutting off words mid-syllable; use a persistent aria-live='polite' region fed by sentence-level or completion commits."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Accessibility Tree, keyboard focus lifecycle, and live-region queuing reinforce
                each other: structural HTML primitives (<code>&lt;dialog&gt;</code>, <code>inert</code>,{' '}
                <code>&lt;button&gt;</code>) eliminate whole classes of JavaScript state bugs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'resilient-forms-chunked-uploads',
      number: '7.1.3',
      title: 'Resilient Forms, Idempotency Keys & Resumable Chunked Uploads (tus / S3)',
      depth: 'internals',
      summary:
        'Progressive enhancement forms with Constraint Validation and Idempotency-Key deduplication, comparing monolithic multipart/form-data against resumable chunked uploads (tus protocol & Amazon Simple Storage Service / S3 presigned URLs) with SHA-256 verification and jittered backoff.',
      terms: [
        'Idempotency-Key',
        'multipart/form-data',
        'tus Resumable Upload Protocol',
        'SHA-256 Integrity Checksum',
        'Full-Jitter Exponential Backoff',
      ],
      slides: [
        {
          id: 'progressive-forms-and-idempotency',
          title: 'Progressive Enhancement Forms & Optimistic User Interface (UI) with Idempotency Keys',
          subtitle:
            'Accessible Application Programming Interface (API) form contracts paired with Universally Unique Identifier (UUID) Idempotency-Key headers prevent duplicate writes on flaky networks',
          tag: 'Internals · Form Resilience',
          fragments: 1,
          takeaway:
            'Bind accessible field errors via aria-invalid + aria-describedby, pair optimistic UI updates with a client-generated UUID Idempotency-Key, and persist server outcomes atomically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Optimistic UI + Idempotency-Key Retry Over Flaky Mobile Network"
                actors={[
                  { id: 'ui', label: 'Browser Form UI', sublabel: 'UUIDv4 Key Owner' },
                  { id: 'api', label: 'API Gateway', sublabel: 'Idempotency Middleware' },
                  { id: 'db', label: 'Postgres + Redis', sublabel: 'Atomic Ledger' },
                ]}
                steps={[
                  {
                    from: 'ui',
                    to: 'ui',
                    label: 'Generate key K=uuid() once per submit intent & apply Optimistic UI',
                    detail:
                      'Accessible submit sets aria-busy="true", disables double-click, and binds key K to this form submission attempt (NOT regenerated on automatic network retries!).',
                  },
                  {
                    from: 'ui',
                    to: 'api',
                    label: 'POST /checkout (Idempotency-Key: K)',
                    detail:
                      'First attempt reaches API Gateway; middleware checks Redis/Postgres idempotency table and locks K in-flight.',
                    cost: '1 RTT',
                  },
                  {
                    from: 'api',
                    to: 'db',
                    label: 'COMMIT transaction + save response(201) for K (24h TTL)',
                    detail:
                      'Inside the SAME database transaction (or atomic outbox), charge ledger & store serialized response keyed by (user_id, K).',
                  },
                  {
                    from: 'api',
                    to: 'ui',
                    label: '201 Created packet DROPPED in subway tunnel!',
                    detail:
                      'Client times out waiting for the HTTP response even though the server already committed the write.',
                    kind: 'fault',
                  },
                  {
                    from: 'ui',
                    to: 'api',
                    label: 'Retry POST /checkout (SAME Idempotency-Key: K)',
                    detail:
                      'Client retries with the identical key K. API sees K already committed, skips business logic, and replays cached 201 Created!',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Accessible Form Validation + Progressive Enhancement">
                  Use native <code>&lt;form action=&quot;/submit&quot; method=&quot;POST&quot;&gt;</code> attributes so
                  submissions degrade gracefully before hydration finishes. For custom error summaries, set{' '}
                  <code>noValidate</code>, focus the top error summary banner (<code>role=&quot;alert&quot;</code>) on
                  failure, and link each invalid input via <code>aria-invalid=&quot;true&quot;</code> +{' '}
                  <code>aria-describedby=&quot;email-err&quot;</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Two classic Idempotency-Key bugs:</strong>
              </p>
              <ul>
                <li>
                  <em>Regenerating the UUID inside the retry loop</em>—each retry looks like a brand-new purchase! The
                  key must be minted once when the user clicks Submit (or loaded into a hidden input on form render) and
                  cleared only when the form resets.
                </li>
                <li>
                  <em>Payload mismatch reuse:</em> Store a SHA-256 hash of the request body alongside{' '}
                  <code>Idempotency-Key</code> and return <code>422 Unprocessable Content</code> if a client reuses an
                  old key with modified fields.
                </li>
              </ul>
            </>
          ),
          terms: ['Idempotency-Key'],
          references: [
            {
              label: 'IETF Draft: The Idempotency-Key HTTP Header Field',
              venue: 'IETF httpapi Working Group',
              year: 2024,
            },
          ],
        },
        {
          id: 'multipart-vs-tus-s3-uploads',
          title: 'multipart/form-data vs. Resumable Chunked Uploads (tus & S3 Presigned)',
          subtitle:
            'Why monolithic HTTP uploads fail on large media and how Amazon Simple Storage Service (S3) presigned Uniform Resource Locators (URLs) & the tus protocol eliminate app-server memory bottlenecks',
          tag: 'Internals · Large Uploads',
          fragments: 1,
          takeaway:
            'Never proxy multi-gigabyte multipart/form-data through stateless API workers; upload 5–16 MiB chunks directly to object storage (S3 presigned multipart or tus protocol) for byte-level resumability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MonolithicVsTusUploadSvg />

              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="2 GB Video Upload Over Flaky 4G (1 Drop at 95%) — Bytes Transmitted & App Server Memory"
                  defaultScale="linear"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'multipart/form-data (RFC 7578)',
                      sublabel: 'Restarts from 0 B on drop; buffered by API worker',
                      value: 3900,
                      displayValue: '3.90 GB sent · OOM risk',
                      tone: 'danger',
                    },
                    {
                      label: 'S3 Presigned Multipart (10 MiB parts)',
                      sublabel: 'Direct browser → S3 PUT; only 10 MiB part retried',
                      value: 2010,
                      displayValue: '2.01 GB sent · 0 B API RAM',
                      tone: 'ok',
                    },
                    {
                      label: 'tus Protocol v1.0.0 (5 MiB PATCH)',
                      sublabel: 'HEAD offset discovery; standardized across clouds',
                      value: 2005,
                      displayValue: '2.005 GB sent · Resumable',
                      tone: 'accent',
                    },
                  ]}
                  footnote="S3 presigned multipart requires backend CompleteMultipartUpload with sorted ETag list; tus standardizes POST (create) → PATCH (append) → HEAD (recover offset) over any HTTP origin."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Protocol mechanics comparison:</strong>
              </p>
              <ul>
                <li>
                  <strong>S3 Presigned Multipart:</strong> Client requests a batch of short-lived presigned{' '}
                  <code>PUT</code> URLs (JavaScript Object Notation / JSON metadata call to API), uploads parts in
                  parallel directly to S3 edge POPs, records each response <code>ETag</code>, and finishes with one{' '}
                  <code>CompleteMultipartUpload</code> call. Note: requires configuring S3 CORS (
                  <code>ExposeHeaders: [&quot;ETag&quot;]</code>) or the browser cannot read part ETags!
                </li>
                <li>
                  <strong>tus v1.0.0 (and IETF Resumable Uploads draft):</strong> Open HTTP protocol using{' '}
                  <code>Tus-Resumable: 1.0.0</code>, <code>Upload-Length</code>, <code>Upload-Offset</code>, and{' '}
                  <code>HEAD</code> recovery—ideal when targeting self-hosted gateways, Cloudflare Stream, or
                  multi-cloud ingress.
                </li>
              </ul>
            </>
          ),
          terms: ['multipart/form-data', 'tus Resumable Upload Protocol'],
          references: [
            {
              label: 'RFC 7578: Returning Values from Forms: multipart/form-data',
              venue: 'IETF',
              year: 2015,
            },
            {
              label: 'tus Resumable Upload Protocol v1.0.0',
              venue: 'tus.io Specification',
              year: 2015,
            },
          ],
        },
        {
          id: 'sha256-chunk-math-and-jitter-backoff',
          title: 'SHA-256 Integrity, Chunk Sizing Math & Jittered Exponential Backoff',
          subtitle:
            'Enforcing Compare-and-Swap (CAS) Upload-Offset invariants, Secure Hash Algorithm 256-bit (SHA-256) checksums, S3 part bounds, and full-jitter retry math',
          tag: 'Staff App · Upload Engineering',
          fragments: 1,
          takeaway:
            'Verify each chunk via CAS Upload-Offset + SHA-256 Upload-Checksum, size chunks between S3’s 5 MiB floor and 10,000-part ceiling, and retry with Full-Jitter Exponential Backoff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Resumable tus PATCH Handler with CAS Offset & SHA-256 Check"
                filename="tus_handler.py"
                language="python"
                code={TUS_SERVER_PYTHON}
                steps={[
                  {
                    title: 'Validate tus Binary Content-Type',
                    lines: [11, 12],
                    tag: 'RFC / tus',
                    explanation:
                      'tus requires application/offset+octet-stream on PATCH so intermediaries never parse or re-encode the raw byte slice.',
                  },
                  {
                    title: 'Strict CAS Upload-Offset Check',
                    lines: [14, 15, 16, 17],
                    tag: 'Safety',
                    explanation:
                      'Rejects out-of-order or duplicate retries with HTTP 409 Conflict unless Upload-Offset equals the exact committed byte offset.',
                  },
                  {
                    title: 'Per-Chunk SHA-256 Integrity Check',
                    lines: [23, 24, 25, 26, 27],
                    tag: 'Integrity',
                    explanation:
                      'Verifies Upload-Checksum: sha256 <base64> before touching durable storage—returning HTTP 460 Checksum Mismatch on corruption.',
                  },
                  {
                    title: 'Atomic Append & New Offset Header',
                    lines: [29, 30],
                    tag: 'Durability',
                    explanation:
                      'Atomically commits the chunk and returns 204 No Content with the updated Upload-Offset header.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Chunk Sizing Bounds & Full-Jitter Exponential Backoff"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'S3 Multipart Size Bounds (Max 10,000 Parts, Min 5 MiB Except Last)',
                      tex: String.raw`\max\!\left(5\text{ MiB},\; \left\lceil \frac{F_{\max}}{10{,}000} \right\rceil\right) \le C \le 5\text{ GiB}`,
                      note: 'For up to 100 GiB files, C ≥ 10 MiB guarantees ≤ 10,000 parts while keeping wasted bytes on mid-chunk drop ≤ C.',
                    },
                    {
                      label: 'Full-Jitter Exponential Backoff (Brooker 2015)',
                      tex: String.raw`t_{\text{wait}}(k) \sim \text{Uniform}\!\left(0,\; \min\!\left(T_{\max},\; T_{\text{base}} \cdot 2^k\right)\right)`,
                      note: 'Unlike deterministic 2^k backoff, Uniform(0, cap) spreads simultaneous mobile retries across time, preventing synchronized retry storms.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Client-side hashing tip:</strong> Computing <code>SHA-256</code> on a 2 GB file on the Main UI
                Thread using pure JS blocks frames and destroys Interaction to Next Paint (INP)! Stream slices in a{' '}
                <strong>Dedicated Web Worker</strong> via <code>file.slice(start, end).arrayBuffer()</code> and{' '}
                <code>crypto.subtle.digest(&apos;SHA-256&apos;, buf)</code> (hardware-accelerated SHA extensions in modern
                browsers).
              </p>
            </>
          ),
          terms: ['SHA-256 Integrity Checksum', 'Full-Jitter Exponential Backoff'],
          references: [
            {
              label: 'Exponential Backoff And Jitter',
              authors: 'Marc Brooker',
              venue: 'AWS Architecture Blog',
              year: 2015,
            },
            {
              label: 'Amazon S3 Multipart Upload Limits',
              venue: 'AWS Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-tus-and-idempotency',
          title: 'Diagnostic Check: Resumable tus Uploads, S3 Bounds & Idempotency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Always query HEAD for authoritative Upload-Offset after a mid-chunk failure, pair form retries with a persistent UUID Idempotency-Key, and respect S3’s 5 MiB / 10,000-part invariants.',
          visual: (
            <CheckQuestion
              scenario="A browser uploads a 50 GiB microscopy dataset in 10 MiB tus PATCH chunks (5,120 chunks) with Upload-Checksum: sha256. At chunk #3,100 (offset 31,000 MiB), the user drives through a tunnel and the PATCH drops after sending 4 MiB with HTTP 503."
              prompt="What is the exact, safest recovery sequence when connectivity returns?"
              options={[
                {
                  id: 'a',
                  label: 'Wait Full-Jitter Exponential Backoff, send HEAD to discover Upload-Offset: 31000 MiB, and retry PATCH of chunk #3,100 from 31,000 MiB',
                  detail: 'Authoritative server offset discards the unverified 4 MiB tail and resumes cleanly without restarting from 0.',
                },
                {
                  id: 'b',
                  label: 'Compute offset locally as 31,004 MiB and send a 6 MiB PATCH so those 4 MiB are not retransmitted',
                  detail: 'Client assumes TCP socket flush guarantees durable object-store commit.',
                },
                {
                  id: 'c',
                  label: 'Shrink remaining chunk sizes to 1 MiB to bypass S3’s 10,000-part limit and finish faster',
                  detail: 'Smaller 1 MiB parts reduce the total part count and satisfy S3 multipart requirements.',
                },
                {
                  id: 'd',
                  label: 'Generate a brand-new Idempotency-Key for the retry and re-POST multipart/form-data from byte 0',
                  detail: 'Fresh keys prevent HTTP 409 Conflict errors when resuming interrupted uploads.',
                },
              ]}
              correctId="a"
              explanation="Option A is right: 1) After a transient drop, the client never assumes partial bytes were committed—it queries HEAD to read the authoritative durable Upload-Offset (31,000 MiB) and retries chunk #3,100 after jittered backoff. 2) Option B causes 409 Conflict if the server discarded the unverified partial chunk. 3) Option C violates S3's 5 MiB minimum non-final part size AND increases part count above 10,000. 4) Option D wastes 31 GiB and breaks idempotency."
            />
          ),
          notes: (
            <>
              <p>
                You now have the full Accessibility + Resilient Forms + Chunked Uploads stack. Next, in Topic 7.2, we
                examine real-time bidirectional and streaming transports from Polling and SSE to WebSockets, WebRTC, and
                WebTransport!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
