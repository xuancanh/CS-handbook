import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { NvicDmaRingCoherencyLab } from './labs/NvicDmaRingCoherencyLab';

const SG_DESC_CODE = `#include <stdint.h>

/* 32-byte cache-line aligned scatter-gather DMA descriptor */
typedef struct __attribute__((aligned(32))) dma_desc {
    volatile uint32_t status;   /* bit 31 = OWN (1: DMA owns, 0: CPU owns) */
    uint32_t length;            /* payload byte count for this fragment */
    uint8_t *buf_ptr;           /* 32B-aligned payload buffer in SRAM (NOT CCM/DTCM!) */
    struct dma_desc *next_desc; /* linked-list ring pointer */
} dma_desc_t;

#define DESC_OWN (1U << 31)

void dma_rx_reap(dma_desc_t *ring, uint32_t n_desc) {
    for (uint32_t i = 0; i < n_desc; i++) {
        dma_desc_t *d = &ring[i];
        /* On cached MCUs (Cortex-M7), invalidate descriptor line before reading OWN */
        SCB_InvalidateDCache_by_Addr((uint32_t *)d, sizeof(*d));
        if (d->status & DESC_OWN) {
            continue;           /* still owned by DMA hardware — hands off! */
        }
        /* DMA finished this fragment: invalidate payload cache lines before CPU reads */
        SCB_InvalidateDCache_by_Addr((uint32_t *)d->buf_ptr, d->length);
        process_frame(d->buf_ptr, d->length);

        /* Hand buffer ownership back to DMA using a release barrier */
        __DMB();
        d->status |= DESC_OWN;
        SCB_CleanDCache_by_Addr((uint32_t *)d, sizeof(*d));
    }
}`;

