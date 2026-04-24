import React from 'react';
import { FormField, TextInput } from './shared/FormField';
import { KeyValueEditor } from './shared/KeyValueEditor';
import { useWorkflowStore } from '@/store/workflowStore';
import type { StartNodeData } from '@/types/workflow';

interface Props {
  nodeId: string;
  data: StartNodeData;
}

export function StartNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();

  const update = (patch: Partial<StartNodeData>) => {
    updateNodeData(nodeId, patch);
  };

  return (
    <div className="space-y-4">
      <FormField label="Workflow Title" required>
        <TextInput
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="e.g. Employee Onboarding"
        />
      </FormField>

      <KeyValueEditor
        label="Metadata"
        items={data.metadata}
        onChange={(metadata) => update({ metadata })}
        keyPlaceholder="property"
        valuePlaceholder="value"
      />
    </div>
  );
}
