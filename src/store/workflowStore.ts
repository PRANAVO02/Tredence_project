import { create } from "zustand";
import {
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from "reactflow";
import type { WorkflowNodeData } from "@/types/workflow";

let nodeCounter = 0;
export const genNodeId = () => `node_${Date.now()}_${++nodeCounter}`;

// ─── Default node data factories ─────────────────────────────────────────────

export const defaultNodeData: Record<string, WorkflowNodeData> = {
  start: { nodeType: "start", title: "Start", metadata: [] },
  task: {
    nodeType: "task",
    title: "New Task",
    description: "",
    assignee: "",
    dueDate: "",
    customFields: [],
  },
  approval: {
    nodeType: "approval",
    title: "Approval Step",
    approverRole: "Manager",
    autoApproveThreshold: 0,
  },
  automated: {
    nodeType: "automated",
    title: "Automated Step",
    actionId: "",
    actionParams: {},
  },
  end: {
    nodeType: "end",
    endMessage: "Workflow completed successfully.",
    summaryFlag: true,
  },
};

// ─── Initial demo nodes ───────────────────────────────────────────────────────

const INITIAL_NODES: Node<WorkflowNodeData>[] = [
  {
    id: "node_start",
    type: "start",
    position: { x: 250, y: 50 },
    data: {
      nodeType: "start",
      title: "Employee Onboarding",
      metadata: [{ id: "meta_1", key: "department", value: "Engineering" }],
    },
  },
  {
    id: "node_task_1",
    type: "task",
    position: { x: 250, y: 180 },
    data: {
      nodeType: "task",
      title: "Collect Documents",
      description: "Gather ID, contracts, and tax forms",
      assignee: "HR Team",
      dueDate: "2025-06-01",
      customFields: [],
    },
  },
  {
    id: "node_approval_1",
    type: "approval",
    position: { x: 250, y: 310 },
    data: {
      nodeType: "approval",
      title: "Manager Approval",
      approverRole: "Manager",
      autoApproveThreshold: 60,
    },
  },
  {
    id: "node_automated_1",
    type: "automated",
    position: { x: 250, y: 440 },
    data: {
      nodeType: "automated",
      title: "Send Welcome Email",
      actionId: "send_email",
      actionParams: { to: "employee@co.com", subject: "Welcome!" },
    },
  },
  {
    id: "node_end",
    type: "end",
    position: { x: 250, y: 570 },
    data: {
      nodeType: "end",
      endMessage: "Onboarding complete!",
      summaryFlag: true,
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  { id: "e1", source: "node_start", target: "node_task_1", animated: true },
  {
    id: "e2",
    source: "node_task_1",
    target: "node_approval_1",
    animated: true,
  },
  {
    id: "e3",
    source: "node_approval_1",
    target: "node_automated_1",
    animated: true,
  },
  { id: "e4", source: "node_automated_1", target: "node_end", animated: true },
];

// ─── Store interface ──────────────────────────────────────────────────────────

interface WorkflowStore {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;

  // Canvas actions
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: string, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;

  // Selection
  selectNode: (nodeId: string | null) => void;
  getSelectedNode: () => Node<WorkflowNodeData> | undefined;

  // Workflow ops
  clearWorkflow: () => void;
  resetToDemo: () => void;
  setNodesAndEdges: (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => void;
}

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  nodes: INITIAL_NODES,
  edges: INITIAL_EDGES,
  selectedNodeId: null,

  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes) as Node<WorkflowNodeData>[],
    }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) =>
    set({
      edges: addEdge(
        { ...connection, animated: true, style: { strokeWidth: 2 } },
        get().edges
      ),
    }),

  addNode: (type, position) => {
    const id = genNodeId();
    const data = { ...(defaultNodeData[type] as WorkflowNodeData) };
    const newNode: Node<WorkflowNodeData> = { id, type, position, data };
    set({ nodes: [...get().nodes, newNode] });
  },

  updateNodeData: (nodeId, data) =>
    set({
      nodes: get().nodes.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData }
          : n
      ),
    }),

  deleteNode: (nodeId) =>
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
      selectedNodeId:
        get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    }),

  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get();
    return nodes.find((n) => n.id === selectedNodeId);
  },

  clearWorkflow: () => set({ nodes: [], edges: [], selectedNodeId: null }),

  resetToDemo: () =>
    set({ nodes: INITIAL_NODES, edges: INITIAL_EDGES, selectedNodeId: null }),

  setNodesAndEdges: (nodes, edges) => set({ nodes, edges }),
}));
