import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const LogEntry: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const { activePet } = useApp();
  const [notes, setNotes] = useState('');
  
  // Capitalize first letter
  const title = type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Log';

  const getLogConfig = (t: string) => {
    switch(t?.toLowerCase()) {
        case 'vomit': return { icon: '🤮', color: 'bg-orange-100 text-orange-600', label: 'Vomiting' };
        case 'stool': return { icon: '💩', color: 'bg-amber-100 text-amber-600', label: 'Stool Issue' };
        case 'meds': return { icon: '💊', color: 'bg-blue-100 text-blue-600', label: 'Medication' };
        case 'food': return { icon: '🍖', color: 'bg-green-100 text-green-600', label: 'Food Intake' };
        default: return { icon: '📝', color: 'bg-slate-100 text-slate-600', label: 'Health Log' };
    }
  };

  const config = getLogConfig(title);

  const handleSave = () => {
    // In a real app, save to backend here
    navigate('/history');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between shadow-sm z-10">
         <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
            <span className="material-symbols-rounded">arrow_back_ios_new</span>
        </button>
        <h1 className="font-bold text-lg text-slate-900 dark:text-white">Log {config.label}</h1>
        <button onClick={handleSave} className="font-bold text-primary text-sm">Save</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Icon Header */}
        <div className="flex flex-col items-center justify-center py-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-inner mb-3 ${config.color}`}>
                {config.icon}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Recording for <span className="font-bold text-slate-900 dark:text-white">{activePet.name}</span></p>
        </div>

        {/* Form Fields */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 shadow-sm">
            
            {/* Date Time */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Date & Time</label>
                <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2 border border-slate-100 dark:border-slate-700">
                    <span className="material-symbols-rounded text-slate-400 mr-2">calendar_month</span>
                    <input 
                        type="datetime-local" 
                        className="bg-transparent border-none w-full text-slate-900 dark:text-white text-sm focus:ring-0 p-0"
                        defaultValue={new Date().toISOString().slice(0, 16)}
                    />
                </div>
            </div>

            {/* Severity / Type (Conditional based on log type) */}
            {title.toLowerCase() === 'vomit' && (
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Severity</label>
                    <div className="flex gap-2">
                        {['Mild', 'Moderate', 'Severe'].map(sev => (
                            <button key={sev} className="flex-1 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors focus:ring-2 ring-primary/20">
                                {sev}
                            </button>
                        ))}
                    </div>
                 </div>
            )}
             {title.toLowerCase() === 'stool' && (
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Consistency</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {['Normal', 'Soft', 'Liquid', 'Hard'].map(type => (
                            <button key={type} className="flex-none px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors">
                                {type}
                            </button>
                        ))}
                    </div>
                 </div>
            )}

            {/* Notes */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Notes</label>
                <textarea 
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:ring-primary focus:border-primary placeholder-slate-400"
                    placeholder="Describe color, amount, or other details..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                ></textarea>
            </div>

            {/* Photo Upload Mock */}
             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Attachments</label>
                <button className="w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors bg-slate-50/50 dark:bg-slate-800/50">
                    <span className="material-symbols-rounded text-2xl mb-1">add_a_photo</span>
                    <span className="text-xs font-medium">Add Photo</span>
                </button>
            </div>

        </div>

        {/* Delete Button */}
        <button className="w-full py-3 text-red-500 text-sm font-medium opacity-50 hover:opacity-100 transition-opacity">
            Delete Entry
        </button>

      </div>
    </div>
  );
};

export default LogEntry;
