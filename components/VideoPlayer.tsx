
import React, { useEffect, useState } from 'react';
import { X, Play, Pause, RotateCcw, RotateCw, Volume2, Maximize, Settings } from 'lucide-react';
import { Content } from '../types';

interface VideoPlayerProps {
  content: Content;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ content, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => prev + 0.5);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
            <X size={24} />
          </button>
          <h2 className="text-xl font-bold">{content.title}</h2>
        </div>
        <div className="flex gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full"><Settings size={24} /></button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative group">
        <video 
          className="max-w-full max-h-full aspect-video"
          src={content.videoUrl}
          autoPlay
          onClick={() => setIsPlaying(!isPlaying)}
        />
        
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <button onClick={() => setIsPlaying(true)} className="p-8 rounded-full bg-white/20 hover:bg-white/30 transition">
              <Play size={64} fill="white" />
            </button>
          </div>
        )}
      </div>

      <div className="p-6 bg-gradient-to-t from-black/80 to-transparent flex flex-col gap-4">
        <div className="relative w-full h-1.5 bg-gray-600 rounded-full overflow-hidden cursor-pointer group">
          <div 
            className="absolute top-0 left-0 h-full bg-red-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute -top-1 w-4 h-4 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-all" style={{ left: `calc(${progress}% - 8px)` }} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" />}
              </button>
              <button><RotateCcw size={24} /></button>
              <button><RotateCw size={24} /></button>
            </div>
            <div className="flex items-center gap-3">
              <Volume2 size={24} />
              <div className="w-24 h-1 bg-gray-600 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-white" />
              </div>
            </div>
            <span className="text-sm font-medium">00:42 / 12:00</span>
          </div>

          <div className="flex items-center gap-6">
            <button className="text-sm font-bold border border-white px-2 rounded">SUB</button>
            <button><Maximize size={24} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
