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
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        How Assistive Technology (AT) Consumes Web Apps via the Accessibility Tree (AOM)
      </text>

      {/* Box 1: DOM + CSSOM */}
      <rect x="22" y="48" width="178" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. DOM + CSSOM
      </text>
      <text x="111" y="85" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Document &amp; Style Trees
      </text>
      <rect x="32" y="96" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="111" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;button aria-expanded&gt;
      </text>
      <rect x="32" y="130" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="111" y="148" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        display, visibility, inert
      </text>

      <line x1="200" y1="111" x2="218" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 2: AOM */}
      <rect x="222" y="48" width="184" height="126" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="314" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        2. Accessibility Tree
      </text>
      <text x="314" y="85" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Accessibility Object Model
      </text>
      <rect x="232" y="96" width="164" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="314" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Role: button
      </text>
      <text x="314" y="130" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Name: &quot;Filters&quot;
      </text>
      <text x="314" y="146" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        State: expanded=false
      </text>

      <line x1="406" y1="111" x2="424" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 3: Platform OS API */}
      <rect x="428" y="48" width="182" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="519" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. OS Accessibility API
      </text>
      <text x="519" y="85" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inter-Process Bridge
      </text>
      <rect x="438" y="96" width="162" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="519" y="115" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        macOS: NSAccessibility
      </text>
      <text x="519" y="131" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Windows: UI Automation
      </text>
      <text x="519" y="147" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Linux: AT-SPI / ATK
      </text>

      <line x1="610" y1="111" x2="628" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#a11y-arr)" />

      {/* Box 4: Assistive Tech */}
      <rect x="632" y="48" width="166" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="715" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        4. Assistive Tech
      </text>
      <text x="715" y="85" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Speech, Braille &amp; Switch
      </text>
      <rect x="642" y="96" width="146" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="715" y="116" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        VoiceOver · NVDA · JAWS
      </text>
      <text x="715" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        &quot;Filters, collapsed,
      </text>
      <text x="715" y="148" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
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
      <text x="40" y="43" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        A. Fragile Manual &lt;div role=&quot;dialog&quot;&gt; Trap
      </text>
      <text x="40" y="59" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hand-rolled Tab listener + background aria-hidden
      </text>
      <rect x="40" y="72" width="344" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="52" y="90" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        • Fails if last button becomes disabled dynamically
      </text>
      <text x="52" y="106" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        • Screen reader virtual cursor still reads background!
      </text>
      <rect x="40" y="124" width="344" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="52" y="142" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Trap leak: mobile VoiceOver swipes escape without inert
      </text>
      <text x="52" y="157" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        z-index stacking bugs with sticky headers / tooltips
      </text>

      {/* Right: Native dialog.showModal + inert */}
      <rect x="420" y="22" width="376" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="43" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Native &lt;dialog&gt;.showModal() + inert
      </text>
      <text x="436" y="59" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Promoted to Browser Top Layer; backdrop auto-inert
      </text>
      <rect x="436" y="72" width="344" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="448" y="90" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        • Browser prunes background from AOM, Tab &amp; clicks
      </text>
      <text x="448" y="106" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        • Built-in Escape cancel event + ::backdrop styling
      </text>
      <rect x="436" y="124" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="448" y="142" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Invariant: Restore focus to openerRef.current on close
      </text>
      <text x="448" y="157" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Use HTML inert on sibling roots for custom portals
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
      <text x="38" y="42" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Monolithic POST multipart/form-data (2 GB File via App Server) — Fails at 95%
      </text>
      <rect x="38" y="52" width="582" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <rect x="38" y="52" width="552" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="329" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1.90 GB streamed → Cellular Handoff TCP Reset → 100% LOST (Restart at 0 B!)
      </text>
      <rect x="632" y="52" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="707" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        App RAM / Disk Full
      </text>

      {/* Bottom Lane: tus / S3 Presigned Chunked */}
      <rect x="24" y="108" width="772" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="38" y="128" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Resumable Chunked Upload (tus Protocol / S3 Presigned Multipart) — Zero Wasted Progress
      </text>
      {[0, 1, 2, 3, 4].map((idx) => (
        <g key={idx}>
          <rect
            x={38 + idx * 114}
            y="140"
            width="106"
            height="30"
            rx="5"
            fill={idx < 4 ? 'var(--bg-elevated)' : 'var(--accent-soft)'}
            stroke={idx < 4 ? 'var(--ok)' : 'var(--accent)'}
            strokeWidth="1.4"
          />
          <text
            x={91 + idx * 114}
            y="159"
            textAnchor="middle"
            fontSize="8.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={idx < 4 ? 'var(--ok)' : 'var(--accent)'}
          >
            {idx < 4 ? `PATCH #${idx + 1} ✓` : 'HEAD → Retry #5'}
          </text>
        </g>
      ))}
      <rect x="610" y="140" width="172" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="696" y="159" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct-to-S3 · Offloaded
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
  number: '8.1',
  title: 'Accessibility (WCAG 2.2 AA), Resilient Forms & Chunked Uploads',
  summary:
    'How Assistive Technology consumes the Accessibility Tree (AOM), WCAG 2.2 AA POUR & contrast math, keyboard roving tabindex, modal focus trapping, aria-live streaming for AI UIs, idempotent forms, and resumable tus / S3 chunked uploads with SHA-256 verification.',
  status: 'ready',
  sections: [
    {
      id: 'aom-wcag-pour-aria-basics',
      number: '8.1.1',
      title: 'Accessibility Tree (AOM), WCAG 2.2 AA POUR & First Rule of ARIA',
      depth: 'concept',
      summary:
        'Why Assistive Technology relies on semantic trees rather than pixels, how browsers project DOM and CSSOM into the Accessibility Object Model (AOM), WCAG 2.2 AA POUR principles and 4.5:1 contrast math, and why native HTML precedes ARIA.',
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
            'Why assistive software cannot read pixels or CSS styling directly, and how browsers expose Role, Name, State, and Value through the Accessibility Object Model (AOM)',
          tag: 'Concept · Accessibility Internals',
          fragments: 2,
          takeaway:
            'Screen Readers never parse pixels—they query the Accessibility Tree (Role, Name, State, Value) built from semantic HTML and ARIA over Operating System bridges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">
                  On-Canvas Vocabulary Primer (Zero Prior Jargon Assumed)
                </div>
                <div className="lab-grid-2" style={{ fontSize: '0.77rem', gap: '0.45rem' }}>
                  <div style={{ minWidth: 0 }} className="kv-list">
                    <div>
                      <strong>Accessibility Object Model (AOM):</strong> Parallel semantic tree built from the Document
                      Object Model (DOM) and CSS Object Model (CSSOM). Every node exposes <strong>Role</strong> (what
                      it is), <strong>Name</strong> (spoken label), <strong>State</strong> (e.g., expanded), and{' '}
                      <strong>Value</strong> (e.g., slider %).
                    </div>
                    <div>
                      <strong>ARIA (Accessible Rich Internet Applications):</strong> WAI-ARIA (Web Accessibility
                      Initiative) attributes (<code>aria-expanded</code>, <code>role</code>) that annotate custom
                      widgets in the AOM.
                    </div>
                    <div>
                      <strong>WCAG &amp; POUR:</strong> Web Content Accessibility Guidelines (WCAG) organize rules into{' '}
                      <strong>P</strong>erceivable, <strong>O</strong>perable, <strong>U</strong>nderstandable,{' '}
                      <strong>R</strong>obust (POUR).
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }} className="kv-list">
                    <div>
                      <strong>Screen Readers &amp; OS Bridges:</strong> Software like <strong>VoiceOver</strong>{' '}
                      (macOS/iOS), <strong>NVDA</strong> (NonVisual Desktop Access, Windows), and <strong>JAWS</strong>{' '}
                      (Job Access With Speech, Windows), plus refreshable <strong>Braille &amp; Switch</strong> hardware
                      for motor users, read the AOM via <code>NSAccessibility</code> (macOS),{' '}
                      <code>UI Automation</code> (Windows), or <code>AT-SPI / ATK</code> (Linux Assistive Technology
                      APIs).
                    </div>
                    <div>
                      <strong>inert &amp; .sr-only:</strong> HTML <code>inert</code> hides a subtree from mouse,{' '}
                      <code>Tab</code>, and AOM; <code>.sr-only</code> crops visuals to 1 px via CSS{' '}
                      <code>clip-path</code> while keeping text in the AOM.
                    </div>
                  </div>
                </div>
              </div>

              <AccessibilityTreePipelineSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">CSS Visibility vs. AOM Inclusion</div>
                    <div className="kv-list" style={{ fontSize: '0.77rem', gap: '0.32rem' }}>
                      <div>
                        <code>display: none</code> / <code>visibility: hidden</code> → <strong>Removed</strong> from
                        both visual paint AND the Accessibility Tree.
                      </div>
                      <div>
                        <code>aria-hidden=&quot;true&quot;</code> → Painted visually, but <strong>pruned</strong> from
                        AOM (ideal for decorative icons; fatal on focusable buttons!).
                      </div>
                      <div>
                        <code>.sr-only</code> (1 px CSS <code>clip-path</code>) / <code>opacity: 0</code> → Visually
                        hidden yet <strong>retained</strong> in AOM for Screen Readers.
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Worked Comparison: &lt;div onClick&gt; vs. Native &lt;button&gt;
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.76rem', gap: '0.32rem' }}>
                      <div>
                        <code>&lt;div onClick=&#123;fn&#125;&gt;Filters&lt;/div&gt;</code> → AOM:{' '}
                        <code>Role: generic</code>, <code>Name: &quot;&quot;</code>, <code>Focusable: false</code>{' '}
                        (skipped by <code>Tab</code>; ignores <code>Enter</code> / <code>Space</code>).
                      </div>
                      <div>
                        <code>&lt;button aria-expanded=&quot;false&quot;&gt;Filters&lt;/button&gt;</code> → AOM:{' '}
                        <code>Role: button</code>, <code>Name: &quot;Filters&quot;</code>,{' '}
                        <code>State: expanded=false</code>, <code>Focusable: true</code> (<code>Enter</code> +{' '}
                        <code>Space</code> work automatically).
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
                <strong>Step-by-step walkthrough of the pipeline diagram:</strong> Sighted users infer that a rounded
                colored box says <em>Filters</em> and can be clicked, whereas blind Screen Reader users and motor-impaired
                switch/keyboard users have zero access to CSS layout aesthetics. Instead, the browser transforms the DOM
                and CSSOM (Stage 1) into a parallel <strong>Accessibility Tree (AOM)</strong> (Stage 2) whenever markup
                or visibility changes.
              </p>
              <p>
                In Stage 2, every interactive node carries four structured fields:{' '}
                <strong>Role</strong> (<code>button</code>), <strong>Name</strong> (<code>&quot;Filters&quot;</code>),{' '}
                <strong>State</strong> (<code>expanded=false</code>), and <strong>Value</strong> (e.g.,{' '}
                <code>&quot;75%&quot;</code> on a slider). Stage 3 bridges that tree out of the browser sandbox into the
                host operating system&apos;s native accessibility protocol (<code>NSAccessibility</code> on macOS,{' '}
                <code>UI Automation</code> on Windows, or <code>AT-SPI / ATK</code> on Linux). Stage 4 reads those OS
                objects into speech, refreshable Braille pins, or single-switch scanning hardware, announcing:{' '}
                <em>&quot;Filters, collapsed, button&quot;</em>.
              </p>
              <p>
                <strong>Comparing the two bottom panels:</strong> Notice first how CSS visibility controls AOM pruning:
                <code>display: none</code> and <code>visibility: hidden</code> strip elements from both pixels and the AOM,
                <code>aria-hidden=&quot;true&quot;</code> keeps pixels visible while hiding decorative icons from speech,
                and <code>.sr-only</code> uses a <code>1 px</code> <code>clip-path</code> so Screen Readers still speak
                context labels that sighted users see visually. Second, compare the worked AOM output for{' '}
                <code>&lt;div onClick&gt;</code> versus <code>&lt;button&gt;</code>: a clickable <code>&lt;div&gt;</code>{' '}
                exposes a generic role with no keyboard <code>Tab</code> stop and no <code>Enter</code>/<code>Space</code>{' '}
                activation, making it invisible to non-mouse users. Inspect any live page&apos;s tree in Chrome DevTools →
                Elements → <em>Accessibility</em> pane.
              </p>
            </>
          ),
          terms: ['Accessibility Tree (AOM)'],
          references: [
            {
              label: 'Core Accessibility API Mappings (Core-AAM) 1.2',
              venue: 'W3C Recommendation',
              year: 2024,
              note: 'Defines how DOM nodes and ARIA roles map to UIA, NSAccessibility, and AT-SPI/ATK.',
            },
          ],
        },
        {
          id: 'wcag-22-pour-and-contrast',
          title: 'WCAG 2.2 Level AA: POUR Principles & Contrast Ratio (4.5:1) Math',
          subtitle:
            'Web Content Accessibility Guidelines (WCAG) 2.2 Level AA organizes rules under Perceivable, Operable, Understandable, Robust (POUR) and enforces sRGB Gamma Expansion contrast math',
          tag: 'Formal Theory · WCAG 2.2 AA',
          fragments: 1,
          takeaway:
            'WCAG 2.2 Level AA mandates at least 4.5:1 luminance contrast for normal text (3:1 large text/UI), 24x24 CSS px pointer targets, and unobscured keyboard focus.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-4">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    P · Perceivable
                  </div>
                  <p style={{ fontSize: '0.77rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Text alternatives (<code>alt</code>), captions, semantic headings, and{' '}
                    <strong>4.5:1</strong> contrast in <code>sRGB</code> (standard Red-Green-Blue web color space; never
                    color-only state!).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    O · Operable
                  </div>
                  <p style={{ fontSize: '0.77rem', margin: 0, color: 'var(--text-secondary)' }}>
                    100% keyboard operable, no traps, visible focus not obscured (WCAG 2.2{' '}
                    <code>2.4.11</code>), and <strong>24×24 CSS px</strong> minimum target size (<code>2.5.8</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    U · Understandable
                  </div>
                  <p style={{ fontSize: '0.77rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Consistent navigation, explicit form error suggestions, predictable focus changes, and{' '}
                    <code>&lt;html lang=&quot;en&quot;&gt;</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    R · Robust
                  </div>
                  <p style={{ fontSize: '0.77rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Valid semantic HTML and WAI-ARIA (Web Accessibility Initiative – ARIA) state attributes parsed
                    reliably across current &amp; future Assistive Technology (AT).
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Worked Example: WCAG 2.2 sRGB Gamma Expansion & Contrast Ratio (#525252 on #ffffff)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Step 1 · Linearize sRGB Channel (Gamma Expansion Formula)',
                      tex: String.raw`C_{\text{srgb}} = \frac{C_{8\text{-bit}}}{255}, \qquad C_{\text{lin}} = \begin{cases} C_{\text{srgb}} / 12.92 & C_{\text{srgb}} \le 0.04045 \\ \left(\frac{C_{\text{srgb}} + 0.055}{1.055}\right)^{2.4} & \text{otherwise} \end{cases}`,
                      note: 'Gamma Expansion undoes the non-linear ~2.2 monitor encoding on 8-bit R, G, B (0–255) back into linear physical light intensity.',
                    },
                    {
                      label: 'Step 2 · Hand-Verify #525252 Channel Linearization (0x52 = 82)',
                      tex: String.raw`C_{\text{srgb}} = \frac{82}{255} \approx 0.3216 > 0.04045 \;\implies\; C_{\text{lin}} = \left(\frac{0.3216 + 0.055}{1.055}\right)^{2.4} \approx 0.0844`,
                      note: 'For neutral gray #525252, R = G = B = 0x52, so R_lin = G_lin = B_lin = 0.0844; pure white #ffffff has R_lin = G_lin = B_lin = 1.0000.',
                    },
                    {
                      label: 'Step 3 · Relative Luminance L (Photopic Eye Sensitivity)',
                      tex: String.raw`L_{\text{text}} = 0.2126(0.0844) + 0.7152(0.0844) + 0.0722(0.0844) = 0.0844, \quad L_{\text{bg}} = 1.0000`,
                      note: 'Human vision is ~3.4× more sensitive to green (0.7152) than red (0.2126), and ~10× more sensitive to green than blue (0.0722).',
                    },
                    {
                      label: 'Step 4 · Contrast Ratio Check (#525252 on #ffffff)',
                      tex: String.raw`\text{CR} = \frac{L_{\text{light}} + 0.05}{L_{\text{dark}} + 0.05} = \frac{1.0000 + 0.05}{0.0844 + 0.05} = \frac{1.05}{0.1344} \approx 7.81 : 1 \ge 4.5 : 1`,
                      note: 'The +0.05 term models ambient screen glare. 7.81:1 comfortably clears WCAG 2.2 AA (4.5:1 normal text, 3.0:1 large text ≥ 18pt / 14pt bold & UI borders).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking through the 4 POUR pillars and WCAG 2.2 updates:</strong> Under{' '}
                <strong>Perceivable</strong>, information cannot rely purely on sight or hue—pair color badges with text
                or icons and keep luminance contrast at or above <code>4.5:1</code> for body copy. Under{' '}
                <strong>Operable</strong>, WCAG 2.2 (2023) added three crucial production checks:
              </p>
              <ul>
                <li>
                  <strong>2.4.11 Focus Not Obscured (Minimum AA):</strong> Sticky navbars or cookie banners must not
                  completely cover a focused control when scrolling (fix with CSS <code>scroll-margin-top</code>).
                </li>
                <li>
                  <strong>2.5.7 Dragging Movements (AA):</strong> Any drag-and-drop UI (like Kanban sorting) must offer a
                  single-click alternative (Move Up / Move Down buttons).
                </li>
                <li>
                  <strong>2.5.8 Target Size (Minimum AA):</strong> Clickable buttons/links must be at least{' '}
                  <code>24×24</code> CSS pixels (or maintain 24 px spacing clearance).
                </li>
              </ul>
              <p>
                <strong>Walking through the 4-step Derivation:</strong> Raw hex bytes like <code>#525252</code> are
                gamma-compressed for human monitors, meaning <code>0x52 / 255 = 32%</code> voltage emits far less than
                32% physical photons. Step 1–2 applies <strong>Gamma Expansion</strong>, raising{' '}
                <code>(0.3216 + 0.055)/1.055</code> to the <code>2.4</code> power to get <code>0.0844</code> linear
                intensity. Step 3 weights R/G/B by human cone sensitivity (<code>0.2126</code>, <code>0.7152</code>,{' '}
                <code>0.0722</code>), yielding <code>L_text = 0.0844</code>. Step 4 adds <code>0.05</code> (typical room
                glare) to numerator and denominator, producing <code>7.81:1</code>—well above the <code>4.5:1</code> AA
                floor.
              </p>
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
            'First Rule of ARIA: Always use a native HTML element (<button>, <a href>, <input>, <dialog>) with built-in semantics and keyboard behavior before adding ARIA to a <div>.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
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

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Accessible Name Precedence Order</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.32rem' }}>
                    <div>
                      <strong>1.</strong> <code>aria-labelledby=&quot;id1 id2&quot;</code> (highest priority; references
                      visible text nodes)
                    </div>
                    <div>
                      <strong>2.</strong> <code>aria-label=&quot;Close modal&quot;</code> (invisible string override;
                      often skipped by page auto-translators!)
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
                <strong>Comparing the two panels above:</strong> On the left, native HTML controls deliver full keyboard
                support and AOM roles for free—a <code>&lt;button&gt;</code> automatically participates in{' '}
                <code>Tab</code> order, triggers on both <code>Enter</code> and <code>Space</code>, and disables click
                handlers when <code>disabled</code> is set. On the right, the browser&apos;s{' '}
                <strong>Accessible Name Computation</strong> algorithm walks steps 1 through 5 strictly in order and
                stops at the first non-empty match.
              </p>
              <p>
                <strong>Two subtle production traps highlighted by the Callout:</strong> First, because{' '}
                <code>aria-label</code> (Step 2) outranks subtree text (Step 4), placing{' '}
                <code>aria-label=&quot;Notifications&quot;</code> on a button containing a badge{' '}
                <code>&lt;span&gt;3 unread&lt;/span&gt;</code> causes Screen Readers to announce only{' '}
                <em>&quot;Notifications&quot;</em> and drop the unread count! Use visually hidden{' '}
                <code>&lt;span class=&quot;sr-only&quot;&gt;</code> or <code>aria-labelledby</code> instead. Second,
                if a custom <code>role=&quot;button&quot;</code> forgets <code>e.preventDefault()</code> on{' '}
                <code>Space</code>, pressing Space scrolls the entire viewport down instead of clicking cleanly.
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
        {
          id: 'check-aom-wcag-aria-basics',
          title: 'Diagnostic Check: AOM Visibility, First Rule of ARIA & Contrast Math',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Use native buttons over role="button" divs, keep screen-reader-only labels out of display: none or aria-hidden="true", and check 4.5:1 linear-luminance contrast.',
          visual: (
            <CheckQuestion
              scenario="A developer builds a custom icon toolbar button using <div role='button' onClick={save}><svg aria-hidden='true' /><span style={{ display: 'none' }}>Save draft</span></div> and puts aria-label='Save' on a button whose visible badge says '3 unsaved changes'."
              prompt="Which two accessibility bugs occur in the Accessibility Tree (AOM)?"
              options={[
                {
                  id: 'a',
                  label: 'display: none removes "Save draft" from the AOM and the div lacks Tab focus + Enter/Space handling; meanwhile aria-label="Save" overrides and hides the visible "3 unsaved changes" text',
                  detail: 'display: none prunes nodes from both paint and AOM, div lacks native button keyboard/focus behavior, and Step 2 aria-label outranks Step 4 subtree text.',
                },
                {
                  id: 'b',
                  label: 'aria-hidden="true" hides the entire div from the AOM, and role="button" automatically adds tabindex="0" and Enter/Space listeners',
                  detail: 'ARIA roles automatically attach browser keyboard listeners and scope aria-hidden upward.',
                },
                {
                  id: 'c',
                  label: 'display: none only hides pixels while keeping "Save draft" in the AOM, and aria-label appends after child text',
                  detail: 'display: none behaves identically to .sr-only in Screen Readers.',
                },
                {
                  id: 'd',
                  label: 'WCAG 2.2 AA requires at least 3.0:1 contrast for body text and forbids SVG aria-hidden="true"',
                  detail: 'Decorative SVGs must always remain in the AOM.',
                },
              ]}
              correctId="a"
              explanation="Option A pinpoints both failures: (1) Putting 'Save draft' inside display: none removes it from the AOM completely (use .sr-only with 1px clip-path instead), and a <div role='button'> never gains keyboard focus or Enter/Space activation automatically—use a native <button>. (2) Under Accessible Name precedence, aria-label (priority 2) overrides child subtree text (priority 4), silencing '3 unsaved changes'."
            />
          ),
          notes: (
            <>
              <p>
                Review why each distractor fails: <code>role=&quot;button&quot;</code> only changes the AOM Role—it never
                adds <code>tabindex=&quot;0&quot;</code> or keyboard listeners. <code>display: none</code> always deletes
                an element from the AOM, unlike <code>.sr-only</code>. Next, in Section 8.1.2, we examine keyboard
                mechanics for multi-item widgets, modal focus trapping, and live streaming regions.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'keyboard-focus-traps-aria-live',
      number: '8.1.2',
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
                      'ARIA Authoring Practices Guide (APG) pattern supports Home/End: active stop moves directly to [Link], preserving last-selected memory when the user Tabs away and back.',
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
                <strong>Walking through the Roving tabindex StateTrace:</strong> Imagine a rich-text toolbar with 30
                buttons. Without roving <code>tabindex</code>, a keyboard user must press <code>Tab</code> 30 times just
                to reach the document body. In Step 1 of the trace, only <code>[Bold]</code> holds{' '}
                <code>tabindex=&quot;0&quot;</code> while <code>[Italic]</code> and <code>[Link]</code> hold{' '}
                <code>tabindex=&quot;-1&quot;</code>—meaning <code>Tab</code> stops at the toolbar exactly once.
              </p>
              <p>
                In Step 2, pressing <code>ArrowRight</code> swaps <code>[Bold]</code> to <code>-1</code>, sets{' '}
                <code>[Italic]</code> to <code>0</code>, and calls <code>italicBtn.focus()</code>. Because{' '}
                <code>[Italic]</code> now owns <code>tabindex=&quot;0&quot;</code>, pressing <code>Tab</code> again
                exits the toolbar immediately, and Shift+Tab returns straight to <code>[Italic]</code>. Step 3 shows{' '}
                <code>Home</code>/<code>End</code> jumping to the first/last control per the W3C APG spec.
              </p>
              <p>
                <strong>Remember the 3 values of <code>tabindex</code> and the Callout exception:</strong>{' '}
                <code>0</code> enters natural DOM Tab order; <code>-1</code> removes from Tab order while remaining
                focusable via JavaScript <code>el.focus()</code>; positive integers (<code>tabindex=&quot;5&quot;</code>)
                are a strict anti-pattern that breaks global page order. Finally, as the Callout notes, switch from
                roving <code>tabindex</code> to <code>aria-activedescendant</code> whenever the user must continue
                typing in a text box (like an autocomplete combobox) so real DOM focus never leaves the input caret.
              </p>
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
            'Using the Browser Top Layer, ::backdrop, and HTML inert to isolate both keyboard Tab order and Screen Reader virtual cursors safely',
          tag: 'Mechanism · Focus Management',
          fragments: 1,
          takeaway:
            'Native <dialog>.showModal() promotes the modal to the Browser Top Layer and makes background content inert automatically; always restore focus to the opener button on close.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ModalTopLayerAndInertSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Browser Top Layer, ::backdrop & Focus Restoration Invariant">
                  Calling <code>dialog.showModal()</code> promotes the dialog into the <strong>Browser Top Layer</strong>{' '}
                  (a dedicated browser-managed layer above every CSS <code>z-index</code> stacking context) with a native{' '}
                  <code>::backdrop</code> pseudo-element dimming the page behind it. Two non-negotiable lifecycle
                  invariants: (1) Capture <code>const opener = document.activeElement</code> before opening a modal or
                  drawer and call <code>opener?.focus()</code> when closing—otherwise focus resets to{' '}
                  <code>&lt;body&gt;</code> and blind users must re-navigate from the top of the page. (2) On
                  Single-Page App route transitions, move focus to the new page&apos;s{' '}
                  <code>&lt;h1 tabindex=&quot;-1&quot;&gt;</code> or announce via a polite route announcer.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Comparing Panel A vs. Panel B in the diagram:</strong> In Panel A, hand-rolled{' '}
                <code>&lt;div role=&quot;dialog&quot;&gt;</code> modals rely on fragile JavaScript <code>keydown</code>{' '}
                listeners to loop <code>Tab</code> from the last button back to the first—which breaks if the last
                button becomes <code>disabled</code> mid-interaction, collides with sticky header <code>z-index</code>{' '}
                contexts, and fails to stop Screen Reader swipe/virtual-cursor navigation on mobile VoiceOver.
              </p>
              <p>
                In Panel B, native <code>&lt;dialog&gt;.showModal()</code> promotes the modal into the{' '}
                <strong>Browser Top Layer</strong> (completely bypassing CSS <code>z-index</code> wars), renders{' '}
                <code>::backdrop</code> behind it, wires <code>Escape</code> cancellation, and automatically treats the
                rest of the document as <code>inert</code>. When building custom React/portal overlays without{' '}
                <code>&lt;dialog&gt;</code>, apply HTML&apos;s native <code>inert</code> boolean attribute (supported
                across Chromium, Firefox, and Safari) to the sibling app root—telling the browser to block clicks, text
                selection, <code>focus()</code>, <code>Tab</code>, and AOM inclusion in one declarative attribute. Always
                pair this with the <code>openerRef.current?.focus()</code> restoration invariant in the Callout.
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
            'Controlling Screen Reader speech queues across status banners, urgent alerts, and Large Language Model (LLM) token streams',
          tag: 'Mechanism · Live Regions',
          fragments: 1,
          takeaway:
            'Never attach aria-live="assertive" to a token-streaming LLM container; buffer updates into aria-live="polite" chunks (with aria-busy="true" during generation) or announce upon stream completion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    aria-live=&quot;polite&quot; (role=&quot;status&quot;)
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Waits until the user stops typing/navigating and current speech finishes before speaking. Default for
                    toasts, search result counts, and buffered Artificial Intelligence (AI) responses.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    aria-live=&quot;assertive&quot; (role=&quot;alert&quot;)
                  </div>
                  <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)' }}>
                    <strong>Flushes</strong> the speech queue immediately! Reserve strictly for urgent failures
                    (session timeout, payment error)—never rapid-fire token streams.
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
                <strong>Walking through the 3 live-region cards:</strong> Card 1 (<code>aria-live=&quot;polite&quot;</code>,
                equivalent to implicit <code>role=&quot;status&quot;</code>) queues announcements behind whatever the user
                is currently navigating or typing. Card 2 (<code>aria-live=&quot;assertive&quot;</code>, equivalent to{' '}
                <code>role=&quot;alert&quot;</code>) clears the active speech synthesizer queue immediately—which is why
                attaching it to fast-mutating DOM text produces broken speech fragments. Card 3 pairs{' '}
                <code>aria-atomic=&quot;false&quot;</code> (read only the newly appended child node rather than
                re-reading the entire chat history on every update) with <code>aria-busy=&quot;true&quot;</code> (pause
                announcements while a turn is mid-stream).
              </p>
              <p>
                <strong>Critical DOM mount-timing rule:</strong> Screen Readers register live-region observers when the
                container element <em>first mounts</em> in the DOM. Dynamically rendering a brand-new{' '}
                <code>&lt;div aria-live=&quot;polite&quot;&gt;Saved!&lt;/div&gt;</code> in a single React render tick is
                frequently ignored by NVDA and JAWS! Always mount an empty live-region shell on app startup, then update
                its text content on subsequent ticks—exactly as the LLM streaming Callout recommends.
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
          tag: 'Retrieval Check · Section 8.1.2',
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
                <code>&lt;button&gt;</code>) eliminate whole classes of JavaScript state bugs. Next, Section 8.1.3 moves
                into resilient forms and multi-gigabyte chunked uploads.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'resilient-forms-chunked-uploads',
      number: '8.1.3',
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
                title="Optimistic UI + Idempotency-Key Retry Over Flaky Mobile Network (1 RTT = 1 Client↔Server Hop)"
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
                      'Accessible submit sets aria-busy="true", disables double-click, and binds key K to this form attempt (never regenerated on network retries!).',
                  },
                  {
                    from: 'ui',
                    to: 'api',
                    label: 'POST /checkout (Idempotency-Key: K)',
                    detail:
                      'First attempt reaches API Gateway; middleware checks the idempotency store and acquires an in-flight lock on K.',
                    cost: '1 Round-Trip Time (RTT)',
                  },
                  {
                    from: 'api',
                    to: 'db',
                    label: 'COMMIT write + store response(201) for K (24h Time to Live / TTL)',
                    detail:
                      'Inside the SAME database transaction (an atomic outbox: saving the idempotency record alongside the business write), charge ledger & cache response keyed by (user_id, K) for 24h TTL.',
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
                  submissions degrade gracefully before JavaScript hydration finishes. For custom error summaries, set{' '}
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
                <strong>Walking through all 5 steps of the SequenceDiagram:</strong> In Step 1, the browser mints a single
                UUIDv4 key <code>K</code> when the user initiates Submit, marks the form <code>aria-busy=&quot;true&quot;</code>,
                and renders an optimistic UI state. In Step 2, the <code>POST /checkout</code> request carries{' '}
                <code>Idempotency-Key: K</code> over one <strong>Round-Trip Time (RTT)</strong> (one client-to-server-and-back
                hop). In Step 3, the server commits the payment and stores the serialized <code>201 Created</code>{' '}
                response inside the <em>same database transaction</em> (an <strong>atomic outbox</strong>) with a 24-hour{' '}
                <strong>Time to Live (TTL)</strong>—guaranteeing it is impossible for a charge to succeed without
                recording <code>K</code>.
              </p>
              <p>
                In Step 4, the response packet drops in a subway tunnel; the browser sees a timeout and cannot tell if
                the server crashed before or after charging the card. In Step 5, retrying with the{' '}
                <strong>exact same key <code>K</code></strong> lets the gateway bypass the payment handler and replay the
                stored <code>201 Created</code> cleanly. Watch out for two classic bugs: (1) never mint a fresh UUID
                inside the retry loop (each retry would look like a brand-new purchase), and (2) hash the request body
                alongside <code>K</code> and reject payload mismatches with <code>422 Unprocessable Content</code>.
                Finally, pair this network resilience with the Callout&apos;s accessible validation contract so Screen
                Readers hear field-specific errors immediately via <code>aria-invalid</code> and{' '}
                <code>aria-describedby</code>.
              </p>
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
            'Why monolithic Transmission Control Protocol (TCP) uploads fail on large media and how Amazon Simple Storage Service (S3) presigned URLs & the tus protocol prevent Out-of-Memory (OOM) crashes',
          tag: 'Internals · Large Uploads',
          fragments: 1,
          takeaway:
            'Never proxy multi-gigabyte multipart/form-data through stateless API workers; upload 5-16 MiB chunks directly to object storage (S3 presigned multipart or tus) for byte-level resumability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MonolithicVsTusUploadSvg />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">S3 Presigned Multipart Contract</div>
                  <p style={{ fontSize: '0.77rem', margin: 0, color: 'var(--text-secondary)' }}>
                    Browser fetches short-lived presigned <code>PUT</code> Uniform Resource Locators (URLs) via a tiny{' '}
                    <strong>JavaScript Object Notation (JSON)</strong> API call, uploads chunks directly to edge{' '}
                    <strong>Points of Presence (POPs)</strong>, records each part&apos;s <strong>ETag</strong> (Entity
                    Tag hash), and calls <code>CompleteMultipartUpload</code>. Requires S3{' '}
                    <strong>Cross-Origin Resource Sharing (CORS)</strong> <code>ExposeHeaders: [&quot;ETag&quot;]</code>.
                  </p>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div style={{ minWidth: 0 }}>
                    <MetricChart
                      title="2 GB Video Upload Over Flaky 4G (1 Drop at 95%) — Bytes Sent & API RAM"
                      defaultScale="linear"
                      allowScaleToggle={true}
                      items={[
                        {
                          label: 'multipart/form-data (Request for Comments / RFC 7578)',
                          sublabel: 'Restarts from 0 B on TCP drop; buffered by API worker',
                          value: 3900,
                          displayValue: '3.90 GB sent · Out-of-Memory (OOM) risk',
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
                      footnote="tus standardizes POST (create) → PATCH (append) → HEAD (recover offset) over any HTTP origin without vendor lock-in."
                    />
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Comparing Top Lane A vs. Bottom Lane B in the SVG:</strong> In Top Lane A, sending a 2 GB video
                through a monolithic <code>POST multipart/form-data</code> (defined in <strong>RFC 7578</strong>)
                streams every byte through your stateless API worker, threatening an <strong>Out-of-Memory (OOM)</strong>{' '}
                crash or local disk exhaustion. Worse, if a cellular handoff resets the{' '}
                <strong>Transmission Control Protocol (TCP)</strong> connection at 1.90 GB (95%), all 1.90 GB are thrown
                away and the upload restarts at 0 B—resulting in 3.90 GB transmitted in the <code>MetricChart</code>.
              </p>
              <p>
                In Bottom Lane B, splitting the file into small 5–10 MiB chunks bounds failure loss to a single chunk:
                <ul>
                  <li>
                    <strong>S3 Presigned Multipart:</strong> Your API returns short-lived presigned <code>PUT</code>{' '}
                    URLs in a tiny <strong>JSON</strong> response, offloading 100% of media bytes to S3 edge{' '}
                    <strong>POPs</strong> (0 B API RAM in the chart!). The browser captures each part&apos;s{' '}
                    <code>ETag</code> header and finishes with <code>CompleteMultipartUpload</code>—remember to configure
                    S3 <strong>CORS</strong> <code>ExposeHeaders: [&quot;ETag&quot;]</code> or JavaScript cannot read
                    ETags!
                  </li>
                  <li>
                    <strong>tus v1.0.0:</strong> An open HTTP protocol (<code>POST</code> to create, <code>PATCH</code>{' '}
                    to append at <code>Upload-Offset</code>, <code>HEAD</code> to recover the server&apos;s committed
                    byte offset) ideal for multi-cloud ingress or Cloudflare Stream.
                  </li>
                </ul>
              </p>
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
            'Enforcing Compare-and-Swap (CAS) Upload-Offset invariants, 256-bit cryptographic Secure Hash Algorithm (SHA-256) checksums, S3 part bounds, and full-jitter retry math',
          tag: 'Staff App · Upload Engineering',
          fragments: 1,
          takeaway:
            'Verify each chunk via CAS Upload-Offset + SHA-256 Upload-Checksum, size chunks between S3 5 MiB floor and 10,000-part ceiling, and retry with Full-Jitter Exponential Backoff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Resumable tus PATCH Handler with Compare-and-Swap (CAS) Offset & SHA-256 Verification"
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
                    title: 'Strict Compare-and-Swap (CAS) Upload-Offset Check',
                    lines: [14, 15, 16, 17],
                    tag: 'Safety',
                    explanation:
                      'CAS atomically checks upload_offset == meta.offset and rejects out-of-order or duplicate retries with HTTP 409 Conflict.',
                  },
                  {
                    title: 'Per-Chunk SHA-256 Cryptographic Integrity Check',
                    lines: [23, 24, 25, 26, 27],
                    tag: 'Integrity',
                    explanation:
                      'Computes 256-bit SHA-256 digest encoded as Base64 (ASCII text encoding) and compares against Upload-Checksum—returning HTTP 460 on corruption.',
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
                      note: 'For up to 100 GiB files (102,400 MiB / 10,000 = 10.24 MiB -> 11 MiB; or 50 GiB -> 5.12 MiB), C = 16 MiB handles up to 160 GiB under 10,000 parts while capping lost progress per drop at C.',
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
                <strong>Walking through <code>tus_handler.py</code> line by line:</strong> Lines 11–12 enforce{' '}
                <code>application/offset+octet-stream</code> so proxies treat chunks as opaque binary bytes. Lines 14–17
                enforce a strict <strong>Compare-and-Swap (CAS)</strong> invariant: if two browser tabs or retries race,
                only the chunk whose <code>Upload-Offset</code> equals the server&apos;s durable <code>meta.offset</code>{' '}
                succeeds; stale offsets get <code>409 Conflict</code>. Lines 23–27 hash the slice with{' '}
                <strong>SHA-256</strong> (a 256-bit cryptographic digest), <code>Base64</code>-encode it, and reject
                network corruption with HTTP <code>460 Checksum Mismatch</code> before Lines 29–30 commit atomically.
              </p>
              <p>
                <strong>Walking through the Derivation &amp; browser main-thread protection:</strong> Step 1 balances
                object-store constraints: S3 requires non-final chunks to be at least <code>5 MiB</code> and caps total
                parts at <code>10,000</code>, so for a <code>100 GiB</code> max upload you must choose chunk size{' '}
                <code>C ≥ ceil(102,400 MiB / 10,000) = 11 MiB</code> (e.g. <code>16 MiB</code>). Step 2 prevents
                synchronized retry spikes after an outage by sampling wait times uniformly in <code>[0, cap]</code>{' '}
                rather than having every client retry at exact powers of 2. Finally, compute <code>SHA-256</code> inside a{' '}
                <strong>Dedicated Web Worker</strong> via <code>file.slice().arrayBuffer()</code> +{' '}
                <code>crypto.subtle.digest(&apos;SHA-256&apos;, buf)</code>—running pure JS hashing on the Main UI Thread
                destroys <strong>Interaction to Next Paint (INP)</strong> (the Core Web Vital measuring click/key
                responsiveness).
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
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'Always query HEAD for authoritative Upload-Offset after a mid-chunk failure, pair form retries with a persistent UUID Idempotency-Key, and respect S3 5 MiB / 10,000-part invariants.',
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
                  label: 'Shrink remaining chunk sizes to 1 MiB to bypass S3 10,000-part limit and finish faster',
                  detail: 'Smaller 1 MiB parts reduce the total part count and satisfy S3 multipart requirements.',
                },
                {
                  id: 'd',
                  label: 'Generate a brand-new Idempotency-Key for the retry and re-POST multipart/form-data from byte 0',
                  detail: 'Fresh keys prevent HTTP 409 Conflict errors when resuming interrupted uploads.',
                },
              ]}
              correctId="a"
              explanation="Option A is right: 1) After a transient drop, the client never assumes partial bytes were committed—it queries HEAD to read the authoritative durable Upload-Offset (31,000 MiB) and retries chunk #3,100 after jittered backoff. 2) Option B causes 409 Conflict if the server discarded the unverified partial chunk. 3) Option C violates S3 5 MiB minimum non-final part size AND increases part count above 10,000. 4) Option D wastes 31 GiB and breaks idempotency."
            />
          ),
          notes: (
            <>
              <p>
                You now have the full Accessibility, Resilient Forms, and Chunked Uploads stack. Next, in Topic 8.2, we
                examine real-time bidirectional and streaming transports from Polling and Server-Sent Events to
                WebSockets, WebRTC, and WebTransport.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
