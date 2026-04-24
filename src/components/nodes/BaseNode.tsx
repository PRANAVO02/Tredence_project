import React from 'react';
import { Handle, Position } from 'reactflow';
import { Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useWorkflowStore } from '@/store/workflowStore';

interface BaseNodeProps {
  id: string;
  selected?: boolean;
  accentColor: string;
  dimColor: string;
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  badge?: string;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
  children?: React.ReactNode;
}

export function BaseNode({
  id,
  selected,
  accentColor,
  dimColor,
  icon,
  label,
  subtitle,
  badge,
  showSourceHandle = true,
  showTargetHandle = true,
  children,
}: BaseNodeProps) {
  const { deleteNode, selectNode } = useWorkflowStore();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div
      className={clsx(
        'relative w-[220px] rounded-xl border transition-all duration-200 cursor-pointer group',
        'bg-surface-2 shadow-lg',
        selected
          ? 'shadow-[0_0_0_2px_var(--accent-color),0_8px_32px_rgba(0,0,0,0.4)]'
          : 'border-border hover:border-border-2 hover:shadow-[0_4px_24px_rgba(0,0,0,0.3)]'
      )}
      style={
        {
          '--accent-color': accentColor,
          borderColor: selected ? accentColor : undefined,
        } as React.CSSProperties
      }
      onClick={() => selectNode(id)}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-4 right-4 h-[2px] rounded-full opacity-80"
        style={{ background: accentColor }}
      />

      {/* Header */}
      <div className="flex items-start gap-3 p-3 pb-2">
        {/* Icon bubble */}
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
          style={{ background: dimColor }}
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            {badge && (
              <span
                className="text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                style={{ background: dimColor, color: accentColor }}
              >
                {badge}
              </span>
            )}
          </div>
          <p className="text-text font-semibold text-sm leading-tight truncate mt-0.5">{label}</p>
          {subtitle && (
            <p className="text-text-3 text-xs mt-0.5 truncate">{subtitle}</p>
          )}
        </div>

        {/* Delete button */}
        <button
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-red-500/20 text-text-3 hover:text-red-400 flex-shrink-0"
          onClick={handleDelete}
          title="Delete node"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {children && <div className="px-3 pb-3">{children}</div>}

      {/* Handles */}
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !rounded-full !border-2 !bg-surface-3 transition-colors"
          style={{ borderColor: accentColor }}
        />
      )}
      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !rounded-full !border-2 !bg-surface-3 transition-colors"
          style={{ borderColor: accentColor }}
        />
      )}
    </div>
  );
}
