import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import {
  Play,
  Pause,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  RotateCcw,
  Gamepad2,
} from 'lucide-react';

interface VineyardRover3DProps {
  position: { x: number; y: number };
  cameraAngle: number;
  isScanning: boolean;
  batteryLevel: number;
  onPositionChange: (position: { x: number; y: number }) => void;
  onCameraAngleChange: (angle: number) => void;
  onScanToggle: () => void;
}

export function VineyardRover3D({ 
  position, 
  cameraAngle, 
  isScanning, 
  batteryLevel, 
  onPositionChange, 
  onCameraAngleChange, 
  onScanToggle 
}: VineyardRover3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [scanProgress, setScanProgress] = useState(0);
  const [speed, setSpeed] = useState([50]);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      // Clear canvas with vineyard background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#1e3a1a'); // Dark green
      gradient.addColorStop(1, '#2d5016'); // Darker green
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw vineyard rows with trellises
      ctx.strokeStyle = '#8b7355'; // Brown trellis posts
      ctx.lineWidth = 3;
      for (let i = 0; i < 5; i++) {
        const y = 80 + i * 70;
        
        // Trellis wire
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(50, y - 20);
        ctx.lineTo(canvas.width - 50, y - 20);
        ctx.stroke();
        
        // Draw vine posts and grape clusters
        for (let j = 0; j < 9; j++) {
          const x = 80 + j * 60;
          drawVinePost(ctx, x, y);
          drawGrapeClusters(ctx, x, y);
        }
      }

      // Draw rover
      drawVineyardRover(ctx, position.x, position.y, cameraAngle);

      // Draw scanning beam if scanning
      if (isScanning) {
        drawGrapeScanBeam(ctx, position.x, position.y, cameraAngle);
      }
    };

    draw();
  }, [position, cameraAngle, isScanning]);

  const drawVinePost = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Trellis post
    ctx.fillStyle = '#8b7355';
    ctx.fillRect(x - 2, y - 40, 4, 60);
    
    // Vine trunk
    ctx.strokeStyle = '#654321';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 25);
    ctx.stroke();
    
    // Vine branches/cordons
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 20, y - 20);
    ctx.lineTo(x + 20, y - 20);
    ctx.stroke();
  };

  const drawGrapeClusters = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Draw 2-3 grape clusters per vine
    for (let cluster = 0; cluster < 2; cluster++) {
      const clusterX = x + (cluster - 0.5) * 15;
      const clusterY = y - 15;
      
      // Grape bunch stem
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(clusterX, clusterY);
      ctx.lineTo(clusterX, clusterY + 5);
      ctx.stroke();
      
      // Draw grape bunch with sections A, B, C
      drawGrapeBunchSections(ctx, clusterX, clusterY + 5);
    }
  };

  const drawGrapeBunchSections = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const grapeColors = {
      unripe: '#22c55e',
      veraison: '#fbbf24', 
      ripe: '#7c3aed',
      overripe: '#7f1d1d'
    };
    
    const randomRipeness = Math.random();
    let grapeColor = grapeColors.unripe;
    if (randomRipeness > 0.7) grapeColor = grapeColors.ripe;
    else if (randomRipeness > 0.5) grapeColor = grapeColors.veraison;
    else if (randomRipeness > 0.9) grapeColor = grapeColors.overripe;

    // Section A - Shoulder (top)
    ctx.fillStyle = grapeColor;
    ctx.beginPath();
    ctx.arc(x - 2, y + 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 2, y + 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y + 4, 2, 0, Math.PI * 2);
    ctx.fill();

    // Section B - Body (middle)
    for (let row = 0; row < 2; row++) {
      for (let grape = 0; grape < 3; grape++) {
        ctx.beginPath();
        ctx.arc(x + (grape - 1) * 3, y + 6 + row * 3, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Section C - Tip (bottom)
    ctx.beginPath();
    ctx.arc(x - 1, y + 12, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 1, y + 12, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y + 14, 1.5, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawVineyardRover = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) => {
    ctx.save();
    ctx.translate(x, y);

    // Rover chassis - more robust looking
    ctx.fillStyle = '#374151';
    ctx.fillRect(-20, -12, 40, 24);
    
    // Solar panel on top
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(-15, -10, 30, 8);

    // Wheels - vineyard terrain wheels
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(-25, -8, 10, 16);
    ctx.fillRect(15, -8, 10, 16);
    
    // Wheel treads
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-25, -8 + i * 5);
      ctx.lineTo(-15, -8 + i * 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(15, -8 + i * 5);
      ctx.lineTo(25, -8 + i * 5);
      ctx.stroke();
    }

    // Adjustable camera mast
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, -35);
    ctx.stroke();
    
    // Mast extension indicator
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-3, -15 - i * 6);
      ctx.lineTo(3, -15 - i * 6);
      ctx.stroke();
    }

    // Camera housing with grape-specific sensors
    ctx.save();
    ctx.translate(0, -35);
    ctx.rotate((angle * Math.PI) / 180);
    
    // Main camera unit
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(-8, -6, 16, 12);
    
    // Camera lens
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Additional sensors for grape analysis
    ctx.fillStyle = '#ef4444'; // NIR sensor
    ctx.beginPath();
    ctx.arc(-4, -2, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#22c55e'; // Multispectral sensor
    ctx.beginPath();
    ctx.arc(4, -2, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();

    // Battery and status LEDs
    const batteryColors = ['#ef4444', '#f59e0b', '#22c55e'];
    const batteryColorIndex = batteryLevel > 60 ? 2 : batteryLevel > 30 ? 1 : 0;
    
    ctx.fillStyle = batteryColors[batteryColorIndex];
    ctx.fillRect(-15, -8, (batteryLevel / 100) * 30, 3);
    
    // Status LEDs
    ctx.fillStyle = isScanning ? '#7c3aed' : '#6b7280';
    ctx.beginPath();
    ctx.arc(12, -8, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const drawGrapeScanBeam = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) => {
    ctx.save();
    ctx.translate(x, y - 35);
    ctx.rotate((angle * Math.PI) / 180);

    // Specialized grape scanning beam with multiple wavelengths
    const gradients = [
      ctx.createRadialGradient(0, 0, 0, 0, 0, 100),
      ctx.createRadialGradient(0, 0, 0, 0, 0, 80),
      ctx.createRadialGradient(0, 0, 0, 0, 0, 60)
    ];
    
    // Purple/UV spectrum for grape analysis
    gradients[0].addColorStop(0, 'rgba(124, 58, 237, 0.6)');
    gradients[0].addColorStop(1, 'rgba(124, 58, 237, 0)');
    
    // Near-infrared for sugar content
    gradients[1].addColorStop(0, 'rgba(239, 68, 68, 0.4)');
    gradients[1].addColorStop(1, 'rgba(239, 68, 68, 0)');
    
    // Visible light
    gradients[2].addColorStop(0, 'rgba(34, 197, 94, 0.3)');
    gradients[2].addColorStop(1, 'rgba(34, 197, 94, 0)');

    // Draw scanning beams
    gradients.forEach((gradient, index) => {
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 100 - index * 20, -Math.PI / 4, Math.PI / 4);
      ctx.closePath();
      ctx.fill();
    });

    // Scanning grid overlay
    ctx.strokeStyle = 'rgba(124, 58, 237, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const radius = 20 + i * 15;
      ctx.beginPath();
      ctx.arc(0, 0, radius, -Math.PI / 4, Math.PI / 4);
      ctx.stroke();
    }

    ctx.restore();
  };

  const moveRover = (direction: "up" | "down" | "left" | "right") => {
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

  return (
    <div className="relative bg-gradient-to-b from-green-900 to-green-950 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="w-full h-full"
      />
      
      {/* Enhanced status overlay */}
      <div className="absolute top-4 left-4 bg-black/80 text-white p-3 rounded-lg text-sm space-y-1">
        <div className="font-semibold text-purple-300">Vineyard Rover Status</div>
        <div>Position: ({position.x.toFixed(0)}, {position.y.toFixed(0)})</div>
        <div>Camera Angle: {cameraAngle}°</div>
        <div>Battery: {batteryLevel}%</div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isScanning ? 'bg-purple-400 animate-pulse' : 'bg-gray-400'}`}></div>
          <span>{isScanning ? 'Grape Scanning' : 'Standby'}</span>
        </div>
      </div>

      {/* Row and section indicators */}
      <div className="absolute top-4 right-4 bg-black/80 text-white p-3 rounded-lg text-sm space-y-1">
        <div className="font-semibold text-green-300">Vineyard Info</div>
        <div>Row: {Math.floor(position.y / 70) + 1}/5</div>
        <div>Variety: Vitis vinifera</div>
        <div className="flex items-center gap-1 text-xs">
          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
          <span>A</span>
          <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
          <span>B</span>
          <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
          <span>C</span>
        </div>
      </div>

      {/* Game-style Control Panel */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: showControls ? 0 : -250, opacity: showControls ? 1 : 0.3 }}
        transition={{ duration: 0.3, type: "spring", damping: 20 }}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10"
      >
        <div className="bg-black/90 backdrop-blur-md border border-white/20 rounded-xl p-4 space-y-4 shadow-2xl">
          {/* Control Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-blue-400" />
              <span className="text-white font-medium text-sm">Controls</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowControls(!showControls)}
              className="w-6 h-6 p-0 text-white/60 hover:text-white hover:bg-white/10"
            >
              {showControls ? '‹' : '›'}
            </Button>
          </div>

          {showControls && (
            <>
              {/* Speed Control */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-white/80">
                  <span>Speed</span>
                  <span className="bg-white/10 px-2 py-1 rounded font-mono">{speed[0]}%</span>
                </div>
                <Slider
                  value={speed}
                  onValueChange={setSpeed}
                  max={100}
                  min={10}
                  step={10}
                  className="w-24"
                />
              </div>

              {/* Movement Controls */}
              <div className="space-y-3">
                <div className="text-xs text-white/80 font-medium">Movement</div>
                <div className="grid grid-cols-3 gap-1">
                  <div></div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveRover("up")}
                    className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 transition-all"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </Button>
                  <div></div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveRover("left")}
                    className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={isScanning ? "destructive" : "default"}
                    size="sm"
                    onClick={onScanToggle}
                    className="w-8 h-8 p-0 transition-all font-bold"
                  >
                    {isScanning ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveRover("right")}
                    className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Button>

                  <div></div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveRover("down")}
                    className="w-8 h-8 p-0 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 transition-all"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                  <div></div>
                </div>
              </div>

              {/* Camera Controls */}
              <div className="space-y-2">
                <div className="text-xs text-white/80 font-medium">Camera</div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => adjustCamera("left")}
                    className="w-8 h-8 p-0 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-400/40 hover:border-blue-400/60 transition-all"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onCameraAngleChange(0)}
                    className="flex-1 h-8 text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-400/40 hover:border-blue-400/60 transition-all"
                  >
                    Center
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => adjustCamera("right")}
                    className="w-8 h-8 p-0 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-400/40 hover:border-blue-400/60 transition-all"
                  >
                    <RotateCw className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="space-y-2 pt-2 border-t border-white/20">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/80">Battery</span>
                  <span className={`font-mono ${
                    batteryLevel > 50 ? 'text-green-400' : 
                    batteryLevel > 20 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {batteryLevel.toFixed(0)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/80">Camera</span>
                  <span className="text-blue-400 font-mono">{cameraAngle}°</span>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Specialized scanning indicator for grapes */}
      {isScanning && (
        <motion.div
          className="absolute bottom-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-full flex items-center gap-2"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-purple-200 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
          <span className="text-sm font-medium">Analyzing Grape Sections A-B-C</span>
        </motion.div>
      )}
    </div>
  );
}