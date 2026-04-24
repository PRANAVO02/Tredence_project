import { type NodeProps } from 'reactflow';
import { ShieldCheck } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { ApprovalNodeData } from '@/types/workflow';

export function ApprovalNode({ id, data, selected }: NodeProps<ApprovalNodeData>) {
  const threshold = data.autoApproveThreshold;
  const isAutoApprove = threshold > 0;

  return (
    <BaseNode
      id={id}
      selected={selected}
      accentColor="#F59E0B"
      dimColor="rgba(245,158,11,0.15)"
      icon={<ShieldCheck size={14} />}
      label={data.title || 'Approval'}
      badge="APPROVAL"
      subtitle={data.approverRole}
    >
      {isAutoApprove && (
        <div className="mt-1 flex items-center gap-1.5">
          <div className="flex-1 h-1 bg-surface-3 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-300"
              style={{ width: `${threshold}%` }}
            />
          </div>
          <span className="text-[10px] text-amber-400 font-mono">{threshold}%</span>
        </div>
      )}
    </BaseNode>
  );
}
