import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';

function UniversalVsHashDosSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an unkeyed deterministic hash function suffering an adversarial HashDoS collision flood in one bucket versus a keyed universal or SipHash-2-4 function spreading keys uniformly across buckets"
    >
      <defs>
        <marker
          id="ds2-univ-bad"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="ds2-univ-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Deterministic Hash under HashDoS */}
      <rect
        x="12"
        y="10"
        width="400"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text x="26" y="32" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        A. Fixed Deterministic Hash (FNV-1a / Murmur3)
      </text>
      <text x="26" y="48" fontSize="9.8" fill="var(--text-muted)">
        Attacker precomputes n keys with identical h(k) mod m
      </text>

      {['k_adv1', 'k_adv2', 'k_adv3', 'k_adv4'].map((lbl, idx) => (
        <g key={`bad-k-${lbl}`}>
          <rect
            x="26"
            y={64 + idx * 27}
            width="92"
            height="21"
            rx="4"
            fill="var(--danger-soft)"
            stroke="var(--danger)"
          />
          <text
            x="72"
            y={78 + idx * 27}
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {lbl}
          </text>
          <line
            x1="118"
            y1={74.5 + idx * 27}
            x2="218"
            y2="99"
            stroke="var(--danger)"
            strokeWidth="1.4"
            markerEnd="url(#ds2-univ-bad)"
          />
        </g>
      ))}

      {/* Bucket array with giant chain on bucket 2 */}
      {[0, 1, 2, 3].map((b) => (
        <g key={`bad-b-${b}`}>
          <rect
            x="224"
            y={62 + b * 27}
            width="174"
            height="22"
            rx="4"
            fill={b === 2 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={b === 2 ? 'var(--danger)' : 'var(--border)'}
            strokeWidth={b === 2 ? '1.6' : '1'}
          />
          <text
            x="234"
            y={77 + b * 27}
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={b === 2 ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {b === 2 ? 'B[2]: k1→k2→k3→k4...' : `B[${b}]: (empty)`}
          </text>
        </g>
      ))}

      <rect
        x="26"
        y="176"
        width="372"
        height="32"
        rx="6"
        fill="var(--bg-subtle)"
        stroke="var(--danger-border)"
      />
      <text x="212" y="196" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        O(n²) total insert cost → 100% CPU HashDoS saturation
      </text>

      {/* Right: Keyed Universal / SipHash-2-4 */}
      <rect
        x="428"
        y="10"
        width="400"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="442" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Keyed Random Family / SipHash-2-4 (Secret k₀, k₁)
      </text>
      <text x="442" y="48" fontSize="9.8" fill="var(--text-muted)">
        Per-process random seed makes Pr[h(x) = h(y)] ≤ 1/m
      </text>

      {['k_adv1', 'k_adv2', 'k_adv3', 'k_adv4'].map((lbl, idx) => {
        const targets = [148, 68, 122, 95];
        return (
          <g key={`ok-k-${lbl}`}>
            <rect
              x="442"
              y={64 + idx * 27}
              width="92"
              height="21"
              rx="4"
              fill="var(--ok-soft)"
              stroke="var(--ok)"
            />
            <text
              x="488"
              y={78 + idx * 27}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {lbl}
            </text>
            <line
              x1="534"
              y1={74.5 + idx * 27}
              x2="634"
              y2={targets[idx]}
              stroke="var(--ok)"
              strokeWidth="1.4"
              markerEnd="url(#ds2-univ-ok)"
            />
          </g>
        );
      })}

      {[0, 1, 2, 3].map((b) => {
        const labels = ['B[0]: k_adv2', 'B[1]: k_adv4', 'B[2]: k_adv3', 'B[3]: k_adv1'];
        return (
          <g key={`ok-b-${b}`}>
            <rect
              x="640"
              y={62 + b * 27}
              width="174"
              height="22"
              rx="4"
              fill="var(--ok-soft)"
              stroke="var(--ok-border)"
            />
            <text
              x="650"
              y={77 + b * 27}
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--ok)"
            >
              {labels[b]}
            </text>
          </g>
        );
      })}

      <rect
        x="442"
        y="176"
        width="372"
        height="32"
        rx="6"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
      />
      <text x="628" y="196" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        O(1) expected lookup · Attacker cannot predict collisions
      </text>
    </svg>
  );
}

