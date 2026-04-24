import React from 'react';
import { type NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { StartNodeData } from '@/types/workflow';

export function StartNode({ id, data, selected }: NodeProps<StartNodeData>) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      accentColor="#10B981"
      dimColor="rgba(16,185,129,0.15)"
      icon={<Play size={14} fill="currentColor" />}
      label={data.title || 'Start'}
      badge="START"
      showTargetHandle={false}
    >
      {data.metadata.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {data.metadata.slice(0, 2).map((kv) => (
            <span
              key={kv.id}
              className="text-[10px] bg-surface-3 text-text-3 px-1.5 py-0.5 rounded-md font-mono"
            >
              {kv.key}: {kv.value}
            </span>
          ))}
          {data.metadata.length > 2 && (
            <span className="text-[10px] text-text-3">+{data.metadata.length - 2} more</span>
          )}
        </div>
      )}
    </BaseNode>
  );
}
