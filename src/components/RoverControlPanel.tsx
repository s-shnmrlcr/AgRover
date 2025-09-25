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
    <Card className="card-hover">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">
              Rover Control Center
            </CardTitle>
            <p className="text-muted-foreground">
              Monitor and control your AgRover
            </p>
          </div>
          <Badge
            variant={isAutonomous ? "default" : "secondary"}
            className="cursor-pointer px-4 py-2 transition-all"
            onClick={() => setIsAutonomous(!isAutonomous)}
          >
            {isAutonomous
              ? "Autonomous Mode"
              : "Manual Control"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* System Status */}
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center space-y-3">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                batteryLevel > 50
                  ? "bg-green-100 text-green-600"
                  : batteryLevel > 20
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-red-100 text-red-600"
              }`}
            >
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {batteryLevel.toFixed(0)}%
              </div>
              <div className="text-sm text-muted-foreground">
                Battery Level
              </div>
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {cameraAngle}°
              </div>
              <div className="text-sm text-muted-foreground">
                Camera Angle
              </div>
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">87%</div>
              <div className="text-sm text-muted-foreground">
                CPU Usage
              </div>
            </div>
          </div>
        </div>

        {/* Movement Controls */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Navigation Controls
            </h3>

            {/* Speed Control */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">
                  Movement Speed
                </label>
                <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
                  {speed[0]}%
                </span>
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
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                <div></div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => moveRover("up")}
                  disabled={isAutonomous}
                  className="h-12 w-12 p-0 disabled:opacity-50"
                >
                  <ArrowUp className="w-5 h-5" />
                </Button>
                <div></div>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => moveRover("left")}
                  disabled={isAutonomous}
                  className="h-12 w-12 p-0 disabled:opacity-50"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant={
                    isScanning ? "destructive" : "default"
                  }
                  size="lg"
                  onClick={onScanToggle}
                  className="h-12 w-12 p-0 font-medium transition-all"
                >
                  {isScanning ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => moveRover("right")}
                  disabled={isAutonomous}
                  className="h-12 w-12 p-0 disabled:opacity-50"
                >
                  <ArrowRight className="w-5 h-5" />
                </Button>

                <div></div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => moveRover("down")}
                  disabled={isAutonomous}
                  className="h-12 w-12 p-0 disabled:opacity-50"
                >
                  <ArrowDown className="w-5 h-5" />
                </Button>
                <div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Camera Controls */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">
            Camera Controls
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              onClick={() => adjustCamera("left")}
              className="flex items-center justify-center gap-2 h-12"
            >
              <RotateCcw className="w-4 h-4" />
              Rotate Left
            </Button>
            <Button
              variant="outline"
              onClick={() => onCameraAngleChange(0)}
              className="flex items-center justify-center gap-2 h-12 font-medium"
            >
              Center View
            </Button>
            <Button
              variant="outline"
              onClick={() => adjustCamera("right")}
              className="flex items-center justify-center gap-2 h-12"
            >
              <RotateCw className="w-4 h-4" />
              Rotate Right
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}