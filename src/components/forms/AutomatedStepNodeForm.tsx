import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { FormField, TextInput, Select } from './shared/FormField';
import { useWorkflowStore } from '@/store/workflowStore';
import { getAutomations } from '@/api/mockApi';
import type { AutomatedStepNodeData, AutomationAction } from '@/types/workflow';

interface Props {
  nodeId: string;
  data: AutomatedStepNodeData;
}

export function AutomatedStepNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations().then((a) => {
      setActions(a);
      setLoading(false);
    });
  }, []);

  const update = (patch: Partial<AutomatedStepNodeData>) => {
    updateNodeData(nodeId, patch);
  };

  const selectedAction = actions.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    const action = actions.find((a) => a.id === actionId);
    // Reset params when action changes
    const actionParams: Record<string, string> = {};
    if (action) {
      action.params.forEach((p) => {
        actionParams[p] = data.actionParams[p] ?? '';
      });
    }
    update({ actionId, actionParams });
  };

  const updateParam = (param: string, value: string) => {
    update({ actionParams: { ...data.actionParams, [param]: value } });
  };

  return (
    <div className="space-y-4">
      <FormField label="Step Title">
        <TextInput
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="e.g. Send Welcome Email"
        />
      </FormField>

      <FormField label="Automation Action" required>
        {loading ? (
          <div className="flex items-center gap-2 text-text-3 text-xs py-2">
            <Loader2 size={12} className="animate-spin" />
            Loading actions…
          </div>
        ) : (
          <Select
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            options={actions.map((a) => ({ value: a.id, label: a.label }))}
            placeholder="— Select an action —"
          />
        )}
      </FormField>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="space-y-3 border-t border-border pt-3">
          <p className="text-[11px] text-text-3 font-medium uppercase tracking-wider">
            Action Parameters
          </p>
          {selectedAction.params.map((param) => (
            <FormField key={param} label={formatParamLabel(param)}>
              <TextInput
                value={data.actionParams[param] ?? ''}
                onChange={(e) => updateParam(param, e.target.value)}
                placeholder={`Enter ${param}`}
              />
            </FormField>
          ))}
        </div>
      )}
    </div>
  );
}

function formatParamLabel(param: string): string {
  return param
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}
