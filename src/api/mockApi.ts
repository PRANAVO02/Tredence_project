import type {
  AutomationAction,
  SimulationResult,
  WorkflowPayload,
  SimulationStep,
} from "@/types/workflow";

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject", "body"] },
  {
    id: "send_slack",
    label: "Send Slack Message",
    params: ["channel", "message"],
  },
  {
    id: "generate_doc",
    label: "Generate Document",
    params: ["template", "recipient"],
  },
  {
    id: "create_ticket",
    label: "Create JIRA Ticket",
    params: ["project", "summary", "priority"],
  },
  {
    id: "update_hris",
    label: "Update HRIS Record",
    params: ["employeeId", "field", "value"],
  },
  {
    id: "schedule_meeting",
    label: "Schedule Meeting",
    params: ["attendees", "title", "duration"],
  },
  {
    id: "generate_pdf",
    label: "Generate PDF Report",
    params: ["template", "outputPath"],
  },
  { id: "send_webhook", label: "Trigger Webhook", params: ["url", "payload"] },
];

// ─── Simulate artificial latency ─────────────────────────────────────────────

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── API functions ────────────────────────────────────────────────────────────

export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300);
  return MOCK_AUTOMATIONS;
}

export async function simulateWorkflow(
  payload: WorkflowPayload
): Promise<SimulationResult> {
  await delay(800);
  const startTime = Date.now();

  const errors: string[] = [];
  const steps: SimulationStep[] = [];

  // Check for actual cycles using DFS
  if (hasCycle(payload.nodes, payload.edges)) {
    return {
      success: false,
      steps: [],
      errors: [
        "Workflow contains a cycle. Please remove circular connections.",
      ],
      duration: Date.now() - startTime,
    };
  }

  // Topological traversal simulation
  const nodeMap = new Map(payload.nodes.map((n) => [n.id, n]));
  const edgeMap = new Map<string, string[]>(); // source -> targets
  const inDegree = new Map<string, number>();

  // Initialize in-degree for all nodes
  for (const node of payload.nodes) {
    inDegree.set(node.id, 0);
  }

  for (const edge of payload.edges) {
    if (!edgeMap.has(edge.source)) edgeMap.set(edge.source, []);
    edgeMap.get(edge.source)!.push(edge.target);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  }

  // Find start node
  const startNode = payload.nodes.find((n) => n.type === "start");
  if (!startNode) {
    return {
      success: false,
      steps: [],
      errors: ["No Start node found in workflow"],
      duration: 0,
    };
  }

  // BFS traversal
  const visited = new Set<string>();
  const queue: string[] = [startNode.id];
  visited.add(startNode.id);

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    const node = nodeMap.get(nodeId);
    if (!node) continue;

    const title =
      node.data.nodeType === "start"
        ? node.data.title
        : node.data.nodeType === "end"
        ? "Workflow End"
        : "title" in node.data
        ? (node.data as { title: string }).title
        : node.id;

    await delay(100);

    const step: SimulationStep = {
      nodeId,
      nodeTitle: title,
      nodeType: node.type,
      status: "success",
      message: getStepMessage(node.type, title),
      timestamp: new Date().toISOString(),
    };

    // Simulate approval auto-threshold
    if (node.type === "approval" && node.data.nodeType === "approval") {
      const threshold = node.data.autoApproveThreshold;
      if (threshold >= 80) {
        step.message = `Auto-approved (threshold: ${threshold}%)`;
      } else {
        step.message = `Pending approval from ${node.data.approverRole} (threshold: ${threshold}%)`;
      }
    }

    steps.push(step);

    const targets = edgeMap.get(nodeId) || [];
    for (const target of targets) {
      if (!visited.has(target)) {
        visited.add(target);
        queue.push(target);
      }
    }
  }

  // Check for unvisited nodes (disconnected)
  for (const node of payload.nodes) {
    if (!visited.has(node.id) && node.type !== "start") {
      errors.push(
        `Node "${
          "title" in node.data ? node.data.title : node.id
        }" is disconnected from the workflow`
      );
    }
  }

  return {
    success: errors.length === 0,
    steps,
    errors,
    duration: Date.now() - startTime,
  };
}

function hasCycle(nodes: any[], edges: any[]): boolean {
  const adj = new Map<string, string[]>();
  for (const node of nodes) adj.set(node.id, []);
  for (const edge of edges) {
    adj.get(edge.source)?.push(edge.target);
  }

  const visited = new Set<string>();
  const inStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    inStack.add(nodeId);
    for (const neighbor of adj.get(nodeId) || []) {
      if (!visited.has(neighbor) && dfs(neighbor)) return true;
      if (inStack.has(neighbor)) return true;
    }
    inStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id) && dfs(node.id)) return true;
  }
  return false;
}

function getStepMessage(type: string, title: string): string {
  switch (type) {
    case "start":
      return `Workflow initiated: ${title}`;
    case "task":
      return `Task assigned and queued: ${title}`;
    case "approval":
      return `Approval request sent: ${title}`;
    case "automated":
      return `Automation executed successfully: ${title}`;
    case "end":
      return `Workflow completed: ${title}`;
    default:
      return `Processed: ${title}`;
  }
}
