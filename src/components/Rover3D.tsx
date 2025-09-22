import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Rover3DProps {
  position: { x: number; y: number };
  cameraAngle: number;
  isScanning: boolean;
  batteryLevel: number;
}

export function Rover3D({ position, cameraAngle, isScanning, batteryLevel }: Rover3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      // Clear canvas
      ctx.fillStyle = '#2d5016';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw orchard rows
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const y = 100 + i * 80;
        ctx.beginPath();
        ctx.moveTo(50, y);
        ctx.lineTo(canvas.width - 50, y);
        ctx.stroke();

        // Draw fruit trees
        for (let j = 0; j < 8; j++) {
          const x = 100 + j * 60;
          drawTree(ctx, x, y);
        }
      }

      // Draw rover
      drawRover(ctx, position.x, position.y, cameraAngle);

      // Draw scanning beam if scanning
      if (isScanning) {
        drawScanBeam(ctx, position.x, position.y, cameraAngle);
      }
    };

    draw();
  }, [position, cameraAngle, isScanning]);

  const drawTree = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Tree trunk
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(x - 3, y - 15, 6, 15);

    // Tree foliage
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(x, y - 20, 12, 0, Math.PI * 2);
    ctx.fill();

    // Fruits
    const fruitColors = ['#ef4444', '#f59e0b', '#22c55e', '#6b7280'];
    for (let i = 0; i < 3; i++) {
      const fx = x + (Math.random() - 0.5) * 20;
      const fy = y - 20 + (Math.random() - 0.5) * 20;
      ctx.fillStyle = fruitColors[Math.floor(Math.random() * fruitColors.length)];
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawRover = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) => {
    ctx.save();
    ctx.translate(x, y);

    // Rover body
    ctx.fillStyle = '#374151';
    ctx.fillRect(-15, -10, 30, 20);

    // Wheels
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(-20, -5, 8, 10);
    ctx.fillRect(12, -5, 8, 10);

    // Camera mast
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, -30);
    ctx.stroke();

    // Camera
    ctx.save();
    ctx.translate(0, -30);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(-6, -4, 12, 8);
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Battery indicator
    ctx.fillStyle = batteryLevel > 30 ? '#22c55e' : batteryLevel > 10 ? '#f59e0b' : '#ef4444';
    ctx.fillRect(-12, -8, (batteryLevel / 100) * 24, 2);

    ctx.restore();
  };

  const drawScanBeam = (ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) => {
    ctx.save();
    ctx.translate(x, y - 30);
    ctx.rotate((angle * Math.PI) / 180);

    // Scanning beam
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 80);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 80, -Math.PI / 6, Math.PI / 6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  return (
    <div className="relative bg-green-950 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="w-full h-full"
      />
      
      {/* Status overlay */}
      <div className="absolute top-4 left-4 bg-black/70 text-white p-2 rounded text-sm">
        <div>Position: ({position.x.toFixed(0)}, {position.y.toFixed(0)})</div>
        <div>Camera: {cameraAngle}°</div>
        <div>Battery: {batteryLevel}%</div>
      </div>

      {/* Scanning indicator */}
      {isScanning && (
        <motion.div
          className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-2"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className="w-2 h-2 bg-white rounded-full" />
          Scanning...
        </motion.div>
      )}
    </div>
  );
}