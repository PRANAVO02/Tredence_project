import { type NodeProps } from 'reactflow';
import { CheckCircle2 } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { EndNodeData } from '@/types/workflow';

export function EndNode({ id, data, selected }: NodeProps<EndNodeData>) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      accentColor="#EF4444"
      dimColor="rgba(239,68,68,0.15)"
      icon={<CheckCircle2 size={14} />}
      label="End"
      badge="END"
      subtitle={data.endMessage}
      showSourceHandle={false}
    >
      {data.summaryFlag && (
        <div className="mt-1 flex items-center gap-1.5">
          <span className="text-[10px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded-full">
            Summary enabled
          </span>
        </div>
      )}
    </BaseNode>
  );
}
