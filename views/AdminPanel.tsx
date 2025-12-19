
import React, { useState, useRef, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  Users, Film, Eye, Plus, Trash2, Sparkles, 
  TrendingUp, Activity, CheckCircle, Video, Image as ImageIcon, X, UserMinus, ShieldAlert
} from 'lucide-react';
import { Content, User } from '../types';
import { generateContentMetadata } from '../services/geminiService';

const analyticsData = [
  { name: 'Jan', views: 4000, users: 2400 },
  { name: 'Feb', views: 3000, users: 1398 },
  { name: 'Mar', views: 5000, users: 9800 },
  { name: 'Apr', views: 2780, users: 3908 },
  { name: 'May', views: 1890, users: 4800 },
  { name: 'Jun', views: 2390, users: 3800 },
];

interface AdminPanelProps {
  content: Content[];
  users: User[];
  currentUser: User | null;
  onAddContent: (c: Partial<Content>) => void;
  onDeleteContent: (id: string) => void;
  onUpdateUser: (userId: string, updates: Partial<User>) => void;
  onDeleteUser: (userId: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  content, 
  users, 
  currentUser,
  onAddContent, 
  onDeleteContent, 
  onUpdateUser, 
  onDeleteUser 
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'content' | 'users'>('stats');
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'movie' | 'series'>('movie');
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const handlePublish = async () => {
    if (!newTitle) {
      alert("Please enter a title for your content.");
      return;
    }
    
    setIsGenerating(true);
    setUploadProgress(10);

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => Math.min(prev + 10, 90));
    }, 200);

    try {
      let metadata = await generateContentMetadata(newTitle, newType);

      const videoUrl = videoFile 
        ? URL.createObjectURL(videoFile) 
        : 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4';
      
      const thumbnail = thumbFile 
        ? URL.createObjectURL(thumbFile) 
        : `https://picsum.photos/seed/${newTitle}/300/450`;
      
      const banner = bannerFile 
        ? URL.createObjectURL(bannerFile) 
        : `https://picsum.photos/seed/${newTitle}b/1200/600`;

      clearInterval(progressInterval);
      setUploadProgress(100);

      onAddContent({
        ...(metadata || {
          description: "A cinematic Santali masterpiece.",
          category: "Drama",
          year: new Date().getFullYear(),
          rating: 8.5,
          duration: newType === 'movie' ? "2h 00m" : "10 Episodes"
        }),
        title: newTitle,
        type: newType,
        thumbnail,
        banner,
        videoUrl,
        isTrending: true
      });

      setTimeout(() => {
        setShowSuccess(true);
        resetForm();
      }, 500);

    } catch (err) {
      console.error(err);
      alert("An error occurred during publishing.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetForm = () => {
    setNewTitle('');
    setVideoFile(null);
    setThumbFile(null);
    setBannerFile(null);
    setIsAdding(false);
    setUploadProgress(0);
  };

  return (
    <div className="pt-24 px-6 lg:px-12 min-h-screen bg-zinc-950 pb-20">
      {showSuccess && (
        <div className="fixed top-24 right-6 z-[100] bg-green-600 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in slide-in-from-right">
          <CheckCircle size={20} />
          <span className="font-bold">Content Published Successfully!</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Santali Cinematic Admin</h1>
          <p className="text-zinc-500 text-sm font-medium">Global Management & Distribution Console</p>
        </div>
        
        <div className="flex bg-zinc-900/50 rounded-xl p-1 border border-zinc-800">
          {(['stats', 'content', 'users'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-red-600 text-white' : 'text-zinc-500 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'stats' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<Eye className="text-blue-500" />} label="Total Streams" value="142K" sub="+12% weekly" />
            <StatCard icon={<Users className="text-green-500" />} label="Members" value={users.length.toString()} sub="Verified Users" />
            <StatCard icon={<Film className="text-purple-500" />} label="Library" value={content.length.toString()} sub="Active Titles" />
            <StatCard icon={<Activity className="text-red-500" />} label="Active Sessions" value="842" sub="Real-time" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-3xl">
              <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-zinc-400">Stream Traffic</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analyticsData}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} fontStyle="bold" />
                    <YAxis stroke="#52525b" fontSize={12} fontStyle="bold" />
                    <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                    <Area type="monotone" dataKey="views" stroke="#dc2626" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-3xl">
              <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-zinc-400">User Growth</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="name" stroke="#52525b" fontSize={12} fontStyle="bold" />
                    <YAxis stroke="#52525b" fontSize={12} fontStyle="bold" />
                    <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a' }} />
                    <Bar dataKey="users" fill="#dc2626" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="animate-in fade-in duration-500">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black tracking-tight">Library Assets</h2>
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-red-600/20 transition-all active:scale-95"
            >
              <Plus size={16} /> New Asset
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {content.map(item => (
              <div key={item.id} className="group relative bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.title} />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button onClick={() => onDeleteContent(item.id)} className="p-3 bg-red-600 rounded-full hover:bg-red-700 transition">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-sm mb-1 truncate">{item.title}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">{item.category}</span>
                    <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">{item.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl overflow-hidden animate-in fade-in duration-500">
          <div className="p-8 border-b border-zinc-800 flex justify-between items-center">
            <h2 className="text-xl font-black uppercase tracking-widest">User Directory</h2>
            <div className="flex gap-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Total: {users.length}</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-800 text-[10px] font-black uppercase tracking-[3px] text-zinc-500">
                  <th className="px-8 py-5">Identity</th>
                  <th className="px-8 py-5">Plan</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Joined</th>
                  <th className="px-8 py-5 text-right">Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img src={user.avatar} className="w-10 h-10 rounded-xl object-cover" alt="" />
                        <div>
                          <div className="font-bold text-sm text-white">{user.name}</div>
                          <div className="text-xs text-zinc-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${user.plan === 'Premium' ? 'bg-amber-500/10 text-amber-500' : 'bg-zinc-800 text-zinc-400'}`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest ${user.status === 'Active' ? 'text-emerald-500' : 'text-red-500'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        {user.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 font-mono text-xs text-zinc-500">{user.joinedAt}</td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-3">
                        <button 
                          onClick={() => onUpdateUser(user.id, { status: user.status === 'Active' ? 'Blocked' : 'Active' })}
                          className={`p-2 rounded-lg transition-colors ${user.status === 'Active' ? 'text-zinc-500 hover:text-red-500 hover:bg-red-500/10' : 'text-emerald-500 hover:bg-emerald-500/10'}`}
                        >
                          {user.status === 'Active' ? <UserMinus size={18} /> : <CheckCircle size={18} />}
                        </button>
                        <button onClick={() => onDeleteUser(user.id)} className="p-2 text-zinc-500 hover:text-red-600 hover:bg-red-600/10 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl animate-in fade-in">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-[32px] border border-zinc-800 shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-10">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-xl shadow-red-600/20">
                    <Sparkles size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-widest">Publish Content</h3>
                    <p className="text-zinc-500 text-xs font-medium">Santali Cinematic AI-Powered Ingestion</p>
                  </div>
                </div>
                <button onClick={resetForm} className="p-2 text-zinc-500 hover:text-white transition"><X size={24} /></button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-black uppercase tracking-[3px] ml-1">Asset Title</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Baha Parba Legends"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-6 outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all text-sm font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setNewType('movie')}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all ${newType === 'movie' ? 'bg-zinc-800 border-red-600 text-white' : 'border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                  >
                    <Video size={18} /> <span className="text-xs font-black uppercase tracking-widest">Movie</span>
                  </button>
                  <button 
                    onClick={() => setNewType('series')}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all ${newType === 'series' ? 'bg-zinc-800 border-red-600 text-white' : 'border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                  >
                    <Film size={18} /> <span className="text-xs font-black uppercase tracking-widest">Series</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   <UploadBox label="Banner" icon={<ImageIcon size={20} />} onClick={() => bannerInputRef.current?.click()} hasFile={!!bannerFile} />
                   <UploadBox label="Thumbnail" icon={<ImageIcon size={20} />} onClick={() => thumbInputRef.current?.click()} hasFile={!!thumbFile} />
                   <UploadBox label="Source File" icon={<Video size={20} />} onClick={() => videoInputRef.current?.click()} hasFile={!!videoFile} />
                </div>

                <input type="file" ref={bannerInputRef} className="hidden" accept="image/*" onChange={(e) => setBannerFile(e.target.files?.[0] || null)} />
                <input type="file" ref={thumbInputRef} className="hidden" accept="image/*" onChange={(e) => setThumbFile(e.target.files?.[0] || null)} />
                <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={(e) => setVideoFile(e.target.files?.[0] || null)} />

                {isGenerating && (
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-500">
                      <span>Ingesting Assets...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                )}

                <button 
                  onClick={handlePublish}
                  disabled={isGenerating || !newTitle}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black text-xs tracking-[5px] flex items-center justify-center gap-4 transition-all active:scale-95 shadow-2xl shadow-red-600/30 uppercase disabled:opacity-50"
                >
                  {isGenerating ? <Activity className="animate-spin" /> : <Sparkles size={20} />}
                  {isGenerating ? 'AI Ingesting...' : 'Initiate Distribution'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, sub: string }> = ({ icon, label, value, sub }) => (
  <div className="bg-zinc-900/30 border border-zinc-800 p-6 rounded-2xl flex items-center gap-6 group hover:border-zinc-700 transition-all">
    <div className="p-4 bg-zinc-800 rounded-2xl group-hover:scale-110 transition-transform">{icon}</div>
    <div>
      <p className="text-[10px] font-black uppercase tracking-[2px] text-zinc-500 mb-1">{label}</p>
      <h3 className="text-2xl font-black">{value}</h3>
      <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mt-1">{sub}</p>
    </div>
  </div>
);

const UploadBox: React.FC<{ label: string, icon: React.ReactNode, onClick: () => void, hasFile: boolean }> = ({ label, icon, onClick, hasFile }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl transition-all gap-2 ${hasFile ? 'border-emerald-500/50 bg-emerald-500/5 text-emerald-500' : 'border-zinc-800 hover:border-zinc-700 text-zinc-500'}`}
  >
    {hasFile ? <CheckCircle size={20} /> : icon}
    <span className="text-[10px] font-black uppercase tracking-widest">{hasFile ? 'Uploaded' : label}</span>
  </button>
);

export default AdminPanel;
