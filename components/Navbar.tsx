
import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, X, Film, Shield, Zap, CheckCircle2, Trash2, LogIn, Loader2 } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  onNavigate: (view: 'home' | 'admin' | 'subscription' | 'profile' | 'auth') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  isSearching: boolean;
  currentUser: UserType | null;
}

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'content' | 'security' | 'system';
  isRead: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, searchQuery, onSearchChange, onSearchSubmit, isSearching, currentUser }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New Content: Interstellar Voyager',
      description: 'The highly anticipated sci-fi epic is now streaming in 4K.',
      time: '2 hours ago',
      type: 'content',
      isRead: false
    },
    {
      id: '2',
      title: 'Security Alert',
      description: 'New login detected from a Chrome browser on Windows.',
      time: '5 hours ago',
      type: 'security',
      isRead: false
    }
  ]);

  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    onNavigate('home');
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black via-black/80 to-transparent h-20 flex items-center justify-between px-6 lg:px-12 transition-all duration-300 backdrop-blur-[2px]">
      <div className="flex items-center gap-10">
        <h1 
          className="text-red-600 text-3xl font-extrabold tracking-tighter cursor-pointer select-none" 
          onClick={() => {
            onSearchChange('');
            onNavigate('home');
          }}
        >
          SANTALI CINEMATIC
        </h1>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <button onClick={() => { onSearchChange(''); onNavigate('home'); }} className="hover:text-white transition">Home</button>
          <button className="hover:text-white transition">TV Shows</button>
          <button className="hover:text-white transition">Movies</button>
          <button onClick={() => onNavigate('subscription')} className="hover:text-white transition">Subscription</button>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-300">
          <div className={`flex items-center bg-black/40 border transition-all duration-300 rounded-full px-4 py-1.5 ${isSearchFocused || searchQuery ? 'w-48 lg:w-72 border-zinc-500 bg-zinc-900/50' : 'w-10 border-transparent'}`}>
            {isSearching ? (
              <Loader2 size={20} className="text-zinc-500 animate-spin min-w-[20px]" />
            ) : (
              <Search 
                size={20} 
                className={`cursor-pointer min-w-[20px] ${searchQuery ? 'text-white' : 'text-zinc-500'}`} 
                onClick={() => setIsSearchFocused(true)}
              />
            )}
            {(isSearchFocused || searchQuery) && (
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={handleSearchFocus}
                onBlur={() => !searchQuery && setIsSearchFocused(false)}
                onKeyDown={(e) => { if (e.key === 'Enter') onSearchSubmit(); }}
                placeholder="Titles, people, genres"
                className="bg-transparent border-none outline-none text-sm text-white ml-2 w-full placeholder:text-zinc-600"
              />
            )}
            {searchQuery && (
              <X 
                size={16} 
                className="cursor-pointer text-zinc-500 hover:text-white ml-2" 
                onClick={() => onSearchChange('')}
              />
            )}
          </div>
          
          {currentUser && (
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={`hover:text-white relative p-2 rounded-full transition-colors ${isNotificationsOpen ? 'bg-zinc-800 text-white' : ''}`}
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-red-600 text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border-2 border-black animate-in zoom-in">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-4 w-80 md:w-96 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl shadow-black overflow-hidden animate-in slide-in-from-top-4 duration-300">
                  <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/30">
                    <h3 className="font-black text-xs uppercase tracking-[2px]">Notifications</h3>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-5 hover:bg-zinc-900/50 transition-colors relative group border-b border-zinc-900">
                        <div className="flex gap-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-500/10 text-blue-500">
                            <Film size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-white truncate mb-1">{n.title}</h4>
                            <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed font-medium">{n.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {currentUser ? (
            <button onClick={() => onNavigate('profile')} className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-red-600 transition group">
              {currentUser.avatar ? <img src={currentUser.avatar} className="w-full h-full object-cover" /> : <User size={20} className="text-zinc-400 group-hover:text-white" />}
            </button>
          ) : (
            <button 
              onClick={() => onNavigate('auth')}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all active:scale-95 shadow-xl shadow-red-600/20"
            >
              <LogIn size={14} /> Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
