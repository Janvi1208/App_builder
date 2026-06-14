import { useReactFlow } from '@xyflow/react';
import { useAppStore } from '@/store/appStore';
import { AppList } from './AppList';
import { NodeInspector } from './NodeInspector';
import type { ServiceNodeData, ServiceNode } from '@/types';

export function RightPanel() {
  const { selectedNodeId } = useAppStore();
  const { getNode } = useReactFlow<ServiceNode>();

  const selectedNode = selectedNodeId ? getNode(selectedNodeId) : null;
  const nodeData = selectedNode?.data as ServiceNodeData | undefined;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div
        className="overflow-hidden transition-all duration-200 flex flex-col"
        style={{ height: selectedNodeId ? '42%' : '100%' }}
      >
        <AppList />
      </div>

      {selectedNode && nodeData && (
        <div className="flex-1 border-t border-[#2a2f45] overflow-hidden">
          <NodeInspector nodeId={selectedNode.id} data={nodeData} />
        </div>
      )}
    </div>
  );
}
