import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Rover3D } from "./components/Rover3D";
import { AIDetectionPanel } from "./components/AIDetectionPanel";
import { RoverControlPanel } from "./components/RoverControlPanel";
import { MobileAppMockup } from "./components/MobileAppMockup";
import { SystemArchitecture } from "./components/SystemArchitecture";
import { Badge } from "./components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./components/ui/card";

interface FruitDetection {
  id: string;
  type: string;
  ripeness: "Unripe" | "Partially Ripe" | "Ripe" | "Decayed";
  confidence: number;
  position: { x: number; y: number };
}

export default function App() {
  const [roverPosition, setRoverPosition] = useState({
    x: 300,
    y: 200,
  });
  const [cameraAngle, setCameraAngle] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(67);
  const [detections, setDetections] = useState<
    FruitDetection[]
  >([]);
  const [systemTime, setSystemTime] = useState(new Date());

  // Generate mock detections when scanning
  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(
        () => {
          const newDetection: FruitDetection = {
            id: `detection-${Date.now()}-${Math.random()}`,
            type: ["Apple", "Orange", "Pear", "Peach"][
              Math.floor(Math.random() * 4)
            ],
            ripeness: [
              "Unripe",
              "Partially Ripe",
              "Ripe",
              "Decayed",
            ][
              Math.floor(Math.random() * 4)
            ] as FruitDetection["ripeness"],
            confidence: 0.7 + Math.random() * 0.3,
            position: {
              x: roverPosition.x + (Math.random() - 0.5) * 100,
              y: roverPosition.y + (Math.random() - 0.5) * 100,
            },
          };
          setDetections((prev) => [...prev, newDetection]);
        },
        2000 + Math.random() * 3000,
      );

      return () => clearInterval(interval);
    }
  }, [isScanning, roverPosition]);

  // Battery drain simulation
  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setBatteryLevel((prev) => Math.max(0, prev - 0.1));
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isScanning]);

  // System time update
  useEffect(() => {
    const timer = setInterval(() => {
      setSystemTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const farmData = {
    totalRows: 12,
    scannedRows: Math.floor((detections.length / 20) * 12),
    totalFruits: detections.length,
    ripenessData: {
      ripe: detections.filter((d) => d.ripeness === "Ripe")
        .length,
      partiallyRipe: detections.filter(
        (d) => d.ripeness === "Partially Ripe",
      ).length,
      unripe: detections.filter((d) => d.ripeness === "Unripe")
        .length,
      decayed: detections.filter(
        (d) => d.ripeness === "Decayed",
      ).length,
    },
  };

  const handleScanToggle = () => {
    setIsScanning(!isScanning);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-3">
                  AgRover Simulation and Demonstration
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  Intelligent Agricultural Rover for Automated
                  Fruit Ripeness Detection & Harvest
                  Optimization
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-mono">
                  {systemTime.toLocaleTimeString()}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    variant={
                      isScanning ? "default" : "secondary"
                    }
                  >
                    {isScanning
                      ? "🔄 Active Scanning"
                      : "⏸️ Standby"}
                  </Badge>
                  <Badge variant="outline">
                    🔋 {batteryLevel.toFixed(0)}%
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      {/* Main Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - 3D Visualization */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* 3D Rover View */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🌿 Live View
                <Badge variant="outline" className="ml-auto">
                  Real-time Simulation
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Rover3D
                position={roverPosition}
                cameraAngle={cameraAngle}
                isScanning={isScanning}
                batteryLevel={batteryLevel}
              />
            </CardContent>
          </Card>

          {/* System Architecture */}
          <SystemArchitecture />
        </motion.div>

        {/* Right Column - Controls & Data */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Rover Control Panel */}
          <RoverControlPanel
            position={roverPosition}
            cameraAngle={cameraAngle}
            isScanning={isScanning}
            batteryLevel={batteryLevel}
            onPositionChange={setRoverPosition}
            onCameraAngleChange={setCameraAngle}
            onScanToggle={handleScanToggle}
          />

          {/* AI Detection Panel */}
          <AIDetectionPanel
            isScanning={isScanning}
            detections={detections}
          />
        </motion.div>
      </div>

      {/* Bottom Section - Mobile App */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              User Mobile Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <MobileAppMockup
              farmData={farmData}
              isConnected={true}
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center text-gray-500 text-sm"
      >
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span>Shaine Marie Q. Lucero</span>
          <span>•</span>
          <span>Miles Angelo Sodejana</span>
          <span>•</span>
          <span>Carlo Castro</span>
          <span>•</span>
          <span>Trisha Garcia</span>
          <span>•</span>
          <span>Allyana Savariz</span>
        </div>
        <div className="mt-2">
          "Ripeness detection is our proof of concept-but
          AgRover can evolve into a full farm assistant."
        </div>
      </motion.div>
    </div>
  );
}