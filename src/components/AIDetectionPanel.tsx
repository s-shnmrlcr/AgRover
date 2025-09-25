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

interface FruitDetection {
  id: string;
  type: string;
  ripeness: "Unripe" | "Partially Ripe" | "Ripe" | "Decayed";
  confidence: number;
  position: { x: number; y: number };
}

interface AIDetectionPanelProps {
  isScanning: boolean;
  detections: FruitDetection[];
}

export function AIDetectionPanel({
  isScanning,
  detections,
}: AIDetectionPanelProps) {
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
        return "bg-red-100 text-red-800 border-red-200";
      case "Partially Ripe":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Ripe":
        return "bg-green-100 text-green-800 border-green-200";
      case "Decayed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRipenessStats = () => {
    const stats = {
      Unripe: 0,
      "Partially Ripe": 0,
      Ripe: 0,
      Decayed: 0,
    };

    detections.forEach((detection) => {
      stats[detection.ripeness]++;
    });

    return stats;
  };

  const stats = getRipenessStats();

  return (
    <Card className="card-hover h-full">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">
              AI Detection System
            </CardTitle>
            <p className="text-muted-foreground text-sm">
              Real-time fruit ripeness analysis
            </p>
          </div>
          {isScanning && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">
                Processing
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
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                AI Processing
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

        {/* Ripeness statistics */}
        <div className="space-y-4">
          <h3 className="font-semibold">Detection Summary</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(stats).map(([ripeness, count]) => (
              <div
                key={ripeness}
                className="text-center p-3 bg-muted/50 rounded-lg space-y-1"
              >
                <div className="text-2xl font-bold">
                  {count}
                </div>
                <div className="text-xs text-muted-foreground">
                  {ripeness}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent detections */}
        <div className="space-y-4">
          <h3 className="font-semibold">Recent Detections</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {detections.slice(-8).map((detection) => (
              <div
                key={detection.id}
                className="flex items-center justify-between p-3 bg-background border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="font-medium">
                    {detection.type}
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
                <p>No detections yet</p>
                <p className="text-sm">
                  Start scanning to see AI analysis results
                </p>
              </div>
            )}
          </div>
        </div>

        {/* AI Model status */}
        <div className="p-4 bg-muted/50 rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="font-semibold">
                AI Model Status
              </span>
            </div>
            <Badge
              variant="outline"
              className="bg-green-50 border-green-200 text-green-700"
            >
              Active
            </Badge>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Framework:</span>
              <span className="font-medium">
                TensorFlow Lite
              </span>
            </div>
            <div className="flex justify-between">
              <span>Model:</span>
              <span className="font-medium">
                Pawar et al. (2022)
              </span>
            </div>
            <div className="flex justify-between">
              <span>Hardware:</span>
              <span className="font-medium">
                Raspberry Pi 4
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}