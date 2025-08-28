"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CameraFeed } from "@/components/camera-feed";
import { AlertPanel } from "@/components/alert-panel";
import { MonitoringStats } from "@/components/monitoring-stats";
import { Shield, Settings, Search, Bell, UserCog } from "lucide-react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import Image from "next/image";

const Index = () => {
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

  const cameras = [
    {
      name: "Front Entrance",
      location: "Main Building Entry",
      status: "online" as const,
      isRecording: true,
      lastAlert: "2 minutes ago",
    },
    {
      name: "Parking Lot",
      location: "East Side Parking",
      status: "online" as const,
      isRecording: true,
    },
    {
      name: "Reception Area",
      location: "Main Building Lobby",
      status: "online" as const,
      isRecording: true,
    },
    {
      name: "Back Exit",
      location: "Emergency Exit",
      status: "warning" as const,
      isRecording: false,
    },
    {
      name: "Server Room",
      location: "IT Department",
      status: "offline" as const,
      isRecording: false,
      lastAlert: "1 hour ago",
    },
    {
      name: "Warehouse",
      location: "Storage Area",
      status: "online" as const,
      isRecording: true,
    },
  ];

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  return (
    <div className="min-h-screen bg-monitor-bg">
      {/* Header */}
      <header className="bg-gradient-dark border-b border-monitor-border shadow-monitor">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">SecureWatch</h1>
                <p className="text-sm text-muted-foreground">
                  Monitoring System
                </p>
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

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={assets.heromonitor}
            alt="Security monitoring dashboard"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-monitor-bg via-monitor-bg/80 to-monitor-bg" />
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Advanced Security
            <br />
            Monitoring System
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Real-time surveillance with intelligent alerts. Monitor your
            premises 24/7 with our state-of-the-art security system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="shadow-glow">
              View Live Feeds
            </Button>
            <Button variant="outline" size="lg">
              System Settings
            </Button>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <div className="container mx-auto px-6 pb-12 space-y-8">
        {/* Stats Overview */}
        <MonitoringStats
          totalCameras={cameras.length}
          onlineCameras={cameras.filter((c) => c.status === "online").length}
          activeAlerts={alerts.filter((a) => !a.acknowledged).length}
          systemUptime="99.9%"
        />

        {/* Camera Grid and Alerts */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Camera Feeds */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Live Camera Feeds</h2>
              <Button variant="outline" size="sm">
                Manage Cameras
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {cameras.map((camera, index) => (
                <CameraFeed key={index} {...camera} />
              ))}
            </div>
          </div>

          {/* Alert Panel */}
          <div className="space-y-6">
            <AlertPanel
              alerts={alerts}
              onAcknowledge={handleAcknowledgeAlert}
            />

            {/* Quick Actions */}
            <Card className="bg-gradient-card border-monitor-border shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Enable All Cameras
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Bell className="w-4 h-4 mr-2" />
                    Test Alert System
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    System Configuration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
