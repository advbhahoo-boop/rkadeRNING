
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Transaction } from '../types';
import { User as UserIcon, Lock, Smartphone, ShieldQuestion, HelpCircle, ArrowRight, UserPlus } from 'lucide-react';
import { APP_NAME, REFERRAL_BONUS_REFERRER, REFERRAL_BONUS_NEW_USER } from '../constants';

interface AuthProps {
  setUser: (user: User) => void;
}

const AuthPage: React.FC<AuthProps> = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgot, setIsForgot] = useState(false);
  const [formData, setFormData] = useState({
    name: '', phone: '', password: '', q1: '', q2: '', ref: ''
  });
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const users: User[] = JSON.parse(localStorage.getItem('ads_users') || '[]');

    if (isForgot) {
      const user = users.find(u => u.phone === formData.phone && u.securityQ1 === formData.q1 && u.securityQ2 === formData.q2);
      if (user) {
        const newPass = prompt("Enter new password:");
        if (newPass) {
          user.password = newPass;
          localStorage.setItem('ads_users', JSON.stringify(users));
          alert("Credential update successful. Authenticate to proceed.");
          setIsForgot(false);
          setIsLogin(true);
        }
      } else {
        alert("Security verification failed. Invalid identity markers.");
      }
      return;
    }

    if (isLogin) {
      const existing = users.find(u => u.phone === formData.phone && u.password === formData.password);
      if (existing) {
        setUser(existing);
        navigate('/dashboard');
      } else {
        alert("Authentication failed. Invalid mobile node or access key.");
      }
    } else {
      if (users.find(u => u.phone === formData.phone)) return alert("Mobile node already registered in network.");
      
      const newUserId = Math.random().toString(36).substr(2, 9);
      const myRefCode = formData.name.substring(0, 4).toUpperCase() + Math.floor(1000 + Math.random() * 9000);
      
      let startingBalance = 0;
      let referredBy = '';

      // Referral Logic
      if (formData.ref) {
        const referrer = users.find(u => u.referralCode.toLowerCase() === formData.ref.toLowerCase());
        if (referrer) {
          startingBalance = REFERRAL_BONUS_NEW_USER;
          referrer.balance += REFERRAL_BONUS_REFERRER;
          referrer.referralsCount += 1;
          referredBy = referrer.id;

          // Add bonus transactions to ledger
          const transactions: Transaction[] = JSON.parse(localStorage.getItem('ads_transactions') || '[]');
          
          const refTx: Transaction = {
            id: Math.random().toString(36).substr(2, 9),
            userId: referrer.id,
            userName: referrer.name,
            amount: REFERRAL_BONUS_REFERRER,
            type: 'referral_bonus',
            timestamp: Date.now(),
            status: 'approved'
          };
          
          const newUserTx: Transaction = {
            id: Math.random().toString(36).substr(2, 9),
            userId: newUserId,
            userName: formData.name,
            amount: REFERRAL_BONUS_NEW_USER,
            type: 'referral_bonus',
            timestamp: Date.now(),
            status: 'approved'
          };

          localStorage.setItem('ads_transactions', JSON.stringify([...transactions, refTx, newUserTx]));
        }
      }

      const newUser: User = {
        id: newUserId,
        name: formData.name,
        phone: formData.phone,
        password: formData.password,
        securityQ1: formData.q1,
        securityQ2: formData.q2,
        role: 'user',
        balance: startingBalance,
        depositStatus: 'unpaid',
        depositAmount: 0,
        adsWatchedToday: 0,
        lastAdDate: new Date().toISOString().split('T')[0],
        joinedAt: Date.now(),
        referralCode: myRefCode,
        referredBy: referredBy || undefined,
        referralsCount: 0
      };

      localStorage.setItem('ads_users', JSON.stringify([...users, newUser]));
      setUser(newUser);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent opacity-50"></div>
      
      <div className="glass-card p-12 w-full max-w-lg border-slate-800 relative z-10">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-3 leading-none">{APP_NAME}</h1>
            <p className="text-sky-400 text-xs font-bold uppercase tracking-[0.2em]">
                {isForgot ? "Access Recovery" : isLogin ? "Secure Authentication" : "Initialize New Node"}
            </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {!isLogin && !isForgot && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <AuthInput icon={<UserIcon size={18}/>} label="Legal Name" type="text" value={formData.name} onChange={v => setFormData({...formData, name: v})} />
               <AuthInput icon={<UserPlus size={18}/>} label="Referral Code (Opt)" type="text" value={formData.ref} onChange={v => setFormData({...formData, ref: v})} placeholder="XXXX-0000" />
            </div>
          )}
          
          <AuthInput icon={<Smartphone size={18}/>} label="Mobile Link Number" type="tel" value={formData.phone} onChange={v => setFormData({...formData, phone: v})} />
          
          {!isForgot && (
            <AuthInput icon={<Lock size={18}/>} label="Access Key" type="password" value={formData.password} onChange={v => setFormData({...formData, password: v})} />
          )}

          {(!isLogin || isForgot) && (
            <div className="space-y-4 pt-6 border-t border-slate-800">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Identity Confirmation Sockets</p>
                <AuthInput icon={<ShieldQuestion size={18}/>} label="Security Check: Favorite Person?" type="text" value={formData.q1} onChange={v => setFormData({...formData, q1: v})} />
                <AuthInput icon={<HelpCircle size={18}/>} label="Security Check: Childhood Alias?" type="text" value={formData.q2} onChange={v => setFormData({...formData, q2: v})} />
            </div>
          )}

          <button type="submit" className="w-full py-5 btn-futuristic rounded-2xl font-black text-lg flex items-center justify-center gap-3 mt-4">
             {isForgot ? "OVERRIDE SECURITY" : isLogin ? "INITIATE SESSION" : "REGISTER NODE"}
             <ArrowRight size={22} />
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center flex flex-col gap-4">
            {!isForgot && (
                <button onClick={() => setIsLogin(!isLogin)} className="text-sm font-bold text-sky-400 hover:text-sky-300 transition-colors">
                    {isLogin ? "No active node? Initialize Access" : "Existing node? Resync Access"}
                </button>
            )}
            <button onClick={() => { setIsForgot(!isForgot); setIsLogin(true); }} className="text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors">
                {isForgot ? "Return to Login Hub" : "Recover Access Key"}
            </button>
        </div>
      </div>
    </div>
  );
};

const AuthInput = ({ icon, label, type, value, onChange, placeholder }: any) => (
    <div className="flex-1">
        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">{label}</label>
        <div className="relative">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500">{icon}</div>
            <input 
                type={type} 
                required={!label.includes('(Opt)')} 
                value={value}
                placeholder={placeholder}
                onChange={e => onChange(e.target.value)}
                className="w-full bg-[#020617] border border-slate-800 rounded-2xl p-4.5 pl-14 focus:border-sky-500 outline-none font-bold text-white transition-all shadow-inner"
            />
        </div>
    </div>
);

export default AuthPage;
