import React from 'react';
import { X, Play, ShieldCheck, Zap, CheckCircle2, ClipboardList } from 'lucide-react';
import clsx from 'clsx';
import { useWorkflowStore } from '@/store/workflowStore';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import type { WorkflowNodeData } from '@/types/workflow';

const NODE_META = {
  start:     { label: 'Start Node',        icon: Play,          color: '#10B981', dim: 'rgba(16,185,129,0.12)' },
  task:      { label: 'Task Node',          icon: ClipboardList, color: '#3B82F6', dim: 'rgba(59,130,246,0.12)' },
  approval:  { label: 'Approval Node',      icon: ShieldCheck,   color: '#F59E0B', dim: 'rgba(245,158,11,0.12)' },
  automated: { label: 'Automated Step',     icon: Zap,           color: '#8B5CF6', dim: 'rgba(139,92,246,0.12)' },
  end:       { label: 'End Node',           icon: CheckCircle2,  color: '#EF4444', dim: 'rgba(239,68,68,0.12)' },
};

export function NodeFormPanel() {
  const { selectedNodeId, selectNode, getSelectedNode } = useWorkflowStore();
  const selectedNode = getSelectedNode();

  if (!selectedNodeId || !selectedNode) return null;

  const nodeType = selectedNode.data.nodeType;
  const meta = NODE_META[nodeType];
  const Icon = meta.icon;

  return (
    <aside
      className="w-[288px] flex-shrink-0 bg-surface border-l border-border flex flex-col animate-slide-right"
      style={{ height: 'calc(100vh - 48px)' }}
    >
      {/* Panel header */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b border-border"
        style={{ background: meta.dim }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: `${meta.color}22` }}
        >
          <Icon size={14} style={{ color: meta.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: meta.color }}>
            Configure
          </p>
          <p className="text-text text-sm font-semibold truncate">{meta.label}</p>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1.5 text-text-3 hover:text-text hover:bg-surface-3 rounded-lg transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Scrollable form area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
        <NodeFormContent nodeId={selectedNodeId} data={selectedNode.data} />
      </div>

      {/* Footer info */}
      <div className="px-4 py-3 border-t border-border">
        <p className="text-[10px] text-text-3 font-mono">
          ID: <span className="text-text-2">{selectedNodeId}</span>
        </p>
      </div>
    </aside>
  );
}

function NodeFormContent({ nodeId, data }: { nodeId: string; data: WorkflowNodeData }) {
  switch (data.nodeType) {
    case 'start':
      return <StartNodeForm nodeId={nodeId} data={data} />;
    case 'task':
      return <TaskNodeForm nodeId={nodeId} data={data} />;
    case 'approval':
      return <ApprovalNodeForm nodeId={nodeId} data={data} />;
    case 'automated':
      return <AutomatedStepNodeForm nodeId={nodeId} data={data} />;
    case 'end':
      return <EndNodeForm nodeId={nodeId} data={data} />;
    default:
      return null;
  }
}
