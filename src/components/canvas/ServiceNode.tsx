import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Database, Server } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { cn } from '@/lib/utils';
import type { ServiceNode as ServiceNodeType } from '@/types';

export const ServiceNode = memo(({ data, selected }: NodeProps<ServiceNodeType>) => {
  const isDB = data.nodeType === 'database';

  return (
    <div
      className={cn(
        'w-56 bg-[#1a1d27] rounded-xl border transition-all duration-150 shadow-xl',
        selected
          ? 'border-[#4f8ef7] shadow-[0_0_0_1px_#4f8ef7,0_4px_24px_rgba(79,142,247,0.2)]'
          : 'border-[#2a2f45] hover:border-[#3a3f55]'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-6 h-6 rounded-md flex items-center justify-center',
            isDB ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
          )}>
            {isDB ? <Database size={12} /> : <Server size={12} />}
          </div>
          <span className="text-xs font-semibold text-white truncate max-w-[100px]">{data.label}</span>
        </div>
        <StatusBadge status={data.status} />
      </div>

      {/* Metrics tags */}
      <div className="px-3 pb-2">
        <div className="flex gap-1 text-[10px] text-slate-500 mb-1.5">
          {['CPU', 'Memory', 'Disk', 'Region'].map(tag => (
            <span key={tag} className="px-1.5 py-0.5 bg-[#0f1117] rounded">{tag}</span>
          ))}
        </div>
        {/* Progress bar */}
        <div className="w-full bg-[#2a2f45] rounded-full h-1 mb-1">
          <div
            className={cn(
              'h-1 rounded-full transition-all',
              data.status === 'Healthy' ? 'bg-[#4f8ef7]' :
              data.status === 'Degraded' ? 'bg-yellow-500' : 'bg-red-500'
            )}
            style={{ width: `${data.sliderValue}%` }}
          />
        </div>
        <div className="flex justify-between">
          <span className="text-[10px] text-slate-600">0:02</span>
          <span className="text-[10px] text-slate-600">{(data.sliderValue / 100).toFixed(2)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-3 py-2 border-t border-[#2a2f45]">
        <StatusBadge status={data.status} />
        <span className="text-[10px] text-slate-600 font-mono">aws</span>
      </div>

      <Handle type="target" position={Position.Top} className="!w-2 !h-2 !bg-[#4f8ef7] !border-2 !border-[#1a1d27]" />
      <Handle type="source" position={Position.Bottom} className="!w-2 !h-2 !bg-[#4f8ef7] !border-2 !border-[#1a1d27]" />
      <Handle type="source" position={Position.Right} id="right" className="!w-2 !h-2 !bg-[#4f8ef7] !border-2 !border-[#1a1d27]" />
      <Handle type="target" position={Position.Left} id="left" className="!w-2 !h-2 !bg-[#4f8ef7] !border-2 !border-[#1a1d27]" />
    </div>
  );
});

ServiceNode.displayName = 'ServiceNode';
