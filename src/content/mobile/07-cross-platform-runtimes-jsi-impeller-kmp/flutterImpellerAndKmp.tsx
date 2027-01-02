import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { JsiImpellerKmpBridgeLab } from './labs/JsiImpellerKmpBridgeLab';

function FlutterThreeTreesSvg() {
  return (
    <svg
      viewBox="0 0 780 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Flutter three-tree architecture: immutable Widget configuration tree, mutable Element lifecycle tree, and RenderObject layout and paint tree"
    >
      <defs>
        <marker id="flArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="24" y="26" width="210" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="129" y="54" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">1. Widget Tree</text>
      <text x="129" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text)">Immutable Blueprint</text>
      <text x="129" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Cheap structs rebuilt every</text>
      <text x="129" y="112" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">setState(); holds config</text>
      <text x="129" y="128" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">like color, text, padding</text>

      <rect x="285" y="26" width="210" height="122" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="390" y="54" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">2. Element Tree</text>
      <text x="390" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text)">Mutable Glue &amp; State</text>
      <text x="390" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Matches type + Key to reuse</text>
      <text x="390" y="112" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">subtrees; holds BuildContext</text>
      <text x="390" y="128" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">and State object lifetime</text>

      <rect x="546" y="26" width="210" height="122" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="651" y="54" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--teal)">3. RenderObject Tree</text>
      <text x="651" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text)">Layout, Hit-Test &amp; Paint</text>
      <text x="651" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Single-pass constraints down,</text>
      <text x="651" y="112" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">sizes up → Impeller draws</text>
      <text x="651" y="128" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Metal / Vulkan commands</text>

      <line x1="234" y1="87" x2="281" y2="87" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#flArr)" />
      <text x="257" y="79" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">diff</text>
      <line x1="495" y1="87" x2="542" y2="87" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#flArr)" />
      <text x="518" y="79" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">sync</text>
    </svg>
  );
}

function KmpTargetsSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Kotlin Multiplatform compiling shared Kotlin logic to JVM bytecode for Android and LLVM native Mach-O binary for iOS with native UI on each platform"
    >
      {/* Shared Core */}
      <rect x="240" y="16" width="300" height="58" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="390" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">Shared KMP Core (commonMain)</text>
      <text x="390" y="60" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Domain logic · SQLDelight/Room · Ktor · Sync engine</text>

      {/* Branches */}
      <line x1="310" y1="74" x2="180" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <line x1="470" y1="74" x2="600" y2="112" stroke="var(--accent)" strokeWidth="2" />

      {/* Android Target */}
      <rect x="30" y="112" width="310" height="84" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="185" y="138" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Android: JVM / DEX Bytecode</text>
      <text x="185" y="158" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Zero bridge! Direct Kotlin-to-Kotlin call</text>
      <text x="185" y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Native UI: Jetpack Compose / Views</text>

      {/* iOS Target */}
      <rect x="440" y="112" width="310" height="84" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="595" y="138" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">iOS: Kotlin/Native → LLVM Mach-O</text>
      <text x="595" y="158" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Compiled .xcframework (Obj-C / Swift Export)</text>
      <text x="595" y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Native UI: SwiftUI / UIKit (or Compose MP)</text>
    </svg>
  );
}

