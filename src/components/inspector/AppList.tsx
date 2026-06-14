import { Search, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useApps } from '@/hooks/useQueries';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';

const ICON_COLORS = ['bg-blue-500', 'bg-orange-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500'];

export function AppList() {
  const [search, setSearch] = useState('');
  const { data: apps, isLoading, isError } = useApps();
  const { selectedAppId, setSelectedAppId } = useAppStore();

  const filtered = apps?.filter(a => a.name.toLowerCase().includes(search.toLowerCase())) ?? [];

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#2a2f45]">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Application</p>
        <div className="relative">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0f1117] border border-[#2a2f45] rounded-md pl-7 pr-3 py-1.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-[#4f8ef7] transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-1">
        {isLoading && (
          <div className="flex items-center justify-center py-8 gap-2 text-slate-500 text-xs">
            <Loader2 size={14} className="animate-spin" />
            Loading apps...
          </div>
        )}
        {isError && (
          <div className="flex items-center gap-2 mx-3 my-3 p-2 bg-red-500/10 border border-red-500/20 rounded-md text-xs text-red-400">
            <AlertCircle size={12} />
            Failed to load apps
          </div>
        )}
        {filtered.map((app, i) => (
          <button
            key={app.id}
            onClick={() => setSelectedAppId(app.id)}
            className={cn(
              'w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors',
              selectedAppId === app.id
                ? 'bg-[#4f8ef7]/10 text-white'
                : 'text-slate-400 hover:bg-[#21253a] hover:text-slate-200'
            )}
          >
            <div className={cn('w-5 h-5 rounded-sm flex items-center justify-center text-white text-[10px] font-bold shrink-0', ICON_COLORS[i % ICON_COLORS.length])}>
              {app.icon}
            </div>
            <span className="text-xs truncate flex-1">{app.name}</span>
            <ChevronRight size={12} className="text-slate-600 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
