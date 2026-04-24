# Test Verification Guide

## Quick Start

```bash
npm install
npm run dev
# Visit http://localhost:5173
```

## Expected Behavior After Fixes

### ✅ Test 1: Demo Workflow Runs Successfully

1. App loads with the demo "Employee Onboarding" workflow
2. All 5 nodes are visible in a vertical line (centered)
3. Click the **"Run"** button in the header
4. **Expected Result**:
   - Panel shows "Simulation succeeded"
   - 5 execution steps appear (Start → Task → Approval → Automated → End)
   - No error messages
   - Total duration ~500ms (5 steps × 100ms delay)

### ✅ Test 2: Create Invalid Workflow (Cycle)

1. Create a new workflow:
   - Start node
   - Task node
   - Connect back: Task → Start
2. Click **"Run"**
3. **Expected Result**:
   - Error panel shows: "Workflow contains a cycle. Please remove circular connections."
   - No execution steps shown
   - Clear, actionable error message

### ✅ Test 3: Disconnected Nodes Detection

1. Create:
   - Start node
   - Task node (not connected)
   - End node
2. Connect only: Start → End
3. Click **"Run"**
4. **Expected Result**:
   - Warning appears: 'Node "New Task" is disconnected from the workflow'
   - Execution still completes (warnings don't block)
   - Shows Start and End steps only

### ✅ Test 4: Node Form Sync

1. Select Task node in canvas
2. In right panel, change title to "Review Application"
3. **Expected Result**:
   - Canvas updates in real-time
   - Form input stays in sync with workflow

### ✅ Test 5: Approval Auto-Approval

1. Select Approval node
2. Set "Auto-approve threshold" to 85%
3. Run simulation
4. **Expected Result**:
   - Approval step shows: "Auto-approved (threshold: 85%)"

## What Was Fixed

### Before

- ❌ "Cycle detected at node_automated_1" error on demo load
- ❌ False positive cycles when workflow had merge nodes
- ❌ Confusing node positioning (scattered across canvas)

### After

- ✅ Demo workflow validates and runs cleanly
- ✅ Proper DFS cycle detection (only real cycles detected)
- ✅ Clean vertical layout (easy to follow)
- ✅ Better error messages

## File Changes

- `src/store/workflowStore.ts`: Fixed INITIAL_EDGES + node positions
- `src/api/mockApi.ts`: Improved cycle detection algorithm

---

**Ready to test!** The app should now run without errors.
