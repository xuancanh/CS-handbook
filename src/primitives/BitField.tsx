import { useState } from 'react';
import { Binary } from 'lucide-react';

export interface BitSegment {
  id: string;
  bits: string; // e.g. "63", "51:12", "0"
  name: string;
  value?: string;
  widthWeight?: number; // relative visual flex weight
  tone?: 'default' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
  description: string;
  hardwareEffect?: string;
}

export function BitField({
  title,
  wordWidthLabel = '64-bit word',
  segments,
  defaultSelectedId,
}: {
  title: string;
  wordWidthLabel?: string;
  segments: BitSegment[];
  defaultSelectedId?: string;
}) {
  const [selectedId, setSelectedId] = useState(
    defaultSelectedId ?? segments[0]?.id ?? ''
  );
  const selected = segments.find((s) => s.id === selectedId) ?? segments[0];

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <Binary size={15} />
          <span>{title}</span>
        </div>
        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          {wordWidthLabel} · click any bit range to inspect
        </span>
      </div>

      <div className="bitfield-wrap">
        <div className="bitfield-bar" role="group" aria-label={title}>
          {segments.map((seg) => {
            const toneClass =
              seg.tone && seg.tone !== 'default' ? `bitfield-seg--${seg.tone}` : '';
            return (
              <button
                key={seg.id}
                type="button"
                className={`bitfield-seg ${toneClass} ${
                  selected?.id === seg.id ? 'selected' : ''
                }`}
                style={{ flex: seg.widthWeight ?? 1 }}
                onClick={() => setSelectedId(seg.id)}
              >
                <span className="bitfield-bits">[{seg.bits}]</span>
                <span className="bitfield-name">{seg.name}</span>
                {seg.value !== undefined && (
                  <span className="bitfield-val">{seg.value}</span>
                )}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="bitfield-inspector">
            <div style={{ flex: '1 1 320px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <strong className="mono">{selected.name}</strong>
                <span className="status-pill">bits [{selected.bits}]</span>
                {selected.value !== undefined && (
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)' }}>
                    value = {selected.value}
                  </span>
                )}
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>{selected.description}</div>
              {selected.hardwareEffect && (
                <div style={{ marginTop: '0.35rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <strong>Hardware effect:</strong> {selected.hardwareEffect}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