export const flutterImpellerAndKmpTopic: Topic = {
  id: 'flutter-impeller-and-kmp',
  number: '7.2',
  title: 'Flutter (Dart AOT / Impeller) & Kotlin Multiplatform',
  summary:
    'How Flutter owns every pixel via Dart AOT and eliminates shader compilation jank with Impeller PSOs, how Kotlin Multiplatform shares logic with zero extra rendering engine, and an interactive frame-budget lab.',
  status: 'ready',
  sections: [
    {
      id: 'flutter-arch-primer',
      number: '7.2.1',
      title: 'Flutter Architecture: Dart AOT & the Three Trees',
      depth: 'concept',
      summary:
        'Vocabulary primer and guided walkthrough of Flutter Widget, Element, and RenderObject reconciliation.',
      terms: ['Dart AOT', 'JIT', 'Isolate', 'Widget Tree', 'Element Tree', 'RenderObject', 'PSO'],
      slides: [
        {
          id: 'flutter-primer',
          title: 'Two Radically Different Cross-Platform Philosophies',
          subtitle: 'React Native renders native widgets; Flutter draws every pixel itself on a GPU canvas',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Flutter Ships Its Own Renderer</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Instead of translating UI trees into <code>UIView</code> on iOS and <code>android.view.View</code> on Android (which behave slightly differently across OS versions), Flutter compiles <strong>Dart straight to ARM64 machine code (AOT)</strong> and paints every button, shadow, and text glyph directly through <strong>Metal</strong> (iOS) or <strong>Vulkan</strong> (Android).
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Flutter &amp; Impeller Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>AOT (Ahead-of-Time):</strong> Release builds compile Dart to native ARM64 instructions — fast startup, no runtime interpreter.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>JIT (Just-in-Time):</strong> Dev builds compile dynamically to power sub-second stateful Hot Reload.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Isolate:</strong> Dart&apos;s worker thread unit with its <em>own</em> heap (no shared-memory race conditions); talks via message passing.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>PSO (Pipeline State Object):</strong> A GPU-compiled shader + blend/depth configuration required before drawing pixels.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              The tradeoff is crystal clear: Flutter gives pixel-identical UI across iOS and Android with ultra-fast custom graphics, at the cost of bundling the Flutter engine (~4–8 MB compressed) and needing care to match native platform quirks (scroll physics, accessibility hints, OS-native text menus).
            </p>
          ),
        },
        {
          id: 'flutter-trees-svg',
          title: 'The Three Trees: Why Calling build() Often Is Cheap',
          subtitle: 'Separating disposable Widget blueprints from heavy RenderObjects',
          tag: 'Architecture',
          visual: <FlutterThreeTreesSvg />,
          notes: (
            <p>
              Unlike naïve multi-pass layout systems that can be <code>O(N²)</code> exponential, Flutter&apos;s <code>RenderObject</code> layout walks the tree in <strong>strict linear O(N) time</strong>: <em>constraints go down, sizes go up, parent sets position</em>. Always give dynamic list items stable <code>Key</code>s so the Element tree reuses state correctly when items reorder!
            </p>
          ),
        },
        {
          id: 'flutter-check',
          title: 'Retrieval Check: Flutter Layout & Isolates',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You parse a 25 MB JSON file on the main Dart Isolate in a Flutter release app and the loading spinner freezes for 400 ms. Why?"
              options={[
                { id: 'a', label: 'AOT compilation disables GPU shaders while JSON parses' },
                { id: 'b', label: 'Each Dart Isolate has a single event loop; heavy synchronous JSON parsing blocks build/layout/paint frames on the UI isolate' },
                { id: 'c', label: 'Android automatically puts Flutter apps into Doze during JSON parsing' },
                { id: 'd', label: 'The Widget tree is limited to 100 KB of immutable structs' },
              ]}
              correctId="b"
              explanation="Dart Isolates are single-threaded event loops with no shared mutable heap. Offload heavy JSON parsing or crypto work to a background worker Isolate using Isolate.run(...) so the UI isolate continues hitting 120 Hz frames."
            />
          ),
          notes: (
            <p>
              In Flutter 3.x+, <code>Isolate.run(() =&gt; decode(raw))</code> makes spawning a one-shot background parse effortless — and transfers ownership of immutable/sendable buffers cheaply in modern Dart!
            </p>
          ),
        },
      ],
    },
    {
      id: 'impeller-shader-jank',
      number: '7.2.2',
      title: 'Eliminating Shader Compilation Jank with Impeller',
      depth: 'mechanism',
      summary:
        'Why legacy Skia stuttered the very first time an animation played, and how Impeller precompiles a small fixed set of Metal/Vulkan PSOs at build time.',
      terms: ['Skia', 'Impeller', 'Shader Compilation Jank', 'PSO Precompilation', 'Metal', 'Vulkan'],
      slides: [
        {
          id: 'impeller-trace',
          title: 'Skia Runtime Compile vs. Impeller Build-Time PSOs',
          subtitle: 'Tracing what happens the very first time a blur + gradient sheet animates',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="First-Frame Render Pipeline (New Blur + Mask Effect)"
              columns={['Stage', 'Legacy Skia (Runtime)', 'Impeller (Precompiled)']}
              steps={[
                { label: 'App Build', summary: 'Compiler outputs binary shaders.', state: { 'Shader Source': 'Generated dynamically at runtime', 'GPU PSOs': 'Not built yet (0)', 'First-frame risk': 'HIGH' }, status: 'normal' },
                { label: 'Raster Request', summary: 'User taps sheet with Gaussian blur + rounded clip.', state: { 'Shader Source': 'Synthesizes GLSL/MSL string on CPU', 'GPU PSOs': 'Cache MISS! Compile stalls GPU thread', 'First-frame risk': '40–180 ms jank' }, status: 'fault' },
                { label: 'Impeller Path', summary: 'Fixed, small shader library compiled offline during flutter build.', state: { 'Shader Source': 'Pre-baked SPIR-V / MetalLib', 'GPU PSOs': 'HIT! Loaded in < 0.2 ms', 'First-frame risk': '0 ms jank!' }, status: 'ok' },
              ]}
            />
          ),
          notes: (
            <p>
              With legacy Skia, animations played smoothly the <em>second</em> time — after the GPU driver cached the compiled shader — making bugs infuriatingly hard to reproduce. Impeller ships a <strong>compact, known set of shaders</strong> tailored directly for Flutter&apos;s drawing model and compiles them <em>ahead of time</em> into Metal (iOS) and Vulkan (Android), eliminating shader compilation stutter altogether.
            </p>
          ),
        },
        {
          id: 'impeller-chart',
          title: 'Worst-Case First-Frame Time: Skia vs. Impeller',
          subtitle: 'Measured impact on complex transitions before GPU shader caches warm up',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Indicative Worst-Case First Transition Frame (ms)"
              defaultScale="linear"
              items={[
                { label: '120 Hz Frame Budget', sublabel: 'ProMotion / LTPO deadline', value: 8.3, displayValue: '8.3 ms', tone: 'ok' },
                { label: 'Impeller (Metal / Vulkan)', sublabel: 'Prebuilt PSO hit', value: 4.8, displayValue: '4.8 ms', tone: 'ok' },
                { label: 'Skia (warm cache)', sublabel: 'Second+ playback', value: 6.1, displayValue: '6.1 ms', tone: 'teal' },
                { label: 'Skia (cold cache, blur+clip)', sublabel: 'Runtime driver compile stall', value: 94, displayValue: '94 ms (11 dropped frames!)', tone: 'danger' },
              ]}
              footnote="Impeller is enabled by default on iOS and modern Vulkan-capable Android devices (falling back to OpenGL ES where older Vulkan drivers are buggy)."
            />
          ),
          notes: (
            <p>
              Note one real-world Android caveat: older budget Android GPUs occasionally ship buggy Vulkan drivers. Flutter maintains an explicit fallback list so affected handsets keep stability while modern devices enjoy Impeller&apos;s Vulkan speed.
            </p>
          ),
        },
      ],
    },
    {
      id: 'kmp-internals',
      number: '7.2.3',
      title: 'Kotlin Multiplatform (KMP): Shared Logic & Native UI',
      depth: 'internals',
      summary:
        'Compiling shared Kotlin domain logic to JVM bytecode on Android and LLVM Mach-O on iOS, GC/ARC bridging, and binary size bounds.',
      terms: ['KMP', 'Kotlin/Native', 'LLVM', 'XCFramework', 'ARC/GC Bridge', 'Compose Multiplatform'],
      slides: [
        {
          id: 'kmp-diagram',
          title: 'How KMP Targets Two Completely Different Runtimes',
          subtitle: 'Native performance and zero extra UI engine overhead',
          tag: 'Architecture',
          visual: <KmpTargetsSvg />,
          notes: (
            <p>
              On <strong>Android</strong>, KMP adds effectively <em>zero</em> interop cost — shared Kotlin compiles directly into normal JVM/DEX bytecode alongside your Compose UI. On <strong>iOS</strong>, <strong>Kotlin/Native</strong> compiles the exact same Kotlin code via LLVM into a native ARM64 Mach-O binary packaged as an <code>.xcframework</code> with its own lightweight tracing GC.
            </p>
          ),
        },
        {
          id: 'kmp-size-derivation',
          title: 'Binary Size & Memory Overhead Across Stacks',
          subtitle: 'Estimating baseline download/RAM tax before adding app features or assets',
          tag: 'Bounds',
          visual: (
            <Derivation
              title="Indicative Incremental Runtime Overhead (arm64 release, compressed)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Pure Native (SwiftUI / Jetpack Compose)',
                  tex: '\\Delta S_{\\text{native}} = 0\\text{ MB engine (OS built-in)}',
                  note: 'Smallest binary and lowest baseline RAM because UIKit/SwiftUI and ART ship in the OS.',
                },
                {
                  label: 'KMP Shared Logic + Native UI (iOS .xcframework)',
                  tex: '\\Delta S_{\\text{KMP}} \\approx 1.5\\text{–}4\\text{ MB (Kotlin/Native GC + stdlib)}',
                  note: 'Tiny footprint on Android (< 0.5 MB DEX); small static runtime on iOS. Zero extra graphics engine.',
                },
                {
                  label: 'Flutter / React Native (Hermes + Engine)',
                  tex: '\\Delta S_{\\text{RN/FL}} \\approx 4\\text{–}10\\text{ MB (compressed) / } 20\\text{–}45\\text{ MB RAM}',
                  note: 'Bundles its own VM/runtime (Hermes or Dart AOT) plus rendering/layout engine (Yoga/Fabric or Impeller).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              KMP also excels for <strong>incremental adoption</strong>: big teams with mature SwiftUI and Compose apps can share networking, SQLite sync, validation, and pricing math without rewriting a single screen! And if you later want shared UI, <strong>Compose Multiplatform</strong> (built on Skiko) is optional rather than all-or-nothing.
            </p>
          ),
        },
        {
          id: 'kmp-check',
          title: 'Retrieval Check: KMP iOS Interop',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which subtle trade-off arises when Kotlin/Native exports shared code to Swift via Objective-C headers (prior to direct Swift Export)?"
              options={[
                { id: 'a', label: 'Kotlin suspend functions cannot run on iPhones without a Java Virtual Machine' },
                { id: 'b', label: 'iOS forbids linking static Mach-O frameworks compiled with LLVM' },
                { id: 'c', label: 'Value types, sealed class exhaustiveness, and generics lose precision across Obj-C bridging, and GC/ARC cycles need careful cleanup' },
                { id: 'd', label: 'Shared KMP code forces React Native legacy JSON serialization on Android' },
              ]}
              correctId="c"
              explanation="Objective-C lacks Kotlin generics on interfaces, sealed exhaustive switches, and default arguments. Libraries like SKIE smooth this today, and JetBrains' direct Swift Export (2025–2026) aims to remove the Obj-C intermediary cleanly."
            />
          ),
          notes: (
            <p>
              Remember also that Kotlin/Native&apos;s new memory manager (default since Kotlin 1.7.20) eliminated the old strict object-freezing model — allowing smooth multi-threaded coroutines across Swift and Kotlin!
            </p>
          ),
        },
      ],
    },
    {
      id: 'runtime-lab-selection',
      number: '7.2.4',
      title: 'Interactive Frame-Budget Lab & Staff Selection Matrix',
      depth: 'sota',
      summary:
        'Test 60 vs. 120 Hz budgets across RN Legacy, RN New Arch, Flutter Impeller/Skia, and KMP, plus a pragmatic Staff decision guide.',
      terms: ['Architecture Selection', '120 Hz Budget', 'Skia vs Impeller', 'Team Topology'],
      slides: [
        {
          id: 'bridge-lab-slide',
          title: 'Lab: Compare Frame Budgets Across Four Architectures',
          subtitle: 'Dial IPC calls, payload KB, cold shader compilation, and 60/120 Hz deadlines',
          tag: 'Interactive Lab',
          visual: <JsiImpellerKmpBridgeLab />,
          notes: (
            <p>
              <strong>Experiments to try:</strong> (1) Raise IPC calls from 60 to 180 — watch <em>RN Legacy</em> collapse under JSON overhead while <em>JSI</em> and <em>KMP</em> barely budge. (2) Switch <em>Flutter Backend</em> to <strong>Legacy Skia</strong> with <strong>First Frame: Cold</strong> and watch shader compile jank dwarf every other bar. (3) Toggle <strong>120 Hz → 60 Hz</strong> to see how much tighter ProMotion deadlines are!
            </p>
          ),
        },
        {
          id: 'staff-arch-matrix',
          title: 'Staff Architecture Selection Matrix',
          subtitle: 'Pick by bottleneck, team skills, and platform integration — never hype',
          tag: 'Decision Matrix',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Pick...</th>
                    <th>When Your Constraint Is...</th>
                    <th>Avoid If...</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Pure Native (Swift / Kotlin)</strong></td>
                    <td>OS-bleeding-edge APIs (Live Activities, Wear, ARKit, ultra-tight size/battery)</td>
                    <td>Small team shipping identical CRUD flows on both OSes weekly</td>
                  </tr>
                  <tr>
                    <td><strong>KMP + Native UI</strong></td>
                    <td>Complex shared sync/domain/crypto core + best-in-class native SwiftUI/Compose UX</td>
                    <td>Zero mobile native engineers; team wants single UI layer only</td>
                  </tr>
                  <tr>
                    <td><strong>Flutter (Impeller)</strong></td>
                    <td>Highly branded, animation-heavy pixel-identical UI across iOS/Android/Web/Desktop</td>
                    <td>Heavy embedding inside existing giant native apps with tight binary caps</td>
                  </tr>
                  <tr>
                    <td><strong>RN New Arch (JSI + Fabric)</strong></td>
                    <td>Strong TypeScript/React org wanting native widgets + fast iteration + OTA JS fixes</td>
                    <td>CPU/shader-bound games or teams unwilling to maintain C++/native modules</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              A mature Staff answer always starts with <strong>team topology and workload profile</strong>. Sharing code has a real tax (upgrades, debugging two layers, bridging native SDKs); make sure the feature velocity savings clearly exceed that maintenance tax!
            </p>
          ),
        },
        {
          id: 'runtime-final-check',
          title: 'Retrieval Check: Impeller vs. Skia',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which specific performance problem was Flutter's Impeller rendering engine primarily engineered to eliminate?"
              options={[
                { id: 'a', label: 'First-frame shader compilation jank caused by runtime shader synthesis on the GPU thread' },
                { id: 'b', label: 'Cellular RRC tail energy during silent push notifications' },
                { id: 'c', label: 'SQLite WAL checkpoint starvation under concurrent readers' },
                { id: 'd', label: 'Xcode dSYM upload timeouts in CI pipelines' },
              ]}
              correctId="a"
              explanation="Impeller precompiles a small fixed library of Metal/Vulkan Pipeline State Objects (PSOs) during app build time instead of compiling shaders lazily on the first animation frame."
            />
          ),
          notes: (
            <p>
              Also note Impeller doesn&apos;t need to replace every widget or Dart API — your existing Flutter UI code automatically benefits from precompiled shaders underneath!
            </p>
          ),
        },
      ],
    },
  ],
};
