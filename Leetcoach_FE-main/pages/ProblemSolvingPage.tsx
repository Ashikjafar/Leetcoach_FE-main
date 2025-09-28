import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_PROBLEMS, starterCode } from '../constants';
import { ProblemDifficulty } from '../types';

const DifficultyBadge = ({ difficulty }: { difficulty: ProblemDifficulty }) => {
  const color = {
    [ProblemDifficulty.Easy]: 'text-green-700 bg-green-100',
    [ProblemDifficulty.Medium]: 'text-yellow-700 bg-yellow-100',
    [ProblemDifficulty.Hard]: 'text-red-700 bg-red-100',
  }[difficulty];

  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>{difficulty}</span>;
};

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

const ProblemSolvingPage: React.FC = () => {
  const { id } = useParams<{ id:string }>();
  const problem = MOCK_PROBLEMS.find(p => p.id === parseInt(id || '1'));
  const [activeTab, setActiveTab] = useState('problem');
  const [language, setLanguage] = useState<keyof typeof starterCode>('javascript');
  
  if (!problem) {
    return <div className="p-6 text-red-500">Problem not found.</div>;
  }

  const renderContent = () => {
    switch(activeTab) {
      case 'problem':
        return (
          <div className="p-4 text-gray-700 space-y-4">
            <h1 className="text-2xl font-semibold text-gray-900">{problem.id}. {problem.title}</h1>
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
        );
      case 'solutions': return <div className="p-4 text-gray-600">Community solutions will be shown here.</div>;
      case 'submissions': return <div className="p-4 text-gray-600">Your past submissions for this problem.</div>;
      default: return null;
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Left panel: Problem Description */}
      <div className="md:w-1/2 flex flex-col bg-gray-50 border-r border-border">
          <div className="flex-shrink-0 border-b border-border">
            <div className="flex">
                <button onClick={() => setActiveTab('problem')} className={`px-4 py-2 font-medium ${activeTab === 'problem' ? 'text-gray-800 border-b-2 border-primary' : 'text-gray-500'}`}>Problem</button>
                <button onClick={() => setActiveTab('solutions')} className={`px-4 py-2 font-medium ${activeTab === 'solutions' ? 'text-gray-800 border-b-2 border-primary' : 'text-gray-500'}`}>Solutions</button>
                <button onClick={() => setActiveTab('submissions')} className={`px-4 py-2 font-medium ${activeTab === 'submissions' ? 'text-gray-800 border-b-2 border-primary' : 'text-gray-500'}`}>Submissions</button>
            </div>
          </div>
          <div className="flex-grow overflow-y-auto">
             {renderContent()}
          </div>
      </div>
      
      {/* Right panel: Code Editor and Console */}
      <div className="md:w-1/2 flex flex-col">
        <div className="flex-grow flex flex-col bg-[#1e1e1e]">
          <div className="p-2 bg-gray-100 border-b border-border flex items-center">
            <LanguageSelector language={language} setLanguage={(lang) => setLanguage(lang as keyof typeof starterCode)} />
          </div>
          <textarea
            key={language}
            className="w-full flex-grow p-4 bg-[#1e1e1e] text-white font-mono resize-none focus:outline-none"
            defaultValue={starterCode[language]}
          />
        </div>
        <div className="flex-shrink-0 h-48 bg-gray-50 border-t border-border flex flex-col">
          <div className="p-2 border-b border-border text-sm font-medium text-gray-800">Console</div>
          <div className="p-4 flex-grow overflow-y-auto text-sm text-gray-500 font-mono">
            Click "Run" to see test case results.
          </div>
          <div className="flex justify-end p-2 bg-gray-100">
            <button className="px-4 py-1.5 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors mr-2">Run</button>
            <button className="px-4 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolvingPage;