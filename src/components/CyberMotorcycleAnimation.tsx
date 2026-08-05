import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Recycle, ShieldCheck, Bike, Zap } from 'lucide-react';

export const CyberMotorcycleAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentPhase, setCurrentPhase] = useState<'ASSEMBLING' | 'REALISTIC' | 'DISSOLVING' | 'RECYCLING_EMBLEM'>('ASSEMBLING');
  const [phaseProgress, setPhaseProgress] = useState<number>(0);

  // Animation phase reference for animation loop
  const stateRef = useRef({
    isPlaying: true,
    phase: 'ASSEMBLING' as 'ASSEMBLING' | 'REALISTIC' | 'DISSOLVING' | 'RECYCLING_EMBLEM',
    time: 0,
    cycleTimer: 0
  });

  useEffect(() => {
    stateRef.current.isPlaying = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    // Handle high-DPI resolution resizing
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Build motorcycle vertex wireframe model (relative to width/height centered)
    const getBikeVertices = (w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2 + 10;
      const scale = Math.min(w, h) * 0.42;

      const points: { x: number; y: number; group: string }[] = [];

      // Rear Wheel
      const rwX = cx - scale * 0.48;
      const rwY = cy + scale * 0.15;
      const rRadius = scale * 0.18;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        points.push({ x: rwX + Math.cos(a) * rRadius, y: rwY + Math.sin(a) * rRadius, group: 'wheel' });
        // Spokes
        points.push({ x: rwX + Math.cos(a) * (rRadius * 0.5), y: rwY + Math.sin(a) * (rRadius * 0.5), group: 'spoke' });
      }

      // Front Wheel
      const fwX = cx + scale * 0.48;
      const fwY = cy + scale * 0.15;
      const fRadius = scale * 0.18;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        points.push({ x: fwX + Math.cos(a) * fRadius, y: fwY + Math.sin(a) * fRadius, group: 'wheel' });
        // Spokes
        points.push({ x: fwX + Math.cos(a) * (fRadius * 0.5), y: fwY + Math.sin(a) * (fRadius * 0.5), group: 'spoke' });
      }

      // Frame & Engine Block
      const engineTop = { x: cx - scale * 0.05, y: cy - scale * 0.02 };
      const engineBottom = { x: cx - scale * 0.05, y: cy + scale * 0.14 };
      const engineFront = { x: cx + scale * 0.12, y: cy + scale * 0.05 };
      const engineBack = { x: cx - scale * 0.22, y: cy + scale * 0.05 };

      points.push({ ...engineTop, group: 'engine' });
      points.push({ ...engineBottom, group: 'engine' });
      points.push({ ...engineFront, group: 'engine' });
      points.push({ ...engineBack, group: 'engine' });

      // Fuel Tank (Sleek aerodynamic curve)
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const tx = cx - scale * 0.25 + t * (scale * 0.45);
        const ty = cy - scale * 0.22 - Math.sin(t * Math.PI) * (scale * 0.10);
        points.push({ x: tx, y: ty, group: 'tank' });
      }

      // Seat
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const sx = cx - scale * 0.48 + t * (scale * 0.25);
        const sy = cy - scale * 0.16 + Math.sin(t * Math.PI) * (scale * 0.03);
        points.push({ x: sx, y: sy, group: 'seat' });
      }

      // Handlebars & Front Fork
      const forkTop = { x: cx + scale * 0.32, y: cy - scale * 0.28 };
      const handleBar = { x: cx + scale * 0.28, y: cy - scale * 0.32 };
      points.push({ ...forkTop, group: 'fork' });
      points.push({ ...handleBar, group: 'handle' });
      points.push({ x: fwX, y: fwY, group: 'fork' });

      // Headlight & Windshield
      points.push({ x: cx + scale * 0.42, y: cy - scale * 0.20, group: 'light' });
      points.push({ x: cx + scale * 0.45, y: cy - scale * 0.16, group: 'light' });

      // Exhaust Pipe
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const ex = cx - scale * 0.15 - t * (scale * 0.32);
        const ey = cy + scale * 0.16 + t * (scale * 0.02);
        points.push({ x: ex, y: ey, group: 'exhaust' });
      }

      return points;
    };

    // Build Recycling Emblem Vertices
    const getRecyclingVertices = (w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2 + 10;
      const radius = Math.min(w, h) * 0.22;
      const points: { x: number; y: number }[] = [];

      // 3 Arrows in a Triangle Loop
      for (let arrow = 0; arrow < 3; arrow++) {
        const baseAngle = (arrow * 2 * Math.PI) / 3 - Math.PI / 2;
        const endAngle = baseAngle + (Math.PI * 0.55);

        for (let a = baseAngle; a <= endAngle; a += 0.08) {
          const x = cx + Math.cos(a) * radius;
          const y = cy + Math.sin(a) * radius;
          points.push({ x, y });
        }

        // Arrow tip
        const tipX = cx + Math.cos(endAngle + 0.15) * (radius * 0.95);
        const tipY = cy + Math.sin(endAngle + 0.15) * (radius * 0.95);
        points.push({ x: tipX, y: tipY });
      }

      return points;
    };

    // Initialize 600 particles
    const PARTICLE_COUNT = 650;
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      bikeX: number;
      bikeY: number;
      recycleX: number;
      recycleY: number;
      size: number;
      color: string;
      alpha: number;
      pulseSpeed: number;
      scatterX: number;
      scatterY: number;
    }

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const bikeVerts = getBikeVertices(width, height);
    const recycleVerts = getRecyclingVertices(width, height);

    const particles: Particle[] = [];

    const neonColors = ['#10b981', '#34d399', '#6ee7b7', '#059669', '#a7f3d0'];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const bikePt = bikeVerts[i % bikeVerts.length];
      const recPt = recycleVerts[i % recycleVerts.length];

      // Jitter slightly around target to form smooth metallic lines
      const jitterX = (Math.random() - 0.5) * 6;
      const jitterY = (Math.random() - 0.5) * 6;

      const scatterAngle = Math.random() * Math.PI * 2;
      const scatterDist = 150 + Math.random() * 300;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        bikeX: bikePt.x + jitterX,
        bikeY: bikePt.y + jitterY,
        recycleX: recPt.x + (Math.random() - 0.5) * 8,
        recycleY: recPt.y + (Math.random() - 0.5) * 8,
        size: 1.2 + Math.random() * 2.2,
        color: neonColors[i % neonColors.length],
        alpha: 0.4 + Math.random() * 0.6,
        pulseSpeed: 0.02 + Math.random() * 0.05,
        scatterX: width / 2 + Math.cos(scatterAngle) * scatterDist,
        scatterY: height / 2 + Math.sin(scatterAngle) * scatterDist
      });
    }

    // Animation loop variables
    let rotAngle = 0;
    let streakOffset = 0;

    const render = () => {
      const state = stateRef.current;
      if (state.isPlaying) {
        state.time += 0.016;
        state.cycleTimer += 0.016;
      }

      const totalCycle = 12; // 12-second seamless loop cycle
      const currentCycleTime = state.cycleTimer % totalCycle;

      // Determine Phase from Timeline
      let phase: 'ASSEMBLING' | 'REALISTIC' | 'DISSOLVING' | 'RECYCLING_EMBLEM';
      let prog = 0;

      if (currentCycleTime < 3.0) {
        phase = 'ASSEMBLING';
        prog = currentCycleTime / 3.0;
      } else if (currentCycleTime < 6.5) {
        phase = 'REALISTIC';
        prog = (currentCycleTime - 3.0) / 3.5;
      } else if (currentCycleTime < 9.0) {
        phase = 'DISSOLVING';
        prog = (currentCycleTime - 6.5) / 2.5;
      } else {
        phase = 'RECYCLING_EMBLEM';
        prog = (currentCycleTime - 9.0) / 3.0;
      }

      if (state.phase !== phase) {
        state.phase = phase;
        setCurrentPhase(phase);
      }
      setPhaseProgress(Math.round(prog * 100));

      // Clear Canvas with subtle radial dark gradient background
      ctx.clearRect(0, 0, width, height);

      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width * 0.7);
      bgGrad.addColorStop(0, '#06130e');
      bgGrad.addColorStop(0.6, '#020617');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Render Rotating Emerald Recycling Halo Ring in Background
      rotAngle += 0.008;
      ctx.save();
      ctx.translate(width / 2, height / 2 + 10);
      ctx.rotate(rotAngle);

      const haloRadius = Math.min(width, height) * 0.28;
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3 Glowing Rotating Arc Arrows
      for (let a = 0; a < 3; a++) {
        const startA = (a * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.arc(0, 0, haloRadius, startA, startA + Math.PI * 0.45);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();

      // Slow Swaying 3D Tilt transformation for bike
      const swayX = Math.sin(state.time * 1.2) * 8;
      const swayY = Math.cos(state.time * 0.9) * 4;

      // Draw & Physics Update for Particles
      particles.forEach((p, idx) => {
        let targetX = p.x;
        let targetY = p.y;
        let lerpSpeed = 0.08;

        if (phase === 'ASSEMBLING') {
          // Stream from random initial scatter to bike vertices
          targetX = p.bikeX + swayX;
          targetY = p.bikeY + swayY;
          lerpSpeed = 0.05 + prog * 0.05;
        } else if (phase === 'REALISTIC') {
          // Locked tightly to bike vertices
          targetX = p.bikeX + swayX;
          targetY = p.bikeY + swayY;
          lerpSpeed = 0.15;
        } else if (phase === 'DISSOLVING') {
          // Float outwards into glowing eco swirl
          targetX = p.scatterX + Math.sin(state.time * 2 + idx) * 30;
          targetY = p.scatterY - prog * 80 + Math.cos(state.time * 2 + idx) * 30;
          lerpSpeed = 0.04;
        } else if (phase === 'RECYCLING_EMBLEM') {
          // Gravitate into Recycling Emblem shape
          targetX = p.recycleX;
          targetY = p.recycleY;
          lerpSpeed = 0.08;
        }

        p.x += (targetX - p.x) * lerpSpeed;
        p.y += (targetY - p.y) * lerpSpeed;

        // Glowing particle draw
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        if (phase === 'REALISTIC') {
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#10b981';
          ctx.fillStyle = p.color;
        } else if (phase === 'RECYCLING_EMBLEM') {
          ctx.shadowBlur = 12;
          ctx.shadowColor = '#34d399';
          ctx.fillStyle = '#34d399';
        } else {
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#059669';
          ctx.fillStyle = p.color;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.restore();
      });

      // Connect Vector Wireframe Lines (During REALISTIC Phase)
      if (phase === 'REALISTIC' || phase === 'ASSEMBLING') {
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#10b981';
        ctx.lineWidth = phase === 'REALISTIC' ? 1.6 : 0.8;
        ctx.strokeStyle = `rgba(16, 185, 129, ${phase === 'REALISTIC' ? 0.75 : prog * 0.5})`;

        // Connect neighboring bike vertices
        ctx.beginPath();
        for (let i = 0; i < bikeVerts.length - 1; i++) {
          const pt1 = particles[i];
          const pt2 = particles[i + 1];
          if (pt1 && pt2 && Math.hypot(pt1.x - pt2.x, pt1.y - pt2.y) < 65) {
            ctx.moveTo(pt1.x, pt1.y);
            ctx.lineTo(pt2.x, pt2.y);
          }
        }
        ctx.stroke();

        // Light Streaks traveling across the body
        streakOffset = (streakOffset + 4) % (width * 0.8);
        const streakX = width * 0.1 + streakOffset;

        const streakGrad = ctx.createLinearGradient(streakX - 40, 0, streakX + 40, 0);
        streakGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
        streakGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
        streakGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');

        ctx.fillStyle = streakGrad;
        ctx.fillRect(streakX - 40, height / 2 - 80, 80, 160);

        ctx.restore();
      }

      // Connect Recycling Symbol Lines (During RECYCLING_EMBLEM Phase)
      if (phase === 'RECYCLING_EMBLEM') {
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#34d399';
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = `rgba(52, 211, 153, ${Math.min(1, prog * 1.5)})`;

        ctx.beginPath();
        for (let i = 0; i < recycleVerts.length - 1; i++) {
          const p1 = particles[i];
          const p2 = particles[i + 1];
          if (p1 && p2 && Math.hypot(p1.x - p2.x, p1.y - p2.y) < 45) {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleManualPhaseSelect = (targetPhase: 'ASSEMBLING' | 'REALISTIC' | 'DISSOLVING' | 'RECYCLING_EMBLEM') => {
    setCurrentPhase(targetPhase);
    stateRef.current.phase = targetPhase;
    if (targetPhase === 'ASSEMBLING') stateRef.current.cycleTimer = 0.5;
    if (targetPhase === 'REALISTIC') stateRef.current.cycleTimer = 4.0;
    if (targetPhase === 'DISSOLVING') stateRef.current.cycleTimer = 7.0;
    if (targetPhase === 'RECYCLING_EMBLEM') stateRef.current.cycleTimer = 10.0;
  };

  return (
    <section className="bg-slate-950 text-white relative py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 overflow-hidden select-none">
      
      {/* Background Decorative Neon Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Luxury Header Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="w-3 h-3 text-emerald-400" /> ULTRA HD 4K • LUXURY MOTION GRAPHICS
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> SEAMLESS 60FPS LOOP
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-heading flex items-center gap-2.5">
              <span>Cyber 2-Wheeler Scrappage</span>
              <span className="text-emerald-400">Transformation Engine</span>
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Watch metallic particles transform from neon wireframe motorcycle lines into an eco-friendly recycling emblem.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex-shrink-0">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600 text-white transition-colors cursor-pointer"
              title={isPlaying ? 'Pause Animation' : 'Play Animation'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              onClick={() => handleManualPhaseSelect('ASSEMBLING')}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Restart Transformation Loop"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main 4K Canvas Container (24px Radius / rounded-3xl with Neon Border) */}
        <div className="relative rounded-3xl overflow-hidden border border-emerald-500/30 bg-slate-950 shadow-2xl shadow-emerald-950/40">
          
          {/* Real-Time Phase Status Pills Header Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            
            {/* Live Indicator */}
            <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-bold text-emerald-400 uppercase tracking-wider">
                {currentPhase.replace('_', ' ')}
              </span>
              <span className="text-slate-400 text-[10px] font-mono">({phaseProgress}%)</span>
            </div>

            {/* Quick Phase Jump Tabs (Interactive pointer events enabled) */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-800 pointer-events-auto">
              <button
                onClick={() => handleManualPhaseSelect('ASSEMBLING')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  currentPhase === 'ASSEMBLING' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                1. Assembly
              </button>
              <button
                onClick={() => handleManualPhaseSelect('REALISTIC')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  currentPhase === 'REALISTIC' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                2. Neon Streaks
              </button>
              <button
                onClick={() => handleManualPhaseSelect('DISSOLVING')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  currentPhase === 'DISSOLVING' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                3. Dissolve
              </button>
              <button
                onClick={() => handleManualPhaseSelect('RECYCLING_EMBLEM')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  currentPhase === 'RECYCLING_EMBLEM' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                4. Emblem
              </button>
            </div>

          </div>

          {/* HTML5 Canvas Surface */}
          <canvas
            ref={canvasRef}
            className="w-full h-[360px] sm:h-[450px] lg:h-[500px] block cursor-crosshair"
          />

          {/* Bottom Overlay Label */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-2 pointer-events-none bg-slate-950/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-800/80 text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <Bike className="w-4 h-4 text-emerald-400" />
              <span>Real-Time Particle Physics • 600 Wireframe Nodes</span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-emerald-400">
              <span className="flex items-center gap-1">
                <Recycle className="w-3.5 h-3.5 text-emerald-400" /> 100% Eco-Recycling
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> MoRTH Authorized
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
