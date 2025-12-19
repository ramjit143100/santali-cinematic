
import React from 'react';
import { Play, Info } from 'lucide-react';
import { Content } from '../types';

interface HeroProps {
  content: Content;
  onPlay: (item: Content) => void;
  onInfo: (item: Content) => void;
}

const Hero: React.FC<HeroProps> = ({ content, onPlay, onInfo }) => {
  return (
    <div className="relative h-[85vh] w-full">
      <div className="absolute inset-0">
        <img 
          src={content.banner} 
          alt={content.title}
          className="w-full h-full object-cover brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      <div className="absolute bottom-[15%] left-6 lg:left-12 max-w-xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 drop-shadow-lg tracking-tight">
          {content.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 line-clamp-3 leading-relaxed">
          {content.description}
        </p>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onPlay(content)}
            className="bg-white text-black px-8 py-3 rounded font-bold flex items-center gap-3 hover:bg-white/90 transition-all scale-100 hover:scale-105"
          >
            <Play size={24} fill="black" />
            Play
          </button>
          <button 
            onClick={() => onInfo(content)}
            className="bg-gray-500/50 text-white px-8 py-3 rounded font-bold flex items-center gap-3 hover:bg-gray-500/40 transition-all"
          >
            <Info size={24} />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
