import { Card } from "@/components/ui/card";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CameraFeedProps {
  name: string;
  location: string;
  status: "online" | "offline" | "warning";
  isRecording?: boolean;
  lastAlert?: string;
  className?: string;
}

export function CameraFeed({ 
  name, 
  location, 
  status, 
  isRecording = false,
  lastAlert,
  className 
}: CameraFeedProps) {
  return (
    <Card className={cn(
      "bg-gradient-card border-monitor-border shadow-monitor hover:shadow-glow transition-all duration-300 overflow-hidden group",
      className
    )}>
      {/* Camera Feed Display */}
      <div className="relative aspect-video bg-monitor-bg border-b border-monitor-border">
        {/* Simulated camera feed with grid pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-monitor-bg via-card to-monitor-bg opacity-80" />
        
        {/* Grid overlay for security feel */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }} />
        </div>

        {/* Scan line animation when online */}
        {status === "online" && (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-scan-line" />
          </div>
        )}

        {/* Status overlay */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <StatusIndicator status={status} />
          {isRecording && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
              <span className="text-xs text-destructive font-medium">REC</span>
            </div>
          )}
        </div>

        {/* Camera info overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-black/50 backdrop-blur-sm rounded px-2 py-1">
            <p className="text-white text-sm font-medium truncate">{name}</p>
            <p className="text-white/70 text-xs truncate">{location}</p>
          </div>
        </div>

        {/* Alert badge */}
        {lastAlert && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="animate-pulse-glow">
              Alert
            </Badge>
          </div>
        )}
      </div>

      {/* Camera details */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{name}</h3>
          <StatusIndicator status={status} showText />
        </div>
        
        <p className="text-sm text-muted-foreground">{location}</p>
        
        {lastAlert && (
          <div className="pt-2 border-t border-monitor-border">
            <p className="text-xs text-alert-critical">
              Last Alert: {lastAlert}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}