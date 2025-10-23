"use client";
import React, { useState } from "react";

interface Props {
  onAnswer: (answer: string) => void;
}

const QuestionInput: React.FC<Props> = ({ onAnswer }) => {
  const [question, setQuestion] = useState("");

  const handleAsk = async () => {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();
    onAnswer(data.answer);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <input
        type="text"
        placeholder="Ask a question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border p-2 rounded w-full max-w-md"
      />
      <button
        onClick={handleAsk}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Ask
      </button>
    </div>
  );
};

export default QuestionInput;
