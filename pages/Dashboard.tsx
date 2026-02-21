import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { MOCK_PETS } from '../constants';

const Dashboard: React.FC = () => {
  const { activePet, setActivePet, startSession, user } = useApp();
  const navigate = useNavigate();
  const [showSafetyModal, setShowSafetyModal] = useState(false);

  const handleStartTriage = () => {
    setShowSafetyModal(true);
  };

  const handleConfirmSafety = (isEmergency: boolean) => {
    if (isEmergency) {
        // In a real app, route to specific emergency map page
        window.location.href = "tel:911"; 
    } else {
        startSession();
        navigate('/triage');
    }
    setShowSafetyModal(false);
  };

  const switchPet = () => {
    // Simple toggle for demo
    const currentIndex = MOCK_PETS.findIndex(p => p.id === activePet.id);
    const nextIndex = (currentIndex + 1) % MOCK_PETS.length;
    setActivePet(MOCK_PETS[nextIndex]);
  };

  return (
    <div className="flex-1 flex flex-col px-6 pt-4 pb-4 overflow-y-auto no-scrollbar relative">
      
      {/* Greeting Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Good Morning,</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {user ? user.name : "Pet Parent"}
          </h1>
        </div>
        <div onClick={() => navigate('/settings')} className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm cursor-pointer">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCallZTZf_m5yx3zwUG_1XCB1Ycy-6yYe-1zrU4rX8P_bqbiFZDDyBKOgLylKPUqGtYM6foezq8Cr6stsn44zTVuZ1a18dKtOKBXqGhXVx6eMNxer6x0rvZB3uOSTEvT-QS5myR2VganfWp1MXmYuNy89chyiRQ2qgEyy60BPqduENaWQjzwI0TvjxpQr_Eu-2Y_V5tmTMTjdxkdhEpUjP2GkRqpwplzRZk6_1yBdfhPV7WXjg1mEVzXowcNw6o9tCUECeI_2okLQ" alt="User" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Pet Card */}
      <div onClick={switchPet} className="relative group cursor-pointer transition-transform active:scale-[0.98]">
        <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-5 shadow-soft border border-slate-100 dark:border-slate-800 flex items-center gap-4 relative overflow-hidden">
            {/* Decorative blob */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 relative shadow-md">
                <img src={activePet.imageUrl} alt={activePet.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate">{activePet.name}</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{activePet.breed} • {activePet.age} Years</p>
                    </div>
                    <span className="material-symbols-rounded text-slate-400">expand_circle_right</span>
                </div>
                <div className="mt-3 flex gap-2 flex-wrap">
                    {activePet.conditions.length > 0 ? (
                         activePet.conditions.map(c => (
                            <span key={c} className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/15 text-green-800 dark:text-green-300 border border-primary/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
                                {c}
                            </span>
                         ))
                    ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                             Healthy
                        </span>
                    )}
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {activePet.weight}kg
                    </span>
                </div>
            </div>
        </div>
        {/* Pagination Dots */}
        <div className="flex justify-center gap-1.5 mt-3">
            {MOCK_PETS.map((p, idx) => (
                 <div key={p.id} className={`w-2 h-2 rounded-full transition-colors ${p.id === activePet.id ? 'bg-slate-800 dark:bg-slate-200' : 'bg-slate-300 dark:bg-slate-700'}`}></div>
            ))}
        </div>
      </div>

      {/* Main CTA: Health Check */}
      <div className="mt-6 relative">
        <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-6 shadow-md border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-50"></div>
            <div className="relative z-10">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Worried about {activePet.name}?</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-[240px] mx-auto">
                    Describe symptoms for an instant AI triage and risk assessment.
                </p>
                <button 
                    onClick={handleStartTriage}
                    className="w-full bg-primary hover:bg-primary-dark text-background-dark font-bold text-lg py-4 px-6 rounded-2xl shadow-glow transform transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <span className="material-symbols-rounded">medical_services</span>
                    Start Health Check
                </button>
            </div>
        </div>
      </div>

      {/* Quick Logs */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Quick Log</h4>
            <button onClick={() => navigate('/history')} className="text-xs text-primary font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
            {[
                { label: 'Vomit', icon: '🤮', color: 'orange' },
                { label: 'Stool', icon: '💩', color: 'amber' },
                { label: 'Meds', icon: '💊', color: 'blue' },
                { label: 'Food', icon: '🍖', color: 'green' },
            ].map(item => (
                <button 
                    key={item.label} 
                    onClick={() => navigate(`/log/${item.label.toLowerCase()}`)}
                    className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                    <div className={`w-full aspect-square bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center justify-center group-active:bg-${item.color}-50 transition-colors`}>
                        <span className="text-2xl">{item.icon}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{item.label}</span>
                </button>
            ))}
        </div>
      </div>

       {/* Safety Modal Overlay */}
       {showSafetyModal && (
        <div className="absolute inset-0 z-50 flex items-end justify-center">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowSafetyModal(false)}></div>
            <div className="bg-surface-light dark:bg-surface-dark w-full rounded-t-3xl p-6 pb-10 shadow-2xl animate-in slide-in-from-bottom duration-300 relative z-10">
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-6"></div>
                
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-rounded text-2xl">priority_high</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Safety Check</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Before we start, confirm {activePet.name}'s status.</p>
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-8 border border-slate-100 dark:border-slate-700">
                    <p className="text-base font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                        Is your pet having trouble breathing, bleeding heavily, or unconscious?
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <button 
                        onClick={() => handleConfirmSafety(true)}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-xl shadow-md flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-rounded">phone_in_talk</span>
                        YES (Emergency)
                    </button>
                    <button 
                        onClick={() => handleConfirmSafety(false)}
                        className="w-full bg-primary hover:bg-primary-dark text-background-dark font-bold py-4 px-6 rounded-xl shadow-md flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-rounded">chat_bubble</span>
                        NO (Start AI Chat)
                    </button>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
