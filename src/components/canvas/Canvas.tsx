import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
  type Edge,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Loader2, AlertCircle, RefreshCw, PlusCircle } from 'lucide-react';

import { ServiceNode as ServiceNodeComponent } from './ServiceNode';
import { useGraph } from '@/hooks/useQueries';
import { useAppStore } from '@/store/appStore';
import type { ServiceNode } from '@/types';

const nodeTypes = { serviceNode: ServiceNodeComponent };

interface CanvasProps {
  fitViewRef: React.MutableRefObject<(() => void) | null>;
}

export function Canvas({ fitViewRef }: CanvasProps) {
  const { selectedAppId, setSelectedNodeId } = useAppStore();
  const { data: graphData, isLoading, isError, refetch } = useGraph(selectedAppId);
  const rfRef = useRef<ReactFlowInstance<ServiceNode, Edge> | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState<ServiceNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  useEffect(() => {
    if (graphData) {
      setNodes(graphData.nodes);
      setEdges(graphData.edges);
      setTimeout(() => rfRef.current?.fitView({ padding: 0.2 }), 50);
    }
  }, [graphData, setNodes, setEdges]);

  fitViewRef.current = useCallback(() => {
    rfRef.current?.fitView({ padding: 0.2, duration: 400 });
  }, []);

  const onConnect = useCallback(
    (params: Connection) => setEdges(eds => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, [setSelectedNodeId]);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      setNodes(nds => nds.filter(n => !n.selected));
      setEdges(eds => eds.filter(ed => !ed.selected));
      setSelectedNodeId(null);
    }
  }, [setNodes, setEdges, setSelectedNodeId]);

  const addNode = useCallback(() => {
    const id = `node-${Date.now()}`;
    const newNode: ServiceNode = {
      id,
      type: 'serviceNode',
      position: {
        x: 100 + Math.random() * 300,
        y: 100 + Math.random() * 200,
      },
      data: {
        label: 'New Service',
        description: '',
        status: 'Healthy',
        nodeType: 'service',
        sliderValue: 50,
      },
    };
    setNodes(nds => [...nds, newNode]);
  }, [setNodes]);

  const memoNodeTypes = useMemo(() => nodeTypes, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0f1117]">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 size={24} className="animate-spin text-[#4f8ef7]" />
          <span className="text-sm">Loading graph…</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0f1117]">
        <div className="flex flex-col items-center gap-3 text-slate-500 max-w-xs text-center">
          <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
            <AlertCircle size={20} className="text-red-400" />
          </div>
          <p className="text-sm text-slate-400">Failed to load graph</p>
          <button
            onClick={() => void refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-[#1a1d27] border border-[#2a2f45] rounded-lg text-xs text-slate-300 hover:bg-[#2a2f45] transition-colors"
          >
            <RefreshCw size={13} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative" tabIndex={0} onKeyDown={onKeyDown} style={{ outline: 'none' }}>
      <button
        onClick={addNode}
        className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-3 py-2 bg-[#1a1d27] border border-[#2a2f45] rounded-lg text-xs text-slate-400 hover:bg-[#2a2f45] hover:text-white transition-colors shadow-lg"
      >
        <PlusCircle size={13} />
        Add Node
      </button>

      <ReactFlow<ServiceNode, Edge>
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={memoNodeTypes}
        onInit={instance => {
          rfRef.current = instance;
          fitViewRef.current = () => instance.fitView({ padding: 0.2, duration: 400 });
        }}
        deleteKeyCode={null}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        maxZoom={2}
        className="bg-[#0f1117]"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#2a2f45"
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor="#4f8ef7"
          maskColor="rgba(0,0,0,0.6)"
        />
      </ReactFlow>
    </div>
  );
}
