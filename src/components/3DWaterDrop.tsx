import React, { useEffect, useRef } from 'react';

export default function WaterDrop3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 450);
    let height = (canvas.height = 450);

    // Liquid blob parameters
    let points: { x: number; y: number; ox: number; oy: number; vx: number; vy: number }[] = [];
    const numPoints = 12;
    const radius = 120;
    const centerX = width / 2;
    const centerY = height / 2;

    // Initialize points around a circle
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      points.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        ox: Math.cos(angle) * radius,
        oy: Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
      });
    }

    // Particles/Molecules
    const particles: {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
    }[] = [];

    const numParticles = 40;
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -Math.random() * 1.2 - 0.2,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.4 ? '#00C6FF' : '#1976D2',
      });
    }

    // Mouse coordinates
    let mouse = { x: 0, y: 0, active: false, px: 0, py: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 0.03;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw glowing background grid or light
      const bgGrad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, width / 2);
      bgGrad.addColorStop(0, 'rgba(10, 77, 162, 0.08)');
      bgGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Floating Particles (Water Molecules)
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Loop top/bottom/sides
        if (p.y < 0) p.y = height;
        if (p.x < 0 || p.x > width) p.x = Math.random() * width;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00C6FF';
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0; // reset
      });

      // 3. Update & Wobble liquid droplet points
      points.forEach((p, idx) => {
        const angle = (idx / numPoints) * Math.PI * 2;
        // Natural waves based on sine waves
        const wave = Math.sin(time + idx * 1.5) * 6;
        const wave2 = Math.cos(time * 0.8 + idx * 0.5) * 4;
        
        let targetX = centerX + p.ox + Math.cos(angle) * (wave + wave2);
        let targetY = centerY + p.oy + Math.sin(angle) * (wave + wave2);

        // Interaction with mouse
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const force = (100 - dist) * 0.25;
            // Push points away
            targetX -= (dx / dist) * force;
            targetY -= (dy / dist) * force;
          }
        }

        // Springs
        p.vx += (targetX - p.x) * 0.1;
        p.vy += (targetY - p.y) * 0.1;

        // Friction
        p.vx *= 0.78;
        p.vy *= 0.78;

        p.x += p.vx;
        p.y += p.vy;
      });

      // 4. Draw Blob path with smooth curves
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < numPoints; i++) {
        const next = points[(i + 1) % numPoints];
        const xc = (points[i].x + next.x) / 2;
        const yc = (points[i].y + next.y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.closePath();

      // Liquid Gradient
      const dropGrad = ctx.createLinearGradient(centerX - 80, centerY - 80, centerX + 120, centerY + 120);
      dropGrad.addColorStop(0, '#00C6FF');  // Bright turquoise cyan
      dropGrad.addColorStop(0.3, '#1976D2'); // Medium ocean blue
      dropGrad.addColorStop(0.8, '#0A4DA2'); // Deep primary blue
      dropGrad.addColorStop(1, '#052A5E');   // Shadow navy

      // Apply Drop Shadows and Reflections
      ctx.shadowColor = 'rgba(10, 77, 162, 0.4)';
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 15;
      
      ctx.fillStyle = dropGrad;
      ctx.fill();

      // Clear shadows for subsequent layers
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // 5. Draw Glossy Highlights and Reflections
      // High shadow / Inner glow Simulation
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < numPoints; i++) {
        const next = points[(i + 1) % numPoints];
        const xc = (points[i].x + next.x) / 2;
        const yc = (points[i].y + next.y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.closePath();
      ctx.clip(); // Restrict highlight to inside the droplet

      // Bright reflection arc (Gloss)
      ctx.beginPath();
      ctx.arc(centerX - 40, centerY - 45, 80, 0, Math.PI * 2);
      const glossGrad = ctx.createRadialGradient(centerX - 50, centerY - 50, 10, centerX - 50, centerY - 50, 80);
      glossGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
      glossGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.15)');
      glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glossGrad;
      ctx.fill();

      // Elegant inner dark shadow
      ctx.beginPath();
      ctx.arc(centerX + 60, centerY + 65, 100, 0, Math.PI * 2);
      const shadowGrad = ctx.createRadialGradient(centerX + 60, centerY + 65, 20, centerX + 60, centerY + 65, 100);
      shadowGrad.addColorStop(0, 'rgba(5, 42, 94, 0.6)');
      shadowGrad.addColorStop(0.7, 'rgba(5, 42, 94, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.fill();

      // Additional top-left highlight streak
      ctx.beginPath();
      ctx.ellipse(centerX - 35, centerY - 55, 40, 15, -Math.PI / 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fill();

      ctx.restore();

      // Outer rings (floating electronic scanner orbits to add a premium technical SaaS feel)
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 25 + Math.sin(time) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 198, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 40 - Math.cos(time) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(10, 77, 162, 0.08)';
      ctx.setLineDash([15, 30]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]); // reset

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div id="canvas-wrapper-3d" className="relative w-full max-w-[450px] mx-auto flex items-center justify-center p-2 select-none">
      <canvas
        ref={canvasRef}
        className="w-[380px] h-[380px] md:w-[450px] md:h-[450px] cursor-grab active:cursor-grabbing pointer-events-auto"
      />
      {/* Floating glass panel backing inside Hero section */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] rounded-full border border-white/10 -z-10 pointer-events-none shadow-inner" />
      
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-cyan-400/20 blur-[100px] -z-20 animate-pulse pointer-events-none" />
    </div>
  );
}
