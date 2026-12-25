import type { ReactNode } from 'react';
import { AlertTriangle, Cpu, FlaskConical, ShieldCheck } from 'lucide-react';

export type CalloutKind = 'invariant' | 'production' | 'pitfall' | 'research';

const ICONS = {
  invariant: ShieldCheck,
  production: Cpu,
  pitfall: AlertTriangle,
  research: FlaskConical,
};

const DEFAULT_TITLES: Record<CalloutKind, string> = {
  invariant: 'Core Invariant',
  production: 'Production Implementation',
  pitfall: 'Production Failure Mode',
  research: 'Research & State of the Art',
};

export function Callout({
  kind,
  title,
  children,
}: {
  kind: CalloutKind;
  title?: string;
  children: ReactNode;
}) {
  const Icon = ICONS[kind];
  return (
    <aside className={`callout callout--${kind}`}>
      <div className="callout-title">
        <Icon size={14} />
        <span>{title ?? DEFAULT_TITLES[kind]}</span>
      </div>
      <div>{children}</div>
    </aside>
  );
}
