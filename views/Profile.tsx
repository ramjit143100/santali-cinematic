
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Save, X, Globe, LogOut, ChevronRight, CreditCard, Upload, RefreshCw } from 'lucide-react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onUpdate: (updatedUser: Partial<User>) => void;
  onLogout: () => void;
  onNavigateToSubscription: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate, onLogout, onNavigateToSubscription }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [language, setLanguage] = useState(user.language || 'English');
  
  // Camera & File States
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const avatarOptions = [
    'https://picsum.photos/seed/hero1/100',
    'https://picsum.photos/seed/hero2/100',
    'https://picsum.photos/seed/hero3/100',
    'https://picsum.photos/seed/hero4/100',
    'https://picsum.photos/seed/hero5/100',
  ];

  const handleSave = () => {
    onUpdate({ name, avatar, language });
    setIsEditing(false);
    stopCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setAvatar(dataUrl);
        stopCamera();
      }
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="pt-32 px-6 lg:px-12 flex flex-col items-center max-w-4xl mx-auto pb-20">
      <div className="relative group">
        <div className={`w-32 h-32 rounded-full overflow-hidden mb-6 border-4 transition-all duration-300 ${isEditing ? 'border-red-600 ring-4 ring-red-600/20 scale-105' : 'border-zinc-800'}`}>
          <img src={avatar} alt={user.name} className="w-full h-full object-cover" />
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/60 rounded-full cursor-pointer transition-opacity"
          >
            <Camera size={24} className="text-white" />
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-4">Update Identity Image</h3>
            
            {isCameraActive ? (
              <div className="relative w-full max-w-sm aspect-video bg-black rounded-2xl overflow-hidden mb-4 border border-zinc-800">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                  <button onClick={capturePhoto} className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition active:scale-95 shadow-xl">
                    <Camera size={20} className="text-white" />
                  </button>
                  <button onClick={stopCamera} className="bg-zinc-900 p-3 rounded-full hover:bg-zinc-800 transition text-white border border-white/10">
                    <X size={20} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <button 
                  onClick={startCamera}
                  className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-red-600 transition group"
                  title="Take Photo"
                >
                  <Camera size={18} className="group-hover:scale-110 transition-transform" />
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-red-600 transition group"
                  title="Upload Image"
                >
                  <Upload size={18} className="group-hover:scale-110 transition-transform" />
                </button>
                <div className="w-[1px] h-12 bg-zinc-800 mx-2" />
                {avatarOptions.map((opt, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setAvatar(opt)}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${avatar === opt ? 'border-red-600 scale-110 shadow-lg shadow-red-600/20' : 'border-transparent hover:border-zinc-700'}`}
                  >
                    <img src={opt} className="w-full h-full object-cover" alt="" />
                  </button>
                ))}
              </div>
            )}
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />
            <canvas ref={canvasRef} className="hidden" />
          </div>

          <div className="space-y-6 bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest ml-1">Display Name</label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-red-600/50 focus:border-red-600 transition-all text-sm text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest ml-1">UI Language</label>
              <div className="relative text-white">
                <Globe className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-14 pr-6 outline-none focus:ring-2 focus:ring-red-600/50 focus:border-red-600 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="English">English (United States)</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                  <option value="Spanish">Español (Spanish)</option>
                  <option value="French">Français (French)</option>
                  <option value="German">Deutsch (German)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleSave}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-sm tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-red-600/20 uppercase"
            >
              <Save size={18} /> Save Changes
            </button>
            <button 
              onClick={() => {
                setIsEditing(false);
                stopCamera();
                setName(user.name);
                setAvatar(user.avatar);
                setLanguage(user.language || 'English');
              }}
              className="px-8 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white py-4 rounded-2xl font-black text-sm tracking-widest transition-all uppercase"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full animate-in fade-in duration-500">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black mb-1">{user.name}</h2>
            <p className="text-zinc-500 font-medium">{user.email}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-zinc-700 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-zinc-800 rounded-xl text-amber-500 group-hover:scale-110 transition-transform">
                  <CreditCard size={20} />
                </div>
                <span className="text-[10px] font-black bg-amber-500/10 text-amber-500 px-2 py-1 rounded-full uppercase tracking-tighter">Current Plan</span>
              </div>
              <p className="text-3xl font-black text-zinc-100 mb-2">{user.plan}</p>
              <button 
                onClick={onNavigateToSubscription} 
                className="text-xs font-black text-red-500 hover:text-red-400 transition flex items-center gap-1 uppercase tracking-widest"
              >
                Manage Billing <ChevronRight size={14} />
              </button>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-zinc-700 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-zinc-800 rounded-xl text-emerald-500 group-hover:scale-110 transition-transform">
                  <Globe size={20} />
                </div>
                <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full uppercase tracking-tighter">Language</span>
              </div>
              <p className="text-3xl font-black text-zinc-100 mb-2">{language}</p>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Interface Locale</p>
            </div>
          </div>

          <div className="mt-12 w-full">
            <h3 className="text-xs font-black text-zinc-500 uppercase mb-6 tracking-[2px] px-2">Account Settings</h3>
            <div className="space-y-3">
              {[
                { title: 'Profile Settings', action: () => setIsEditing(true) },
                { title: 'Parental Controls', action: () => {} },
                { title: 'Playback Settings', action: () => {} },
                { title: 'Privacy & Data', action: () => {} },
              ].map((setting) => (
                <div 
                  key={setting.title} 
                  onClick={setting.action}
                  className="flex items-center justify-between p-5 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 hover:bg-zinc-800/50 transition cursor-pointer group"
                >
                  <span className="font-bold text-sm text-zinc-300 group-hover:text-white transition-colors">{setting.title}</span>
                  <ChevronRight size={18} className="text-zinc-600 group-hover:text-red-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-6">
            <div className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">Member since {user.joinedAt}</div>
            <button 
              onClick={onLogout}
              className="flex items-center gap-3 text-zinc-500 font-black hover:text-red-500 transition-colors uppercase tracking-[4px] text-xs py-4 px-8 border border-zinc-900 rounded-full hover:border-red-900/30"
            >
              <LogOut size={14} /> Log Out System
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
