
import React, { useState, useEffect, useRef } from 'react';
import { Mail, Lock, User, ArrowRight, Github, Chrome, ChevronLeft, CheckCircle, Smartphone, Home } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthProps {
  onLogin: (email: string, pass: string) => void;
  onSignup: (name: string, email: string, pass: string) => void;
  onGoogleAuth: (name: string, email: string, avatar: string, isSignup: boolean) => void;
  users: UserType[];
  onBack?: () => void;
}

type AuthView = 'login' | 'signup' | 'reset';

const Auth: React.FC<AuthProps> = ({ onLogin, onSignup, onGoogleAuth, users, onBack }) => {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isGoogleAccount, setIsGoogleAccount] = useState(false);
  const [googleData, setGoogleData] = useState<{name: string, email: string, avatar: string} | null>(null);
  const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    let interval: any;
    if (showOtp && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    } else if (otpTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [showOtp, otpTimer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600));

    if (view === 'reset') {
      if (!email) { setError('Please enter your email address'); setIsLoading(false); return; }
      setShowOtp(true); setIsLoading(false); return;
    }

    if (!email || !password || (view === 'signup' && !name)) {
      setError('Please fill in all fields'); setIsLoading(false); return;
    }

    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    const isAdmin = email === 'ramjitbaskey2@gmail.com';

    if (view === 'login') {
      if (!foundUser && !isAdmin) {
        setError('No account found. Please sign up first.');
        setIsLoading(false); return;
      }
      if (isAdmin && password !== 'baskey@2003') {
        setError('Incorrect administrator credentials.');
        setIsLoading(false); return;
      }
    } else if (view === 'signup' && (foundUser || isAdmin)) {
      setError('An account with this email already exists.');
      setIsLoading(false); return;
    }

    setShowOtp(true); setIsLoading(false);
  };

  const handleGoogleClick = async () => {
    setIsGoogleLoading(true); setError('');
    await new Promise(resolve => setTimeout(resolve, 1500));
    const mockGoogleUser = {
      name: 'Google User',
      email: 'user@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
    };
    const foundUser = users.find(u => u.email.toLowerCase() === mockGoogleUser.email.toLowerCase());
    if (view === 'login' && !foundUser) { setError('Google account not registered.'); setIsGoogleLoading(false); return; }
    if (view === 'signup' && foundUser) { setError('Google account already registered.'); setIsGoogleLoading(false); return; }
    setGoogleData(mockGoogleUser); setEmail(mockGoogleUser.email); setIsGoogleAccount(true);
    setShowOtp(true); setIsGoogleLoading(false);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 4) { setError('Enter 4-digit code'); return; }
    setIsLoading(true);
    setTimeout(() => {
      if (isGoogleAccount && googleData) onGoogleAuth(googleData.name, googleData.email, googleData.avatar, view === 'signup');
      else if (view === 'login') onLogin(email, password);
      else onSignup(name, email, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 3) otpRefs[index + 1].current?.focus();
  };

  const toggleView = (newView: AuthView) => {
    setView(newView); setError(''); setShowOtp(false); setIsGoogleAccount(false); setOtp(['', '', '', '']);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1574267432553-4b2028664e17?q=80&w=2592&auto=format&fit=crop" className="w-full h-full object-cover opacity-30 blur-sm" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/90" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 py-12 bg-black/40 backdrop-blur-2xl border border-white/5 rounded-[40px] shadow-2xl animate-in zoom-in-95 duration-500">
        <button 
          onClick={onBack}
          className="absolute top-8 left-8 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white"
        >
          <Home size={16} /> Home
        </button>

        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-red-600/30 rotate-3">
            <h1 className="text-white text-3xl font-black tracking-tighter">S</h1>
          </div>
          <h1 className="text-white text-2xl font-black tracking-[4px] mb-2 uppercase">Santali Cinematic</h1>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">
            {showOtp ? 'Security Verification' : 'Cinematic Access Portal'}
          </p>
        </div>

        {showOtp ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4"><div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-red-500 border border-zinc-800"><Smartphone size={24} /></div></div>
              <h3 className="text-xl font-bold mb-2">Verify account</h3>
              <p className="text-zinc-500 text-xs max-w-[240px] mx-auto font-medium">{isGoogleAccount ? 'Confirming Google Authorization' : "Verification code sent to"}<br/><span className="text-zinc-300 font-bold">{email}</span></p>
            </div>
            <form onSubmit={handleVerifyOtp} className="space-y-8">
              <div className="flex justify-center gap-3">
                {otp.map((digit, i) => (
                  <input key={i} ref={otpRefs[i]} type="text" inputMode="numeric" value={digit} onChange={(e) => handleOtpChange(i, e.target.value)} onKeyDown={(e) => e.key === 'Backspace' && !otp[i] && i > 0 && otpRefs[i-1].current?.focus()} className="w-14 h-16 bg-zinc-900/50 border-2 border-zinc-800 rounded-2xl text-center text-2xl font-black focus:border-red-600 focus:ring-4 focus:ring-red-600/10 outline-none transition-all text-white" />
                ))}
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-xs tracking-[4px] flex items-center justify-center gap-3 shadow-xl uppercase disabled:opacity-50">
                {isLoading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>Verify Access <CheckCircle size={16} /></>}
              </button>
            </form>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500 text-[10px] font-black uppercase tracking-widest">{error}</div>}
            {view === 'signup' && (
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest ml-1">Identity</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-red-600 transition-colors" size={18} />
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full bg-zinc-900/30 border border-zinc-800/50 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 text-sm text-zinc-200" />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest ml-1">Email Channel</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-red-600 transition-colors" size={18} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@nexus.com" className="w-full bg-zinc-900/30 border border-zinc-800/50 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 text-sm text-zinc-200" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest ml-1">Access Key</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-red-600 transition-colors" size={18} />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-zinc-900/30 border border-zinc-800/50 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 text-sm text-zinc-200" />
              </div>
            </div>
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-xs tracking-[4px] flex items-center justify-center gap-3 shadow-xl uppercase mt-4">
              {isLoading ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>{view === 'login' ? 'Authorize' : 'Register'} <ArrowRight size={18} /></>}
            </button>
            <div className="pt-8 flex flex-col items-center gap-4">
              <button type="button" onClick={() => toggleView(view === 'login' ? 'signup' : 'login')} className="text-white font-black text-xs uppercase tracking-[4px] hover:text-red-500 transition-colors">
                {view === 'login' ? 'Create Account' : 'Back to Login'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Auth;
