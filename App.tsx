import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Pet, AssessmentReport } from './types';
import { MOCK_PETS, MOCK_PETS as MOCK_DATA } from './constants';
import Dashboard from './pages/Dashboard';
import TriageChat from './pages/TriageChat';
import AssessmentReportPage from './pages/AssessmentReport';
import PetProfile from './pages/PetProfile';
import PetList from './pages/PetList';
import AddPet from './pages/AddPet';
import History from './pages/History';
import Settings from './pages/Settings';
import LogEntry from './pages/LogEntry';
import Login from './pages/Login';
import Register from './pages/Register';
import { TriageSession } from './services/geminiService';

// --- Context ---
interface User {
  name: string;
  email: string;
}

interface AppContextType {
  activePet: Pet;
  setActivePet: (pet: Pet) => void;
  session: TriageSession | null;
  startSession: () => void;
  assessment: AssessmentReport | null;
  setAssessment: (report: AssessmentReport) => void;
  user: User | null;
  login: (name: string, email: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

// --- Layout ---
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav on these routes
  const hideNavRoutes = [
    '/triage', 
    '/login', 
    '/register', 
    '/add-pet'
  ];
  const shouldHideNav = hideNavRoutes.includes(location.pathname) || 
                        location.pathname.startsWith('/log') || 
                        location.pathname.match(/^\/pets\/.+/);

  const isActive = (path: string) => {
      // Handle active state for nested routes
      if (path === '/pets' && location.pathname.startsWith('/pets')) return 'text-primary';
      return location.pathname === path ? 'text-primary' : 'text-slate-400 dark:text-slate-500';
  }

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display text-slate-800 dark:text-slate-100 flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-background-dark min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
        
        {/* Sticky Emergency Header (Global) - Hide on Login/Register */}
        {!['/login', '/register'].includes(location.pathname) && (
            <div className="sticky top-0 z-50 bg-red-600 text-white shadow-lg px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                <span className="material-symbols-rounded animate-pulse">warning</span>
                <span className="text-sm font-bold uppercase tracking-wide">Emergency?</span>
                </div>
                <a href="tel:911" className="bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-red-50 transition-colors shadow-sm">
                <span className="material-symbols-rounded text-sm">call</span>
                        Call 24h ER
                </a>
            </div>
        )}

        <main className="flex-1 overflow-hidden flex flex-col">
          {children}
        </main>

        {/* Bottom Nav */}
        {!shouldHideNav && (
          <nav className="bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-6 flex justify-between items-center z-40">
            <button onClick={() => navigate('/')} className={`flex flex-col items-center gap-1 ${isActive('/')}`}>
              <span className="material-symbols-rounded">home</span>
              <span className="text-[10px] font-bold">Home</span>
            </button>
            <button onClick={() => navigate('/history')} className={`flex flex-col items-center gap-1 ${isActive('/history')}`}>
              <span className="material-symbols-rounded">history</span>
              <span className="text-[10px] font-medium">History</span>
            </button>
            <div className="w-8"></div> {/* Spacer for potential FAB */}
            <button onClick={() => navigate('/pets')} className={`flex flex-col items-center gap-1 ${isActive('/pets')}`}>
              <span className="material-symbols-rounded">pets</span>
              <span className="text-[10px] font-medium">Pets</span>
            </button>
            <button onClick={() => navigate('/settings')} className={`flex flex-col items-center gap-1 ${isActive('/settings')}`}>
              <span className="material-symbols-rounded">settings</span>
              <span className="text-[10px] font-medium">Settings</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
};

// --- App Root ---
const App: React.FC = () => {
  const [activePet, setActivePet] = useState<Pet>(MOCK_DATA[0]);
  const [session, setSession] = useState<TriageSession | null>(null);
  const [assessment, setAssessment] = useState<AssessmentReport | null>(null);
  
  // Auth State - Default is null (Guest)
  const [user, setUser] = useState<User | null>(null);

  const login = (name: string, email: string) => {
    setUser({ name, email });
  };

  const logout = () => {
    setUser(null);
  };

  const startSession = () => {
    const newSession = new TriageSession(activePet);
    setSession(newSession);
  };

  return (
    <AppContext.Provider value={{ activePet, setActivePet, session, startSession, assessment, setAssessment, user, login, logout }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/triage" element={<TriageChat />} />
            <Route path="/report" element={<AssessmentReportPage />} />
            <Route path="/pets" element={<PetList />} />
            <Route path="/pets/:id" element={<PetProfile />} />
            <Route path="/add-pet" element={<AddPet />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/log/:type" element={<LogEntry />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;
