import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { Fragment } from '@/primitives';

function BltArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Byte Latent Transformer architecture: raw UTF-8 bytes pass through a Local Encoder, Entropy-Based Dynamic Patcher, Global Latent Transformer, and Local Decoder"
    >
      <defs>
        <marker id="bltArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Bytes */}
      <rect x="24" y="190" width="712" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="380" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Raw UTF-8 Byte Stream (0..255) + Hash N-gram Embeddings (no static BPE vocab!)
      </text>
      <text x="380" y="225" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [T][h][e][ ][c][a][p][i][t][a][l][ ][o][f][ ][F][r][a][n][c][e]
      </text>

      {/* Local Encoder */}
      <rect x="24" y="128" width="210" height="44" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="129" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        1. Local Byte Encoder
      </text>
      <text x="129" y="163" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Lightweight causal attn + cross-attn
      </text>

      {/* Entropy Patcher */}
      <rect x="262" y="128" width="236" height="44" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="380" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Entropy-Based Dynamic Patcher
      </text>
      <text x="380" y="163" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Split patch whenever byte entropy H(b_t) &gt; θ
      </text>

      {/* Global Latent Transformer */}
      <rect x="190" y="18" width="380" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="380" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        3. Global Latent Transformer (Over Patches)
      </text>
      <text x="380" y="60" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Allocates heavy FLOPs only at unpredictable boundaries (not predictable stems!)
      </text>

      {/* Local Decoder */}
      <rect x="526" y="128" width="210" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="631" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        4. Local Byte Decoder
      </text>
      <text x="631" y="163" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Predicts next UTF-8 byte auto-regressively
      </text>

      {/* Arrows */}
      <line x1="129" y1="190" x2="129" y2="174" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bltArr)" />
      <line x1="234" y1="150" x2="260" y2="150" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bltArr)" />
      <line x1="380" y1="128" x2="380" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bltArr)" />
      <path d="M 505 76 L 605 126" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bltArr)" />
      <line x1="631" y1="172" x2="631" y2="188" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bltArr)" />
    </svg>
  );
}

