import React, { useEffect, useState } from 'react';
import { Layout, LogOut, User } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { DojoView, MafiaView } from './components/ProblemComponents';
import { Button } from './components/ui/LayoutComponents';
import { MOCK_PROBLEMS, MOCK_USER_PROGRESS } from './constants';
import { Problem, ProblemType, UserProgress } from './types';
import { getProblems, getProgress } from './services/mockApi';

// Simple "Router" State
type View = 'dashboard' | 'dojo' | 'mafia';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Initial Data Load
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const [progData, probData] = await Promise.all([
          getProgress(),
          getProblems()
        ]);
        setProgress(progData);
        setProblems(probData);
      } catch (err) {
        console.error("Failed to load app data", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleNavigate = (view: View) => {
    // Reset problem index when entering a mode
    if (view !== 'dashboard') {
      const modeType = view === 'dojo' ? ProblemType.READING : ProblemType.BUGFIX;
      const firstIndex = problems.findIndex(p => p.type === modeType);
      setCurrentProblemIndex(firstIndex >= 0 ? firstIndex : 0);
    }
    setCurrentView(view);
  };

  const handleNextProblem = () => {
    // Find next problem of same type
    const currentProblem = problems[currentProblemIndex];
    const nextIndex = problems.findIndex((p, idx) => idx > currentProblemIndex && p.type === currentProblem.type);
    
    if (nextIndex !== -1) {
      setCurrentProblemIndex(nextIndex);
    } else {
      // Finished all problems of this type
      alert("All problems completed! Returning to dashboard.");
      setCurrentView('dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-mono text-sm animate-pulse">Initializing Environment...</p>
        </div>
      </div>
    );
  }

  const currentProblem = problems[currentProblemIndex];

  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 font-sans selection:bg-brand-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-dark-900/80 border-b border-slate-800 h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setCurrentView('dashboard')}
          >
            <div className="bg-gradient-to-tr from-brand-600 to-purple-600 p-1.5 rounded-lg">
              <Layout className="text-white w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              CodeGym
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 px-3 py-1.5 bg-slate-800/50 rounded-full border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-mono text-slate-300">System Online</span>
            </div>
            <button className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
              <User size={20} />
            </button>
            <button className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' && progress && (
          <Dashboard progress={progress} onNavigate={handleNavigate} />
        )}

        {currentView === 'dojo' && currentProblem && (
          <DojoView 
            problem={currentProblem} 
            onBack={() => setCurrentView('dashboard')}
            onNext={handleNextProblem}
          />
        )}

        {currentView === 'mafia' && currentProblem && (
          <MafiaView 
            problem={currentProblem} 
            onBack={() => setCurrentView('dashboard')}
            onNext={handleNextProblem}
          />
        )}
      </main>
    </div>
  );
}