import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Camera,
  Cpu,
  Smartphone,
  Wifi,
  Zap,
  Cog,
  ArrowDown,
  ArrowRight,
} from "lucide-react";

export function SystemArchitecture() {
  const components = {
    vision: {
      title: "Computer Vision Layer",
      items: [
        {
          name: "Camera Module",
          icon: Camera,
          status: "active",
        },
        { name: "Servo Motors", icon: Cog, status: "active" },
        {
          name: "TensorFlow Lite",
          icon: Cpu,
          status: "processing",
        },
        { name: "Jetson Nano", icon: Cpu, status: "active" },
      ],
    },
    robotics: {
      title: "Robotics Layer",
      items: [
        {
          name: "4-Wheel Chassis",
          icon: Cog,
          status: "active",
        },
        {
          name: "DC Motors + L298N",
          icon: Zap,
          status: "active",
        },
        {
          name: "IR + Ultrasonic",
          icon: Cpu,
          status: "active",
        },
        { name: "Arduino/ESP32", icon: Cpu, status: "active" },
      ],
    },
    iot: {
      title: "IoT + Output Layer",
      items: [
        {
          name: "WiFi Module",
          icon: Wifi,
          status: "connected",
        },
        { name: "LED Indicators", icon: Zap, status: "active" },
        {
          name: "Mobile App",
          icon: Smartphone,
          status: "connected",
        },
        {
          name: "Cloud Analytics",
          icon: Cpu,
          status: "syncing",
        },
      ],
    },
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "connected":
        return "bg-purple-100 text-purple-800";
      case "syncing":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          System Architecture
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Vision Layer */}
          <motion.div
            className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
              <Camera className="w-4 h-4" />
              {components.vision.title}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {components.vision.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-white rounded"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-3 h-3 text-blue-600" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className={getStatusColor(item.status)}
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Data Flow Arrow */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown className="w-6 h-6 text-gray-400" />
            </motion.div>
          </div>

          {/* Robotics Layer */}
          <motion.div
            className="p-4 border-2 border-green-200 rounded-lg bg-green-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-medium text-green-900 mb-3 flex items-center gap-2">
              <Cog className="w-4 h-4" />
              {components.robotics.title}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {components.robotics.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-white rounded"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-3 h-3 text-green-600" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className={getStatusColor(item.status)}
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Data Flow Arrow */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
              }}
            >
              <ArrowDown className="w-6 h-6 text-gray-400" />
            </motion.div>
          </div>

          {/* IoT Layer */}
          <motion.div
            className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-medium text-purple-900 mb-3 flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              {components.iot.title}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {components.iot.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-white rounded"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-3 h-3 text-purple-600" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className={getStatusColor(item.status)}
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Data Flow Summary */}
          <div className="mt-6 p-3 bg-gray-100 rounded text-sm">
            <div className="font-medium mb-2">Data Flow:</div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span>Camera</span>
              <ArrowRight className="w-3 h-3" />
              <span>Jetson Nano (AI)</span>
              <ArrowRight className="w-3 h-3" />
              <span>ESP32 (Control)</span>
              <ArrowRight className="w-3 h-3" />
              <span>Mobile App</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}