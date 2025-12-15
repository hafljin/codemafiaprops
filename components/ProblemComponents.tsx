import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Play, RefreshCw, Terminal } from 'lucide-react';
import { Badge, Button, Card, CodeBlock } from './ui/LayoutComponents';
import { Problem, TestResult } from '../types';
import { submitAnswer, runBugTests } from '../services/mockApi';

interface ProblemViewProps {
  problem: Problem;
  onBack: () => void;
  onNext: () => void;
}

export const DojoView: React.FC<ProblemViewProps> = ({ problem, onBack, onNext }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (selectedOption === null) return;
    setLoading(true);
    try {
      const result = await submitAnswer(problem.id, selectedOption);
      setIsCorrect(result.correct);
      setSubmitted(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="pl-0 gap-2">
          <ArrowLeft size={16} /> Back
        </Button>
        <div className="flex gap-2">
          <Badge color="blue">{problem.language}</Badge>
          <Badge color="yellow">{problem.difficulty}</Badge>
        </div>
      </div>

      <Card>
        <h2 className="text-xl font-bold text-white mb-2">{problem.title}</h2>
        <p className="text-slate-400 mb-6">{problem.description}</p>
        
        <CodeBlock code={problem.codeSnippet} language={problem.language} />

        <div className="mt-8 space-y-3">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Select Answer</h3>
          {problem.options?.map((option, idx) => (
            <div 
              key={idx}
              onClick={() => !submitted && setSelectedOption(idx)}
              className={`
                p-4 rounded-lg border cursor-pointer transition-all flex items-center justify-between
                ${submitted 
                  ? idx === problem.correctOptionIndex 
                    ? 'bg-emerald-500/10 border-emerald-500' 
                    : idx === selectedOption 
                      ? 'bg-red-500/10 border-red-500' 
                      : 'border-slate-800 opacity-50'
                  : selectedOption === idx 
                    ? 'bg-brand-500/10 border-brand-500 ring-1 ring-brand-500' 
                    : 'bg-dark-900 border-slate-700 hover:border-slate-500'
                }
              `}
            >
              <span className={`text-sm ${submitted && idx === problem.correctOptionIndex ? 'text-emerald-400' : 'text-slate-200'}`}>
                {option}
              </span>
              {submitted && idx === problem.correctOptionIndex && <CheckCircle size={20} className="text-emerald-500" />}
              {submitted && idx === selectedOption && idx !== problem.correctOptionIndex && <XCircle size={20} className="text-red-500" />}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          {!submitted ? (
            <Button onClick={handleSubmit} disabled={selectedOption === null} isLoading={loading} className="w-full md:w-auto">
              Submit Answer
            </Button>
          ) : (
            <Button onClick={onNext} variant="secondary" className="w-full md:w-auto">
              Next Problem
            </Button>
          )}
        </div>
      </Card>

      {submitted && (
        <Card className={`border-l-4 ${isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
          <h3 className={`font-bold mb-2 ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {problem.explanation}
          </p>
        </Card>
      )}
    </div>
  );
};

export const MafiaView: React.FC<ProblemViewProps> = ({ problem, onBack, onNext }) => {
  const [code, setCode] = useState(problem.codeSnippet);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [running, setRunning] = useState(false);

  const handleRunTests = async () => {
    setRunning(true);
    setTestResult(null);
    try {
      const result = await runBugTests(problem.id, code);
      setTestResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="pl-0 gap-2">
          <ArrowLeft size={16} /> Retreat
        </Button>
        <div className="flex gap-2">
          <Badge color="red">Mafia Mode</Badge>
          <Badge color="blue">{problem.language}</Badge>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 h-[600px]">
        {/* Left Col: Description & Hints */}
        <div className="space-y-6 flex flex-col h-full">
          <Card className="flex-shrink-0">
            <h2 className="text-xl font-bold text-white mb-2">{problem.title}</h2>
            <p className="text-slate-400 text-sm">{problem.description}</p>
            {problem.hint && (
              <div className="mt-4 p-3 bg-blue-900/20 border border-blue-900/50 rounded text-xs text-blue-300">
                <strong className="block mb-1">Intel Report (Hint):</strong>
                {problem.hint}
              </div>
            )}
          </Card>

          <Card className="flex-grow flex flex-col bg-black">
             <div className="flex items-center gap-2 pb-2 mb-2 border-b border-slate-800 text-slate-400 text-xs">
                <Terminal size={14} /> 
                <span>Console Output</span>
             </div>
             <div className="flex-grow font-mono text-sm overflow-auto text-slate-300">
                {running ? (
                  <span className="animate-pulse text-yellow-400">Running tests...</span>
                ) : testResult ? (
                   <>
                    <div className={testResult.success ? 'text-emerald-400' : 'text-red-400'}>
                      {testResult.message}
                    </div>
                    {testResult.output && (
                      <div className="mt-2 text-slate-500 whitespace-pre-wrap border-t border-slate-800 pt-2">
                        {testResult.output}
                      </div>
                    )}
                   </>
                ) : (
                  <span className="text-slate-600 italic">Ready to run tests.</span>
                )}
             </div>
          </Card>
        </div>

        {/* Right Col: Editor */}
        <div className="flex flex-col h-full bg-dark-950 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
          <div className="bg-dark-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs text-slate-400 font-mono">editor.tsx</span>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setCode(problem.codeSnippet)}>
                <RefreshCw size={14} className="mr-1"/> Reset
              </Button>
              <Button size="sm" variant="primary" onClick={handleRunTests} isLoading={running}>
                <Play size={14} className="mr-1"/> Run Tests
              </Button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-grow w-full bg-dark-950 p-4 font-mono text-sm text-slate-200 resize-none focus:outline-none"
            spellCheck={false}
          />
          {testResult?.success && (
             <div className="p-4 bg-emerald-900/20 border-t border-emerald-900/50 flex justify-between items-center">
               <span className="text-emerald-400 text-sm font-medium">Mission Complete</span>
               <Button size="sm" onClick={onNext} variant="outline" className="border-emerald-500/50 text-emerald-400 hover:bg-emerald-900/30">
                 Next Target
               </Button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};