
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, SystemSettings, Transaction } from '../types';
import { Wallet, Info, ArrowUpCircle, CheckCircle2, Globe } from 'lucide-react';

interface WithdrawProps {
  user: User | null;
  updateGlobalUser: (u: User) => void;
  settings: SystemSettings;
  onOpenDisclaimer: () => void;
}

const WithdrawPage: React.FC<WithdrawProps> = ({ user, updateGlobalUser, settings, onOpenDisclaimer }) => {
  const [amount, setAmount] = useState<number>(settings.minWithdrawal);
  const [method, setMethod] = useState('EasyPaisa');
  const [account, setAccount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount < settings.minWithdrawal) return alert(`Minimum quota: ${settings.minWithdrawal} PKR`);
    if (amount > user.balance) return alert("Node balance insufficient for transmission.");

    const newReq: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id, userName: user.name, type: 'withdrawal',
        amount, method, accountNumber: account, timestamp: Date.now(), status: 'pending'
    };
    const txs = JSON.parse(localStorage.getItem('ads_transactions') || '[]');
    localStorage.setItem('ads_transactions', JSON.stringify([...txs, newReq]));

    updateGlobalUser({ ...user, balance: user.balance - amount });
    setSubmitted(true);
  };

  if (submitted) {
    return (
        <div className="p-12 flex flex-col items-center text-center justify-center min-h-[70vh]">
            <div className="w-24 h-24 bg-emerald-500/10 text-emerald-400 rounded-[2.5rem] flex items-center justify-center mb-10 border border-emerald-500/20 shadow-2xl"><CheckCircle2 size={48}/></div>
            <h2 className="text-4xl font-black text-white uppercase mb-6 tracking-tighter">PAYOUT INITIALIZED</h2>
            <p className="text-slate-400 max-w-md font-bold leading-relaxed mb-12 uppercase tracking-wide text-sm">
                Your withdrawal of <span className="text-emerald-400">{amount} PKR</span> is entering the queue. 
                Transfer cycles complete in 24–72 hours.
            </p>
            <Link to="/dashboard" className="btn-futuristic px-14 py-5 rounded-2xl font-black text-lg tracking-widest">RETURN TO COCKPIT</Link>
        </div>
    );
  }

  return (
    <div className="p-8 md:p-12 max-w-5xl mx-auto space-y-12">
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none mb-3">NODE <span className="text-sky-500">PAYOUT</span></h1>
          <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Secure wallet bridge to JazzCash/EasyPaisa.</p>
        </div>
        <button onClick={onOpenDisclaimer} className="p-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-slate-400 hover:text-sky-400 hover:border-sky-500/50 transition-all shadow-sm"><Info size={24}/></button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
         <div className="glass-card p-12 bg-[#020617] text-white flex flex-col justify-center items-center text-center border-slate-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 text-sky-500/5 group-hover:text-sky-500/10 transition-colors">
                <Globe size={180} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mb-6">Available Credit quota</p>
            <h2 className="text-7xl font-black text-emerald-400 mb-6 tracking-tighter">{user.balance} <span className="text-xl text-slate-700">PKR</span></h2>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mb-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-sky-500/20 animate-pulse"></div>
            </div>
            <div className="bg-sky-500/5 px-6 py-3 rounded-2xl border border-sky-500/10">
                <p className="text-xs font-black text-sky-400 uppercase tracking-widest">Min Payout Threshold: {settings.minWithdrawal} PKR</p>
            </div>
         </div>

         <form onSubmit={handleSubmit} className="glass-card p-12 space-y-8 border-slate-800">
            <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setMethod('JazzCash')} className={`p-5 rounded-2xl border font-black text-xs uppercase tracking-[0.2em] transition-all ${method === 'JazzCash' ? 'bg-sky-500 border-sky-400 text-white shadow-lg' : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-sky-500/30'}`}>JazzCash</button>
                <button type="button" onClick={() => setMethod('EasyPaisa')} className={`p-5 rounded-2xl border font-black text-xs uppercase tracking-[0.2em] transition-all ${method === 'EasyPaisa' ? 'bg-sky-500 border-sky-400 text-white shadow-lg' : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-sky-500/30'}`}>EasyPaisa</button>
            </div>
            <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">TRANSMISSION AMOUNT</label>
                <input 
                    type="number" 
                    required 
                    min={settings.minWithdrawal}
                    value={amount}
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full bg-[#020617] border border-slate-800 rounded-2xl p-6 font-black text-3xl text-white outline-none focus:border-sky-500 transition-all shadow-inner tracking-widest"
                />
            </div>
            <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">MOBILE WALLET ADDRESS</label>
                <input 
                    type="text" 
                    required 
                    value={account}
                    onChange={e => setAccount(e.target.value)}
                    placeholder="03xx-xxxxxxx"
                    className="w-full bg-[#020617] border border-slate-800 rounded-2xl p-6 font-black text-white outline-none focus:border-sky-500 transition-all font-mono tracking-widest placeholder:text-slate-800"
                />
            </div>
            <button type="submit" disabled={user.balance < settings.minWithdrawal} className="w-full py-6 btn-futuristic rounded-[2rem] font-black text-xl shadow-2xl flex items-center justify-center gap-4 tracking-widest disabled:opacity-30 disabled:grayscale group">
                <ArrowUpCircle size={28} className="group-hover:scale-110 transition-transform"/> INITIATE PAYOUT
            </button>
         </form>
      </div>
    </div>
  );
};

export default WithdrawPage;
