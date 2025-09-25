import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Progress } from "./ui/progress";

interface GrapeDetection {
  id: string;
  bunchId: string;
  section: "A" | "B" | "C";
  sectionName: "1st Line" | "2nd Line" | "3rd Line";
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

interface GrapeDetectionPanelProps {
  isScanning: boolean;
  detections: GrapeDetection[];
}

export function GrapeDetectionPanel({
  isScanning,
  detections,
}: GrapeDetectionPanelProps) {
  const [processingProgress, setProcessingProgress] =
    useState(0);

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setProcessingProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + 2;
        });
      }, 50);

      return () => clearInterval(interval);
    } else {
      setProcessingProgress(0);
    }
  }, [isScanning]);

  const getRipenessColor = (ripeness: string) => {
    switch (ripeness) {
      case "Unripe":
        return "bg-green-100 text-green-800 border-green-200";
      case "Partially Ripe":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Ripe":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Overripe":
        return "bg-red-100 text-red-800 border-red-200";
      case "Decayed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSectionColor = (section: string) => {
    switch (section) {
      case "A":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "B":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "C":
        return "bg-teal-100 text-teal-800 border-teal-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRipenessStats = () => {
    const stats = {
      Unripe: 0,
      "Partially Ripe": 0,
      Ripe: 0,
      Overripe: 0,
      Decayed: 0,
    };

    detections.forEach((detection) => {
      stats[detection.ripeness]++;
    });

    return stats;
  };

  const getSectionStats = () => {
    const stats = { A: 0, B: 0, C: 0 };
    detections.forEach((detection) => {
      stats[detection.section]++;
    });
    return stats;
  };

  const ripenessStats = getRipenessStats();
  const sectionStats = getSectionStats();

  return (
    <Card className="card-hover h-full">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">
              Grape Analysis System
            </CardTitle>
            <p className="text-muted-foreground text-sm">
              Grape analysis with ripeness percentage assessment
            </p>
          </div>
          {isScanning && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-purple-600 font-medium">
                Analyzing Grapes
              </span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Processing indicator */}
        {isScanning && (
          <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                Computer Vision Processing
              </span>
              <span className="text-sm font-mono">
                {processingProgress}%
              </span>
            </div>
            <Progress
              value={processingProgress}
              className="w-full h-2"
            />
          </div>
        )}

        {/* Grape Bunch Section Analysis */}
        <div className="space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <span>By Section Analysis</span>
            <div className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
              A, B, C Lines
            </div>
          </h3>

          {/* Visual representation of horizontal lines */}
          <div className="relative bg-gradient-to-b from-green-50 to-purple-50 p-4 rounded-lg border">
            <div className="flex justify-center">
              <div className="relative">
                {/* Horizontal line visualization */}
                <div className="space-y-3">
                  {/* Section A - Top Line */}
                  <div className="flex items-center justify-center space-x-1 border-b border-blue-300 pb-1">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  </div>
                  {/* Section B - Middle Line */}
                  <div className="flex items-center justify-center space-x-1 border-b border-orange-300 pb-1">
                    <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                    <div className="w-5 h-5 bg-orange-500 rounded-full"></div>
                    <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                  </div>
                  {/* Section C - Bottom Line */}
                  <div className="flex items-center justify-center space-x-1 border-b border-teal-300 pb-1">
                    <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                    <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                  </div>
                </div>

                {/* Section labels */}
                <div className="absolute -left-20 top-0 text-xs font-medium text-blue-700">
                  Section A<br />
                  <span className="text-blue-600 text-xs">
                    1st Line
                  </span>
                </div>
                <div className="absolute -left-20 top-8 text-xs font-medium text-orange-700">
                  Section B<br />
                  <span className="text-orange-600 text-xs">
                    2nd Line
                  </span>
                </div>
                <div className="absolute -left-20 bottom-0 text-xs font-medium text-teal-700">
                  Section C<br />
                  <span className="text-teal-600 text-xs">
                    3rd Line
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section statistics */}
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(sectionStats).map(
              ([section, count]) => (
                <div
                  key={section}
                  className="text-center p-3 bg-muted/50 rounded-lg space-y-1"
                >
                  <div className="text-2xl font-bold">
                    {count}
                  </div>
                  <Badge
                    className={`${getSectionColor(section)} text-xs`}
                    variant="outline"
                  >
                    Section {section}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    {section === "A"
                      ? "1st Line"
                      : section === "B"
                        ? "2nd Line"
                        : "3rd Line"}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Ripeness statistics - Percentage Analysis */}
        <div className="space-y-4">
          <h3 className="font-semibold">
            Ripeness Percentage Analysis
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(ripenessStats).map(
              ([ripeness, count]) => {
                const percentage =
                  detections.length > 0
                    ? Math.round(
                        (count / detections.length) * 100,
                      )
                    : 0;
                return (
                  <div
                    key={ripeness}
                    className="text-center p-3 bg-muted/50 rounded-lg space-y-1"
                  >
                    <div className="text-2xl font-bold">
                      {percentage}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {ripeness}
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </div>

        {/* Recent detections with section info */}
        <div className="space-y-4">
          <h3 className="font-semibold">
            Recent Grape Analysis
          </h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {detections.slice(-6).map((detection) => (
              <div
                key={detection.id}
                className="flex items-center justify-between p-3 bg-background border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={`${getSectionColor(detection.section)} text-xs`}
                      variant="outline"
                    >
                      {detection.section}
                    </Badge>
                    <span className="text-sm font-medium">
                      {detection.sectionName}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Confidence:{" "}
                    {(detection.confidence * 100).toFixed(0)}%
                  </div>
                </div>
                <Badge
                  className={getRipenessColor(
                    detection.ripeness,
                  )}
                  variant="outline"
                >
                  {detection.ripeness}
                </Badge>
              </div>
            ))}
            {detections.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>No grape analysis yet</p>
                <p className="text-sm">
                  Start scanning vineyard rows to analyze grape
                  ripeness
                </p>
              </div>
            )}
          </div>
        </div>

        {/* AI Model status - updated for grapes */}
        <div className="p-4 bg-muted/50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
              <span className="font-semibold">
                Grape AI Model
              </span>
            </div>
            <Badge
              variant="outline"
              className="bg-purple-50 border-purple-200 text-purple-700"
            >
              Active
            </Badge>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Vineyard Type:</span>
              <span className="font-medium">
                Vitis vinifera
              </span>
            </div>
            <div className="flex justify-between">
              <span>Analysis Method:</span>
              <span className="font-medium">
                Section-based CNN
              </span>
            </div>
            <div className="flex justify-between">
              <span>Metrics:</span>
              <span className="font-medium">
                Color, Size, Texture
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}