import React, { useState, useRef } from 'react';
import { Music, Volume2, VolumeX, SkipForward, SkipBack, Play, Pause } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const TRACKS = [
  { id: '1', title: 'Deep Focus', artist: 'Ambient Flow', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '2', title: 'Rainy Library', artist: 'Nature Sounds', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: '3', title: 'Lofi Study', artist: 'Chill Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 flex items-center gap-6 shadow-sm">
      <div className="relative group">
        <div className={cn(
          "w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/10 to-purple-500/10 flex items-center justify-center border border-slate-100 transition-all duration-500",
          isPlaying && "animate-pulse scale-105 shadow-md shadow-orange-500/5"
        )}>
          <Music className={cn("w-8 h-8", isPlaying ? "text-orange-500" : "text-slate-300")} />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-slate-800 truncate">{currentTrack.title}</h3>
        <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">{currentTrack.artist}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button onClick={prevTrack} className="text-slate-400 hover:text-slate-600 transition-colors">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-all"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
          </button>
          <button onClick={nextTrack} className="text-slate-400 hover:text-slate-600 transition-colors">
            <SkipForward size={20} />
          </button>
        </div>

        <div className="w-px h-8 bg-slate-100 mx-2" />

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-slate-400 hover:text-slate-600 transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        muted={isMuted}
        onEnded={nextTrack}
        autoPlay={isPlaying}
      />
    </div>
  );
}