export function SwissTableControlGroupSvg() {
  const slots = [
    { idx: 0, ctrl: '0x18', kind: 'full', key: 'k0' },
    { idx: 1, ctrl: '0x3A', kind: 'match', key: 'k1' },
    { idx: 2, ctrl: '0xFE', kind: 'del', key: 'DEL' },
    { idx: 3, ctrl: '0x4F', kind: 'full', key: 'k3' },
    { idx: 4, ctrl: '0x3A', kind: 'match', key: 'k4' },
    { idx: 5, ctrl: '0x09', kind: 'full', key: 'k5' },
    { idx: 6, ctrl: '0x80', kind: 'empty', key: '—' },
    { idx: 7, ctrl: '0x80', kind: 'empty', key: '—' },
  ];

  return (
    <svg
      viewBox="0 0 840 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="SwissTable 16-byte SIMD control group probing: 64-bit hash splits into H1 (57 bits) for group selection and H2 (7 bits) broadcast across 16 control bytes with SSE2 _mm_cmpeq_epi8 and _mm_movemask_epi8"
    >
      <defs>
        <marker
          id="ds2-swiss-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="ds2-swiss-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Banner: 64-bit hash -> H1 + H2 */}
      <rect
        x="12"
        y="8"
        width="816"
        height="48"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="27" fontSize="10.8" fontWeight="700" fill="var(--text)">
        64-Bit Hash Split → Group Index (H1) &amp; 7-Bit SIMD Metadata Tag (H2)
      </text>
      <rect x="26" y="33" width="490" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="271" y="45" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H1 = hash &gt;&gt; 7 (57 bits) → picks Group g = H1 &amp; num_groups_mask
      </text>
      <rect x="528" y="33" width="286" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="671" y="45" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        H2 = hash &amp; 0x7F (7 bits, e.g. 0x3A)
      </text>

      {/* Control Group Row */}
      <rect
        x="12"
        y="66"
        width="816"
        height="182"
        rx="9"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="86" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Group g: 16 Control Bytes ctrl[0..15] (shown: slots 0..7 + 8..15) in ONE 128-bit SSE2 Register
      </text>

      {slots.map((s) => {
        const x = 26 + s.idx * 86;
        const fill =
          s.kind === 'match'
            ? 'var(--ok-soft)'
            : s.kind === 'del'
            ? 'var(--danger-soft)'
            : s.kind === 'empty'
            ? 'var(--bg-subtle)'
            : 'var(--accent-soft)';
        const stroke =
          s.kind === 'match'
            ? 'var(--ok)'
            : s.kind === 'del'
            ? 'var(--danger)'
            : s.kind === 'empty'
            ? 'var(--border)'
            : 'var(--accent-border)';
        return (
          <g key={`sw-slot-${s.idx}`}>
            <rect x={x} y="96" width="76" height="36" rx="5" fill={fill} stroke={stroke} strokeWidth={s.kind === 'match' ? '1.8' : '1.1'} />
            <text x={x + 38} y="111" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s.kind === 'match' ? 'var(--ok)' : s.kind === 'del' ? 'var(--danger)' : 'var(--text)'}>
              {s.ctrl}
            </text>
            <text x={x + 38} y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {s.kind === 'empty' ? 'EMPTY' : s.kind === 'del' ? 'DELETED' : `slot ${s.idx}`}
            </text>

            {/* Bitmask output */}
            <rect x={x + 18} y="142" width="40" height="18" rx="4" fill={s.kind === 'match' ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={s.kind === 'match' ? 'var(--ok)' : 'var(--border)'} />
            <text x={x + 38} y="155" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={s.kind === 'match' ? 'var(--ok)' : 'var(--text-muted)'}>
              {s.kind === 'match' ? 'bit=1' : 'bit=0'}
            </text>

            {s.kind === 'match' && (
              <line x1={x + 38} y1="160" x2={x + 38} y2="178" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ds2-swiss-ok)" />
            )}

            {/* Data Slot */}
            <rect
              x={x}
              y="182"
              width="76"
              height="32"
              rx="5"
              fill={s.kind === 'match' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={s.kind === 'match' ? 'var(--ok)' : 'var(--border)'}
              opacity={s.kind === 'match' ? 1 : 0.45}
            />
            <text x={x + 38} y="202" textAnchor="middle" fontSize="9.2" fontWeight={s.kind === 'match' ? '700' : '500'} fontFamily="var(--font-mono)" fill={s.kind === 'match' ? 'var(--ok)' : 'var(--text-muted)'}>
              {s.kind === 'match' ? `check ${s.key}` : s.key}
            </text>
          </g>
        );
      })}

      {/* Right summary box for slots 8..15 */}
      <rect x="716" y="96" width="98" height="118" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="765" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        slots 8..15
      </text>
      <text x="765" y="142" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0x80 (EMPTY)
      </text>
      <text x="765" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        _mm_movemask
      </text>
      <text x="765" y="176" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        → 0x0012
      </text>
      <text x="765" y="198" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        TZCNT visits 1, 4
      </text>

      <text x="26" y="236" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        16 parallel byte comparisons in 1 SSE2 cycle → only slots 1 and 4 are loaded from the data array; EMPTY (0x80) halts miss probes!
      </text>
    </svg>
  );
}

