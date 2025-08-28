import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "online" | "offline" | "warning";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function StatusIndicator({ 
  status, 
  size = "md", 
  showText = false, 
  className 
}: StatusIndicatorProps) {
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3", 
    lg: "w-4 h-4"
  };

  const statusClasses = {
    online: "bg-camera-online shadow-[0_0_8px_hsl(var(--camera-online))]",
    offline: "bg-camera-offline shadow-[0_0_8px_hsl(var(--camera-offline))]", 
    warning: "bg-warning shadow-[0_0_8px_hsl(var(--warning))]"
  };

  const statusText = {
    online: "Online",
    offline: "Offline",
    warning: "Warning"
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn(
        "rounded-full animate-pulse-glow",
        sizeClasses[size],
        statusClasses[status]
      )} />
      {showText && (
        <span className="text-sm text-muted-foreground">
          {statusText[status]}
        </span>
      )}
    </div>
  );
}