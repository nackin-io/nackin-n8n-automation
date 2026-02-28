"use client";

import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Clock3,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  dashboardStats,
  executionTrend,
  statusDistribution,
  workflows,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statCards = [
  {
    label: "Workflows Running",
    value: dashboardStats.workflowsRunning,
    subtext: "+2 from yesterday",
    icon: PlayCircle,
  },
  {
    label: "Executions Today",
    value: dashboardStats.executionsToday,
    subtext: "+12% day-over-day",
    icon: Activity,
  },
  {
    label: "Items Processed",
    value: dashboardStats.itemsProcessed.toLocaleString(),
    subtext: "Across all active automations",
    icon: Sparkles,
  },
  {
    label: "Errors",
    value: dashboardStats.errors,
    subtext: "Within acceptable threshold",
    icon: AlertTriangle,
  },
  {
    label: "Time Saved",
    value: dashboardStats.timeSaved,
    subtext: "Estimated this week",
    icon: Clock3,
  },
];

function statusBadgeVariant(status: "active" | "paused" | "error") {
  if (status === "active") return "success";
  if (status === "paused") return "warning";
  return "destructive";
}

export default function DashboardPage() {
  const [chartsReady, setChartsReady] = useState(false);

  useEffect(() => {
    setChartsReady(true);
  }, []);

  return (
    <div className="space-y-6 md:space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card className="relative overflow-hidden border-border/80 bg-card/95">
          <div className="absolute -top-28 right-[-18%] h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">Run Automations Like a Pro</CardTitle>
            <CardDescription className="max-w-xl text-sm md:text-base">
              A polished n8n/Make-style control center with visual flows, execution analytics, and
              instant template onboarding.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Link
              href="/workflows/lead-enrichment"
              className={cn(buttonVariants({ variant: "success" }), "rounded-lg")}
            >
              Open Workflow Graph
            </Link>
            <Link href="/templates" className={cn(buttonVariants({ variant: "outline" }), "rounded-lg")}>
              Browse Templates
            </Link>
          </CardContent>
        </Card>

        <Card className="border-emerald-300/30 bg-emerald-500/10">
          <CardHeader>
            <CardTitle className="text-base">System Health</CardTitle>
            <CardDescription>Last 24 hours</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Success rate</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-300">96.8%</span>
              </div>
              <Progress value={96.8} className="h-2.5" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Queue load</span>
                <span className="font-semibold">42%</span>
              </div>
              <Progress value={42} className="h-2.5" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Resource usage</span>
                <span className="font-semibold">58%</span>
              </div>
              <Progress value={58} className="h-2.5" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((stat) => (
          <Card key={stat.label} className="border-border/80 bg-card/95">
            <CardHeader className="pb-3">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{stat.subtext}</p>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Execution Volume</CardTitle>
            <CardDescription>Weekly trend of total runs and errors</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pl-0">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={executionTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="executionsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="errorsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
                  <XAxis dataKey="day" stroke="rgb(var(--muted-foreground))" />
                  <YAxis stroke="rgb(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid rgb(var(--border))",
                      background: "rgb(var(--card))",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="errors"
                    stroke="var(--chart-4)"
                    fillOpacity={1}
                    fill="url(#errorsGradient)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="executions"
                    stroke="var(--chart-1)"
                    fillOpacity={1}
                    fill="url(#executionsGradient)"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full animate-pulse rounded-lg bg-muted/60" />
            )}
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Workflow Status Mix</CardTitle>
            <CardDescription>Current active vs paused vs error</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <div className="h-[210px]">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={92}
                      paddingAngle={3}
                    >
                      {statusDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid rgb(var(--border))",
                        background: "rgb(var(--card))",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full animate-pulse rounded-lg bg-muted/60" />
              )}
            </div>
            <div className="space-y-2">
              {statusDistribution.map((status) => (
                <div key={status.name} className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: status.color }}
                    />
                    {status.name}
                  </span>
                  <span className="font-semibold">{status.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Top Workflows</CardTitle>
            <CardDescription>High-performing automations in the last 24h</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {workflows.slice(0, 4).map((workflow) => (
              <Link
                key={workflow.id}
                href={`/workflows/${workflow.id}`}
                className="group flex flex-col gap-2 rounded-lg border border-border/80 bg-background/70 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{workflow.name}</p>
                    <p className="text-xs text-muted-foreground">{workflow.trigger}</p>
                  </div>
                  <Badge variant={statusBadgeVariant(workflow.status)}>{workflow.status}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Success rate: {workflow.successRate}%</span>
                  <span className="inline-flex items-center gap-1 text-primary">
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
