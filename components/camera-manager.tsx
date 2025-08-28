import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Camera, Search, Settings, Play, Pause, RotateCcw, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Camera {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "warning";
  isRecording: boolean;
  uptime: string;
  lastAlert?: string;
}

interface CameraManagerProps {
  cameras: Camera[];
}

export function CameraManager({ cameras }: CameraManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Filter cameras based on search and filters
  const filteredCameras = cameras.filter(camera => {
    const matchesSearch = camera.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         camera.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || camera.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Camera["status"]) => {
    switch (status) {
      case "online":
        return "secondary";
      case "offline":
        return "destructive";
      case "warning":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getUptimeValue = (uptime: string) => {
    return parseFloat(uptime.replace('%', ''));
  };

  const getUptimeColor = (uptime: string) => {
    const value = getUptimeValue(uptime);
    if (value >= 99) return "hsl(var(--success))";
    if (value >= 95) return "hsl(var(--warning))";
    return "hsl(var(--destructive))";
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-monitor-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            Camera Management
            <Badge variant="outline" className="ml-auto">
              {filteredCameras.length} cameras
            </Badge>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search cameras by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Camera Grid Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-muted/20 border-monitor-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="font-medium">Online</span>
                  <span className="ml-auto text-2xl font-bold">
                    {cameras.filter(c => c.status === "online").length}
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/20 border-monitor-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="font-medium">Offline</span>
                  <span className="ml-auto text-2xl font-bold">
                    {cameras.filter(c => c.status === "offline").length}
                  </span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/20 border-monitor-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="font-medium">Warning</span>
                  <span className="ml-auto text-2xl font-bold">
                    {cameras.filter(c => c.status === "warning").length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cameras Table */}
          <div className="border border-monitor-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead>Camera</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Recording</TableHead>
                  <TableHead>Uptime</TableHead>
                  <TableHead>Last Alert</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCameras.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No cameras found</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCameras.map((camera) => (
                    <TableRow key={camera.id} className="hover:bg-muted/20">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <StatusIndicator status={camera.status} size="sm" />
                          <div>
                            <div className="font-medium">{camera.name}</div>
                            <div className="text-sm text-muted-foreground">ID: {camera.id}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{camera.location}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(camera.status)}>
                          {camera.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {camera.isRecording ? (
                            <>
                              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                              <span className="text-sm">Recording</span>
                            </>
                          ) : (
                            <>
                              <div className="w-2 h-2 rounded-full bg-muted" />
                              <span className="text-sm text-muted-foreground">Stopped</span>
                            </>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{camera.uptime}</span>
                          </div>
                          <Progress 
                            value={getUptimeValue(camera.uptime)} 
                            className="h-2"
                            style={{
                              '--progress-background': getUptimeColor(camera.uptime)
                            } as React.CSSProperties}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {camera.lastAlert || "None"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-1 justify-end">
                          <Button size="sm" variant="ghost">
                            <Settings className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            disabled={camera.status === "offline"}
                          >
                            {camera.isRecording ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4" />
                            )}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            disabled={camera.status === "offline"}
                          >
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          <div className="flex justify-between items-center pt-4 border-t border-monitor-border">
            <div className="text-sm text-muted-foreground">
              Showing {filteredCameras.length} of {cameras.length} cameras
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Bulk Settings
              </Button>
              <Button variant="outline" size="sm">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Run Diagnostics
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}