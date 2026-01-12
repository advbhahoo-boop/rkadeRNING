
import React, { useState, useEffect } from 'react';
import { User, Transaction } from '../types';
import { History, Search, ArrowDownCircle, ArrowUpCircle, UserPlus, Clock, CheckCircle2, XCircle } from 'lucide-react';

const TransactionsPage: React.FC<{ user: User | null }> = ({ user }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!user) return;
    const allTxs: Transaction[] = JSON.parse(localStorage.getItem('ads_transactions') || '[]');
    setTransactions(allTxs.filter(tx => tx.userId === user.id).reverse());
  }, [user]);

  if (!user) return null;

  const filteredTxs = transactions.filter(tx => 
    tx.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tx.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 md:p-12 max-w-6xl mx-auto space-y-10 transition-colors duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none mb-2">FINANCIAL <span className="text-sky-500">LEDGER</span></h1>
          <p className="text-slate-500 dark:text-slate-500 font-bold text-sm tracking-wide">Historical logs of all account interactions</p>
        </div>
        <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18}/>
            <input 
                type="text" 
                placeholder="Search by status or type..." 
                className="w-full bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 pl-12 font-bold text-slate-900 dark:text-white outline-none focus:border-sky-500 transition-all shadow-sm"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
        </div>
      </header>

      <div className="glass-card overflow-hidden border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors">
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">Timestamp</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">Type</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.3em]">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {filteredTxs.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="px-8 py-6">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{new Date(tx.timestamp).toLocaleDateString()}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${tx.type === 'deposit' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-500' : tx.type === 'referral_bonus' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                            {tx.type === 'deposit' ? <ArrowDownCircle size={16}/> : tx.type === 'referral_bonus' ? <UserPlus size={16}/> : <ArrowUpCircle size={16}/>}
                        </div>
                        <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-white">{tx.type.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-sm font-black ${tx.type === 'withdrawal' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {tx.type === 'withdrawal' ? '-' : '+'}{tx.amount} PKR
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        tx.status === 'approved' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20' : 
                        tx.status === 'pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20' : 
                        'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/20'
                    }`}>
                        {tx.status === 'approved' ? <CheckCircle2 size={12}/> : tx.status === 'pending' ? <Clock size={12}/> : <XCircle size={12}/>}
                        {tx.status}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-medium">ID: {tx.txId || tx.id.slice(0,8)}</p>
                  </td>
                </tr>
              ))}
              {filteredTxs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <History size={48} className="text-slate-200 dark:text-slate-700 transition-colors" />
                        <p className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest text-xs">No ledger entries found for current node</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;
