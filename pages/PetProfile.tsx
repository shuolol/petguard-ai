import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../App';
import { MOCK_PETS } from '../constants';
import { Pet } from '../types';

const PetProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { activePet, setActivePet } = useApp();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (id) {
        const found = MOCK_PETS.find(p => p.id === id);
        if (found) {
            setPet(found);
        } else {
            // Pet not found
            navigate('/pets');
        }
    } else {
        // Fallback or legacy route support
        setPet(activePet);
    }
  }, [id, activePet, navigate]);

  if (!pet) return null;

  const isCurrentActive = activePet.id === pet.id;

  const handleMakeActive = () => {
      setActivePet(pet);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
        {/* Custom Header for Detail View */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between shadow-sm z-10">
         <button onClick={() => navigate('/pets')} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
            <span className="material-symbols-rounded">arrow_back_ios_new</span>
        </button>
        <h1 className="font-bold text-lg text-slate-900 dark:text-white">Pet Details</h1>
        <button className="p-2 -mr-2 text-primary font-medium">Edit</button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 pb-24">
        {/* Pet Header Card */}
        <div className="relative bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-start gap-5">
                <div className="relative flex-shrink-0">
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-primary to-emerald-400">
                        <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover rounded-full border-4 border-white dark:border-slate-900" />
                    </div>
                </div>
                <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{pet.name}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{pet.breed}</p>
                        </div>
                    </div>
                    
                    {isCurrentActive ? (
                        <div className="mt-2 inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded font-semibold border border-primary/20">
                            <span className="material-symbols-rounded text-sm">check_circle</span>
                            Active Dashboard Pet
                        </div>
                    ) : (
                        <button onClick={handleMakeActive} className="mt-2 text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 py-1.5 rounded-lg font-bold shadow-sm active:scale-95 transition-transform">
                            Set as Active
                        </button>
                    )}

                    <div className="mt-4 flex gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Age</p>
                            <p className="font-semibold text-slate-700 dark:text-slate-200">{pet.age} Yrs</p>
                        </div>
                        <div className="w-px bg-slate-200 dark:bg-slate-700 h-8 self-center"></div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Weight</p>
                            <p className="font-semibold text-slate-700 dark:text-slate-200">{pet.weight} kg</p>
                        </div>
                        <div className="w-px bg-slate-200 dark:bg-slate-700 h-8 self-center"></div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Sex</p>
                            <p className="font-semibold text-slate-700 dark:text-slate-200">Male</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                    <span className="material-symbols-rounded text-sm">content_cut</span>
                </div>
                <div>
                    <p className="text-xs text-slate-400 font-medium">Status</p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Neutered</p>
                </div>
            </div>
            <div className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-500">
                    <span className="material-symbols-rounded text-sm">qr_code</span>
                </div>
                <div>
                    <p className="text-xs text-slate-400 font-medium">Microchip</p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">#982...123</p>
                </div>
            </div>
        </div>

        {/* Timeline */}
        <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between px-1">
                <h3 className="font-bold text-slate-800 dark:text-white">Recent Activity</h3>
                <button onClick={() => navigate('/history')} className="text-slate-400 text-sm flex items-center gap-1 hover:text-slate-600 transition-colors">
                    View All <span className="material-symbols-rounded text-base">chevron_right</span>
                </button>
            </div>
            {/* ... (Existing Timeline Code - Shortened for brevity as it is just display) ... */}
            <div className="relative pl-4 space-y-8 before:absolute before:left-[27px] before:top-2 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white dark:bg-surface-dark border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm relative">
                        <span className="absolute top-4 right-4 text-[10px] font-bold text-slate-400 uppercase tracking-wide">Today</span>
                        <div className="flex items-start gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500">
                                <span className="material-symbols-rounded text-sm">monitor_weight</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Routine Weight Check</h4>
                            </div>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 bg-background-light dark:bg-background-dark p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                            Weight recorded: <span className="font-bold">{pet.weight} kg</span> (Steady)
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
};

export default PetProfile;
