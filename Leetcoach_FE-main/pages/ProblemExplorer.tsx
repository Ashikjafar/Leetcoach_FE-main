import React from "react";
import { Link } from "react-router-dom";

const ProblemExplorer: React.FC = () => {
  const problems = [
    { id: 1, title: "Two Sum" },
    { id: 2, title: "Reverse Linked List" },
  ];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Practice Problems</h1>
      <ul className="space-y-2">
        {problems.map((problem) => (
          <li key={problem.id} className="p-3 border rounded flex justify-between items-center">
            <span>{problem.title}</span>
            <Link
              to={`/problems/${problem.id}/practice`}
              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Practice
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProblemExplorer;
