import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-nasm';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-sql';
import { ChevronLeft, ChevronRight, Code2 } from 'lucide-react';

export interface CodeStep {
  title: string;
  lines: number[]; // 1-indexed inclusive line numbers
  explanation: string;
  tag?: string;
}

export function CodeWalkthrough({
  title,
  filename,
  language = 'c',
  code,
  steps,
}: {
  title: string;
  filename?: string;
  language?: 'c' | 'nasm' | 'rust' | 'bash' | 'python' | 'sql';
  code: string;
  steps: CodeStep[];
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = steps[stepIdx] ?? steps[0];

  const highlightedLines = useMemo(() => {
    const grammar = Prism.languages[language] ?? Prism.languages.clike;
    const rawLines = code.replace(/\n$/, '').split('\n');
    return rawLines.map((line) => {
      if (!line.trim()) return '&nbsp;';
      return Prism.highlight(line, grammar, language);
    });
  }, [code, language]);

  const activeSet = useMemo(() => new Set(current?.lines ?? []), [current]);

  const findStepForLine = (lineNum: number) =>
    steps.findIndex((s) => s.lines.includes(lineNum));

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <Code2 size={15} />
          <span>{title}</span>
        </div>
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {stepIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="code-walkthrough-grid">
        <div className="code-frame">
          <div className="code-frame-bar">
            <span>{filename ?? `snippet.${language}`}</span>
            <span>{language.toUpperCase()} · click highlighted lines to jump</span>
          </div>
          <div className="code-lines">
            {highlightedLines.map((html, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = activeSet.has(lineNum);
              const linkedStep = findStepForLine(lineNum);
              return (
                <div
                  key={lineNum}
                  className={`code-line ${isHighlighted ? 'highlighted' : ''} ${
                    linkedStep >= 0 ? 'clickable' : ''
                  }`}
                  onClick={() => {
                    if (linkedStep >= 0) setStepIdx(linkedStep);
                  }}
                >
                  <span className="code-ln">{lineNum}</span>
                  <span
                    className="code-src"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="code-explain-panel">
          <div className="code-step-badge">
            STEP {stepIdx + 1} OF {steps.length}
            {current?.tag ? ` · ${current.tag}` : ''}
          </div>
          <h4 className="code-step-title">{current?.title}</h4>
          <p className="code-step-body">{current?.explanation}</p>

          <div className="code-step-list">
            {steps.map((s, idx) => (
              <button
                key={`${s.title}-${idx}`}
                type="button"
                className={`code-step-item ${idx === stepIdx ? 'active' : ''}`}
                onClick={() => setStepIdx(idx)}
              >
                <span className="mono" style={{ opacity: 0.65, fontSize: '0.73rem' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{s.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
