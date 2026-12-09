import { useEffect, useRef } from 'react';

interface CursorProps {
  enabled?: boolean;
  characters?: string[];
  colors?: string[];
  maxParticles?: number;
  fadeDuration?: number; // in milliseconds
  glow?: boolean;
}

export default function CursorTrail({
  enabled = true,
  characters = ["👾", "🎮", "🕹️", "⚡", "✨", "🧬", "💀", "🚀", "🤖", "🛸", "💥", "🔥", "💎", "🔮", "💫", "🌟", "🍒", "👻", "🟡", "🍓", "WIZAVS", "AI", "01", "PORTAL", "MATRIX", "CYBER", "SYS", "XR", "NEURAL", "CONNECT"],
  colors = ["#00E5FF", "#FF4FA3", "#6A5CFF", "#FFD700", "#FF3333", "#33FF33"],
  maxParticles = 85,
  fadeDuration = 2400,
  glow = true,
}: CursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      text: string;
      color: string;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      creationTime: number;
    }> = [];

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse speed to spawn characters proportionally
    let lastMouseX: number | null = null;
    let lastMouseY: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      if (lastMouseX !== null && lastMouseY !== null) {
        const dist = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
        // Spawns if dragged far enough (dist threshold lowered to 8 for tighter, richer stream)
        if (dist > 8 && particles.length < maxParticles) {
          const char = characters[Math.floor(Math.random() * characters.length)];
          const color = colors[Math.floor(Math.random() * colors.length)];
          
          particles.push({
            x: mouseX,
            y: mouseY,
            text: char,
            color: color,
            size: Math.random() * 6 + 12, // Size 12-18px
            vx: (Math.random() - 0.5) * 3.5, // Extensive sideways explosion drift
            vy: (Math.random() - 0.5) * 3.0 - 1.2, // Drift further upward
            alpha: 1.0,
            creationTime: Date.now(),
          });
        }
      }

      lastMouseX = mouseX;
      lastMouseY = mouseY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, width, height);

      const now = Date.now();

      particles = particles.filter(p => {
        const elapsed = now - p.creationTime;
        if (elapsed >= fadeDuration) return false;

        // Linear fade out formula
        p.alpha = 1.0 - elapsed / fadeDuration;
        
        // Apply velocity physics
        p.x += p.vx;
        p.y += p.vy;

        // Draw character
        ctx.globalAlpha = p.alpha;
        
        if (glow) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = p.color;
        ctx.font = `bold ${p.size}px "Space Grotesk", "Orbitron", sans-serif`;
        ctx.fillText(p.text, p.x, p.y);

        return true;
      });

      // Reset shadows
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    animationFrameId = requestAnimationFrame(updateAndDraw);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [enabled, characters, colors, maxParticles, fadeDuration, glow]);

  if (!enabled) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-50 mix-blend-screen" 
      id="wizavs-cursor-trail-layer"
    />
  );
}
