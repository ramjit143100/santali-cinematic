
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, Check } from 'lucide-react';
import { Content } from '../types';

interface ContentRowProps {
  title: string;
  items: Content[];
  watchlistIds?: string[];
  onSelect: (item: Content) => void;
  onPlay: (item: Content) => void;
  onToggleWatchlist: (id: string) => void;
}

const ContentRow: React.FC<ContentRowProps> = ({ title, items, watchlistIds = [], onSelect, onPlay, onToggleWatchlist }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="mb-12 relative group px-6 lg:px-12">
      <h2 className="text-lg md:text-xl font-black mb-4 ml-2 tracking-tight flex items-center gap-3">
        {title}
        <span className="h-[2px] w-8 bg-red-600 rounded-full" />
      </h2>
      
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-[-20px] top-0 bottom-0 z-[30] bg-black/40 hover:bg-black/80 w-12 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-sm rounded-r-xl"
        >
          <ChevronLeft size={32} strokeWidth={3} />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide no-scrollbar pb-12 pt-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <div 
              key={item.id}
              className="flex-none w-[160px] md:w-[240px] lg:w-[280px] relative group/card cursor-pointer"
            >
              {/* Main Card Image */}
              <div 
                onClick={() => onSelect(item)}
                className="relative aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 transform transition-all duration-300 hover:border-zinc-500"
              >
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />
                <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover/card:opacity-100 transition-all transform translate-y-2 group-hover/card:translate-y-0">
                   <p className="text-[10px] font-black uppercase tracking-widest truncate">{item.title}</p>
                </div>
              </div>
              
              {/* Expansion Preview Tooltip on Hover */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] z-40 bg-zinc-900 rounded-xl shadow-2xl opacity-0 scale-75 pointer-events-none group-hover/card:opacity-100 group-hover/card:scale-100 group-hover/card:pointer-events-auto transition-all duration-300 delay-150 origin-center border border-zinc-700">
                <div className="relative aspect-video rounded-t-xl overflow-hidden">
                  <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onPlay(item); }}
                      className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition shadow-xl"
                    >
                      <Play size={24} fill="black" className="ml-1" />
                    </button>
                  </div>
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onToggleWatchlist(item.id); }}
                        className={`w-8 h-8 rounded-full border border-zinc-600 flex items-center justify-center hover:border-white transition-colors ${watchlistIds.includes(item.id) ? 'bg-red-600 border-red-600 text-white' : 'text-white'}`}
                      >
                        {watchlistIds.includes(item.id) ? <Check size={16} /> : <Plus size={16} />}
                      </button>
                      <button className="w-8 h-8 rounded-full border border-zinc-600 text-white flex items-center justify-center hover:border-white transition-colors">
                        <ThumbsUp size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onSelect(item); }}
                      className="w-8 h-8 rounded-full border border-zinc-600 text-white flex items-center justify-center hover:border-white transition-colors"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-bold">
                    <span className="text-emerald-500">{Math.floor(item.rating * 10)}% Match</span>
                    <span className="text-zinc-500">{item.year}</span>
                    <span className="border border-zinc-700 px-1 rounded uppercase">{item.duration}</span>
                  </div>
                  
                  <div className="text-[11px] text-zinc-400 font-medium">
                    {item.category} • Cinematic • Exciting
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-[-20px] top-0 bottom-0 z-[30] bg-black/40 hover:bg-black/80 w-12 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-sm rounded-l-xl"
        >
          <ChevronRight size={32} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

export default ContentRow;
