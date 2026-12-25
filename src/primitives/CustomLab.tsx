import type { ReactNode } from 'react';
import { Sliders } from 'lucide-react';

export function CustomLab({
  title,
  badge = 'Interactive Lab',
  actions,
  children,
}: {
  title: string;
  badge?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="prim-shell lab-card">
      <div className="prim-header">
        <div className="prim-title">
          <Sliders size={15} />
          <span>{title}</span>
          <span className="status-pill status-pill--pilot">{badge}</span>
        </div>
        {actions && <div className="prim-controls">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
