import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_PETS } from '../constants';
import { useApp } from '../App';

const PetList: React.FC = () => {
  const navigate = useNavigate();
  const { activePet, setActivePet } = useApp();

  const handlePetClick = (petId: string) => {
    // Navigate to detail view
    navigate(`/pets/${petId}`);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Pets</h1>
        <div className="w-8"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
        <div className="space-y-4">
            {MOCK_PETS.map((pet) => (
                <div 
                    key={pet.id} 
                    onClick={() => handlePetClick(pet.id)}
                    className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow active:scale-[0.99]"
                >
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-slate-100 dark:border-slate-700">
                        <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">{pet.name}</h3>
                            {activePet.id === pet.id && (
                                <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                                    ACTIVE
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{pet.breed} • {pet.age} yrs</p>
                    </div>
                    <span className="material-symbols-rounded text-slate-300">chevron_right</span>
                </div>
            ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <div className="absolute bottom-24 right-6">
          <button 
            onClick={() => navigate('/add-pet')}
            className="w-14 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-lg shadow-slate-900/30 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
          >
              <span className="material-symbols-rounded text-2xl">add</span>
          </button>
      </div>
    </div>
  );
};

export default PetList;
