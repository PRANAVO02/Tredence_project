import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import { Header } from '@/components/layout/Header';
import { NodePalette } from '@/components/panels/NodePalette';
import { WorkflowCanvas } from '@/components/canvas/WorkflowCanvas';
import { NodeFormPanel } from '@/components/forms/NodeFormPanel';
import { SandboxPanel } from '@/components/panels/SandboxPanel';
import { useWorkflowSimulator } from '@/hooks/useWorkflowSimulator';

export default function App() {
  const simulator = useWorkflowSimulator();

  return (
    <ReactFlowProvider>
      <div className="flex flex-col h-screen bg-canvas overflow-hidden">
        {/* Top header */}
        <Header onOpenSandbox={simulator.openSandbox} />

        {/* Main 3-column layout */}
        <div className="flex flex-1 overflow-hidden relative">
          {/* Left: Node palette */}
          <NodePalette />

          {/* Center: Canvas */}
          <WorkflowCanvas />

          {/* Right: Node config form */}
          <NodeFormPanel />

          {/* Bottom: Sandbox overlay */}
          <SandboxPanel
            isOpen={simulator.isOpen}
            isLoading={simulator.isLoading}
            result={simulator.result}
            validationErrors={simulator.validationErrors}
            onClose={simulator.closeSandbox}
            onRun={simulator.runSimulation}
            onReset={simulator.reset}
          />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
