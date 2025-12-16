// Workflow Node Types
export type NodeType = 'start' | 'end' | 'activity' | 'decision' | 'timer' | 'signal';

// Node Data Structure
export interface NodeData {
  label: string;
  type: NodeType;
  config?: ActivityConfig | DecisionConfig | TimerConfig | SignalConfig;
}

// Activity Node Configuration
export interface ActivityConfig {
  activityName: string;
  parameters?: Record<string, any>;
  timeout?: number;
  retryPolicy?: RetryPolicy;
}

// Decision Node Configuration
export interface DecisionConfig {
  condition: string;
  trueLabel?: string;
  falseLabel?: string;
}

// Timer Node Configuration
export interface TimerConfig {
  duration: number;
  unit: 'seconds' | 'minutes' | 'hours' | 'days';
}

// Signal Node Configuration
export interface SignalConfig {
  signalName: string;
  waitForSignal: boolean;
}

// Retry Policy
export interface RetryPolicy {
  maxAttempts: number;
  initialInterval: number;
  backoffCoefficient: number;
  maxInterval: number;
}

// Workflow Definition (for Temporal backend)
export interface WorkflowDefinition {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

// Workflow Node (serialized format)
export interface WorkflowNode {
  id: string;
  type: NodeType;
  data: NodeData;
  position: {
    x: number;
    y: number;
  };
}

// Workflow Edge (connection)
export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  label?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface WorkflowListResponse {
  workflows: WorkflowSummary[];
  total: number;
}

export interface WorkflowSummary {
  id: string;
  name: string;
  description?: string;
  updatedAt: string;
}

export interface WorkflowExecutionResponse {
  executionId: string;
  workflowId: string;
  status: 'running' | 'completed' | 'failed';
}

export interface WorkflowStatusResponse {
  executionId: string;
  status: 'running' | 'completed' | 'failed' | 'cancelled';
  result?: any;
  error?: string;
}
