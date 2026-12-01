import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Sparkles, ArrowRight, FileText, BookOpen, Cpu, Stethoscope, Code2 } from 'lucide-react';

interface SplashScreenProps {
  onEnter: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onEnter }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing EduNexus Core...');
  const [isPaused, setIsPaused] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  // Interactive neural/constellation canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899'];
    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      radius: Math.random() * 2.2 + 0.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.3
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw connecting constellation lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Glow dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Loading progress & status sequence
  useEffect(() => {
    if (isPaused || isExiting) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 25 && next < 50) setStatusText('Loading All Schools, Inter, B.Tech & Nursing PDFs...');
        else if (next >= 50 && next < 75) setStatusText('Mounting Degree, Polytechnic & College Libraries...');
        else if (next >= 75 && next < 98) setStatusText('Activating AI Study Tutor & Real-Time PDF Engine...');
        else if (next >= 100) {
          setStatusText('Ready! Launching EduNexus...');
          clearInterval(timer);
          setTimeout(() => handleLaunch(), 450);
          return 100;
        }
        return next;
      });
    }, 65);

    return () => clearInterval(timer);
  }, [isPaused, isExiting]);

  const handleLaunch = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onEnter();
    }, 450);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#040714] text-white transition-all duration-500 ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Dynamic Animated Aurora Glow Layers */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-indigo-600/25 blur-[130px] animate-pulse pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[540px] h-[540px] rounded-full bg-violet-600/25 blur-[140px] animate-pulse [animation-delay:1s] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none" />

      {/* Subtle Cyber Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #818cf8 1px, transparent 1px), linear-gradient(to bottom, #818cf8 1px, transparent 1px)',
          backgroundSize: '44px 44px'
        }}
      />

      {/* Interactive Constellation Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Center Content Container */}
      <div
        className="relative z-10 w-full max-w-2xl px-6 flex flex-col items-center text-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Orbital 3D-style Animated Emblem */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-6">
          {/* Outer Rotating Ring */}
          <svg className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite]" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="ringGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="url(#ringGrad1)"
              strokeWidth="2"
              strokeDasharray="10 6 4 6"
              opacity="0.85"
            />
          </svg>

          {/* Counter-Rotating Inner Ring */}
          <svg className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] animate-[spin_9s_linear_infinite_reverse]" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1.5"
              strokeDasharray="18 10"
              opacity="0.65"
            />
          </svg>

          {/* Core Glowing Crest */}
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-500 p-[2px] shadow-[0_0_45px_rgba(99,102,241,0.65)] animate-float">
            <div className="w-full h-full rounded-[14px] bg-[#0b1026]/90 backdrop-blur-xl flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
            </div>
          </div>

          {/* Orbiting Floating Mini Badges */}
          <div className="absolute -top-1 -right-1 w-8 h-8 rounded-xl bg-slate-900/90 border border-cyan-400/40 flex items-center justify-center shadow-lg animate-bounce">
            <FileText className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="absolute -bottom-1 -left-1 w-8 h-8 rounded-xl bg-slate-900/90 border border-amber-400/40 flex items-center justify-center shadow-lg animate-bounce [animation-delay:0.5s]">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
        </div>

        {/* Top Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-bold tracking-widest uppercase text-cyan-300 mb-3 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>All-in-One Education Super App</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(99,102,241,0.45)]">
          EduNexus
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium max-w-lg">
          Everything you need to learn. All PDF notes for every school, intermediate, B.Tech, nursing & college course — in one place.
        </p>

        {/* DEVELOPED BY K.NANI — Signature Highlight Card */}
        <div className="mt-7 mb-7 relative group w-full max-w-md">
          {/* Outer Animated Neon Border Glow */}
          <div className="absolute -inset-[1.5px] rounded-2xl bg-gradient-to-r from-amber-400 via-cyan-400 to-violet-500 opacity-85 blur-[2px] group-hover:opacity-100 transition-opacity animate-pulse" />
          <div className="relative rounded-2xl bg-[#0b1128]/95 backdrop-blur-xl px-6 py-4 border border-white/15 shadow-2xl overflow-hidden">
            {/* Shimmer Sweep */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2.6s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

            <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-amber-300/90 font-bold mb-1">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Designed &amp; Engineered With Passion</span>
            </div>

            <div className="text-2xl sm:text-3xl font-black tracking-wide bg-gradient-to-r from-amber-300 via-white to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_2px_16px_rgba(251,191,36,0.35)]">
              Developed by K.Nani
            </div>

            {/* Domain Icons Strip */}
            <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-300 font-semibold">
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3 text-emerald-400" /> Schools 1–10</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-blue-400" /> B.Tech &amp; Inter</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1"><Stethoscope className="w-3 h-3 text-rose-400" /> Nursing &amp; Colleges</span>
            </div>
          </div>
        </div>

        {/* Progress Bar & Action Launch */}
        <div className="w-full max-w-sm space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span className="truncate pr-2">{statusText}</span>
            <span className="font-mono text-cyan-300">{progress}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden p-[1px] border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-amber-400 transition-all duration-150 shadow-[0_0_12px_rgba(34,211,238,0.75)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            onClick={handleLaunch}
            className="mt-2 w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-extrabold text-sm shadow-[0_10px_30px_rgba(79,70,229,0.45)] transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 border border-white/20"
          >
            <span>Enter EduNexus Super App</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
