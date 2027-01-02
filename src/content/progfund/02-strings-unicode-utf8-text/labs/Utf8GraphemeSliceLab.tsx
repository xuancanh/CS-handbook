import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, RotateCcw, Scissors, Type } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface PresetStr {
  id: string;
  label: string;
  text: string;
  note: string;
}

const PRESETS: PresetStr[] = [
  {
    id: 'cafe_nfc',
    label: 'café (NFC)',
    text: 'caf\u00E9',
    note: 'Precomposed é = single code point U+00E9 (2 UTF-8 bytes: C3 A9). Total: 5 bytes, 4 UTF-16 units, 4 code points, 4 graphemes.',
  },
  {
    id: 'cafe_nfd',
    label: 'cafe\u0301 (NFD)',
    text: 'cafe\u0301',
    note: 'Decomposed e + combining acute U+0301! Looks IDENTICAL to NFC café, yet has 6 UTF-8 bytes, 5 UTF-16 units, 5 code points, and 4 graphemes.',
  },
  {
    id: 'wave',
    label: '👋🏽 (Skin tone)',
    text: 'Hi \uD83D\uDC4B\uD83C\uDFFD!',
    note: 'One visible hand emoji is TWO scalar values (waving hand + medium skin tone modifier), 4 UTF-16 code units, and 8 UTF-8 bytes!',
  },
  {
    id: 'family',
    label: '👨\u200D👩\u200D👧\u200D👦 (ZWJ)',
    text: '👨\u200D👩\u200D👧\u200D👦',
    note: 'One visible family emoji joins 4 people with 3 Zero-Width Joiners (U+200D): 25 UTF-8 bytes, 11 UTF-16 units, 7 code points, 1 grapheme!',
  },
  {
    id: 'jp',
    label: '日本語',
    text: '日本語',
    note: 'Each CJK ideograph takes 3 UTF-8 bytes and 1 UTF-16 code unit: 9 bytes, 3 UTF-16 units, 3 code points, 3 graphemes.',
  },
  {
    id: 'ligature',
    label: 'ﬁle (NFKC)',
    text: '\uFB01le',
    note: 'U+FB01 is the Latin small ligature fi. NFC leaves it untouched, while NFKC normalizes it to ASCII "file" — vital for security checks!',
  },
];