const SIPHASH_CODE = `#include <stdint.h>

#define ROTL(x, b) (uint64_t)(((x) << (b)) | ((x) >> (64 - (b))))

#define SIPROUND do {                                    \\
    v0 += v1; v1 = ROTL(v1, 13); v1 ^= v0; v0 = ROTL(v0, 32); \\
    v2 += v3; v3 = ROTL(v3, 16); v3 ^= v2;                    \\
    v0 += v3; v3 = ROTL(v3, 21); v3 ^= v0;                    \\
    v2 += v1; v1 = ROTL(v1, 17); v1 ^= v2; v2 = ROTL(v2, 32); \\
} while (0)

uint64_t siphash24(uint64_t k0, uint64_t k1, const uint64_t *m, size_t words) {
    uint64_t v0 = k0 ^ 0x736f6d6570736575ULL; /* "somepseu" */
    uint64_t v1 = k1 ^ 0x646f72616e646f6dULL; /* "dorandom" */
    uint64_t v2 = k0 ^ 0x6c7967656e657261ULL; /* "lygenera" */
    uint64_t v3 = k1 ^ 0x7465646279746573ULL; /* "tedbytes" */
    for (size_t i = 0; i < words; ++i) {
        v3 ^= m[i];
        SIPROUND; SIPROUND;               /* c = 2 compression rounds */
        v0 ^= m[i];
    }
    v2 ^= 0xff;
    SIPROUND; SIPROUND; SIPROUND; SIPROUND; /* d = 4 finalization rounds */
    return v0 ^ v1 ^ v2 ^ v3;
}`;

const SWISSTABLE_SSE2_CODE = `#include <emmintrin.h> /* SSE2 */
#include <stdint.h>

/* Returns index in table or -1 if absent. Group size = 16 bytes. */
int64_t swiss_find(const int8_t *ctrl, size_t group_mask,
                   uint64_t h1, uint8_t h2, const uint64_t *keys, uint64_t target) {
    size_t g = h1 & group_mask;                 /* Top 57 bits pick 16-slot group */
    size_t step = 0;
    __m128i needle = _mm_set1_epi8((int8_t)h2); /* Broadcast 7-bit H2 to 16 lanes */
    __m128i empty  = _mm_set1_epi8((int8_t)0x80);

    for (;;) {
        __m128i grp = _mm_loadu_si128((const __m128i *)(ctrl + g * 16));
        uint32_t match = (uint32_t)_mm_movemask_epi8(_mm_cmpeq_epi8(grp, needle));
        while (match != 0) {
            uint32_t bit = (uint32_t)__builtin_ctz(match);
            size_t idx = g * 16 + bit;
            if (keys[idx] == target) return (int64_t)idx;
            match &= match - 1;                 /* Clear lowest set bit (BLSR) */
        }
        if (_mm_movemask_epi8(_mm_cmpeq_epi8(grp, empty)) != 0) {
            return -1;                          /* Group has EMPTY (0x80): key absent */
        }
        step += 1;                              /* Triangular probing: g + step*(step+1)/2 */
        g = (g + step) & group_mask;
    }
}`;

