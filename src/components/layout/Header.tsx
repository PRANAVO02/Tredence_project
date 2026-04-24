import React, { useRef } from 'react';
import {
  Play,
  Download,
  Upload,
  Trash2,
  RotateCcw,
  GitBranch,
} from 'lucide-react';
import clsx from 'clsx';
import { useWorkflowStore } from '@/store/workflowStore';
import { exportWorkflow, importWorkflow } from '@/utils/workflowSerializer';
import type { WorkflowPayload } from '@/types/workflow';
import type { Node, Edge } from 'reactflow';
import type { WorkflowNodeData } from '@/types/workflow';

interface HeaderProps {
  onOpenSandbox: () => void;
}

export function Header({ onOpenSandbox }: HeaderProps) {
  const { nodes, edges, clearWorkflow, resetToDemo, setNodesAndEdges } = useWorkflowStore();
  const fileRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    exportWorkflow(nodes, edges);
  };

  const handleImportClick = () => {
    fileRef.current?.click();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const payload = await importWorkflow(file);
      const importedNodes: Node<WorkflowNodeData>[] = payload.nodes.map((n) => ({
        id: n.id,
        type: n.type,
        position: { x: Math.random() * 400, y: Math.random() * 400 },
        data: n.data,
      }));
      const importedEdges: Edge[] = payload.edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        animated: true,
      }));
      setNodesAndEdges(importedNodes, importedEdges);
    } catch {
      alert('Failed to import workflow. Please check the file format.');
    }
    e.target.value = '';
  };

  return (
    <header className="h-12 bg-surface border-b border-border flex items-center justify-between px-4 flex-shrink-0 z-10">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
            <GitBranch size={13} className="text-white" />
          </div>
          <div>
            <span className="text-text font-semibold text-sm">Workflow Designer</span>
            <span className="ml-2 text-[10px] text-text-3 font-mono bg-surface-3 px-1.5 py-0.5 rounded-md">
              HR Module
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-[11px] text-text-3">
        <span>
          <span className="text-text font-semibold">{nodes.length}</span> nodes
        </span>
        <span>
          <span className="text-text font-semibold">{edges.length}</span> edges
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          onChange={handleImportFile}
          className="hidden"
        />

        <ToolbarButton onClick={resetToDemo} icon={<RotateCcw size={13} />} label="Demo" />
        <ToolbarButton onClick={handleImportClick} icon={<Upload size={13} />} label="Import" />
        <ToolbarButton onClick={handleExport} icon={<Download size={13} />} label="Export" />
        <ToolbarButton
          onClick={clearWorkflow}
          icon={<Trash2 size={13} />}
          label="Clear"
          variant="danger"
        />

        {/* Run simulation */}
        <button
          onClick={onOpenSandbox}
          className={clsx(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold',
            'bg-accent hover:bg-accent-hover text-white transition-all ml-2',
            'shadow-[0_0_12px_rgba(255,107,53,0.25)] hover:shadow-[0_0_20px_rgba(255,107,53,0.4)]'
          )}
        >
          <Play size={12} fill="currentColor" />
          Run Test
        </button>
      </div>
    </header>
  );
}

interface ToolbarButtonProps {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  variant?: 'default' | 'danger';
}

function ToolbarButton({ onClick, icon, label, variant = 'default' }: ToolbarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors',
        variant === 'danger'
          ? 'text-text-3 hover:text-red-400 hover:bg-red-500/10'
          : 'text-text-2 hover:text-text hover:bg-surface-3'
      )}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
