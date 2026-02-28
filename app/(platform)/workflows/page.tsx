"use client";

import Link from "next/link";
import { Activity, Clock3, Layers2, Play, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";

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
import { type WorkflowStatus, workflows } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const filters: Array<{ label: string; value: WorkflowStatus | "all" }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Paused", value: "paused" },
  { label: "Error", value: "error" },
];

function statusBadgeVariant(status: WorkflowStatus) {
  if (status === "active") return "success";
  if (status === "paused") return "warning";
  return "destructive";
}

export default function WorkflowsPage() {
  const [selectedFilter, setSelectedFilter] = useState<WorkflowStatus | "all">("all");

  const visibleWorkflows = useMemo(() => {
    if (selectedFilter === "all") return workflows;
    return workflows.filter((workflow) => workflow.status === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="space-y-6">
      <Card className="border-border/80 bg-card/95">
        <CardHeader className="space-y-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-2xl">Workflow Library</CardTitle>
            <CardDescription>
              Manage, monitor, and optimize your automations in one place.
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                type="button"
                size="sm"
                variant={selectedFilter === filter.value ? "default" : "outline"}
                onClick={() => setSelectedFilter(filter.value)}
                className={cn(
                  "rounded-full",
                  selectedFilter === filter.value ? "bg-emerald-600 hover:bg-emerald-500" : "",
                )}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {visibleWorkflows.map((workflow) => (
          <Card
            key={workflow.id}
            className="group overflow-hidden border-border/80 bg-card/95 transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-lg">{workflow.name}</CardTitle>
                  <CardDescription>{workflow.description}</CardDescription>
                </div>
                <Badge variant={statusBadgeVariant(workflow.status)} className="capitalize">
                  {workflow.status}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div className="rounded-lg border border-border/70 bg-background/70 p-3">
                  <p className="text-xs text-muted-foreground">Last Run</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium">
                    <Clock3 className="h-3.5 w-3.5 text-primary" />
                    {workflow.lastRun}
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/70 p-3">
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" />
                    {workflow.successRate}%
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/70 p-3">
                  <p className="text-xs text-muted-foreground">Nodes</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium">
                    <Layers2 className="h-3.5 w-3.5 text-primary" />
                    {workflow.nodes}
                  </p>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/70 p-3">
                  <p className="text-xs text-muted-foreground">Runs Today</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium">
                    <Activity className="h-3.5 w-3.5 text-primary" />
                    {workflow.runsToday}
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Reliability</span>
                  <span className="font-medium">{workflow.successRate}%</span>
                </div>
                <Progress value={workflow.successRate} />
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Trigger: {workflow.trigger}</p>
                <Link href={`/workflows/${workflow.id}`}>
                  <Button type="button" size="sm" className="rounded-lg bg-emerald-600 hover:bg-emerald-500">
                    <Play className="h-3.5 w-3.5" />
                    View Details
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
