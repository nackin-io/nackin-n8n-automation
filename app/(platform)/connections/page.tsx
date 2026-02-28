"use client";

import {
  Building2,
  CreditCard,
  Database,
  Mail,
  MessageCircleMore,
  MessageSquare,
  Notebook,
  ShoppingBag,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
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
import { connections } from "@/lib/mock-data";

const integrationIcons = {
  gmail: Mail,
  slack: MessageSquare,
  stripe: CreditCard,
  hubspot: Building2,
  shopify: ShoppingBag,
  notion: Notebook,
  airtable: Database,
  whatsapp: MessageCircleMore,
};

export default function ConnectionsPage() {
  const [items, setItems] = useState(connections);

  const connectedCount = useMemo(() => items.filter((item) => item.connected).length, [items]);

  return (
    <div className="space-y-6">
      <Card className="border-border/80 bg-card/95">
        <CardHeader>
          <CardTitle className="text-2xl">Connections</CardTitle>
          <CardDescription>
            Connect your tool stack to power end-to-end workflow automations.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {connectedCount} of {items.length} integrations connected.
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((connection) => {
          const Icon = integrationIcons[connection.id as keyof typeof integrationIcons];

          return (
            <Card
              key={connection.id}
              className="border-border/80 bg-card/95 transition-all hover:-translate-y-0.5 hover:border-primary/40"
            >
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <Badge variant={connection.connected ? "success" : "warning"}>
                    {connection.connected ? "Connected" : "Disconnected"}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{connection.name}</CardTitle>
                <CardDescription>{connection.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-muted-foreground">{connection.syncedAt}</p>
                <Button
                  type="button"
                  variant={connection.connected ? "outline" : "success"}
                  className="w-full rounded-lg"
                  onClick={() => {
                    setItems((prev) =>
                      prev.map((item) =>
                        item.id === connection.id
                          ? {
                              ...item,
                              connected: !item.connected,
                              syncedAt: !item.connected ? "Synced just now" : "Not connected",
                            }
                          : item,
                      ),
                    );
                  }}
                >
                  {connection.connected ? (
                    <ToggleRight className="h-4 w-4" />
                  ) : (
                    <ToggleLeft className="h-4 w-4" />
                  )}
                  {connection.connected ? "Disconnect" : "Connect"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
