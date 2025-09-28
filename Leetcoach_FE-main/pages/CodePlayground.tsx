import React, { useState } from "react";
import { useParams } from "react-router-dom";

const CodePlayground: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [code, setCode] = useState("// Write your code here");
  const [output, setOutput] = useState("");

  const problems: Record<string, any> = {
    "1": {
      title: "Two Sum",
      description: "Find two numbers that add up to target.",
      sampleInput: "nums = [2,7,11,15], target = 9",
      sampleOutput: "[0,1]",
    },
    "2": {
      title: "Reverse Linked List",
      description: "Reverse a singly linked list.",
      sampleInput: "head = [1,2,3,4,5]",
      sampleOutput: "[5,4,3,2,1]",
    },
  };

  const problem = problems[id || "1"];

  const runCode = () => {
    setOutput("Mock Output: " + code.length + " chars of code executed.");
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 min-h-screen bg-gray-100">
      {/* Left Section: Question/Input/Output */}
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <div className="bg-white shadow border rounded p-3">
          <h2 className="font-bold text-lg">{problem.title}</h2>
          <p className="text-sm mt-2">{problem.description}</p>
        </div>

        <div className="bg-white shadow border rounded p-3">
          <h3 className="font-bold">Sample Input</h3>
          <pre className="p-2 bg-gray-50 border rounded mt-1">{problem.sampleInput}</pre>
        </div>

        <div className="bg-white shadow border rounded p-3">
          <h3 className="font-bold">Sample Output</h3>
          <pre className="p-2 bg-gray-50 border rounded mt-1">{problem.sampleOutput}</pre>
        </div>
      </div>

      {/* Right Section: Code Editor + Output */}
      <div className="w-full md:w-2/3 flex flex-col gap-4">
        <div className="bg-white shadow border rounded p-3 flex-1 flex flex-col">
          <h3 className="font-bold mb-2">Code Editor</h3>
          <textarea
            className="flex-1 border p-2 font-mono text-sm"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            onClick={runCode}
            className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
          >
            Run
          </button>
        </div>

        <div className="bg-white shadow border rounded p-3">
          <h3 className="font-bold">Output</h3>
          <pre className="p-2 bg-gray-50 border rounded mt-1">{output}</pre>
        </div>
      </div>
    </div>
  );
};

export default CodePlayground;
