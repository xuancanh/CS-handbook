import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, StateTrace } from '@/primitives';
import { Ros2DdsQosRtLoopLab } from './labs/Ros2DdsQosRtLoopLab';

export const ros2DdsRealtimeControlTopic: Topic = {
  id: 'ros2-dds-realtime-control',
  number: '4.2',
  title: 'ROS 2 DDS QoS, 1 kHz ros2_control Loops & Zero-Copy SHM',
  summary:
    'Debug silent DDS QoS mismatches, lock down deterministic 1 kHz PREEMPT_RT control loops with mlockall/SCHED_FIFO, and eliminate multi-megabyte serialization overhead using iceoryx/Zenoh SHM.',
  status: 'ready',
  sections: [
    {
      id: 'dds-qos-and-rt-loops',
      number: '4.2.1',
      title: 'DDS QoS Policies, Determinism & Zero-Copy IPC',
      depth: 'internals',
      summary: 'Pub/sub compatibility rules, hard real-time Linux hardening checklist, and zero-copy loaned messages.',
      terms: ['ROS 2 DDS', 'QoS Compatibility', 'PREEMPT_RT', 'ros2_control', 'iceoryx SHM', 'Zenoh'],
      slides: [
        {
          id: 'robo-4-2-1-qos',
          title: 'ROS 2 DDS QoS: Why Rx Offered ≥ Tx Requested Rule Matters',
          subtitle: 'The #1 cause of silent empty topics in production fleets',
          tag: 'Internals',
          fragments: 2,
          takeaway: 'A BEST_EFFORT publisher silently refuses to talk to a RELIABLE subscriber—no crash, zero bytes!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sensor Stream Profile</div>
                  <p style={{ fontSize: '0.79rem', margin: 0 }}>
                    High-rate LiDAR/IMU/Camera: <code>BEST_EFFORT</code> + <code>VOLATILE</code> +{' '}
                    <code>KEEP_LAST(1–5)</code>. Never retransmit a stale 200 ms camera frame—drop it and grab the
                    newest!
                  </p>
                </div>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Map / Config / Command Profile</div>
                    <p style={{ fontSize: '0.79rem', margin: 0 }}>
                      <code>/map</code>, <code>/robot_description</code>: <code>RELIABLE</code> +{' '}
                      <code>TRANSIENT_LOCAL</code> so late-joining nodes instantly receive the last published map!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Classic Wi-Fi Head-of-Line Blocking">
                  Running <code>RELIABLE</code> on a 30 Hz camera stream over flaky warehouse Wi-Fi stalls TCP-like DDS
                  retransmission queues until latency hits multiple seconds and crashes RViz/nav stacks!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                ROS 2 replaced ROS 1’s single-point-of-failure <code>roscore</code> with peer-to-peer{' '}
                <strong>DDS (Data Distribution Service)</strong>—and since 2024–2026 also supports{' '}
                <strong>rmw_zenoh</strong> for dramatically cleaner WAN/fleet discovery without multicast storms!
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-2-1-rt-trace',
          title: 'Anatomy of a Deterministic 1 kHz ros2_control Loop',
          subtitle: 'Every syscall, allocation, or page fault that breaks the 1000 µs budget',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="1 kHz Control Thread (1000 µs Period) Hardening Progression"
              columns={['OS / Code Setting', 'Current Value', 'Tail Latency Impact']}
              steps={[
                {
                  label: 'Stock Ubuntu Desktop',
                  summary: 'CFS scheduler + dynamic heap + pageable memory → worst-case spikes hit 2–15 ms!',
                  status: 'fault',
                  state: {
                    Kernel: 'Generic (voluntary preempt)',
                    Scheduler: 'SCHED_OTHER (nice 0)',
                    Memory: 'Pageable (minor faults)',
                    'Worst Jitter': '~3,400 µs (MISSED!)',
                  },
                },
                {
                  label: 'PREEMPT_RT + SCHED_FIFO',
                  summary: 'Kernel threads become preemptible; RT priority 90 preempts Wi-Fi/logging IRQs.',
                  status: 'normal',
                  state: {
                    Kernel: 'PREEMPT_RT patched',
                    Scheduler: 'SCHED_FIFO prio 90',
                    Memory: 'Still pageable!',
                    'Worst Jitter': '~460 µs (occasional fault)',
                  },
                },
                {
                  label: 'Full Hard-RT Production Lock',
                  summary: 'mlockall + pre-allocated Eigen buffers + isolcpus + lock-free ring buffer to ROS graph.',
                  status: 'ok',
                  state: {
                    Kernel: 'PREEMPT_RT + isolcpus=2,3',
                    Scheduler: 'SCHED_FIFO prio 90',
                    Memory: 'mlockall(MCL_CURRENT|FUTURE)',
                    'Worst Jitter': '< 42 µs (DETERMINISTIC)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Inside the 1 kHz <code>ros2_control::ControllerInterface::update()</code> hot path,{' '}
                <strong>never call</strong> <code>malloc/new</code>, <code>std::cout</code>, mutex locks shared with
                non-RT threads, or disk I/O! Communicate telemetry out through a lock-free SPSC ring buffer (
                <code>realtime_tools::RealtimePublisher</code>).
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-2-1-code',
          title: 'Zero-Copy Loaned Messages (iceoryx / Zenoh SHM)',
          subtitle: 'Pass a 64-bit shared-memory handle instead of copying a 4 MB RGB-D image 3 times',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="ROS 2 C++ Loaned Message Pattern (Zero-Copy Intra-Host)"
              filename="zero_copy_pub.cpp"
              language="c"
              code={`// 1. Borrow a pre-allocated slot from iceoryx shared memory pool
auto loaned_msg = image_pub->borrow_loaned_message();
if (loaned_msg.is_valid()) {
  auto & img = loaned_msg.get();
  // 2. Write camera DMA frame directly into SHM (no heap copy!)
  fill_camera_frame(img.data);
  img.header.stamp = clock.now();
  // 3. Publish transfers ownership handle (~8 us, independent of size!)
  image_pub->publish(std::move(loaned_msg));
}`}
              steps={[
                { title: 'Borrow SHM slot', lines: [2, 3], explanation: 'Acquires a fixed-size memory block from a shared-memory pool mapped into both publisher and subscriber address spaces.' },
                { title: 'In-place fill', lines: [5, 6, 7], explanation: 'Eliminates CDR serialization and user→kernel→user socket buffer copies.' },
                { title: 'Transfer handle', lines: [9], explanation: 'Moves only a tiny pointer/offset descriptor across the lock-free queue; publish latency stays flat even for 8 MB images!' },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                With standard DDS UDP loopback, a 4 MB camera frame at 30 Hz triggers CDR serialization, 65+ IP packet
                fragmentations, and multiple <code>memcpy</code> passes—chewing an entire CPU core. Zero-copy SHM
                (<code>iceoryx2</code> or <code>rmw_zenoh</code> SHM) keeps latency under ~10 µs regardless of frame size.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-2-1-metrics',
          title: 'Intra-Host IPC Latency Scaling (4 MB Frame)',
          subtitle: 'Why serialization & socket copies dominate high-bandwidth perception graphs',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Approximate Intra-Host Publish→Subscribe Latency for 4 MB Image (Lower = Better)"
              defaultScale="log"
              items={[
                { label: 'iceoryx / Zenoh Zero-Copy SHM', sublabel: 'Fixed handle transfer (POD msg)', value: 12, displayValue: '~12 µs', tone: 'ok' },
                { label: 'Intra-Process Composable Node', sublabel: 'std::unique_ptr swap in 1 process', value: 4, displayValue: '~4 µs', tone: 'teal' },
                { label: 'DDS UDP Loopback (4 MB)', sublabel: 'CDR serialize + fragment + memcpy', value: 1850, displayValue: '~1,850 µs', tone: 'danger' },
              ]}
              footnote="Use Composable Nodes (same process) whenever possible; use iceoryx2 / Zenoh SHM across process boundaries for crash isolation + zero-copy speed."
            />
          ),
          notes: (
            <div>
              <p>
                Zero-copy requires <strong>fixed-size POD</strong> (Plain Old Data) message types—no dynamic{' '}
                <code>std::vector</code> or <code>std::string</code> pointers pointing outside the shared memory segment.
              </p>
            </div>
          ),
        },
        {
          id: 'robo-4-2-1-lab',
          title: 'Interactive Lab: DDS QoS Matcher & 1 kHz RT Budget',
          subtitle: 'Test silent QoS mismatches, compare UDP vs. SHM, and harden a 1 kHz control loop',
          tag: 'Interactive Lab',
          visual: <Ros2DdsQosRtLoopLab />,
          notes: (
            <div>
              <p>Try these checks:</p>
              <ol>
                <li>
                  Observe the default <strong>BEST_EFFORT → RELIABLE</strong> mismatch—zero bytes flow until you align
                  the QoS policies!
                </li>
                <li>
                  Slide payload size up to <strong>8 MB</strong> and toggle between <strong>DDS UDP Loopback</strong>{' '}
                  and <strong>iceoryx Zero-Copy SHM</strong>.
                </li>
                <li>
                  Enable both <code>PREEMPT_RT</code> and <code>mlockall()</code> to bring worst-case cycle time safely
                  under the 1000 µs deadline line.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'robo-4-2-1-check',
          title: 'Retrieval Check: Hard Real-Time Control Loop Hygiene',
          subtitle: 'Spot the hidden tail-latency killer in a 1 kHz loop',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your PREEMPT_RT Linux robot runs a 1 kHz SCHED_FIFO controller that usually takes 200 µs, but every few minutes spikes to 3.5 ms and trips the hardware watchdog. You inspect the code and see a std::vector push_back() that rarely reallocates. Why does it spike?"
              options={[
                { id: 'a', label: 'DDS UDP multicast randomly pauses C++ loops.' },
                { id: 'b', label: 'The IMU bias random walk triggers a hardware interrupt.' },
                { id: 'c', label: 'Eigen matrices lose orthogonality every 3 minutes.' },
                { id: 'd', label: 'Dynamic heap allocation can take a global allocator lock or trigger a kernel page fault / mmap syscall.' },
              ]}
              correctId="d"
              explanation="Heap reallocation calls malloc()/mmap(), which may contend on allocator mutexes with non-RT threads or touch cold virtual memory pages causing major/minor page faults. Pre-allocate all buffers before entering the RT loop and pin them in RAM with mlockall(MCL_CURRENT | MCL_FUTURE)."
            />
          ),
          notes: (
            <div>
              <p>
                Average latency is almost meaningless in motor control—<strong>maximum tail latency</strong> determines
                whether your robot stays upright or triggers an emergency stop!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
