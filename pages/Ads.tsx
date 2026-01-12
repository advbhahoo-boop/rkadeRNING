
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, SystemSettings } from '../types';
import { PlayCircle, ShieldCheck, AlertTriangle, CheckCircle2, Zap, Radio } from 'lucide-react';
import { getRewardForDeposit } from '../constants';

interface AdsPageProps {
  user: User | null;
  updateGlobalUser: (u: User) => void;
  settings: SystemSettings;
}

const AdsPage: React.FC<AdsPageProps> = ({ user, updateGlobalUser, settings }) => {
  const [status, setStatus] = useState<'idle' | 'watching' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  if (!user) return null;

  const reward = getRewardForDeposit(user.depositAmount);
  const canWatch = user.depositStatus === 'active' && user.adsWatchedToday < settings.maxAdsPerDay;

  const startAd = () => {
    if (!canWatch) return;
    setStatus('watching');
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          finishAd();
          return 100;
        }
        return p + 1;
      });
    }, 80); // Slightly faster for 2026 feel
  };

  const finishAd = () => {
    const today = new Date().toISOString().split('T')[0];
    const updatedUser: User = {
      ...user,
      balance: user.balance + reward,
      adsWatchedToday: user.adsWatchedToday + 1,
      lastAdDate: today
    };
    updateGlobalUser(updatedUser);
    setStatus('done');
  };

  return (
    <div className="p-8 md:p-12 max-w-5xl mx-auto flex flex-col items-center">
      <header className="mb-16 text-center">
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-3 leading-none">STREAM <span className="text-sky-500">MATRIX</span></h1>
        <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">NODE ID: <span className="font-mono text-sky-400">{user.id}</span></p>
      </header>

      {!canWatch ? (
        <div className="glass-card p-16 text-center max-w-xl border-slate-800">
            <div className="w-24 h-24 bg-rose-500/10 text-rose-500 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-rose-500/20 shadow-lg shadow-rose-500/5 animate-pulse"><AlertTriangle size={48}/></div>
            <h3 className="text-3xl font-extrabold text-white mb-6 uppercase tracking-tight">ACCESS DENIED</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-12 font-medium">
                {user.depositStatus !== 'active' ? "Node activation required. Initialize security deposit to bridge with reward servers." : "Daily throughput limit reached. Node reset scheduled in 24 hours."}
            </p>
            <Link to="/dashboard" className="btn-futuristic px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest">RETURN TO COCKPIT</Link>
        </div>
      ) : (
        <div className="glass-card p-12 w-full max-w-3xl relative overflow-hidden flex flex-col items-center border-slate-800">
            {status === 'idle' && (
                <div className="text-center">
                    <div className="w-32 h-32 bg-sky-500/10 text-sky-400 rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 border border-sky-500/20 shadow-2xl pulse-cyan"><PlayCircle size={72} className="animate-pulse"/></div>
                    <h3 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">READY TO SYNC</h3>
                    <p className="text-slate-400 mb-12 font-bold uppercase tracking-widest text-xs">Expected yield: <span className="text-emerald-400 font-black text-3xl ml-2">{reward} PKR</span></p>
                    <button onClick={startAd} className="btn-futuristic px-20 py-6 rounded-[2.5rem] font-black text-xl shadow-2xl tracking-[0.2em]">INITIALIZE STREAM</button>
                </div>
            )}

            {status === 'watching' && (
                <div className="w-full">
                    <div className="aspect-video bg-[#020617] rounded-[2.5rem] mb-12 flex flex-col items-center justify-center border border-slate-800 relative shadow-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-t from-sky-500/10 to-transparent pointer-events-none"></div>
                        <Radio size={80} className="text-sky-500 mb-8 animate-pulse"/>
                        <p className="text-xs font-black text-white uppercase tracking-[0.5em] animate-pulse">STREAMING FRAGMENTS: {user.adsWatchedToday + 1}</p>
                    </div>
                    <div className="w-full bg-[#020617] h-6 rounded-full border border-slate-800 overflow-hidden relative p-1.5 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-sky-600 to-sky-400 rounded-full transition-all duration-100 shadow-[0_0_15px_rgba(14,165,233,0.5)]" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mt-6">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol: RC-2026</span>
                        <span className="font-black text-sky-400 uppercase text-[12px] tracking-widest">{progress}% VALIDATED</span>
                    </div>
                </div>
            )}

            {status === 'done' && (
                <div className="text-center animate-in zoom-in duration-500">
                    <div className="w-32 h-32 bg-emerald-500/10 text-emerald-400 rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 border border-emerald-500/20 shadow-2xl"><CheckCircle2 size={80}/></div>
                    <h3 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">LEDGER UPDATED</h3>
                    <p className="text-slate-400 font-bold mb-12 uppercase tracking-widest text-sm"><span className="text-emerald-400 text-xl font-black">{reward} PKR</span> securely bridged to node balance.</p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <button onClick={() => setStatus('idle')} className="btn-futuristic px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest">NEXT FRAGMENT</button>
                        <Link to="/dashboard" className="bg-slate-800 text-slate-400 px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border border-slate-700 hover:text-white hover:bg-slate-700 transition-all">COCKPIT</Link>
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default AdsPage;
