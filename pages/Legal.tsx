
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Shield, ArrowLeft, FileText, Lock } from 'lucide-react';
import { APP_NAME } from '../constants';

const LegalPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const isTerms = type === 'terms';

  return (
    <div className="min-h-screen bg-slate-950 py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors mb-10 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <div className="glass p-10 md:p-16 rounded-[48px] border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-indigo-500/10">
            {isTerms ? <FileText size={120} /> : <Lock size={120} />}
          </div>

          <header className="relative z-10 mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              {isTerms ? 'Terms of Service' : 'Privacy Policy'}
            </h1>
            <p className="text-slate-400">Effective Date: January 1, 2026</p>
          </header>

          <div className="prose prose-invert max-w-none space-y-8 text-slate-300 leading-relaxed">
            {isTerms ? (
              <>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">1. Platform Nature</h3>
                  <p>
                    {APP_NAME} is an experimental digital reward platform. We connect users with advertisement content. 
                    Rewards are distributed based on successful ad engagement verified by our systems.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">2. Account Activation</h3>
                  <p>
                    A non-refundable activation fee (Security Deposit) is required to unlock reward eligibility. 
                    This fee covers administrative costs and anti-fraud verification measures.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">3. Earning Limits</h3>
                  <p>
                    Users are limited to a specific number of interactions per 24-hour cycle. 
                    Attempting to bypass these limits using multiple accounts or automated software will result in immediate termination of the account and forfeiture of all balances.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">4. Financial Risk</h3>
                  <p>
                    Earnings are not guaranteed and are subject to market conditions and advertisement provider availability. 
                    {APP_NAME} reserves the right to adjust reward rates or withdrawal minimums at any time to maintain system stability.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">1. Data Collection</h3>
                  <p>
                    We collect minimal personal data including your name, phone number (for payment processing), and interaction history. 
                    We do not sell your personal data to third parties.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">2. Ad Tracking</h3>
                  <p>
                    To ensure reward validity, we track the duration and status of advertisement interactions. 
                    This data is used solely for anti-fraud purposes and to calculate your earnings.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">3. Security</h3>
                  <p>
                    We implement industry-standard encryption for all data transmissions. Your password is encrypted and cannot be viewed by platform administrators.
                  </p>
                </section>
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">4. Cookies</h3>
                  <p>
                    We use essential local storage technology to keep you logged in and track your session progress. 
                    No tracking cookies are used for third-party marketing.
                  </p>
                </section>
              </>
            )}
          </div>

          <div className="mt-16 pt-10 border-t border-slate-800 flex items-center gap-4 text-slate-500">
            <Shield size={24} className="text-indigo-500" />
            <p className="text-xs">
              Verified & Secure Legal Framework 2026. <br />
              Questions? Contact legal@rkadrewards.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
