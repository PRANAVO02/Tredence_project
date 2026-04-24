import React from 'react';
import {
  X,
  Play,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronRight,
  Clock,
  RotateCcw,
} from 'lucide-react';
import clsx from 'clsx';
import type { SimulationStep, ValidationError } from '@/types/workflow';

const NODE_TYPE_COLORS: Record<string, string> = {
  start:     '#10B981',
  task:      '#3B82F6',
  approval:  '#F59E0B',
  automated: '#8B5CF6',
  end:       '#EF4444',
};

interface SandboxPanelProps {
  isOpen: boolean;
  isLoading: boolean;
  result: { success: boolean; steps: SimulationStep[]; errors: string[]; duration: number } | null;
  validationErrors: ValidationError[];
  onClose: () => void;
  onRun: () => void;
  onReset: () => void;
}

export function SandboxPanel({
  isOpen,
  isLoading,
  result,
  validationErrors,
  onClose,
  onRun,
  onReset,
}: SandboxPanelProps) {
  if (!isOpen) return null;

  const hardErrors = validationErrors.filter((e) => e.severity === 'error');
  const warnings   = validationErrors.filter((e) => e.severity === 'warning');

  return (
    <div className="absolute inset-x-0 bottom-0 z-50 flex flex-col animate-slide-up"
      style={{ height: '380px' }}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-canvas/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-surface border-t border-border flex flex-col h-full shadow-[0_-8px_40px_rgba(0,0,0,0.5)]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-accent/15 flex items-center justify-center">
              <Play size={12} className="text-accent" fill="currentColor" />
            </div>
            <div>
              <h3 className="text-text text-sm font-semibold">Workflow Sandbox</h3>
              <p className="text-text-3 text-[10px]">Simulate & validate your workflow</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={onReset}
                className="flex items-center gap-1.5 text-xs text-text-2 hover:text-text px-2.5 py-1.5 rounded-lg hover:bg-surface-3 transition-colors"
              >
                <RotateCcw size={11} /> Reset
              </button>
            )}
            <button
              onClick={onRun}
              disabled={isLoading}
              className={clsx(
                'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                isLoading
                  ? 'bg-surface-3 text-text-3 cursor-not-allowed'
                  : 'bg-accent hover:bg-accent-hover text-white shadow-[0_0_12px_rgba(255,107,53,0.3)]'
              )}
            >
              {isLoading ? (
                <><Loader2 size={12} className="animate-spin" /> Running…</>
              ) : (
                <><Play size={12} fill="currentColor" /> Run Simulation</>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-text-3 hover:text-text hover:bg-surface-3 rounded-lg transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex">
          {/* Left: Validation errors / warnings */}
          <div className="w-[260px] flex-shrink-0 border-r border-border overflow-y-auto p-4 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-3 mb-3">
              Validation
            </p>

            {validationErrors.length === 0 ? (
              <div className="flex items-center gap-2 text-emerald-400 text-xs">
                <CheckCircle2 size={13} />
                All checks passed
              </div>
            ) : (
              <div className="space-y-2">
                {hardErrors.map((e, i) => (
                  <ValidationBadge key={i} error={e} />
                ))}
                {warnings.map((e, i) => (
                  <ValidationBadge key={i} error={e} />
                ))}
              </div>
            )}
          </div>

          {/* Right: Simulation log */}
          <div className="flex-1 overflow-y-auto p-4">
            {!result && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-text-3">
                <div className="w-12 h-12 rounded-2xl bg-surface-3 flex items-center justify-center">
                  <Play size={20} className="text-text-3" />
                </div>
                <p className="text-sm">Click "Run Simulation" to test your workflow</p>
              </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-text-3">
                <Loader2 size={24} className="animate-spin text-accent" />
                <p className="text-sm text-text-2">Simulating workflow execution…</p>
              </div>
            )}

            {result && (
              <div className="space-y-3">
                {/* Summary */}
                <div
                  className={clsx(
                    'flex items-center justify-between rounded-lg px-4 py-2.5 border',
                    result.success
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                      : 'bg-red-500/10 border-red-500/25 text-red-400'
                  )}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {result.success ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {result.success ? 'Simulation successful' : 'Simulation failed'}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] opacity-75">
                    <Clock size={11} />
                    {result.duration}ms
                  </div>
                </div>

                {/* API errors */}
                {result.errors.map((err, i) => (
                  <div key={i} className="flex items-start gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <XCircle size={12} className="text-red-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-red-300">{err}</p>
                  </div>
                ))}

                {/* Step log */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-3">
                    Execution Log
                  </p>
                  {result.steps.map((step, idx) => (
                    <StepRow key={step.nodeId} step={step} index={idx + 1} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepRow({ step, index }: { step: SimulationStep; index: number }) {
  const color = NODE_TYPE_COLORS[step.nodeType] ?? '#888';
  const ts = new Date(step.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="flex items-start gap-3 p-2.5 rounded-lg bg-surface-2 border border-border hover:border-border-2 transition-colors">
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5"
        style={{ background: `${color}22`, color }}
      >
        {index}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text truncate">{step.nodeTitle}</span>
          <span
            className="text-[9px] uppercase px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0"
            style={{ background: `${color}22`, color }}
          >
            {step.nodeType}
          </span>
        </div>
        <p className="text-[11px] text-text-3 mt-0.5">{step.message}</p>
      </div>
      <div className="flex items-center gap-1 text-[10px] text-text-3 flex-shrink-0 font-mono">
        <Clock size={9} />
        {ts}
      </div>
    </div>
  );
}

function ValidationBadge({ error }: { error: ValidationError }) {
  const isError = error.severity === 'error';
  return (
    <div
      className={clsx(
        'flex items-start gap-2 rounded-lg p-2.5 border text-xs',
        isError
          ? 'bg-red-500/10 border-red-500/20 text-red-300'
          : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
      )}
    >
      {isError ? <XCircle size={11} className="mt-0.5 flex-shrink-0" /> : <AlertTriangle size={11} className="mt-0.5 flex-shrink-0" />}
      <span className="leading-relaxed">{error.message}</span>
    </div>
  );
}
