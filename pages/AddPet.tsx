import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddPet: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        navigate('/pets');
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between shadow-sm z-10">
         <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
            <span className="material-symbols-rounded">arrow_back_ios_new</span>
        </button>
        <h1 className="font-bold text-lg text-slate-900 dark:text-white">Add New Pet</h1>
        <button onClick={handleSave} disabled={loading} className="font-bold text-primary text-sm disabled:opacity-50">
            {loading ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        
        {/* Photo Upload */}
        <div className="flex flex-col items-center mb-8">
            <div className="w-28 h-28 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-400 mb-2 relative overflow-hidden group cursor-pointer">
                 <span className="material-symbols-rounded text-3xl">add_a_photo</span>
                 <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
            <p className="text-xs text-slate-500">Tap to upload photo</p>
        </div>

        {/* Form */}
        <div className="space-y-5">
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Pet Name</label>
                <input type="text" className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" placeholder="e.g. Charlie" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Type</label>
                    <select className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary">
                        <option>Dog</option>
                        <option>Cat</option>
                        <option>Bird</option>
                        <option>Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Breed</label>
                    <input type="text" className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" placeholder="e.g. Poodle" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Age (Years)</label>
                    <input type="number" className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" placeholder="0" />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Weight (kg)</label>
                    <input type="number" className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" placeholder="0.0" />
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Known Conditions</label>
                <input type="text" className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400" placeholder="e.g. Diabetes (Optional)" />
            </div>
        </div>

      </div>
    </div>
  );
};

export default AddPet;
