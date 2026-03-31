import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'DATA_STREAM_01.ogg', url: 'https://actions.google.com/sounds/v1/science_fiction/alien_breath.ogg' },
  { id: 2, title: 'VOID_RESONANCE.ogg', url: 'https://actions.google.com/sounds/v1/science_fiction/sci_fi_drone.ogg' },
  { id: 3, title: 'SYNTHETIC_PULSE.ogg', url: 'https://actions.google.com/sounds/v1/science_fiction/spaceship_engine.ogg' }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  const handleEnded = () => {
    skipTrack();
  };

  return (
    <div className="border-glitch p-4 flex flex-col gap-4 font-mono">
      <h2 className="text-xl magenta-text uppercase tracking-widest border-b border-[#f0f] pb-2">Audio_Subsystem</h2>
      
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">CURRENT_TRACK</span>
          <span className="cyan-text text-lg animate-pulse">{TRACKS[currentTrackIndex].title}</span>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={toggleMute}
            className="p-2 border border-[#0ff] hover:bg-[#0ff] hover:text-black transition-colors"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button 
            onClick={togglePlay}
            className="p-2 border border-[#f0f] hover:bg-[#f0f] hover:text-black transition-colors"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button 
            onClick={skipTrack}
            className="p-2 border border-[#0ff] hover:bg-[#0ff] hover:text-black transition-colors"
          >
            <SkipForward size={18} />
          </button>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={TRACKS[currentTrackIndex].url} 
        onEnded={handleEnded}
        loop={false}
      />
      
      {isPlaying && (
        <div className="w-full h-2 bg-gray-900 overflow-hidden relative mt-2">
          <div className="absolute top-0 left-0 h-full bg-[#0ff] w-1/3 animate-[slide_2s_ease-in-out_infinite_alternate]"></div>
        </div>
      )}
    </div>
  );
}
