// src/pages/QuizPage.tsx
import React, { useState } from "react";

interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the output of 2 + '2' in JavaScript?",
    options: ["4", "'22'", "NaN", "Error"],
    answer: "'22'",
  },
  {
    id: 2,
    question: "Which of the following is NOT a programming language?",
    options: ["Python", "Ruby", "HTML", "C++"],
    answer: "HTML",
  },
];

const QuizPage: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = () => {
    if (selected === sampleQuestions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < sampleQuestions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Quiz Finished 🎉</h1>
        <p className="text-lg">
          Your Score: {score} / {sampleQuestions.length}
        </p>
        <button
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => {
            setCurrent(0);
            setScore(0);
            setSelected(null);
            setFinished(false);
          }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <div className="bg-white shadow rounded p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">
          Q{current + 1}: {sampleQuestions[current].question}
        </h2>
        <div className="flex flex-col gap-2">
          {sampleQuestions[current].options.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelected(opt)}
              className={`px-4 py-2 border rounded ${
                selected === opt
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <button
          onClick={handleAnswer}
          disabled={!selected}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
        >
          {current + 1 === sampleQuestions.length ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
