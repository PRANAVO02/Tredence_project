import { type NodeProps } from 'reactflow';
import { ClipboardList, User, Calendar } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { TaskNodeData } from '@/types/workflow';

export function TaskNode({ id, data, selected }: NodeProps<TaskNodeData>) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      accentColor="#3B82F6"
      dimColor="rgba(59,130,246,0.15)"
      icon={<ClipboardList size={14} />}
      label={data.title || 'Task'}
      badge="TASK"
      subtitle={data.description || undefined}
    >
      <div className="flex flex-col gap-1 mt-1">
        {data.assignee && (
          <div className="flex items-center gap-1.5 text-[11px] text-text-3">
            <User size={10} className="text-blue-400 flex-shrink-0" />
            <span className="truncate">{data.assignee}</span>
          </div>
        )}
        {data.dueDate && (
          <div className="flex items-center gap-1.5 text-[11px] text-text-3">
            <Calendar size={10} className="text-blue-400 flex-shrink-0" />
            <span>{data.dueDate}</span>
          </div>
        )}
      </div>
    </BaseNode>
  );
}
