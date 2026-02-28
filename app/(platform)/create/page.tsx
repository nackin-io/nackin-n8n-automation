"use client";

import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles, WandSparkles } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const triggerOptions = [
  "Webhook",
  "Schedule",
  "App Event",
  "Form Submission",
  "Email Received",
];

export default function CreateWorkflowPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [triggerType, setTriggerType] = useState(triggerOptions[0]);
  const [description, setDescription] = useState("");

  const progress = useMemo(() => (step / 3) * 100, [step]);

  const canContinue = useMemo(() => {
    if (step === 1) return name.trim().length > 2;
    if (step === 2) return triggerType.length > 0;
    if (step === 3) return description.trim().length > 10;
    return false;
  }, [description, name, step, triggerType]);

  if (submitted) {
    return (
      <Card className="border-emerald-300/30 bg-emerald-500/10">
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-2xl text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-6 w-6" />
            Workflow Draft Created
          </CardTitle>
          <CardDescription>
            <span className="font-medium">{name}</span> has been staged in demo mode.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            Trigger: <span className="font-medium">{triggerType}</span>
          </p>
          <p>{description}</p>
          <p className="text-muted-foreground">No backend call was made. This is a mock wizard flow.</p>
          <Button
            type="button"
            variant="outline"
            className="rounded-lg"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setName("");
              setTriggerType(triggerOptions[0]);
              setDescription("");
            }}
          >
            Create Another
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-border/80 bg-card/95">
        <CardHeader>
          <CardTitle className="text-2xl">Create Workflow Wizard</CardTitle>
          <CardDescription>
            Build a new automation in three simple steps.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Step {step} of 3
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2.5" />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>
              {step === 1 && "Name Your Workflow"}
              {step === 2 && "Choose Trigger Type"}
              {step === 3 && "Describe What It Does"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Give this automation a clear, action-oriented name."}
              {step === 2 && "Define the event that should start this workflow."}
              {step === 3 && "Add context so teammates understand the business logic."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 ? (
              <div className="space-y-2">
                <Label htmlFor="workflow-name">Workflow Name</Label>
                <Input
                  id="workflow-name"
                  placeholder="e.g. High Intent Lead Follow-up"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-2">
                <Label htmlFor="trigger-type">Trigger Type</Label>
                <select
                  id="trigger-type"
                  value={triggerType}
                  onChange={(event) => setTriggerType(event.target.value)}
                  className={cn(
                    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                  )}
                >
                  {triggerOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-2">
                <Label htmlFor="workflow-description">Description</Label>
                <Textarea
                  id="workflow-description"
                  placeholder="Describe the automation goal, data transformations, and outcomes."
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>
            ) : null}

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                onClick={() => setStep((current) => Math.max(1, current - 1))}
                disabled={step === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>

              {step < 3 ? (
                <Button
                  type="button"
                  className="rounded-lg bg-emerald-600 hover:bg-emerald-500"
                  onClick={() => setStep((current) => Math.min(3, current + 1))}
                  disabled={!canContinue}
                >
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  className="rounded-lg bg-emerald-600 hover:bg-emerald-500"
                  disabled={!canContinue}
                  onClick={() => setSubmitted(true)}
                >
                  <WandSparkles className="h-4 w-4" />
                  Create Workflow
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/95">
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
            <CardDescription>How your workflow draft will look.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground">Name</p>
              <p className="font-medium">{name || "Untitled workflow"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Trigger</p>
              <Badge variant="secondary">{triggerType}</Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Description</p>
              <p className="text-sm text-muted-foreground">
                {description || "No description provided yet."}
              </p>
            </div>
            <div className="rounded-lg border border-border/80 bg-muted/30 p-4 text-sm">
              <p className="inline-flex items-center gap-2 font-medium">
                <Sparkles className="h-4 w-4 text-primary" />
                Builder Hint
              </p>
              <p className="mt-1 text-muted-foreground">
                After creation, add nodes in this order: Trigger, AI Process, Filter, Action,
                Logging.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
