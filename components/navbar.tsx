"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, Settings, Shield, UserCog, Bell } from "lucide-react";
import Link from "next/link";

export function NavBar() {
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "critical" as const,
      camera: "Front Entrance",
      message: "Motion detected after hours",
      timestamp: "2 minutes ago",
      acknowledged: false,
    },
    {
      id: "2",
      type: "warning" as const,
      camera: "Parking Lot",
      message: "Camera angle adjusted",
      timestamp: "15 minutes ago",
      acknowledged: false,
    },
    {
      id: "3",
      type: "info" as const,
      camera: "Reception",
      message: "Recording started",
      timestamp: "1 hour ago",
      acknowledged: true,
    },
  ]);

  return (
    <header className="bg-gradient-dark border-b border-monitor-border shadow-monitor">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">SecureWatch</h1>
              <p className="text-sm text-muted-foreground">Monitoring System</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              {alerts.filter((a) => !a.acknowledged).length > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full animate-pulse" />
              )}
            </Button>
            <Link href="/admin">
              <Button variant="ghost" size="icon">
                <UserCog className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
