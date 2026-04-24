import React from 'react';
import { Plus, X } from 'lucide-react';
import type { KeyValue } from '@/types/workflow';

interface KeyValueEditorProps {
  label: string;
  items: KeyValue[];
  onChange: (items: KeyValue[]) => void;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
}

export function KeyValueEditor({
  label,
  items,
  onChange,
  keyPlaceholder = 'key',
  valuePlaceholder = 'value',
}: KeyValueEditorProps) {
  const addItem = () => {
    onChange([...items, { id: `kv_${Date.now()}`, key: '', value: '' }]);
  };

  const removeItem = (id: string) => {
    onChange(items.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: 'key' | 'value', value: string) => {
    onChange(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-text-2">{label}</label>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 text-[11px] text-accent hover:text-accent-hover transition-colors px-2 py-0.5 rounded-md hover:bg-accent-dim"
        >
          <Plus size={11} /> Add
        </button>
      </div>

      {items.length === 0 && (
        <p className="text-[11px] text-text-3 italic py-1">No entries yet. Click Add to begin.</p>
      )}

      <div className="space-y-1.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-1.5">
            <input
              className="flex-1 bg-surface-3 border border-border text-text text-xs rounded-lg px-2.5 py-1.5 placeholder:text-text-3 focus:outline-none focus:border-accent/60 transition-colors"
              placeholder={keyPlaceholder}
              value={item.key}
              onChange={(e) => updateItem(item.id, 'key', e.target.value)}
            />
            <span className="text-text-3 text-xs">:</span>
            <input
              className="flex-1 bg-surface-3 border border-border text-text text-xs rounded-lg px-2.5 py-1.5 placeholder:text-text-3 focus:outline-none focus:border-accent/60 transition-colors"
              placeholder={valuePlaceholder}
              value={item.value}
              onChange={(e) => updateItem(item.id, 'value', e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="p-1 text-text-3 hover:text-red-400 transition-colors rounded-md hover:bg-red-500/10"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
