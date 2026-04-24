import React from 'react';
import { FormField, TextInput, TextArea } from './shared/FormField';
import { KeyValueEditor } from './shared/KeyValueEditor';
import { useWorkflowStore } from '@/store/workflowStore';
import type { TaskNodeData } from '@/types/workflow';

interface Props {
  nodeId: string;
  data: TaskNodeData;
}

export function TaskNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();

  const update = (patch: Partial<TaskNodeData>) => {
    updateNodeData(nodeId, patch);
  };

  return (
    <div className="space-y-4">
      <FormField label="Task Title" required>
        <TextInput
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="e.g. Collect Documents"
          error={!data.title.trim()}
        />
        {!data.title.trim() && (
          <p className="text-[10px] text-red-400 mt-1">Title is required</p>
        )}
      </FormField>

      <FormField label="Description">
        <TextArea
          value={data.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder="What does this task involve?"
        />
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Assignee">
          <TextInput
            value={data.assignee}
            onChange={(e) => update({ assignee: e.target.value })}
            placeholder="HR Team"
          />
        </FormField>

        <FormField label="Due Date">
          <TextInput
            type="date"
            value={data.dueDate}
            onChange={(e) => update({ dueDate: e.target.value })}
            className="[color-scheme:dark]"
          />
        </FormField>
      </div>

      <KeyValueEditor
        label="Custom Fields"
        items={data.customFields}
        onChange={(customFields) => update({ customFields })}
        keyPlaceholder="field name"
        valuePlaceholder="field value"
      />
    </div>
  );
}
