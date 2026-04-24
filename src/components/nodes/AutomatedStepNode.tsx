import { type NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { AutomatedStepNodeData } from '@/types/workflow';

const ACTION_LABELS: Record<string, string> = {
  send_email: 'Send Email',
  send_slack: 'Slack Message',
  generate_doc: 'Generate Doc',
  create_ticket: 'Create Ticket',
  update_hris: 'Update HRIS',
  schedule_meeting: 'Schedule Meeting',
  generate_pdf: 'Generate PDF',
  send_webhook: 'Webhook',
};

export function AutomatedStepNode({ id, data, selected }: NodeProps<AutomatedStepNodeData>) {
  const actionLabel = data.actionId ? (ACTION_LABELS[data.actionId] ?? data.actionId) : 'No action selected';

  return (
    <BaseNode
      id={id}
      selected={selected}
      accentColor="#8B5CF6"
      dimColor="rgba(139,92,246,0.15)"
      icon={<Zap size={14} />}
      label={data.title || 'Automated Step'}
      badge="AUTO"
      subtitle={actionLabel}
    >
      {data.actionId && Object.keys(data.actionParams).length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {Object.entries(data.actionParams)
            .slice(0, 2)
            .map(([key, val]) => (
              <span
                key={key}
                className="text-[10px] bg-purple-500/10 text-purple-300 px-1.5 py-0.5 rounded-md font-mono truncate max-w-[100px]"
              >
                {key}: {val || '…'}
              </span>
            ))}
        </div>
      )}
    </BaseNode>
  );
}
