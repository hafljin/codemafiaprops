import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Bug, Code, Trophy, Zap } from 'lucide-react';
import { Card, Button } from './ui/LayoutComponents';
import { UserProgress } from '../types';

interface DashboardProps {
  progress: UserProgress;
  onNavigate: (view: 'dojo' | 'mafia') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ progress, onNavigate }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex flex-col items-center justify-center p-4">
          <div className="p-3 bg-brand-500/10 rounded-full mb-2">
            <Trophy className="w-6 h-6 text-brand-500" />
          </div>
          <span className="text-2xl font-bold text-white">{progress.rank}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Current Rank</span>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-4">
          <div className="p-3 bg-emerald-500/10 rounded-full mb-2">
            <Zap className="w-6 h-6 text-emerald-500" />
          </div>
          <span className="text-2xl font-bold text-white">{progress.streakDays} Days</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Streak</span>
        </Card>

        <Card className="flex flex-col items-center justify-center p-4">
          <div className="p-3 bg-purple-500/10 rounded-full mb-2">
            <Code className="w-6 h-6 text-purple-500" />
          </div>
          <span className="text-2xl font-bold text-white">{progress.totalAnswered}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Solved</span>
        </Card>

        <Card className="flex flex-col items-center justify-center p-4">
          <div className="p-3 bg-amber-500/10 rounded-full mb-2">
            <Activity className="w-6 h-6 text-amber-500" />
          </div>
          <span className="text-2xl font-bold text-white">{progress.xp}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider">XP</span>
        </Card>
      </div>

      {/* Main Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="relative overflow-hidden group border-brand-500/30 hover:border-brand-500/60 transition-all">
          <div className="absolute top-0 right-0 p-32 bg-brand-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-500/10 transition-all"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-8 h-8 text-brand-400" />
              <h2 className="text-xl font-bold text-white">Code Dojo</h2>
            </div>
            <p className="text-slate-400 mb-6 h-12">
              Train your eyes. Read code snippets and predict their output or behavior.
            </p>
            <Button onClick={() => onNavigate('dojo')} className="w-full">
              Enter Dojo
            </Button>
          </div>
        </Card>

        <Card className="relative overflow-hidden group border-red-500/30 hover:border-red-500/60 transition-all">
          <div className="absolute top-0 right-0 p-32 bg-red-500/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-red-500/10 transition-all"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Bug className="w-8 h-8 text-red-400" />
              <h2 className="text-xl font-bold text-white">Bug Mafia</h2>
            </div>
            <p className="text-slate-400 mb-6 h-12">
              Hunt them down. Find logic errors and fix broken code implementations.
            </p>
            <Button onClick={() => onNavigate('mafia')} variant="danger" className="w-full">
              Start Hunt
            </Button>
          </div>
        </Card>
      </div>

      {/* Activity Chart */}
      <Card>
        <h3 className="text-lg font-semibold text-white mb-6">Weekly Activity</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={progress.recentActivity}>
              <XAxis 
                dataKey="day" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                hide 
              />
              <Tooltip 
                cursor={{fill: '#334155', opacity: 0.4}}
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ color: '#f8fafc' }}
              />
              <Bar dataKey="solved" radius={[4, 4, 0, 0]}>
                {progress.recentActivity.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.solved > 0 ? '#0ea5e9' : '#334155'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};