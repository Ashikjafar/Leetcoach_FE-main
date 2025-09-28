import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_INTERVIEW_CATEGORIES } from '../constants';
import { InterviewCategory } from '../types';

const CategoryCard: React.FC<{ category: InterviewCategory }> = ({ category }) => {
  const Icon = category.icon;
  return (
    <div className="bg-card p-6 rounded-xl shadow-card flex flex-col transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg">
      <div className="flex-shrink-0">
        <Icon className="w-10 h-10 text-primary mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h2>
        <p className="text-gray-600 mb-6 flex-grow">{category.description}</p>
      </div>
      <div className="mt-auto">
        <Link
          to={`/mock-interview/${category.id}`}
          className="inline-block w-full text-center bg-primary text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-primary-hover transition-colors duration-300"
        >
          Start Session
        </Link>
      </div>
    </div>
  );
};


const MockInterview: React.FC = () => {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Interview</h1>
      <p className="text-lg text-gray-500 mb-8">Select a category to start your practice session.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_INTERVIEW_CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
};

export default MockInterview;