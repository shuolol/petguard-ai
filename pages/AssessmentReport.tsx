import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { RiskLevel } from '../types';

const AssessmentReportPage: React.FC = () => {
  const { assessment, activePet } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!assessment) {
        navigate('/');
    }
  }, [assessment, navigate]);

  if (!assessment) return null;

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
        case RiskLevel.CRITICAL: return 'text-red-500 border-red-500 bg-red-50';
        case RiskLevel.WARNING: return 'text-warning border-warning bg-warning/10';
        default: return 'text-primary border-primary bg-primary/10';
    }
  };

  const riskColorClass = getRiskColor(assessment.riskLevel);
  const borderColor = assessment.riskLevel === RiskLevel.CRITICAL ? 'border-red-500' : assessment.riskLevel === RiskLevel.WARNING ? 'border-warning' : 'border-primary';
  const iconName = assessment.riskLevel === RiskLevel.CRITICAL ? 'emergency_home' : assessment.riskLevel === RiskLevel.WARNING ? 'warning_amber' : 'check_circle';

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar pb-24 bg-background-light dark:bg-background-dark">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <span className="material-symbols-rounded text-neutral-600 dark:text-neutral-300">arrow_back</span>
        </button>
        <h1 className="text-lg font-semibold tracking-tight">Assessment Report</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
            <span className="material-symbols-rounded text-neutral-600 dark:text-neutral-300">share</span>
        </button>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Risk Gauge */}
        <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-800">
            <div className="flex flex-col items-center text-center">
                <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                    <div className={`absolute inset-0 rounded-full border-4 opacity-20 ${borderColor}`}></div>
                    <div className={`absolute inset-0 rounded-full border-4 ${borderColor} border-t-transparent border-l-transparent transform -rotate-45`}></div>
                    <div className={`rounded-full p-4 ${riskColorClass.split(' ')[2]}`}>
                        <span className={`material-symbols-rounded text-4xl ${riskColorClass.split(' ')[0]}`}>{iconName}</span>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{assessment.riskLevel} Risk</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{assessment.summary}</p>
            </div>
            {/* Disclaimer */}
            <div className="mt-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 flex items-start gap-3 border border-slate-100 dark:border-slate-800">
                <span className="material-symbols-rounded text-slate-400 text-sm mt-0.5">info</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    AI generated results are for informational purposes only. This is not a medical diagnosis. If symptoms worsen, consult a vet immediately.
                </p>
            </div>
        </div>

        {/* Potential Causes */}
        <div>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-slate-900 dark:text-white">
                <span className={`w-1 h-5 rounded-full ${assessment.riskLevel === 'Critical' ? 'bg-red-500' : 'bg-warning'}`}></span>
                Potential Causes
            </h3>
            <div className="space-y-3">
                {assessment.potentialCauses.map((cause, idx) => (
                    <div key={idx} className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex justify-between items-center">
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-white">{cause.name}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cause.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">{cause.probability}% Match</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Action Plan */}
        <div>
             <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-slate-900 dark:text-white">
                <span className="w-1 h-5 bg-primary rounded-full"></span>
                Immediate Action Plan
            </h3>
            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
                {assessment.actionPlan.map((action) => (
                    <label key={action.id} className="flex items-start gap-3 p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <input type="checkbox" className="mt-1 w-5 h-5 text-primary border-slate-300 rounded focus:ring-primary bg-transparent" />
                        <div className="flex-1">
                            <span className="block text-sm font-medium text-slate-900 dark:text-white">{action.text}</span>
                            <span className="block text-xs text-slate-500 mt-0.5 capitalize text-primary">{action.type}</span>
                        </div>
                    </label>
                ))}
            </div>
        </div>

        {/* Map (Mock) */}
        {(assessment.riskLevel === RiskLevel.WARNING || assessment.riskLevel === RiskLevel.CRITICAL) && (
            <div>
                 <div className="flex justify-between items-end mb-3">
                    <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                        <span className="w-1 h-5 bg-slate-900 dark:bg-slate-400 rounded-full"></span>
                        Nearby Vets
                    </h3>
                    <span className="text-xs text-warning font-medium bg-warning/10 px-2 py-1 rounded">If symptoms worsen</span>
                </div>
                <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 group">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf0dekL0WFoEO6j1nDuTG0Ml8HwIw4uYRJss6NxYSJs1XktCaIuEfXWVOt2C9VgHgBYYls-C6mUmAlf9dz2MPOkyu3zJ2CuAptOhak66uwtPBsO0oWD5FFx4AeLAmm-UchuV70ATHbr1Ny9OoTJuO0g4I8CbNDGoKV7DXpPewg3whrgKZFDieu81c-7tmqn4St52drRZZlzsDIMPv_ZwXOPo60LJ3iJuHjirAuAzVMihI_UWJe0lQmcigxr9Y1IccmD-X0r-KWmA" alt="Map" className="w-full h-full object-cover grayscale opacity-80" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <span className="material-symbols-rounded text-red-500 text-4xl drop-shadow-md animate-bounce">location_on</span>
                    </div>
                     <button className="absolute bottom-3 right-3 bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-lg flex items-center gap-1">
                        See All <span className="material-symbols-rounded text-sm">arrow_forward</span>
                    </button>
                </div>
            </div>
        )}

      </div>
       
      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 p-4 pb-8 z-50 flex justify-center">
        <div className="w-full max-w-md">
            <button className="w-full bg-primary hover:bg-green-400 text-slate-900 font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                <span className="material-symbols-rounded">description</span>
                Generate PDF Report for Vet
            </button>
        </div>
      </div>
    </div>
  );
};

export default AssessmentReportPage;
