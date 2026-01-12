
import React, { useState, useEffect } from 'react';
import { User, TransactionStatus } from '../types';
import { ADMIN_PHONE, APP_NAME } from '../constants';
import { Shield, Users, Wallet, Check, X, Search, Activity, Trash2, Database, Zap } from 'lucide-react';

interface AdminPageProps {
  user: User | null;
}

const AdminPage: React.FC<AdminPageProps> = ({ user }) => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'requests'>('requests');
  const [searchTerm, setSearchTerm] = useState('');

  const loadData = () => {
    setTransactions(JSON.parse(localStorage.getItem('ads_transactions') || '[]').reverse());
    setAllUsers(JSON.parse(localStorage.getItem('ads_users') || '[]'));
  };

  useEffect(() => { loadData(); }, []);

  if (!user || user.phone !== ADMIN_PHONE) {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617]">
            <div className="glass-card p-16 text-center max-w-md border-rose-500/20 bg-rose-500/5">
                <Shield className="mx-auto text-rose-500 mb-8 animate-pulse" size={72} />
                <h2 className="text-3xl font-black text-white uppercase mb-6 tracking-tighter">ACCESS DENIED</h2>
                <p className="text-slate-400 text-sm font-bold leading-relaxed mb-12 uppercase tracking-wide">
                    Neural firewall blocked your attempt. This sector is restricted to platform overseers.
                </p>
                <a href="#/dashboard" className="btn-futuristic px-12 py-4 rounded-2xl font-black text-sm uppercase tracking-widest inline-block">RETURN TO SAFETY</a>
            </div>
        </div>
    );
  }

  const handleAction = (txId: string, action: TransactionStatus) => {
    const txs = [...transactions];
    const users = [...allUsers];
    const tx = txs.find(t => t.id === txId);
    if (!tx) return;

    tx.status = action;
    
    if (action === 'approved') {
        const targetUser = users.find(u => u.id === tx.userId);
        if (targetUser) {
            if (tx.type === 'deposit') {
                targetUser.depositStatus = 'active';
                targetUser.depositAmount = tx.amount;
            }
        }
    } else if (action === 'rejected') {
        const targetUser = users.find(u => u.id === tx.userId);
        if (targetUser) {
            if (tx.type === 'withdrawal') {
                targetUser.balance += tx.amount; // Refund if rejected
            } else {
                targetUser.depositStatus = 'unpaid';
            }
        }
    }

    localStorage.setItem('ads_transactions', JSON.stringify([...txs].reverse())); 
    localStorage.setItem('ads_users', JSON.stringify(users));
    loadData();
    alert("Transaction " + action + " sequence complete.");
  };

  const updateUserBalance = (userId: string) => {
    const val = prompt("Override node balance:");
    if (val === null) return;
    const users = [...allUsers];
    const u = users.find(user => user.id === userId);
    if (u) {
        u.balance = Number(val);
        localStorage.setItem('ads_users', JSON.stringify(users));
        loadData();
    }
  };

  const deleteUser = (userId: string) => {
    if (!confirm("Terminate node? Data deletion is irreversible.")) return;
    const users = allUsers.filter(u => u.id !== userId);
    localStorage.setItem('ads_users', JSON.stringify(users));
    loadData();
  };

  const filteredUsers = allUsers.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.phone.includes(searchTerm));

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
             <Shield className="text-sky-500" /> SYSTEM <span className="text-sky-500">OVERSEER</span>
          </h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-2">Authenticated: {ADMIN_PHONE}</p>
        </div>
        <div className="flex bg-[#0f172a] border border-slate-800 rounded-2xl overflow-hidden p-1.5 shadow-xl">
            <button onClick={() => setActiveTab('requests')} className={`px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'requests' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-500 hover:text-sky-400'}`}>Transfers</button>
            <button onClick={() => setActiveTab('users')} className={`px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-500 hover:text-sky-400'}`}>Node Base</button>
        </div>
      </header>

      {activeTab === 'requests' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {transactions.map(tx => (
                <div key={tx.id} className="glass-card p-10 border-slate-800 border-l-[12px] border-l-sky-500 flex flex-col justify-between group hover:border-l-emerald-500 transition-all">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Signature: <span className={tx.type === 'deposit' ? 'text-sky-400' : 'text-rose-400'}>{tx.type}</span></p>
                            <h4 className="font-black text-3xl text-white">{tx.amount} <span className="text-xs text-slate-700">PKR</span></h4>
                            <p className="text-xs text-sky-400 font-bold mt-2 uppercase tracking-tight">{tx.userName}</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${tx.status === 'pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : tx.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'}`}>
                            {tx.status}
                        </span>
                    </div>
                    <div className="bg-[#020617] p-5 rounded-2xl border border-slate-800 mb-8 shadow-inner">
                        {tx.type === 'deposit' ? (
                            <p className="text-xs font-black font-mono text-slate-500">ID: <span className="text-sky-400 select-all tracking-widest">{tx.txId}</span></p>
                        ) : (
                            <p className="text-xs font-black font-mono text-slate-500">{tx.method}: <span className="text-emerald-400 select-all tracking-widest">{tx.accountNumber}</span></p>
                        )}
                    </div>
                    {tx.status === 'pending' && (
                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => handleAction(tx.id, 'approved')} className="bg-emerald-600 text-white py-4 rounded-2xl font-black text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/10"><Check size={16}/> AUTHORIZE</button>
                            <button onClick={() => handleAction(tx.id, 'rejected')} className="bg-rose-600 text-white py-4 rounded-2xl font-black text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-rose-500 transition-all shadow-lg shadow-rose-600/10"><X size={16}/> TERMINATE</button>
                        </div>
                    )}
                </div>
            ))}
            {transactions.length === 0 && (
                <div className="col-span-full py-32 text-center glass-card border-slate-800">
                    <Database size={64} className="mx-auto text-slate-800 mb-6" />
                    <p className="text-slate-500 font-black uppercase tracking-widest text-sm">Ledger Empty. No active transmission signals detected.</p>
                </div>
            )}
        </div>
      ) : (
        <div className="space-y-10">
            <div className="relative max-w-xl">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600" size={24}/>
                <input type="text" placeholder="Search node by name or mobile ID..." className="w-full bg-[#0f172a] border border-slate-800 rounded-[2rem] p-6 pl-16 font-bold text-white outline-none focus:border-sky-500 shadow-xl transition-all placeholder:text-slate-800" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredUsers.map(u => (
                    <div key={u.id} className="glass-card p-10 border-slate-800 group hover:border-sky-500/30 transition-all">
                        <div className="flex items-center gap-5 mb-8">
                            <div className="w-14 h-14 bg-sky-500/10 rounded-2xl border border-sky-500/20 flex items-center justify-center text-sky-400 font-black text-xl shadow-inner">{u.name.charAt(0)}</div>
                            <div>
                                <h4 className="font-black text-white leading-none mb-2 text-lg uppercase tracking-tight">{u.name}</h4>
                                <p className="text-xs text-slate-500 font-bold tracking-widest">{u.phone}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            <div className="p-4 bg-[#020617] rounded-2xl border border-slate-800 shadow-inner">
                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Node Credit</p>
                                <p className="text-base font-black text-emerald-400">{u.balance} <span className="text-[10px]">PKR</span></p>
                            </div>
                            <div className="p-4 bg-[#020617] rounded-2xl border border-slate-800 shadow-inner">
                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Protocol</p>
                                <p className={`text-xs font-black uppercase tracking-widest ${u.depositStatus === 'active' ? 'text-sky-400' : 'text-amber-500'}`}>{u.depositStatus}</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                             <button onClick={() => updateUserBalance(u.id)} className="flex-1 bg-sky-600 text-white py-4 rounded-2xl font-black text-[10px] tracking-widest hover:bg-sky-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-600/10">
                                <Activity size={16}/> OVERRIDE
                             </button>
                             <button onClick={() => deleteUser(u.id)} className="p-4 bg-rose-500/10 text-rose-500 rounded-2xl border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all">
                                <Trash2 size={20}/>
                             </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
