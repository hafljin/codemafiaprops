import React, { useEffect, useState } from 'react';
import { Layout, LogOut, User } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { DojoView, MafiaView } from './components/ProblemComponents';
import { Button } from './components/ui/LayoutComponents';
import { MOCK_PROBLEMS, MOCK_USER_PROGRESS } from './constants';
import { Problem, ProblemType, UserProgress, Language } from './types';
import { getProblems, getProgress } from './services/mockApi';

// Simple "Router" State
type View = 'dashboard' | 'dojo' | 'mafia';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | 'ALL'>('ALL');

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
      // 言語フィルタも考慮
      const filtered = problems.filter(p => p.type === modeType && (selectedLanguage === 'ALL' || p.language === selectedLanguage));
      if (filtered.length > 0) {
        const firstIndex = problems.findIndex(p => p.id === filtered[0].id);
        setCurrentProblemIndex(firstIndex);
      } else {
        setCurrentProblemIndex(0);
      }
    }
    setCurrentView(view);
  };

  const handleNextProblem = () => {
    // Find next problem of same type and language
    const currentProblem = problems[currentProblemIndex];
    const nextIndex = problems.findIndex((p, idx) =>
      idx > currentProblemIndex &&
      p.type === currentProblem.type &&
      (selectedLanguage === 'ALL' || p.language === selectedLanguage)
    );
    if (nextIndex !== -1) {
      setCurrentProblemIndex(nextIndex);
    } else {
      // Finished all problems of this type
      alert("すべての問題が完了しました！ダッシュボードに戻ります。");
      setCurrentView('dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-mono text-sm animate-pulse">環境を初期化中...</p>
        </div>
      </div>
    );
  }

  // フィルタ済み問題リスト
  const filteredProblems = problems.filter(p =>
    (currentView === 'dojo' ? p.type === ProblemType.READING :
      currentView === 'mafia' ? p.type === ProblemType.BUGFIX : true)
    && (selectedLanguage === 'ALL' || p.language === selectedLanguage)
  );
  const currentProblem = filteredProblems.find((_, idx) => idx === (currentProblemIndex - problems.findIndex(p => p.id === filteredProblems[0]?.id))) || filteredProblems[0];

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
        {/* 言語選択ドロップダウン */}
        {(currentView === 'dojo' || currentView === 'mafia') && (
          <div className="mb-6 flex items-center gap-4">
            <label htmlFor="lang-select" className="text-sm text-slate-400">プログラミング言語：</label>
            <select
              id="lang-select"
              value={selectedLanguage}
              onChange={e => setSelectedLanguage(e.target.value as Language | 'ALL')}
              className="bg-dark-900 border border-slate-700 rounded px-3 py-1 text-slate-200"
            >
              <option value="ALL">すべて</option>
              {Object.values(Language).map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        )}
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