export const tokenizerFreeAndBltTopic: Topic = {
  id: 'tokenizer-free-and-blt',
  number: '2.3',
  title: 'Tokenizer-Free Architectures & Byte Latent Transformers (BLT)',
  summary:
    'Eliminate static subword vocabularies via byte-level modeling: from CANINE and ByT5 to entropy-patched Byte Latent Transformers (BLT).',
  status: 'ready',
  sections: [
    {
      id: 'canine-byt5-to-blt',
      number: '2.3.1',
      title: 'From CANINE / ByT5 to Byte Latent Transformers (BLT)',
      depth: 'sota',
      summary:
        'How dynamic entropy-based byte patching matches or beats BPE scaling while unlocking typo, code, and cross-script robustness.',
      terms: [
        'tokenizer-free LM',
        'ByT5',
        'Byte Latent Transformer (BLT)',
        'entropy-based patching',
        'hash n-gram embeddings',
      ],
      slides: [
        {
          id: 'blt-motivation',
          title: 'Can We Delete the Tokenizer Completely?',
          subtitle: 'Why early byte models (ByT5, CANINE) were too slow, and how dynamic patching fixes compute scaling.',
          tag: 'Frontier',
          fragments: 2,
          takeaway: 'Early byte models spent equal FLOPs on predictable mid-word letters and hard word transitions; BLT allocates global Transformer compute dynamically by byte entropy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Why Tokenizer-Free Matters
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Static BPE freezes vocabulary boundaries before training begins, creating glitch tokens, regex quirks,
                  character-counting blindness, and cross-script inequity. Yet raw byte Transformers like{' '}
                  <strong>ByT5</strong> (Xue et al., 2022) and <strong>CANINE</strong> (Clark et al., 2022) suffered a
                  4×–5× sequence-length penalty, burning massive FLOPs predicting obvious letters like{' '}
                  <span className="mono">n</span> after <span className="mono">informatio-</span>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Fixed Stride Patching (MegaByte)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Groups every fixed <span className="mono">P = 4</span> bytes into one patch. Fast, but aligns
                      blindly across spaces and words (<span className="mono">[&ldquo;e ca&rdquo;], [&ldquo;pita&rdquo;]</span>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Entropy-Based Patching (BLT, Meta 2024/2025)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A tiny auxiliary byte LM measures next-byte Shannon entropy <span className="mono">H(b_t)</span>.
                      Low-entropy deterministic runs merge into long patches; high-entropy decision points open new
                      patches dynamically!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of BLT as computing <strong>adaptive token boundaries on the fly using information theory</strong>{' '}
              rather than freezing a static lookup dictionary before pretraining.
            </p>
          ),
        },
        {
          id: 'blt-architecture-diagram',
          title: 'Inside Byte Latent Transformers (BLT)',
          subtitle: 'Local Byte Encoder → Dynamic Entropy Patcher → Global Latent Transformer → Local Byte Decoder.',
          tag: 'Architecture',
          takeaway: 'BLT matches Llama-3 BPE quality at 8B scale while cutting inference FLOPs by up to 50% on long predictable spans and smashing character-manipulation tasks.',
          visual: <BltArchitectureSvg />,
          notes: (
            <>
              <p>
                Walk through the 4 stages of Pagnoni et al. (2024/2025):
              </p>
              <ol>
                <li>
                  <strong>Local Encoder:</strong> Embeds raw bytes augmented with{' '}
                  <strong>hash n-gram embeddings</strong> (3- to 8-byte sliding windows hashed into a compact table) so
                  local byte patterns are immediately recognizable before any global attention runs.
                </li>
                <li>
                  <strong>Dynamic Patcher:</strong> Pools bytes inside each entropy-bounded span into a single{' '}
                  <em>patch vector</em> via cross-attention.
                </li>
                <li>
                  <strong>Global Latent Transformer:</strong> Holds ~85–90% of model parameters and operates strictly on
                  the compressed sequence of patches (typically averaging 4.5–6 bytes per patch, matching BPE compression!).
                </li>
                <li>
                  <strong>Local Decoder:</strong> Cross-attends from byte queries back to the global patch representations
                  to emit raw UTF-8 bytes autoregressively.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Byte Latent Transformer: Patches Scale Better Than Tokens',
              authors: 'Artidoro Pagnoni, Ram Pasunuru, Pedro Rodriguez, Luke Zettlemoyer, et al.',
              venue: 'Meta FAIR (arXiv:2412.09871)',
              year: 2024,
              note: 'Demonstrated parity/gains over BPE at 8B scale with dynamic entropy-based byte patching.',
            },
          ],
        },
        {
          id: 'blt-worked-entropy-trace',
          title: 'Worked Trace & Staff Engineering Tradeoffs for BLT',
          subtitle: 'How entropy thresholds split "The capital of France" vs. production latency tradeoffs.',
          tag: 'SOTA Triage',
          takeaway: 'BLT shines on noisy text, character-level manipulation, and long-tail scripts, while static BPE remains simpler for fixed speculative/KV-cache serving today.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Dynamic Entropy Patching Trace on &ldquo;The capital of Pa...&rdquo;</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.79rem' }}>
                  {[
                    { p: 'The ', h: 'High H after space → split', tone: 'accent' },
                    { p: 'capital ', h: 'p/i/t/a/l very predictable (low H) → 1 patch!', tone: 'ok' },
                    { p: 'of ', h: 'Short high-freq word → 1 patch', tone: 'ok' },
                    { p: 'Pa', h: 'High H at proper-noun start → split!', tone: 'warn' },
                    { p: 'ris', h: 'Low H completion → 1 patch', tone: 'ok' },
                  ].map((item) => (
                    <div
                      key={item.p}
                      style={{
                        padding: '0.35rem 0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid var(--${item.tone}-border)`,
                        background: `var(--${item.tone}-soft)`,
                      }}
                    >
                      <div className="mono" style={{ fontWeight: 700, color: `var(--${item.tone})` }}>
                        [{item.p}]
                      </div>
                      <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>{item.h}</div>
                    </div>
                  ))}
                </div>
              </div>

              <Callout kind="production" title="Staff Triage: When Static BPE Still Wins vs. BLT">
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>Why static BPE still dominates serving today:</strong> Predictable 1-token-per-forward-pass
                    decoding, trivial KV-cache alignment, and no auxiliary entropy model + hash n-gram table RAM
                    overhead.
                  </li>
                  <li>
                    <strong>Where BLT wins:</strong> Code/log synthesis with weird whitespace, character-exact tasks
                    (spelling, PII redaction, base64), and truly balanced multilingual training without token-tax
                    penalties.
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              With tokenization understood from UTF-8 bytes up to dynamic BLT patches, Chapter 3 turns tokens into
              geometric vectors—exploring distributional semantics, Word2Vec, anisotropy traps, and Matryoshka dense
              embeddings.
            </p>
          ),
        },
      ],
    },
  ],
};
