import React from "react";

interface Props {
  answer: string;
}

const AnswerCard: React.FC<Props> = ({ answer }) => {
  if (!answer) return null;
  return (
    <div className="mt-6 p-4 bg-white border rounded shadow max-w-md w-full">
      <strong>Answer:</strong> {answer}
    </div>
  );
};

export default AnswerCard;
