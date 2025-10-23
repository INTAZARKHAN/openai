import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold mb-4">About AI-QA-App</h1>
        <p className="max-w-md text-center">
          AI-QA-App is a demo project using OpenAI GPT-4 to answer questions in real-time.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default About;
