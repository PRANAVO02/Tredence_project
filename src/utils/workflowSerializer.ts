import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData, WorkflowPayload } from '@/types/workflow';

export function serializeWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): WorkflowPayload {
  return {
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.data.nodeType,
      data: n.data,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
    })),
  };
}

export function exportWorkflow(nodes: Node<WorkflowNodeData>[], edges: Edge[]): void {
  const payload = serializeWorkflow(nodes, edges);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'workflow.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function importWorkflow(file: File): Promise<WorkflowPayload> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const payload = JSON.parse(e.target?.result as string) as WorkflowPayload;
        resolve(payload);
      } catch {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.readAsText(file);
  });
}
