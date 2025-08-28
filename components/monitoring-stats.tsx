import { Card, CardContent } from "@/components/ui/card";
import { Camera, Shield, AlertTriangle, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "stable";
  className?: string;
}

function StatCard({ title, value, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn(
      "bg-gradient-card border-monitor-border shadow-monitor hover:shadow-glow transition-all duration-300",
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface MonitoringStatsProps {
  totalCameras: number;
  onlineCameras: number;
  activeAlerts: number;
  systemUptime: string;
  className?: string;
}

export function MonitoringStats({ 
  totalCameras, 
  onlineCameras, 
  activeAlerts, 
  systemUptime,
  className 
}: MonitoringStatsProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      <StatCard
        title="Total Cameras"
        value={totalCameras.toString()}
        icon={<Camera className="w-6 h-6 text-primary" />}
      />
      
      <StatCard
        title="Online"
        value={`${onlineCameras}/${totalCameras}`}
        icon={<Shield className="w-6 h-6 text-success" />}
      />
      
      <StatCard
        title="Active Alerts"
        value={activeAlerts.toString()}
        icon={<AlertTriangle className="w-6 h-6 text-warning" />}
      />
      
      <StatCard
        title="System Uptime"
        value={systemUptime}
        icon={<Activity className="w-6 h-6 text-primary" />}
      />
    </div>
  );
}