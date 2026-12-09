import React from 'react';

// Custom CSS animation keyframes
const pacmanKeyframes = `
  @keyframes chomp-top {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(-35deg); }
  }
  @keyframes chomp-bottom {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(35deg); }
  }
  @keyframes pacman-troupe-glide {
    0% {
      transform: translateX(-350px);
    }
    100% {
      transform: translateX(100vw);
    }
  }
  @keyframes pulse-pellet {
    0%, 100% { transform: scale(1); opacity: 0.3; }
    50% { transform: scale(1.3); opacity: 0.8; box-shadow: 0 0 8px #00E5FF; }
  }
`;

interface GhostProps {
  color: string;
  glowColor: string;
  isScared?: boolean;
}

const GhostBody = ({ color, glowColor, isScared = false }: GhostProps) => (
  <svg viewBox="0 0 20 20" className="w-full h-full">
    {/* Ghost Body with retro wavy skirt */}
    <path 
      d="M2,10 A8,8 0 0,1 18,10 L18,18 L15,16 L12,18 L10,16 L8,18 L5,16 L2,18 Z" 
      fill={isScared ? '#1a237e' : color} 
    />
    {/* Eyes */}
    {!isScared ? (
      <>
        {/* Left Eye */}
        <circle cx="6" cy="9" r="2.2" fill="white" />
        <circle cx="6.8" cy="9" r="1.1" fill="#0000ff" />
        {/* Right Eye */}
        <circle cx="14" cy="9" r="2.2" fill="white" />
        <circle cx="14.8" cy="9" r="1.1" fill="#0000ff" />
      </>
    ) : (
      <>
        {/* Scared Face Expression */}
        <circle cx="6" cy="10" r="1" fill="#ffb852" />
        <circle cx="14" cy="10" r="1" fill="#ffb852" />
        <path d="M5,14 L7,13 L9,14 L11,13 L13,14 L15,13" stroke="#ffb852" strokeWidth="1" fill="none" />
      </>
    )}
  </svg>
);

const PacmanChomper = () => (
  <div className="relative w-5 h-5 flex items-center justify-center select-none shrink-0 filter drop-shadow-[0_0_5px_rgba(255,235,59,0.7)]">
    {/* Top half */}
    <div 
      className="absolute inset-0 origin-[10px_10px]" 
      style={{ 
        clipPath: 'inset(0 0 50% 0)',
        animation: 'chomp-top 0.22s ease-in-out infinite alternate' 
      }}
    >
      <div className="w-5 h-5 rounded-full bg-yellow-400" />
    </div>
    {/* Bottom half */}
    <div 
      className="absolute inset-0 origin-[10px_10px]" 
      style={{ 
        clipPath: 'inset(50% 0 0 0)',
        animation: 'chomp-bottom 0.22s ease-in-out infinite alternate' 
      }}
    >
      <div className="w-5 h-5 rounded-full bg-yellow-400" />
    </div>
  </div>
);

interface CharacterWrapperProps {
  children: React.ReactElement;
  color: string;
}

// Emulates real-time motion blur with styled layered clone trails
const MotionBlurTrail = ({ children, color }: CharacterWrapperProps) => {
  return (
    <div className="relative flex items-center justify-center shrink-0">
      {/* Trail 2: Further behind, blurry and light */}
      <div 
        className="absolute top-0 left-[-24px] pointer-events-none scale-90 filter blur-[3px]"
        style={{ opacity: 0.18, color }}
      >
        {children}
      </div>
      {/* Trail 1: Middle trail, slightly blurry */}
      <div 
        className="absolute top-0 left-[-12px] pointer-events-none scale-95 filter blur-[1.5px]"
        style={{ opacity: 0.42, color }}
      >
        {children}
      </div>
      {/* Leader / Real character */}
      <div className="relative z-10" style={{ color }}>
        {children}
      </div>
    </div>
  );
};

export default function PacmanTrack() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0">
      {/* Inject Keyframe Styles */}
      <style dangerouslySetInnerHTML={{ __html: pacmanKeyframes }} />

      {/* Cyber Blue Track Background Accent lines */}
      <div className="absolute bottom-0 left-0 right-0 h-[30px] border-y border-[#0051FF]/25 bg-[#050816]/40 backdrop-blur-[1px] flex items-center justify-around px-12 overflow-hidden">
        
        {/* Retro dots / pellets spaced out in the background */}
        {Array.from({ length: 24 }).map((_, i) => (
          <div 
            key={i} 
            className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]/40 shrink-0" 
            style={{
              animation: `pulse-pellet 2s infinite alternate`,
              animationDelay: `${i * 0.15}s`
            }}
          />
        ))}

        {/* Moving Troupe Container */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-7 z-10"
          style={{
            animation: 'pacman-troupe-glide 20s linear infinite',
          }}
        >
          {/* Clyde (Orange Ghost) */}
          <MotionBlurTrail color="#FFB852">
            <div className="w-5 h-5 filter drop-shadow-[0_0_6px_rgba(255,184,82,0.6)]">
              <GhostBody color="#FFB852" glowColor="rgba(255,184,82,0.8)" />
            </div>
          </MotionBlurTrail>

          {/* Inky (Cyan Ghost) */}
          <MotionBlurTrail color="#00FFFF">
            <div className="w-5 h-5 filter drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]">
              <GhostBody color="#00FFFF" glowColor="rgba(0,255,255,0.8)" />
            </div>
          </MotionBlurTrail>

          {/* Pinky (Pink Ghost) */}
          <MotionBlurTrail color="#FFB8FF">
            <div className="w-5 h-5 filter drop-shadow-[0_0_6px_rgba(255,184,255,0.6)]">
              <GhostBody color="#FFB8FF" glowColor="rgba(255,184,255,0.8)" />
            </div>
          </MotionBlurTrail>

          {/* Blinky (Red Ghost) */}
          <MotionBlurTrail color="#FF0000">
            <div className="w-5 h-5 filter drop-shadow-[0_0_6px_rgba(255,0,0,0.6)]">
              <GhostBody color="#FF0000" glowColor="rgba(255,0,0,0.8)" />
            </div>
          </MotionBlurTrail>

          {/* Pac-Man leading the chase */}
          <MotionBlurTrail color="#FFFF00">
            <PacmanChomper />
          </MotionBlurTrail>
        </div>

      </div>
    </div>
  );
}
