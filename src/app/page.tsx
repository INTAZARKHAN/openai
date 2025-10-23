"use client";
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import QuestionInput from "../components/QuestionInput";
import AnswerCard from "../components/AnswerCard";

const Home: React.FC = () => {
  const [answer, setAnswer] = useState("");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-col items-center justify-center flex-1 p-6 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Ask Anything</h1>
        <QuestionInput onAnswer={setAnswer} />
        <AnswerCard answer={answer} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
