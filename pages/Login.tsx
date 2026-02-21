import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        login("Sarah", email); // Mock user name
        setLoading(false);
        navigate('/settings');
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-background-dark p-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-10 text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                 <span className="material-symbols-rounded text-4xl">pets</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h1>
            <p className="text-slate-500 dark:text-slate-400">Sign in to sync your pet's health data.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" 
                    placeholder="name@example.com" 
                />
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase">Password</label>
                    <button type="button" className="text-xs text-primary font-bold">Forgot?</button>
                </div>
                <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" 
                    placeholder="••••••••" 
                />
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-slate-900 dark:bg-white hover:bg-slate-800 text-white dark:text-slate-900 font-bold text-lg py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
            >
                {loading ? 'Signing In...' : 'Sign In'}
            </button>
        </form>

        <div className="mt-8 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
                Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Sign Up</Link>
            </p>
        </div>
      </div>

      <div className="text-center">
        <button onClick={() => navigate('/')} className="text-slate-400 text-sm font-medium hover:text-slate-600 transition-colors">
            Skip and continue as Guest
        </button>
      </div>
    </div>
  );
};

export default Login;
