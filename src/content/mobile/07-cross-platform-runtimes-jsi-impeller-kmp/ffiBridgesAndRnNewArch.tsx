import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function BridgeBoundarySvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy asynchronous JSON bridge versus React Native New Architecture JSI zero-copy C++ HostObjects"
    >
      <defs>
        <marker id="brArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="brArrBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Legacy Bridge */}
      <rect x="20" y="18" width="740" height="88" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="40" fontSize="11.5" fontWeight="700" fill="var(--danger)">Legacy Async Bridge (Slow, Serialized, Batched)</text>
      <rect x="38" y="52" width="140" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="108" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">JS VM Thread</text>
      <rect x="242" y="52" width="290" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="387" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">JSON.stringify → Queue → JSON.parse</text>
      <text x="387" y="85" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Async hop · copies strings · drops sync gestures</text>
      <rect x="596" y="52" width="146" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="669" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">Native UI / Shadow</text>
      <line x1="178" y1="72" x2="238" y2="72" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#brArrBad)" />
      <line x1="532" y1="72" x2="592" y2="72" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#brArrBad)" />

      {/* JSI New Arch */}
      <rect x="20" y="124" width="740" height="88" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="146" fontSize="11.5" fontWeight="700" fill="var(--ok)">New Architecture: JSI + Fabric + TurboModules (Zero-Copy C++)</text>
      <rect x="38" y="158" width="160" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="118" y="177" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">Hermes JS Runtime</text>
      <text x="118" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Holds direct C++ ptr</text>
      <rect x="262" y="158" width="250" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="387" y="177" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">JSI HostObject (C++ ABI)</text>
      <text x="387" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Sync call · shared ArrayBuffer</text>
      <rect x="576" y="158" width="166" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="659" y="177" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">Fabric / TurboModule</text>
      <text x="659" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Yoga C++ shadow tree</text>
      <line x1="198" y1="178" x2="258" y2="178" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#brArr)" />
      <line x1="512" y1="178" x2="572" y2="178" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#brArr)" />
    </svg>
  );
}

