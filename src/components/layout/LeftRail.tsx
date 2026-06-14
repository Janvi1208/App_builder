import { GitBranch, Activity, Database, Settings, Users, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { icon: GitBranch, label: 'Graph', active: true },
  { icon: Activity, label: 'Metrics', active: false },
  { icon: Database, label: 'Data', active: false },
  { icon: Users, label: 'Access', active: false },
  { icon: LayoutGrid, label: 'Apps', active: false },
  { icon: Settings, label: 'Settings', active: false },
];

export function LeftRail() {
  return (
    <div className="w-12 bg-[#1a1d27] border-r border-[#2a2f45] flex flex-col items-center py-3 gap-1 shrink-0">
      {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          title={label}
          className={cn(
            'w-9 h-9 rounded-lg flex items-center justify-center transition-colors',
            active
              ? 'bg-[#4f8ef7]/20 text-[#4f8ef7]'
              : 'text-slate-500 hover:bg-[#2a2f45] hover:text-slate-300'
          )}
        >
          <Icon size={16} />
        </button>
      ))}
    </div>
  );
}
