"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, Gauge, PlayCircle, Timer, Workflow } from "lucide-react";

import { WorkflowGraph } from "@/components/workflows/workflow-graph";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { executionLogs, workflows, type ExecutionStatus, type WorkflowStatus } from "@/lib/mock-data";

function workflowStatusVariant(status: WorkflowStatus) {
  if (status === "active") return "success";
  if (status === "paused") return "warning";
  return "destructive";
}

function executionStatusVariant(status: ExecutionStatus) {
  if (status === "success") return "success";
  if (status === "running") return "secondary";
  return "destructive";
}

export default function WorkflowDetailPage() {
  const params = useParams<{ id: string }>();
  const workflow = workflows.find((item) => item.id === params.id);

  if (!workflow) {
    return (
      <Card className="border-border/80 bg-card/95">
        <CardHeader>
          <CardTitle>Workflow not found</CardTitle>
          <CardDescription>
            The selected workflow does not exist in this demo dataset.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/workflows">
            <Button type="button" variant="outline">
              Back to workflows
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const logs = executionLogs.filter((log) => log.workflowId === workflow.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Link href="/workflows" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to workflows
          </Link>
          <h2 className="text-2xl font-semibold tracking-tight">{workflow.name}</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">{workflow.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={workflowStatusVariant(workflow.status)} className="capitalize">
            {workflow.status}
          </Badge>
          <Badge variant="secondary">{workflow.nodes} nodes</Badge>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-border/80 bg-card/95">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Success Rate</p>
              <p className="text-2xl font-semibold">{workflow.successRate}%</p>
            </div>
            <Gauge className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
        <Card className="border-border/80 bg-card/95">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Runs Today</p>
              <p className="text-2xl font-semibold">{workflow.runsToday}</p>
            </div>
            <PlayCircle className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
        <Card className="border-border/80 bg-card/95">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Items Processed</p>
              <p className="text-2xl font-semibold">{workflow.itemsProcessed.toLocaleString()}</p>
            </div>
            <Workflow className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
        <Card className="border-border/80 bg-card/95">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Average Runtime</p>
              <p className="text-2xl font-semibold">1m 24s</p>
            </div>
            <Timer className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
      </section>

      <WorkflowGraph workflowName={workflow.name} />

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Execution Log</CardTitle>
            <CardDescription>Recent runs with status, duration, and processing metrics.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Run ID</TableHead>
                  <TableHead>Started</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Error</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.id}</TableCell>
                    <TableCell>{log.startedAt}</TableCell>
                    <TableCell>
                      <Badge variant={executionStatusVariant(log.status)} className="capitalize">
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.duration}</TableCell>
                    <TableCell>{log.itemsProcessed}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{log.error ?? "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Execution Health</CardTitle>
            <CardDescription>Current reliability for this automation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Overall reliability</span>
                <span className="font-semibold">{workflow.successRate}%</span>
              </div>
              <Progress value={workflow.successRate} className="h-2.5" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Node utilization</span>
                <span className="font-semibold">74%</span>
              </div>
              <Progress value={74} className="h-2.5" />
            </div>
            <div className="rounded-lg border border-amber-300/30 bg-amber-500/10 p-4 text-sm">
              <p className="inline-flex items-center gap-2 font-medium text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Suggestion
              </p>
              <p className="mt-2 text-muted-foreground">
                Add retry logic after the filter branch to reduce intermittent failures from API
                limits.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
