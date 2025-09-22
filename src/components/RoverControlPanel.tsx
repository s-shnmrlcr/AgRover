import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import {
  Play,
  Pause,
  Square,
  RotateCw,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Camera,
  Zap,
  Cpu,
} from "lucide-react";

interface RoverControlPanelProps {
  position: { x: number; y: number };
  cameraAngle: number;
  isScanning: boolean;
  batteryLevel: number;
  onPositionChange: (position: {
    x: number;
    y: number;
  }) => void;
  onCameraAngleChange: (angle: number) => void;
  onScanToggle: () => void;
}

export function RoverControlPanel({
  position,
  cameraAngle,
  isScanning,
  batteryLevel,
  onPositionChange,
  onCameraAngleChange,
  onScanToggle,
}: RoverControlPanelProps) {
  const [speed, setSpeed] = useState([50]);
  const [isAutonomous, setIsAutonomous] = useState(false);

  const moveRover = (
    direction: "up" | "down" | "left" | "right",
  ) => {
    const moveDistance = speed[0] / 10;
    let newX = position.x;
    let newY = position.y;

    switch (direction) {
      case "up":
        newY = Math.max(50, position.y - moveDistance);
        break;
      case "down":
        newY = Math.min(350, position.y + moveDistance);
        break;
      case "left":
        newX = Math.max(50, position.x - moveDistance);
        break;
      case "right":
        newX = Math.min(550, position.x + moveDistance);
        break;
    }

    onPositionChange({ x: newX, y: newY });
  };

  const adjustCamera = (direction: "left" | "right") => {
    const adjustment = 15;
    let newAngle = cameraAngle;

    if (direction === "left") {
      newAngle = Math.max(-90, cameraAngle - adjustment);
    } else {
      newAngle = Math.min(90, cameraAngle + adjustment);
    }

    onCameraAngleChange(newAngle);
  };

  const getBatteryColor = () => {
    if (batteryLevel > 50) return "text-green-500";
    if (batteryLevel > 20) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            Rover Control Panel
          </span>
          <div className="flex items-center gap-2">
            <Badge
              variant={isAutonomous ? "default" : "secondary"}
              className="cursor-pointer"
              onClick={() => setIsAutonomous(!isAutonomous)}
            >
              {isAutonomous ? "Auto" : "Manual"}
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* System Status */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded">
            <div
              className={`flex items-center justify-center gap-1 ${getBatteryColor()}`}
            >
              <Zap className="w-4 h-4" />
              <span className="font-medium">
                {batteryLevel}%
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Battery
            </div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="flex items-center justify-center gap-1 text-blue-500">
              <Camera className="w-4 h-4" />
              <span className="font-medium">
                {cameraAngle}°
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Camera
            </div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="flex items-center justify-center gap-1 text-green-500">
              <Cpu className="w-4 h-4" />
              <span className="font-medium">87%</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              CPU
            </div>
          </div>
        </div>

        {/* Movement Controls */}
        <div className="space-y-4">
          <h4 className="font-medium">Navigation</h4>

          {/* Speed Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Speed</span>
              <span>{speed[0]}%</span>
            </div>
            <Slider
              value={speed}
              onValueChange={setSpeed}
              max={100}
              min={10}
              step={10}
              className="w-full"
            />
          </div>

          {/* Directional Controls */}
          <div className="grid grid-cols-3 gap-2">
            <div></div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => moveRover("up")}
              disabled={isAutonomous}
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
            <div></div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => moveRover("left")}
              disabled={isAutonomous}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button
              variant={isScanning ? "destructive" : "default"}
              size="sm"
              onClick={onScanToggle}
              className="flex items-center gap-1"
            >
              {isScanning ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              {isScanning ? "Stop" : "Start"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => moveRover("right")}
              disabled={isAutonomous}
            >
              <ArrowRight className="w-4 h-4" />
            </Button>

            <div></div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => moveRover("down")}
              disabled={isAutonomous}
            >
              <ArrowDown className="w-4 h-4" />
            </Button>
            <div></div>
          </div>
        </div>

        {/* Camera Controls */}
        <div className="space-y-4">
          <h4 className="font-medium">Camera Adjustment</h4>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustCamera("left")}
              className="flex-1"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Left
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCameraAngleChange(0)}
              className="flex-1"
            >
              Center
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustCamera("right")}
              className="flex-1"
            >
              <RotateCw className="w-4 h-4 mr-1" />
              Right
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}