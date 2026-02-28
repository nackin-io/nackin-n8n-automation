export type WorkflowStatus = "active" | "paused" | "error";
export type ExecutionStatus = "success" | "failed" | "running";

export interface Workflow {
  id: string;
  name: string;
  status: WorkflowStatus;
  lastRun: string;
  successRate: number;
  nodes: number;
  trigger: string;
  description: string;
  runsToday: number;
  itemsProcessed: number;
}

export interface ExecutionLog {
  id: string;
  workflowId: string;
  startedAt: string;
  status: ExecutionStatus;
  duration: string;
  itemsProcessed: number;
  error?: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  nodes: number;
  setupTime: string;
}

export interface IntegrationConnection {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  syncedAt: string;
}

export const workflows: Workflow[] = [
  {
    id: "lead-enrichment",
    name: "Lead Enrichment + Routing",
    status: "active",
    lastRun: "2 min ago",
    successRate: 98,
    nodes: 12,
    trigger: "HubSpot New Lead",
    description: "Enrich inbound leads with AI scoring and route to sales reps.",
    runsToday: 48,
    itemsProcessed: 926,
  },
  {
    id: "invoice-automation",
    name: "Invoice OCR + Approval",
    status: "active",
    lastRun: "7 min ago",
    successRate: 95,
    nodes: 9,
    trigger: "Email Attachment",
    description: "Extract invoice data, validate totals, and push to accounting.",
    runsToday: 34,
    itemsProcessed: 410,
  },
  {
    id: "social-posting",
    name: "Social Media Scheduler",
    status: "paused",
    lastRun: "4 hours ago",
    successRate: 93,
    nodes: 7,
    trigger: "Scheduled",
    description: "Posts approved content to LinkedIn, X, and Instagram.",
    runsToday: 8,
    itemsProcessed: 122,
  },
  {
    id: "support-priority",
    name: "Support Ticket Prioritization",
    status: "active",
    lastRun: "5 min ago",
    successRate: 97,
    nodes: 11,
    trigger: "Zendesk New Ticket",
    description: "Classifies incoming tickets, tags urgency, and alerts on-call.",
    runsToday: 59,
    itemsProcessed: 1220,
  },
  {
    id: "renewal-alerts",
    name: "Renewal Risk Alerts",
    status: "error",
    lastRun: "18 min ago",
    successRate: 74,
    nodes: 10,
    trigger: "Stripe Subscription Event",
    description: "Detects high-risk accounts and alerts CSM for intervention.",
    runsToday: 27,
    itemsProcessed: 351,
  },
  {
    id: "onboarding-flow",
    name: "Customer Onboarding Journey",
    status: "active",
    lastRun: "1 min ago",
    successRate: 99,
    nodes: 14,
    trigger: "Closed-Won Opportunity",
    description: "Creates accounts, sends welcome kits, and schedules kickoff calls.",
    runsToday: 41,
    itemsProcessed: 668,
  },
];

export const executionLogs: ExecutionLog[] = [
  {
    id: "run-1001",
    workflowId: "lead-enrichment",
    startedAt: "Today, 14:42",
    status: "success",
    duration: "00:01:12",
    itemsProcessed: 42,
  },
  {
    id: "run-1002",
    workflowId: "lead-enrichment",
    startedAt: "Today, 14:28",
    status: "success",
    duration: "00:01:03",
    itemsProcessed: 37,
  },
  {
    id: "run-1003",
    workflowId: "support-priority",
    startedAt: "Today, 14:20",
    status: "running",
    duration: "00:00:39",
    itemsProcessed: 18,
  },
  {
    id: "run-1004",
    workflowId: "renewal-alerts",
    startedAt: "Today, 14:11",
    status: "failed",
    duration: "00:00:54",
    itemsProcessed: 12,
    error: "Stripe API rate limit exceeded",
  },
  {
    id: "run-1005",
    workflowId: "invoice-automation",
    startedAt: "Today, 13:58",
    status: "success",
    duration: "00:02:16",
    itemsProcessed: 21,
  },
  {
    id: "run-1006",
    workflowId: "onboarding-flow",
    startedAt: "Today, 13:45",
    status: "success",
    duration: "00:03:08",
    itemsProcessed: 15,
  },
  {
    id: "run-1007",
    workflowId: "support-priority",
    startedAt: "Today, 13:31",
    status: "success",
    duration: "00:01:47",
    itemsProcessed: 55,
  },
  {
    id: "run-1008",
    workflowId: "invoice-automation",
    startedAt: "Today, 13:19",
    status: "failed",
    duration: "00:01:22",
    itemsProcessed: 9,
    error: "OCR confidence below threshold",
  },
  {
    id: "run-1009",
    workflowId: "lead-enrichment",
    startedAt: "Today, 13:03",
    status: "success",
    duration: "00:01:09",
    itemsProcessed: 33,
  },
  {
    id: "run-1010",
    workflowId: "renewal-alerts",
    startedAt: "Today, 12:44",
    status: "success",
    duration: "00:01:36",
    itemsProcessed: 17,
  },
];