function getGraphemes(str: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegCtor = (Intl as unknown as {
      Segmenter: new (loc?: string, opts?: { granularity: 'grapheme' }) => {
        segment(input: string): Iterable<{ segment: string }>;
      };
    }).Segmenter;
    const seg = new SegCtor('en', { granularity: 'grapheme' });
    return Array.from(seg.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

function byteClassTone(b: number): { bg: string; bd: string; fg: string; role: string } {
  if ((b & 0x80) === 0) return { bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)', role: '1B ASCII' };
  if ((b & 0xe0) === 0xc0) return { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)', role: '2B lead' };
  if ((b & 0xf0) === 0xe0) return { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)', role: '3B lead' };
  if ((b & 0xf8) === 0xf0) return { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)', role: '4B lead' };
  return { bg: 'var(--bg-subtle)', bd: 'var(--border-strong)', fg: 'var(--text-muted)', role: 'cont 10' };
}

function isUtf8Boundary(bytes: Uint8Array, idx: number): boolean {
  if (idx <= 0 || idx >= bytes.length) return true;
  return (bytes[idx] & 0xc0) !== 0x80;
}

function isUtf16Boundary(str: string, idx: number): boolean {
  if (idx <= 0 || idx >= str.length) return true;
  const code = str.charCodeAt(idx);
  return !(code >= 0xdc00 && code <= 0xdfff);
}

export function Utf8GraphemeSliceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState('family');
  const [customText, setCustomText] = useState(PRESETS[3].text);
  const [sliceLen, setSliceLen] = useState(4);
  const [sliceMode, setSliceMode] = useState<'byte' | 'utf16' | 'codepoint' | 'grapheme'>('byte');
  const panelRef = useRef<HTMLDivElement>(null);

  const encoder = useMemo(() => new TextEncoder(), []);
  const decoder = useMemo(() => new TextDecoder('utf-8', { fatal: false }), []);

  const analysis = useMemo(() => {
    const bytes = encoder.encode(customText);
    const codePoints = Array.from(customText);
    const graphemes = getGraphemes(customText);
    const utf16Units = Array.from({ length: customText.length }, (_, i) => customText.charCodeAt(i));
    const nfc = customText.normalize('NFC');
    const nfkc = customText.normalize('NFKC');
    return { bytes, codePoints, graphemes, utf16Units, nfc, nfkc };
  }, [customText, encoder]);

  const maxSlice = useMemo(() => {
    if (sliceMode === 'byte') return Math.max(1, analysis.bytes.length);
    if (sliceMode === 'utf16') return Math.max(1, analysis.utf16Units.length);
    if (sliceMode === 'codepoint') return Math.max(1, analysis.codePoints.length);
    return Math.max(1, analysis.graphemes.length);
  }, [analysis, sliceMode]);

  const clampedSlice = Math.min(sliceLen, maxSlice);

  const sliceOutcome = useMemo(() => {
    if (sliceMode === 'byte') {
      const ok = isUtf8Boundary(analysis.bytes, clampedSlice);
      const sliced = decoder.decode(analysis.bytes.slice(0, clampedSlice));
      return {
        ok,
        text: sliced,
        warning: ok
          ? 'Valid UTF-8 boundary (may still split a grapheme cluster!).'
          : 'PANIC in Rust! Byte index splits a multi-byte UTF-8 sequence (lands on continuation byte 10xxxxxx) → produces U+FFFD replacement.',
      };
    }
    if (sliceMode === 'utf16') {
      const ok = isUtf16Boundary(customText, clampedSlice);
      const sliced = customText.slice(0, clampedSlice);
      return {
        ok,
        text: sliced,
        warning: ok
          ? 'Valid UTF-16 boundary (may still split a ZWJ or combining mark!).'
          : 'LONE SURROGATE! JS/Java .slice() cut a surrogate pair in half, producing an invalid lone UTF-16 code unit.',
      };
    }
    if (sliceMode === 'codepoint') {
      const sliced = analysis.codePoints.slice(0, clampedSlice).join('');
      const brokenGrapheme = getGraphemes(sliced).join('') !== sliced || (clampedSlice < analysis.codePoints.length && analysis.graphemes.length < analysis.codePoints.length);
      return {
        ok: !brokenGrapheme,
        text: sliced,
        warning: brokenGrapheme
          ? 'Valid UTF-8, yet may split a human-visible grapheme (e.g. skin-tone modifier or combining accent detached!).'
          : 'Clean scalar-value slice.',
      };
    }
    return {
      ok: true,
      text: analysis.graphemes.slice(0, clampedSlice).join(''),
      warning: 'Safe grapheme-cluster truncation! Preserves combining marks, skin tones, and ZWJ emoji.',
    };
  }, [analysis, clampedSlice, customText, decoder, sliceMode]);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.72, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [presetId, sliceMode, reducedMotion]);

  const applyPreset = (p: PresetStr) => {
    setPresetId(p.id);
    setCustomText(p.text);
    setSliceLen(p.id === 'family' ? 4 : 3);
  };

  const activePreset = PRESETS.find((p) => p.id === presetId);

  return (
    <CustomLab
      title="UTF-8, UTF-16, Code Points & Grapheme Slice Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={() => applyPreset(PRESETS[3])}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`step-pill ${presetId === p.id ? 'active' : ''}`}
            onClick={() => applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Type size={14} style={{ color: 'var(--text-muted)' }} />
        <input
          type="text"
          value={customText}
          onChange={(e) => {
            setPresetId('custom');
            setCustomText(e.target.value);
          }}
          aria-label="Custom Unicode input text"
          style={{
            flex: '1 1 220px',
            padding: '0.4rem 0.65rem',
            borderRadius: 'var(--radius-xs)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-elevated)',
            color: 'var(--text)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.92rem',
          }}
        />
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setPresetId('cafe_nfc');
            setCustomText('caf\u00E9');
          }}
        >
          Compare café NFC
        </button>
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setPresetId('cafe_nfd');
            setCustomText('cafe\u0301');
          }}
        >
          Compare cafe&#x0301; NFD
        </button>
      </div>

      {activePreset && (
        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {activePreset.note}
        </p>
      )}

      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Four counts strip */}
        <div className="lab-grid-4">
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>UTF-8 Bytes</div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
              {analysis.bytes.length}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>UTF-16 Units (.length)</div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--warn)' }}>
              {analysis.utf16Units.length}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Code Points (Scalars)</div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--purple)' }}>
              {analysis.codePoints.length}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Grapheme Clusters</div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ok)' }}>
              {analysis.graphemes.length}
            </div>
          </div>
        </div>

        {/* Byte tape */}
        <div className="panel-box">
          <p className="panel-box-title">UTF-8 Byte Sequence (Hex + Role)</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            {Array.from(analysis.bytes).map((b, i) => {
              const tone = byteClassTone(b);
              const insideSlice = sliceMode === 'byte' && i < clampedSlice;
              return (
                <div
                  key={i}
                  style={{
                    padding: '0.28rem 0.42rem',
                    borderRadius: 5,
                    border: `1.5px solid ${insideSlice ? 'var(--accent)' : tone.bd}`,
                    background: tone.bg,
                    opacity: sliceMode === 'byte' && i >= clampedSlice ? 0.38 : 1,
                    textAlign: 'center',
                    minWidth: 44,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: tone.fg }}>
                    {b.toString(16).toUpperCase().padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)' }}>{tone.role}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Code points + Graphemes */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <p className="panel-box-title">Code Points (Scalar Values)</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {analysis.codePoints.map((cp, i) => {
                const hex = 'U+' + (cp.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, '0');
                return (
                  <span
                    key={i}
                    className="mono"
                    style={{
                      padding: '0.2rem 0.45rem',
                      borderRadius: 5,
                      background: 'var(--purple-soft)',
                      border: '1px solid var(--purple-border)',
                      fontSize: '0.74rem',
                    }}
                  >
                    {cp === '\u200D' ? 'ZWJ' : cp} {hex}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="panel-box">
            <p className="panel-box-title">Normalization Check</p>
            <div className="kv-list">
              <div className="kv-row">
                <span>Raw === NFC</span>
                <strong className="mono">{customText === analysis.nfc ? 'true' : 'false'} ({encoder.encode(analysis.nfc).length}B)</strong>
              </div>
              <div className="kv-row">
                <span>Raw === NFKC</span>
                <strong className="mono">{customText === analysis.nfkc ? 'true' : 'false'} (&quot;{analysis.nfkc}&quot;)</strong>
              </div>
              <div className="kv-row">
                <span>NFC bytes</span>
                <span className="mono" style={{ fontSize: '0.72rem' }}>
                  {Array.from(encoder.encode(analysis.nfc)).slice(0, 8).map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')}
                  {encoder.encode(analysis.nfc).length > 8 ? ' …' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Slicer */}
        <div className={`lab-banner ${sliceOutcome.ok ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 650 }}>
              <Scissors size={14} />
              <span>Slice [0..{clampedSlice}] by {sliceMode}:</span>
              <span className="mono" style={{ padding: '0.1rem 0.45rem', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                &quot;{sliceOutcome.text}&quot;
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {sliceOutcome.ok ? (
                <CheckCircle2 size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              ) : (
                <AlertTriangle size={14} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              )}
              <span>{sliceOutcome.warning}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: 230 }}>
            <div className="prim-controls">
              {(['byte', 'utf16', 'codepoint', 'grapheme'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${sliceMode === m ? 'active' : ''}`}
                  onClick={() => setSliceMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
            <input
              type="range"
              min={1}
              max={maxSlice}
              value={clampedSlice}
              onChange={(e) => setSliceLen(Number(e.target.value))}
              aria-label="Slice length"
            />
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
