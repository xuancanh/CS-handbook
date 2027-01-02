import { useMemo, useState } from 'react';
import { Code2, Cpu, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Mode = 'kolmogorov' | 'quine';

interface StringPreset {
  id: string;
  label: string;
  text: string;
  shortProg: string;
  shortBits: number;
  note: string;
}

const STRING_PRESETS: StringPreset[] = [
  {
    id: 'zeros',
    label: '100 zeros',
    text: '0'.repeat(100),
    shortProg: 'print("0"*100)',
    shortBits: 48,
    note: 'Extremely compressible: even as n grows to 1,000,000, K(0^n) grows only like log_2(n) + c.',
  },
  {
    id: 'pattern',
    label: 'Repeated 0110',
    text: '0110'.repeat(25),
    shortProg: 'print("0110"*25)',
    shortBits: 60,
    note: 'High algorithmic regularity: a tiny loop encodes all 100 bits.',
  },
  {
    id: 'pi-bits',
    label: 'First 100 bits of pi',
    text: '1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000',
    shortProg: 'print(pi_bits(100))',
    shortBits: 74,
    note: 'Looks statistically random (about 50% zeros), YET has tiny Kolmogorov complexity because a short formula computes pi.',
  },
  {
    id: 'incomp',
    label: 'Random-like 100 bits',
    text: '1011010011100010101101100100100111010010110101110010100011011101010011110001010101100111010011010010',
    shortProg: 'print("101101...10010")',
    shortBits: 108,
    note: 'Algorithmically random: no description beats printing the string literally (plus constant interpreter overhead c).',
  },
];

function computeSimpleRleBits(s: string): number {
  if (!s) return 0;
  let runs = 1;
  for (let i = 1; i < s.length; i += 1) {
    if (s[i] !== s[i - 1]) runs += 1;
  }
  return runs * Math.max(2, Math.ceil(Math.log2(s.length + 1)) + 1);
}

export function KolmogorovQuineDiagonalLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<Mode>('kolmogorov');
  const [nBits, setNBits] = useState(12);
  const [slackK, setSlackK] = useState(2);
  const [presetId, setPresetId] = useState(STRING_PRESETS[0].id);
  const [quineStep, setQuineStep] = useState(0);

  const preset = STRING_PRESETS.find((p) => p.id === presetId) ?? STRING_PRESETS[0];

  const countingStats = useMemo(() => {
    const totalStrings = 2 ** nBits;
    // Number of programs strictly shorter than nBits - slackK is sum_{i=0}^{m-1} 2^i = 2^m - 1
    const maxProgLen = Math.max(0, nBits - slackK);
    const shortPrograms = 2 ** maxProgLen - 1;
    const compressiblePct = Math.min(100, (shortPrograms / totalStrings) * 100);
    const incompressiblePct = 100 - compressiblePct;
    return { totalStrings, maxProgLen, shortPrograms, compressiblePct, incompressiblePct };
  }, [nBits, slackK]);

  const rleBits = computeSimpleRleBits(preset.text);
  const rawBits = preset.text.length;

  const quineSteps = [
    {
      title: 'Part A (Data-as-Code seed)',
      desc: 'Machine A outputs the description <B> of Part B, ignoring its input. Think of A as holding the template string.',
      code: 's = "s = %r\\nprint(s %% s)"',
      output: 'Outputs <B> verbatim onto the tape',
    },
    {
      title: 'Part B (Self-reproducing printer)',
      desc: 'Machine B reads <B> from the tape, computes q(<B>) — the machine that prints <B> — and concatenates q(<B>) with <B>.',
      code: 'print(s % s)',
      output: 'Substitutes quoted s into %r placeholder',
    },
    {
      title: 'Combined Machine SELF = AB',
      desc: 'Running A followed by B produces <A><B> = <SELF>: exact source text of the combined machine with zero external input!',
      code: 's = "s = %r\\nprint(s %% s)"\nprint(s % s)',
      output: 'Exact match: output === source code!',
    },
  ];

  const activeQuine = quineSteps[quineStep] ?? quineSteps[0];

  return (
    <CustomLab
      title="Kolmogorov Complexity & Kleene Quine Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'kolmogorov' ? 'active' : ''}`}
            onClick={() => setMode('kolmogorov')}
          >
            Incompressibility Bound
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'quine' ? 'active' : ''}`}
            onClick={() => setMode('quine')}
          >
            Kleene Quine Builder
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setNBits(12);
              setSlackK(2);
              setPresetId(STRING_PRESETS[0].id);
              setQuineStep(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'kolmogorov' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                String length n = {nBits} bits (2^{nBits} = {countingStats.totalStrings.toLocaleString()} strings)
              </div>
              <input
                type="range"
                min={4}
                max={20}
                value={nBits}
                onChange={(e) => setNBits(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="String length n in bits"
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Slide n up to watch the total binary string universe grow exponentially.
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Compression savings c = {slackK} bits (K(x) &lt; n - c)
              </div>
              <input
                type="range"
                min={1}
                max={Math.min(8, nBits - 1)}
                value={Math.min(slackK, nBits - 1)}
                onChange={(e) => setSlackK(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="Compression savings c in bits"
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Programs shorter than {countingStats.maxProgLen} bits total at most 2^{countingStats.maxProgLen} - 1 ={' '}
                {countingStats.shortPrograms.toLocaleString()}.
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Pigeonhole Share of All n-Bit Strings
            </div>
            <div
              style={{
                width: '100%',
                height: 28,
                borderRadius: 6,
                overflow: 'hidden',
                display: 'flex',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  width: `${Math.max(0.8, countingStats.compressiblePct)}%`,
                  background: 'var(--accent)',
                  transition: reducedMotion ? 'none' : 'width 200ms ease',
                }}
                title={`At most ${countingStats.compressiblePct.toFixed(2)}% compressible`}
              />
              <div
                style={{
                  flex: 1,
                  background: 'var(--ok)',
                }}
                title={`At least ${countingStats.incompressiblePct.toFixed(2)}% incompressible`}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.45rem', fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
                Compressible by &gt;= {slackK} bits: &lt; {countingStats.compressiblePct.toFixed(2)}% ({countingStats.shortPrograms.toLocaleString()})
              </span>
              <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                Incompressible: &gt; {countingStats.incompressiblePct.toFixed(2)}%
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {STRING_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${preset.id === p.id ? 'active' : ''}`}
                onClick={() => setPresetId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="panel-box" style={{ fontSize: '0.82rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.73rem' }}>Raw length |x|</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem' }}>{rawBits} bits</div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.73rem' }}>Toy RLE estimate</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--warn)' }}>{rleBits} bits</div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.73rem' }}>Upper bound on K(x)</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--accent)' }}>{preset.shortBits} bits</div>
              </div>
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', wordBreak: 'break-all', padding: '0.4rem 0.55rem', borderRadius: 6, background: 'var(--bg-code)' }}>
              x = {preset.text}
            </div>
            <div style={{ marginTop: '0.45rem', color: 'var(--text-secondary)' }}>
              <Cpu size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: '-2px' }} />
              Short generator: <span className="mono" style={{ color: 'var(--accent)' }}>{preset.shortProg}</span> — {preset.note}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {quineSteps.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                className={`step-pill ${quineStep === idx ? 'active' : ''}`}
                onClick={() => setQuineStep(idx)}
              >
                {idx + 1}. {s.title}
              </button>
            ))}
          </div>

          <div className="panel-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              <Code2 size={15} style={{ color: 'var(--accent)' }} />
              <span>{activeQuine.title}</span>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
              {activeQuine.desc}
            </div>
            <pre
              className="mono"
              style={{
                margin: 0,
                padding: '0.65rem 0.8rem',
                borderRadius: 6,
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
                fontSize: '0.8rem',
                overflowX: 'auto',
              }}
            >
              {activeQuine.code}
            </pre>
            <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.6rem', fontSize: '0.8rem' }}>
              <Sparkles size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: '-2px' }} />
              <strong>Tape / stdout:</strong> {activeQuine.output}
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Why does this avoid infinite regress? Part A treats the text of Part B as passive <strong>data</strong> (just characters). Part B applies the computable function <span className="mono">q</span> to reconstruct A&apos;s text from B&apos;s text, then emits <span className="mono">&lt;A&gt;&lt;B&gt;</span> without ever reading its own source from disk.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
