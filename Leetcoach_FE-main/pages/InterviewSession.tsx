import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_INTERVIEW_CATEGORIES } from '../constants';
import { XCircleIcon } from '../constants';

const InterviewSession: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const category = MOCK_INTERVIEW_CATEGORIES.find(c => c.id === categoryId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  if (!category) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-red-600">Interview category not found.</h2>
        <Link to="/mock-interview" className="mt-4 inline-block text-primary hover:underline">
          Back to categories
        </Link>
      </div>
    );
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < category.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const isLastQuestion = currentQuestionIndex === category.questions.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-light-bg p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{category.title}</h1>
          <p className="text-gray-500 mt-1">
            Question {currentQuestionIndex + 1} of {category.questions.length}
          </p>
        </div>

        <div className="bg-card p-8 md:p-12 rounded-xl shadow-card min-h-[250px] flex items-center justify-center text-center">
          <p className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed">
            {category.questions[currentQuestionIndex]}
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/mock-interview')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 font-semibold bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
             <XCircleIcon className="w-5 h-5" />
             End Session
          </button>

          {isLastQuestion ? (
             <Link
                to="/mock-interview"
                className="w-full sm:w-auto px-6 py-3 font-semibold bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
             >
                Finish & Review
            </Link>
          ) : (
            <button
                onClick={handleNextQuestion}
                className="w-full sm:w-auto px-6 py-3 font-semibold bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            >
                Next Question
            </button>
          )}

        </div>
      </div>
    </div>
  );
};

export default InterviewSession;