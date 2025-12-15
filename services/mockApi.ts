import { MOCK_PROBLEMS, MOCK_USER_PROGRESS } from '../constants';
import { Problem, ProblemType, TestResult, UserProgress } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getProgress = async (): Promise<UserProgress> => {
  await delay(500);
  return MOCK_USER_PROGRESS;
};

export const getProblems = async (type?: ProblemType): Promise<Problem[]> => {
  await delay(600);
  if (type) {
    return MOCK_PROBLEMS.filter(p => p.type === type);
  }
  return MOCK_PROBLEMS;
};

export const submitAnswer = async (problemId: string, answer: any): Promise<{ correct: boolean; explanation: string }> => {
  await delay(800);
  const problem = MOCK_PROBLEMS.find(p => p.id === problemId);
  if (!problem) throw new Error('Problem not found');

  if (problem.type === ProblemType.READING) {
    const isCorrect = problem.correctOptionIndex === answer;
    return {
      correct: isCorrect,
      explanation: problem.explanation
    };
  }
  
  // Logic for Bugfix (Mocking the "test runner")
  // In a real app, this would send code to a sandboxed environment
  return {
    correct: true, // Mocking success for prototype
    explanation: problem.explanation
  };
};

export const runBugTests = async (problemId: string, code: string): Promise<TestResult> => {
  await delay(1500); // Simulate compiling/running
  
  // Simple heuristic for prototype: if code contains "None" (for Python fix) or passed arg (for TS fix)
  // This is just to demonstrate the UI flow
  const isPythonFix = code.includes('None') && code.includes('if to is None');
  const isTSFix = code.includes('fetchResults(newText)');
  
  // Randomize success if we can't actually parse code in client
  const randomSuccess = Math.random() > 0.3;

  if (randomSuccess || isPythonFix || isTSFix) {
    return {
      success: true,
      message: 'All test cases passed! (3/3)',
      output: 'Test 1: OK\nTest 2: OK\nTest 3: OK'
    };
  } else {
    return {
      success: false,
      message: 'Test case failed: Expected output mismatch.',
      output: 'Input: call(undefined)\nExpected: []\nActual: [12] (Shared state detected)'
    };
  }
};