// ユーザ進捗のモックデータ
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
import { Difficulty, Language, Problem, ProblemType } from './types';

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: '1',
    type: ProblemType.READING,
    language: Language.TYPESCRIPT,
    difficulty: Difficulty.JUNIOR,
    title: 'ReactのuseEffect依存配列',
    description: '次のコンポーネントでボタンをクリックするとどうなりますか？',
    codeSnippet: `
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect ran");
  }, []); // Empty dependency array

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count}
    </button>
  );
}`,
    options: [
      'ボタンをクリックするたびに"Effect ran"が出力される',
      'コンポーネントのマウント時に1回だけ"Effect ran"が出力される',
      '"Effect ran"は一度も出力されない',
      '依存配列が足りずコンポーネントがクラッシュする'
    ],
    correctOptionIndex: 1,
    explanation: '依存配列が空（[]）なので、useEffectはマウント時に1回だけ実行されます。状態を変更しても再実行されません。'
  }
];


