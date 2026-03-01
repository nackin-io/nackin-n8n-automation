import { describe, it, expect } from "vitest";
import {
  workflows,
  executionLogs,
  templates,
  connections,
  executionTrend,
  statusDistribution,
  dashboardStats,
} from "../lib/mock-data";

describe("Workflows", () => {
  it("exports workflows array", () => {
    expect(Array.isArray(workflows)).toBe(true);
  });

  it("has workflow entries", () => {
    expect(workflows.length).toBeGreaterThan(0);
  });

  it("each workflow has required fields", () => {
    workflows.forEach((wf) => {
      expect(wf).toHaveProperty("id");
      expect(wf).toHaveProperty("name");
      expect(wf).toHaveProperty("status");
      expect(wf).toHaveProperty("successRate");
      expect(wf).toHaveProperty("nodes");
    });
  });

  it("status is valid enum", () => {
    const valid = ["active", "paused", "error"];
    workflows.forEach((wf) => {
      expect(valid).toContain(wf.status);
    });
  });

  it("successRate is 0-100", () => {
    workflows.forEach((wf) => {
      expect(wf.successRate).toBeGreaterThanOrEqual(0);
      expect(wf.successRate).toBeLessThanOrEqual(100);
    });
  });

  it("nodes count is positive", () => {
    workflows.forEach((wf) => {
      expect(wf.nodes).toBeGreaterThan(0);
    });
  });

  it("ids are unique", () => {
    const ids = workflows.map((w) => w.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });
});

describe("Execution logs", () => {
  it("exports executionLogs array", () => {
    expect(Array.isArray(executionLogs)).toBe(true);
  });

  it("each log has required fields", () => {
    executionLogs.forEach((log) => {
      expect(log).toHaveProperty("id");
      expect(log).toHaveProperty("workflowId");
      expect(log).toHaveProperty("status");
      expect(log).toHaveProperty("duration");
    });
  });

  it("status is valid execution status", () => {
    const valid = ["success", "failed", "running"];
    executionLogs.forEach((log) => {
      expect(valid).toContain(log.status);
    });
  });

  it("workflowId references existing workflow", () => {
    const workflowIds = new Set(workflows.map((w) => w.id));
    executionLogs.forEach((log) => {
      expect(workflowIds.has(log.workflowId)).toBe(true);
    });
  });
});

describe("Templates", () => {
  it("exports templates array", () => {
    expect(Array.isArray(templates)).toBe(true);
  });

  it("each template has name, category, nodes, setupTime", () => {
    templates.forEach((t) => {
      expect(t).toHaveProperty("name");
      expect(t).toHaveProperty("category");
      expect(t).toHaveProperty("nodes");
      expect(t).toHaveProperty("setupTime");
    });
  });

  it("template nodes are positive", () => {
    templates.forEach((t) => {
      expect(t.nodes).toBeGreaterThan(0);
    });
  });
});

describe("Connections", () => {
  it("exports connections array", () => {
    expect(Array.isArray(connections)).toBe(true);
  });

  it("each connection has name and connected boolean", () => {
    connections.forEach((c) => {
      expect(c).toHaveProperty("name");
      expect(c).toHaveProperty("connected");
      expect(typeof c.connected).toBe("boolean");
    });
  });
});

describe("Dashboard stats", () => {
  it("exports dashboardStats object", () => {
    expect(typeof dashboardStats).toBe("object");
  });

  it("has activeWorkflows", () => {
    expect(dashboardStats).toHaveProperty("workflowsRunning");
  });

  it("exports executionTrend array", () => {
    expect(Array.isArray(executionTrend)).toBe(true);
  });

  it("exports statusDistribution array", () => {
    expect(Array.isArray(statusDistribution)).toBe(true);
  });
});

describe("cn utility", () => {
  it("merges classes", async () => {
    const { cn } = await import("../lib/utils");
    expect(cn("a", "b")).toBe("a b");
  });

  it("resolves tailwind conflicts", async () => {
    const { cn } = await import("../lib/utils");
    expect(cn("p-2", "p-4")).toBe("p-4");
  });

  it("handles falsy values", async () => {
    const { cn } = await import("../lib/utils");
    expect(cn("foo", false && "bar", "baz")).toBe("foo baz");
  });
});
