
import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle, TrendingUp, Users, ArrowRight, Play, Wallet, ShieldCheck, Zap } from 'lucide-react';
import { User } from '../types';
import { APP_NAME } from '../constants';

const HomePage: React.FC<{ user: User | null }> = ({ user }) => {
  return (
    <div className="bg-slate-50 dark:bg-[#020617] text-slate-800 dark:text-slate-200 min-h-screen transition-colors duration-500">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/50 dark:bg-[#020617]/50 backdrop-blur-xl z-50 px-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">RK</div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white uppercase">{APP_NAME}</span>
        </div>
        <div className="flex items-center gap-6">
            <Link to="/auth" className="hidden md:block text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">Sign In</Link>
            {user ? (
                <Link to="/dashboard" className="btn-futuristic px-8 py-2.5 rounded-2xl font-bold text-sm">Dashboard</Link>
            ) : (
                <Link to="/auth" className="btn-futuristic px-8 py-2.5 rounded-2xl font-bold text-sm">Get Started</Link>
            )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-48 pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-widest mb-8 animate-bounce">
            <Zap size={14} /> The Future of Digital Earnings
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-6 uppercase tracking-tighter leading-[0.9] text-slate-900 dark:text-white">
          EARN <span className="text-gradient">LIMITLESS</span> REWARDS
        </h1>
        <p className="text-lg md:text-xl font-medium text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          Join the elite network of RK Ad Rewards. High-frequency digital payouts, premium tiered slabs, and instant referral bonuses.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 mb-20">
            <Link to="/auth" className="btn-futuristic px-12 py-5 rounded-[2rem] font-extrabold text-lg flex items-center justify-center gap-3 shadow-2xl shadow-sky-500/20 group">
                ACTIVATE ACCOUNT <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <StatCard label="Total Payouts" value="1.8M+ PKR" desc="Verified mobile wallet transfers" />
            <StatCard label="Active Nodes" value="24.5k+" desc="Global rewarding partners" />
            <StatCard label="Success Rate" value="99.9%" desc="Automated ledger tracking" />
        </div>
      </section>

      {/* Features */}
      <section className="bg-white dark:bg-[#0f172a]/30 py-32 px-8 border-t border-slate-200 dark:border-slate-800 transition-colors">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
                <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 uppercase">SYSTEM ARCHITECTURE</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Built for the next generation of digital reward distribution.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <FeatureBox icon={<TrendingUp className="text-sky-600 dark:text-sky-400" />} title="Dynamic Tiers" desc="Upgrade your deposit slab to unlock exponential ad revenue multipliers." />
                <FeatureBox icon={<Users className="text-sky-600 dark:text-sky-400" />} title="Referral Node" desc="Get paid 50 PKR for every peer you bring into the RK ecosystem." />
                <FeatureBox icon={<ShieldCheck className="text-sky-600 dark:text-sky-400" />} title="Quantum Security" desc="Advanced verification protocols ensure zero-risk transactions." />
                <FeatureBox icon={<Play className="text-sky-600 dark:text-sky-400" />} title="Premium Streams" label="Ads" desc="High-resolution ad streams with instant wallet credit sync." />
            </div>
         </div>
      </section>

      <footer className="py-20 border-t border-slate-200 dark:border-slate-800 text-center transition-colors">
         <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center font-bold text-white text-xs">RK</div>
            <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white uppercase">{APP_NAME}</span>
         </div>
         <p className="text-slate-500 dark:text-slate-500 text-sm font-medium">© 2026 RK Ad Rewards. Licensed Financial Gateway.</p>
      </footer>
    </div>
  );
};

const StatCard = ({ label, value, desc }: any) => (
    <div className="glass-card p-10 flex flex-col items-center text-center border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-500/30 transition-all">
        <h4 className="text-4xl font-black text-slate-900 dark:text-white mb-2">{value}</h4>
        <p className="text-sky-600 dark:text-sky-400 text-sm font-bold uppercase tracking-widest mb-4">{label}</p>
        <p className="text-slate-500 dark:text-slate-500 text-xs font-medium">{desc}</p>
    </div>
);

const FeatureBox = ({ icon, title, desc }: any) => (
    <div className="flex flex-col gap-6 items-center text-center">
        <div className="w-16 h-16 bg-sky-500/10 rounded-2xl border border-sky-500/20 flex items-center justify-center shadow-inner">
            {icon}
        </div>
        <div>
            <h4 className="font-extrabold text-slate-900 dark:text-white text-lg mb-3 uppercase tracking-tight">{title}</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
);

export default HomePage;