export const dmaCacheCoherencyAndLabTopic: Topic = {
  id: 'dma-cache-coherency-and-lab',
  number: '4.2',
  title: 'DMA Controllers, Ping-Pong Buffers & L1 D-Cache Coherency',
  summary:
    'Bypassing the CPU with multi-layer AHB DMA, double-buffered HT/TC interrupts, scatter-gather descriptor rings, L1 D-Cache tearing bugs, and the interactive NVIC/SPSC/D-Cache Lab.',
  status: 'ready',
  sections: [
    /* ───────────────────────────────────────────────────────────────────
     * 4.2.1 CONCEPT: DMA Controllers — Bypassing the CPU
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'dma-controllers-bypassing-cpu',
      number: '4.2.1',
      title: 'DMA Controllers — Bypassing the CPU',
      depth: 'concept',
      summary:
        'Why per-byte interrupts collapse at 2 Mbps UART or 20 MSPS ADC, DMA terminology, the multi-layer AHB bus matrix, and a worked CPU-load comparison.',
      terms: [
        'DMA',
        'bus master',
        'burst transfer',
        'FIFO',
        'circular mode',
        'ping-pong buffer',
        'HT/TC IRQ',
        'scatter-gather descriptor',
        'cache line',
      ],
      slides: [
        {
          id: 'dma-motivation-vocab',
          title: 'When Per-Sample Interrupts Starve the CPU',
          subtitle: 'At 2 Mbps UART or 20 MSPS ADC, every IRQ prologue steals precious cycles',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'DMA turns 200,000 tiny byte interrupts per second into a handful of bulk buffer-ready notifications while the CPU computes in parallel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn">
                  <strong>The problem:</strong> A <strong>2 Mbps</strong> UART delivers 200,000
                  bytes/s (one every 5 μs). A <strong>20 MSPS</strong> ADC delivers one sample every
                  50 ns — literally faster than a single 12-cycle Cortex-M interrupt entry! The CPU
                  cannot survive moving bytes one interrupt at a time.
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  {[
                    ['DMA (Direct Memory Access)', 'Dedicated hardware copy engine that moves bytes between peripherals and SRAM (or SRAM↔SRAM) without CPU instructions.'],
                    ['Bus Master', 'Any hardware block (CPU, DMA, Ethernet MAC, USB) that can initiate read/write transactions on the AHB/AXI bus matrix.'],
                    ['Burst & FIFO', 'Peripheral FIFO collects e.g. 4–16 words so DMA transfers them in one efficient bus burst instead of stalling per byte.'],
                    ['Circular Mode', 'Hardware automatically wraps the destination pointer back to buf[0] after reaching buf[N-1] with zero CPU intervention.'],
                  ].map(([term, def]) => (
                    <div key={term} className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>
                        {term}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {def}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>

              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  {[
                    ['Ping-Pong / Double-Buffer', 'Splitting a circular buffer in two halves: DMA fills one half while CPU processes the other, trading halves cleanly.'],
                    ['HT / TC IRQ', 'Half-Transfer (50% full) and Transfer-Complete (100% full) interrupts — waking the CPU once per N/2 samples instead of once per sample.'],
                    ['Scatter-Gather Descriptor', 'In-memory linked list of {own, len, buf_ptr, next} structs letting DMA jump across non-contiguous packet buffers (Ethernet/SPI).'],
                    ['Cache Line', 'Smallest unit of L1 D-Cache tracking (typically 32 bytes on Cortex-M7/M55). All clean/invalidate ops act on whole lines!'],
                  ].map(([term, def]) => (
                    <div key={term} className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--purple)' }}>
                        {term}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {def}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of DMA as a tiny, single-purpose co-processor whose only instruction is{' '}
              <em>&ldquo;wait for peripheral DREQ pin, copy 1 word/burst from src to dst, increment
              pointer, repeat N times, fire IRQ.&rdquo;</em> Because it runs in parallel with the
              CPU core, your DSP filters, protocol parsers, and control loops keep humming at full
              speed.
            </p>
          ),
        },
        {
          id: 'ahb-bus-matrix-svg',
          title: 'Multi-Layer AHB Bus Matrix: True Parallelism',
          subtitle: 'CPU runs DSP math from Flash/DTCM while DMA streams UART bytes into SRAM2',
          tag: 'Architecture',
          takeaway:
            'Because a multi-layer AHB matrix connects independent master/slave pairs simultaneously, CPU and DMA only contend if they access the exact same SRAM bank on the same cycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                }}
              >
                <svg
                  viewBox="0 0 760 228"
                  width="100%"
                  style={{ display: 'block', maxHeight: 245 }}
                  role="img"
                  aria-label="Multi-layer AHB bus matrix connecting CPU and DMA to Flash, SRAM1, SRAM2, and Peripherals"
                >
                  {/* Masters (Top) */}
                  <rect x={60} y={14} width={220} height={52} rx={8} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.6} />
                  <text x={170} y={36} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-sans)">
                    Cortex-M CPU (Master 0)
                  </text>
                  <text x={170} y={53} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    I-Code / D-Code / S-Bus
                  </text>

                  <rect x={480} y={14} width={220} height={52} rx={8} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.6} />
                  <text x={590} y={36} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)" fontFamily="var(--font-sans)">
                    DMA Controller (Master 1)
                  </text>
                  <text x={590} y={53} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    8 streams · burst FIFO
                  </text>

                  {/* Bus Matrix Crossbar (Middle) */}
                  <rect x={40} y={96} width={680} height={40} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.6} />
                  <text x={380} y={120} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)" fontFamily="var(--font-mono)">
                    MULTI-LAYER AHB / AXI BUS MATRIX (simultaneous non-conflicting routes)
                  </text>

                  {/* Vertical connections Top -> Matrix */}
                  <line x1={170} y1={66} x2={170} y2={96} stroke="var(--accent)" strokeWidth={2.5} />
                  <line x1={590} y1={66} x2={590} y2={96} stroke="var(--purple)" strokeWidth={2.5} />

                  {/* Slaves (Bottom) */}
                  {[
                    { x: 38, w: 158, title: 'Flash / ITCM', sub: 'Code & DSP loops', stroke: 'var(--accent)', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
                    { x: 212, w: 158, title: 'SRAM1 (DTCM)', sub: 'CPU stack / vars', stroke: 'var(--accent)', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
                    { x: 386, w: 158, title: 'SRAM2 (DMA)', sub: 'Ping-pong buffers', stroke: 'var(--purple)', bg: 'var(--purple-soft)', fg: 'var(--purple)' },
                    { x: 560, w: 162, title: 'AHB/APB Periph', sub: 'UART / SPI / ADC', stroke: 'var(--purple)', bg: 'var(--teal-soft)', fg: 'var(--teal)' },
                  ].map((b) => (
                    <g key={b.title}>
                      <line x1={b.x + b.w / 2} y1={136} x2={b.x + b.w / 2} y2={162} stroke={b.stroke} strokeWidth={2.4} />
                      <rect x={b.x} y={162} width={b.w} height={52} rx={8} fill={b.bg} stroke={b.stroke} strokeWidth={1.5} />
                      <text x={b.x + b.w / 2} y={185} textAnchor="middle" fontSize="11" fontWeight="700" fill={b.fg} fontFamily="var(--font-sans)">
                        {b.title}
                      </text>
                      <text x={b.x + b.w / 2} y={201} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                        {b.sub}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
              <Callout kind="pitfall" title="Watch Out for CCM / DTCM HardFaults!">
                On many STM32 MCUs (F4/G4/H7), tightly-coupled memory like <strong>CCM RAM</strong>{' '}
                connects <em>only</em> to the CPU data bus — the DMA master literally has no wire to
                it on the bus matrix! Passing a stack buffer placed in CCM/DTCM to DMA triggers a
                silent transfer error or instant <code className="mono">HardFault</code> / bus fault.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Pro tip for high-bandwidth systems: put your hot DMA ping-pong buffers in a separate
              SRAM bank (<code className="mono">SRAM2</code> or <code className="mono">SRAM3</code>)
              away from your CPU stack and variables (<code className="mono">SRAM1</code>/<code className="mono">DTCM</code>).
              Then CPU DSP math and DMA burst writes proceed at 100% concurrency with zero bus
              arbitration stalls!
            </p>
          ),
        },
        {
          id: 'dma-cpu-load-math',
          title: 'Worked Example: CPU Overhead at 2 Mbps UART (100 MHz MCU)',
          subtitle: '200,000 bytes/sec (10 bits/byte: 1 start + 8 data + 1 stop)',
          tag: 'Cost Model',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="CPU Utilization Spent Just Moving 2 Mbps UART Bytes @ 100 MHz"
                defaultScale="linear"
                footnote="Per-byte IRQ assumes 12 cyc entry + ~24 cyc handler/ring + 12 cyc exit = 48 cyc/byte × 200,000 B/s = 9.6M cyc/s (9.6%). At 20 MSPS ADC or 10 Mbps SPI, per-byte IRQ exceeds 100% CPU!"
                items={[
                  {
                    label: 'Busy-wait polling loop',
                    sublabel: 'Spins checking RXNE flag continuously',
                    value: 100,
                    displayValue: '100% CPU',
                    tone: 'danger',
                  },
                  {
                    label: 'Per-byte RX IRQ',
                    sublabel: '200,000 IRQs/s × ~48 cyc/IRQ (plus cache thrash)',
                    value: 9.6,
                    displayValue: '9.6% CPU',
                    tone: 'warn',
                  },
                  {
                    label: 'DMA ping-pong (1 KB halves)',
                    sublabel: '391 IRQs/s × ~60 cyc = 23,460 cyc/s',
                    value: 0.2,
                    displayValue: '0.02% CPU',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong>Scale that up to 10 Mbps SPI (1.25 MB/s):</strong> Per-byte IRQs would fire{' '}
                <strong className="mono">1.25 million times/s</strong> × 48 cyc ={' '}
                <strong style={{ color: 'var(--danger)' }}>60% CPU</strong> just copying bytes!
                With 1 KB ping-pong DMA buffers, the CPU handles only{' '}
                <strong className="mono">1,220 IRQs/s</strong> — spending{' '}
                <strong style={{ color: 'var(--ok)' }}>0.07% CPU</strong>.
              </div>
            </div>
          ),
          notes: (
            <p>
              Real-world per-byte IRQ overhead is often <strong>worse</strong> than 48 cycles once
              you account for Flash wait states, pipeline flushes, and RTOS scheduler wakes. In
              practice, DMA is mandatory above ~20–50 kB/s on low-power MCUs — and also lets the CPU
              stay in <code className="mono">Sleep</code> mode while DMA fills SRAM!
            </p>
          ),
        },
        {
          id: 'dma-concept-check',
          title: 'Retrieval Check: DMA & Bus Matrix Limits',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You configure a DMA channel on an STM32 MCU to copy SPI RX frames into a local stack buffer, and the MCU immediately triggers a DMA Transfer Error (TEIF) / bus fault. What is the most likely root cause?"
              options={[
                {
                  id: 'a',
                  label: 'DMA cannot transfer data smaller than 64 KB at a time',
                  detail: 'Hardware requires huge contiguous allocations.',
                },
                {
                  id: 'b',
                  label: 'The SPI clock exceeded 1 MHz, which disables circular DMA mode',
                  detail: 'High-speed SPI automatically turns off DMA.',
                },
                {
                  id: 'c',
                  label: 'The stack resides in CCM / DTCM RAM, which is not connected to the DMA bus master on the AHB matrix',
                  detail: 'Plus a local stack buffer goes out of scope once the function returns!',
                },
                {
                  id: 'd',
                  label: 'You forgot to disable interrupts globally with __disable_irq() before starting DMA',
                  detail: 'DMA requires PRIMASK=1 during the entire transfer.',
                },
              ]}
              correctId="c"
              explanation="Tightly-coupled memories (CCM/DTCM) attach directly to the CPU for zero-wait-state access and often lack a slave port to the general DMA controller on the AHB bus matrix. Always place DMA buffers in static DMA-accessible SRAM (never on an ephemeral function stack or DTCM unless your chip's MDMA explicitly bridges it)."
            />
          ),
          notes: (
            <p>
              Another common variant of this bug: placing a DMA buffer inside a{' '}
              <code className="mono">const</code> array in Flash when using memory-to-memory or TX
              without verifying the peripheral&apos;s bus access path, or forgetting that stack
              frames are destroyed as soon as the initiating function returns!
            </p>
          ),
        },
      ],
    },

    /* ───────────────────────────────────────────────────────────────────
     * 4.2.2 MECHANISM: Ping-Pong Double Buffering & Scatter-Gather
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'ping-pong-scatter-gather',
      number: '4.2.2',
      title: 'Ping-Pong Double Buffering & Scatter-Gather Descriptors',
      depth: 'mechanism',
      summary:
        'Trading buffer ownership cleanly on HT and TC interrupts with zero memcpy, scatter-gather DMA descriptor rings, and deriving minimum half-buffer size.',
      terms: ['ping-pong buffer', 'HT IRQ', 'TC IRQ', 'scatter-gather', 'OWN bit', 'zero-copy'],
      slides: [
        {
          id: 'ping-pong-sequence',
          title: 'Zero-Copy Ping-Pong Double Buffering (HT / TC Handshake)',
          subtitle: 'DMA writes one half while CPU reads the other — zero dropped bytes, zero memcpy',
          tag: 'Handshake',
          visual: (
            <SequenceDiagram
              title="Circular DMA Double-Buffer Ownership Swap (buf[0..N-1])"
              actors={[
                { id: 'periph', label: 'ADC / UART', sublabel: 'continuous stream' },
                { id: 'dma', label: 'DMA Engine', sublabel: 'circular mode' },
                { id: 'buf', label: 'SRAM Buffer', sublabel: 'A: 0..N/2 | B: N/2..N' },
                { id: 'cpu', label: 'CPU / DSP', sublabel: 'HT & TC ISRs' },
              ]}
              steps={[
                {
                  from: 'periph',
                  to: 'dma',
                  label: 'Samples 0..N/2-1 stream via DREQ',
                  detail: 'DMA fills Half A (buf[0..N/2-1]) automatically while CPU sleeps or handles other tasks.',
                  cost: '0 CPU cyc',
                },
                {
                  from: 'dma',
                  to: 'buf',
                  label: 'Writes Half A → reaches N/2 boundary',
                  detail: 'Hardware immediately advances its write pointer to Half B (buf[N/2..N-1]) without pausing a single sample!',
                  cost: 'seamless',
                },
                {
                  from: 'dma',
                  to: 'cpu',
                  label: 'Fires Half-Transfer IRQ (HT)',
                  detail: 'Ownership contract flips: DMA now owns Half B; CPU safely owns Half A to process or wake a DSP worker.',
                  cost: '1 IRQ / N/2',
                },
                {
                  from: 'cpu',
                  to: 'buf',
                  label: 'CPU reads Half A (while DMA fills Half B!)',
                  detail: 'Zero memcpy and zero race — as long as CPU finishes Half A before DMA finishes filling Half B.',
                  cost: 'parallel',
                },
                {
                  from: 'dma',
                  to: 'cpu',
                  label: 'Fires Transfer-Complete IRQ (TC) → wraps to Half A',
                  detail: 'Circular mode wraps pointer to buf[0]. Ownership flips again: DMA owns Half A; CPU now owns Half B.',
                  cost: 'repeat ∞',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              If processing a half-buffer takes longer than the DMA fill time (say an FFT stalls
              because a higher-priority task preempts it), the DMA pointer wraps around and silently
              overwrites the half the CPU is still reading! That is why sizing{' '}
              <code className="mono">N_half</code> from worst-case latency (next slide) matters.
            </p>
          ),
        },
        {
          id: 'scatter-gather-walkthrough',
          title: 'Scatter-Gather DMA Descriptor Ring (Ethernet / SPI)',
          subtitle: 'Handing non-contiguous packet buffers between hardware and CPU via the OWN bit',
          tag: 'Descriptor Ring',
          visual: (
            <CodeWalkthrough
              title="32B-Aligned Scatter-Gather Descriptor Reaping Loop"
              filename="dma_sg_ring.c"
              language="c"
              code={SG_DESC_CODE}
              steps={[
                {
                  title: 'Descriptor aligned to 32-byte cache line',
                  lines: [3, 4, 5, 6, 7, 8, 9],
                  tag: 'LAYOUT',
                  explanation:
                    'Each descriptor holds OWN status, payload length, SRAM buffer pointer, and link to next_desc. __attribute__((aligned(32))) ensures two adjacent descriptors never share a cache line and corrupt each other during maintenance!',
                },
                {
                  title: 'Invalidate descriptor BEFORE polling OWN bit',
                  lines: [16, 17, 18, 19, 20],
                  tag: 'RX RULE',
                  explanation:
                    'On Cortex-M7/M55 with L1 D-Cache enabled, skipping SCB_InvalidateDCache_by_Addr() causes the CPU to spin forever on a cached OWN == 1 bit even after Ethernet DMA already cleared OWN in SRAM!',
                },
                {
                  title: 'Invalidate payload buffer BEFORE reading frame',
                  lines: [21, 22, 23],
                  tag: 'RX DATA',
                  explanation:
                    'Once OWN == 0 confirms DMA is done writing payload bytes, invalidate the payload lines so CPU loads fresh packet bytes from SRAM rather than stale cached data.',
                },
                {
                  title: 'DMB + restore OWN bit + Clean descriptor line',
                  lines: [25, 26, 27, 28],
                  tag: 'HANDOFF',
                  explanation:
                    'A data memory barrier (__DMB) guarantees CPU finishes reading payload before flipping OWN back to 1, and CleanDCache pushes the updated OWN=1 out to SRAM so the DMA controller can reuse this descriptor.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Wait — notice a classic STM32 Ethernet bring-up gotcha: if the DMA descriptor lives in
              a <strong>non-cacheable MPU region</strong> (covered in Section 4.2.3), you can drop
              all the <code className="mono">SCB_*DCache_by_Addr</code> calls on descriptors while
              keeping only <code className="mono">__DMB()</code>. For small control descriptors,
              non-cacheable SRAM is dramatically less error-prone!
            </p>
          ),
        },
        {
          id: 'dma-buffer-size-derivation',
          title: 'Sizing the Minimum DMA Half-Buffer (N_half)',
          subtitle: 'Preventing overrun when ISR or worker latency spikes under worst-case load',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Minimum Ping-Pong Half-Buffer Size Derivation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define stream byte rate',
                  tex: 'R_{\\text{bytes}} = f_{\\text{sample}} \\cdot b_{\\text{sample}} \\quad [\\text{bytes/s}]',
                  note: 'f_sample = peripheral sample/symbol rate (Hz); b_sample = bytes per sample (e.g., 2 for 16-bit ADC, 1 for UART byte).',
                },
                {
                  label: 'Compute fill time of one half-buffer',
                  tex: 't_{\\text{half}} = \\frac{N_{\\text{half}}}{R_{\\text{bytes}}}',
                  note: 'N_half = number of bytes in one half of the ping-pong buffer (so total circular buffer = 2 · N_half).',
                },
                {
                  label: 'Enforce no-overrun real-time constraint',
                  tex: 't_{\\text{half}} \\ge t_{\\text{worst,isr}} + t_{\\text{proc}}',
                  note: 't_worst,isr = worst-case interrupt masking/preemption latency (s); t_proc = worst-case CPU time to drain/process the completed half (s).',
                },
                {
                  label: 'Solve for N_half (rounded up to cache-line multiple!)',
                  tex: 'N_{\\text{half}} \\ge \\left\\lceil R_{\\text{bytes}} \\cdot t_{\\text{worst}} \\right\\rceil_{32\\text{B}}',
                  note: 'Where t_worst = t_worst,isr + t_proc. On Cortex-M7/M55 with D-Cache, round UP to a multiple of 32 bytes so halves never share a cache line!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Quick numeric check:</strong> For a 48 kSPS 16-bit stereo audio stream (
              <code className="mono">R_bytes = 48,000 × 4 = 192,000 B/s</code>) with worst-case
              latency+processing <code className="mono">t_worst = 1.5 ms</code>, we need{' '}
              <code className="mono">N_half ≥ 288 B</code> — rounding up to a 32 B multiple gives{' '}
              <code className="mono">288 B</code> (or 512 B for clean power-of-two margin).
            </p>
          ),
        },
        {
          id: 'ping-pong-check',
          title: 'Retrieval Check: Double-Buffer Sizing & Descriptor OWN Bit',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In a cached Cortex-M7 Ethernet driver, your RX descriptor ring stops receiving packets after running for 10 seconds, even though the PHY link is up and Wireshark confirms frames arriving. Inspecting SRAM in the debugger shows OWN == 0, yet your C loop reads OWN == 1. Why?"
              options={[
                {
                  id: 'a',
                  label: 'The PHY negotiated half-duplex instead of full-duplex',
                  detail: 'Half-duplex hides received packets in the MAC.',
                },
                {
                  id: 'b',
                  label: 'The descriptor struct lacked a volatile keyword on buf_ptr',
                  detail: 'volatile always forces a cache bypass on Cortex-M7.',
                },
                {
                  id: 'c',
                  label: 'The DMA controller ran out of AHB clock cycles permanently',
                  detail: 'Bus arbitration permanently halts after 10 seconds.',
                },
                {
                  id: 'd',
                  label: 'The CPU is reading a stale L1 D-Cache copy of the descriptor because SCB_InvalidateDCache_by_Addr() was omitted (or descriptors were not in non-cacheable SRAM)',
                  detail: 'DMA cleared OWN directly in SRAM, bypassing D-Cache.',
                },
              ]}
              correctId="d"
              explanation="DMA updates the OWN bit directly in physical SRAM without snooping L1 D-Cache. Even with volatile, the CPU still reads the stale cached line showing OWN == 1 forever unless you explicitly invalidate the descriptor cache line or place the descriptor ring in an MPU non-cacheable SRAM region."
            />
          ),
          notes: (
            <p>
              This exact bug is legendary in STM32H7 Ethernet bring-up forums — it hits almost every
              first-time Cortex-M7 developer! Always place descriptors in MPU non-cacheable memory
              when possible.
            </p>
          ),
        },
      ],
    },

    /* ───────────────────────────────────────────────────────────────────
     * 4.2.3 INTERNALS: L1 D-Cache Coherency & 32B Tearing Trap
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'dcache-coherency-32b-trap',
      number: '4.2.3',
      title: 'L1 D-Cache Coherency & The 32-Byte Cache-Line Tearing Trap',
      depth: 'internals',
      summary:
        'Clean vs Invalidate rules for TX and RX, the silent neighbor-variable clobber disaster, MPU non-cacheable fixes, 2024–2026 SOTA, and a Staff triage checklist.',
      terms: [
        'write-back cache',
        'CleanDCache',
        'InvalidateDCache',
        'CleanInvalidate',
        'MPU non-cacheable',
        'TEX=1, C=0, B=0',
      ],
      slides: [
        {
          id: 'dcache-bypass-svg',
          title: 'The Root Cause: DMA Bypasses Write-Back L1 D-Cache',
          subtitle: 'Exact maintenance rules for TX (Clean) vs RX (Invalidate / CleanInvalidate)',
          tag: 'Coherency Model',
          takeaway:
            'TX = Clean BEFORE starting DMA. RX = CleanInvalidate BEFORE (if dirty) and Invalidate AFTER DMA completes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.7rem',
                }}
              >
                <svg
                  viewBox="0 0 760 175"
                  width="100%"
                  style={{ display: 'block', maxHeight: 190 }}
                  role="img"
                  aria-label="CPU and L1 D-Cache path versus DMA bypass path to SRAM"
                >
                  {/* CPU */}
                  <rect x={24} y={24} width={150} height={60} rx={8} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.6} />
                  <text x={99} y={50} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-sans)">
                    Cortex-M7/M55
                  </text>
                  <text x={99} y={67} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    CPU Core
                  </text>

                  {/* Arrow CPU <-> D-Cache */}
                  <line x1={174} y1={54} x2={232} y2={54} stroke="var(--accent)" strokeWidth={2.2} />

                  {/* L1 D-Cache */}
                  <rect x={232} y={18} width={220} height={72} rx={8} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth={1.6} />
                  <text x={342} y={42} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)" fontFamily="var(--font-sans)">
                    L1 D-Cache (Write-Back)
                  </text>
                  <text x={342} y={59} textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)" fontFamily="var(--font-mono)">
                    32-byte lines · Valid / Dirty
                  </text>
                  <text x={342} y={76} textAnchor="middle" fontSize="9.2" fill="var(--warn)" fontFamily="var(--font-sans)">
                    Holds uncommitted CPU writes!
                  </text>

                  {/* Arrow D-Cache <-> SRAM */}
                  <line x1={452} y1={54} x2={520} y2={54} stroke="var(--warn)" strokeWidth={2.2} />

                  {/* Physical SRAM */}
                  <rect x={520} y={18} width={212} height={138} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.8} />
                  <text x={626} y={46} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                    Physical SRAM
                  </text>
                  <text x={626} y={66} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    Source of truth for DMA
                  </text>
                  <rect x={540} y={84} width={172} height={52} rx={6} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.3} />
                  <text x={626} y={106} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)" fontFamily="var(--font-mono)">
                    dma_buf[0..N-1]
                  </text>
                  <text x={626} y={123} textAnchor="middle" fontSize="9.1" fill="var(--text-muted)" fontFamily="var(--font-sans)">
                    (may lag behind cache!)
                  </text>

                  {/* DMA Engine bypassing D-Cache */}
                  <rect x={232} y={108} width={220} height={48} rx={8} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth={1.6} />
                  <text x={342} y={130} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)" fontFamily="var(--font-sans)">
                    DMA Engine (NO Snooping!)
                  </text>
                  <text x={342} y={145} textAnchor="middle" fontSize="9.3" fill="var(--text-muted)" fontFamily="var(--font-mono)">
                    bypasses L1 D-Cache directly →
                  </text>
                  <line x1={452} y1={132} x2={520} y2={132} stroke="var(--purple)" strokeWidth={2.4} />
                </svg>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    TX Path (CPU → SRAM → DMA)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    CPU writes payload → call <code className="mono">SCB_CleanDCache_by_Addr()</code>{' '}
                    to flush dirty lines into SRAM → start DMA TX. Skip it and DMA transmits old
                    stale bytes from SRAM!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    RX Path (DMA → SRAM → CPU)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    Before RX: <code className="mono">CleanInvalidate</code> if any dirty lines
                    might sit there (prevents surprise late write-back overwriting fresh DMA data!).
                    After DMA RX complete: <code className="mono">InvalidateDCache</code> before CPU
                    reads.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of <strong>Clean</strong> as <em>&ldquo;push my dirty edits from cache down to
              RAM&rdquo;</em> and <strong>Invalidate</strong> as <em>&ldquo;throw away my cached
              copy so my next read pulls fresh RAM.&rdquo;</em> Notice that{' '}
              <code className="mono">CleanInvalidate</code> does both atomically: flush dirty
              data first, then drop the line.
            </p>
          ),
        },
        {
          id: 'cache-line-tearing-disaster',
          title: 'Worked Disaster: The 32-Byte Cache-Line Tearing Trap',
          subtitle: 'How invalidating rx_buf[16] silently destroys an unrelated neighbor variable',
          tag: 'Classic Bug',
          takeaway:
            'Never let a DMA buffer share a 32-byte cache line with any CPU-written variable — align BOTH start address AND size to 32 bytes, or mark the region non-cacheable via MPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-banner lab-banner--danger">
                <strong>The silent killer:</strong> Suppose the linker places{' '}
                <code className="mono">uint8_t rx_buf[16]</code> at{' '}
                <code className="mono">0x2000_0100..010F</code> and{' '}
                <code className="mono">uint32_t sensor_ok = 1</code> at{' '}
                <code className="mono">0x2000_0110..0113</code>. Both sit inside the{' '}
                <strong>exact same 32-byte cache line</strong> (<code className="mono">0x2000_0100..011F</code>)!
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    What Goes Wrong
                  </div>
                  <ol style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>CPU sets <code className="mono">sensor_ok = 1</code> (lives <strong>dirty</strong> in D-Cache; SRAM still holds <code className="mono">0</code>).</li>
                    <li>DMA finishes writing 16 bytes into <code className="mono">rx_buf</code> in SRAM.</li>
                    <li>ISR calls <code className="mono">SCB_InvalidateDCache_by_Addr(rx_buf, 16)</code>.</li>
                    <li>Hardware drops the <strong>entire 32B line</strong> — silently wiping out <code className="mono">sensor_ok = 1</code> and reverting it to <code className="mono">0</code>!</li>
                  </ol>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The Two Production Fixes
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.55 }}>
                    <p style={{ margin: '0 0 0.45rem' }}>
                      <strong>Fix A (Align + Pad):</strong> Force both start address AND size to
                      multiples of 32 bytes:
                    </p>
                    <pre className="mono" style={{ margin: '0 0 0.5rem', padding: '0.4rem 0.55rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.73rem', border: '1px solid var(--border)' }}>
{`__attribute__((aligned(32)))
uint8_t rx_buf[32]; /* padded! */`}
                    </pre>
                    <p style={{ margin: 0 }}>
                      <strong>Fix B (MPU Non-Cacheable):</strong> Place a dedicated{' '}
                      <code className="mono">.dma_ram</code> linker section in SRAM configured via
                      MPU as <strong>Normal Non-Cacheable</strong> (<code className="mono">TEX=1, C=0, B=0</code>).
                      Zero cache maintenance needed!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              This bug is excruciating to debug in production because it looks like random cosmic
              bit flips: a completely unrelated boolean flag or struct counter located near a DMA
              buffer suddenly resets to its old value days later only when DMA interrupts overlap
              with a CPU write to the same cache line!
            </p>
          ),
        },
        {
          id: 'sota-and-triage-checklist',
          title: '2024–2026 SOTA & Staff DMA/Cache Triage Checklist',
          subtitle: 'Modern coherent hardware, Rust ownership tokens, and rapid production debugging',
          tag: 'SOTA & Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="research" title="2024–2026 State of the Art">
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>ARM Cortex-M85 &amp; Helium MVE:</strong> Integrates tightly coupled
                    vector extensions with deterministic TCM paths and optional coherent
                    interconnects (on higher-end Cortex-R/A/M SoCs) that snoop L1 caches in
                    hardware so DMA coherency is automatic.
                  </li>
                  <li>
                    <strong>Embedded Rust ownership tokens (<code className="mono">dma-api</code> / <code className="mono">embassy</code>):</strong>{' '}
                    Starting a DMA transfer <em>moves</em> the buffer handle into the DMA future —
                    making use-after-DMA-start bugs and double-free races completely unrepresentable
                    at compile time!
                  </li>
                </ul>
              </Callout>

              <div className="panel-box">
                <div className="panel-box-title">Staff Production Triage Checklist (Top 4 Silent Failures)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                    marginTop: '0.45rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>1. Uninitialized DMA/IRQ Priority:</strong>{' '}
                    Leaving a DMA IRQ at reset priority <code className="mono">0</code> above
                    FreeRTOS <code className="mono">BASEPRI</code> silently corrupts kernel lists
                    when calling <code className="mono">FromISR</code>.
                  </div>
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>2. Silent FIFO Overrun:</strong>{' '}
                    Always enable and log peripheral overrun / DMA FIFO error flags (<code className="mono">FEIF</code>,{' '}
                    <code className="mono">ORE</code>) — otherwise dropped samples fail silently.
                  </div>
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>3. Stale Ethernet OWN Bit:</strong>{' '}
                    Cached scatter-gather descriptors hang RX forever when the CPU never sees DMA
                    clear <code className="mono">OWN</code> in SRAM.
                  </div>
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>4. HardFault on CCM / DTCM:</strong>{' '}
                    DMA targeting CPU-only tightly coupled RAM faults immediately; assert buffer
                    address ranges against linker DMA SRAM bounds during init.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Adding a single startup assertion in C — checking that every DMA buffer pointer sits
              inside <code className="mono">__dma_sram_start..__dma_sram_end</code> AND satisfies{' '}
              <code className="mono">((uintptr_t)buf &amp; 31U) == 0</code> — catches 80% of real
              field DMA/cache bugs before your first PCB finishes bring-up.
            </p>
          ),
        },
        {
          id: 'dcache-check',
          title: 'Retrieval Check: 32-Byte Cache-Line Maintenance',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which combination guarantees a Cortex-M7 L1 D-Cache driver never clobbers an unrelated variable when running SCB_InvalidateDCache_by_Addr(rx_buf, len)?"
              options={[
                {
                  id: 'a',
                  label: 'Declare rx_buf and the neighbor variable both as volatile uint8_t',
                  detail: 'volatile forces separate cache lines automatically.',
                },
                {
                  id: 'b',
                  label: 'Align rx_buf to a 32-byte boundary AND pad its size up to a multiple of 32 bytes (or place it in an MPU non-cacheable SRAM region)',
                  detail: 'Prevents any other variable from ever occupying the same cache line.',
                },
                {
                  id: 'c',
                  label: 'Increase the DMA burst size from 1 byte to 4 words',
                  detail: 'Burst transfers bypass cache-line alignment rules.',
                },
                {
                  id: 'd',
                  label: 'Call SCB_CleanDCache() only after the CPU finishes reading rx_buf',
                  detail: 'Cleaning afterward restores bytes previously discarded by invalidate.',
                },
              ]}
              correctId="b"
              explanation="Cache clean and invalidate instructions operate strictly at whole 32-byte cache-line granularity. Aligning both the base address AND the padded size to 32 bytes ensures no neighbor variable shares the line — or configuring an MPU Normal Non-Cacheable region (TEX=1, C=0, B=0) bypasses D-Cache completely for DMA memory."
            />
          ),
          notes: (
            <p>
              Try both modes in the interactive lab right below! Toggle <strong>32B Aligned</strong>{' '}
              OFF vs ON and click <strong>InvalidateDCache</strong> to watch{' '}
              <code className="mono">neighbor_var</code> either get silently clobbered from{' '}
              <code className="mono">0xBEEF → 0xCAFE</code> or survive untouched.
            </p>
          ),
        },
      ],
    },

    /* ───────────────────────────────────────────────────────────────────
     * 4.2.4 MECHANISM: Interactive Lab
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'nvic-spsc-dcache-interactive-lab',
      number: '4.2.4',
      title: 'Interactive NVIC, SPSC Ring & D-Cache Coherency Lab',
      depth: 'mechanism',
      summary:
        'Hands-on simulation of ARM Cortex-M tail-chaining and late arrival, lock-free SPSC ring barrier bugs, and 32-byte L1 D-Cache coherency traps.',
      terms: ['tail-chaining', 'late arrival', 'SPSC ring buffer', 'CleanDCache', 'InvalidateDCache'],
      slides: [
        {
          id: 'nvic-dma-ring-coherency-lab-slide',
          title: 'Experiment: NVIC Timing, SPSC Barriers & 32-Byte D-Cache Traps',
          subtitle: 'Switch between the 3 tabs to trigger tail-chaining, torn reads, and dirty neighbor clobbers live',
          tag: 'Interactive Lab',
          visual: <NvicDmaRingCoherencyLab />,
          notes: (
            <p>
              Suggested experiments: (1) In <strong>Tab 1</strong>, compare{' '}
              <em>Fire High IRQ during Low</em> (Late Arrival) and <em>Fire Pending Equal-Prio IRQ</em>{' '}
              (Tail-Chaining) — notice both save exactly 18 cycles over naive unstack+restack. (2)
              In <strong>Tab 2</strong>, push 3 bytes, trigger <em>Simulate Missing Barrier</em>,
              then pop to observe a stale read. (3) In <strong>Tab 3</strong>, with 32B Aligned
              OFF, test Stale TX, Stale RX, and the dirty <code className="mono">neighbor_var</code>{' '}
              clobber on <em>InvalidateDCache</em> — then turn 32B Aligned ON and watch it stay
              safe!
            </p>
          ),
        },
      ],
    },
  ],
};
