'use client';

import { useEffect, useRef } from 'react';

interface MockMapProps {
  className?: string;
  showRoute?: boolean;
  animated?: boolean;
}

export function MockMap({
  className = '',
  showRoute = true,
  animated = false,
}: MockMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Fill background
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let i = 0; i <= canvas.width; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i <= canvas.height; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    if (showRoute) {
      // Draw route line from pickup to destination
      const startX = canvas.width * 0.2;
      const startY = canvas.height * 0.3;
      const endX = canvas.width * 0.8;
      const endY = canvas.height * 0.7;

      // Draw curved route
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.2, endX, endY);
      ctx.stroke();

      // Draw start marker
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(startX, startY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Draw end marker
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(endX, endY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Draw current location if animated
      if (animated) {
        const progress = (Math.sin(Date.now() / 1000) + 1) / 2;
        const curX = startX + (endX - startX) * progress;
        const curY = startY + (endY - startY) * progress;

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(curX, curY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(curX, curY, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }, [showRoute, animated]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  );
}
