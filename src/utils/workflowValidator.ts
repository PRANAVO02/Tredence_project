import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData, ValidationError } from '@/types/workflow';

export function validateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // 1. Must have exactly one start node
  const startNodes = nodes.filter((n) => n.data.nodeType === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node', severity: 'error' });
  } else if (startNodes.length > 1) {
    errors.push({ message: 'Workflow can only have one Start node', severity: 'error' });
  }

  // 2. Must have at least one end node
  const endNodes = nodes.filter((n) => n.data.nodeType === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node', severity: 'error' });
  }

  // 3. All nodes (except start) must have at least one incoming edge
  const nodeIdsWithIncomingEdges = new Set(edges.map((e) => e.target));
  for (const node of nodes) {
    if (node.data.nodeType !== 'start' && !nodeIdsWithIncomingEdges.has(node.id)) {
      const title = 'title' in node.data ? node.data.title : node.id;
      errors.push({
        nodeId: node.id,
        message: `Node "${title}" has no incoming connections`,
        severity: 'warning',
      });
    }
  }

  // 4. All nodes (except end) must have at least one outgoing edge
  const nodeIdsWithOutgoingEdges = new Set(edges.map((e) => e.source));
  for (const node of nodes) {
    if (node.data.nodeType !== 'end' && !nodeIdsWithOutgoingEdges.has(node.id)) {
      const title = 'title' in node.data ? node.data.title : node.id;
      errors.push({
        nodeId: node.id,
        message: `Node "${title}" has no outgoing connections`,
        severity: 'warning',
      });
    }
  }

  // 5. No self-loops
  for (const edge of edges) {
    if (edge.source === edge.target) {
      errors.push({
        nodeId: edge.source,
        message: 'Self-referencing connections are not allowed',
        severity: 'error',
      });
    }
  }

  // 6. Required fields validation
  for (const node of nodes) {
    const data = node.data;
    if (data.nodeType === 'task' && !data.title.trim()) {
      errors.push({ nodeId: node.id, message: 'Task node requires a title', severity: 'error' });
    }
    if (data.nodeType === 'approval' && !data.approverRole.trim()) {
      errors.push({ nodeId: node.id, message: 'Approval node requires an approver role', severity: 'warning' });
    }
    if (data.nodeType === 'automated' && !data.actionId) {
      errors.push({ nodeId: node.id, message: 'Automated step requires an action to be selected', severity: 'error' });
    }
  }

  return errors;
}

export function detectCycles(nodes: Node[], edges: Edge[]): boolean {
  const adj = new Map<string, string[]>();
  for (const node of nodes) adj.set(node.id, []);
  for (const edge of edges) {
    adj.get(edge.source)?.push(edge.target);
  }

  const visited = new Set<string>();
  const inStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    inStack.add(nodeId);
    for (const neighbor of adj.get(nodeId) || []) {
      if (!visited.has(neighbor) && dfs(neighbor)) return true;
      if (inStack.has(neighbor)) return true;
    }
    inStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && dfs(node.id)) return true;
  }
  return false;
}
