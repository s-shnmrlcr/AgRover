import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import {
  Smartphone,
  MapPin,
  TrendingUp,
  Calendar,
  BarChart3,
  Wifi,
  Bell,
} from "lucide-react";

interface FarmData {
  totalRows: number;
  scannedRows: number;
  totalGrapeBunches: number;
  ripenessData: {
    ripe: number;
    partiallyRipe: number;
    unripe: number;
    overripe: number;
    decayed: number;
  };
  sectionData: {
    sectionA: number;
    sectionB: number;
    sectionC: number;
  };
}

interface MobileAppMockupProps {
  farmData: FarmData;
  isConnected: boolean;
}

export function MobileAppMockup({
  farmData,
  isConnected,
}: MobileAppMockupProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications] = useState([
    {
      id: 1,
      message: "Row 3 has 85% ripe fruits - Ready for harvest!",
      time: "2 min ago",
      priority: "high",
    },
    {
      id: 2,
      message: "Battery level at 67%",
      time: "5 min ago",
      priority: "medium",
    },
    {
      id: 3,
      message: "Scanning completed for Section A",
      time: "12 min ago",
      priority: "low",
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const completionRate =
    (farmData.scannedRows / farmData.totalRows) * 100;

  return (
    <Card className="max-w-sm mx-auto">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Smartphone className="w-5 h-5" />
          AgRover Mobile App Mockup
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div
            className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`}
          ></div>
          {isConnected ? "Connected" : "Disconnected"}
          <Wifi className="w-4 h-4 ml-auto" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Header with time */}
        <div className="text-center pb-2 border-b">
          <div className="text-lg font-medium">
            {currentTime.toLocaleTimeString()}
          </div>
          <div className="text-sm text-gray-500">
            Farm Monitoring Active
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            className="p-3 bg-green-50 rounded-lg"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">
                Coverage
              </span>
            </div>
            <div className="text-xl font-bold text-green-700">
              {farmData.scannedRows}/{farmData.totalRows}
            </div>
            <div className="text-xs text-green-600">
              Sections scanned
            </div>
          </motion.div>

          <motion.div
            className="p-3 bg-blue-50 rounded-lg"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">
                Detected
              </span>
            </div>
            <div className="text-xl font-bold text-blue-700">
              {farmData.totalGrapeBunches}
            </div>
            <div className="text-xs text-blue-600">
              Grape clusters
            </div>
          </motion.div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Scan Progress</span>
            <span>{completionRate.toFixed(0)}%</span>
          </div>
          <Progress value={completionRate} className="w-full" />
        </div>

        {/* Ripeness Distribution */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            <span className="font-medium">
              Ripeness Analysis
            </span>
          </div>
          <div className="space-y-2">
            {Object.entries(farmData.ripenessData).map(
              ([key, value]) => {
                const colors = {
                  ripe: "bg-purple-500",
                  partiallyRipe: "bg-yellow-500",
                  unripe: "bg-green-500",
                  overripe: "bg-red-500",
                  decayed: "bg-gray-500",
                };
                const percentage =
                  farmData.totalGrapeBunches > 0
                    ? (value / farmData.totalGrapeBunches) * 100
                    : 0;

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded ${colors[key as keyof typeof colors]}`}
                      ></div>
                      <span className="text-sm capitalize">
                        {key.replace(/([A-Z])/g, " $1")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {value}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({percentage.toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span className="font-medium">Recent Alerts</span>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {notifications.map((notification) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-2 bg-white border rounded text-sm"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs text-gray-500">
                    {notification.time}
                  </span>
                  <Badge
                    variant={
                      notification.priority === "high"
                        ? "destructive"
                        : notification.priority === "medium"
                          ? "default"
                          : "secondary"
                    }
                    className="text-xs"
                  >
                    {notification.priority}
                  </Badge>
                </div>
                <p className="mt-1">{notification.message}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
          >
            <Calendar className="w-3 h-3 mr-1" />
            Schedule
          </Button>
          <Button
            variant="default"
            size="sm"
            className="text-xs"
          >
            <MapPin className="w-3 h-3 mr-1" />
            View Map
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}