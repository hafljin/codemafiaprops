import { UserProgress } from './types';

export const MOCK_USER_PROGRESS: UserProgress = {
  totalAnswered: 0,
  correctCount: 0,
  streakDays: 0,
  rank: 'Code Ninja',
  xp: 0,
  recentActivity: [
    { day: 'Mon', solved: 0 },
    { day: 'Tue', solved: 0 },
    { day: 'Wed', solved: 0 },
    { day: 'Thu', solved: 0 },
    { day: 'Fri', solved: 0 },
    { day: 'Sat', solved: 0 },
    { day: 'Sun', solved: 0 },
  ],
};
