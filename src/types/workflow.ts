// ─── Primitive helpers ────────────────────────────────────────────────────────

export interface KeyValue {
  id: string;
  key: string;
  value: string;
}

// ─── Node types ──────────────────────────────────────────────────────────────

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

// ─── Per-type data shapes ─────────────────────────────────────────────────────

export interface StartNodeData {
  nodeType: 'start';
  title: string;
  metadata: KeyValue[];
}

export interface TaskNodeData {
  nodeType: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValue[];
}

export interface ApprovalNodeData {
  nodeType: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData {
  nodeType: 'automated';
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData {
  nodeType: 'end';
  endMessage: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

// ─── Mock API types ───────────────────────────────────────────────────────────

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// ─── Simulation types ─────────────────────────────────────────────────────────

export type SimulationStatus = 'running' | 'success' | 'error' | 'skipped';

export interface SimulationStep {
  nodeId: string;
  nodeTitle: string;
  nodeType: WorkflowNodeType;
  status: 'success' | 'error' | 'skipped';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
  duration: number;
}

// ─── Workflow payload for /simulate ───────────────────────────────────────────

export interface WorkflowPayload {
  nodes: Array<{
    id: string;
    type: WorkflowNodeType;
    data: WorkflowNodeData;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

// ─── Validation ───────────────────────────────────────────────────────────────

export interface ValidationError {
  nodeId?: string;
  message: string;
  severity: 'error' | 'warning';
}
