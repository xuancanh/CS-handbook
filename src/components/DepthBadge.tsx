import { DEPTH_META, type DepthLevel } from '@/types/content';

export function DepthBadge({
  depth,
  short = false,
}: {
  depth: DepthLevel;
  short?: boolean;
}) {
  const meta = DEPTH_META[depth];
  return (
    <span className={`depth-badge depth-badge--${depth}`} title={meta.description}>
      {short ? meta.shortLabel : meta.label}
    </span>
  );
}
