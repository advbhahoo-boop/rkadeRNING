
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
  Globe,
  Sun,
  Moon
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
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('ads_theme') as 'dark' | 'light') || 'dark';
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem('ads_theme', theme);
  }, [theme]);

  useEffect(() => {
    const saved = localStorage.getItem('ads_current_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      const users: User[] = JSON.parse(localStorage.getItem('ads_users') || '[]');
      const dbUser = users.find(u => u.id === parsed.id);
      if (dbUser) setUser(dbUser);
    }
  }, []);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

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
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-500 bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 font-sans`}>
      {!isAuthPage && user && (
        <aside className="w-full md:w-72 bg-white/80 dark:bg-[#0f172a]/50 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 flex flex-col z-50">
          <div className="p-8">
            <div className="flex justify-between items-center mb-12">
              <Link to="/dashboard" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">RK</div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white uppercase">{APP_NAME}</span>
              </Link>
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-sky-400 hover:scale-110 transition-all border border-slate-200 dark:border-slate-700"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            <nav className="space-y-2">
              <SidebarLink to="/dashboard" icon={<LayoutDashboard size={20} />} label="Cockpit" />
              <SidebarLink to="/ads" icon={<PlayCircle size={20} />} label="Live Stream" />
              <SidebarLink to="/deposit" icon={<Wallet size={20} />} label="Refill Balance" />
              <SidebarLink to="/withdraw" icon={<ArrowUpCircle size={20} />} label="Payouts" />
              <SidebarLink to="/transactions" icon={<History size={20} />} label="Ledger" />
              {isAdmin && (
                <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
                   <SidebarLink to="/admin" icon={<Shield size={20} />} label="Neural Admin" />
                </div>
              )}
            </nav>
          </div>
          <div className="mt-auto p-6 space-y-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-[#020617]/40">
             <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-2xl transition-all shadow-lg shadow-sky-600/10">
               <MessageCircle size={18} /> Support Node
             </a>
             <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-400/10 rounded-2xl transition-all">
               <LogOut size={18} /> Disconnect
             </button>
          </div>
        </aside>
      )}

      {/* Floating Theme Toggle for Home/Auth pages */}
      {isAuthPage && (
        <button 
          onClick={toggleTheme}
          className="fixed top-8 right-8 z-[100] p-4 rounded-2xl glass-card text-slate-500 dark:text-sky-400 border border-slate-200 dark:border-slate-700 shadow-xl"
        >
          {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      )}

      <main className={`flex-1 overflow-y-auto ${!isAuthPage ? 'bg-slate-50 dark:bg-[#020617]' : ''}`}>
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
          <div className="glass-card p-10 max-w-md w-full shadow-2xl animate-in zoom-in duration-300 border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-start mb-8">
              <div className="p-4 bg-sky-500/10 text-sky-500 rounded-2xl border border-sky-500/20"><Info size={28} /></div>
              <button onClick={() => setIsDisclaimerOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"><Globe size={20} /></button>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">Security Protocol</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-10">
              RK Ad Rewards operates on a high-frequency digital exchange model. All manual verifications are processed within 24 hours. Ensure your Transaction ID matches your mobile wallet history to avoid lockouts.
            </p>
            <button onClick={() => setIsDisclaimerOpen(false)} className="w-full py-5 btn-futuristic rounded-2xl font-bold tracking-wide">CONFIRM ACCESS</button>
          </div>
        </div>
      )}

      {!isAuthPage && user && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-[#0f172a]/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex justify-around items-center px-4 z-50">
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
    <Link to={to} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all ${active ? 'bg-sky-500 text-white shadow-xl shadow-sky-500/20' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-sky-600 dark:hover:text-sky-400'}`}>
      {icon} {label}
    </Link>
  );
};

const MobileLink = ({ to, icon }: { to: string, icon: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={`p-4 rounded-2xl transition-all ${active ? 'text-sky-500 bg-sky-500/10' : 'text-slate-400'}`}>
      {icon}
    </Link>
  );
};

export default App;
