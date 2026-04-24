import React, { useState } from 'react';
import {
  Play,
  ClipboardList,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  GripVertical,
  Info,
} from 'lucide-react';
import clsx from 'clsx';

interface PaletteNode {
  type: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  dim: string;
}

const PALETTE_NODES: PaletteNode[] = [
  {
    type: 'start',
    label: 'Start',
    description: 'Workflow entry point',
    icon: <Play size={14} fill="currentColor" />,
    color: '#10B981',
    dim: 'rgba(16,185,129,0.12)',
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Human action step',
    icon: <ClipboardList size={14} />,
    color: '#3B82F6',
    dim: 'rgba(59,130,246,0.12)',
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Requires sign-off',
    icon: <ShieldCheck size={14} />,
    color: '#F59E0B',
    dim: 'rgba(245,158,11,0.12)',
  },
  {
    type: 'automated',
    label: 'Automated',
    description: 'System-triggered action',
    icon: <Zap size={14} />,
    color: '#8B5CF6',
    dim: 'rgba(139,92,246,0.12)',
  },
  {
    type: 'end',
    label: 'End',
    description: 'Workflow completion',
    icon: <CheckCircle2 size={14} />,
    color: '#EF4444',
    dim: 'rgba(239,68,68,0.12)',
  },
];

export function NodePalette() {
  const [open, setOpen] = useState(true);
  const [tooltip, setTooltip] = useState<string | null>(null);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-[200px] flex-shrink-0 bg-surface border-r border-border flex flex-col select-none"
      style={{ height: 'calc(100vh - 48px)' }}>
      {/* Section header */}
      <button
        className="flex items-center justify-between px-4 py-3 text-text-2 hover:text-text transition-colors border-b border-border"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="text-xs font-semibold uppercase tracking-wider">Node Types</span>
        <ChevronDown
          size={14}
          className={clsx('transition-transform duration-200', open ? 'rotate-0' : '-rotate-90')}
        />
      </button>

      {open && (
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {PALETTE_NODES.map((node) => (
            <div
              key={node.type}
              draggable
              onDragStart={(e) => onDragStart(e, node.type)}
              onMouseEnter={() => setTooltip(node.type)}
              onMouseLeave={() => setTooltip(null)}
              className={clsx(
                'group flex items-center gap-2.5 p-2.5 rounded-xl border cursor-grab active:cursor-grabbing',
                'border-border hover:border-border-2 bg-surface-2 hover:bg-surface-3',
                'transition-all duration-150 hover:shadow-md hover:-translate-y-0.5'
              )}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: node.dim, color: node.color }}
              >
                {node.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-text text-xs font-semibold">{node.label}</p>
                <p className="text-text-3 text-[10px] truncate">{node.description}</p>
              </div>
              <GripVertical size={12} className="text-text-3 opacity-0 group-hover:opacity-100 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}

      {/* Usage hint */}
      <div className="p-3 border-t border-border">
        <div className="flex items-start gap-2 bg-surface-3 rounded-lg p-2.5">
          <Info size={11} className="text-accent mt-0.5 flex-shrink-0" />
          <p className="text-[10px] text-text-3 leading-relaxed">
            Drag nodes onto the canvas to build your workflow.
          </p>
        </div>
      </div>
    </aside>
  );
}
