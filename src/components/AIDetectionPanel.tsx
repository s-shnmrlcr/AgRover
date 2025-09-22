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
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Fruit Detection Panel
          {isScanning && (
            <motion.div
              className="w-3 h-3 bg-blue-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Processing indicator */}
        {isScanning && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing frames...</span>
              <span>{processingProgress}%</span>
            </div>
            <Progress
              value={processingProgress}
              className="w-full"
            />
          </div>
        )}

        {/* Ripeness statistics */}
        <div className="space-y-2">
          <h4 className="font-medium">Detection Summary</h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(stats).map(([ripeness, count]) => (
              <div
                key={ripeness}
                className="flex justify-between items-center p-2 bg-gray-50 rounded"
              >
                <span className="text-sm">{ripeness}</span>
                <Badge variant="secondary">{count}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Recent detections */}
        <div className="space-y-2">
          <h4 className="font-medium">Recent Detections</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {detections.slice(-10).map((detection) => (
              <motion.div
                key={detection.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-2 bg-white border rounded"
              >
                <div>
                  <div className="text-sm font-medium">
                    {detection.type}
                  </div>
                  <div className="text-xs text-gray-500">
                    Confidence:{" "}
                    {(detection.confidence * 100).toFixed(1)}%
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
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Model status */}
        <div className="p-3 bg-blue-50 rounded">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="font-medium">
              TensorFlow Model
            </span>
          </div>
          <div className="text-xs text-gray-600 mt-1">
            Pawar et al. (2022) ANN - Running on Raspberry Pi 4
          </div>
        </div>
      </CardContent>
    </Card>
  );
}