export const templates: Template[] = [
  {
    id: "template-lead-nurturing",
    name: "Lead Nurturing",
    category: "Marketing",
    description:
      "Capture leads, personalize follow-up emails, and score engagement automatically.",
    nodes: 8,
    setupTime: "~10 min",
  },
  {
    id: "template-invoice-processing",
    name: "Invoice Processing",
    category: "Finance",
    description:
      "Extract invoice details from email attachments and sync to your finance stack.",
    nodes: 11,
    setupTime: "~15 min",
  },
  {
    id: "template-social-media-posting",
    name: "Social Media Posting",
    category: "Content",
    description:
      "Schedule and publish approved social content with audit-friendly logging.",
    nodes: 7,
    setupTime: "~8 min",
  },
  {
    id: "template-customer-onboarding",
    name: "Customer Onboarding",
    category: "Customer Success",
    description:
      "Kick off onboarding tasks, notify teams, and deliver personalized welcome journeys.",
    nodes: 13,
    setupTime: "~20 min",
  },
  {
    id: "template-support-ticket-routing",
    name: "Support Ticket Routing",
    category: "Support",
    description:
      "Classify support tickets with AI, route by urgency, and trigger instant escalation.",
    nodes: 9,
    setupTime: "~12 min",
  },
];

export const connections: IntegrationConnection[] = [
  {
    id: "gmail",
    name: "Gmail",
    description: "Send notifications and parse incoming emails.",
    connected: true,
    syncedAt: "Synced 3 min ago",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Post alerts to channels and trigger workflow approvals.",
    connected: true,
    syncedAt: "Synced 1 min ago",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Track payments, subscriptions, and failed charge events.",
    connected: false,
    syncedAt: "Not connected",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    description: "Create and update contacts, deals, and lifecycle stages.",
    connected: true,
    syncedAt: "Synced 9 min ago",
  },
  {
    id: "shopify",
    name: "Shopify",
    description: "Sync orders and customer events to automation flows.",
    connected: false,
    syncedAt: "Not connected",
  },
  {
    id: "notion",
    name: "Notion",
    description: "Write execution summaries and workflow docs to Notion.",
    connected: true,
    syncedAt: "Synced 14 min ago",
  },
  {
    id: "airtable",
    name: "Airtable",
    description: "Update records and trigger no-code operations logic.",
    connected: true,
    syncedAt: "Synced 6 min ago",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Send customer alerts and support updates in real time.",
    connected: false,
    syncedAt: "Not connected",
  },
];

export const executionTrend = [
  { day: "Mon", executions: 142, errors: 4, items: 1840 },
  { day: "Tue", executions: 158, errors: 6, items: 2210 },
  { day: "Wed", executions: 171, errors: 5, items: 2475 },
  { day: "Thu", executions: 189, errors: 8, items: 2731 },
  { day: "Fri", executions: 214, errors: 9, items: 2944 },
  { day: "Sat", executions: 196, errors: 7, items: 2608 },
  { day: "Sun", executions: 121, errors: 3, items: 1509 },
];

export const statusDistribution = [
  {
    name: "Active",
    value: workflows.filter((workflow) => workflow.status === "active").length,
    color: "var(--chart-1)",
  },
  {
    name: "Paused",
    value: workflows.filter((workflow) => workflow.status === "paused").length,
    color: "var(--chart-3)",
  },
  {
    name: "Error",
    value: workflows.filter((workflow) => workflow.status === "error").length,
    color: "var(--chart-4)",
  },
];

export const dashboardStats = {
  workflowsRunning: workflows.filter((workflow) => workflow.status === "active").length,
  executionsToday: workflows.reduce((acc, workflow) => acc + workflow.runsToday, 0),
  itemsProcessed: workflows.reduce((acc, workflow) => acc + workflow.itemsProcessed, 0),
  errors: executionLogs.filter((log) => log.status === "failed").length,
  timeSaved: "43h",
};
