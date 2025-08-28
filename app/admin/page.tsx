"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminStats } from "@/components/admin-stats";
import { AlertManager } from "@/components/alert-manager";
import { CameraManager } from "@/components/camera-manager";
import { Shield, ArrowLeft, BarChart3, AlertTriangle, Camera, Settings } from "lucide-react";
import  Link  from "next/link";

const Admin = () => {
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "critical" as const,
      camera: "Front Entrance",
      message: "Motion detected after hours",
      timestamp: "2 minutes ago",
      acknowledged: false,
      location: "Main Building Entry"
    },
    {
      id: "2", 
      type: "warning" as const,
      camera: "Parking Lot",
      message: "Camera angle adjusted",
      timestamp: "15 minutes ago",
      acknowledged: false,
      location: "East Side Parking"
    },
    {
      id: "3",
      type: "info" as const,
      camera: "Reception",
      message: "Recording started",
      timestamp: "1 hour ago",
      acknowledged: true,
      location: "Main Building Lobby"
    },
    {
      id: "4",
      type: "critical" as const,
      camera: "Server Room",
      message: "Temperature threshold exceeded",
      timestamp: "5 minutes ago",
      acknowledged: false,
      location: "IT Department"
    }
  ]);

  const cameras = [
    {
      id: "1",
      name: "Front Entrance",
      location: "Main Building Entry",
      status: "online" as const,
      isRecording: true,
      lastAlert: "2 minutes ago",
      uptime: "99.8%"
    },
    {
      id: "2",
      name: "Parking Lot",
      location: "East Side Parking",
      status: "online" as const,
      isRecording: true,
      uptime: "100%"
    },
    {
      id: "3",
      name: "Reception Area",
      location: "Main Building Lobby",
      status: "online" as const,
      isRecording: true,
      uptime: "99.9%"
    },
    {
      id: "4",
      name: "Back Exit",
      location: "Emergency Exit",
      status: "warning" as const,
      isRecording: false,
      uptime: "95.2%"
    },
    {
      id: "5",
      name: "Server Room",
      location: "IT Department",
      status: "offline" as const,
      isRecording: false,
      lastAlert: "1 hour ago",
      uptime: "87.3%"
    },
    {
      id: "6",
      name: "Warehouse",
      location: "Storage Area",
      status: "online" as const,
      isRecording: true,
      uptime: "99.5%"
    }
  ];

  const handleDeleteAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const handleBulkAction = (action: string, selectedIds: string[]) => {
    if (action === "acknowledge") {
      setAlerts(alerts.map(alert => 
        selectedIds.includes(alert.id) ? { ...alert, acknowledged: true } : alert
      ));
    } else if (action === "delete") {
      setAlerts(alerts.filter(alert => !selectedIds.includes(alert.id)));
    }
  };

  return (
    <div className="min-h-screen bg-monitor-bg">
      {/* Header */}
      <header className="bg-gradient-dark border-b border-monitor-border shadow-monitor">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">SecureWatch Admin</h1>
                  <p className="text-sm text-muted-foreground">System Administration</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                System Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Alert Management
            </TabsTrigger>
            <TabsTrigger value="cameras" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Camera Management
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              System Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <AdminStats 
              alerts={alerts}
              cameras={cameras}
            />
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <AlertManager
              alerts={alerts}
              onDelete={handleDeleteAlert}
              onAcknowledge={handleAcknowledgeAlert}
              onBulkAction={handleBulkAction}
            />
          </TabsContent>

          <TabsContent value="cameras" className="space-y-6">
            <CameraManager cameras={cameras} />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-gradient-card border-monitor-border shadow-card">
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">System settings will be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;