export const hashingAndSwissTableTopic: Topic = {
  id: 'hashing-and-swisstable',
  number: '4.1',
  title: 'Hashing, Collision Resolution & SwissTable SIMD Probing',
  summary:
    'Universal hashing guarantees against adversarial HashDoS, keyed SipHash-2-4, Separate Chaining vs. Robin Hood backward-shift probing, and SwissTable H1/H2 16-byte SSE2 control-group lookup.',
  status: 'ready',
  sections: [
    {
      id: 'universal-hashing-and-siphash',
      number: '4.1.1',
      title: 'Universal Hashing, HashDoS & Keyed SipHash-2-4',
      depth: 'concept',
      summary:
        'Why fixed deterministic hashes collapse to O(n²) under adversarial inputs, Carter–Wegman universal hashing bounds, and keyed SipHash-2-4 ARX mixing.',
      terms: [
        'Universal Hashing',
        'Hash Denial-of-Service (HashDoS)',
        'Pseudo-Random Function (PRF)',
        'SipHash-2-4',
        'Add-Rotate-XOR (ARX)',
      ],
      slides: [
        {
          id: 'universal-hashing-intuition',
          title: 'Universal Hashing & Adversarial HashDoS',
          subtitle:
            'Why no single deterministic hash survives worst-case inputs, and how randomized universal families restore O(1) expected time',
          tag: 'Concept · Collision Bounds',
          fragments: 2,
          takeaway:
            'For any fixed deterministic hash h, an adversary can find n colliding keys forcing O(n²) work; sampling h randomly from a universal family guarantees Pr[h(x) = h(y)] ≤ 1/m.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <UniversalVsHashDosSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Hash Denial-of-Service (HashDoS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By the Pigeonhole Principle, any deterministic map from a huge key space onto{' '}
                      <code>m</code> buckets has massive collision sets. Flooding an HTTP JSON
                      parser with <code>10⁵</code> colliding keys burns <code>O(n²)</code> Central
                      Processing Unit (CPU) cycles!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Carter–Wegman Universal Family ℋ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Pick <code>h ← ℋ</code> at table startup with a secret seed so that for any{' '}
                      <code>x ≠ y</code>, <code>Pr[h(x) = h(y)] ≤ 1/m</code>. E.g., multiply-shift{' '}
                      <code>((a·x + b) mod p) mod m</code> keeps expected bucket length{' '}
                      <code>≤ 1 + n/m = O(1)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that “FNV-1a or MurmurHash3 distributes random keys well,
                so hash tables are always <code>O(1)</code>.” Distribution over <em>random</em>{' '}
                keys says nothing about <em>adversarial</em> keys: if the hash algorithm and seed
                are fixed in source code, an attacker computes collisions offline once and replays
                them against every server instance.
              </p>
              <ul>
                <li>
                  <strong>Universal Hashing Guarantee:</strong> Because the table samples a fresh
                  random function from <code>ℋ</code> (using per-process entropy at startup), the
                  adversary does not know which keys collide—turning worst-case <code>O(n²)</code>{' '}
                  back into expected <code>O(1)</code> over the internal seed.
                </li>
                <li>
                  <strong>Fast Multiply-Shift Universal Hash:</strong> For integer keys,{' '}
                  <code>h_a(x) = ((uint64_t)(a * x)) &gt;&gt; (64 - k)</code> (with odd random
                  64-bit <code>a</code>) is 2-almost-universal for power-of-two table size{' '}
                  <code>2^k</code> and executes in just 2 CPU instructions!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Universal classes of hash functions',
              authors: 'J. Lawrence Carter & Mark N. Wegman',
              venue: 'Journal of Computer and System Sciences, 18(2):143–154',
              year: 1979,
              note: 'Establishes randomized hash families with Pr[h(x)=h(y)] <= 1/m.',
            },
            {
              label: 'Denial of Service via Algorithmic Complexity Attacks',
              authors: 'Scott A. Crosby & Dan S. Wallach',
              venue: 'USENIX Security Symposium',
              year: 2003,
              note: 'Demonstrated HashDoS CPU exhaustion against Perl, Squid, and Bro.',
            },
          ],
        },
        {
          id: 'hashdos-and-siphash-2-4',
          title: 'Keyed SipHash-2-4: ARX Mixing Against Collision Floods',
          subtitle:
            'Why universal multiply-shift is not enough when partial outputs leak, and how SipHash-2-4 acts as a fast Pseudo-Random Function (PRF)',
          tag: 'Concept · Production Defense',
          fragments: 0,
          takeaway:
            'SipHash-2-4 mixes a 128-bit secret key using Add-Rotate-XOR (ARX) rounds (2 per 8-byte block, 4 final) to deliver PRF-grade HashDoS immunity in Rust, Python, and Linux.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="SipHash-2-4 Core: Add-Rotate-XOR (ARX) Compression & Finalization"
                filename="siphash24.c"
                language="c"
                code={SIPHASH_CODE}
                steps={[
                  {
                    title: '256-Bit State Initialization (k₀, k₁)',
                    lines: [13, 14, 15, 16],
                    tag: 'Keyed Setup',
                    explanation:
                      'Four 64-bit registers v0..v3 are XORed with a 128-bit per-process secret key (k0, k1) and ASCII "somepseudorandomlygeneratedbytes".',
                  },
                  {
                    title: 'ARX SIPROUND Butterfly',
                    lines: [5, 6, 7, 8, 9, 10],
                    tag: 'Add-Rotate-XOR',
                    explanation:
                      'Each SIPROUND performs only 64-bit additions, bit rotations, and XORs—zero lookup tables (immune to cache-timing attacks) and ~1–2 cycles/byte on short keys.',
                  },
                  {
                    title: 'c = 2 Compression Rounds per Block',
                    lines: [17, 18, 19, 20, 21],
                    tag: 'Absorb Input',
                    explanation:
                      'Each 64-bit message word m[i] is XORed into v3, mixed by 2 SIPROUNDs, then XORed into v0—preventing algebraic key recovery across multi-word strings.',
                  },
                  {
                    title: 'd = 4 Finalization Rounds',
                    lines: [22, 23, 24],
                    tag: 'PRF Output',
                    explanation:
                      'Domain separation (v2 ^= 0xff) followed by 4 SIPROUNDs produces a 64-bit Message Authentication Code (MAC)-strength Pseudo-Random Function (PRF) tag.',
                  },
                ]}
              />
              <Callout kind="production" title="Why Multiply-Shift Alone Leaks Under Timing / Adaptive Probes">
                Linear universal hashes leak secret key bits if an attacker observes probe lengths or
                bucket ordering (e.g., via insertion-order iteration or timing). Python (PEP 456),
                Rust <code>std::collections::HashMap</code> (<code>RandomState</code>), and the Linux
                kernel use <strong>SipHash-2-4</strong> (or <strong>SipHash-1-3</strong>) because a
                Pseudo-Random Function (PRF) stays indistinguishable from random even under adaptive
                chosen-key queries.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                After Klink and Wälde’s 2011 HashDoS demonstrations crippled web frameworks (PHP, Java,
                Python, Ruby, V8), Aumasson and Bernstein designed <strong>SipHash-2-4</strong>{' '}
                specifically for <em>short hash-table keys</em> where AES-NI setup or SHA-256 is too
                heavy.
              </p>
              <ul>
                <li>
                  <strong>Why No Lookup Tables?</strong> S-box lookups in software block ciphers leak
                  key material via L1D cache-timing side channels. Pure Add-Rotate-XOR (ARX)
                  instructions execute in constant time per key length.
                </li>
                <li>
                  <strong>When to Relax to Non-Cryptographic Hashes:</strong> For strictly internal,
                  untrusted-free keys (e.g., compiler symbol IDs or in-process integer indices),
                  fast mixers like <code>wyhash</code>, <code>rapidhash</code>, or Rust’s{' '}
                  <code>FxHash</code> / <code>AHash</code> trade PRF security for ~3–5× higher
                  throughput on 8-byte keys.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'SipHash: a fast short-input PRF',
              authors: 'Jean-Philippe Aumasson & Daniel J. Bernstein',
              venue: 'INDOCRYPT 2012, LNCS 7668, pp. 489–508',
              year: 2012,
              note: 'Defines ARX SipHash-c-d (2 compression, 4 finalization rounds) for hash tables.',
            },
          ],
        },
        {
          id: 'check-universal-hashdos-siphash',
          title: 'Diagnostic Check: Universal Hashing, HashDoS & SipHash-2-4',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Deterministic hashes let attackers precompute O(n²) collision floods; keyed SipHash-2-4 adds a 128-bit secret key and ARX PRF mixing to preserve O(1) lookups safely.',
          visual: (
            <CheckQuestion
              scenario="An API gateway parses untrusted JSON request headers into an in-memory hash table using unseeded MurmurHash3. Under a crafted burst of 65,536 headers, CPU jumps to 100% and request latency spikes 1,000×."
              prompt="Why did switching from unseeded MurmurHash3 to keyed SipHash-2-4 eliminate the CPU spike, and what does SipHash-2-4 guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'SipHash-2-4 uses 256-bit SIMD lanes to sort colliding buckets in O(log n) worst-case time',
                  detail: 'Parallel comparisons turn linked bucket scans into binary search.',
                },
                {
                  id: 'b',
                  label: 'A per-process secret 128-bit key turns SipHash-2-4 into a PRF so attackers cannot predict collisions',
                  detail: 'Without (k0, k1), crafted keys distribute uniformly across buckets in O(1) expected time.',
                },
                {
                  id: 'c',
                  label: 'SipHash-2-4 guarantees zero hash collisions across any finite set of 64-bit string inputs',
                  detail: 'Add-Rotate-XOR mixing builds a perfect bijection on arbitrary-length strings.',
                },
                {
                  id: 'd',
                  label: 'SipHash-2-4 compresses keys into 7-bit tags so every bucket fits inside one 64-byte line',
                  detail: 'Smaller tags eliminate heap allocations and L1D misses across long chains.',
                },
              ]}
              correctId="b"
              explanation="Unseeded MurmurHash3 is deterministic, so an attacker can offline-compute 65,536 distinct strings that hash to the exact same bucket—degrading O(1) inserts into O(n²) chain walks (HashDoS). Keyed SipHash-2-4 mixes a per-process 128-bit secret key (k0, k1) through ARX rounds, acting as a Pseudo-Random Function (PRF) so attackers cannot craft colliding keys."
            />
          ),
          notes: (
            <p>
              Note that keyed hashing does <em>not</em> eliminate collisions mathematically (no
              many-to-one function can); rather, it denies the attacker knowledge of the secret
              mapping so collision probability returns to uniform random chance.
            </p>
          ),
        },
      ],
    },
    {
      id: 'collision-resolution-and-swisstable',
      number: '4.1.2',
      title: 'Collision Resolution, Robin Hood Hashing & SwissTable Control Bytes',
      depth: 'mechanism',
      summary:
        'Why Separate Chaining fails hardware caches, Robin Hood backward-shift deletion, and SwissTable H1/H2 16-byte SSE2 control-byte probing.',
      terms: [
        'Separate Chaining',
        'Open Addressing',
        'Robin Hood Hashing',
        'Probe Sequence Length (PSL)',
        'SwissTable',
        'Streaming SIMD Extensions 2 (SSE2)',
      ],
      slides: [
        {
          id: 'chaining-vs-open-addressing-robin-hood',
          title: 'Separate Chaining vs. Open Addressing & Robin Hood Probing',
          subtitle:
            'Trading heap pointer-chasing for contiguous slots, bounding Probe Sequence Length (PSL), and deleting via backward-shift instead of tombstones',
          tag: 'Mechanism · Cache & Probe Variance',
          fragments: 2,
          takeaway:
            'Open addressing eliminates pointer chasing; Robin Hood hashing steals slots from shorter-PSL keys to bound probe variance and uses backward-shift deletion to avoid tombstones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Expected Probe / Cache-Line Cost at High Load Factor (α = 0.85, 64-Byte L1D Lines)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Separate Chaining (malloc nodes)',
                    sublabel: '1 bucket pointer + heap node chase per item (~1–2 LLC misses)',
                    value: 2.4,
                    displayValue: '2.4 lines/lookup',
                    tone: 'danger',
                  },
                  {
                    label: 'Standard Linear Probing (α=0.85)',
                    sublabel: 'Primary clustering: average successful ~3.8 slots, miss ~22 slots!',
                    value: 3.8,
                    displayValue: '3.8–22 slots',
                    tone: 'warn',
                  },
                  {
                    label: 'Robin Hood (Linear + PSL steal)',
                    sublabel: 'Same mean probes, but variance collapses: max PSL = O(log n)',
                    value: 1.9,
                    displayValue: '1.9 avg / low var',
                    tone: 'accent',
                  },
                  {
                    label: 'SwissTable (16-B SIMD H2 group)',
                    sublabel: 'Inspects 16 control tags in 1 L1D read; max α = 87.5%',
                    value: 1.05,
                    displayValue: '1.05 lines/lookup',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Level-1 Data Cache (L1D) holds 64-byte lines. Separate chaining wastes memory on 8 B next pointers and allocator headers; linear probing clusters wildly as α → 0.9."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Robin Hood Invariant: Rich Gives to the Poor
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Track each slot’s <strong>Probe Sequence Length (PSL)</strong> (distance from
                      home bucket). If an inserting key has larger PSL than the occupant, swap them
                      and keep inserting the evicted key—cutting lookup early once{' '}
                      <code>probe_psl &gt; slot_psl</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Backward-Shift Deletion (Zero Tombstones)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of leaving dead tombstones that slow misses down, slide subsequent
                      entries with <code>PSL &gt; 0</code> backward by one slot until hitting an
                      empty slot or <code>PSL == 0</code>—keeping the table tombstone-free!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classic open addressing with linear probing has an asymmetric flaw: even though
                successful lookups average <code>0.5 · (1 + 1/(1 - α))</code> probes, unsuccessful
                lookups average <code>0.5 · (1 + 1/(1 - α)²)</code>! At <code>α = 0.85</code>, a
                miss scans ~22 slots on average.
              </p>
              <ul>
                <li>
                  <strong>Why Robin Hood Fixes Misses:</strong> Because entries are ordered along
                  probe chains by distance from home, a miss can abort immediately as soon as the
                  current slot’s PSL is strictly smaller than the probing key’s PSL—making misses
                  almost as fast as hits.
                </li>
                <li>
                  <strong>Why SwissTable Went Further:</strong> Robin Hood still loads full key
                  structs from the main array at every probed slot (and swaps payloads on insert).
                  SwissTable separates tiny 1-byte metadata from keys so 16 slots are filtered in
                  parallel via SIMD before touching a single key!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Robin Hood Hashing',
              authors: 'Pedro Celis, Per-Åke Larson & J. Ian Munro',
              venue: '26th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 281–288',
              year: 1985,
              note: 'Proves O(log n) worst-case probe length variance reduction via PSL stealing.',
            },
          ],
        },
        {
          id: 'swisstable-h1-h2-control-bytes',
          title: 'SwissTable Layout: H1 (57-Bit) + H2 (7-Bit) Control Metadata',
          subtitle:
            'Splitting a 64-bit hash into group index and 1-byte fingerprint tags packed into cache-aligned 16-byte control groups',
          tag: 'Mechanism · Metadata Packing',
          fragments: 2,
          takeaway:
            'SwissTable stores 1 byte of control metadata per slot: bit 7 distinguishes empty/deleted states from full slots holding a 7-bit H2 fingerprint tag.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BitField
                title="SwissTable 64-Bit Hash Partition (H1 + H2)"
                wordWidthLabel="64-bit hash output"
                segments={[
                  {
                    id: 'h1-bits',
                    bits: '63:7',
                    name: 'H1 (57-bit Group Index)',
                    value: 'hash >> 7',
                    widthWeight: 5.5,
                    tone: 'accent',
                    description:
                      'Selects the starting 16-slot group g = H1 & group_mask and drives triangular probing g + step*(step+1)/2 across groups.',
                    hardwareEffect:
                      'Single bitshift + mask; one group maps cleanly to 16 contiguous control bytes.',
                  },
                  {
                    id: 'h2-bits',
                    bits: '6:0',
                    name: 'H2 (7-bit Tag)',
                    value: 'hash & 0x7F',
                    widthWeight: 1.5,
                    tone: 'ok',
                    description:
                      '7-bit fingerprint stored in ctrl[i] (0x00..0x7F, high bit = 0). Matches only 1 in 128 unrelated full slots!',
                    hardwareEffect:
                      'Broadcast via _mm_set1_epi8(h2) across 16 bytes for parallel comparison.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Control Byte Encodings (ctrl[i] ∈ int8_t)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>0x00..0x7F</code> (high bit <code>0</code>): <strong>FULL</strong> slot
                      holding 7-bit <code>H2</code>.<br />
                      <code>0x80 (-128)</code>: <strong>EMPTY</strong> ·{' '}
                      <code>0xFE (-2)</code>: <strong>DELETED</strong> ·{' '}
                      <code>0xFF (-1)</code>: <strong>SENTINEL</strong> (end of table for
                      iteration).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why 87.5% Load Factor (7/8) Works Smoothly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With 14 of 16 slots full on average (<code>14/16 = 87.5%</code>), false{' '}
                      <code>H2</code> collisions happen at rate <code>14 / 128 ≈ 0.11</code> per
                      group, and a single 16-byte SIMD check skips all 14–16 non-matching keys at
                      once!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the clever signed-byte encoding of <code>ctrl[i]</code>: every{' '}
                <code>FULL</code> slot has high bit <code>0</code> (non-negative in{' '}
                <code>int8_t</code>), while every non-full state (<code>EMPTY = -128</code>,{' '}
                <code>DELETED = -2</code>, <code>SENTINEL = -1</code>) has high bit <code>1</code>{' '}
                (negative).
              </p>
              <ul>
                <li>
                  <strong>1-Instruction Full-vs-Empty Filter:</strong> Checking which slots in a
                  16-slot group are occupied during iteration or rehashing is literally{' '}
                  <code>_mm_movemask_epi8(grp)</code>—because SSE2 <code>movemask</code> extracts
                  the sign bit (bit 7) of each byte directly!
                </li>
                <li>
                  <strong>Cache Density:</strong> 16 control bytes fit inside a quarter of one
                  64-byte cache line; 64 control bytes fit inside ONE cache line. You inspect 16
                  entries without touching a single byte of the <code>(key, value)</code> slot
                  array unless <code>H2</code> matches!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Designing a Fast, Efficient, Cache-friendly Hash Table, Step by Step',
              authors: 'Matt Kulukundis',
              venue: 'CppCon 2017 (Google Abseil SwissTable)',
              year: 2017,
              note: 'Introduces H1/H2 control bytes, 16-byte SSE2 group probing, and 7/8 load factor.',
            },
          ],
        },
        {
          id: 'swisstable-simd-group-probe',
          title: 'SwissTable 16-Byte SIMD Probing & Smart Tombstone Avoidance',
          subtitle:
            'Parallel group matching via Streaming SIMD Extensions 2 (SSE2) / ARM NEON and why erase() skips tombstones whenever EMPTY exists in the group',
          tag: 'Mechanism · SIMD Group Probe',
          fragments: 2,
          takeaway:
            'SSE2 _mm_cmpeq_epi8 + _mm_movemask_epi8 tests 16 H2 tags in one cycle, while erase() writes EMPTY (0x80) instead of DELETED (0xFE) whenever the group already has an EMPTY slot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SwissTableControlGroupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SSE2 / ARM NEON Bitmask Extraction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On x86-64, <strong>Streaming SIMD Extensions 2 (SSE2)</strong> computes{' '}
                      <code>_mm_movemask_epi8(_mm_cmpeq_epi8(grp, h2))</code> to get a 16-bit mask,
                      iterated via <strong>Trailing Zero Count (TZCNT)</strong>. On{' '}
                      <strong>ARM Advanced SIMD (NEON)</strong> (no native movemask), a 64-bit
                      8-byte group uses <code>vceq</code> + <code>vshrn_n_u16(..., 4)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Tombstones: When erase() Writes 0x80 vs. 0xFE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If group <code>g</code> already contains at least one <code>EMPTY (0x80)</code>{' '}
                      byte, no key ever overflowed past <code>g</code>—so <code>erase()</code>{' '}
                      writes <code>EMPTY (0x80)</code> directly! It writes <code>DELETED (0xFE)</code>{' '}
                      only if all 16 slots were non-empty.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why this smart tombstone rule is so impactful in real workloads: at 87.5% max
                load factor, most groups still contain 1–3 <code>EMPTY</code> bytes, meaning most
                deletions leave <strong>zero tombstones</strong> behind!
              </p>
              <ul>
                <li>
                  <strong>Tombstone Reclaim on Insert:</strong> Both <code>EMPTY (0x80)</code> and{' '}
                  <code>DELETED (0xFE)</code> slots are reusable by <code>insert()</code>, but{' '}
                  <code>find()</code> only stops on <code>EMPTY</code>. If tombstones ever grow
                  above a threshold, SwissTable runs an in-place rehash (converting{' '}
                  <code>DELETED</code> back to <code>EMPTY</code>) without allocating a larger
                  table.
                </li>
                <li>
                  <strong>16-Byte Mirror Tail:</strong> Abseil appends a 16-byte mirror of{' '}
                  <code>ctrl[0..15]</code> right after the sentinel byte so unaligned 16-byte SIMD
                  loads starting at any index never read out of bounds or need wrap-around masking!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Abseil Swiss Tables Documentation & raw_hash_set.h',
              authors: 'Google Abseil Authors',
              venue: 'Abseil C++ Common Libraries',
              year: 2024,
              note: 'Documents SSE2/NEON group matching, cloned tail control bytes, and tombstone-free erase.',
            },
          ],
        },
        {
          id: 'swisstable-probe-code-walkthrough',
          title: 'SwissTable Lookup Loop in C / SSE2 Intrinsics',
          subtitle:
            'Tracing group load, parallel H2 broadcast compare, TZCNT + BLSR candidate iteration, and EMPTY early exit',
          tag: 'Mechanism · Reference Code',
          fragments: 0,
          takeaway:
            'A 15-line SSE2 loop tests 16 H2 tags per step, jumps straight to matching indices via ctz/BLSR, and terminates on any EMPTY (0x80) byte.',
          visual: (
            <CodeWalkthrough
              title="SwissTable Lookup with 16-Byte SSE2 Control-Group Probing"
              filename="swiss_find.c"
              language="c"
              code={SWISSTABLE_SSE2_CODE}
              steps={[
                {
                  title: 'Select Group via H1 & Broadcast H2',
                  lines: [7, 8, 9, 10],
                  tag: 'Setup',
                  explanation:
                    'H1 selects the starting 16-slot group; _mm_set1_epi8(h2) replicates the 7-bit H2 tag across all 16 lanes of a 128-bit XMM register.',
                },
                {
                  title: 'Parallel 16-Byte Compare + Movemask',
                  lines: [13, 14],
                  tag: '1-Cycle SIMD',
                  explanation:
                    '_mm_loadu_si128 loads 16 control bytes; _mm_cmpeq_epi8 + _mm_movemask_epi8 produces a 16-bit mask where bit i = 1 iff ctrl[g*16 + i] == h2.',
                },
                {
                  title: 'TZCNT + BLSR Candidate Slot Loop',
                  lines: [15, 16, 17, 18, 19, 20],
                  tag: 'Exact Key Check',
                  explanation:
                    '__builtin_ctz(match) visits only set bits without scanning non-matching slots; match &= match - 1 clears the lowest set bit. True hits return immediately.',
                },
                {
                  title: 'EMPTY (0x80) Termination vs. Triangular Step',
                  lines: [21, 22, 23, 24, 25],
                  tag: 'Miss Proof',
                  explanation:
                    'If any lane in the 16-byte group equals 0x80 (EMPTY), insertion could not have overflowed past this group—proving target is absent. Otherwise advance by triangular step.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why triangular probing <code>g = (g + step) &amp; group_mask</code> (which visits{' '}
                <code>g + 0, g + 1, g + 3, g + 6, ...</code>)? Because for any power-of-two number
                of groups <code>2^k</code>, triangular numbers visit <em>every</em> group in{' '}
                <code>[0, 2^k)</code> exactly once before repeating—guaranteeing termination
                without quadratic prime-table modulo!
              </p>
              <Callout kind="invariant" title="Rust hashbrown Uses the Exact Same Engine">
                Since Rust 1.36, <code>std::collections::HashMap</code> wraps{' '}
                <code>hashbrown</code>, a pure-Rust port of Abseil SwissTable using SSE2 on x86-64,
                NEON on AArch64, and portable SWAR (SIMD Within A Register) fallbacks elsewhere.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-swisstable-simd-tombstone',
          title: 'Diagnostic Check: SwissTable H2 Probing & Tombstone Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'SwissTable only dereferences data slots whose H2 tag matches (bits in movemask), and erase() writes EMPTY (0x80) instead of DELETED (0xFE) whenever the group already has an EMPTY slot.',
          visual: (
            <CheckQuestion
              scenario="A SwissTable 16-slot group g holds 14 FULL keys, 1 DELETED (0xFE) slot, and 1 EMPTY (0x80) slot. You call erase(k) on one of the 14 FULL keys in group g."
              prompt="What control byte does erase(k) write into k’s control slot, and how many data slots does a subsequent find(absent) read if H2 matches 0 bytes in group g?"
              options={[
                {
                  id: 'a',
                  label: 'Writes EMPTY (0x80) because group g has an EMPTY byte; find(absent) reads 0 data slots',
                  detail: 'An existing 0x80 proves no key overflowed past g; H2 mask 0 skips all slots.',
                },
                {
                  id: 'b',
                  label: 'Writes DELETED (0xFE) to preserve the probe chain; find(absent) reads 14 data slots',
                  detail: 'Any non-empty group must preserve tombstones and verify full keys on misses.',
                },
                {
                  id: 'c',
                  label: 'Writes SENTINEL (0xFF) to trigger group compaction; find(absent) reads 1 data slot',
                  detail: 'Tombstones convert to sentinels so triangular probing restarts at group g+1.',
                },
                {
                  id: 'd',
                  label: 'Writes EMPTY (0x80) after shifting keys backward; find(absent) reads 2 data slots',
                  detail: 'SwissTable relies on Robin Hood backward-shift to close holes on deletion.',
                },
              ]}
              correctId="a"
              explanation="Because group g already has at least one EMPTY (0x80) byte, no inserted key ever overflowed past group g during triangular probing. Therefore erase(k) safely writes EMPTY (0x80) instead of DELETED (0xFE), avoiding tombstone accumulation! When find(absent) checks group g with H2 match mask = 0 and detects 0x80 via MatchEmpty(), it terminates immediately with 0 data-slot reads."
            />
          ),
          notes: (
            <p>
              Only when all 16 control bytes in group <code>g</code> are non-empty (meaning inserts
              might have overflowed to group <code>g + 1</code>) does <code>erase()</code> write{' '}
              <code>DELETED (0xFE)</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
