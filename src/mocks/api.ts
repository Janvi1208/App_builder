import type { App, GraphData } from '@/types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const MOCK_APPS: App[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', icon: 'G' },
  { id: 'supertokens-java', name: 'supertokens-java', icon: 'J' },
  { id: 'supertokens-python', name: 'supertokens-python', icon: 'P' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', icon: 'R' },
  { id: 'supertokens-go', name: 'supertokens-go', icon: 'G' },
];

const GRAPH_DATA: Record<string, GraphData> = {
  'supertokens-golang': {
    nodes: [
      {
        id: 'api-server',
        type: 'serviceNode',
        position: { x: 80, y: 60 },
        data: { label: 'API Server', description: 'Main API gateway service', status: 'Healthy', nodeType: 'service', sliderValue: 65 },
      },
      {
        id: 'postgres',
        type: 'serviceNode',
        position: { x: 420, y: 60 },
        data: { label: 'Postgres', description: 'Primary database', status: 'Healthy', nodeType: 'database', sliderValue: 42 },
      },
      {
        id: 'redis',
        type: 'serviceNode',
        position: { x: 80, y: 280 },
        data: { label: 'Redis', description: 'Cache layer', status: 'Down', nodeType: 'database', sliderValue: 0 },
      },
      {
        id: 'mongodb',
        type: 'serviceNode',
        position: { x: 420, y: 280 },
        data: { label: 'MongoDB', description: 'Document store', status: 'Degraded', nodeType: 'database', sliderValue: 30 },
      },
    ],
    edges: [
      { id: 'e1', source: 'api-server', target: 'postgres', animated: false },
      { id: 'e2', source: 'api-server', target: 'redis', animated: false },
      { id: 'e3', source: 'api-server', target: 'mongodb', animated: false },
    ],
  },
  'supertokens-java': {
    nodes: [
      {
        id: 'java-api',
        type: 'serviceNode',
        position: { x: 100, y: 80 },
        data: { label: 'Java API', description: 'Spring Boot service', status: 'Healthy', nodeType: 'service', sliderValue: 78 },
      },
      {
        id: 'mysql',
        type: 'serviceNode',
        position: { x: 400, y: 80 },
        data: { label: 'MySQL', description: 'Relational database', status: 'Healthy', nodeType: 'database', sliderValue: 55 },
      },
      {
        id: 'kafka',
        type: 'serviceNode',
        position: { x: 250, y: 280 },
        data: { label: 'Kafka', description: 'Event streaming', status: 'Degraded', nodeType: 'service', sliderValue: 20 },
      },
    ],
    edges: [
      { id: 'e1', source: 'java-api', target: 'mysql' },
      { id: 'e2', source: 'java-api', target: 'kafka' },
    ],
  },
};

// Default graph for apps without specific data
const defaultGraph = (appId: string): GraphData => ({
  nodes: [
    {
      id: `${appId}-svc1`,
      type: 'serviceNode',
      position: { x: 120, y: 100 },
      data: { label: 'Service A', description: 'Primary service', status: 'Healthy', nodeType: 'service', sliderValue: 50 },
    },
    {
      id: `${appId}-svc2`,
      type: 'serviceNode',
      position: { x: 400, y: 100 },
      data: { label: 'Service B', description: 'Secondary service', status: 'Healthy', nodeType: 'service', sliderValue: 70 },
    },
    {
      id: `${appId}-db`,
      type: 'serviceNode',
      position: { x: 260, y: 300 },
      data: { label: 'Database', description: 'Data store', status: 'Healthy', nodeType: 'database', sliderValue: 45 },
    },
  ],
  edges: [
    { id: 'e1', source: `${appId}-svc1`, target: `${appId}-db` },
    { id: 'e2', source: `${appId}-svc2`, target: `${appId}-db` },
  ],
});

export async function fetchApps(): Promise<App[]> {
  await delay(600);
  return MOCK_APPS;
}

export async function fetchGraph(appId: string): Promise<GraphData> {
  await delay(400 + Math.random() * 400);
  // ~10% random error chance
  if (Math.random() < 0.1) {
    throw new Error('Failed to load graph data. Please retry.');
  }
  return GRAPH_DATA[appId] ?? defaultGraph(appId);
}
