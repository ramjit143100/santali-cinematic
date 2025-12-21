
import React from 'react';
import Hero from '../components/Hero';
import ContentRow from '../components/ContentRow';
import { Content } from '../types';

interface UserHomeProps {
  content: Content[];
  watchlistIds: string[];
  searchQuery: string;
  searchResults: Content[] | null;
  isSearching: boolean;
  onSelect: (item: Content) => void;
  onPlay: (item: Content) => void;
  onToggleWatchlist: (id: string) => void;
}

const UserHome: React.FC<UserHomeProps> = ({ content, watchlistIds, searchQuery, searchResults, isSearching, onSelect, onPlay, onToggleWatchlist }) => {
  
  if (searchResults !== null) {
    return (
      <div className="pt-28 px-6 lg:px-12 pb-20 animate-in fade-in duration-500">
        <div className="mb-10">
          <h2 className="text-zinc-500 text-sm font-black uppercase tracking-widest mb-2">AI-powered results for:</h2>
          <h1 className="text-3xl font-black tracking-tight">{searchQuery}</h1>
        </div>
        
        {isSearching ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-video rounded-lg bg-zinc-900 animate-pulse" />
            ))}
          </div>
        ) : searchResults.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {searchResults.map((item) => (
              <div 
                key={item.id}
                onClick={() => onSelect(item)}
                className="group relative cursor-pointer"
              >
                <div className="aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800 transition-all duration-300 group-hover:border-zinc-500 group-hover:scale-105 shadow-xl">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-xs font-black uppercase tracking-wider mb-1 truncate">{item.title}</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400">
                      <span className="text-emerald-500">{Math.floor(item.rating * 10)}% Match</span>
                      <span>{item.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
              <span className="text-4xl">🤔</span>
            </div>
            <h3 className="text-xl font-bold mb-2">No matches found</h3>
            <p className="text-zinc-500 max-w-sm">Our AI couldn't find any results for "{searchQuery}". Try searching for another movie, genre, or theme.</p>
          </div>
        )}
      </div>
    );
  }

  const featured = content.find(c => c.isFeatured) || content[0];
  const trending = content.filter(c => c.isTrending);
  const movies = content.filter(c => c.type === 'movie');
  const series = content.filter(c => c.type === 'series');
  const myList = content.filter(c => watchlistIds.includes(c.id));

  return (
    <div className="pb-20">
      <Hero 
        content={featured} 
        onPlay={onPlay} 
        onInfo={onSelect} 
      />
      
      <div className="-mt-32 relative z-20 space-y-2 lg:space-y-4">
        {myList.length > 0 && (
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <ContentRow 
              title="My List" 
              items={myList} 
              onSelect={onSelect} 
              onPlay={onPlay}
              onToggleWatchlist={onToggleWatchlist}
              watchlistIds={watchlistIds}
            />
          </div>
        )}
        
        <ContentRow 
          title="Trending Now" 
          items={trending} 
          onSelect={onSelect} 
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          watchlistIds={watchlistIds}
        />
        
        <ContentRow 
          title="Blockbuster Movies" 
          items={movies} 
          onSelect={onSelect} 
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          watchlistIds={watchlistIds}
        />
        
        <ContentRow 
          title="TV Series Marvels" 
          items={series} 
          onSelect={onSelect} 
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          watchlistIds={watchlistIds}
        />

        <div className="px-6 lg:px-12 py-12">
          <div className="bg-gradient-to-r from-red-600 to-red-900 rounded-2xl p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl">
              <h3 className="text-3xl font-black mb-4">Unlimited Entertainment await.</h3>
              <p className="text-white/80 font-medium">Upgrade your experience to Santali Cinematic Premium for exclusive originals, early access, and zero ads.</p>
            </div>
            <button className="bg-white text-red-600 px-10 py-4 rounded-full font-black hover:bg-gray-100 transition shadow-xl whitespace-nowrap">
              UPGRADE NOW
            </button>
          </div>
        </div>

        <ContentRow 
          title="Sci-Fi & Cyberpunk" 
          items={content.filter(c => c.category.includes('Sci-Fi'))} 
          onSelect={onSelect} 
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          watchlistIds={watchlistIds}
        />
        
        <ContentRow 
          title="Mystery & Thrillers" 
          items={content.filter(c => c.category.includes('Thriller') || c.category.includes('Mystery'))} 
          onSelect={onSelect} 
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          watchlistIds={watchlistIds}
        />
      </div>
    </div>
  );
};

export default UserHome;
