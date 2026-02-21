import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const History: React.FC = () => {
  const { activePet } = useApp();
  const navigate = useNavigate();

  // Mock History Data
  const historyItems = [
    {
      id: 1,
      type: 'triage',
      date: 'Today, 10:23 AM',
      title: 'Vomiting & Lethargy',
      details: 'AI Risk: Warning. Potential dietary indiscretion.',
      risk: 'Warning'
    },
    {
      id: 2,
      type: 'log',
      date: 'Yesterday, 8:00 PM',
      title: 'Routine Weight Check',
      details: `${activePet.name} weighed in at ${activePet.weight}kg.`,
      risk: 'Stable'
    },
    {
      id: 3,
      type: 'medication',
      date: 'Oct 24, 9:00 AM',
      title: 'Heartworm Prevention',
      details: 'Administered monthly dose.',
      risk: 'Stable'
    },
    {
      id: 4,
      type: 'triage',
      date: 'Sep 12, 2:15 PM',
      title: 'Limping left leg',
      details: 'AI Risk: Stable. Recommended rest.',
      risk: 'Stable'
    }
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'triage': return 'medical_services';
      case 'log': return 'monitor_weight';
      case 'medication': return 'medication';
      default: return 'history';
    }
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'Critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'Warning': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Medical History</h1>
        <button className="p-2 -mr-2 text-primary">
            <span className="material-symbols-rounded">filter_list</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-24">
        {historyItems.map((item, index) => (
          <div key={item.id} className="relative pl-8 group">
            {/* Timeline Line */}
            {index !== historyItems.length - 1 && (
               <div className="absolute left-[11px] top-8 bottom-[-24px] w-0.5 bg-slate-200 dark:bg-slate-800 group-last:hidden"></div>
            )}
            
            {/* Dot */}
            <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 bg-white dark:bg-surface-dark ${
                item.type === 'triage' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
            }`}>
                 <div className={`w-2 h-2 rounded-full ${item.type === 'triage' ? 'bg-primary' : 'bg-slate-400'}`}></div>
            </div>

            {/* Card */}
            <div className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{item.date}</span>
                </div>
                {item.type === 'triage' && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${getRiskColor(item.risk)}`}>
                        {item.risk}
                    </span>
                )}
              </div>
              
              <div className="flex items-start gap-3">
                 <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500">
                    <span className="material-symbols-rounded text-xl">{getIcon(item.type)}</span>
                 </div>
                 <div>
                     <h3 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h3>
                     <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.details}</p>
                 </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="text-center pt-4">
            <p className="text-xs text-slate-400">End of records for the last 90 days.</p>
        </div>
      </div>
    </div>
  );
};

export default History;
