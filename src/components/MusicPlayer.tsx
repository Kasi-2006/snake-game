import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Ghost",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/300/300"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Vector Flow",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleSkip = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    }
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="w-full max-w-md bg-gray-900/80 p-6 rounded-2xl border border-neon-purple/30 backdrop-blur-md shadow-2xl">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />
      
      <div className="flex flex-col items-center gap-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-blue rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="relative w-48 h-48 rounded-xl object-cover border border-white/10 shadow-2xl"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute bottom-2 right-2 flex gap-1 items-end h-8">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-neon-purple animate-pulse"
                  style={{ 
                    height: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-center">
          <h3 className="text-xl font-bold text-white tracking-tight">{currentTrack.title}</h3>
          <p className="text-neon-purple text-sm uppercase tracking-widest font-medium">{currentTrack.artist}</p>
        </div>

        <div className="w-full space-y-2">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-neon-purple to-neon-blue transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0:00</span>
            <span>3:45</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button 
            onClick={() => handleSkip('prev')}
            className="text-white/60 hover:text-neon-blue transition-colors"
          >
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={() => handleSkip('next')}
            className="text-white/60 hover:text-neon-blue transition-colors"
          >
            <SkipForward size={28} />
          </button>
        </div>

        <div className="flex items-center gap-3 w-full px-4 text-white/40">
          <Volume2 size={16} />
          <div className="h-1 flex-1 bg-white/5 rounded-full">
            <div className="h-full w-2/3 bg-white/20 rounded-full" />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2 mb-4 text-xs text-white/60 uppercase tracking-widest">
          <Music size={14} className="text-neon-purple" />
          <span>Up Next</span>
        </div>
        <div className="space-y-3">
          {DUMMY_TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              className={`flex items-center gap-3 p-2 rounded-lg transition-colors cursor-pointer ${
                idx === currentTrackIndex ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
            >
              <img src={track.cover} className="w-10 h-10 rounded object-cover" referrerPolicy="no-referrer" />
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium truncate ${idx === currentTrackIndex ? 'text-neon-blue' : 'text-white'}`}>
                  {track.title}
                </div>
                <div className="text-[10px] text-white/40 truncate uppercase">{track.artist}</div>
              </div>
              {idx === currentTrackIndex && isPlaying && (
                <div className="flex gap-0.5 items-end h-3">
                  <div className="w-0.5 h-full bg-neon-blue animate-pulse" />
                  <div className="w-0.5 h-2/3 bg-neon-blue animate-pulse delay-75" />
                  <div className="w-0.5 h-1/2 bg-neon-blue animate-pulse delay-150" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
