import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { VineyardRover3D } from "./components/VineyardRover3D";
import { GrapeDetectionPanel } from "./components/GrapeDetectionPanel";
import { GrapeSectionStats } from "./components/GrapeSectionStats";

import { MobileAppMockup } from "./components/MobileAppMockup";
import { SystemArchitecture } from "./components/SystemArchitecture";
import { Badge } from "./components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import agroverLogo from "figma:asset/8ac9cb20596e0b8dff5d986a65a98d2352dc6903.png";

interface GrapeDetection {
  id: string;
  bunchId: string;
  section: "A" | "B" | "C";
  sectionName: "Top Line" | "Middle Line" | "Bottom Line";
  ripeness:
    | "Unripe"
    | "Partially Ripe"
    | "Ripe"
    | "Overripe"
    | "Decayed";
  confidence: number;
  position: { x: number; y: number };
  defects?: string[];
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
    GrapeDetection[]
  >([]);
  const [systemTime, setSystemTime] = useState(new Date());

  // Generate mock grape detections when scanning
  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(
        () => {
          const sections = ["A", "B", "C"] as const;
          const sectionNames = [
            "Top Line",
            "Middle Line",
            "Bottom Line",
          ] as const;
          const ripenessStates = [
            "Unripe",
            "Partially Ripe",
            "Ripe",
            "Overripe",
            "Decayed",
          ] as const;

          const selectedSection =
            sections[Math.floor(Math.random() * 3)];
          const bunchId = `bunch-${Math.floor(Math.random() * 50)}`;

          const newDetection: GrapeDetection = {
            id: `grape-${Date.now()}-${Math.random()}`,
            bunchId,
            section: selectedSection,
            sectionName:
              sectionNames[sections.indexOf(selectedSection)],
            ripeness:
              ripenessStates[Math.floor(Math.random() * 5)],
            confidence: 0.75 + Math.random() * 0.25,
            position: {
              x: roverPosition.x + (Math.random() - 0.5) * 100,
              y: roverPosition.y + (Math.random() - 0.5) * 100,
            },
            defects:
              Math.random() > 0.8
                ? ["Powdery Mildew"]
                : undefined,
          };
          setDetections((prev) => [...prev, newDetection]);
        },
        1500 + Math.random() * 2500,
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

  const vineyardData = {
    totalRows: 12,
    scannedRows: Math.floor((detections.length / 25) * 12),
    totalGrapeBunches: detections.length,
    ripenessData: {
      ripe: detections.filter((d) => d.ripeness === "Ripe")
        .length,
      partiallyRipe: detections.filter(
        (d) => d.ripeness === "Partially Ripe",
      ).length,
      unripe: detections.filter((d) => d.ripeness === "Unripe")
        .length,
      overripe: detections.filter(
        (d) => d.ripeness === "Overripe",
      ).length,
      decayed: detections.filter(
        (d) => d.ripeness === "Decayed",
      ).length,
    },
    sectionData: {
      sectionA: detections.filter((d) => d.section === "A")
        .length,
      sectionB: detections.filter((d) => d.section === "B")
        .length,
      sectionC: detections.filter((d) => d.section === "C")
        .length,
    },
  };

  const handleScanToggle = () => {
    setIsScanning(!isScanning);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <img
                    src={agroverLogo}
                    alt="AgRover Logo"
                    className="w-10 h-10 object-contain logo-no-background"
                  />
                </div>
                <div>
                  <h1 className="text-xl font-semibold tracking-tight">
                    AgRover
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    ManPower Solution
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-muted-foreground">
                    System Online
                  </span>
                </div>
                <div className="font-mono text-muted-foreground">
                  {systemTime.toLocaleTimeString()}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge
                  variant={isScanning ? "default" : "secondary"}
                  className="text-xs"
                >
                  {isScanning ? "Scanning" : "Standby"}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    batteryLevel > 50
                      ? "border-green-500 text-green-700"
                      : batteryLevel > 20
                        ? "border-yellow-500 text-yellow-700"
                        : "border-red-500 text-red-700"
                  }`}
                >
                  {batteryLevel.toFixed(0)}%
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-green-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              AgRover System
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transform farming with AgRover that detects fruit
              ripeness using advance computer visions and AI
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center space-x-4"
          >
            <Badge variant="outline" className="px-4 py-2">
              Grape Analysis Systems
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              IoT Connected
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Mobile MockUp
            </Badge>
          </motion.div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Live View */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="xl:col-span-8"
          >
            <Card className="card-hover">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">
                      Live Farm View
                    </CardTitle>
                    <p className="text-muted-foreground">
                      Real-time rover positioning with fruit
                      cluster analysis, and camera feed
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="bg-green-50 border-green-200 text-green-700"
                  >
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative">
                  <VineyardRover3D
                    position={roverPosition}
                    cameraAngle={cameraAngle}
                    isScanning={isScanning}
                    batteryLevel={batteryLevel}
                    onPositionChange={setRoverPosition}
                    onCameraAngleChange={setCameraAngle}
                    onScanToggle={handleScanToggle}
                  />
                  <div className="absolute top-4 right-4 glass text-white px-3 py-2 rounded-lg text-sm font-mono">
                    Position: ({roverPosition.x},{" "}
                    {roverPosition.y})
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Detection Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="xl:col-span-4 space-y-6"
          >
            <GrapeDetectionPanel
              isScanning={isScanning}
              detections={detections}
            />

            {/* Stats Card */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="text-lg">
                  Today's Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {detections.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Grape Clusters
                    </div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {Math.floor(
                        (detections.length / 25) * 12,
                      )}
                      /12
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Field Rows
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Battery Usage</span>
                    <span>
                      {(100 - batteryLevel).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${100 - batteryLevel}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Grape Section Analysis */}
      <section className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <GrapeSectionStats detections={detections} />
        </motion.div>
      </section>

      {/* System Architecture */}
      <section className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <SystemArchitecture />
        </motion.div>
      </section>

      {/* Mobile App Section */}
      <section className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">
              Mobile Dashboard
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-time agricultural insights and control at
              your fingertips. Monitor your AgRover fleet and
              make data-driven farming decisions anywhere.
            </p>
          </div>

          <Card className="card-hover max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="relative">
                <MobileAppMockup
                  farmData={vineyardData}
                  isConnected={true}
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl blur-lg -z-10"></div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <blockquote className="text-xl italic text-foreground max-w-3xl mx-auto leading-relaxed">
                "Ripeness detection is our proof of concept-but
                AgRover can evolve into a full farm assistant."
              </blockquote>
              <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-semibold">
                Development Team
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                {[
                  "Miles Angelo Sodejana",
                  "Shaine Marie Q. Lucero",
                  "Carlo C. Castro",
                  "Trisha Garcia",
                  "Allyana Savariz",
                ].map((name, index) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.9 + index * 0.1,
                    }}
                    className="px-4 py-2 bg-background border rounded-full hover:bg-accent transition-colors"
                  >
                    {name}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t text-center text-sm text-muted-foreground">
              <p>
                © 2025 AgRover System. Autonomous Agricultural
                Intelligence for All Fruits & Vegetables.
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}