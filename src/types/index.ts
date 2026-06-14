import type { Node, Edge } from '@xyflow/react';

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down';
export type NodeType = 'service' | 'database';

export interface ServiceNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  status: NodeStatus;
  nodeType: NodeType;
  sliderValue: number;
}

export type ServiceNode = Node<ServiceNodeData, 'serviceNode'>;

export interface App {
  id: string;
  name: string;
  icon: string;
}

export interface GraphData {
  nodes: ServiceNode[];
  edges: Edge[];
}
