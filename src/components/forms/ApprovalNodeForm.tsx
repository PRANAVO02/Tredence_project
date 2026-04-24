import React from 'react';
import { FormField, TextInput, Select } from './shared/FormField';
import { useWorkflowStore } from '@/store/workflowStore';
import type { ApprovalNodeData } from '@/types/workflow';

const APPROVER_ROLES = [
  { value: 'Manager', label: 'Manager' },
  { value: 'HRBP', label: 'HRBP' },
  { value: 'Director', label: 'Director' },
  { value: 'VP', label: 'VP' },
  { value: 'C-Suite', label: 'C-Suite' },
  { value: 'Legal', label: 'Legal' },
  { value: 'Finance', label: 'Finance' },
];

interface Props {
  nodeId: string;
  data: ApprovalNodeData;
}

export function ApprovalNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();

  const update = (patch: Partial<ApprovalNodeData>) => {
    updateNodeData(nodeId, patch);
  };

  return (
    <div className="space-y-4">
      <FormField label="Step Title">
        <TextInput
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="e.g. Manager Approval"
        />
      </FormField>

      <FormField label="Approver Role">
        <Select
          value={data.approverRole}
          onChange={(e) => update({ approverRole: e.target.value })}
          options={APPROVER_ROLES}
          placeholder="Select a role"
        />
      </FormField>

      <FormField
        label={`Auto-approve Threshold: ${data.autoApproveThreshold}%`}
        hint="Set to 0 to require manual approval. Values above 0 will auto-approve based on the score."
      >
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={data.autoApproveThreshold}
            onChange={(e) => update({ autoApproveThreshold: Number(e.target.value) })}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-text-3">
            <span>Manual (0%)</span>
            <span>Auto (100%)</span>
          </div>
        </div>
      </FormField>

      {data.autoApproveThreshold > 0 && (
        <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
          <span className="text-amber-400 text-[10px] leading-relaxed">
            Items scoring ≥ {data.autoApproveThreshold}% will be automatically approved by the system.
          </span>
        </div>
      )}
    </div>
  );
}
