import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";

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

interface GrapeSectionStatsProps {
  detections: GrapeDetection[];
}

export function GrapeSectionStats({
  detections,
}: GrapeSectionStatsProps) {
  const getSectionAnalysis = () => {
    const sectionA = detections.filter(
      (d) => d.section === "A",
    );
    const sectionB = detections.filter(
      (d) => d.section === "B",
    );
    const sectionC = detections.filter(
      (d) => d.section === "C",
    );

    const getRipenessDistribution = (
      sectionDetections: GrapeDetection[],
    ) => {
      const dist = {
        Unripe: 0,
        "Partially Ripe": 0,
        Ripe: 0,
        Overripe: 0,
        Decayed: 0,
      };
      sectionDetections.forEach((d) => dist[d.ripeness]++);

      // Convert to percentages
      const total = sectionDetections.length;
      if (total === 0) return dist;

      return {
        Unripe: Math.round((dist.Unripe / total) * 100),
        "Partially Ripe": Math.round(
          (dist["Partially Ripe"] / total) * 100,
        ),
        Ripe: Math.round((dist.Ripe / total) * 100),
        Overripe: Math.round((dist.Overripe / total) * 100),
        Decayed: Math.round((dist.Decayed / total) * 100),
      };
    };

    return {
      A: {
        count: sectionA.length,
        ripeness: getRipenessDistribution(sectionA),
        name: "First Horizontal Line",
        description: "Section A - Fruit line",
      },
      B: {
        count: sectionB.length,
        ripeness: getRipenessDistribution(sectionB),
        name: "Second Horizontal Line",
        description: "Section B - Fruit line",
      },
      C: {
        count: sectionC.length,
        ripeness: getRipenessDistribution(sectionC),
        name: "Third Horizontal Line",
        description: "Section C - Fruit line",
      },
    };
  };

  const analysis = getSectionAnalysis();

  const getSectionColor = (section: string) => {
    switch (section) {
      case "A":
        return "from-blue-400 to-blue-600";
      case "B":
        return "from-orange-400 to-orange-600";
      case "C":
        return "from-teal-400 to-teal-600";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  const getRipenessQuality = (ripeness: any) => {
    const ripePercentage = ripeness.Ripe || 0;
    if (ripePercentage >= 70)
      return { label: "Excellent", color: "text-green-600" };
    if (ripePercentage >= 50)
      return { label: "Good", color: "text-blue-600" };
    if (ripePercentage >= 30)
      return { label: "Fair", color: "text-yellow-600" };
    return { label: "Low", color: "text-red-600" };
  };

  return (
    <Card className="card-hover">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <span>Fruit Section Analysis</span>
          <Badge
            variant="outline"
            className="bg-purple-50 border-purple-200 text-purple-700"
          >
            Horizontal Line Analysis
          </Badge>
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Detailed analysis of fruit sections across horizontal
          lines A, B, and C for optimal harvest timing
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Section analysis cards */}
        <div className="grid gap-4">
          {Object.entries(analysis).map(
            ([section, data], index) => (
              <motion.div
                key={section}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${getSectionColor(section)} opacity-10 rounded-lg`}
                ></div>
                <div className="relative p-4 border rounded-lg bg-background/80 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge
                        className={`${
                          section === "A"
                            ? "bg-blue-100 text-blue-800 border-blue-200"
                            : section === "B"
                              ? "bg-orange-100 text-orange-800 border-orange-200"
                              : "bg-teal-100 text-teal-800 border-teal-200"
                        }`}
                        variant="outline"
                      >
                        Section {section}
                      </Badge>
                      <div>
                        <span className="font-semibold">
                          {data.name}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          {data.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">
                        {data.count}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        clusters
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Ripeness Quality */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          Ripeness Quality
                        </span>
                        <span
                          className={`text-sm font-bold ${getRipenessQuality(data.ripeness).color}`}
                        >
                          {data.ripeness.Ripe || 0}% Ripe
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs ${getRipenessQuality(data.ripeness).color} border-current`}
                      >
                        {
                          getRipenessQuality(data.ripeness)
                            .label
                        }
                      </Badge>
                    </div>

                    {/* Ripeness distribution */}
                    <div className="space-y-2">
                      <span className="text-sm font-medium">
                        Distribution
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(data.ripeness).map(
                          ([ripeness, count]) =>
                            count > 0 && (
                              <Badge
                                key={ripeness}
                                variant="outline"
                                className={`text-xs ${
                                  ripeness === "Unripe"
                                    ? "bg-green-50 text-green-700 border-green-200"
                                    : ripeness ===
                                        "Partially Ripe"
                                      ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                      : ripeness === "Ripe"
                                        ? "bg-purple-50 text-purple-700 border-purple-200"
                                        : ripeness ===
                                            "Overripe"
                                          ? "bg-red-50 text-red-700 border-red-200"
                                          : "bg-gray-50 text-gray-700 border-gray-200"
                                }`}
                              >
                                {count}% {ripeness}
                              </Badge>
                            ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ),
          )}
        </div>

        {/* Harvest recommendations */}
        <div className="space-y-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border">
          <div className="flex items-center justify-between">
            <span className="font-semibold">
              Harvest Recommendation
            </span>
            <Badge variant="outline" className="bg-white/80">
              AI Analysis
            </Badge>
          </div>

          <div className="space-y-2 text-sm">
            {analysis.A.ripeness.Ripe >= 70 &&
            analysis.B.ripeness.Ripe >= 70 &&
            analysis.C.ripeness.Ripe >= 60 ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-700 font-medium">
                  Ready for harvest - All sections at optimal
                  ripeness
                </span>
              </div>
            ) : analysis.B.ripeness.Ripe >= 60 ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-yellow-700 font-medium">
                  Approaching harvest - Monitor Section C
                  development
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-blue-700 font-medium">
                  Continue monitoring - Ripeness development in
                  progress
                </span>
              </div>
            )}

            <div className="text-xs text-muted-foreground">
              Target: Section A ≥70% ripe, Section B ≥70% ripe,
              Section C ≥60% ripe
            </div>
          </div>
        </div>

        {/* Adaptability note */}
        <div className="p-3 bg-muted/50 rounded-lg border border-dashed border-muted-foreground/30">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mt-0.5">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-sm">
                Adaptable Technology
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                This sectional analysis approach can be adapted
                for other fruits and vegetables - apples
                (top/middle/bottom), citrus (segments), berries
                (cluster sections), and more.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}