
import React from 'react';
import { Check, Crown, Shield, Zap } from 'lucide-react';
import { PLANS } from '../constants';

interface SubscriptionProps {
  currentPlan: string;
  onSelectPlan: (planName: 'Free' | 'Premium') => void;
}

const Subscription: React.FC<SubscriptionProps> = ({ currentPlan, onSelectPlan }) => {
  return (
    <div className="pt-32 px-6 lg:px-12 min-h-screen bg-black flex flex-col items-center">
      <div className="text-center max-w-2xl mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">Choose your plan</h1>
        <p className="text-gray-400 text-lg font-medium">Stream without limits. Watch on any device. Cancel anytime.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.name || (currentPlan === 'Free' && plan.name === 'Basic');
          const isPremium = plan.name === 'Premium';
          
          return (
            <div 
              key={plan.id}
              className={`relative p-8 rounded-3xl border transition-all duration-500 hover:translate-y-[-8px] flex flex-col ${
                isPremium 
                  ? 'bg-gradient-to-br from-red-600/20 to-zinc-950 border-red-600 ring-2 ring-red-600/50 shadow-[0_0_50px_-12px_rgba(220,38,38,0.3)]' 
                  : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {isPremium && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-red-600/40">
                  <Crown size={12} />
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className={`text-2xl font-black mb-2 ${isPremium ? 'text-white' : 'text-zinc-100'}`}>{plan.name}</h3>
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-black tracking-tighter">${plan.price}</span>
                  <span className="text-zinc-500 font-bold mb-1.5 text-sm">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-zinc-400">
                    <div className={`mt-0.5 p-0.5 rounded-full ${isPremium ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                      <Check size={14} strokeWidth={3} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => !isCurrent && onSelectPlan(plan.name === 'Basic' ? 'Free' : 'Premium' as any)}
                disabled={isCurrent}
                className={`w-full py-4 rounded-2xl font-black text-xs tracking-[3px] transition-all uppercase active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${
                  isCurrent
                    ? 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-default'
                    : isPremium
                      ? 'bg-red-600 text-white hover:bg-red-700 shadow-xl shadow-red-600/20'
                      : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                {isCurrent ? 'Current Plan' : (plan.price === 0 ? 'Get Started' : 'Upgrade Now')}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl w-full border-t border-zinc-900 pt-16 pb-32">
        <div className="text-center group">
          <div className="mx-auto w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-red-500 mb-6 border border-zinc-800 group-hover:scale-110 transition-transform">
            <Zap size={24} />
          </div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-3">Watch Instantly</h4>
          <p className="text-xs text-zinc-500 leading-relaxed font-medium">No waiting. Stream 4K HDR content as soon as you hit play on any device.</p>
        </div>
        <div className="text-center group">
          <div className="mx-auto w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-red-500 mb-6 border border-zinc-800 group-hover:scale-110 transition-transform">
            <Shield size={24} />
          </div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-3">Secure Payments</h4>
          <p className="text-xs text-zinc-500 leading-relaxed font-medium">Enterprise-grade encryption for all transactions. Your data stays private.</p>
        </div>
        <div className="text-center group">
          <div className="mx-auto w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-red-500 mb-6 border border-zinc-800 group-hover:scale-110 transition-transform">
            <Check size={24} />
          </div>
          <h4 className="font-black text-sm uppercase tracking-widest mb-3">Total Freedom</h4>
          <p className="text-xs text-zinc-500 leading-relaxed font-medium">No contracts or hidden fees. Upgrade, downgrade, or cancel your plan at any time.</p>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
