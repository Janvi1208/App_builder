import { useCallback } from 'react';
import { useReactFlow } from '@xyflow/react';
import { useAppStore } from '@/store/appStore';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';
import type { ServiceNodeData, NodeStatus, ServiceNode } from '@/types';

const TABS = [
  { id: 'config', label: 'Config' },
  { id: 'runtime', label: 'Runtime' },
];

const STATUSES: NodeStatus[] = ['Healthy', 'Degraded', 'Down'];

interface NodeInspectorProps {
  nodeId: string;
  data: ServiceNodeData;
}

export function NodeInspector({ nodeId, data }: NodeInspectorProps) {
  const { activeInspectorTab, setActiveInspectorTab } = useAppStore();
  const { updateNodeData } = useReactFlow<ServiceNode>();

  const update = useCallback(<K extends keyof ServiceNodeData>(key: K, value: ServiceNodeData[K]) => {
    updateNodeData(nodeId, { [key]: value });
  }, [nodeId, updateNodeData]);

  const handleSlider = (val: number) => update('sliderValue', Math.min(100, Math.max(0, val)));

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 py-2 border-b border-[#2a2f45]">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Node Inspector</p>
          <StatusBadge status={data.status} />
        </div>
        <p className="text-[10px] text-slate-600 truncate font-mono">{nodeId}</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#2a2f45] px-3">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveInspectorTab(tab.id)}
            className={cn(
              'py-2 px-1 mr-4 text-xs font-medium border-b-2 -mb-px transition-colors',
              activeInspectorTab === tab.id
                ? 'border-[#4f8ef7] text-[#4f8ef7]'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {activeInspectorTab === 'config' && (
          <>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Node Name</label>
              <input
                type="text"
                value={data.label}
                onChange={e => update('label', e.target.value)}
                className="w-full bg-[#0f1117] border border-[#2a2f45] rounded-md px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-[#4f8ef7] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Description</label>
              <textarea
                value={data.description ?? ''}
                onChange={e => update('description', e.target.value)}
                rows={2}
                className="w-full bg-[#0f1117] border border-[#2a2f45] rounded-md px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-[#4f8ef7] transition-colors resize-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Status</label>
              <div className="flex gap-1.5">
                {STATUSES.map(s => (
                  <button
                    key={s}
                    onClick={() => update('status', s)}
                    className={cn(
                      'flex-1 py-1 rounded-md text-xs border transition-colors',
                      data.status === s
                        ? 'border-[#4f8ef7] bg-[#4f8ef7]/10 text-[#4f8ef7]'
                        : 'border-[#2a2f45] text-slate-500 hover:border-slate-500'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">
                CPU Allocation <span className="text-slate-600">(0–100)</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={data.sliderValue}
                  onChange={e => handleSlider(Number(e.target.value))}
                  className="flex-1 h-1.5 accent-[#4f8ef7] cursor-pointer"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={data.sliderValue}
                  onChange={e => handleSlider(Number(e.target.value))}
                  className="w-14 bg-[#0f1117] border border-[#2a2f45] rounded-md px-2 py-1 text-xs text-center text-slate-300 focus:outline-none focus:border-[#4f8ef7]"
                />
              </div>
            </div>
          </>
        )}

        {activeInspectorTab === 'runtime' && (
          <>
            <div className="space-y-2">
              <p className="text-xs text-slate-400 font-medium">Runtime Metrics</p>
              {[
                { label: 'Memory', value: '0.05 GB', color: 'bg-blue-500' },
                { label: 'Disk', value: '10.00 GB', color: 'bg-purple-500' },
                { label: 'Region', value: 'us-east-1', color: 'bg-green-500' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center gap-2 bg-[#0f1117] rounded-md px-3 py-2">
                  <div className={cn('w-1.5 h-1.5 rounded-full shrink-0', color)} />
                  <span className="text-xs text-slate-400 flex-1">{label}</span>
                  <span className="text-xs text-slate-300 font-mono">{value}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium mb-2">Uptime</p>
              <div className="w-full bg-[#2a2f45] rounded-full h-1.5">
                <div
                  className="bg-[#4f8ef7] h-1.5 rounded-full transition-all"
                  style={{ width: `${data.sliderValue}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">{data.sliderValue}%</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
