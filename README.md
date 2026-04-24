# HR Workflow Designer

A fully functional prototype for Tredence Studio's Full Stack Engineering Intern case study.

**Stack:** React 18 · TypeScript · Vite · React Flow · Zustand · Tailwind CSS

---

## Quick Start

```bash
npm install
 
# → http://localhost:5173
```

---

## Architecture

```
src/
├── types/
│   └── workflow.ts            # All TypeScript interfaces — single source of truth
├── api/
│   └── mockApi.ts             # Mock GET /automations & POST /simulate
├── store/
│   └── workflowStore.ts       # Zustand store: nodes, edges, selection, CRUD
├── hooks/
│   └── useWorkflowSimulator.ts # Simulation state machine (idle → loading → result)
├── utils/
│   ├── workflowValidator.ts   # Pure validation logic (no side effects)
│   └── workflowSerializer.ts  # JSON export/import helpers
└── components/
    ├── nodes/
    │   ├── BaseNode.tsx        # Shared node shell (handles, delete, accent bar)
    │   ├── StartNode.tsx
    │   ├── TaskNode.tsx
    │   ├── ApprovalNode.tsx
    │   ├── AutomatedStepNode.tsx
    │   ├── EndNode.tsx
    │   └── index.ts            # nodeTypes registry for React Flow
    ├── forms/
    │   ├── shared/
    │   │   ├── FormField.tsx   # TextInput, TextArea, Select, Toggle primitives
    │   │   └── KeyValueEditor.tsx # Reusable dynamic key-value list editor
    │   ├── StartNodeForm.tsx
    │   ├── TaskNodeForm.tsx
    │   ├── ApprovalNodeForm.tsx
    │   ├── AutomatedStepNodeForm.tsx
    │   ├── EndNodeForm.tsx
    │   └── NodeFormPanel.tsx   # Right-panel container — switches form by nodeType
    ├── panels/
    │   ├── NodePalette.tsx     # Left sidebar — draggable node type cards
    │   └── SandboxPanel.tsx    # Bottom overlay — validation + simulation log
    ├── canvas/
    │   └── WorkflowCanvas.tsx  # React Flow wrapper with drag-drop support
    └── layout/
        └── Header.tsx          # Toolbar: export, import, clear, run
```

---

## Design Decisions

### State Management — Zustand
Zustand was chosen over React Context for the workflow state because it:
- Avoids prop-drilling across the 3-panel layout
- Integrates cleanly with React Flow's `applyNodeChanges` / `applyEdgeChanges`
- Keeps derived state (e.g., `getSelectedNode()`) co-located with mutations

### Node Forms — Controlled Components
All node forms are fully controlled. Each form receives `nodeId` + `data` as props and calls `updateNodeData(nodeId, patch)` on every change. This means:
- The canvas visually updates in real-time as you type in the form panel
- No "save" step required — the store is always in sync
- Adding a new node type only requires: a new data interface, a new form component, and registering it in `NodeFormPanel`

### Validation — Pure Functions
`workflowValidator.ts` is a pure function with zero side effects. It receives `nodes` and `edges` arrays and returns typed `ValidationError[]`. This makes it trivially testable and reusable in both the sandbox panel and connection handlers.

### Mock API — Local Async Fns
Rather than spinning up JSON Server (which requires a separate process), the mock API uses `Promise`-returning async functions with artificial `delay()` calls. This simulates realistic network latency without infrastructure overhead. The interface (`getAutomations`, `simulateWorkflow`) is shaped to be a drop-in replacement for a real HTTP client.

### Simulation — BFS Graph Traversal
The `/simulate` mock performs a real BFS traversal of the workflow graph, following edges from the start node. This means:
- Disconnected nodes are detected and reported
- Cycles cause an early exit with an error
- The execution log reflects the actual graph topology, not just a flat node list

---

## Features Implemented

| Feature | Status |
|---|---|
| Drag-and-drop canvas with 5 node types | ✅ |
| Node config forms (all 5 types) | ✅ |
| Dynamic action params (Automated step) | ✅ |
| Key-value metadata/custom fields | ✅ |
| Mock GET /automations | ✅ |
| Mock POST /simulate with BFS traversal | ✅ |
| Sandbox panel with step-by-step log | ✅ |
| Workflow validation (6 rules) | ✅ |
| JSON Export / Import | ✅ |
| Demo reset / Clear canvas | ✅ |
| Real-time canvas ↔ form sync | ✅ |
| Dark theme, polished UI | ✅ |

## What I'd Add with More Time

- **Undo/Redo** — Zustand's `temporal` middleware (zundo) integrates cleanly
- **Node version history** — store snapshots per-node in the store
- **Auto-layout** — ELK.js or Dagre for automatic graph arrangement
- **Visual validation badges on nodes** — highlight errored nodes directly on canvas
- **Node templates** — pre-built workflow blueprints (onboarding, leave approval, etc.)
- **Backend persistence** — replace mock API with FastAPI + PostgreSQL
- **E2E tests** — Playwright covering drag-drop, form edit, and simulation flow
- **Unit tests** — Jest for `workflowValidator.ts` and `mockApi.ts`
