import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const Settings: React.FC = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-6 py-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage account and preferences</p>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Sync Data Banner (Only for Guest) */}
        {!user && (
            <div 
                onClick={() => navigate('/login')}
                className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-2xl p-5 relative overflow-hidden cursor-pointer group hover:bg-orange-100 transition-colors"
            >
                <div className="flex items-start gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-rounded">cloud_off</span>
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">Sync your data</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            Sign in to back up your pet's medical history and prevent data loss.
                        </p>
                        <span className="text-xs font-bold text-orange-600 mt-2 inline-flex items-center gap-1 group-hover:underline">
                            Sign In / Register <span className="material-symbols-rounded text-sm">arrow_forward</span>
                        </span>
                    </div>
                </div>
            </div>
        )}

        {/* User Profile (Only if logged in) */}
        {user && (
            <div className="bg-white dark:bg-surface-dark rounded-xl p-4 border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                 <div className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCallZTZf_m5yx3zwUG_1XCB1Ycy-6yYe-1zrU4rX8P_bqbiFZDDyBKOgLylKPUqGtYM6foezq8Cr6stsn44zTVuZ1a18dKtOKBXqGhXVx6eMNxer6x0rvZB3uOSTEvT-QS5myR2VganfWp1MXmYuNy89chyiRQ2qgEyy60BPqduENaWQjzwI0TvjxpQr_Eu-2Y_V5tmTMTjdxkdhEpUjP2GkRqpwplzRZk6_1yBdfhPV7WXjg1mEVzXowcNw6o9tCUECeI_2okLQ" alt="User" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                     <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
                     <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                 </div>
                 <button className="text-xs font-medium text-slate-400 px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg hover:text-slate-600">
                     Edit
                 </button>
            </div>
        )}
        
        {/* Subscription Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
             <div className="relative z-10">
                 <div className="flex justify-between items-start mb-4">
                     <div>
                         <span className="text-xs font-bold bg-primary text-slate-900 px-2 py-1 rounded mb-2 inline-block">FREE PLAN</span>
                         <h3 className="text-xl font-bold">Upgrade to Pro</h3>
                     </div>
                     <span className="material-symbols-rounded text-4xl opacity-20">verified</span>
                 </div>
                 <ul className="space-y-2 mb-6">
                     <li className="flex items-center gap-2 text-sm text-slate-300">
                         <span className="material-symbols-rounded text-primary text-base">check</span>
                         Unlimited AI Consultations
                     </li>
                     <li className="flex items-center gap-2 text-sm text-slate-300">
                         <span className="material-symbols-rounded text-primary text-base">check</span>
                         Image & Video Analysis
                     </li>
                     <li className="flex items-center gap-2 text-sm text-slate-300">
                         <span className="material-symbols-rounded text-primary text-base">check</span>
                         PDF Report Generation
                     </li>
                 </ul>
                 <button className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors">
                     Get Pro for $9.99/mo
                 </button>
             </div>
        </div>

        {/* My Vet Section */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">My Family Vet</h3>
            </div>
            <div className="p-4 space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Clinic Name</label>
                    <input type="text" defaultValue="Downtown Pet Hospital" className="w-full text-sm border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-900 dark:text-white" />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone Number</label>
                    <input type="tel" defaultValue="(555) 123-4567" className="w-full text-sm border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-900 dark:text-white" />
                </div>
            </div>
        </div>

        {/* General Settings */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
             <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Preferences</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-slate-400">notifications</span>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Push Notifications</span>
                    </div>
                    <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                        <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-primary"/>
                        <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-200 cursor-pointer checked:bg-primary"></label>
                    </div>
                </div>
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-slate-400">dark_mode</span>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Dark Mode</span>
                    </div>
                    <span className="text-xs text-slate-400">System</span>
                </div>
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-rounded text-slate-400">straighten</span>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Units</span>
                    </div>
                    <span className="text-xs text-slate-400">Metric (kg)</span>
                </div>
            </div>
        </div>
        
        {/* Data Danger Zone */}
        {user ? (
             <button onClick={handleLogout} className="w-full py-3 text-red-500 text-sm font-medium hover:bg-red-50 rounded-xl transition-colors">
                Log Out
            </button>
        ) : (
            <div className="text-center">
                 <p className="text-xs text-slate-400 mb-2">You are using Guest Mode</p>
                 <button onClick={() => navigate('/login')} className="w-full py-3 text-slate-700 dark:text-slate-300 text-sm font-medium bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 transition-colors">
                    Sign In
                </button>
            </div>
        )}
       
        <p className="text-center text-[10px] text-slate-400">Version 1.0.2 • PetGuard AI</p>

      </div>
    </div>
  );
};

export default Settings;
