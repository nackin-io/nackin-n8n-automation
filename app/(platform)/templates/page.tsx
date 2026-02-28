"use client";

import { CheckCircle2, CopyPlus, Sparkles } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { templates } from "@/lib/mock-data";

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <Card className="border-border/80 bg-card/95">
        <CardHeader>
          <CardTitle className="text-2xl">Template Gallery</CardTitle>
          <CardDescription>
            Launch proven automation blueprints in minutes.
          </CardDescription>
        </CardHeader>
      </Card>

      {selectedTemplate ? (
        <Card className="border-emerald-300/30 bg-emerald-500/10">
          <CardContent className="flex items-center gap-3 p-4 text-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
            <p>
              Template <span className="font-semibold">{selectedTemplate}</span> loaded into the
              builder (mock).
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((template) => (
          <Card
            key={template.id}
            className="group border-border/80 bg-card/95 transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <Badge variant="secondary">{template.category}</Badge>
              </div>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg border border-border/70 bg-background/60 p-3">
                  <p className="text-xs text-muted-foreground">Nodes</p>
                  <p className="font-semibold">{template.nodes}</p>
                </div>
                <div className="rounded-lg border border-border/70 bg-background/60 p-3">
                  <p className="text-xs text-muted-foreground">Setup Time</p>
                  <p className="font-semibold">{template.setupTime}</p>
                </div>
              </div>

              <Button
                type="button"
                className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500"
                onClick={() => setSelectedTemplate(template.name)}
              >
                <CopyPlus className="h-4 w-4" />
                Use Template
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/80 bg-card/95">
        <CardContent className="flex items-center gap-3 p-5 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          Template import is mocked for this portfolio demo. No workflows are actually created.
        </CardContent>
      </Card>
    </div>
  );
}
