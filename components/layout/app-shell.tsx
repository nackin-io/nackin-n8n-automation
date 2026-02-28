"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Boxes,
  Cable,
  LayoutDashboard,
  Menu,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workflows", label: "Workflows", icon: Workflow },
  { href: "/templates", label: "Templates", icon: Boxes },
  { href: "/connections", label: "Connections", icon: Cable },
  { href: "/create", label: "Create Workflow", icon: Sparkles },
];

function getPageTitle(pathname: string) {
  if (pathname === "/") return "Automation Dashboard";
  if (pathname.startsWith("/workflows/")) return "Workflow Detail";
  if (pathname === "/workflows") return "Workflow Library";
  if (pathname === "/templates") return "Template Gallery";
  if (pathname === "/connections") return "App Connections";
  if (pathname === "/create") return "Create Workflow";
  return "Automation Platform";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pageTitle = useMemo(() => getPageTitle(pathname), [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(16,185,129,0.16),transparent_35%),radial-gradient(circle_at_90%_20%,rgba(100,116,139,0.12),transparent_40%)]" />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-border/70 bg-background/90 backdrop-blur md:block">
        <div className="flex h-full flex-col px-5 py-6">
          <Link href="/" className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
              <Bot className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-semibold">Nackin Automations</p>
              <p className="text-xs text-muted-foreground">n8n + Make demo stack</p>
            </div>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                    isActive
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-xl border border-border/80 bg-card/80 p-4">
            <p className="text-sm font-medium">Live Demo Mode</p>
            <p className="mt-1 text-xs text-muted-foreground">
              All data is mocked for portfolio presentation.
            </p>
            <Badge variant="success" className="mt-3">
              No production integrations
            </Badge>
          </div>
        </div>
      </aside>

      <div className="relative flex min-h-screen flex-col md:pl-72">
        <header className="sticky top-0 z-20 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur md:px-8">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-9 w-9 md:hidden"
                onClick={() => setMobileNavOpen((open) => !open)}
                aria-label="Toggle navigation"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
              <div>
                <p className="text-sm text-muted-foreground">Nackin Workflow Studio</p>
                <h1 className="text-lg font-semibold tracking-tight">{pageTitle}</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link href="/create" className={cn(buttonVariants({ variant: "success", size: "sm" }))}>
                New Workflow
              </Link>
              <ThemeToggle />
            </div>
          </div>

          {mobileNavOpen ? (
            <nav className="mx-auto mt-4 grid w-full max-w-7xl gap-2 rounded-xl border border-border/70 bg-card/90 p-3 md:hidden">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                      isActive
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "text-muted-foreground",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </header>

        <main className="relative mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
