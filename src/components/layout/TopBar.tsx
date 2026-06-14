import { Layers, GitBranch, PanelRight, Maximize2 } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';

interface TopBarProps {
  onFitView: () => void;
}

export function TopBar({ onFitView }: TopBarProps) {
  const { selectedAppId, toggleMobilePanel } = useAppStore();

  return (
    <div className="h-12 bg-[#1a1d27] border-b border-[#2a2f45] flex items-center justify-between px-4 shrink-0 z-10">
      {/* Left: Brand + app title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-[#4f8ef7] flex items-center justify-center">
            <Layers size={14} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-white tracking-tight hidden sm:block">AppGraph</span>
        </div>
        <span className="text-[#2a2f45] text-sm hidden sm:block">|</span>
        <div className="flex items-center gap-1.5 text-sm text-slate-400">
          <GitBranch size={13} className="text-[#4f8ef7]" />
          <span className="font-medium text-slate-300 max-w-[140px] truncate">{selectedAppId}</span>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onFitView}
          title="Fit view (F)"
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-slate-400',
            'hover:bg-[#2a2f45] hover:text-white transition-colors'
          )}
        >
          <Maximize2 size={13} />
          <span className="hidden sm:inline">Fit</span>
        </button>

        {/* Mobile panel toggle */}
        <button
          onClick={toggleMobilePanel}
          className={cn(
            'lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-slate-400',
            'hover:bg-[#2a2f45] hover:text-white transition-colors'
          )}
        >
          <PanelRight size={13} />
        </button>
      </div>
    </div>
  );
}
