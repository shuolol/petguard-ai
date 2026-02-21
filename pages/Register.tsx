import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        login(name, email);
        setLoading(false);
        navigate('/settings');
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-background-dark p-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h1>
            <p className="text-slate-500 dark:text-slate-400">Join PetGuard AI for better care.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">01
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Full Name</label>
                <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" 
                    placeholder="Your Name" 
                />
            </div>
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
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Password</label>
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
                className="w-full bg-primary hover:bg-primary-dark text-white dark:text-slate-900 font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] mt-4"
            >
                {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
        </form>

        <div className="mt-8 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
                Already have an account? <Link to="/login" className="text-slate-900 dark:text-white font-bold hover:underline">Sign In</Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
