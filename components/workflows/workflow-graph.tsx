"use client";

import { memo, useMemo } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Panel,
  type Node,
  type Edge,
  Position,
  ReactFlow,
} from "reactflow";
import { Bot, Filter, Mail, Play, TerminalSquare, Timer, Zap } from "lucide-react";

import "reactflow/dist/style.css";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type WorkflowNodeData = {
  label: string;
  subtitle: string;
  icon: "trigger" | "ai" | "filter" | "timer" | "email" | "log";
};

const iconMap = {
  trigger: Zap,
  ai: Bot,
  filter: Filter,
  timer: Timer,
  email: Mail,
  log: TerminalSquare,
};

const nodeColorMap = {
  trigger: "from-emerald-500/20 to-emerald-500/5 text-emerald-700 dark:text-emerald-300",
  ai: "from-sky-500/20 to-sky-500/5 text-sky-700 dark:text-sky-300",
  filter: "from-amber-500/20 to-amber-500/5 text-amber-700 dark:text-amber-300",
  timer: "from-violet-500/20 to-violet-500/5 text-violet-700 dark:text-violet-300",
  email: "from-cyan-500/20 to-cyan-500/5 text-cyan-700 dark:text-cyan-300",
  log: "from-slate-500/20 to-slate-500/5 text-slate-700 dark:text-slate-300",
};

const WorkflowNode = memo(({ data }: { data: WorkflowNodeData }) => {
  const Icon = iconMap[data.icon];

  return (
    <div
      className={cn(
        "min-w-[200px] rounded-xl border border-border/80 bg-gradient-to-br px-4 py-3 shadow-lg",
        nodeColorMap[data.icon],
      )}
    >
      <Handle type="target" position={Position.Left} className="!h-2.5 !w-2.5 !bg-primary" />
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background/80 shadow-inner">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold">{data.label}</p>
          <p className="text-xs text-muted-foreground">{data.subtitle}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="!h-2.5 !w-2.5 !bg-primary" />
    </div>
  );
});

WorkflowNode.displayName = "WorkflowNode";

const nodeTypes = {
  workflowNode: WorkflowNode,
};

export function WorkflowGraph({ workflowName }: { workflowName: string }) {
  const nodes = useMemo<Node<WorkflowNodeData>[]>(
    () => [
      {
        id: "trigger",
        position: { x: 0, y: 160 },
        type: "workflowNode",
        data: {
          label: "Trigger",
          subtitle: "New event received",
          icon: "trigger",
        },
      },
      {
        id: "ai-process",
        position: { x: 280, y: 160 },
        type: "workflowNode",
        data: {
          label: "AI Process",
          subtitle: "Summarize + classify",
          icon: "ai",
        },
      },
      {
        id: "filter",
        position: { x: 560, y: 80 },
        type: "workflowNode",
        data: {
          label: "Filter",
          subtitle: "Confidence > 80%",
          icon: "filter",
        },
      },
      {
        id: "delay",
        position: { x: 560, y: 250 },
        type: "workflowNode",
        data: {
          label: "Delay",
          subtitle: "Wait 5 minutes",
          icon: "timer",
        },
      },
      {
        id: "send-email",
        position: { x: 840, y: 80 },
        type: "workflowNode",
        data: {
          label: "Send Email",
          subtitle: "Notify owner",
          icon: "email",
        },
      },
      {
        id: "audit-log",
        position: { x: 1120, y: 160 },
        type: "workflowNode",
        data: {
          label: "Log Result",
          subtitle: "Store run metrics",
          icon: "log",
        },
      },
    ],
    [],
  );

  const edges = useMemo<Edge[]>(
    () => [
      {
        id: "e1",
        source: "trigger",
        target: "ai-process",
        markerEnd: { type: MarkerType.ArrowClosed },
        animated: true,
        style: { stroke: "var(--primary)", strokeWidth: 2 },
      },
      {
        id: "e2",
        source: "ai-process",
        target: "filter",
        markerEnd: { type: MarkerType.ArrowClosed },
        animated: true,
        style: { stroke: "var(--primary)", strokeWidth: 2 },
      },
      {
        id: "e3",
        source: "ai-process",
        target: "delay",
        markerEnd: { type: MarkerType.ArrowClosed },
        style: { stroke: "var(--muted-foreground)", strokeWidth: 1.6, strokeDasharray: "8 6" },
      },
      {
        id: "e4",
        source: "filter",
        target: "send-email",
        markerEnd: { type: MarkerType.ArrowClosed },
        animated: true,
        style: { stroke: "var(--primary)", strokeWidth: 2 },
      },
      {
        id: "e5",
        source: "send-email",
        target: "audit-log",
        markerEnd: { type: MarkerType.ArrowClosed },
        animated: true,
        style: { stroke: "var(--primary)", strokeWidth: 2 },
      },
      {
        id: "e6",
        source: "delay",
        target: "audit-log",
        markerEnd: { type: MarkerType.ArrowClosed },
        style: { stroke: "var(--muted-foreground)", strokeWidth: 1.5, strokeDasharray: "6 4" },
      },
    ],
    [],
  );

  return (
    <Card className="relative overflow-hidden border-border/80 bg-card/95">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-6">
        <div>
          <p className="text-sm font-semibold">Visual Workflow Builder</p>
          <p className="text-xs text-muted-foreground">{workflowName}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success">Production Ready Layout</Badge>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            6 Nodes • 6 Connections
          </Badge>
        </div>
      </div>

      <div className="h-[460px] bg-gradient-to-b from-muted/10 to-muted/30">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ maxZoom: 1.1, minZoom: 0.6, padding: 0.2 }}
          minZoom={0.4}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        >
          <Controls className="!rounded-lg !border !border-border !bg-card !shadow-sm" />
          <MiniMap
            zoomable
            pannable
            className="!rounded-lg !border !border-border !bg-card"
            nodeStrokeWidth={3}
            maskColor="rgba(15, 23, 42, 0.08)"
          />
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1.2}
            color="var(--border)"
          />
          <Panel position="top-left" className="m-0">
            <div className="rounded-lg border border-border/70 bg-background/80 px-3 py-2 text-xs backdrop-blur">
            <span className="font-medium text-foreground">Live execution preview</span>
            <span className="mx-2 text-muted-foreground">|</span>
            <span className="text-emerald-600 dark:text-emerald-300">
              <Play className="mr-1 inline h-3.5 w-3.5" />
              Running
            </span>
            </div>
          </Panel>
        </ReactFlow>
      </div>
    </Card>
  );
}