export const ffiBridgesAndRnNewArchTopic: Topic = {
  id: 'ffi-bridges-and-rn-new-arch',
  number: '7.1',
  title: 'FFI Overhead, JNI & React Native New Architecture',
  summary:
    'Why crossing managed-runtime boundaries dominates cross-platform frame budgets, JNI vs. Swift/C ABI overhead, and how JSI, Fabric, and TurboModules eliminate the legacy JSON bridge.',
  status: 'ready',
  sections: [
    {
      id: 'bridge-tax-primer',
      number: '7.1.1',
      title: 'Why Cross-Platform Runtimes Exist & the Bridge Tax',
      depth: 'concept',
      summary:
        'Plain-English vocabulary primer, frame-budget arithmetic, and log-scale latency comparison across C, Swift/C, JSI, JNI, and legacy JSON bridges.',
      terms: ['FFI', 'ABI', 'JNI', 'Marshaling', 'Frame Budget', 'Zero-Copy'],
      slides: [
        {
          id: 'ffi-primer',
          title: 'The Cost of Crossing Two Worlds Inside 8.33 Milliseconds',
          subtitle: 'Every cross-platform framework must talk to iOS/Android system APIs across a boundary',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The 120 Hz Deadline Is Brutal</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Modern ProMotion/LTPO phones refresh at <strong>120 Hz</strong>, giving your app just <strong>8.33 ms</strong> per frame to run logic, lay out views, record draw commands, and hand pixels to the GPU. If your JavaScript/Dart code makes hundreds of chatty calls across a slow serialization bridge, the frame misses its deadline and the user sees visible <em>jank</em> (dropped frames).
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Runtime Boundary Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>FFI (Foreign Function Interface):</strong> Mechanism allowing one language (e.g. Dart, Kotlin, JS) to call functions compiled in another (C/C++/Swift).</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>ABI (Application Binary Interface):</strong> Exact calling convention — which CPU registers hold args, struct padding, and memory ownership rules.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>JNI (Java Native Interface):</strong> Android&apos;s bridge between ART (Kotlin/Java VM) and native C/C++ libraries.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Marshaling / Serialization:</strong> Converting objects (strings, maps) from one runtime&apos;s heap layout into bytes or handles readable by the other.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Cross-platform frameworks exist because shipping two separate codebases (Swift + Kotlin) doubles feature cost for many product teams. The engineering challenge is keeping <strong>high-frequency paths</strong> (scroll, gestures, audio, camera frames, SQLite bulk reads) fast enough to rival native code.
            </p>
          ),
        },
        {
          id: 'bridge-worked-example',
          title: 'Worked Example: 500 Gesture Calls Blow an 8.33 ms Frame',
          subtitle: 'Hand-multiplying per-call overhead across legacy JSON vs. direct JSI/C FFI',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">500 Small Calls / Frame (e.g. Sensor + Layout Queries)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Boundary Mechanism</th>
                    <th>Cost / Call</th>
                    <th>500 Calls Total</th>
                    <th>% of 8.33 ms Frame</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Direct C / Swift-C FFI</td>
                    <td className="mono">~0.015 μs</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>0.0075 ms</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>0.09%</td>
                  </tr>
                  <tr>
                    <td>JNI (cached jmethodID, primitive args)</td>
                    <td className="mono">~0.12 μs</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>0.06 ms</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>0.7%</td>
                  </tr>
                  <tr>
                    <td>RN JSI (C++ HostObject call)</td>
                    <td className="mono">~0.6 μs</td>
                    <td className="mono" style={{ color: 'var(--teal)' }}>0.30 ms</td>
                    <td className="mono" style={{ color: 'var(--teal)' }}>3.6%</td>
                  </tr>
                  <tr className="state-trace-row fault">
                    <td>RN Legacy Bridge (JSON serialize + hop)</td>
                    <td className="mono">~42 μs</td>
                    <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>21.0 ms</td>
                    <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>252% (3 dropped frames!)</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong>Takeaway:</strong> For 1 button tap per second, even a 42 μs bridge is invisible. Inside a 120 Hz scroll gesture or audio loop, it costs <strong>70× more</strong> than JSI and <strong>2,800× more</strong> than a C ABI call!
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that the exact number depends heavily on <strong>payload type</strong>: passing two <code>double</code> primitives is tiny, whereas passing a 10 KB UTF-16 string or deeply nested dictionary triggers heap allocations and UTF-8 ↔ UTF-16 transcoding on both sides.
            </p>
          ),
        },
        {
          id: 'bridge-latency-chart',
          title: 'Per-Call Crossing Overhead (Log Scale)',
          subtitle: 'Notice the four-order-of-magnitude span from C ABI to JSON-over-queue',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Indicative Single-Call Overhead (nanoseconds, small primitive args)"
              defaultScale="log"
              items={[
                { label: 'Direct C / Swift C-interop', sublabel: 'Stack/register ABI, no GC transition', value: 15, displayValue: '15 ns', tone: 'ok' },
                { label: 'Dart AOT dart:ffi (primitive)', sublabel: 'Direct native call wrapper', value: 40, displayValue: '40 ns', tone: 'ok' },
                { label: 'Android JNI (cached ID)', sublabel: 'ART thread-state transition', value: 120, displayValue: '120 ns', tone: 'teal' },
                { label: 'RN JSI HostObject', sublabel: 'Hermes C++ dispatch', value: 600, displayValue: '600 ns', tone: 'accent' },
                { label: 'Flutter MethodChannel', sublabel: 'Async StandardMessageCodec', value: 12000, displayValue: '12 μs', tone: 'warn' },
                { label: 'RN Legacy JSON Bridge', sublabel: 'Stringify + queue + parse', value: 42000, displayValue: '42 μs', tone: 'danger' },
              ]}
              footnote="Values are order-of-magnitude benchmarks on modern ARM64 phones; large strings/arrays shift the cost into memory bandwidth (copying)."
            />
          ),
          notes: (
            <p>
              Two rules fall straight out of this chart: (1) <strong>Coarsen chatty calls</strong> across slow bridges (batch 500 items into 1 call), and (2) <strong>pass shared memory buffers</strong> (<code>ArrayBuffer</code> / <code>DirectByteBuffer</code> / <code>Data</code>) instead of base64 strings!
            </p>
          ),
        },
        {
          id: 'ffi-check-1',
          title: 'Retrieval Check: Choosing the Right Optimization',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A React Native app processes 60 fps camera frames by base64-encoding each 4 MB frame in Java and sending it over the legacy JSON bridge to JS. What is the dominant bottleneck?"
              options={[
                { id: 'a', label: 'C-DRX cellular paging sleep timers' },
                { id: 'b', label: 'DNS lookup latency on localhost sockets' },
                { id: 'c', label: 'SQLite WAL checkpoint starvation' },
                { id: 'd', label: 'Base64 inflation (+33%) plus repeated heap allocations, string transcoding, and JSON parsing across the async bridge' },
              ]}
              correctId="d"
              explanation="Base64 expands 4 MB to ~5.3 MB of text, then JSON serialization and cross-thread copying choke GC and blow past the 16.6 ms budget. Using a JSI Frame Processor backed by a zero-copy GPU/C++ handle avoids copying the pixels at all."
            />
          ),
          notes: (
            <p>
              Never convert binary media (images, audio PCM, ML tensors) to base64 strings across a bridge. Keep them in native memory and pass an opaque pointer/ID or a zero-copy <code>ArrayBuffer</code> view!
            </p>
          ),
        },
      ],
    },
    {
      id: 'jni-vs-swift-c-ffi',
      number: '7.1.2',
      title: 'JNI vs. Swift/C FFI Internals & Memory Safety',
      depth: 'mechanism',
      summary:
        'Why JNI local reference tables and string conversions trip up native Android code, compared with Swift direct C-ABI interop.',
      terms: ['JNIEnv', 'LocalRef Table', 'GlobalRef', 'UTF-16 / MUTF-8', 'DirectByteBuffer', 'C ABI'],
      slides: [
        {
          id: 'jni-c-walkthrough',
          title: 'Safe JNI vs. Zero-Copy Direct Buffer Access',
          subtitle: 'Every JNI call pays reference-table bookkeeping and GC safepoint transitions',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Safe JNI Zero-Copy Buffer Processing (C)"
              filename="native_filter.c"
              language="c"
              code={`#include <jni.h>
#include <stdint.h>

// Zero-copy processing of a java.nio.ByteBuffer.allocateDirect()
JNIEXPORT jint JNICALL
Java_com_example_Audio_gain(JNIEnv *env, jobject thiz, jobject directBuf, jfloat g) {
    (void)thiz;
    // Direct pointer — NO memcpy across the JVM/C heap boundary!
    float *samples = (float *)(*env)->GetDirectBufferAddress(env, directBuf);
    jlong bytes    = (*env)->GetDirectBufferCapacity(env, directBuf);
    if (!samples || bytes <= 0) return -1;

    jlong count = bytes / (jlong)sizeof(float);
    for (jlong i = 0; i < count; i++) {
        samples[i] *= g;
    }
    return (jint)count;
}

// Pitfall contrast: calling GetStringUTFChars inside a loop without Release leaks memory!`}
              steps={[
                { title: 'JNIEnv Thread-Local Pointer', lines: [5, 6], explanation: 'JNIEnv* is strictly per-thread! Never cache it globally; call AttachCurrentThread on native worker threads.', tag: 'SAFETY' },
                { title: 'Zero-Copy Address', lines: [8, 10], explanation: 'GetDirectBufferAddress reads off-heap native memory directly — bypassing GC relocation and eliminating memcpy entirely.', tag: 'ZERO-COPY' },
                { title: 'Bounds Guard', lines: [11], explanation: 'Always validate non-null and positive capacity; passing a non-direct heap ByteBuffer returns NULL.', tag: 'HARDENING' },
                { title: 'Tight Native Loop', lines: [13, 16], explanation: 'Once across JNI, C executes SIMD-vectorizable math over raw float* with zero GC safepoint overhead.', tag: 'PERF' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Two classic JNI bugs:</strong> (1) Calling <code>FindClass</code> / <code>GetMethodID</code> inside hot loops instead of caching them once in <code>JNI_OnLoad</code>, and (2) overflowing Android&apos;s default <strong>512-entry local reference table</strong> inside native loops because you forgot <code>DeleteLocalRef</code>! By contrast, <strong>Swift calling C</strong> has zero VM safepoint, zero local-ref table, and compiles down to a single ARM64 <code>BL</code> instruction.
            </p>
          ),
        },
        {
          id: 'jni-vs-swift-table',
          title: 'JNI vs. Swift/C FFI Trade-Off Summary',
          tag: 'Comparison',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Android JNI (ART ↔ C/C++)</th>
                    <th>iOS Swift ↔ C / Obj-C</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>GC / Memory Model</td>
                    <td>Tracing GC (moving objects requires handles)</td>
                    <td>ARC (deterministic retain/release; no stop-the-world)</td>
                  </tr>
                  <tr>
                    <td>String Encoding</td>
                    <td>Modified UTF-8 (JNI) vs. UTF-16 (Java String) — copy</td>
                    <td>UTF-8 native in Swift 5+ — often zero-copy bridge</td>
                  </tr>
                  <tr>
                    <td>Critical Pitfall</td>
                    <td>LocalRef overflow (512 cap), missing Release calls</td>
                    <td>Retain cycles / dangling raw pointers across closures</td>
                  </tr>
                  <tr>
                    <td>Fast Path</td>
                    <td><code>DirectByteBuffer</code> + CriticalNatives (batch)</td>
                    <td><code>withUnsafeBufferPointer</code> + direct C ABI</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice how Swift&apos;s choice of <strong>UTF-8 native strings</strong> and <strong>ARC (no moving GC)</strong> makes C interop remarkably cheap compared to JNI — and Swift 5.9+ even adds direct bidirectional <strong>C++ interop</strong> without writing Objective-C++ shim wrappers!
            </p>
          ),
        },
      ],
    },
    {
      id: 'rn-new-arch-internals',
      number: '7.1.3',
      title: 'React Native New Architecture: JSI, Fabric & TurboModules',
      depth: 'internals',
      summary:
        'How Hermes bytecode, C++ HostObjects, Fabric synchronous layout commits, and Codegen-typed TurboModules modernize React Native.',
      terms: ['JSI', 'Fabric', 'TurboModules', 'Codegen', 'Hermes', 'Yoga'],
      slides: [
        {
          id: 'rn-bridge-svg',
          title: 'Legacy Bridge vs. New Architecture (JSI + Fabric)',
          subtitle: 'Replacing the asynchronous JSON queue with direct shared C++ references',
          tag: 'Architecture',
          visual: <BridgeBoundarySvg />,
          notes: (
            <p>
              <strong>JSI (JavaScript Interface)</strong> is a tiny C++ API that abstracts the JS engine (Hermes, JSC, V8). Because JS objects can now hold a direct pointer to a C++ <code>HostObject</code>, JS can invoke native functions <em>synchronously</em>, share binary <code>ArrayBuffer</code> memory without copying, and even swap JS engines cleanly.
            </p>
          ),
        },
        {
          id: 'rn-fabric-sequence',
          title: 'Synchronous Gesture Layout Commit in Fabric',
          subtitle: 'Why sticky headers and swipe sheets no longer lag 1–2 frames behind your finger',
          tag: 'Sequence',
          visual: (
            <SequenceDiagram
              title="Fabric Concurrent Rendering Commit"
              actors={[
                { id: 'ui', label: 'Native UI', sublabel: 'Main thread' },
                { id: 'js', label: 'Hermes JS', sublabel: 'JSI + React 19' },
                { id: 'cpp', label: 'Fabric C++', sublabel: 'Shadow Tree + Yoga' },
              ]}
              steps={[
                { from: 'ui', to: 'js', label: 'Discrete pan/scroll event (sync priority)', detail: 'JSI dispatches gesture immediately without waiting for async JSON batch tick.', cost: '0.1 ms' },
                { from: 'js', to: 'cpp', label: 'Create immutable ShadowNode diff via JSI', detail: 'Zero-copy structs passed straight to C++ Fabric renderer.', cost: '0.4 ms' },
                { from: 'cpp', to: 'cpp', label: 'Yoga C++ Flexbox layout pass', detail: 'Computes exact (x, y, w, h) coordinates off or on main thread safely (immutable trees!).', cost: '0.9 ms' },
                { from: 'cpp', to: 'ui', label: 'Atomic view mutation commit (UIView / View)', detail: 'Only changed native views are updated — eliminating blank white flashes during fast list scrolls!', cost: '1.1 ms', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              Because Fabric&apos;s C++ Shadow Tree is <strong>immutable</strong>, React can safely compute low-priority background renders off the main thread while letting a high-priority tap or scroll gesture interrupt and commit synchronously in the same frame!
            </p>
          ),
        },
        {
          id: 'rn-check',
          title: 'Retrieval Check: TurboModules & Hermes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which combination of React Native New Architecture mechanisms directly fixes slow cold-start caused by eagerly initializing 40 unused native modules?"
              options={[
                { id: 'a', label: 'Increasing the JSON bridge batch queue size to 16 MB' },
                { id: 'b', label: 'Lazy-loaded TurboModules generated with TypeScript/Flow Codegen specs' },
                { id: 'c', label: 'Disabling Hermes bytecode precompilation at build time' },
                { id: 'd', label: 'Replacing Yoga Flexbox with runtime CSS regex parsing' },
              ]}
              correctId="b"
              explanation="Legacy NativeModules eagerly instantiated every registered module during startup. TurboModules load lazily on first JS access via JSI, and Codegen generates compile-time C++/ObjC/Kotlin glue to skip runtime reflection."
            />
          ),
          notes: (
            <p>
              <strong>Hermes</strong> complements this by compiling JS to compact bytecode (<code>.hbc</code>) at build time and memory-mapping it straight from flash — avoiding runtime parsing and cutting Time to Interactive (TTI) dramatically!
            </p>
          ),
        },
      ],
    },
    {
      id: 'rn-sota-bridgeless',
      number: '7.1.4',
      title: 'Bridgeless Mode, Nitro Modules & Destructor Pitfalls',
      depth: 'sota',
      summary:
        'React Native 0.76+ Bridgeless default, Nitro Modules typed C++ bindings, and GC/C++ lifetime invariants.',
      terms: ['Bridgeless Mode', 'Nitro Modules', 'Shared Ownership', 'JSI CallInvoker'],
      slides: [
        {
          id: 'rn-sota-cards',
          title: 'Production Realities of JSI in 2024–2026',
          tag: 'SOTA 2026',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="research" title="Bridgeless Default & Nitro Modules">
                React Native 0.76+ enables the New Architecture (<strong>Bridgeless mode</strong> — legacy bridge code removed) by default. Libraries like <strong>Nitro Modules</strong> push JSI even further with statically typed Swift/Kotlin ↔ C++ bindings achieving microsecond-level calls for MMKV storage, VisionCamera, and Skia canvases.
              </Callout>
              <Callout kind="pitfall" title="Thread-Safety & GC Lifetime Crashes">
                JSI removes the queue safety net! Calling a JS callback from a background C++ thread directly crashes Hermes. Always marshal JS invocations back via <code>CallInvoker::invokeAsync</code>, and never store raw non-owning pointers to JS objects beyond the current synchronous frame — hold a <code>std::shared_ptr&lt;jsi::Value&gt;</code> or explicit lock.
              </Callout>
              <div className="panel-box">
                <div className="panel-box-title">Quick Math: Memory-Copy Cost on 60 fps Video</div>
                <div style={{ fontSize: '0.82rem' }}>
                  <MathFormula tex="\text{BW} = 60\text{ fps} \times 4\text{ MB/frame} \times 2\text{ (copy + transcode)} = 480\text{ MB/s}" /> — copying pixels across runtimes saturates memory buses and overheats the SoC! Keep pixel buffers on GPU textures or shared C++ heaps.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              With great power comes C++ responsibility: JSI bugs manifest as hard native <code>SIGSEGV</code> crashes rather than friendly JS stack traces — which makes Chapter 8&apos;s <code>dSYM</code> and native symbolication pipeline indispensable!
            </p>
          ),
        },
      ],
    },
  ],
};
