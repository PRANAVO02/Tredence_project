import React from 'react';
import { FormField, TextArea } from './shared/FormField';
import { Toggle } from './shared/FormField';
import { useWorkflowStore } from '@/store/workflowStore';
import type { EndNodeData } from '@/types/workflow';

interface Props {
  nodeId: string;
  data: EndNodeData;
}

export function EndNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();

  const update = (patch: Partial<EndNodeData>) => {
    updateNodeData(nodeId, patch);
  };

  return (
    <div className="space-y-4">
      <FormField label="Completion Message">
        <TextArea
          value={data.endMessage}
          onChange={(e) => update({ endMessage: e.target.value })}
          placeholder="e.g. Workflow completed successfully."
        />
      </FormField>

      <Toggle
        label="Generate execution summary"
        checked={data.summaryFlag}
        onChange={(summaryFlag) => update({ summaryFlag })}
      />

      {data.summaryFlag && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
          <p className="text-[10px] text-red-300 leading-relaxed">
            A summary report will be generated and sent to the initiator when the workflow completes.
          </p>
        </div>
      )}
    </div>
  );
}
