
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Transaction } from '../types';
import { SLABS, WHATSAPP_LINK } from '../constants';
import { Wallet, Smartphone, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

interface DepositProps {
  user: User | null;
  updateGlobalUser: (u: User) => void;
}

const DepositPage: React.FC<DepositProps> = ({ user, updateGlobalUser }) => {
  const [selectedSlab, setSelectedSlab] = useState<number>(300);
  const [txId, setTxId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTx: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id, userName: user.name, type: 'deposit', amount: selectedSlab,
        txId, timestamp: Date.now(), status: 'pending'
    };
    const txs = JSON.parse(localStorage.getItem('ads_transactions') || '[]');
    localStorage.setItem('ads_transactions', JSON.stringify([...txs, newTx]));

    updateGlobalUser({ ...user, depositStatus: 'pending', depositAmount: selectedSlab });
    setSubmitted(true);
  };

  if (submitted || user.depositStatus === 'pending') {
    return (
        <div className="p-12 flex flex-col items-center text-center justify-center min-h-[70vh]">
            <div className="w-24 h-24 bg-sky-500/10 text-sky-400 rounded-[2.5rem] flex items-center justify-center mb-10 border border-sky-500/20 shadow-2xl animate-bounce"><Smartphone size={48}/></div>
            <h2 className="text-4xl font-black text-white uppercase mb-6 tracking-tighter">REQUEST TRANSMITTED</h2>
            <p className="text-slate-400 max-w-md font-bold leading-relaxed mb-12 uppercase tracking-wide text-sm">
                Node refill of <span className="text-sky-400">{user.depositAmount || selectedSlab} PKR</span> is awaiting neural validation. 
                Sync period: 2–24 hours.
            </p>
            <Link to="/dashboard" className="btn-futuristic px-14 py-5 rounded-2xl font-black text-lg tracking-widest">RETURN TO COCKPIT</Link>
        </div>
    );
  }

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto space-y-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none mb-3">SECURE <span className="text-sky-500">REFILL</span></h1>
        <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Increase your node throughput with tiered slabs.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
            <div className="glass-card p-12 bg-sky-500/5 text-white border-slate-800">
                <h3 className="font-black text-2xl mb-10 uppercase tracking-tight text-gradient">PROTOCOL INSTRUCTIONS</h3>
                <div className="space-y-8">
                    <div className="bg-[#020617] p-6 rounded-2xl border border-slate-800 flex justify-between items-center">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Transfer Gateway</p>
                            <p className="font-black text-xl">EasyPaisa Hub</p>
                        </div>
                        <Smartphone className="text-sky-400" />
                    </div>
                    <div className="bg-[#020617] p-6 rounded-2xl border border-slate-800">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">EASYPAISA TARGET</p>
                        <p className="font-black text-4xl tracking-widest text-white">03133673899</p>
                        <p className="text-[10px] font-bold text-sky-400 mt-2 uppercase tracking-widest">ALIAS: RK ADMIN NODE</p>
                    </div>
                </div>
                <div className="mt-12 flex gap-5 p-6 bg-rose-500/5 rounded-2xl border border-rose-500/10">
                    <ShieldCheck className="shrink-0 text-rose-400" />
                    <p className="text-[10px] leading-relaxed font-bold text-slate-400 uppercase tracking-wide">Identity Check: Verify 'RK ADMIN' alias before transmitting funds. Ledgers are manually audited via TxID markers.</p>
                </div>
            </div>

            <div className="glass-card p-12 border-slate-800">
                <h3 className="font-black text-white mb-8 uppercase tracking-tight">BANDWIDTH TIERS</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {SLABS.map(s => (
                        <button key={s.amount} onClick={() => setSelectedSlab(s.amount)} className={`p-5 rounded-2xl border transition-all font-black text-sm flex flex-col items-center justify-center gap-2 ${selectedSlab === s.amount ? 'bg-sky-500 border-sky-400 text-white shadow-xl shadow-sky-500/20 scale-105' : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-sky-500/40 hover:text-slate-300'}`}>
                            <span className="text-lg">{s.amount} PKR</span>
                            <span className="text-[9px] font-black uppercase opacity-60">Yield: {s.reward}/Stream</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-12 h-fit space-y-10 border-slate-800">
            <h3 className="font-black text-white uppercase tracking-tight text-2xl">CONFIRM TRANSMISSION</h3>
            <div className="space-y-8">
                <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">SELECTED QUOTA</label>
                    <div className="p-6 bg-[#020617] border border-slate-800 rounded-2xl font-black text-emerald-400 text-4xl shadow-inner">{selectedSlab} <span className="text-xs text-slate-500">PKR</span></div>
                </div>
                <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">TRANSACTION MARKER (TxID)</label>
                    <input 
                        type="text" 
                        required 
                        value={txId}
                        onChange={e => setTxId(e.target.value)}
                        placeholder="11-digit Digital Signature"
                        className="w-full bg-[#020617] border border-slate-800 rounded-2xl p-6 font-black text-white outline-none focus:border-sky-500 transition-all shadow-inner tracking-widest placeholder:text-slate-800"
                    />
                </div>
                <button type="submit" className="w-full py-6 btn-futuristic rounded-[2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 tracking-widest group">
                    <CheckCircle2 size={28} className="group-hover:scale-110 transition-transform"/> SUBMIT TO LEDGER
                </button>
                <div className="flex items-center justify-center gap-3 text-slate-500">
                    <Zap size={14} />
                    <p className="text-center text-[10px] font-black uppercase tracking-[0.2em]">High Priority Verification Active</p>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
};

export default DepositPage;
