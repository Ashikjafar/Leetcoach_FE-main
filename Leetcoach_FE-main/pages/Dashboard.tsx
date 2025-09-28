import React, { useState, useMemo } from 'react';
import { MOCK_USER_STATS, MOCK_PROBLEMS, CheckCircleIcon, FlameIcon, TargetIcon, TrophyIcon, XCircleIcon, starterCode } from '../constants';
import { UserStats, Problem, ProblemDifficulty } from '../types';

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) => (
  <div className="bg-card p-6 rounded-xl shadow-card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className="text-primary">{icon}</div>
    </div>
  </div>
);

const DifficultyBadge = ({ difficulty }: { difficulty: ProblemDifficulty }) => {
  const color = {
    [ProblemDifficulty.Easy]: 'text-green-700 bg-green-100',
    [ProblemDifficulty.Medium]: 'text-yellow-700 bg-yellow-100',
    [ProblemDifficulty.Hard]: 'text-red-700 bg-red-100',
  }[difficulty];

  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>{difficulty}</span>;
};

const TagBadge = ({ tag }: { tag: string }) => (
    <span className="bg-gray-200 text-gray-700 text-xs font-medium mr-1 px-2 py-0.5 rounded-full">
        {tag}
    </span>
);

const LanguageSelector: React.FC<{ language: string; setLanguage: (lang: string) => void }> = ({ language, setLanguage }) => {
    return (
        <div className="relative">
            <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-gray-200 border border-gray-300 rounded-md py-1.5 pl-3 pr-8 text-sm text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-primary"
            >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
        </div>
    );
};

const DashboardEditor: React.FC<{ problem: Problem; onClose: () => void }> = ({ problem, onClose }) => {
  const [language, setLanguage] = useState<keyof typeof starterCode>('javascript');

  return (
    <div className="bg-card rounded-xl shadow-card flex flex-col h-[calc(100vh-12rem)]">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border flex-shrink-0">
        <p className="font-semibold text-gray-800">Problem Details</p>
        <button onClick={onClose} className="p-1 text-gray-500 hover:text-gray-800">
            <XCircleIcon className="w-6 h-6" />
        </button>
      </div>
      
      {/* Problem Content */}
      <div className="flex-grow overflow-y-auto">
        <div className="p-4 text-gray-700 space-y-4">
            <h1 className="text-xl font-semibold text-gray-900">{problem.id}. {problem.title}</h1>
            <DifficultyBadge difficulty={problem.difficulty} />
            <p className="text-gray-700">{problem.statement}</p>
            {problem.examples.map((ex, index) => (
              <div key={index} className="bg-gray-200/50 p-3 rounded-lg">
                <p className="font-mono text-sm"><strong>Input:</strong> {ex.input}</p>
                <p className="font-mono text-sm"><strong>Output:</strong> {ex.output}</p>
                {ex.explanation && <p className="font-mono text-sm"><strong>Explanation:</strong> {ex.explanation}</p>}
              </div>
            ))}
            <div>
              <h3 className="font-semibold text-gray-900">Constraints:</h3>
              <ul className="list-disc list-inside text-gray-600">
                {problem.constraints.map((c, i) => <li key={i} className="font-mono text-sm">{c}</li>)}
              </ul>
            </div>
        </div>
      </div>
      
      {/* Code Editor */}
      <div className="flex-shrink-0 flex flex-col border-t border-border h-1/2">
        <div className="p-2 bg-gray-100 border-b border-border flex items-center">
            <LanguageSelector language={language} setLanguage={(lang) => setLanguage(lang as keyof typeof starterCode)} />
        </div>
        <textarea
            key={language}
            className="w-full flex-grow p-4 bg-[#1e1e1e] text-white font-mono resize-none focus:outline-none"
            defaultValue={starterCode[language]}
          />
        <div className="flex justify-end p-2 bg-gray-100 border-t border-border">
            <button className="px-4 py-1.5 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors mr-2">Run</button>
            <button className="px-4 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors">Submit</button>
        </div>
      </div>
    </div>
  );
};


const Dashboard: React.FC = () => {
  const stats: UserStats = MOCK_USER_STATS;
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  const problemCategories = useMemo(() => {
      const tags = new Set<string>();
      MOCK_PROBLEMS.forEach(p => p.tags.forEach(t => tags.add(t)));
      return ['All', ...Array.from(tags)];
  }, []);

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProblems = useMemo(() => {
    if (activeCategory === 'All') {
        return MOCK_PROBLEMS;
    }
    return MOCK_PROBLEMS.filter(p => p.tags.includes(activeCategory));
  }, [activeCategory]);

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Alex!</h1>
        <p className="text-gray-500 mt-1">Ready to tackle some problems?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Problems Solved" value={stats.solved} icon={<CheckCircleIcon className="w-8 h-8"/>} />
        <StatCard title="Current Streak" value={`${stats.streak} days`} icon={<FlameIcon className="w-8 h-8"/>} />
        <StatCard title="Accuracy" value={`${stats.accuracy}%`} icon={<TargetIcon className="w-8 h-8"/>} />
        <StatCard title="Global Ranking" value={`#${stats.ranking}`} icon={<TrophyIcon className="w-8 h-8"/>} />
      </div>
      
      <div className={`grid grid-cols-1 ${selectedProblem ? 'lg:grid-cols-2' : ''} gap-6`}>
        <div className="bg-card p-6 rounded-xl shadow-card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Practice by Topic</h2>
          <div className="mb-4">
            <nav className="flex space-x-2 p-1 bg-gray-200/50 rounded-lg overflow-x-auto">
              {problemCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 ${
                    activeCategory === category
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600 hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="space-y-3">
            {filteredProblems.length > 0 ? filteredProblems.map(problem => (
              <button
                key={problem.id}
                onClick={() => setSelectedProblem(problem)}
                className={`w-full text-left flex items-center justify-between p-3 rounded-lg hover:bg-gray-100/50 transition-colors ${selectedProblem?.id === problem.id ? 'bg-primary/10' : ''}`}
              >
                <div className="flex-grow">
                  <p className="font-medium text-gray-800">{problem.title}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {problem.tags.map(tag => <TagBadge key={tag} tag={tag} />)}
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <DifficultyBadge difficulty={problem.difficulty} />
                </div>
              </button>
            )) : (
              <p className="text-center text-gray-500 py-4">No problems found in this category.</p>
            )}
          </div>
        </div>

        {selectedProblem && (
          <DashboardEditor problem={selectedProblem} onClose={() => setSelectedProblem(null)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;