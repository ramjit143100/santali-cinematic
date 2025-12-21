
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UserHome from './views/UserHome';
import AdminPanel from './views/AdminPanel';
import Subscription from './views/Subscription';
import Auth from './views/Auth';
import Profile from './views/Profile';
import VideoPlayer from './components/VideoPlayer';
import { INITIAL_CONTENT, INITIAL_USERS } from './constants';
import { Content, User } from './types';
import { performAiSearch } from './services/geminiService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'admin' | 'subscription' | 'profile' | 'auth'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [content, setContent] = useState<Content[]>(INITIAL_CONTENT);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // AI Search State
  const [searchResults, setSearchResults] = useState<Content[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleLogin = (email: string, pass: string) => {
    if (email === 'ramjitbaskey2@gmail.com' && pass === 'baskey@2003') {
      const adminUser: User = {
        id: 'admin-001',
        name: 'Ramjit Baskey',
        email: 'ramjitbaskey2@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        plan: 'Premium',
        status: 'Active',
        joinedAt: '2025-01-01',
        language: 'English'
      };
      
      setUsers(prev => {
        if (!prev.find(u => u.email === email)) return [...prev, adminUser];
        return prev;
      });
      
      setCurrentUser(adminUser);
      setCurrentView('admin');
      return;
    }

    const foundUser = users.find(u => u.email === email);
    if (foundUser) {
      if (foundUser.status === 'Blocked') {
        alert("ACCESS DENIED: Your account has been suspended by an administrator.");
        return;
      }
      setCurrentUser(foundUser);
      setCurrentView('home');
    }
  };

  const handleGoogleAuth = (name: string, email: string, avatar: string, isSignup: boolean) => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (foundUser) {
      if (foundUser.status === 'Blocked') {
        alert("ACCESS DENIED: Your account has been suspended by an administrator.");
        return;
      }
      setCurrentUser(foundUser);
      setCurrentView('home');
    } else if (isSignup) {
      const newUser: User = {
        id: 'google-' + Math.random().toString(36).substr(2, 6),
        name,
        email,
        avatar,
        plan: 'Free',
        status: 'Active',
        joinedAt: new Date().toISOString().split('T')[0],
        language: 'English'
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      setCurrentView('home');
    }
  };

  const handleSignup = (name: string, email: string, pass: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      avatar: `https://picsum.photos/seed/${email}/100`,
      plan: 'Free',
      status: 'Active',
      joinedAt: new Date().toISOString().split('T')[0],
      language: 'English'
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setCurrentView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
    setSearchQuery('');
    setSearchResults(null);
    setSelectedContent(null);
    setIsPlaying(false);
  };

  const handleToggleWatchlist = (id: string) => {
    if (!currentUser) {
      setCurrentView('auth');
      return;
    }
    setWatchlist(prev => 
      prev.includes(id) ? prev.filter(wid => wid !== id) : [...prev, id]
    );
  };

  const handleNavigate = (view: any) => {
    if ((view === 'profile' || view === 'admin') && !currentUser) {
      setCurrentView('auth');
    } else {
      setCurrentView(view);
    }
  };

  const handleUpdateCurrentUser = (updatedFields: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
  };

  const handleAdminUpdateUser = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u));
    if (updates.status === 'Blocked' && currentUser?.id === userId) {
      alert("Your session has been terminated by an administrator.");
      handleLogout();
    } else if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const handleAdminDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    if (currentUser?.id === userId) {
      handleLogout();
    }
  };

  const handleSelectPlan = (planName: 'Free' | 'Premium') => {
    handleUpdateCurrentUser({ plan: planName });
    alert(`Success! You have switched to the ${planName} plan.`);
    setCurrentView('profile');
  };

  const handleAddContent = (newContent: Partial<Content>) => {
    const fullContent: Content = {
      id: Math.random().toString(36).substr(2, 9),
      title: newContent.title || 'Untitled',
      description: newContent.description || '',
      thumbnail: newContent.thumbnail || '',
      banner: newContent.banner || '',
      type: newContent.type || 'movie',
      category: newContent.category || 'Action',
      year: newContent.year || new Date().getFullYear(),
      rating: newContent.rating || 0,
      duration: newContent.duration || '0m',
      videoUrl: newContent.videoUrl || '',
      ...newContent
    };
    setContent(prev => [fullContent, ...prev]);
  };

  const handleDeleteContent = (id: string) => {
    setContent(prev => prev.filter(c => c.id !== id));
    setWatchlist(prev => prev.filter(wid => wid !== id));
  };
  
  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults(null);
    }
  };
  
  const handleSearchSubmit = async () => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    setIsSearching(true);
    setSearchResults([]); // Set to empty array to trigger search view with loader
    
    const contentForSearch = content.map(({ id, title, description, category }) => ({ id, title, description, category }));
    const resultIds = await performAiSearch(searchQuery, contentForSearch);
    
    if (resultIds) {
      const contentMap = new Map(content.map(item => [item.id, item]));
      const results = resultIds.map(id => contentMap.get(id)).filter(Boolean) as Content[];
      setSearchResults(results);
    } else {
      setSearchResults([]); // Handle error case from service by showing no results
    }
    
    setIsSearching(false);
  };

  if (currentView === 'auth' && !currentUser) {
    return (
      <Auth 
        onLogin={handleLogin} 
        onSignup={handleSignup} 
        onGoogleAuth={handleGoogleAuth} 
        users={users}
        onBack={() => setCurrentView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar 
        onNavigate={handleNavigate} 
        searchQuery={searchQuery}
        onSearchChange={handleSearchQueryChange}
        onSearchSubmit={handleSearchSubmit}
        isSearching={isSearching}
        currentUser={currentUser}
      />

      <main className={`transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
        {currentView === 'home' && (
          <UserHome 
            content={content} 
            watchlistIds={watchlist}
            searchQuery={searchQuery}
            searchResults={searchResults}
            isSearching={isSearching}
            onSelect={setSelectedContent} 
            onPlay={(item) => { setSelectedContent(item); setIsPlaying(true); }}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}

        {currentView === 'admin' && currentUser && (
          <AdminPanel 
            content={content} 
            users={users} 
            currentUser={currentUser}
            onAddContent={handleAddContent}
            onDeleteContent={handleDeleteContent}
            onUpdateUser={handleAdminUpdateUser}
            onDeleteUser={handleAdminDeleteUser}
          />
        )}

        {currentView === 'subscription' && (
          <Subscription 
            currentPlan={currentUser?.plan || 'Free'} 
            onSelectPlan={currentUser ? handleSelectPlan : () => setCurrentView('auth')} 
          />
        )}

        {currentView === 'profile' && currentUser && (
          <Profile 
            user={currentUser} 
            onUpdate={handleUpdateCurrentUser}
            onLogout={handleLogout}
            onNavigateToSubscription={() => setCurrentView('subscription')}
          />
        )}
      </main>

      {selectedContent && !isPlaying && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-zinc-950 w-full max-w-5xl rounded-2xl overflow-hidden relative shadow-2xl border border-zinc-800 animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setSelectedContent(null)}
              className="absolute top-6 right-6 z-20 p-2.5 bg-black/60 rounded-full hover:bg-red-600 transition-all duration-300 group"
            >
              <XIcon size={20} className="group-hover:rotate-90 transition-transform" />
            </button>
            
            <div className="aspect-[21/9] w-full relative">
              <img src={selectedContent.banner} className="w-full h-full object-cover brightness-75" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex flex-col gap-6">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter drop-shadow-2xl">{selectedContent.title}</h2>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsPlaying(true)}
                    className="bg-white text-black px-10 py-3.5 rounded-lg font-black flex items-center gap-3 hover:bg-red-600 hover:text-white transition-all active:scale-95"
                  >
                    <PlayIcon size={24} fill="currentColor" /> WATCH NOW
                  </button>
                  <button 
                    onClick={() => handleToggleWatchlist(selectedContent.id)}
                    className={`p-3.5 rounded-lg border-2 font-black transition-all active:scale-95 ${watchlist.includes(selectedContent.id) ? 'bg-zinc-800 border-zinc-700 text-red-500' : 'bg-transparent border-white/20 text-white hover:bg-white/10'}`}
                  >
                    {watchlist.includes(selectedContent.id) ? <CheckIcon size={24} /> : <PlusIcon size={24} />}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
                  <span className="text-emerald-500">{Math.floor(selectedContent.rating * 10)}% Match</span>
                  <span className="text-zinc-400">{selectedContent.year}</span>
                  <span className="bg-zinc-800 px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">{selectedContent.duration}</span>
                  <span className="px-2 py-0.5 border border-zinc-700 rounded text-[10px] font-black uppercase tracking-widest text-zinc-500">Ultra HD 4K</span>
                </div>
                <p className="text-zinc-300 text-lg leading-relaxed font-medium">{selectedContent.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isPlaying && selectedContent && (
        <VideoPlayer 
          content={selectedContent} 
          onClose={() => setIsPlaying(false)} 
        />
      )}

      <footer className="mt-20 border-t border-zinc-900 px-6 py-16 lg:px-12 text-zinc-600 text-[11px] font-bold uppercase tracking-[2px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <a href="#" className="hover:text-white transition">Audio description</a>
            <a href="#" className="hover:text-white transition">Help Center</a>
            <a href="#" className="hover:text-white transition">Gift Cards</a>
            <a href="#" className="hover:text-white transition">Media Center</a>
          </div>
          <div className="flex flex-col gap-4">
            <a href="#" className="hover:text-white transition">Investor Relations</a>
            <a href="#" className="hover:text-white transition">Jobs</a>
            <a href="#" className="hover:text-white transition">Terms of use</a>
            <a href="#" className="hover:text-white transition">Privacy</a>
          </div>
          <div className="flex flex-col gap-4">
            <a href="#" className="hover:text-white transition">Legal notices</a>
            <a href="#" className="hover:text-white transition">Cookie preferences</a>
            <a href="#" className="hover:text-white transition">Corporate info</a>
            <a href="#" className="hover:text-white transition">Contact us</a>
          </div>
          <div className="flex flex-col gap-6">
            <button className="border border-zinc-800 px-6 py-2.5 w-fit hover:border-zinc-500 hover:text-white transition">Service Code</button>
            <p className="mt-4 lowercase tracking-tight">© 1997-2025 Santali Cinematic Global Systems, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const XIcon: React.FC<{ size?: number, className?: string }> = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const PlayIcon: React.FC<{ size?: number, fill?: string }> = ({ size = 24, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
);
const PlusIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const CheckIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

export default App;
