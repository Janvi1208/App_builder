import { cn } from '@/lib/utils';
import type { NodeStatus } from '@/types';

interface StatusBadgeProps {
  status: NodeStatus;
  className?: string;
}

const statusConfig: Record<NodeStatus, { label: string; className: string }> = {
  Healthy: {
    label: 'Healthy',
    className: 'bg-green-500/20 text-green-400 border border-green-500/30',
  },
  Degraded: {
    label: 'Degraded',
    className: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  },
  Down: {
    label: 'Down',
    className: 'bg-red-500/20 text-red-400 border border-red-500/30',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}
