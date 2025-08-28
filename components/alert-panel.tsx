import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Camera, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  camera: string;
  message: string;
  timestamp: string;
  acknowledged?: boolean;
}

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge?: (alertId: string) => void;
  className?: string;
}

export function AlertPanel({ alerts, onAcknowledge, className }: AlertPanelProps) {
  const getAlertColor = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return "bg-alert-critical";
      case "warning":
        return "bg-alert-warning";
      case "info":
        return "bg-alert-info";
      default:
        return "bg-muted";
    }
  };

  const getAlertIcon = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="w-4 h-4" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4" />;
      case "info":
        return <Camera className="w-4 h-4" />;
      default:
        return <Camera className="w-4 h-4" />;
    }
  };

  return (
    <Card className={cn(
      "bg-gradient-card border-monitor-border shadow-card",
      className
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Live Alerts
          {alerts.length > 0 && (
            <Badge variant="destructive" className="ml-auto">
              {alerts.filter(a => !a.acknowledged).length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">All systems normal</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={cn(
                  "p-3 rounded-lg border border-monitor-border animate-slide-up",
                  alert.acknowledged ? "opacity-50" : "shadow-monitor"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-1.5 shadow-glow",
                    getAlertColor(alert.type)
                  )} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getAlertIcon(alert.type)}
                      <span className="font-medium text-sm">{alert.camera}</span>
                      <Badge 
                        variant={alert.type === "critical" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {alert.type}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-foreground mb-2">{alert.message}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </div>
                      
                      {!alert.acknowledged && onAcknowledge && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onAcknowledge(alert.id)}
                          className="h-6 px-2 text-xs"
                        >
                          <X className="w-3 h-3 mr-1" />
                          Dismiss
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}