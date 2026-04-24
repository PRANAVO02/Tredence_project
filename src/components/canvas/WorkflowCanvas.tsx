import React, { useCallback, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type OnConnectStartParams,
  type ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '@/store/workflowStore';
import { nodeTypes } from '@/components/nodes';

export function WorkflowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  // ─── Drag-and-drop from palette ───────────────────────────────────────────

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      addNode(type, position);
    },
    [reactFlowInstance, addNode]
  );

  // ─── Click on pane to deselect ────────────────────────────────────────────

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return (
    <div ref={reactFlowWrapper} className="flex-1 relative bg-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        defaultEdgeOptions={{
          animated: true,
          style: { strokeWidth: 2, stroke: '#252A3D' },
        }}
        connectionLineStyle={{ strokeWidth: 2, stroke: '#FF6B35' }}
        deleteKeyCode="Delete"
        multiSelectionKeyCode="Shift"
        className="workflow-canvas"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#1E2333"
        />
        <Controls
          className="!bg-surface !border-border !shadow-lg"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={(node) => {
            const colors: Record<string, string> = {
              start: '#10B981',
              task: '#3B82F6',
              approval: '#F59E0B',
              automated: '#8B5CF6',
              end: '#EF4444',
            };
            return colors[node.type ?? ''] ?? '#252A3D';
          }}
          nodeStrokeWidth={0}
          maskColor="rgba(10,12,20,0.85)"
          className="!bg-surface !border !border-border !rounded-xl !shadow-lg"
        />
      </ReactFlow>

      {/* Empty state hint */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-2">
            <p className="text-text-3 text-sm">Drag nodes from the left panel</p>
            <p className="text-text-3 text-xs">or use the toolbar to reset the demo</p>
          </div>
        </div>
      )}
    </div>
  );
}
