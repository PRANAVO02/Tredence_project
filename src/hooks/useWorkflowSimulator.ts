import { useState, useCallback } from 'react';
import { simulateWorkflow } from '@/api/mockApi';
import { serializeWorkflow } from '@/utils/workflowSerializer';
import { validateWorkflow } from '@/utils/workflowValidator';
import { useWorkflowStore } from '@/store/workflowStore';
import type { SimulationResult, ValidationError } from '@/types/workflow';

interface SimulatorState {
  isOpen: boolean;
  isLoading: boolean;
  result: SimulationResult | null;
  validationErrors: ValidationError[];
}

export function useWorkflowSimulator() {
  const [state, setState] = useState<SimulatorState>({
    isOpen: false,
    isLoading: false,
    result: null,
    validationErrors: [],
  });

  const { nodes, edges } = useWorkflowStore();

  const openSandbox = useCallback(() => {
    setState((s) => ({ ...s, isOpen: true }));
  }, []);

  const closeSandbox = useCallback(() => {
    setState((s) => ({ ...s, isOpen: false }));
  }, []);

  const runSimulation = useCallback(async () => {
    // Validate first
    const validationErrors = validateWorkflow(nodes, edges);
    const hasErrors = validationErrors.some((e) => e.severity === 'error');

    if (hasErrors) {
      setState((s) => ({ ...s, validationErrors, result: null }));
      return;
    }

    setState((s) => ({ ...s, isLoading: true, validationErrors, result: null }));

    try {
      const payload = serializeWorkflow(nodes, edges);
      const result = await simulateWorkflow(payload);
      setState((s) => ({ ...s, isLoading: false, result }));
    } catch (err) {
      setState((s) => ({
        ...s,
        isLoading: false,
        result: {
          success: false,
          steps: [],
          errors: [err instanceof Error ? err.message : 'Unknown error'],
          duration: 0,
        },
      }));
    }
  }, [nodes, edges]);

  const reset = useCallback(() => {
    setState({ isOpen: state.isOpen, isLoading: false, result: null, validationErrors: [] });
  }, [state.isOpen]);

  return { ...state, openSandbox, closeSandbox, runSimulation, reset };
}
