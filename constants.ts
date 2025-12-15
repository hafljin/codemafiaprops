import { Difficulty, Language, Problem, ProblemType, UserProgress } from './types';

export const MOCK_USER_PROGRESS: UserProgress = {
  totalAnswered: 42,
  correctCount: 35,
  streakDays: 5,
  rank: "Bug Hunter",
  xp: 1250,
  recentActivity: [
    { day: 'Mon', solved: 4 },
    { day: 'Tue', solved: 6 },
    { day: 'Wed', solved: 2 },
    { day: 'Thu', solved: 8 },
    { day: 'Fri', solved: 5 },
    { day: 'Sat', solved: 0 },
    { day: 'Sun', solved: 3 },
  ]
};

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: '1',
    type: ProblemType.READING,
    language: Language.TYPESCRIPT,
    difficulty: Difficulty.JUNIOR,
    title: 'React Effect Dependencies',
    description: 'What will happen when the button is clicked in the following component?',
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
      '"Effect ran" logs every time the button is clicked',
      '"Effect ran" logs only once when the component mounts',
      '"Effect ran" never logs',
      'The component crashes due to missing dependency'
    ],
    correctOptionIndex: 1,
    explanation: 'The dependency array is empty [], so the effect only runs once on mount. Changing state causes a re-render, but the effect does not re-run.'
  },
  {
    id: '2',
    type: ProblemType.BUGFIX,
    language: Language.PYTHON,
    difficulty: Difficulty.MIDDLE,
    title: 'Mutable Default Arguments',
    description: 'The function `append_to` is supposed to return a list with the new value appended. However, it behaves unexpectedly when called multiple times without a specific list. Identify the bug.',
    codeSnippet: `
def append_to(element, to=[]):
    to.append(element)
    return to

my_list = append_to(12)
print(my_list) # Expected: [12]

my_other_list = append_to(42)
print(my_other_list) # Expected: [42], Actual: [12, 42]
`,
    explanation: 'In Python, default argument values are evaluated only once at function definition time. `to=[]` creates a single list object that is shared across all calls. Fix: set default to None and check inside the function.',
    hint: 'Default arguments in Python are evaluated once.',
    expectedOutput: '[42]'
  },
  {
    id: '3',
    type: ProblemType.READING,
    language: Language.KOTLIN,
    difficulty: Difficulty.JUNIOR,
    title: 'Null Safety Checks',
    description: 'Which of the following lines will safely return the length of `name` or 0 if it is null?',
    codeSnippet: `
val name: String? = null
// Which line gives 0?
`,
    options: [
      'name.length ?: 0',
      'name?.length ?: 0',
      'name!!.length',
      'if (name != null) name.length else -1'
    ],
    correctOptionIndex: 1,
    explanation: '`name?.length` performs a safe call (returns null if name is null). The Elvis operator `?:` then returns the right-hand side (0) if the left side is null.'
  },
  {
    id: '4',
    type: ProblemType.BUGFIX,
    language: Language.TYPESCRIPT,
    difficulty: Difficulty.MIDDLE,
    title: 'Async State Update',
    description: 'The user wants to fetch data based on the *new* query, but the `fetchResults` function is receiving the old state. Why?',
    codeSnippet: `
const [query, setQuery] = useState('');

const handleSearch = (e) => {
  const newText = e.target.value;
  setQuery(newText);
  // Bug: 'query' is still the old value here due to closure/batching
  fetchResults(query); 
};
`,
    explanation: 'React state updates are asynchronous (batched). `query` has not been updated yet in the current closure. Use `newText` directly for the fetch call.',
    expectedOutput: 'Fetch with new value'
  }
];