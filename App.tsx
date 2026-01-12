
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlayCircle, 
  Wallet, 
  ArrowUpCircle, 
  Shield, 
  LogOut, 
  MessageCircle, 
  Info, 
  History,
  TrendingUp,
  Globe
} from 'lucide-react';
import { User, SystemSettings } from './types';
import { APP_NAME, INITIAL_SETTINGS, ADMIN_PHONE, WHATSAPP_LINK } from './constants';

// Pages
import HomePage from './pages/Home';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import AdsPage from './pages/Ads';
import DepositPage from './pages/Deposit';
import WithdrawPage from './pages/Withdraw';
import AdminPage from './pages/Admin';
import TransactionsPage from './pages/Transactions';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [settings] = useState<SystemSettings>(INITIAL_SETTINGS);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('ads_current_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      const users: User[] = JSON.parse(localStorage.getItem('ads_users') || '[]');
      const dbUser = users.find(u => u.id === parsed.id);
      if (dbUser) setUser(dbUser);
    }
  }, []);

  const updateGlobalUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('ads_current_user', JSON.stringify(updatedUser));
    const users: User[] = JSON.parse(localStorage.getItem('ads_users') || '[]');
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    localStorage.setItem('ads_users', JSON.stringify(updatedUsers));
  };

  const handleLogout = () => {
    localStorage.removeItem('ads_current_user');
    setUser(null);
    navigate('/');
  };

  const isAuthPage = ['/', '/auth'].includes(location.pathname);
  const isAdmin = user?.phone === ADMIN_PHONE;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#020617] text-slate-100 font-sans">
      {!isAuthPage && user && (
        <aside className="w-full md:w-72 bg-[#0f172a]/50 backdrop-blur-xl border-r border-slate-800 flex flex-col z-50">
          <div className="p-8">
            <Link to="/dashboard" className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">RK</div>
              <span className="font-extrabold text-xl tracking-tight text-white uppercase">{APP_NAME}</span>
            </Link>
            <nav className="space-y-2">
              <SidebarLink to="/dashboard" icon={<LayoutDashboard size={20} />} label="Cockpit" />
              <SidebarLink to="/ads" icon={<PlayCircle size={20} />} label="Live Stream" />
              <SidebarLink to="/deposit" icon={<Wallet size={20} />} label="Refill Balance" />
              <SidebarLink to="/withdraw" icon={<ArrowUpCircle size={20} />} label="Payouts" />
              <SidebarLink to="/transactions" icon={<History size={20} />} label="Ledger" />
              {isAdmin && (
                <div className="pt-6 mt-6 border-t border-slate-800">
                   <SidebarLink to="/admin" icon={<Shield size={20} />} label="Neural Admin" />
                </div>
              )}
            </nav>
          </div>
          <div className="mt-auto p-6 space-y-3 border-t border-slate-800 bg-[#020617]/40">
             <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-2xl transition-all shadow-lg shadow-sky-600/10">
               <MessageCircle size={18} /> Support Node
             </a>
             <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-2xl transition-all">
               <LogOut size={18} /> Disconnect
             </button>
          </div>
        </aside>
      )}

      <main className={`flex-1 overflow-y-auto ${!isAuthPage ? 'bg-[#020617]' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage user={user} />} />
          <Route path="/auth" element={<AuthPage setUser={updateGlobalUser} />} />
          <Route path="/dashboard" element={<Dashboard user={user} settings={settings} onOpenDisclaimer={() => setIsDisclaimerOpen(true)} />} />
          <Route path="/ads" element={<AdsPage user={user} updateGlobalUser={updateGlobalUser} settings={settings} />} />
          <Route path="/deposit" element={<DepositPage user={user} updateGlobalUser={updateGlobalUser} />} />
          <Route path="/withdraw" element={<WithdrawPage user={user} updateGlobalUser={updateGlobalUser} settings={settings} onOpenDisclaimer={() => setIsDisclaimerOpen(true)} />} />
          <Route path="/transactions" element={<TransactionsPage user={user} />} />
          <Route path="/admin" element={<AdminPage user={user} />} />
        </Routes>
      </main>

      {isDisclaimerOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 modal-overlay">
          <div className="glass-card p-10 max-w-md w-full shadow-2xl animate-in zoom-in duration-300 border-slate-700">
            <div className="flex justify-between items-start mb-8">
              <div className="p-4 bg-sky-500/10 text-sky-400 rounded-2xl border border-sky-500/20"><Info size={28} /></div>
              <button onClick={() => setIsDisclaimerOpen(false)} className="text-slate-500 hover:text-slate-300 transition-colors"><Globe size={20} /></button>
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-4 tracking-tight">Security Protocol</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-10">
              RK Ad Rewards operates on a high-frequency digital exchange model. All manual verifications are processed within 24 hours. Ensure your Transaction ID matches your mobile wallet history to avoid lockouts.
            </p>
            <button onClick={() => setIsDisclaimerOpen(false)} className="w-full py-5 btn-futuristic rounded-2xl font-bold tracking-wide">CONFIRM ACCESS</button>
          </div>
        </div>
      )}

      {!isAuthPage && user && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#0f172a]/80 backdrop-blur-xl border-t border-slate-800 flex justify-around items-center px-4 z-50">
          <MobileLink to="/dashboard" icon={<LayoutDashboard size={22} />} />
          <MobileLink to="/ads" icon={<PlayCircle size={22} />} />
          <MobileLink to="/deposit" icon={<Wallet size={22} />} />
          <MobileLink to="/transactions" icon={<History size={22} />} />
          {isAdmin && <MobileLink to="/admin" icon={<Shield size={22} />} />}
        </nav>
      )}
    </div>
  );
};

const SidebarLink = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all ${active ? 'bg-sky-500 text-white shadow-xl shadow-sky-500/20' : 'text-slate-400 hover:bg-slate-800 hover:text-sky-400'}`}>
      {icon} {label}
    </Link>
  );
};

const MobileLink = ({ to, icon }: { to: string, icon: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={`p-4 rounded-2xl transition-all ${active ? 'text-sky-400 bg-sky-400/10' : 'text-slate-500'}`}>
      {icon}
    </Link>
  );
};

export default App;
