"use client";
import { useState } from 'react';

export default function QuizCard({ mcq }: { mcq: any }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">{mcq.question}</h3>
      <div className="space-y-3">
        {mcq.options.map((option: string, index: number) => (
          <button
            key={index}
            onClick={() => !showResult && setSelected(index)}
            className={`w-full text-left p-3 rounded-lg border transition ${
              selected === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            } ${showResult && index === mcq.correct_answer ? 'bg-green-100 border-green-500' : ''}`}
          >
            {option}
          </button>
        ))}
      </div>
      
      {!showResult ? (
        <button 
          onClick={() => {
            setSelected(null);
            setShowResult(true);
          }}
          disabled={selected === null}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg disabled:bg-gray-300"
        >
          Submit Answer
        </button>
      ) : (
        <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-600">
          <strong>Explanation:</strong> {mcq.explanation}
        </div>
      )}
    </div>
  );
}