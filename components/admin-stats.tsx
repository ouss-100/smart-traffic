import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts";
import { AlertTriangle, Camera, Shield, Activity, TrendingUp, TrendingDown } from "lucide-react";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  camera: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
  location: string;
}

interface Camera {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "warning";
  isRecording: boolean;
  uptime: string;
  lastAlert?: string;
}

interface AdminStatsProps {
  alerts: Alert[];
  cameras: Camera[];
}

const chartConfig = {
  critical: { label: "Critical", color: "hsl(var(--alert-critical))" },
  warning: { label: "Warning", color: "hsl(var(--alert-warning))" },
  info: { label: "Info", color: "hsl(var(--alert-info))" },
  online: { label: "Online", color: "hsl(var(--camera-online))" },
  offline: { label: "Offline", color: "hsl(var(--camera-offline))" },
  alerts: { label: "Alerts", color: "hsl(var(--primary))" },
  uptime: { label: "Uptime", color: "hsl(var(--success))" }
};

export function AdminStats({ alerts, cameras }: AdminStatsProps) {
  // Calculate statistics
  const totalCameras = cameras.length;
  const onlineCameras = cameras.filter(c => c.status === "online").length;
  const offlineCameras = cameras.filter(c => c.status === "offline").length;
  const warningCameras = cameras.filter(c => c.status === "warning").length;
  
  const totalAlerts = alerts.length;
  const criticalAlerts = alerts.filter(a => a.type === "critical").length;
  const warningAlerts = alerts.filter(a => a.type === "warning").length;
  const infoAlerts = alerts.filter(a => a.type === "info").length;
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged).length;

  // Sample time series data for the last 24 hours
  const alertTimeData = [
    { time: "00:00", alerts: 2 },
    { time: "04:00", alerts: 1 },
    { time: "08:00", alerts: 5 },
    { time: "12:00", alerts: 8 },
    { time: "16:00", alerts: 6 },
    { time: "20:00", alerts: 4 },
    { time: "24:00", alerts: 3 }
  ];

  // Camera status distribution
  const cameraStatusData = [
    { name: "Online", value: onlineCameras, color: chartConfig.online.color },
    { name: "Offline", value: offlineCameras, color: chartConfig.offline.color },
    { name: "Warning", value: warningCameras, color: chartConfig.warning.color }
  ];

  // Alert type distribution
  const alertTypeData = [
    { name: "Critical", value: criticalAlerts, color: chartConfig.critical.color },
    { name: "Warning", value: warningAlerts, color: chartConfig.warning.color },
    { name: "Info", value: infoAlerts, color: chartConfig.info.color }
  ];

  // System uptime data
  const uptimeData = cameras.map(camera => ({
    name: camera.name.split(' ')[0], // Shortened name for chart
    uptime: parseFloat(camera.uptime.replace('%', ''))
  }));

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Cameras</p>
                <p className="text-2xl font-bold">{totalCameras}</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  {((onlineCameras / totalCameras) * 100).toFixed(1)}% online
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Camera className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Alerts</p>
                <p className="text-2xl font-bold">{unacknowledgedAlerts}</p>
                <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                  <TrendingDown className="w-3 h-3" />
                  {criticalAlerts} critical
                </p>
              </div>
              <div className="p-3 bg-destructive/10 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">System Health</p>
                <p className="text-2xl font-bold">98.2%</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  Excellent
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <Shield className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Response Time</p>
                <p className="text-2xl font-bold">1.2s</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  Optimal
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Activity className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Alert Trends */}
        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardHeader>
            <CardTitle>Alert Trends (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <AreaChart data={alertTimeData}>
                <defs>
                  <linearGradient id="alertGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="alerts" 
                  stroke="hsl(var(--primary))" 
                  fill="url(#alertGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Camera Status Distribution */}
        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardHeader>
            <CardTitle>Camera Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={cameraStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({name, value}) => `${name}: ${value}`}
                  >
                    {cameraStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Alert Type Distribution */}
        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardHeader>
            <CardTitle>Alert Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={alertTypeData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({name, value}) => `${name}: ${value}`}
                  >
                    {alertTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Camera Uptime */}
        <Card className="bg-gradient-card border-monitor-border shadow-card">
          <CardHeader>
            <CardTitle>Camera Uptime Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <BarChart data={uptimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[80, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="uptime" 
                  fill="hsl(var(--success))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}