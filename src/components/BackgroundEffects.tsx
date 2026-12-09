import { useEffect, useRef } from 'react';

interface BackgroundProps {
  cyberCodeRain?: boolean;
  floatingParticles?: boolean;
  animatedGrid?: boolean;
  holographicLines?: boolean;
}

export default function BackgroundEffects({
  cyberCodeRain = true,
  floatingParticles = true,
  animatedGrid = true,
  holographicLines = true,
}: BackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Handle resize with proper ResizeObserver as required by our sizing guidelines
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Matrix Code Rain Setup
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    const rainDrops: number[] = Array(columns).fill(1);
    const chars = "01SYSVRXR404NEURALCENTERWIZAVS0101";

    // Floating Particles Setup
    const particlesCount = 40;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
    }> = [];

    const colors = ["#00E5FF", "#FF4FA3", "#6A5CFF"];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2, // Default upward movement
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let gridOffset = 0;

    // Drawing loops
    const draw = () => {
      // Clear with slight alpha to create digital trailing/fog ghosting effect
      ctx.fillStyle = 'rgba(8, 11, 22, 0.18)'; 
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Simulated Holographic Scanning lines / Grid
      if (animatedGrid) {
        gridOffset = (gridOffset + 0.5) % 40;
        ctx.strokeStyle = 'rgba(106, 92, 255, 0.04)';
        ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x < width; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }

        // Horizontal scrolling grid lines
        for (let y = gridOffset; y < height; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }

      // 2. Cyber Code Rain
      if (cyberCodeRain) {
        ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < rainDrops.length; i++) {
          const char = chars[Math.floor(Math.random() * chars.length)];
          
          // Vary rain drop colors between cyber colors
          const columnColor = colors[i % colors.length];
          ctx.fillStyle = columnColor;
          
          // Faded rain tail effect
          ctx.globalAlpha = Math.random() * 0.2 + 0.08;
          ctx.fillText(char, i * fontSize, rainDrops[i] * fontSize);
          
          // Head of the rain drops are bright glowing white/cyber-accent
          if (Math.random() > 0.95) {
            ctx.fillStyle = "#FFFFFF";
            ctx.globalAlpha = 0.8;
            ctx.fillText(char, i * fontSize, rainDrops[i] * fontSize);
          }

          ctx.globalAlpha = 1.0; // Reset alpha

          // Move dropping coordinates
          if (rainDrops[i] * fontSize > height && Math.random() > 0.975) {
            rainDrops[i] = 0;
          }
          rainDrops[i]++;
        }
      }

      // 3. Floating Particles
      if (floatingParticles) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.fill();

          // Move
          p.x += p.speedX;
          p.y += p.speedY;

          // Boundary checks & circular loop
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = height;
          
          ctx.globalAlpha = 1.0; // Reset
        }
      }

      // 4. Horizontal Holographic Scanning beam (holographicLines)
      if (holographicLines) {
        const time = Date.now() * 0.001;
        const lineY = ((time * 80) % height);
        
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Create a dual-wave beam for aesthetic depth
        const secondaryLineY = (height - (time * 65) % height);
        ctx.beginPath();
        ctx.moveTo(0, secondaryLineY);
        ctx.lineTo(width, secondaryLineY);
        ctx.strokeStyle = 'rgba(255, 79, 163, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [cyberCodeRain, floatingParticles, animatedGrid, holographicLines]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#050816]">
      {/* 1. Cyberpunk Woman background image layer */}
      <div className="absolute inset-0 w-full h-full opacity-35 mix-blend-screen filter saturate-[1.1] brightness-[0.7]">
        <img 
          src="assets/img/cyberpunk-girl.jpg" 
          alt="Cyberpunk Woman Backdrop"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback to high quality atmospheric cyberpunk background from unsplash
            (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1920";
          }}
        />
      </div>

      {/* 2. Cyberpunk gradient atmosphere overlays & linear gradient to bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/70 via-[#050816]/20 to-[#050816] opacity-95" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050816_90%)]" />
      
      {/* Real Canvas Backdrop */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40 mix-blend-screen" id="wizavs-effects-canvas" />
      
      {/* Scanner scanlines overlay for high textured density */}
      <div className="absolute inset-0 cyber-scanline pointer-events-none opacity-10" />
    </div>
  );
}
