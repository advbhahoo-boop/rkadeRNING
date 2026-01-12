
import React from 'react';
import { Link } from 'react-router-dom';
import { User, SystemSettings } from '../types';
import { Wallet, Play, TrendingUp, CheckCircle, Info, Clock, AlertCircle, MessageCircle, Award, ArrowRight, Copy, Users, Zap } from 'lucide-react';
import { getRewardForDeposit, APP_NAME, WHATSAPP_LINK } from '../constants';

interface DashboardProps {
  user: User | null;
  settings: SystemSettings;
  onOpenDisclaimer: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, settings, onOpenDisclaimer }) => {
  if (!user) return null;

  const isActive = user.depositStatus === 'active';
  const todayReward = getRewardForDeposit(user.depositAmount);

  const copyRef = () => {
    navigator.clipboard.writeText(user.referralCode);
    alert("Referral Code Linked to Clipboard");
  };

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto space-y-10 transition-colors duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none mb-2">{APP_NAME} <span className="text-sky-500">COCKPIT</span></h1>
          <p className="text-slate-500 dark:text-slate-500 font-bold text-sm tracking-wide">Syncing Session: <span className="text-sky-600 dark:text-sky-400">{user.name}</span></p>
        </div>
        <div className="flex items-center gap-3">
             <div className="bg-sky-500/10 px-4 py-2 rounded-xl border border-sky-500/20 flex items-center gap-2">
                <Zap size={14} className="text-sky-600 dark:text-sky-400" />
                <span className="text-xs font-black text-sky-600 dark:text-sky-400 uppercase tracking-widest">v2.0 Beta</span>
             </div>
            <button onClick={onOpenDisclaimer} className="p-3 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/50 transition-all shadow-sm"><Info size={22}/></button>
        </div>
      </header>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardStat label="Current Credit" value={`${user.balance} PKR`} icon={<Wallet className="text-sky-500 dark:text-sky-400"/>} color="sky" />
        <DashboardStat label="Streams Completed" value={`${user.adsWatchedToday} / ${settings.maxAdsPerDay}`} icon={<Play className="text-indigo-600 dark:text-indigo-400"/>} color="indigo" />
        <DashboardStat label="Reward/Stream" value={`${todayReward} PKR`} icon={<TrendingUp className="text-emerald-600 dark:text-emerald-400"/>} color="emerald" />
        <DashboardStat label="System Status" value={isActive ? 'Sync Active' : 'Restricted'} icon={isActive ? <CheckCircle className="text-sky-600 dark:text-sky-400"/> : <Clock className="text-rose-600 dark:text-rose-400"/>} color={isActive ? 'sky' : 'rose'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-12 flex flex-col justify-center border-slate-200 dark:border-slate-800 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/5 dark:bg-sky-500/5 blur-[80px] rounded-full pointer-events-none"></div>
            
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">PROGRESSION MATRIX</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-12 text-sm leading-relaxed font-medium max-w-xl">
                Maintain 100% stream engagement to optimize wallet credits. 
                Your current throughput is limited to <strong>{todayReward} PKR per stream</strong>. Upgrade your tier to boost bandwidth.
            </p>
            {!isActive ? (
                <div className="bg-rose-500/5 border border-rose-500/20 p-8 rounded-[2rem] flex items-center gap-8 group hover:bg-rose-500/10 transition-all">
                    <div className="p-5 bg-rose-500/10 rounded-2xl text-rose-500 shadow-lg shadow-rose-500/5 group-hover:scale-110 transition-transform"><AlertCircle size={36}/></div>
                    <div>
                        <h4 className="font-extrabold text-slate-900 dark:text-white text-lg uppercase tracking-tight">ACCOUNT LOCKED</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-2 font-medium">Initialize a security deposit to unlock high-yield ad streams.</p>
                        <Link to="/deposit" className="inline-flex items-center gap-2 mt-4 text-xs font-black text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300 transition-colors uppercase tracking-widest">
                            UNLOCK NOW <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Load Density</span>
                        <span className="text-xs font-black text-sky-600 dark:text-sky-400">{Math.round((user.adsWatchedToday/settings.maxAdsPerDay)*100)}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 h-5 rounded-full border border-slate-300 dark:border-slate-700 overflow-hidden relative p-1 shadow-inner">
                        <div className="h-full bg-sky-500 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(14,165,233,0.3)] dark:shadow-[0_0_15px_rgba(14,165,233,0.5)]" style={{ width: `${(user.adsWatchedToday/settings.maxAdsPerDay)*100}%` }}></div>
                    </div>
                </div>
            )}
        </div>

        {/* Referral System */}
        <div className="glass-card p-12 flex flex-col items-center text-center border-slate-200 dark:border-slate-800">
            <div className="p-5 bg-sky-500/10 rounded-2xl text-sky-600 dark:text-sky-400 mb-6 border border-sky-500/20">
                <Users size={32} />
            </div>
            <h3 className="font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">REFERRAL NODE</h3>
            <p className="text-slate-500 dark:text-slate-500 text-xs font-bold mb-8 uppercase tracking-wide">Invite peers & earn 50 PKR</p>
            
            <div className="w-full bg-slate-100 dark:bg-[#020617] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4 mb-8 transition-colors">
                <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Unique ID</p>
                <div className="flex items-center gap-4">
                    <span className="text-2xl font-black text-slate-900 dark:text-white tracking-widest">{user.referralCode}</span>
                    <button onClick={copyRef} className="p-2 text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 rounded-lg transition-colors"><Copy size={18}/></button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors">
                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Referrals</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white">{user.referralsCount}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors">
                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Earnings</p>
                    <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">{user.referralsCount * 50} PKR</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const DashboardStat = ({ label, value, icon, color }: any) => (
    <div className="glass-card p-8 flex items-center gap-6 border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-500/20 transition-all group">
        <div className={`p-5 bg-${color}-500/10 border border-${color}-500/20 rounded-2xl group-hover:scale-110 transition-transform`}>{icon}</div>
        <div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">{label}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white leading-none">{value}</p>
        </div>
    </div>
);

export default Dashboard;
