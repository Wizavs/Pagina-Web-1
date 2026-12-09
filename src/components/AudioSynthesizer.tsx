import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

interface AudioProps {
  enabled?: boolean;
  autoplay?: boolean;
  showControls?: boolean;
  title?: string;
  volume?: number;
}

export default function AudioSynthesizer({
  enabled = true,
  autoplay = false,
  showControls = true,
  title = "Cyber Pac-Man Theme",
  volume = 40,
}: AudioProps) {
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [currentVolume, setCurrentVolume] = useState(volume);
  const [isMuted, setIsMuted] = useState(false);
  const [isSynthesizerConnected, setIsSynthesizerConnected] = useState(false);

  // Web Audio Context refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterVolumeRef = useRef<GainNode | null>(null);
  const synthLoopIntervalRef = useRef<number | null>(null);
  const currentStepRef = useRef(0);
  
  // Reactive canvas visualizer ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Notes configuration for the "Cyber Pac-Man" theme sequence
  // Classic Pacman intro theme transposed to cyber synthwave
  const bassNotes = [123.47, 123.47, 130.81, 130.81, 123.47, 123.47, 146.83, 146.83]; // B2, C3, B2, D3
  const melodyNotes = [
    493.88, 987.77, 739.99, 622.25, 987.77, 739.99, 622.25, 0,
    523.25, 1046.50, 783.99, 659.25, 1046.50, 783.99, 659.25, 0,
    493.88, 987.77, 739.99, 622.25, 987.77, 739.99, 622.25, 0,
    622.25, 659.25, 698.46, 739.99, 783.99, 830.61, 880.00, 987.77
  ];

  const initializeAudio = () => {
    if (audioCtxRef.current) return;

    try {
      // Create new audio context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master volume node
      const masterVolume = ctx.createGain();
      masterVolume.gain.setValueAtTime(isMuted ? 0 : currentVolume / 100, ctx.currentTime);
      masterVolume.connect(ctx.destination);
      masterVolumeRef.current = masterVolume;

      setIsSynthesizerConnected(true);
    } catch (e) {
      console.error("No se pudo inicializar Web Audio API:", e);
    }
  };

  const playSynthesizerNotes = () => {
    const ctx = audioCtxRef.current;
    const master = masterVolumeRef.current;
    if (!ctx || !master) return;

    // Fast-pacing rhythm loop
    let step = currentStepRef.current;

    // Helper to safely pan node if browser supports StereoPannerNode for rich stereophonic sound
    const connectToMaster = (source: AudioNode, pan: number) => {
      if (ctx.createStereoPanner) {
        try {
          const panner = ctx.createStereoPanner();
          panner.pan.setValueAtTime(pan, ctx.currentTime);
          source.connect(panner);
          panner.connect(master);
          return;
        } catch (e) {
          // Fallback if createStereoPanner is not supported or fails
        }
      }
      source.connect(master);
    };

    // 1. CYBER DRUM/BASS PULSE (Deep foundation)
    if (step % 4 === 0) {
      const bFreq = bassNotes[Math.floor(step / 2) % bassNotes.length];
      const bassNode = ctx.createOscillator();
      const bassGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      bassNode.type = 'sawtooth';
      bassNode.frequency.setValueAtTime(bFreq, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, ctx.currentTime);

      bassGain.gain.setValueAtTime(0.0, ctx.currentTime);
      bassGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.05); // Boosted level from 0.09 to 0.18 for louder beats
      bassGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

      bassNode.connect(filter);
      filter.connect(bassGain);
      connectToMaster(bassGain, -0.15); // Solid punch slightly left

      bassNode.start();
      bassNode.stop(ctx.currentTime + 0.9);
    }

    // 2. RETROWAVE CHORD PAD (Atmospheric stereo sweep)
    if (step % 8 === 0) {
      // Pick chord based on bass note step
      const padFreqs = step % 16 === 0 ? [110.00, 130.81, 164.81] : [110.00, 146.83, 164.81]; // Am or Asus4 voicing
      const pans = [-0.85, 0.0, 0.85]; // Massive stereo coverage for chord notes

      padFreqs.forEach((freq, idx) => {
        const padNode = ctx.createOscillator();
        const padGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        padNode.type = 'sine';
        padNode.frequency.setValueAtTime(freq * 1.5, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(380, ctx.currentTime);

        padGain.gain.setValueAtTime(0.0, ctx.currentTime);
        padGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.2); // Boosted slow attack from 0.04 to 0.08
        padGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4); // Slow release

        padNode.connect(filter);
        filter.connect(padGain);
        connectToMaster(padGain, pans[idx % pans.length]); // Distribute across extreme left, center and extreme right channels

        padNode.start();
        padNode.stop(ctx.currentTime + 1.5);
      });
    }

    // 3. CYBER OFFBEAT HI-HAT (Stereo-placed high frequencies)
    if (step % 2 === 1) {
      const hatOsc = ctx.createOscillator();
      const hatGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      hatOsc.type = 'triangle';
      hatOsc.frequency.setValueAtTime(8000, ctx.currentTime);

      filter.type = 'highpass';
      filter.frequency.setValueAtTime(6000, ctx.currentTime);

      hatGain.gain.setValueAtTime(0.0, ctx.currentTime);
      hatGain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.01); // Boosted from 0.015 to 0.035
      hatGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      hatOsc.connect(filter);
      filter.connect(hatGain);
      connectToMaster(hatGain, 0.55); // Highly localized on right side for wide rhythmic separation

      hatOsc.start();
      hatOsc.stop(ctx.currentTime + 0.1);
    }

    // 4. MELODY lead notes (rhythmic ping-pong arpeggiator)
    const mFreq = melodyNotes[step % melodyNotes.length];
    if (mFreq > 0 && Math.random() > 0.15) {
      const melodyNode = ctx.createOscillator();
      const melodyGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      melodyNode.type = 'triangle';
      melodyNode.frequency.setValueAtTime(mFreq, ctx.currentTime);

      if (Math.random() > 0.6) {
        melodyNode.frequency.exponentialRampToValueAtTime(mFreq * 1.5, ctx.currentTime + 0.2);
      }

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, ctx.currentTime);
      filter.Q.setValueAtTime(2.0, ctx.currentTime);

      melodyGain.gain.setValueAtTime(0.0, ctx.currentTime);
      melodyGain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02); // Boosted from 0.05 to 0.1
      melodyGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      melodyNode.connect(filter);
      filter.connect(melodyGain);

      // Sweeps left and right dynamically over time for a spatial ping-pong effect
      const sweepPan = Math.sin(step * 0.9) * 0.75;
      connectToMaster(melodyGain, sweepPan);

      melodyNode.start();
      melodyNode.stop(ctx.currentTime + 0.35);
    }

    // Increments step
    currentStepRef.current = (step + 1) % 16;
  };

  const startLoop = () => {
    initializeAudio();

    // Resume context if suspended (browser security)
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    if (synthLoopIntervalRef.current) return;

    // Trigger synthetic loops every 160ms (93 BPM sequence)
    synthLoopIntervalRef.current = window.setInterval(playSynthesizerNotes, 160);
  };

  const stopLoop = () => {
    if (synthLoopIntervalRef.current) {
      clearInterval(synthLoopIntervalRef.current);
      synthLoopIntervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startLoop();
    } else {
      stopLoop();
    }
    return () => stopLoop();
  }, [isPlaying]);

  // Handle master volume adjustments
  useEffect(() => {
    if (masterVolumeRef.current && audioCtxRef.current) {
      const gainValue = isMuted ? 0 : currentVolume / 100;
      masterVolumeRef.current.gain.setValueAtTime(gainValue, audioCtxRef.current.currentTime);
    }
  }, [currentVolume, isMuted]);

  // Reactive audio vizualizer simulation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const barCount = 18;
    const bars: Array<{ height: number; target: number }> = Array(barCount)
      .fill(0)
      .map(() => ({ height: Math.random() * 20, target: 5 }));

    const drawViz = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = width / barCount - 2;

      for (let i = 0; i < barCount; i++) {
        const bar = bars[i];
        
        // If music is playing, fluctuate higher
        if (isPlaying) {
          if (Math.abs(bar.height - bar.target) < 1) {
            bar.target = Math.random() * (height - 3) + 3;
          }
          // Smooth glide
          bar.height += (bar.target - bar.height) * 0.15;
        } else {
          // Flatten when idle
          bar.height += (2 - bar.height) * 0.1;
        }

        // Draw double colored glowing towers
        const x = i * (barWidth + 2);
        const y = height - bar.height;
        const gradient = ctx.createLinearGradient(0, y, 0, height);
        gradient.addColorStop(0, '#FF4FA3'); // Cyber Pink
        gradient.addColorStop(0.5, '#6A5CFF'); // Cyber Purple
        gradient.addColorStop(1, '#00E5FF'); // Cyber Cyan

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, bar.height);
      }

      animFrameIdRef.current = requestAnimationFrame(drawViz);
    };

    drawViz();

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [isPlaying]);

  if (!enabled) return null;

  return (
    <div 
      className="glass-panel text-white p-3 rounded-lg border border-white/10 flex items-center gap-4 text-xs font-mono select-none"
      id="wizavs-audio-controls-panel"
    >
      {/* Dynamic Visual Indicator */}
      <div className="flex items-center gap-2">
        <div className={`p-1.5 rounded-full ${isPlaying ? 'bg-cyber-pink/20 text-cyber-pink animate-pulse' : 'bg-white/5 text-cyber-secondary'}`}>
          <Music className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-cyber-secondary leading-none uppercase">Sintetizador</span>
          <span className="font-bold tracking-wider text-white text-[11px] truncate max-w-[124px] uppercase">{title}</span>
        </div>
      </div>

      {/* Visual Equalizer Sim */}
      {showControls && (
        <canvas 
          ref={canvasRef} 
          width={100} 
          height={24} 
          className="h-6 w-24 opacity-80" 
          id="music-visualizer-canvas"
        />
      )}

      {/* Primary playback control button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className={`p-2 rounded-lg transition-all transform ${isPlaying ? 'bg-cyber-pink text-white hover:scale-105 border-shadow border border-cyber-pink/40' : 'bg-cyber-purple/20 text-cyber-cyan border border-cyber-purple/40 hover:bg-cyber-purple/40'}`}
        id="synth-play-pause-btn"
        title={isPlaying ? "Pausar Órbita" : "Iniciar Órbita"}
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
      </button>

      {/* Volume slider and toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-cyber-secondary hover:text-cyber-pink transition-colors"
          id="synth-mute-toggle-btn"
        >
          {isMuted || currentVolume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          value={currentVolume}
          onChange={(e) => {
            setCurrentVolume(Number(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-16 h-1 bg-cyber-dark rounded-lg appearance-none cursor-pointer accent-cyber-pink focus:outline-none"
          id="synth-volume-range"
        />
        <span className="text-[10px] text-cyber-secondary w-5 text-right">{currentVolume}%</span>
      </div>
    </div>
  );
}
